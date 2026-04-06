import React, { createContext, useState, useEffect } from 'react';
import { foodData } from '../data/foodData';

export const CartContext = createContext();

export const getPortionPrice = (basePrice, portion) => {
  if (portion === 'Couple') return Math.round(basePrice * 1.8);
  if (portion === 'Family') return Math.round(basePrice * 2.5);
  return basePrice || 0;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('localCart');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('localCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (foodId, quantity = 1, portion = 'Single') => {
    setCart(prev => {
      const existing = prev.find(item => item.foodId === foodId && item.portion === portion);
      if (existing) {
        return prev.map(item => 
          (item.foodId === foodId && item.portion === portion) ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: Date.now() + Math.random(), foodId, quantity, portion }];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
