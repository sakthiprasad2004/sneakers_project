import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    description: { type: String, default: '' },
    images: [{ type: String }],
    tags: [{ type: String }],
    sizes: [{ type: String }],
    isLiveDrop: { type: Boolean, default: false },
    dropTime: { type: Date, default: null }
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

productSchema.virtual('dropStatus').get(function () {
  if (!this.isLiveDrop) return 'standard';
  if (this.stock <= 0) return 'sold-out';
  if (!this.dropTime) return 'live';
  const now = Date.now();
  const dropMs = new Date(this.dropTime).getTime();
  if (now < dropMs) return 'coming-soon';
  return 'live';
});

const Product = mongoose.model('Product', productSchema);
export default Product;
