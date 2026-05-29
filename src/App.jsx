import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { CurrencyProvider } from './context/CurrencyContext'
import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartSidebar from './components/CartSidebar'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Product from './pages/Product'
import Search from './pages/Search'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Support from './pages/Support'
import NotFound from './pages/NotFound'
import Shipping from './pages/policies/Shipping'
import Refund from './pages/policies/Refund'
import Privacy from './pages/policies/Privacy'
import Terms from './pages/policies/Terms'

function AppRoutes() {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/collections/:handle" element={<Collection />} />
            <Route path="/products/:handle" element={<Product />} />
            <Route path="/search" element={<Search />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/support" element={<Support />} />
            <Route path="/policies/shipping" element={<Shipping />} />
            <Route path="/policies/refund" element={<Refund />} />
            <Route path="/policies/privacy" element={<Privacy />} />
            <Route path="/policies/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <CartSidebar />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <CurrencyProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </CurrencyProvider>
    </HelmetProvider>
  )
}
