import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCurrency } from '../context/CurrencyContext'
import { getAllCollections } from '../lib/shopify'

function groupCollections(collections) {
  const groups = { Women: [], Men: [], 'Bags & Shoes': [] }
  collections.forEach(col => {
    const h = col.handle
    if (h.includes('-shoes') || h.includes('luggage') || h.includes('-bags')) {
      groups['Bags & Shoes'].push(col)
    } else if (h.startsWith('womens-')) {
      groups.Women.push(col)
    } else if (h.startsWith('mens-')) {
      groups.Men.push(col)
    }
  })
  return groups
}

export default function Navbar() {
  const { cartCount, openCart } = useCart()
  const { wishlist } = useWishlist()
  const { currency, setCurrency, CURRENCIES } = useCurrency()
  const navigate = useNavigate()
  const [collections, setCollections] = useState({})
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const menuRef = useRef(null)
  const searchRef = useRef(null)

  useEffect(() => {
    getAllCollections().then(cols => setCollections(groupCollections(cols)))
  }, [])

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 20) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') { setActiveMenu(null); setMobileOpen(false); setCurrencyOpen(false); setSearchOpen(false) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const categories = ['Women', 'Men', 'Bags & Shoes']

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          <button
            className="md:hidden p-2 -ml-2 text-brand-black"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
            </svg>
          </button>

          <Link to="/" className="font-outfit font-black text-xl md:text-2xl tracking-[-0.03em] text-brand-black hover:opacity-80 transition-opacity absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
            FLASHGRAB
          </Link>

          <div className="hidden md:flex items-center gap-8" ref={menuRef}>
            {categories.map(cat => (
              <div
                key={cat}
                className="relative"
                onMouseEnter={() => setActiveMenu(cat)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="nav-link py-5 flex items-center gap-1 group">
                  {cat}
                  <svg className={`w-3 h-3 transition-transform duration-200 ${activeMenu === cat ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {activeMenu === cat && collections[cat]?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 bg-white border border-gray-100 shadow-xl rounded-sm w-56 py-2 z-50"
                    >
                      {collections[cat].map(col => (
                        <Link
                          key={col.handle}
                          to={`/collections/${col.handle}`}
                          onClick={() => setActiveMenu(null)}
                          className="block px-5 py-2.5 text-xs font-outfit font-medium tracking-wider uppercase hover:bg-gray-50 hover:text-brand-black text-gray-600 transition-colors"
                        >
                          {col.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            <button
              onClick={() => setSearchOpen(s => !s)}
              className="p-2 text-brand-black hover:text-gray-500 transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>

            <div className="relative hidden md:block">
              <button
                onClick={() => setCurrencyOpen(o => !o)}
                className="p-2 text-brand-black hover:text-gray-500 transition-colors flex items-center gap-1 text-xs font-outfit font-semibold"
                aria-label="Select currency"
              >
                {currency}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {currencyOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setCurrencyOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full bg-white border border-gray-100 shadow-xl rounded-sm w-48 py-1 z-50 max-h-72 overflow-y-auto no-scrollbar"
                    >
                      {Object.entries(CURRENCIES).map(([code, info]) => (
                        <button
                          key={code}
                          onClick={() => { setCurrency(code); setCurrencyOpen(false) }}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 transition-colors ${code === currency ? 'bg-gray-50 font-bold' : ''}`}
                        >
                          <span className="text-base">{info.flag}</span>
                          <span className="text-xs font-outfit font-medium">{code}</span>
                          <span className="text-xs text-gray-400 font-jakarta">{info.symbol}</span>
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <Link to="/wishlist" className="p-2 text-brand-black hover:text-gray-500 transition-colors relative" aria-label="Wishlist">
              <svg className="w-5 h-5" fill={wishlist.length > 0 ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-yellow text-brand-black text-[9px] font-outfit font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              onClick={openCart}
              className="p-2 text-brand-black hover:text-gray-500 transition-colors relative"
              aria-label={`Cart (${cartCount} items)`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -top-0.5 -right-0.5 bg-brand-black text-white text-[9px] font-outfit font-black w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-gray-100 bg-white"
          >
            <form onSubmit={handleSearch} className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex gap-3">
              <input
                ref={searchRef}
                autoFocus
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="input-base flex-1"
              />
              <button type="submit" className="btn-primary px-6 py-3 text-[11px]">SEARCH</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 h-full w-80 bg-white z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                <span className="font-outfit font-black text-lg tracking-tight">FLASHGRAB</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
                {categories.map(cat => (
                  <div key={cat} className="mb-4">
                    <p className="font-outfit font-black text-xs tracking-[0.15em] uppercase text-gray-400 px-2 mb-2">{cat}</p>
                    {collections[cat]?.map(col => (
                      <Link
                        key={col.handle}
                        to={`/collections/${col.handle}`}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2.5 text-sm font-outfit font-medium hover:bg-gray-50 rounded-sm transition-colors"
                      >
                        {col.title}
                      </Link>
                    ))}
                  </div>
                ))}
              </nav>

              <div className="px-6 py-4 border-t border-gray-100 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {Object.keys(CURRENCIES).map(code => (
                    <button
                      key={code}
                      onClick={() => { setCurrency(code); setMobileOpen(false) }}
                      className={`text-xs font-outfit font-semibold px-3 py-1.5 rounded-sm border transition-colors ${
                        code === currency ? 'bg-brand-black text-white border-brand-black' : 'border-gray-200 hover:border-brand-black'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
