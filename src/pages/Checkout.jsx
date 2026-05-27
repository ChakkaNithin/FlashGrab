import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useCurrency } from '../hooks/useCurrency';
import { BRAND_CONFIG } from '../config/social';

export const Checkout = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  // Total cart items count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotalINR = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  // Shipping Address Form State
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: '',
    paymentMethod: 'card'
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsProcessing(true);

    // Simulate Payment Gateway Authorization Delay (1.8 seconds)
    setTimeout(() => {
      setIsProcessing(false);
      clearCart(); // Reset cart state
      navigate('/order-confirmation', {
        state: {
          customerName: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.zip}`,
          subtotal: formatPrice(subtotalINR)
        }
      });
    }, 1800);
  };

  if (cart.length === 0) {
    return (
      <div className="py-32 max-w-7xl mx-auto px-4 text-center space-y-4">
        <h2 className="font-outfit font-black text-2xl uppercase text-white">Your Checkout is Empty</h2>
        <p className="text-white/40 text-sm max-w-xs mx-auto">Add some amazing limited deals to your cart before proceeding.</p>
        <Link to="/" className="btn-flash inline-block text-xs">Browse Hot Deals ⚡</Link>
      </div>
    );
  }

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back button */}
      <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-xs font-outfit font-bold uppercase tracking-widest mb-8 transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" />
        Return to Store
      </Link>

      <h1 className="font-outfit font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white mb-10">
        Secure Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Shipping Address & Payment Forms (7 cols) */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          
          {/* Customer Info Box */}
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-4">
            <h3 className="font-outfit font-bold text-sm uppercase tracking-wider text-primary">
              1. Customer Information
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <input
                required
                type="email"
                name="email"
                placeholder="Email Address for Order Tracking"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 focus:border-primary/50 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none transition-all"
              />
              <input
                required
                type="tel"
                name="phone"
                placeholder="Phone Number (e.g. +91 99999 99999)"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 focus:border-primary/50 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none transition-all"
              />
            </div>
          </div>

          {/* Shipping Address Box */}
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-4">
            <h3 className="font-outfit font-bold text-sm uppercase tracking-wider text-primary">
              2. Shipping Address
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
              />
              <input
                required
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
              />
            </div>
            <input
              required
              type="text"
              name="address"
              placeholder="Apartment, Street Address, Landmark"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
            />
            <div className="grid grid-cols-3 gap-4">
              <input
                required
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
              />
              <input
                required
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
              />
              <input
                required
                type="text"
                name="zip"
                placeholder="ZIP / Pincode"
                value={formData.zip}
                onChange={handleInputChange}
                className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
              />
            </div>
            <input
              required
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleInputChange}
              className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
            />
          </div>

          {/* Payment Method Selector Box */}
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-4">
            <h3 className="font-outfit font-bold text-sm uppercase tracking-wider text-primary">
              3. Secure Payment Gateway
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                className={`p-4 rounded-xl border-2 font-outfit font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all ${
                  formData.paymentMethod === 'card'
                    ? 'border-primary text-primary bg-primary/5'
                    : 'border-white/5 text-white/50'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Credit/Debit Card
              </button>
              
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                className={`p-4 rounded-xl border-2 font-outfit font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all ${
                  formData.paymentMethod === 'upi'
                    ? 'border-primary text-primary bg-primary/5'
                    : 'border-white/5 text-white/50'
                }`}
              >
                📱 UPI / NetBanking
              </button>
            </div>

            {formData.paymentMethod === 'card' ? (
              <div className="space-y-4 pt-2">
                <input
                  type="text"
                  placeholder="Cardholder Name"
                  className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
                />
                <input
                  type="text"
                  placeholder="16-Digit Card Number"
                  maxLength={16}
                  className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    maxLength={5}
                    className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
                  />
                  <input
                    type="password"
                    placeholder="CVV (3-digit)"
                    maxLength={3}
                    className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="pt-2">
                <input
                  type="text"
                  placeholder="Enter UPI ID (e.g. name@okhdfcbank)"
                  className="w-full bg-[#16161C] border border-white/5 text-white placeholder-white/30 rounded-lg p-3 text-sm outline-none"
                />
              </div>
            )}
          </div>

          {/* Secure Place Order Trigger Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="btn-flash w-full py-4 rounded-xl font-outfit font-black uppercase text-sm tracking-widest shadow-2xl transition-all"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Authorizing Gateway Transaction...
              </span>
            ) : (
              `Authorize Payment & Grab Deal — ${formatPrice(subtotalINR)}`
            )}
          </button>

        </form>

        {/* Right Side: Order Summary breakdown (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-5">
            <h3 className="font-outfit font-black text-sm uppercase tracking-wider text-white border-b border-white/5 pb-3">
              Order Summary ({cartCount} Items)
            </h3>

            {/* List products */}
            <div className="max-h-[220px] overflow-y-auto space-y-3.5 pr-1 no-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3.5 items-center justify-between">
                  <div className="flex gap-3 items-center min-w-0">
                    <img
                      src={item.product.images[0]}
                      alt=""
                      className="w-10 h-10 object-cover rounded bg-neutral-900 border border-white/5 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-outfit font-bold text-xs text-white/95 truncate">
                        {item.product.title}
                      </p>
                      <p className="text-[10px] text-white/40 font-mono mt-0.5">
                        Qty: {item.quantity} {item.selectedVariant ? `(${item.selectedVariant.title})` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-black text-xs text-white">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="h-px bg-white/5 my-3" />

            {/* Price breakdown summary */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs text-white/60">
                <span className="font-outfit font-bold">Items Subtotal</span>
                <span className="font-mono font-black text-white">{formatPrice(subtotalINR)}</span>
              </div>
              <div className="flex justify-between text-xs text-green-400">
                <span className="font-outfit font-bold">Worldwide Shipping</span>
                <span className="font-outfit font-black uppercase text-[10px] bg-green-500/20 px-2 py-0.5 rounded">
                  FREE ✅
                </span>
              </div>
              <div className="h-px bg-white/5 my-2" />
              <div className="flex justify-between items-baseline">
                <span className="font-outfit font-black text-sm uppercase text-white">Total Amount</span>
                <span className="font-outfit font-black text-lg text-gradient-primary">
                  {formatPrice(subtotalINR)}
                </span>
              </div>
            </div>

            {/* Trust badge */}
            <div className="p-3 bg-[#111115] border border-white/5 rounded-xl space-y-2 text-[10px] text-white/40 leading-normal">
              <p className="flex items-center gap-1.5 font-outfit font-bold text-white/80">
                <Truck className="w-3.5 h-3.5 text-green-400" />
                {BRAND_CONFIG.shippingPolicy.badge}
              </p>
              <p className="flex items-center gap-1.5 font-outfit font-bold text-white/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFB800]" />
                Razorpay Protected Security System
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
