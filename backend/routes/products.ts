import express, { Request, Response } from 'express';
import { Product } from '../models/Product.js';

const router = express.Router();

router.get('/', async (req: Request, res: Response) => {
  const search = req.query.search as string | undefined;

  let products = await Product.findAll();

  if (search) {
    // Filter products by case-insensitive search on name or keywords
    const lowerCaseSearch = search.toLowerCase();

    products = products.filter(product => {
      const nameMatch = (product.get('name') as string).toLowerCase().includes(lowerCaseSearch);

      const keywordsMatch = (product.get('keywords') as string[]).some(keyword => keyword.toLowerCase().includes(lowerCaseSearch));

      return nameMatch || keywordsMatch;
    });
  }

  return res.json(products);
});

export default router;
