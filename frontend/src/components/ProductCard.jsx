import React from 'react';
import { Link } from 'react-router-dom';
import LiveBadge from './LiveBadge.jsx';

const ProductCard = ({ product }) => {
  const status = product.dropStatus;
  const isLive = status === 'live';
  const soldOut = status === 'sold-out' || product.stock <= 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group relative block overflow-hidden rounded-3xl bg-white/80 shadow-soft ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/600x600'}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm uppercase tracking-[0.16em] text-slate-500">{product.brand}</p>
          {product.isLiveDrop && (
            <LiveBadge isLiveDrop dropTime={product.dropTime} status={status} />
          )}
        </div>
        <h3 className="text-lg font-semibold text-black">{product.name}</h3>
        <div className="flex items-center justify-between">
          <p className="text-base font-semibold text-black">${product.price}</p>
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
            {soldOut ? 'Sold out' : isLive ? 'Live' : 'In stock'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
