import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Heart, ShoppingBag, Star, Timer } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useCurrency } from '../hooks/useCurrency';

export const ProductCard = ({ product, showTimer = false }) => {
  const { formatPrice } = useCurrency();
  const addToCart = useCartStore((state) => state.addToCart);
  
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  // 1. Wishlist logic with LocalStorage
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('flashgrab_wishlist') || '[]');
    setIsWishlisted(wishlist.includes(product.id));
  }, [product.id]);

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const wishlist = JSON.parse(localStorage.getItem('flashgrab_wishlist') || '[]');
    let updated;
    if (isWishlisted) {
      updated = wishlist.filter(id => id !== product.id);
    } else {
      updated = [...wishlist, product.id];
    }
    localStorage.setItem('flashgrab_wishlist', JSON.stringify(updated));
    setIsWishlisted(!isWishlisted);
  };

  // 2. Add-to-cart feedback logic
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!product.availableForSale) return;
    
    addToCart(product, product.variants?.[0] || null, 1);
    setIsAdded(true);
    
    setTimeout(() => {
      setIsAdded(false);
    }, 1000);
  };

  // 3. Countdown timer logic (ticking down to midnight local time)
  useEffect(() => {
    if (!showTimer) return;
    
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Next midnight
      
      const diff = midnight - now;
      
      const hrs = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
      const mins = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
      const secs = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
      
      setTimeLeft(`${hrs}:${mins}:${secs}`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [showTimer]);

  // 4. Framer Motion 3D Tilt Setup
  const x = useMotionValue(200);
  const y = useMotionValue(200);
  
  // Transform mouse coordinate input to rotation degrees
  const rotateX = useTransform(y, [0, 400], [10, -10]);
  const rotateY = useTransform(x, [0, 400], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set((mouseX / width) * 400);
    y.set((mouseY / height) * 400);
  };

  const handleMouseLeave = () => {
    x.set(200);
    y.set(200);
  };

  // Calculate discount percentage
  const discountPercent = product.compareAtPrice && product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col w-full rounded-xl glass-card border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/30 group hover:shadow-[0_0_25px_rgba(255,69,0,0.15)] cursor-pointer"
      whileHover={{ y: -5 }}
    >
      <Link to={`/product/${product.handle}`} className="flex flex-col h-full z-10">
        
        {/* Card Header Media area */}
        <div className="relative aspect-square w-full overflow-hidden bg-neutral-900/40">
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
          />
          
          {/* Out of Stock Overlay */}
          {!product.availableForSale && (
            <div className="absolute inset-0 bg-black/75 flex items-center justify-center backdrop-blur-sm z-20">
              <span className="font-outfit font-black text-sm tracking-wider uppercase bg-red-600 px-4 py-2 rounded shadow-md text-white border border-red-500">
                Out of Stock
              </span>
            </div>
          )}

          {/* Discount Tag */}
          {discountPercent > 0 && product.availableForSale && (
            <div className="absolute top-3 left-3 bg-[#FF4500] text-white text-xs font-outfit font-extrabold px-2.5 py-1 rounded-md shadow-md z-15 border border-[#FF8C00]/30 animate-pulse">
              ⚡ {discountPercent}% OFF
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={toggleWishlist}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-15 ${
              isWishlisted 
                ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' 
                : 'bg-black/45 text-white/80 hover:text-white hover:bg-black/60 hover:scale-105'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Mini Flash Countdown Header (Exclusive to Flash Deals Section) */}
          {showTimer && product.availableForSale && (
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3 pt-8 flex items-center gap-1.5 z-15 text-[#FFB800]">
              <Timer className="w-4 h-4 animate-bounce" />
              <span className="font-outfit font-bold text-xs uppercase tracking-wider">Ends in:</span>
              <span className="font-mono font-black text-sm text-white tracking-widest bg-primary/25 px-2 py-0.5 rounded border border-[#FF4500]/30">
                {timeLeft || '00:00:00'}
              </span>
            </div>
          )}
        </div>

        {/* Card Content details */}
        <div className="flex flex-col flex-grow p-4">
          {/* Product Category/Type fallback */}
          <div className="text-white/40 text-[10px] uppercase font-outfit font-bold tracking-widest mb-1">
            {product.collections?.[0]?.replace(/-/g, ' ') || 'Hot Deal'}
          </div>
          
          {/* Title */}
          <h3 className="font-outfit font-bold text-base text-white/90 group-hover:text-primary transition-colors duration-300 line-clamp-2 min-h-[3rem]">
            {product.title}
          </h3>

          {/* Ratings */}
          <div className="flex items-center gap-1 mt-2 mb-3">
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < Math.floor(product.rating || 4.5)
                    ? 'text-[#FFB800] fill-[#FFB800]'
                    : 'text-neutral-700'
                }`}
              />
            ))}
            <span className="text-white/50 font-outfit text-xs font-bold ml-1">
              {product.rating || '4.5'}
            </span>
          </div>

          {/* Pricing Row */}
          <div className="mt-auto flex items-end gap-2.5">
            <span className="font-outfit font-black text-lg text-white">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="font-outfit text-xs text-white/40 line-through mb-0.5">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Interactive Button */}
          <motion.button
            onClick={handleAddToCart}
            disabled={!product.availableForSale}
            whileTap={product.availableForSale ? { scale: 0.95 } : {}}
            className={`w-full mt-4 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-outfit font-black text-xs uppercase tracking-widest transition-all duration-300 z-20 ${
              !product.availableForSale
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed border border-neutral-700/20'
                : isAdded
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-primary hover:bg-[#FF5714] text-white shadow-md hover:shadow-primary/20 border border-primary/20'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {isAdded ? "Added!" : "Grab Now"}
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
};
