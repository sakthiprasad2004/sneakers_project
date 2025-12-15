import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-black/80 ${isActive ? 'text-black' : 'text-slate-500'}`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const { pathname } = useLocation();
  const cartCount = items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-lg font-semibold tracking-tight text-black">
            SneakPeek
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
            <NavLink to="/drops" className={navLinkClass}>
              Live Drops
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/cart" className="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold">
            Cart ({cartCount})
          </Link>
          {user ? (
            <button
              className="rounded-full bg-black px-3 py-1 text-sm font-semibold text-white shadow-soft hover:-translate-y-0.5 transition"
              onClick={logout}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/auth"
              state={{ from: pathname }}
              className="rounded-full bg-black px-3 py-1 text-sm font-semibold text-white shadow-soft hover:-translate-y-0.5 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
