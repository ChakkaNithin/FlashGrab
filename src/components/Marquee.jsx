import React from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../hooks/useCurrency';

export const Marquee = ({ products = [] }) => {
  const { formatPrice } = useCurrency();

  // If no products, return null
  if (!products || products.length === 0) return null;

  // Duplicate items array to make sure there's absolutely no visual seam in the scroller
  const doubleProducts = [...products, ...products, ...products];

  return (
    <div className="relative w-full overflow-hidden py-4 bg-[#111115]/30 border-y border-white/5">
      {/* Dynamic left and right fading shadow overlays */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10 pointer-events-none" />

      {/* Scrolling Row */}
      <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused]">
        {doubleProducts.map((product, index) => (
          <Link
            key={`${product.id}-marquee-${index}`}
            to={`/product/${product.handle}`}
            className="flex items-center gap-4 bg-[#16161C]/50 hover:bg-[#1E1E28] border border-white/5 hover:border-primary/20 px-4 py-3 mx-3.5 rounded-xl transition-all duration-300 w-64 flex-shrink-0 select-none group"
          >
            {/* Image */}
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="w-12 h-12 object-cover rounded-lg bg-neutral-900 border border-white/5 group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Details */}
            <div className="flex-grow min-w-0">
              <h4 className="font-outfit font-bold text-xs text-white/90 group-hover:text-primary transition-colors truncate">
                {product.title}
              </h4>
              <p className="font-mono font-black text-xs text-white/40 mt-1">
                {formatPrice(product.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
