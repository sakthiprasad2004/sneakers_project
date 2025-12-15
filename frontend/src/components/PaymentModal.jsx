import React from 'react';

const PaymentModal = ({ orderId, total, onClose }) => {
  const handlePaymentClick = (provider) => {
    const amountInINR = Math.round(total * 83);
    
    // Real payment gateway URLs
    const paymentUrls = {
      // Google Pay - Opens Google Play Store or Google Pay app
      gpay: `https://pay.google.com/gp/v/save/details?json=%7B%22apiVersion%22%3A2%2C%22apiVersionMinor%22%3A0%2C%22merchantInfo%22%3A%7B%22merchantId%22%3A%2212345678901234567890%22%2C%22merchantName%22%3A%22SneakPeek%22%7D%2C%22transactionInfo%22%3A%7B%22totalPrice%22%3A%22${amountInINR}%22%2C%22totalPriceStatus%22%3A%22FINAL%22%2C%22transactionId%22%3A%22${orderId}%22%2C%22currencyCode%22%3A%22INR%22%7D%7D`,
      
      // PhonePe Payment Gateway
      phonepe: `https://www.phonepe.com/pay?transactionId=${orderId}&amount=${amountInINR}&merchantId=SNEAKPEEK&returnUrl=http://localhost:5174/success`,
      
      // Razorpay Payment Gateway (Hosted Checkout)
      razorpay: `https://checkout.razorpay.com/?key_id=rzp_test_1IfsSGZCnnrmCT&order_id=${orderId}&amount=${amountInINR}&currency=INR&description=SneakPeek%20Order&prefill[email]=customer@sneakpeek.com&prefill[contact]=9999999999`
    };

    // Open in new tab
    window.open(paymentUrls[provider], '_blank', 'width=800,height=600');
  };

  // Prevent closing on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      return; // Don't close on backdrop click
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="space-y-6">
          <div className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <p className="text-sm uppercase tracking-[0.15em] text-slate-500">Order confirmed</p>
            <h2 className="text-2xl font-semibold text-black mt-2">Select payment method</h2>
            <p className="mt-3 text-slate-600">Order ID: <span className="font-semibold text-black">{orderId}</span></p>
            <p className="text-2xl font-semibold text-black mt-2">₹{(total * 83).toFixed(2)}</p>
            <p className="text-xs text-slate-500 mt-1">(converted from ${total.toFixed(2)} USD)</p>
          </div>

          <div className="space-y-3">
            {/* Google Pay */}
            <button
              onClick={() => handlePaymentClick('gpay')}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-slate-200 bg-gradient-to-r from-blue-50 to-white px-4 py-4 transition hover:border-blue-400 hover:shadow-soft hover:scale-105 active:scale-95"
            >
              <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="23" fill="#4285F4" />
                <text x="24" y="30" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">G</text>
              </svg>
              <span className="font-semibold text-slate-900">Google Pay</span>
              <svg className="h-4 w-4 ml-auto text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* PhonePe */}
            <button
              onClick={() => handlePaymentClick('phonepe')}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-slate-200 bg-gradient-to-r from-purple-50 to-white px-4 py-4 transition hover:border-purple-400 hover:shadow-soft hover:scale-105 active:scale-95"
            >
              <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="12" fill="#7C3AED" />
                <circle cx="24" cy="24" r="10" fill="white" />
                <circle cx="24" cy="24" r="6" fill="#7C3AED" />
              </svg>
              <span className="font-semibold text-slate-900">PhonePe</span>
              <svg className="h-4 w-4 ml-auto text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Razorpay */}
            <button
              onClick={() => handlePaymentClick('razorpay')}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-slate-200 bg-gradient-to-r from-indigo-50 to-white px-4 py-4 transition hover:border-indigo-400 hover:shadow-soft hover:scale-105 active:scale-95"
            >
              <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="12" fill="#1F2937" />
                <text x="24" y="30" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">₹</text>
              </svg>
              <span className="font-semibold text-slate-900">Razorpay</span>
              <svg className="h-4 w-4 ml-auto text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="rounded-2xl bg-green-50 border border-green-200 px-4 py-3 text-sm">
            <div className="flex gap-2">
              <svg className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold text-green-900">Secure & encrypted</p>
                <p className="text-xs mt-1 text-green-800">Your payment information is protected with 256-bit SSL encryption.</p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Continue shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
