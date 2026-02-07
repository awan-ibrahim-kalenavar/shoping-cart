import express from 'express';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET /orders - List all orders (optionally filtered by user when using auth)
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.item').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /orders - Convert cart to order (protected)
router.post('/', auth, async (req, res) => {
  try {
    const cartId = req.body.cartId;
    const cart = cartId
      ? await Cart.findOne({ _id: cartId, user: req.user._id })
      : await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found or does not belong to you.' });
    }
    if (!cart.items || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty. Add items before checkout.' });
    }
    const order = new Order({
      user: req.user._id,
      items: cart.items.map((i) => ({ item: i.item }))
    });
    await order.save();
    cart.items = [];
    await cart.save();
    await order.populate('items.item');
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
