import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, Search, Globe, ChevronDown, Flame } from 'lucide-react';
import { Logo } from './Logo';
import { useCartStore } from '../store/useCartStore';
import { useCurrencyStore } from '../store/useCurrencyStore';
import { shopifyService } from '../services/shopify';
import { useCurrency } from '../hooks/useCurrency';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { formatPrice } = useCurrency();
  
  // Zustand State hooks
  const cart = useCartStore((state) => state.cart);
  const toggleCart = useCartStore((state) => state.toggleCart);
  const cartShake = useCartStore((state) => state.cartShake);
  
  const currentCurrency = useCurrencyStore((state) => state.currency);
  const currentSymbol = useCurrencyStore((state) => state.symbol);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);
  const rates = useCurrencyStore((state) => state.rates);
  const getAvailableCurrencies = useCurrencyStore((state) => state.getAvailableCurrencies);
  const getSymbol = useCurrencyStore((state) => state.getSymbol);

  // Component UI States
  const [isShrunk, setIsShrunk] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [currencyFilter, setCurrencyFilter] = useState('');

  const searchRef = useRef(null);
  const currencyRef = useRef(null);

  // Total cart items count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Dynamic currency list from API rates
  const availableCurrencies = useMemo(() => getAvailableCurrencies(), [rates]);
  
  // Filtered currencies for dropdown search
  const filteredCurrencies = useMemo(() => {
    if (!currencyFilter.trim()) return availableCurrencies;
    return availableCurrencies.filter(c => 
      c.toLowerCase().includes(currencyFilter.toLowerCase())
    );
  }, [availableCurrencies, currencyFilter]);

  // 1. Listen scroll to shrink navbar height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Debounce Shopify API live search (400ms)
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      const results = await shopifyService.searchProducts(searchTerm);
      setSearchResults(results.slice(0, 5)); // show top 5 live results
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Close popups on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(e.target)) {
        setIsCurrencyOpen(false);
        setCurrencyFilter('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setSearchTerm('');
    setIsSearchFocused(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setIsSearchFocused(false);
    }
  };

  // Nav links mapping
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Categories', path: '/category/electronics' },
    { label: 'Deals', path: '/#flash-deals' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      {/* Floating Cockpit Header Frame wrapper */}
      <div className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 py-3 transition-all duration-500 pointer-events-none">
        <header
          className={`mx-auto max-w-7xl w-full rounded-2xl glass-card border border-white/5 shadow-2xl transition-all duration-500 ease-in-out pointer-events-auto ${
            isShrunk 
              ? 'h-16 px-6 bg-[#040406]/75 backdrop-blur-xl border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.8)]' 
              : 'h-20 px-8 bg-transparent border-transparent shadow-none'
          }`}
        >
          <div className="h-full flex items-center justify-between gap-4">
            
            {/* Logo Lockup */}
            <Link to="/" className="flex-shrink-0 flex items-center hover:opacity-90 transition-opacity">
              <Logo className={isShrunk ? 'h-8' : 'h-9'} />
            </Link>

            {/* Glowing Search Bar in Cockpit center */}
            <div ref={searchRef} className="hidden md:block flex-grow max-w-md relative">
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full bg-[#12121A]/85 focus:bg-[#181824] text-xs text-white placeholder-white/35 pl-9 pr-4 py-2 rounded-full border border-white/5 focus:border-[#FF4500]/60 outline-none transition-all duration-300 focus:shadow-[0_0_20px_rgba(255,69,0,0.18)]"
                />
                <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-white/35" />
              </form>

              {/* Holographic Search Result Dropdown */}
              <AnimatePresence>
                {isSearchFocused && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-3 rounded-2xl glass-card border border-white/10 overflow-hidden shadow-2xl p-2 z-50"
                  >
                    <div className="text-[9px] uppercase font-outfit font-black tracking-widest text-[#FF4500] px-3 py-1.5 border-b border-white/5 flex items-center gap-1.5">
                      <Flame className="w-3 h-3 text-[#FF4500] animate-pulse" />
                      Live Match Drops
                    </div>
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.handle}`}
                        onClick={() => setIsSearchFocused(false)}
                        className="flex items-center gap-3.5 p-2 hover:bg-white/5 rounded-xl transition-all duration-350 group"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-10 h-10 object-cover rounded-lg bg-neutral-900 border border-white/5 transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="flex-grow min-w-0">
                          <div className="text-xs font-outfit font-extrabold text-white/90 group-hover:text-primary transition-colors truncate">
                            {product.title}
                          </div>
                          <div className="text-[10px] font-mono font-black text-[#FFB800]">
                            {formatPrice(product.price)}
                          </div>
                        </div>
                      </Link>
                    ))}
                    <div 
                      onClick={handleSearchSubmit}
                      className="text-center text-[10px] font-outfit font-black uppercase text-secondary hover:text-primary transition-colors py-2.5 cursor-pointer border-t border-white/5 tracking-wider"
                    >
                      View All Search Results
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls panel (Desktop navigation link tabs + Currency Selector + Cart Trigger) */}
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-5">
              
              {/* Desktop Nav link tabs */}
              <nav className="hidden lg:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className={`relative font-outfit font-black uppercase tracking-widest text-[10px] transition-colors duration-300 py-1 hover:text-primary ${
                      location.pathname === link.path ? 'text-primary' : 'text-white/70'
                    }`}
                  >
                    {link.label}
                    {location.pathname === link.path && (
                      <motion.span
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-primary to-[#FF8C00] shadow-[0_0_8px_rgba(255,69,0,0.8)] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                ))}
              </nav>

              {/* Currency Selector Panel */}
              <div ref={currencyRef} className="relative">
                <button
                  onClick={() => {
                    setIsCurrencyOpen(!isCurrencyOpen);
                    setCurrencyFilter('');
                  }}
                  className="flex items-center gap-1.5 bg-[#12121A]/80 border border-white/5 hover:border-white/10 hover:bg-[#181824] px-3.5 py-2 rounded-full font-outfit font-black text-[10px] text-white uppercase tracking-widest transition-all shadow-inner"
                >
                  <Globe className="w-3.5 h-3.5 text-secondary" />
                  <span>{currentCurrency} {currentSymbol.trim()}</span>
                  <ChevronDown className={`w-3 h-3 text-white/50 transition-transform duration-300 ${isCurrencyOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isCurrencyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 mt-2.5 w-44 rounded-2xl glass-card border border-white/10 overflow-hidden shadow-2xl z-50 p-1"
                    >
                      {/* Dropdown filter search */}
                      <div className="p-1.5 border-b border-white/5">
                        <input
                          type="text"
                          placeholder="Filter currencies..."
                          value={currencyFilter}
                          onChange={(e) => setCurrencyFilter(e.target.value)}
                          className="w-full bg-[#12121A] text-[10px] text-white placeholder-white/30 px-3 py-1.5 rounded-lg border border-white/5 focus:border-primary/40 outline-none"
                          autoFocus
                        />
                      </div>
                      <div className="max-h-56 overflow-y-auto no-scrollbar py-1">
                        {filteredCurrencies.map((curr) => (
                          <button
                            key={curr}
                            onClick={() => {
                              setCurrency(curr);
                              setIsCurrencyOpen(false);
                              setCurrencyFilter('');
                            }}
                            className={`w-full text-left font-outfit font-extrabold text-[10px] uppercase px-3 py-2 rounded-lg hover:bg-primary hover:text-white transition-all flex justify-between items-center ${
                              currentCurrency === curr ? 'text-primary bg-white/5 font-black' : 'text-white/70'
                            }`}
                          >
                            <span>{curr}</span>
                            <span className="text-white/30 text-[9px] font-mono">{getSymbol(curr).trim()}</span>
                          </button>
                        ))}
                        {filteredCurrencies.length === 0 && (
                          <div className="px-3 py-3 text-[10px] text-white/30 text-center font-bold">No Match</div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cart Trigger Trigger */}
              <motion.button
                onClick={() => toggleCart(true)}
                animate={cartShake ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.5 }}
                className="relative p-2.5 bg-gradient-to-r from-primary to-[#FF8C00] rounded-full text-white cursor-pointer shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-primary/20"
              >
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#FFB800] text-black font-outfit font-black text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#040406] shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                    {cartCount}
                  </span>
                )}
              </motion.button>

              {/* Hamburger Button (Mobile Drawer trigger) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-white hover:text-primary transition-colors flex items-center justify-center"
              >
                {isMobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
              </button>

            </div>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Sidebar Drawer (Slide in from Left) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-45 md:hidden"
            />

            {/* Sidebar Frame Shell */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#040406] border-r border-white/5 z-50 p-6 flex flex-col gap-6 md:hidden overflow-y-auto no-scrollbar"
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <Logo className="h-8" />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-white/50 hover:text-white rounded-full bg-white/5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Live Search bar */}
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#12121A] text-xs text-white placeholder-white/35 pl-9 pr-4 py-2.5 rounded-xl border border-white/5 focus:border-[#FF4500]/60 outline-none"
                />
                <Search className="absolute left-3 top-3.5 w-4 h-4 text-white/35" />
              </form>

              {/* Mobile Drawer Navigation list */}
              <nav className="flex flex-col gap-4 mt-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-outfit font-black text-base uppercase tracking-widest hover:text-primary transition-colors ${
                      location.pathname === link.path ? 'text-primary' : 'text-white/80'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Drawer Currency Grid */}
              <div className="space-y-3 border-t border-white/5 pt-5 mt-4">
                <span className="text-[9px] uppercase font-outfit font-black tracking-widest text-white/40 block">
                  Select Currency
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {availableCurrencies.slice(0, 12).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className={`py-2 px-2.5 rounded-lg font-outfit font-extrabold text-[10px] uppercase border transition-all flex flex-col items-center justify-center ${
                        currentCurrency === curr
                          ? 'border-primary text-primary bg-primary/5 shadow-md shadow-primary/5'
                          : 'border-white/5 text-white/40 hover:border-white/20'
                      }`}
                    >
                      <span>{curr}</span>
                      <span className="text-[8px] text-white/25 mt-0.5">{getSymbol(curr).trim()}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Drawer Footer info */}
              <div className="mt-auto border-t border-white/5 pt-4 text-center">
                <p className="text-[9px] uppercase font-outfit font-black tracking-widest text-[#FF4500] animate-pulse">
                  Grab The Movement
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
