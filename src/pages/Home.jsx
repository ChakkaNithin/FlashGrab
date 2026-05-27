import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, Flame, Timer, ShoppingBag, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';
import { ThreeHeroCanvas } from '../components/ThreeHeroCanvas';
import { ProductCard } from '../components/ProductCard';
import { Marquee } from '../components/Marquee';
import { shopifyService } from '../services/shopify';
import { useCurrency } from '../hooks/useCurrency';
import { BRAND_CONFIG } from '../config/social';

// Seasonal picks months logic as specified in requirements
const getSeason = () => {
  const month = new Date().getMonth() + 1;
  if ([3, 4, 5, 6].includes(month)) {
    return { label: 'Summer Picks', emoji: '☀️', handle: 'summer-deals' };
  }
  if ([7, 8, 9].includes(month)) {
    return { label: 'Monsoon Must-Haves', emoji: '🌧️', handle: 'monsoon-essentials' };
  }
  if ([10, 11].includes(month)) {
    return { label: 'Festive Specials', emoji: '🪔', handle: 'festive-season' };
  }
  return { label: 'Winter Warmers', emoji: '❄️', handle: 'winter-collection' };
};

export const Home = () => {
  const { formatPrice } = useCurrency();
  const season = getSeason();

  // Page States
  const [seasonalProducts, setSeasonalProducts] = useState([]);
  const [flashProducts, setFlashProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  
  // Timer States
  const [hrs, setHrs] = useState('00');
  const [mins, setMins] = useState('00');
  const [secs, setSecs] = useState('00');

  useEffect(() => {
    const loadProducts = async () => {
      // 1. Fetch seasonal recommendations
      const seasonal = await shopifyService.getCollectionProducts(season.handle, 8);
      setSeasonalProducts(seasonal);

      // 2. Fetch flash deals (tagged with 'flash-deal')
      const flash = await shopifyService.getProductsByTag('flash-deal', 4);
      setFlashProducts(flash);

      // 3. Fetch best selling products for infinite marquee scroller
      const trending = await shopifyService.getTrendingProducts(12);
      setTrendingProducts(trending);
    };

    loadProducts();
  }, [season.handle]);

  // Flip card countdown clock logic ticking down to midnight IST
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Midnight of next day
      
      const diff = midnight - now;

      const h = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
      const m = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
      const s = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');

      setHrs(h);
      setMins(m);
      setSecs(s);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleHeroCTAClick = () => {
    document.getElementById('flash-deals')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Fixed categories list matching storefront requirements
  const categories = [
    { handle: 'electronics', label: 'Electronics', count: 18, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
    { handle: 'home-kitchen', label: 'Home & Kitchen', count: 12, image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500' },
    { handle: 'fashion', label: 'Fashion Store', count: 24, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500' },
    { handle: 'gaming', label: 'Gaming Gear', count: 9, image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500' },
  ];

  return (
    <div className="relative w-full">

      {/* --- SECTION 2: HERO --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Three.js animated micro-particle system */}
        <ThreeHeroCanvas />

        {/* Breathing glowing neon backdrop auroras */}
        <div className="absolute top-[10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#FF4500]/15 blur-[150px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#FFB800]/10 blur-[150px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

        {/* Foreground Layout */}
        <div className="relative max-w-5xl mx-auto px-4 text-center z-10 space-y-6 md:space-y-8 pointer-events-auto">
          {/* Tagline Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#FF4500]/15 border border-[#FF4500]/30 px-4.5 py-1.5 rounded-full"
          >
            <span className="animate-ping w-2 h-2 rounded-full bg-primary" />
            <span className="font-outfit font-black text-xs uppercase tracking-widest text-[#FF4500]">
              ⚡ FLASH DEALS — LIVE NOW
            </span>
          </motion.div>

          {/* Staggered Heading */}
          <h1 className="font-outfit font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-[0.95] text-white">
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="block"
            >
              Deals That
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="block text-gradient-primary"
            >
              Grab You First
            </motion.span>
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/60 font-outfit text-sm sm:text-lg max-w-xl mx-auto tracking-wide leading-relaxed"
          >
            Grab The Movement — Shop the world's best trending dropship items, shipped free worldwide with zero hidden fees.
          </motion.p>

          {/* Countdown Clock Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-3.5 sm:gap-6 py-4"
          >
            {/* Hours */}
            <div className="flex flex-col items-center">
              <div className="flex gap-1">
                {hrs.split('').map((char, i) => (
                  <span key={`h-${i}`} className="w-9 h-14 sm:w-12 sm:h-18 rounded-lg glass-card flex items-center justify-center font-mono font-black text-2xl sm:text-4xl text-[#FFB800] border-b-2 border-primary">
                    {char}
                  </span>
                ))}
              </div>
              <span className="text-[10px] uppercase font-outfit font-bold tracking-widest text-white/40 mt-2">Hours</span>
            </div>

            <span className="text-xl sm:text-3xl text-white/40 font-bold mb-6">:</span>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <div className="flex gap-1">
                {mins.split('').map((char, i) => (
                  <span key={`m-${i}`} className="w-9 h-14 sm:w-12 sm:h-18 rounded-lg glass-card flex items-center justify-center font-mono font-black text-2xl sm:text-4xl text-[#FFB800] border-b-2 border-primary">
                    {char}
                  </span>
                ))}
              </div>
              <span className="text-[10px] uppercase font-outfit font-bold tracking-widest text-white/40 mt-2">Minutes</span>
            </div>

            <span className="text-xl sm:text-3xl text-white/40 font-bold mb-6">:</span>

            {/* Seconds */}
            <div className="flex flex-col items-center">
              <div className="flex gap-1">
                {secs.split('').map((char, i) => (
                  <span key={`s-${i}`} className="w-9 h-14 sm:w-12 sm:h-18 rounded-lg glass-card flex items-center justify-center font-mono font-black text-2xl sm:text-4xl text-[#FF4500] border-b-2 border-secondary animate-pulse">
                    {char}
                  </span>
                ))}
              </div>
              <span className="text-[10px] uppercase font-outfit font-bold tracking-widest text-white/40 mt-2">Seconds</span>
            </div>
          </motion.div>

          {/* CTA Action button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center"
          >
            <button
              onClick={handleHeroCTAClick}
              className="btn-flash text-xs sm:text-sm px-8 py-4 rounded-full flex items-center gap-2.5 shadow-2xl transition-transform hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" />
              Shop Flash Deals
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none select-none z-10">
          <span className="text-[9px] uppercase font-outfit font-bold tracking-widest text-white/30">Scroll Down</span>
          <ArrowDown className="w-4 h-4 text-white/40 animate-bounce" />
        </div>
      </section>


      {/* --- SECTION 3: SEASONAL RECOMMENDATIONS --- */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-white/40 text-xs font-outfit font-bold uppercase tracking-widest mb-1.5">
              Handpicked Curation
            </div>
            <h2 className="font-outfit font-black text-2xl sm:text-4xl uppercase tracking-tighter text-white">
              {season.emoji} {season.label} — Dynamic For This Month
            </h2>
          </div>
        </div>

        {/* Horizontal Drag Carousel */}
        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x">
          {seasonalProducts.map((product) => (
            <div key={product.id} className="w-72 flex-shrink-0 snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>


      {/* --- SECTION 4: CATEGORY GRID --- */}
      <section className="py-16 bg-[#111115]/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#FF4500] text-xs font-outfit font-bold uppercase tracking-widest">
              Catalog Collections
            </span>
            <h2 className="font-outfit font-black text-3xl sm:text-4xl uppercase tracking-tighter text-white mt-1">
              Shop By Category
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <motion.div
                key={cat.handle}
                className="relative h-64 rounded-2xl glass-card overflow-hidden group border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,69,0,0.25)] cursor-pointer"
                whileHover={{ y: -5 }}
              >
                <Link to={`/category/${cat.handle}`} className="absolute inset-0 flex flex-col justify-end p-5 z-10">
                  {/* Backdrop Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/95 via-[#0C0C0C]/45 to-transparent z-0 transition-opacity duration-300 group-hover:opacity-90" />
                  
                  {/* Image */}
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover z-[-1] transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Title & Count */}
                  <div className="relative z-10">
                    <h3 className="font-outfit font-black text-lg sm:text-xl uppercase tracking-wider text-white group-hover:text-primary transition-colors">
                      {cat.label}
                    </h3>
                    <p className="text-white/40 font-outfit text-xs font-bold mt-1">
                      {cat.count} Items Listed
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* --- SECTION 5: FLASH DEALS --- */}
      <section id="flash-deals" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#FFB800]/10 border border-[#FFB800]/30 px-3 py-1 rounded-full text-[#FFB800] mb-2.5">
            <Timer className="w-3.5 h-3.5 animate-pulse" />
            <span className="font-outfit font-black text-[10px] uppercase tracking-widest">Limited Supply</span>
          </div>
          <h2 className="font-outfit font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white">
            ⚡ Flash Deals — Grab Before Gone
          </h2>
          <p className="text-white/50 text-sm mt-2 font-medium max-w-md mx-auto">
            These exclusive drops are discounted for the next 24 hours only. Stocks are extremely low!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {flashProducts.map((product) => (
            <ProductCard key={product.id} product={product} showTimer={true} />
          ))}
        </div>
      </section>


      {/* --- SECTION 6: TRENDING NOW MARQUEE --- */}
      <section className="py-12 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6.5">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#FF4500] animate-bounce" />
            <h2 className="font-outfit font-black text-lg uppercase tracking-wider text-white">
              🔥 Trending Now
            </h2>
          </div>
        </div>
        <Marquee products={trendingProducts} />
      </section>


      {/* --- SECTION 7: TRUST BAR --- */}
      <section className="py-16 bg-[#111115]/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Item 1 */}
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-3 bg-primary/10 rounded-full border border-primary/20 text-primary">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider">
                  Free Worldwide Shipping
                </h4>
                <p className="text-white/50 text-xs mt-1.5 leading-relaxed">
                  On every single order with zero minimums. Built into catalog prices.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-3 bg-[#FFB800]/10 rounded-full border border-[#FFB800]/20 text-[#FFB800]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider">
                  Secure Payments
                </h4>
                <p className="text-white/50 text-xs mt-1.5 leading-relaxed">
                  Razorpay protected transactions, secure cards, and 256-bit encryption.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-3 bg-primary/10 rounded-full border border-primary/20 text-primary">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider">
                  Ships to 200+ Countries
                </h4>
                <p className="text-white/50 text-xs mt-1.5 leading-relaxed">
                  Fast reliable dispatch from Shenzhen/Guangzhou direct to your door.
                </p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-3 bg-[#FFB800]/10 rounded-full border border-[#FFB800]/20 text-[#FFB800]">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider">
                  Shield Returns
                </h4>
                <p className="text-white/50 text-xs mt-1.5 leading-relaxed">
                  Damaged/wrong item? Claim in 7 days for free replacement. Keep item!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
