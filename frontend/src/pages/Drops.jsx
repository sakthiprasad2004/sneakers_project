import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { fetchProducts } from '../services/productService.js';

const Drops = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProducts({ live: true });
        setProducts(data);
      } catch (err) {
        console.error('Failed to load drops');
      }
    };
    load();
  }, []);

  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Live Drops</p>
        <h1 className="text-3xl font-semibold text-black">Countdown to releases</h1>
        <p className="text-slate-600">Clean timers. Minimal noise. Tap a card to view the story.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Drops;
