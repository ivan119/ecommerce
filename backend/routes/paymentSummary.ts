import express, { Request, Response } from 'express';
import { CartItem } from '../models/CartItem.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';

const router = express.Router();

router.get('/', async (_req: Request, res: Response) => {
  const cartItems = await CartItem.findAll();
  let totalItems = 0;
  let productCostCents = 0;
  let shippingCostCents = 0;

  for (const item of cartItems) {
    const productId = item.get('productId') as string;
    const deliveryOptionId = item.get('deliveryOptionId') as string;
    const product = await Product.findByPk(productId);
    const deliveryOption = await DeliveryOption.findByPk(deliveryOptionId);
    const quantity = item.get('quantity') as number;
    totalItems += quantity;
    productCostCents += (product?.get('priceCents') as number) * quantity;
    shippingCostCents += deliveryOption?.get('priceCents') as number;
  }

  const totalCostBeforeTaxCents = productCostCents + shippingCostCents;
  const taxCents = Math.round(totalCostBeforeTaxCents * 0.1);
  const totalCostCents = totalCostBeforeTaxCents + taxCents;

  return res.json({
    totalItems,
    productCostCents,
    shippingCostCents,
    totalCostBeforeTaxCents,
    taxCents,
    totalCostCents
  });
});

export default router;
