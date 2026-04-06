const express = require('express');
const { Cart, Food } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user cart
router.get('/', auth, async (req, res) => {
  try {
    const cartItems = await Cart.findAll({
      where: { userId: req.user.id },
      include: [Food]
    });
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add to cart
router.post('/add', auth, async (req, res) => {
  const { foodId, quantity } = req.body;
  try {
    let cartItem = await Cart.findOne({ where: { userId: req.user.id, foodId } });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        userId: req.user.id,
        foodId,
        quantity
      });
    }

    const updatedItem = await Cart.findByPk(cartItem.id, { include: [Food] });
    res.json(updatedItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Remove from cart
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Cart.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }
    await item.destroy();
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
