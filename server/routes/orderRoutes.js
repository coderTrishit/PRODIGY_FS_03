import express from 'express';
import Order from '../models/Order.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { isUser } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/place', verifyToken, isUser, async (req, res) => {
  const { items, total } = req.body;
  try {
    const order = await Order.create({
      userId: req.user.id,
      items,
      total
    });
    res.status(201).json({ message: 'Order placed', order });
  } catch (err) {
    res.status(500).json({ message: 'Order failed', error: err.message });
  }
});

export default router;
