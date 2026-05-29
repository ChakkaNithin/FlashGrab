import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCurrency } from '../context/CurrencyContext'

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  )
}

export default function ProductCard({ product, index = 0 }) {
  const { addItem, addingId } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { format } = useCurrency()
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)

  const wishlisted = isInWishlist(product.handle)
  const isAdding = addingId === product.variantId

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(1200px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(8px)`
    card.style.transition = 'transform 0.1s ease'
  }, [])

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
    setHovered(false)
    setImageIndex(0)
  }, [])

  const handleAddToCart = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (product.variantId && product.available) {
      addItem(product.variantId, 1)
    }
  }, [product, addItem])

  const handleWishlist = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.handle)
  }, [product.handle, toggleWishlist])

  const secondImage = product.images?.[1]?.url
  const displayImage = hovered && secondImage ? secondImage : product.image?.url

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div
        ref={cardRef}
        className="group will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        <Link to={`/products/${product.handle}`} className="block">
          <div className="relative overflow-hidden bg-gray-50 aspect-[3/4]">
            {displayImage ? (
              <img
                src={displayImage}
                alt={product.image?.altText || product.title}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                <span className="text-gray-300 text-xs font-outfit">No Image</span>
              </div>
            )}

            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              <span className="bg-brand-yellow text-brand-black text-[9px] font-outfit font-black tracking-[0.12em] px-2.5 py-1 uppercase">
                Free Shipping
              </span>
              {!product.available && (
                <span className="bg-gray-900 text-white text-[9px] font-outfit font-black tracking-[0.12em] px-2.5 py-1 uppercase">
                  Sold Out
                </span>
              )}
            </div>

            <button
              onClick={handleWishlist}
              className={`absolute top-3 right-3 p-2.5 rounded-full transition-all duration-200 ${
                wishlisted
                  ? 'bg-brand-black text-white'
                  : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-brand-black hover:text-white'
              }`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <HeartIcon filled={wishlisted} />
            </button>

            <div className={`absolute bottom-0 inset-x-0 transition-transform duration-300 ${hovered ? 'translate-y-0' : 'translate-y-full'}`}>
              <button
                onClick={handleAddToCart}
                disabled={!product.available || isAdding}
                className="w-full bg-brand-black text-white font-outfit font-bold tracking-widest text-xs py-4 hover:bg-brand-yellow hover:text-brand-black transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAdding ? 'ADDING...' : !product.available ? 'SOLD OUT' : 'ADD TO CART'}
              </button>
            </div>
          </div>

          <div className="pt-3 pb-1 px-0.5 space-y-1">
            <h3 className="font-outfit font-semibold text-sm tracking-wide text-brand-black leading-snug line-clamp-2 group-hover:text-gray-600 transition-colors">
              {product.title}
            </h3>
            <p className="font-outfit font-bold text-sm text-brand-black">
              {format(product.price)}
            </p>
          </div>
        </Link>
      </div>
    </motion.div>
  )
}
