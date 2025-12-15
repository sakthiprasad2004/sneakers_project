import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Auth = () => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login, register, loading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === 'login') {
        await login({ email: form.email, password: form.password });
      } else {
        await register(form);
      }
      navigate(from, { replace: true });
    } catch (err) {
      /* handled in context */
    }
  };

  return (
    <section className="mx-auto max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Access</p>
        <h1 className="text-3xl font-semibold text-black">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="text-slate-600">Minimal sign-in to unlock drops and cart sync.</p>
      </div>
      <div className="rounded-3xl bg-white px-6 py-6 shadow-soft ring-1 ring-slate-100">
        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm shadow-soft focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Avery Cole"
                required
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm shadow-soft focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="you@sneakpeek.com"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm shadow-soft focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-sm text-rose-500">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-slate-600">
          {mode === 'login' ? 'No account yet?' : 'Already have an account?'}{' '}
          <button
            className="font-semibold text-black hover:underline"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          >
            {mode === 'login' ? 'Register' : 'Login'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Auth;
