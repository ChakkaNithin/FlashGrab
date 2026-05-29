import { useEffect, useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { getProductByHandle } from '../lib/shopify'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCurrency } from '../context/CurrencyContext'
import ProductDetailSkeleton from '../components/skeletons/ProductDetailSkeleton'
import SizeGuideModal from '../components/SizeGuideModal'

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  )
}

export default function Product() {
  const { handle } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedOptions, setSelectedOptions] = useState({})
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [zoomPos, setZoomPos] = useState(null)

  const { addItem, addingId } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { format } = useCurrency()

  useEffect(() => {
    setLoading(true)
    setProduct(null)
    setSelectedImage(0)
    setSelectedOptions({})
    setAdded(false)

    getProductByHandle(handle).then(p => {
      setProduct(p)
      if (p?.options) {
        const defaults = {}
        p.options.forEach(opt => { defaults[opt.name] = opt.values[0] })
        setSelectedOptions(defaults)
      }
      setLoading(false)
    })
  }, [handle])

  const selectedVariant = product?.variants?.find(v =>
    v.selectedOptions.every(opt => selectedOptions[opt.name] === opt.value)
  ) || product?.variants?.[0]

  const isAdding = addingId === selectedVariant?.id
  const wishlisted = isInWishlist(handle)

  function handleOptionSelect(optionName, value) {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }))
    const matchingVariant = product.variants.find(v =>
      v.selectedOptions.every(opt =>
        opt.name === optionName ? opt.value === value : selectedOptions[opt.name] === opt.value
      )
    )
    if (matchingVariant?.image) {
      const imgIdx = product.images.findIndex(img => img.url === matchingVariant.image.url)
      if (imgIdx >= 0) setSelectedImage(imgIdx)
    }
  }

  async function handleAddToCart() {
    if (!selectedVariant?.id || !selectedVariant.availableForSale) return
    await addItem(selectedVariant.id, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  function handleImageMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  if (loading) return <ProductDetailSkeleton />

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-outfit font-black text-3xl mb-4">Product Not Found</h1>
        <Link to="/" className="btn-primary inline-block text-[11px]">GO HOME</Link>
      </div>
    )
  }

  const displayPrice = selectedVariant?.price || product.price
  const comparePrice = selectedVariant?.compareAtPrice

  return (
    <>
      <Helmet>
        <title>{product.title} — FlashGrab</title>
        <meta name="description" content={product.description?.slice(0, 155) || `${product.title} at FlashGrab. Free worldwide shipping.`} />
        {product.images[0] && <meta property="og:image" content={product.images[0].url} />}
      </Helmet>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <nav className="flex items-center gap-2 text-[11px] font-outfit text-gray-400 mb-8">
          <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
          <span>/</span>
          {product.collection && (
            <>
              <Link to={`/collections/${product.collection.handle}`} className="hover:text-brand-black transition-colors">
                {product.collection.title}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-brand-black">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-3">
            <div
              className="relative overflow-hidden bg-gray-50 aspect-[3/4] cursor-zoom-in rounded-sm"
              onMouseMove={handleImageMouseMove}
              onMouseLeave={() => setZoomPos(null)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]?.url}
                  alt={product.images[selectedImage]?.altText || product.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover object-center transition-transform duration-200"
                  style={zoomPos ? {
                    transform: 'scale(1.5)',
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  } : {}}
                />
              </AnimatePresence>

              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-brand-yellow text-brand-black text-[9px] font-outfit font-black tracking-[0.12em] px-2.5 py-1 uppercase">
                  Free Shipping
                </span>
                {comparePrice && comparePrice > displayPrice && (
                  <span className="bg-red-500 text-white text-[9px] font-outfit font-black tracking-[0.12em] px-2.5 py-1 uppercase">
                    Sale
                  </span>
                )}
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {product.images.slice(0, 5).map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square overflow-hidden rounded-sm border-2 transition-all ${
                      selectedImage === i ? 'border-brand-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={img.url} alt={img.altText || product.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:pt-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {product.tags?.length > 0 && (
                <p className="font-outfit font-semibold text-[11px] tracking-[0.2em] text-gray-400 uppercase mb-2">
                  {product.tags.slice(0, 2).join('  ·  ')}
                </p>
              )}
              <h1 className="font-outfit font-black text-2xl md:text-3xl tracking-tight leading-tight">{product.title}</h1>

              <div className="flex items-center gap-3 mt-3">
                <span className="font-outfit font-black text-2xl">
                  {format(displayPrice)}
                </span>
                {comparePrice && comparePrice > displayPrice && (
                  <span className="font-outfit text-base text-gray-400 line-through">
                    {format(comparePrice)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mt-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-brand-yellow fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-gray-400 font-jakarta">Premium Quality</span>
              </div>
            </motion.div>

            <div className="h-px bg-gray-100" />

            {product.options?.filter(opt => opt.values.length > 0 && !(opt.values.length === 1 && opt.values[0] === 'Default Title')).map(option => (
              <div key={option.id}>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-outfit font-bold text-xs tracking-[0.12em] uppercase">{option.name}</span>
                  {option.name.toLowerCase().includes('size') && (
                    <button
                      onClick={() => setSizeGuideOpen(true)}
                      className="text-[11px] font-outfit text-gray-400 hover:text-brand-black underline underline-offset-2 transition-colors"
                    >
                      Size Guide
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {option.values.map(value => {
                    const isSelected = selectedOptions[option.name] === value
                    const hasVariant = product.variants.find(v =>
                      v.selectedOptions.some(o => o.name === option.name && o.value === value)
                    )
                    const available = hasVariant?.availableForSale ?? true
                    const isColor = option.name.toLowerCase() === 'color' || option.name.toLowerCase() === 'colour'

                    return (
                      <button
                        key={value}
                        onClick={() => handleOptionSelect(option.name, value)}
                        disabled={!available}
                        className={`relative transition-all duration-200 font-outfit font-semibold text-xs ${
                          isColor
                            ? `w-8 h-8 rounded-full border-2 ${isSelected ? 'border-brand-black scale-110' : 'border-transparent hover:border-gray-300'}`
                            : `px-4 py-2.5 border ${isSelected
                              ? 'border-brand-black bg-brand-black text-white'
                              : available
                              ? 'border-gray-200 hover:border-brand-black'
                              : 'border-gray-100 text-gray-300 cursor-not-allowed line-through'}`
                        }`}
                        style={isColor ? { backgroundColor: value.toLowerCase().replace(' ', '') } : {}}
                        title={value}
                      >
                        {!isColor && value}
                        {!available && !isColor && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="absolute w-full h-px bg-gray-300 rotate-45 origin-center" />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            <div>
              <span className="font-outfit font-bold text-xs tracking-[0.12em] uppercase mb-3 block">Quantity</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-sm">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-11 h-11 flex items-center justify-center text-gray-500 hover:text-brand-black hover:bg-gray-50 transition-colors"
                    aria-label="Decrease"
                  >
                    <span className="text-lg leading-none">−</span>
                  </button>
                  <span className="w-10 text-center font-outfit font-bold text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-11 h-11 flex items-center justify-center text-gray-500 hover:text-brand-black hover:bg-gray-50 transition-colors"
                    aria-label="Increase"
                  >
                    <span className="text-lg leading-none">+</span>
                  </button>
                </div>
                <span className={`text-xs font-outfit font-semibold ${selectedVariant?.availableForSale ? 'text-green-600' : 'text-red-500'}`}>
                  {selectedVariant?.availableForSale ? '✓ In Stock' : '✗ Sold Out'}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <motion.button
                onClick={handleAddToCart}
                disabled={!selectedVariant?.availableForSale || isAdding}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 font-outfit font-black text-[11px] tracking-[0.18em] uppercase py-4 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                  added ? 'bg-green-600 text-white' : 'btn-primary'
                }`}
              >
                {isAdding ? 'ADDING...' : added ? '✓ ADDED TO CART' : !selectedVariant?.availableForSale ? 'SOLD OUT' : 'ADD TO CART'}
              </motion.button>

              <motion.button
                onClick={() => toggleWishlist(handle)}
                whileTap={{ scale: 0.92 }}
                className={`w-14 h-14 border flex items-center justify-center transition-all duration-200 ${
                  wishlisted ? 'border-brand-black bg-brand-black text-white' : 'border-gray-200 hover:border-brand-black text-gray-500 hover:text-brand-black'
                }`}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <HeartIcon filled={wishlisted} />
              </motion.button>
            </div>

            <div className="flex flex-col gap-3 border border-gray-100 rounded-sm p-4">
              {[
                { icon: '🚚', text: 'FREE Worldwide Shipping — always, no minimum' },
                { icon: '🔄', text: '30-Day Returns — on damaged or incorrect items' },
                { icon: '🔒', text: 'Secure Checkout via Razorpay' },
              ].map(b => (
                <div key={b.text} className="flex items-center gap-3">
                  <span className="text-base">{b.icon}</span>
                  <span className="text-xs font-jakarta text-gray-600">{b.text}</span>
                </div>
              ))}
            </div>

            {product.description && (
              <details className="group border-t border-gray-100 pt-4">
                <summary className="flex items-center justify-between cursor-pointer font-outfit font-bold text-xs tracking-[0.15em] uppercase list-none">
                  Product Details
                  <svg className="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4 prose prose-sm text-gray-600 font-jakarta leading-relaxed text-sm">
                  {product.descriptionHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
                  ) : (
                    <p>{product.description}</p>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
