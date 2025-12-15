import dotenv from 'dotenv';
import { connectDB } from './db.js';
import Product from '../models/Product.js';
import { sampleProducts } from './seedData.js';

dotenv.config();

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(sampleProducts);
  console.log('Seed complete');
  process.exit();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
