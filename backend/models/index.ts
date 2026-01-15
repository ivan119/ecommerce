import { Sequelize } from 'sequelize';
import sqlJsAsSqlite3 from 'sql.js-as-sqlite3';
import fs from 'fs';

const isUsingRDS = process.env.RDS_HOSTNAME && process.env.RDS_USERNAME && process.env.RDS_PASSWORD;
const dbType = (process.env.DB_TYPE || 'mysql') as 'mysql' | 'postgres';
const defaultPorts: Record<string, number> = {
  mysql: 3306,
  postgres: 5432,
};
const defaultPort = defaultPorts[dbType];

export let sequelize: Sequelize;

if (isUsingRDS) {
  sequelize = new Sequelize({
    database: process.env.RDS_DB_NAME || '',
    username: process.env.RDS_USERNAME || '',
    password: process.env.RDS_PASSWORD || '',
    host: process.env.RDS_HOSTNAME || '',
    port: process.env.RDS_PORT ? parseInt(process.env.RDS_PORT, 10) : defaultPort,
    dialect: dbType,
    logging: false
  });
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    dialectModule: sqlJsAsSqlite3,
    logging: false
  });

  // Save database to file after write operations.
  sequelize.addHook('afterCreate', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterDestroy', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterUpdate', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterSave', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterUpsert', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterBulkCreate', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterBulkDestroy', async (_instance: any) => { await saveDatabaseToFile(); });
  sequelize.addHook('afterBulkUpdate', async (_instance: any) => { await saveDatabaseToFile(); });
}

export async function saveDatabaseToFile(): Promise<void> {
  const dbInstance = await (sequelize.connectionManager as any).getConnection();
  const binaryArray = (dbInstance as any).database.export();
  const buffer = Buffer.from(binaryArray);
  fs.writeFileSync('database.sqlite', buffer);
}
