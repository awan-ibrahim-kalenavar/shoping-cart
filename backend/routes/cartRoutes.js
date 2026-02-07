import express from 'express';
import Cart from '../models/Cart.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// All cart routes require auth
router.use(auth);

// POST /carts - Create or update cart, add items
router.post('/', async (req, res) => {
  try {
    const { itemIds } = req.body;
    const itemIdArray = Array.isArray(itemIds) ? itemIds : (itemIds ? [itemIds] : []);
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }
    for (const itemId of itemIdArray) {
      cart.items.push({ item: itemId });
    }
    await cart.save();
    await cart.populate('items.item');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /carts - List carts (for current user: their cart only)
router.get('/', async (req, res) => {
  try {
    const carts = await Cart.find({ user: req.user._id }).populate('items.item');
    res.json(carts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
