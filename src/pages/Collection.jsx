import { useEffect, useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { getCollectionProducts } from '../lib/shopify'
import ProductCard from '../components/ProductCard'
import CollectionSkeleton from '../components/skeletons/CollectionSkeleton'

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'A–Z', value: 'title-asc' },
]

function sortProducts(products, sort) {
  const arr = [...products]
  switch (sort) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price)
    case 'price-desc': return arr.sort((a, b) => b.price - a.price)
    case 'title-asc': return arr.sort((a, b) => a.title.localeCompare(b.title))
    default: return arr
  }
}

export default function Collection() {
  const { handle } = useParams()
  const [data, setData] = useState(null)
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [cursor, setCursor] = useState(null)
  const [hasMore, setHasMore] = useState(false)
  const [sort, setSort] = useState('featured')
  const [sortOpen, setSortOpen] = useState(false)

  const fetchProducts = useCallback(async (h, after = null) => {
    try {
      const result = await getCollectionProducts(h, 12, after)
      return result
    } catch {
      return null
    }
  }, [])

  useEffect(() => {
    setLoading(true)
    setAllProducts([])
    setCursor(null)
    setHasMore(false)
    setData(null)

    fetchProducts(handle).then(result => {
      if (result) {
        setData(result.collection)
        setAllProducts(result.products)
        setCursor(result.pageInfo.endCursor)
        setHasMore(result.pageInfo.hasNextPage)
      }
      setLoading(false)
    })
  }, [handle, fetchProducts])

  async function loadMore() {
    if (!cursor || loadingMore) return
    setLoadingMore(true)
    const result = await fetchProducts(handle, cursor)
    if (result) {
      setAllProducts(p => [...p, ...result.products])
      setCursor(result.pageInfo.endCursor)
      setHasMore(result.pageInfo.hasNextPage)
    }
    setLoadingMore(false)
  }

  const sorted = sortProducts(allProducts, sort)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="h-8 shimmer-bg rounded w-48 mb-2" />
        <div className="h-4 shimmer-bg rounded w-64 mb-10" />
        <CollectionSkeleton count={12} />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-outfit font-black text-3xl mb-4">Collection Not Found</h1>
        <Link to="/" className="btn-primary inline-block text-[11px]">GO HOME</Link>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{data.title} — FlashGrab</title>
        <meta name="description" content={data.description || `Shop ${data.title} at FlashGrab. Free worldwide shipping on every order.`} />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <nav className="flex items-center gap-2 text-[11px] font-outfit text-gray-500 mb-5">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-gray-300">{data.title}</span>
            </nav>
            <h1 className="font-outfit font-black text-4xl md:text-6xl tracking-tight">{data.title}</h1>
            {data.description && (
              <p className="text-gray-400 font-jakarta text-sm mt-3 max-w-xl leading-relaxed">{data.description}</p>
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-outfit text-gray-400">
            {sorted.length} {sorted.length === 1 ? 'product' : 'products'}
          </p>
          <div className="relative">
            <button
              onClick={() => setSortOpen(o => !o)}
              className="flex items-center gap-2 border border-gray-200 px-4 py-2 text-xs font-outfit font-semibold hover:border-brand-black transition-colors"
            >
              Sort: {SORT_OPTIONS.find(o => o.value === sort)?.label}
              <svg className={`w-3 h-3 transition-transform ${sortOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <AnimatePresence>
              {sortOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-1 bg-white border border-gray-100 shadow-lg w-44 py-1 z-20"
                  >
                    {SORT_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setSort(opt.value); setSortOpen(false) }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-outfit hover:bg-gray-50 transition-colors ${sort === opt.value ? 'font-bold' : ''}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-outfit font-bold text-xl mb-2">No products found</p>
            <p className="text-gray-400 text-sm font-jakarta">Check back soon for new arrivals.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {sorted.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        {(hasMore || loadingMore) && (
          <div className="text-center mt-12">
            <button
              onClick={loadMore}
              disabled={loadingMore}
              className="btn-outline text-[11px] tracking-[0.18em] min-w-[200px] disabled:opacity-60"
            >
              {loadingMore ? 'LOADING...' : 'LOAD MORE'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
