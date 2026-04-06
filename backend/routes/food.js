const express = require('express');
const { Food } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all food items
router.get('/', async (req, res) => {
  try {
    const foods = await Food.findAll();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get foods by category
router.get('/category/:category', async (req, res) => {
  try {
    const foods = await Food.findAll({ where: { category: req.params.category } });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get food by ID
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findByPk(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new food (Admin) - simplified auth for now
router.post('/', auth, async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: 'Access denied' });

  try {
    const food = await Food.create(req.body);
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
