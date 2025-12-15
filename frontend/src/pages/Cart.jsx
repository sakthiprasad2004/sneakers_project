import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PaymentModal from '../components/PaymentModal.jsx';
import { useCart } from '../context/CartContext.jsx';
import { createOrder } from '../services/orderService.js';

const Cart = () => {
  const { items, removeItem, clear, total } = useCart();
  const [message, setMessage] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleCheckout = async () => {
    try {
      const order = await createOrder(
        items.map((i) => ({ product: i.product._id, quantity: i.quantity }))
      );
      setOrderId(order._id);
      setShowPayment(true);
    } catch (err) {
      setMessage('Login required to place order.');
    }
  };

  const handlePaymentClose = () => {
    setShowPayment(false);
    setOrderId(null);
    clear();
  };

  if (!items.length) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-black">Your cart</h1>
        <p className="text-slate-600">Cart is empty. Discover the latest drops.</p>
        <Link to="/products" className="btn-primary">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Cart</p>
          <h1 className="text-3xl font-semibold text-black">Your selection</h1>
        </div>
        <button onClick={clear} className="text-sm font-semibold text-slate-500 hover:text-black">
          Clear
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.product._id}
            className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-slate-100 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.product.images?.[0]}
                alt={item.product.name}
                className="h-20 w-20 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-slate-500">{item.product.brand}</p>
                <h3 className="text-lg font-semibold text-black">{item.product.name}</h3>
                <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-lg font-semibold text-black">${item.product.price}</p>
              <button
                className="text-sm font-semibold text-slate-500 hover:text-black"
                onClick={() => removeItem(item.product._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-600">Total</p>
          <p className="text-2xl font-semibold text-black">${total.toFixed(2)}</p>
        </div>
        <button onClick={handleCheckout} className="btn-primary">
          Place order
        </button>
      </div>
      {message && <p className="text-sm text-slate-600">{message}</p>}
      {showPayment && orderId && (
        <PaymentModal orderId={orderId} total={total} onClose={handlePaymentClose} />
      )}
    </section>
  );
};

export default Cart;
