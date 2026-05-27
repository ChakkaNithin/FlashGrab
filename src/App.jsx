import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

// Core Components
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { LivePurchaseToast } from './components/LivePurchaseToast';
import { Logo } from './components/Logo';

// Pages
import { Home } from './pages/Home';
import { Category } from './pages/Category';
import { ProductDetail } from './pages/ProductDetail';
import { Search } from './pages/Search';
import { Checkout } from './pages/Checkout';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Policies } from './pages/Policies';
import { Cart } from './pages/Cart';

// Stores & Configs
import { useCurrencyStore } from './store/useCurrencyStore';
import { BRAND_CONFIG } from './config/social';

// Scroll Restoration Helper: Always resets scroll coordinates to top on transition
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Global Footer Component matching requirements
const Footer = () => {
  return (
    <footer className="bg-[#0C0C0C] border-t border-white/5 pt-16 pb-8 mt-20 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Row: Logo Lockup */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-8 border-b border-white/5">
          <Logo className="h-12" showTagline={true} />
          <span className="font-outfit font-black text-[#FF4500] uppercase tracking-widest text-[10px] animate-pulse bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
            ⚡ Active Flash Drops
          </span>
        </div>

        {/* Middle Row: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left text-white/50">
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <h4 className="font-outfit font-black text-xs text-white uppercase tracking-wider">
              About FlashGrab
            </h4>
            <p className="leading-relaxed">
              We leverage direct manufacturing partnerships to source and dispatch high-energy lifestyle drops directly from Shenzhen hubs. Free worldwide shipping. No middleman markups.
            </p>
          </div>

          {/* Column 2: Navigation Quick Links */}
          <div className="space-y-4">
            <h4 className="font-outfit font-black text-xs text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home Storefront</Link>
              </li>
              <li>
                <Link to="/category/electronics" className="hover:text-primary transition-colors">Featured Categories</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">Our Mission</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">Direct Support</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Store Policies links */}
          <div className="space-y-4">
            <h4 className="font-outfit font-black text-xs text-white uppercase tracking-wider">
              Secure Policies
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/shipping-policy" className="hover:text-primary transition-colors">Shipping Framework (FREE) 🚚</Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-primary transition-colors">Return Safeguards 🛡️</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-primary transition-colors">Data Privacy Shield 🔒</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Social media connect hooks */}
          <div className="space-y-4">
            <h4 className="font-outfit font-black text-xs text-white uppercase tracking-wider">
              Connect With Us
            </h4>
            <div className="flex gap-4">
              {/* Instagram */}
              <a
                href={BRAND_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 bg-[#16161C] hover:bg-primary hover:text-white border border-white/5 rounded-full transition-all text-white/80 flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051c-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              {/* Youtube */}
              <a
                href={BRAND_CONFIG.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2.5 bg-[#16161C] hover:bg-primary hover:text-white border border-white/5 rounded-full transition-all text-white/80 flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11C4.483 20.455 12 20.455 12 20.455s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href={BRAND_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2.5 bg-[#16161C] hover:bg-primary hover:text-white border border-white/5 rounded-full transition-all text-white/80 flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href={BRAND_CONFIG.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-2.5 bg-[#16161C] hover:bg-primary hover:text-white border border-white/5 rounded-full transition-all text-white/80 flex items-center justify-center"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
            <p className="text-[10px] text-white/30 pt-1">
              Contact support direct: <a href={`mailto:${BRAND_CONFIG.email}`} className="text-white hover:text-primary underline font-mono">{BRAND_CONFIG.email}</a>
            </p>
          </div>
        </div>

        {/* Bottom Row: Copy specs */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5 text-white/30 text-[10px] font-bold uppercase tracking-wider">
          <p>© {new Date().getFullYear()} FlashGrab. All rights reserved.</p>
          <p className="flex items-center gap-1 text-white/40">
            Made with <Heart className="w-3.5 h-3.5 text-primary fill-current animate-pulse" /> in India
          </p>
        </div>

      </div>
    </footer>
  );
};

// Main Routing App wrapper
function App() {
  const fetchCurrencyAndRates = useCurrencyStore((state) => state.fetchCurrencyAndRates);

  // Trigger currency sync and geolocation once on App mount
  useEffect(() => {
    fetchCurrencyAndRates();
  }, [fetchCurrencyAndRates]);

  return (
    <Router>
      <ScrollToTop />
      
      {/* Global Interactive Overlays */}
      <Navbar />
      <CartDrawer />
      <LivePurchaseToast />

      {/* Main Pages content offset to clear sticky header */}
      <main className="w-full min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:handle" element={<Category />} />
          <Route path="/product/:handle" element={<ProductDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Policy dynamic paths */}
          <Route path="/privacy-policy" element={<Policies />} />
          <Route path="/shipping-policy" element={<Policies />} />
          <Route path="/return-policy" element={<Policies />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
