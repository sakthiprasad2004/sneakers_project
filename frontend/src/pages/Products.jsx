import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { fetchProducts } from '../services/productService.js';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products', err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Collection</p>
          <h1 className="text-3xl font-semibold text-black">Sneakers & Streetwear</h1>
        </div>
      </div>
      {loading ? (
        <p className="text-sm text-slate-500">Loading products...</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Products;
