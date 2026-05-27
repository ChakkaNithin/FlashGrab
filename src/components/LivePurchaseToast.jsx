import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { MOCK_PRODUCTS } from '../services/shopify';

const INDIAN_CITIES = [
  'Mumbai', 'Bangalore', 'Delhi', 'Hyderabad', 'Chennai', 
  'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Goa', 
  'New York', 'London', 'Dubai', 'Sydney', 'Tokyo'
];

export const LivePurchaseToast = () => {
  const [activeNotification, setActiveNotification] = useState(null);

  useEffect(() => {
    const triggerNotification = () => {
      // Pick a random product
      const product = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
      // Pick a random city
      const city = INDIAN_CITIES[Math.floor(Math.random() * INDIAN_CITIES.length)];
      // Pick random minutes
      const mins = Math.floor(Math.random() * 8) + 1;

      setActiveNotification({
        city,
        productTitle: product.title,
        productImage: product.images[0],
        timeAgo: `${mins}m ago`
      });

      // Hide after 5 seconds
      setTimeout(() => {
        setActiveNotification(null);
      }, 5000);
    };

    // Trigger first toast after 10 seconds, then repeat every 25 seconds
    const firstTimeout = setTimeout(triggerNotification, 10000);
    const interval = setInterval(triggerNotification, 25000);

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {activeNotification && (
        <motion.div
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -50, scale: 0.9 }}
          className="fixed bottom-5 left-5 z-40 max-w-sm glass-card border border-primary/20 rounded-2xl p-3.5 shadow-2xl flex items-center gap-3.5 select-none pointer-events-none"
        >
          <div className="relative">
            <img
              src={activeNotification.productImage}
              alt=""
              className="w-12 h-12 object-cover rounded-lg border border-white/5 bg-neutral-900 flex-shrink-0"
            />
            <div className="absolute -bottom-1 -right-1 bg-primary p-1 rounded-full text-white shadow-md">
              <ShoppingBag className="w-2.5 h-2.5" />
            </div>
          </div>

          <div className="flex-grow min-w-0 pr-2">
            <p className="text-[11px] text-white/50 font-outfit font-bold tracking-wide uppercase">
              ⚡ Live Flash Grab!
            </p>
            <p className="text-xs font-outfit text-white/90 leading-snug mt-0.5 truncate">
              Someone in <span className="text-secondary font-bold">{activeNotification.city}</span> grabbed
            </p>
            <p className="text-xs font-outfit font-black text-primary truncate leading-normal">
              {activeNotification.productTitle}
            </p>
            <span className="text-[9px] font-mono text-white/30 block mt-0.5">
              {activeNotification.timeAgo}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
