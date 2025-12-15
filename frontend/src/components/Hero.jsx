import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-14 shadow-soft">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 shadow-soft ring-1 ring-slate-100">
            SneakPeek — Live Drops
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-black md:text-5xl">
            Apple-clean sneaker drops, crafted for the street.
          </h1>
          <p className="max-w-xl text-lg text-slate-600">
            Discover curated sneakers and streetwear with a minimalist, gallery-grade shopping flow.
            Live countdowns. Soft shadows. Zero noise.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary">
              Shop the drop
            </Link>
            <Link
              to="/drops"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              View live timers
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-10 -top-10 h-64 w-64 rounded-full bg-gradient-to-br from-black/10 via-slate-500/10 to-white/10 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-52 w-52 rounded-full bg-gradient-to-br from-slate-900/10 to-white/5 blur-3xl" />
          <div className="relative overflow-hidden rounded-[28px] bg-white shadow-soft ring-1 ring-slate-100">
            <img
              src="https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1600&q=80"
              alt="Sneaker on pedestal"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
