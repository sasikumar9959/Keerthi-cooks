const sequelize = require('../config/db');
const User = require('./User');
const Food = require('./Food');
const Order = require('./Order');
const Cart = require('./Cart');

// Define associations
User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Cart, { foreignKey: 'userId' });
Cart.belongsTo(User, { foreignKey: 'userId' });

Food.hasMany(Cart, { foreignKey: 'foodId' });
Cart.belongsTo(Food, { foreignKey: 'foodId' });

const db = {
  sequelize,
  User,
  Food,
  Order,
  Cart,
};

module.exports = db;
