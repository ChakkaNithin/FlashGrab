import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { getProductByHandle } from '../lib/shopify'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton'

export default function Wishlist() {
  const { wishlist } = useWishlist()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (wishlist.length === 0) { setProducts([]); return }

    setLoading(true)
    Promise.all(wishlist.map(handle => getProductByHandle(handle)))
      .then(results => {
        setProducts(results.filter(Boolean).map(p => ({
          id: p.id,
          title: p.title,
          handle: p.handle,
          price: p.price,
          currency: p.currency,
          images: p.images,
          image: p.images[0] || null,
          variantId: p.variants[0]?.id || null,
          available: p.variants[0]?.availableForSale ?? true,
          tags: p.tags,
        })))
        setLoading(false)
      })
  }, [wishlist])

  return (
    <>
      <Helmet>
        <title>{`Wishlist (${wishlist.length}) — FlashGrab`}</title>
        <meta name="description" content="Your FlashGrab wishlist. Save your favourite items." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight">Wishlist</h1>
            <p className="text-gray-400 font-jakarta text-sm mt-2">{wishlist.length} saved {wishlist.length === 1 ? 'item' : 'items'}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="py-24 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <h2 className="font-outfit font-black text-2xl mb-2">Your wishlist is empty</h2>
            <p className="text-gray-400 font-jakarta text-sm mb-8">Tap the ♡ on any product to save it here.</p>
            <Link to="/" className="btn-primary inline-block text-[11px] tracking-[0.18em]">EXPLORE COLLECTION</Link>
          </motion.div>
        ) : loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {wishlist.map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : (
          <AnimatePresence>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>
    </>
  )
}
