import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const orderId = searchParams.get('orderId');
    const status = searchParams.get('status');

    // Auto redirect after 3 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate, searchParams]);

  return (
    <section className="flex items-center justify-center min-h-[60vh]">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="flex justify-center">
          <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-green-100">
            <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-semibold text-black">Payment Successful!</h1>
          <p className="text-slate-600 mt-2">Your order has been confirmed and is being processed.</p>
        </div>
        <div className="rounded-2xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-left">
          <p className="text-slate-600"><span className="font-semibold">Status:</span> Order confirmed</p>
          <p className="text-slate-600 mt-1"><span className="font-semibold">Next:</span> You will receive an email confirmation shortly.</p>
        </div>
        <p className="text-xs text-slate-500">Redirecting you home in 3 seconds...</p>
      </div>
    </section>
  );
};

export default PaymentSuccess;
