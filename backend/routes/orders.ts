import express, { Request, Response } from 'express';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';
import { CartItem } from '../models/CartItem.js';

const router = express.Router();

router.get('/', async (req: Request, res: Response) => {
  const expand = req.query.expand as string | undefined;
  const orders = await Order.unscoped().findAll({ order: [['orderTimeMs', 'DESC']] }); // Sort by most recent

  if (expand === 'products') {
    const ordersWithProducts = await Promise.all(orders.map(async (order) => {
      const products = await Promise.all((order.get('products') as any[]).map(async (product: any) => {
        const productDetails = await Product.findByPk(product.productId);
        return {
          ...product,
          product: productDetails
        };
      }));
      return {
        ...order.toJSON(),
        products
      };
    }));
    return res.json(ordersWithProducts);
  }

  return res.json(orders);
});

router.post('/', async (_req: Request, res: Response) => {
  const cartItems = await CartItem.findAll();

  if (cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  let totalCostCents = 0;
  const products = await Promise.all(cartItems.map(async (item) => {
    const productId = item.get('productId') as string;
    const product = await Product.findByPk(productId);
    if (!product) {
      throw new Error(`Product not found: ${productId}`);
    }
    const deliveryOptionId = item.get('deliveryOptionId') as string;
    const deliveryOption = await DeliveryOption.findByPk(deliveryOptionId);
    if (!deliveryOption) {
      throw new Error(`Invalid delivery option: ${deliveryOptionId}`);
    }
    const productCost = (product.get('priceCents') as number) * (item.get('quantity') as number);
    const shippingCost = deliveryOption.get('priceCents') as number;
    totalCostCents += productCost + shippingCost;
    const estimatedDeliveryTimeMs = Date.now() + (deliveryOption.get('deliveryDays') as number) * 24 * 60 * 60 * 1000;
    return {
      productId,
      quantity: item.get('quantity') as number,
      estimatedDeliveryTimeMs
    };
  }));

  totalCostCents = Math.round(totalCostCents * 1.1);

  const order = await Order.create({
    orderTimeMs: Date.now(),
    totalCostCents,
    products
  });

  await CartItem.destroy({ where: {} });

  return res.status(201).json(order);
});

router.get('/:orderId', async (req: Request, res: Response) => {
  const orderId = Array.isArray(req.params.orderId) ? req.params.orderId[0] : req.params.orderId;
  const expand = req.query.expand as string | undefined;

  const order = await Order.findByPk(orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  if (expand === 'products') {
    const products = await Promise.all((order.get('products') as any[]).map(async (product: any) => {
      const productDetails = await Product.findByPk(product.productId);
      return {
        ...product,
        product: productDetails
      };
    }));
    const orderWithProducts = {
      ...order.toJSON(),
      products
    };
    return res.json(orderWithProducts);
  }

  return res.json(order);
});

export default router;
