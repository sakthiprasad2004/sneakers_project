import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { addToCart, clearCart, getCart, removeFromCart } from '../services/cartService.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!token) {
        setItems([]);
        return;
      }
      setLoading(true);
      try {
        const data = await getCart();
        setItems(data.items || []);
      } catch (err) {
        console.error('Cart load failed', err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  const addItem = async (product, quantity = 1) => {
    if (!token) {
      setItems((prev) => {
        const existing = prev.find((i) => i.product._id === product._id);
        if (existing) {
          return prev.map((i) =>
            i.product._id === product._id ? { ...i, quantity } : i
          );
        }
        return [...prev, { product, quantity }];
      });
      return;
    }
    const data = await addToCart({ productId: product._id, quantity });
    setItems(data.items || []);
  };

  const removeItem = async (productId) => {
    if (!token) {
      setItems((prev) => prev.filter((i) => i.product._id !== productId));
      return;
    }
    const data = await removeFromCart(productId);
    setItems(data.items || []);
  };

  const clear = async () => {
    if (!token) {
      setItems([]);
      return;
    }
    const data = await clearCart();
    setItems(data.items || []);
  };

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity * (item.product.price || 0), 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, loading, addItem, removeItem, clear, total }),
    [items, loading, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
