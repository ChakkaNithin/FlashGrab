import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Truck, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useCurrency } from '../hooks/useCurrency';
import { BRAND_CONFIG } from '../config/social';

export const Cart = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  
  const cart = useCartStore((state) => state.cart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotalINR = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[80vh]">
      <h1 className="font-outfit font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white mb-10">
        Shopping Bag
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-[#111115]/30 rounded-2xl border border-white/5 max-w-md mx-auto space-y-6">
          <div className="p-4 bg-white/5 rounded-full inline-block text-white/30">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <div>
            <h3 className="font-outfit font-bold text-lg text-white">Your Cart is Empty</h3>
            <p className="text-xs text-white/40 mt-1.5 leading-relaxed">
              Looks like you haven't grabbed any flash deals yet! Start shopping before prices reset.
            </p>
          </div>
          <Link to="/" className="btn-flash inline-block text-xs font-bold px-6 py-3.5 uppercase tracking-wider">
            Start Grabbing Deals ⚡
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Cart Items List (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const discountPercent = item.product.compareAtPrice && item.product.compareAtPrice > item.product.price
                ? Math.round(((item.product.compareAtPrice - item.product.price) / item.product.compareAtPrice) * 100)
                : 0;

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 bg-[#111115] border border-white/5 rounded-2xl relative hover:border-white/10 transition-all items-center"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-20 h-20 object-cover rounded-xl bg-neutral-900 border border-white/5 flex-shrink-0"
                  />
                  
                  <div className="flex-grow min-w-0 text-center sm:text-left">
                    <h3 className="font-outfit font-bold text-base text-white truncate pr-0 sm:pr-8 hover:text-primary transition-colors">
                      {item.product.title}
                    </h3>
                    {item.selectedVariant && (
                      <span className="text-[10px] text-white/45 uppercase font-outfit tracking-widest block mt-0.5">
                        Specification: {item.selectedVariant.title}
                      </span>
                    )}

                    {/* Price converted */}
                    <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                      <span className="font-outfit font-black text-sm text-white">
                        {formatPrice(item.product.price)}
                      </span>
                      {discountPercent > 0 && (
                        <span className="font-outfit text-xs text-white/40 line-through">
                          {formatPrice(item.product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity adjustments */}
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="flex items-center bg-[#1C1C24] border border-white/5 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-white/50 hover:text-white transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-mono text-xs font-black text-white px-3">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-white/50 hover:text-white transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/30 hover:text-red-500 transition-colors p-2 rounded bg-[#16161C] border border-white/5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Order Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-5">
              <h3 className="font-outfit font-black text-sm uppercase tracking-wider text-white border-b border-white/5 pb-3">
                Order Summary
              </h3>

              <div className="space-y-2.5">
                <div className="flex justify-between text-xs text-white/60">
                  <span className="font-outfit font-bold">Items ({cartCount})</span>
                  <span className="font-mono font-black text-white">{formatPrice(subtotalINR)}</span>
                </div>
                <div className="flex justify-between text-xs text-green-400">
                  <span className="font-outfit font-bold">Shipping Delivery</span>
                  <span className="font-outfit font-black uppercase text-[10px] bg-green-500/20 px-2 py-0.5 rounded">
                    FREE ✅
                  </span>
                </div>
                <div className="h-px bg-white/5 my-2" />
                <div className="flex justify-between items-baseline">
                  <span className="font-outfit font-black text-xs uppercase text-white">Subtotal</span>
                  <span className="font-outfit font-black text-xl text-gradient-primary">
                    {formatPrice(subtotalINR)}
                  </span>
                </div>
              </div>

              {/* Free worldwide badge */}
              <div className="p-3 bg-[#111115] border border-white/5 rounded-xl text-[10px] text-white/40 space-y-1.5 leading-normal">
                <p className="flex items-center gap-1.5 font-outfit font-bold text-white/80 text-green-400">
                  <Truck className="w-3.5 h-3.5" />
                  {BRAND_CONFIG.shippingPolicy.badge}
                </p>
                <p className="flex items-center gap-1.5 font-outfit font-bold text-white/80 text-[#06B6D4]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Razorpay SSL Protected Checkouts
                </p>
              </div>

              <Link to="/checkout" className="btn-flash w-full text-center block text-xs font-black uppercase py-3.5 rounded-xl shadow-lg">
                Proceed to Secure Checkout
              </Link>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
