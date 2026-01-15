import express, { Request, Response } from 'express';
import { DeliveryOption } from '../models/DeliveryOption.js';

const router = express.Router();

router.get('/', async (req: Request, res: Response) => {
  const expand = req.query.expand as string | undefined;
  const deliveryOptions = await DeliveryOption.findAll();

  if (expand === 'estimatedDeliveryTime') {
    const response = deliveryOptions.map(option => {
      const deliveryTimeMs = Date.now() + (option.get('deliveryDays') as number) * 24 * 60 * 60 * 1000;
      return {
        ...option.toJSON(),
        estimatedDeliveryTimeMs: deliveryTimeMs
      };
    });
    return res.json(response);
  }

  return res.json(deliveryOptions);
});

export default router;
