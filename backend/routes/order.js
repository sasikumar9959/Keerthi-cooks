const express = require('express');
const { Order, Cart, Food } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

// Create new order
router.post('/', auth, async (req, res) => {
  try {
    const { deliveryAddress } = req.body;
    
    // Get user cart items
    const cartItems = await Cart.findAll({
      where: { userId: req.user.id },
      include: [Food]
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Calculate total and prepare items array
    let totalAmount = 0;
    const items = cartItems.map(item => {
      const itemTotal = item.quantity * item.Food.price;
      totalAmount += itemTotal;
      return {
        foodId: item.Food.id,
        name: item.Food.name,
        price: item.Food.price,
        quantity: item.quantity,
      };
    });

    // Create Order
    const order = await Order.create({
      userId: req.user.id,
      items,
      totalAmount,
      deliveryAddress,
    });

    // Clear cart
    await Cart.destroy({ where: { userId: req.user.id } });

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user orders
router.get('/user', auth, async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
