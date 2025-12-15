import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="space-y-4 text-center">
    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">404</p>
    <h1 className="text-3xl font-semibold text-black">Page not found</h1>
    <p className="text-slate-600">The drop you are looking for vanished. Head back home.</p>
    <Link to="/" className="btn-primary inline-flex">
      Back to home
    </Link>
  </section>
);

export default NotFound;
