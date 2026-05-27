import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, Search, Globe, ChevronDown } from 'lucide-react';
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
      if (window.scrollY > 40) {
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

  // Nav items layout
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Categories', path: '/category/electronics' },
    { label: 'Deals', path: '/#flash-deals' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-in-out ${
          isShrunk 
            ? 'h-16 glass-panel shadow-lg' 
            : 'h-24 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Logo (Left side) */}
          <Link to="/" className="flex-shrink-0">
            <Logo className={isShrunk ? 'h-8' : 'h-10'} />
          </Link>

          {/* Live Search Bar (Center) */}
          <div ref={searchRef} className="hidden md:block flex-grow max-w-lg relative">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search trending products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-[#16161C]/80 focus:bg-[#1C1C24] text-sm text-white placeholder-white/45 pl-10 pr-4 py-2.5 rounded-full border border-white/5 focus:border-[#FF4500]/50 outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(255,69,0,0.15)]"
              />
              <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-white/40" />
            </form>

            {/* Live Search Result Dropdown */}
            <AnimatePresence>
              {isSearchFocused && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-2.5 rounded-2xl glass-card border border-white/10 overflow-hidden shadow-2xl p-2 z-50"
                >
                  <div className="text-[10px] uppercase font-outfit font-bold tracking-widest text-[#FF4500] px-3.5 py-1.5 border-b border-white/5">
                    Live Match Results
                  </div>
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.handle}`}
                      onClick={() => setIsSearchFocused(false)}
                      className="flex items-center gap-3 p-2.5 hover:bg-white/5 rounded-lg transition-colors group"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-10 h-10 object-cover rounded bg-neutral-900 border border-white/5"
                      />
                      <div className="flex-grow min-w-0">
                        <div className="text-sm font-outfit font-bold text-white/95 group-hover:text-primary transition-colors truncate">
                          {product.title}
                        </div>
                        <div className="text-xs font-black text-white/50">
                          {formatPrice(product.price)}
                        </div>
                      </div>
                    </Link>
                  ))}
                  <div 
                    onClick={handleSearchSubmit}
                    className="text-center text-xs font-outfit font-black uppercase text-secondary hover:text-primary transition-colors py-2 cursor-pointer border-t border-white/5"
                  >
                    View All Results
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right controls (Navigation Links + Cart + Currency) */}
          <div className="flex items-center gap-1 sm:gap-4.5">
            
            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6.5 mr-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`font-outfit font-bold uppercase tracking-wider text-xs transition-colors duration-300 hover:text-primary ${
                    location.pathname === link.path ? 'text-primary' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Currency Selector Dropdown */}
            <div ref={currencyRef} className="relative">
              <button
                onClick={() => {
                  setIsCurrencyOpen(!isCurrencyOpen);
                  setCurrencyFilter('');
                }}
                className="flex items-center gap-1.5 bg-[#16161C]/75 border border-white/5 hover:border-white/10 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full font-outfit font-black text-xs text-white uppercase tracking-wider transition-all"
              >
                <Globe className="w-3.5 h-3.5 text-secondary" />
                <span>{currentCurrency} {currentSymbol.trim()}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isCurrencyOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isCurrencyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-2 w-44 rounded-xl glass-card border border-white/5 overflow-hidden shadow-2xl z-50"
                  >
                    {/* Search filter */}
                    <div className="p-2 border-b border-white/5">
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={currencyFilter}
                        onChange={(e) => setCurrencyFilter(e.target.value)}
                        className="w-full bg-[#16161C] text-xs text-white placeholder-white/30 px-3 py-1.5 rounded-md border border-white/5 outline-none focus:border-primary/40"
                        autoFocus
                      />
                    </div>
                    <div className="max-h-60 overflow-y-auto no-scrollbar py-1">
                      {filteredCurrencies.map((curr) => (
                        <button
                          key={curr}
                          onClick={() => {
                            setCurrency(curr);
                            setIsCurrencyOpen(false);
                            setCurrencyFilter('');
                          }}
                          className={`w-full text-left font-outfit font-bold text-xs uppercase px-4 py-2 hover:bg-primary hover:text-white transition-colors flex justify-between items-center ${
                            currentCurrency === curr ? 'text-primary bg-white/5' : 'text-white/70'
                          }`}
                        >
                          <span>{curr}</span>
                          <span className="text-white/30 text-[10px]">{getSymbol(curr).trim()}</span>
                        </button>
                      ))}
                      {filteredCurrencies.length === 0 && (
                        <div className="px-4 py-3 text-xs text-white/30 text-center">No match</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Trigger Button */}
            <motion.button
              onClick={() => toggleCart(true)}
              animate={cartShake ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.5 }}
              className="relative p-2.5 bg-gradient-to-r from-primary to-[#FF8C00] rounded-full text-white cursor-pointer shadow-lg hover:shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 z-10"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#FFB800] text-black font-outfit font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0C0C0C]">
                  {cartCount}
                </span>
              )}
            </motion.button>

            {/* Hamburger Button (Mobile Only) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white hover:text-primary transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6.5 h-6.5" /> : <Menu className="w-6.5 h-6.5" />}
            </button>

          </div>
        </div>
      </header>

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
              className="fixed inset-0 bg-black/75 backdrop-blur-sm z-45 md:hidden"
            />

            {/* Sidebar Shell */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#0C0C0C] border-r border-white/5 z-50 p-6 flex flex-col gap-6 md:hidden overflow-y-auto no-scrollbar"
            >
              <div className="flex items-center justify-between">
                <Logo className="h-8" />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-white/60 hover:text-white rounded-full bg-white/5"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Mobile Search input */}
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#16161C] text-sm text-white placeholder-white/40 pl-9 pr-4 py-2 rounded-lg border border-white/5 focus:border-[#FF4500]/50 outline-none"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-white/40" />
              </form>

              {/* Navigation list */}
              <nav className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-outfit font-black text-lg uppercase tracking-wider text-white/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Currency Selector */}
              <div className="space-y-2 border-t border-white/5 pt-4">
                <span className="text-[10px] uppercase font-outfit font-black tracking-widest text-white/40 block">
                  Currency
                </span>
                <div className="flex flex-wrap gap-2">
                  {availableCurrencies.slice(0, 12).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className={`px-3 py-1.5 rounded-lg font-outfit font-bold text-xs uppercase border transition-all ${
                        currentCurrency === curr
                          ? 'border-primary text-primary bg-primary/5'
                          : 'border-white/5 text-white/50 hover:border-white/20'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Footer brand */}
              <div className="mt-auto border-t border-white/5 pt-4 text-center">
                <p className="text-[10px] uppercase font-outfit font-bold tracking-widest text-[#FF4500]">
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
