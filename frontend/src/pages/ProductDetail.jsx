import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LiveBadge from '../components/LiveBadge.jsx';
import { fetchProduct } from '../services/productService.js';
import { useCart } from '../context/CartContext.jsx';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProduct(id);
        setProduct(data);
      } catch (err) {
        console.error('Product not found');
      }
    };
    load();
  }, [id]);

  if (!product) return <p className="text-sm text-slate-500">Loading...</p>;

  const status = product.dropStatus;
  const soldOut = status === 'sold-out' || product.stock <= 0;

  return (
    <section className="grid gap-10 md:grid-cols-2 md:items-start">
      <div className="relative overflow-hidden rounded-[28px] bg-white shadow-soft ring-1 ring-slate-100">
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/800x800'}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">{product.brand}</p>
          <h1 className="text-3xl font-semibold text-black">{product.name}</h1>
          <p className="text-lg text-slate-600">{product.description}</p>
          {product.isLiveDrop && (
            <LiveBadge isLiveDrop dropTime={product.dropTime} status={status} />
          )}
        </div>
        <p className="text-2xl font-semibold text-black">${product.price}</p>
        <div className="flex items-center gap-4">
          <label className="text-sm font-semibold text-slate-700">Qty</label>
          <input
            type="number"
            min="1"
            max="10"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-16 rounded-full border border-slate-200 px-3 py-2 text-center text-sm shadow-soft focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            disabled={soldOut}
            onClick={() => addItem(product, quantity)}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {soldOut ? 'Sold out' : 'Add to cart'}
          </button>
        </div>
        <div className="space-y-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <p>• Free express shipping on all drops.</p>
          <p>• 30-day no-questions returns.</p>
          <p>• Secure checkout. Minimal steps.</p>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
