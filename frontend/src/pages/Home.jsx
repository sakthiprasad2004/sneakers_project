import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { fetchProducts } from '../services/productService.js';

const fallbackProducts = [
  {
    _id: '1',
    name: 'AeroPulse Runner',
    brand: 'SneakPeek Labs',
    price: 220,
    stock: 24,
    description: 'Featherlight knit upper.',
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 60 * 6),
    dropStatus: 'live'
  },
  {
    _id: '2',
    name: 'Monochrome Glide',
    brand: 'SneakPeek Labs',
    price: 190,
    stock: 40,
    description: 'Minimal silhouette.',
    images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80'],
    isLiveDrop: false,
    dropTime: new Date(Date.now() + 1000 * 60 * 60 * 12)
  }
];

const Home = () => {
  const [products, setProducts] = useState(fallbackProducts);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProducts({ live: true });
        setProducts(data.slice(0, 4));
      } catch (err) {
        console.warn('Using fallback featured products');
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-14">
      <Hero />
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Featured</p>
            <h2 className="text-2xl font-semibold text-black">Live & upcoming drops</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
