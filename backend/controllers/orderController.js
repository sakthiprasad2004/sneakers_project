import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';

export const createOrder = async (req, res) => {
  const { items: rawItems } = req.body;
  let itemsToUse = rawItems;

  if (!itemsToUse || !itemsToUse.length) {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    itemsToUse = cart?.items?.map((i) => ({ product: i.product._id, quantity: i.quantity })) || [];
  }

  if (!itemsToUse.length) return res.status(400).json({ message: 'No items to order' });

  const items = [];
  for (const line of itemsToUse) {
    const product = await Product.findById(line.product);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    items.push({ product: product._id, quantity: line.quantity || 1, price: product.price });
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await Order.create({ user: req.user._id, items, total });

  await Cart.updateOne({ user: req.user._id }, { items: [] });

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};
