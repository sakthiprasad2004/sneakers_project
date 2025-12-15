import Product from '../models/Product.js';
import { sampleProducts } from '../utils/seedData.js';

export const seedProducts = async (req, res) => {
  await Product.deleteMany();
  const created = await Product.insertMany(sampleProducts);
  res.json({ inserted: created.length });
};
