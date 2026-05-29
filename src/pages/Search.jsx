import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { searchProducts } from '../lib/shopify'
import ProductCard from '../components/ProductCard'
import CollectionSkeleton from '../components/skeletons/CollectionSkeleton'

export default function Search() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const q = searchParams.get('q') || ''
  const [query, setQuery] = useState(q)
  const [results, setResults] = useState([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    setQuery(q)
    if (!q.trim()) { setResults([]); setSearched(false); return }

    setLoading(true)
    setSearched(false)
    searchProducts(q, 24).then(data => {
      setResults(data.products)
      setTotalCount(data.totalCount)
      setLoading(false)
      setSearched(true)
    })
  }, [q])

  function handleSubmit(e) {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <>
      <Helmet>
        <title>{q ? `"${q}" — Search — FlashGrab` : 'Search — FlashGrab'}</title>
        <meta name="description" content="Search for premium fashion at FlashGrab. Free worldwide shipping on every order." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight mb-6">Search</h1>
            <form onSubmit={handleSubmit} className="flex gap-0">
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search products..."
                autoFocus
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-500 px-5 py-4 font-jakarta text-sm focus:outline-none focus:border-brand-yellow transition-colors"
              />
              <button type="submit" className="bg-brand-yellow text-brand-black font-outfit font-black text-xs tracking-[0.18em] px-6 py-4 hover:bg-white transition-colors">
                SEARCH
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {loading && <CollectionSkeleton count={8} />}

        {!loading && searched && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-20 text-center"
          >
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="font-outfit font-black text-2xl mb-2">No results for "{q}"</h2>
            <p className="text-gray-400 font-jakarta text-sm mb-6">Try different keywords or browse our collections.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['jackets', 'tops', 'shoes', 'bags'].map(term => (
                <button
                  key={term}
                  onClick={() => navigate(`/search?q=${term}`)}
                  className="border border-gray-200 px-4 py-2 text-xs font-outfit font-semibold hover:border-brand-black hover:bg-brand-black hover:text-white transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {!loading && results.length > 0 && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-outfit text-gray-500">
                <span className="font-bold text-brand-black">{totalCount}</span> results for "<span className="italic">{q}</span>"
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {results.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </>
        )}

        {!loading && !searched && !q && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-16 text-center"
          >
            <p className="font-outfit font-bold text-xl mb-2">What are you looking for?</p>
            <p className="text-gray-400 text-sm font-jakarta">Type a product name, category, or style above.</p>
          </motion.div>
        )}
      </div>
    </>
  )
}
