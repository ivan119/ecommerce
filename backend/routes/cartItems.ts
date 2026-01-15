import express, { Request, Response } from 'express';
import { CartItem } from '../models/CartItem.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';

const router = express.Router();

router.get('/', async (req: Request, res: Response) => {
  const expand = req.query.expand as string | undefined;
  const cartItems = await CartItem.findAll();

  if (expand === 'product') {
    const cartItemsWithProducts = await Promise.all(cartItems.map(async (item) => {
      const product = await Product.findByPk(item.get('productId') as string);
      return {
        ...item.toJSON(),
        product
      };
    }));
    return res.json(cartItemsWithProducts);
  }

  return res.json(cartItems);
});

router.post('/', async (req: Request, res: Response) => {
  const { productId, quantity } = req.body;

  const product = await Product.findByPk(productId);
  if (!product) {
    return res.status(400).json({ error: 'Product not found' });
  }

  if (typeof quantity !== 'number' || quantity < 1 || quantity > 10) {
    return res.status(400).json({ error: 'Quantity must be a number between 1 and 10' });
  }

  let cartItem = await CartItem.findOne({ where: { productId } });
  if (cartItem) {
    const currentQuantity = cartItem.get('quantity') as number;
    cartItem.set('quantity', currentQuantity + quantity);
    await cartItem.save();
  } else {
    cartItem = await CartItem.create({ productId, quantity, deliveryOptionId: "1" });
  }

  return res.status(201).json(cartItem);
});

router.put('/:productId', async (req: Request, res: Response) => {
  const { productId } = req.params;
  const { quantity, deliveryOptionId } = req.body;

  const cartItem = await CartItem.findOne({ where: { productId } });
  if (!cartItem) {
    return res.status(404).json({ error: 'Cart item not found' });
  }

  if (quantity !== undefined) {
    if (typeof quantity !== 'number' || quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be a number greater than 0' });
    }
    cartItem.set('quantity', quantity);
  }

  if (deliveryOptionId !== undefined) {
    const deliveryOption = await DeliveryOption.findByPk(deliveryOptionId);
    if (!deliveryOption) {
      return res.status(400).json({ error: 'Invalid delivery option' });
    }
    cartItem.set('deliveryOptionId', deliveryOptionId);
  }

  await cartItem.save();
  return res.json(cartItem);
});

router.delete('/:productId', async (req: Request, res: Response) => {
  const { productId } = req.params;

  const cartItem = await CartItem.findOne({ where: { productId } });
  if (!cartItem) {
    return res.status(404).json({ error: 'Cart item not found' });
  }

  await cartItem.destroy();
  return res.status(204).send();
});

export default router;
