import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const findOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
};

export const getCart = async (req, res) => {
  const cart = await findOrCreateCart(req.user._id);
  res.json(cart);
};

export const addItem = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const cart = await findOrCreateCart(req.user._id);
  const existing = cart.items.find((item) => item.product.equals(productId));
  if (existing) {
    existing.quantity = quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }
  await cart.save();
  await cart.populate('items.product');
  res.json(cart);
};

export const removeItem = async (req, res) => {
  const cart = await findOrCreateCart(req.user._id);
  cart.items = cart.items.filter((item) => !item.product.equals(req.params.productId));
  await cart.save();
  await cart.populate('items.product');
  res.json(cart);
};

export const clearCart = async (req, res) => {
  const cart = await findOrCreateCart(req.user._id);
  cart.items = [];
  await cart.save();
  res.json(cart);
};
