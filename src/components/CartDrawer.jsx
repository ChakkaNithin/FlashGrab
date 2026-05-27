import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useCurrency } from '../hooks/useCurrency';
import { BRAND_CONFIG } from '../config/social';

export const CartDrawer = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  
  // Zustand State hooks
  const isOpen = useCartStore((state) => state.isOpen);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const cart = useCartStore((state) => state.cart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  
  // Calculate Subtotal in INR base and let hook convert it dynamically
  const subtotalINR = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  const handleCheckoutClick = () => {
    toggleCart(false); // Close drawer
    navigate('/checkout');
  };

  const handleShopNowClick = () => {
    toggleCart(false);
    navigate('/');
    setTimeout(() => {
      document.getElementById('flash-deals')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 1. Backdrop dark blur click to close overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => toggleCart(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* 2. Slide in Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-[#0C0C0C] border-l border-white/5 shadow-2xl flex flex-col z-50"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-outfit font-black text-lg uppercase tracking-wider text-white">
                  Your Cart
                </span>
                <span className="bg-primary/25 border border-primary/40 text-primary font-outfit font-bold text-xs px-2.5 py-0.5 rounded-full">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                onClick={() => toggleCart(false)}
                className="p-2 text-white/50 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Middle Product List Scroll Area */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4 no-scrollbar">
              {cart.length === 0 ? (
                /* Empty state */
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-5">
                  <div className="p-4 bg-white/5 rounded-full border border-white/5 text-white/30 animate-pulse">
                    <Truck className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-bold text-lg text-white">Your Cart is Empty</h3>
                    <p className="text-sm text-white/40 mt-1 max-w-[250px] mx-auto">
                      Start grabbing deals before they are gone!
                    </p>
                  </div>
                  <button
                    onClick={handleShopNowClick}
                    className="btn-flash w-full text-xs font-black"
                  >
                    Start Grabbing Deals ⚡
                  </button>
                </div>
              ) : (
                /* Product items list */
                cart.map((item) => {
                  const discountPercent = item.product.compareAtPrice && item.product.compareAtPrice > item.product.price
                    ? Math.round(((item.product.compareAtPrice - item.product.price) / item.product.compareAtPrice) * 100)
                    : 0;

                  return (
                    <motion.div
                      layout
                      key={item.id}
                      className="flex gap-4 p-3 bg-[#111115] border border-white/5 rounded-xl group relative hover:border-white/10 transition-all"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-16 h-16 object-cover rounded-lg bg-neutral-900 border border-white/5 flex-shrink-0"
                      />
                      
                      <div className="flex-grow min-w-0">
                        <div className="font-outfit font-bold text-sm text-white truncate pr-6 group-hover:text-primary transition-colors">
                          {item.product.title}
                        </div>
                        {item.selectedVariant && (
                          <div className="text-[10px] text-white/40 uppercase font-outfit tracking-wider mt-0.5">
                            Variant: {item.selectedVariant.title}
                          </div>
                        )}
                        
                        {/* Dynamic converted pricing */}
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-outfit font-black text-sm text-white">
                            {formatPrice(item.product.price)}
                          </span>
                          {discountPercent > 0 && (
                            <span className="font-outfit text-[10px] text-white/40 line-through">
                              {formatPrice(item.product.compareAtPrice)}
                            </span>
                          )}
                        </div>

                        {/* Controls (minus/qty/plus) */}
                        <div className="flex items-center gap-3.5 mt-3">
                          <div className="flex items-center bg-[#1C1C24] border border-white/5 rounded-md overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 text-white/50 hover:text-white transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-xs font-black text-white px-2.5">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-white/50 hover:text-white transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute top-3 right-3 text-white/30 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Bottom Checkout details */}
            {cart.length > 0 && (
              <div className="p-5 bg-[#111115] border-t border-white/5 space-y-4">
                
                {/* Free shipping banner */}
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-green-500/10 border border-green-500/25 text-green-400">
                  <Truck className="w-5 h-5 flex-shrink-0 animate-pulse" />
                  <div className="text-xs font-outfit font-bold">
                    {BRAND_CONFIG.shippingPolicy.badge}
                  </div>
                </div>

                {/* Subtotal Row */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-white/60">
                    <span className="font-outfit font-bold">Subtotal</span>
                    <span className="font-mono font-black text-white">{formatPrice(subtotalINR)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-400">
                    <span className="font-outfit font-bold">Shipping</span>
                    <span className="font-outfit font-black uppercase tracking-wider text-[11px] bg-green-500/20 px-2 py-0.5 rounded">
                      FREE ✅
                    </span>
                  </div>
                  <div className="h-px bg-white/5 my-2" />
                  <div className="flex justify-between items-baseline">
                    <span className="font-outfit font-black text-base uppercase text-white">Total</span>
                    <span className="font-outfit font-black text-xl text-gradient-primary">
                      {formatPrice(subtotalINR)}
                    </span>
                  </div>
                </div>

                {/* Return Notice Summary */}
                <div className="text-[10px] text-white/30 leading-normal font-medium bg-[#0C0C0C] p-3 rounded border border-white/5">
                  🛡️ <span className="font-bold text-white/50">Easy Shield Return:</span> {BRAND_CONFIG.returnPolicy.text}
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckoutClick}
                  className="btn-flash w-full py-3.5 rounded-xl font-outfit font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-5 h-5" />
                  Grab and Checkout Now
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
