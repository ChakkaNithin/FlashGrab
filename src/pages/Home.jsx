import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { getAllCollections, getBestSellers } from '../lib/shopify'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/skeletons/ProductCardSkeleton'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function FloatingParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-brand-yellow"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: 0.25 }}
          animate={{ y: [-15, 15, -15], opacity: [0.1, 0.35, 0.1] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

function HeroSection() {
  const heroRef = useRef(null)
  const mouseX = useRef(0)
  const mouseY = useRef(0)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  const [wordIndex, setWordIndex] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const taglines = ['MOVEMENT', 'CULTURE', 'MOMENT', 'SPEED']

  useEffect(() => {
    const t = setInterval(() => setWordIndex(i => (i + 1) % taglines.length), 2800)
    return () => clearInterval(t)
  }, [])

  function handleMouseMove(e) {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    setMousePos({ x, y })
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[600px] max-h-[920px] overflow-hidden bg-[#0A0A0A] flex items-end pb-16 md:pb-20"
    >
      {/* Rich base gradient — not flat black */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #0f0c08 30%, #0a0e14 65%, #08080a 100%)',
      }} />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          backgroundSize: '200px',
        }}
      />

      {/* Large abstract ring — fashion editorial feel */}
      <div className="absolute pointer-events-none"
        style={{
          width: '900px', height: '900px',
          border: '1px solid rgba(245,226,0,0.07)',
          borderRadius: '50%',
          top: '50%', right: '-200px',
          transform: 'translateY(-50%)',
        }}
      />
      <div className="absolute pointer-events-none"
        style={{
          width: '650px', height: '650px',
          border: '1px solid rgba(245,226,0,0.05)',
          borderRadius: '50%',
          top: '50%', right: '-75px',
          transform: 'translateY(-50%)',
        }}
      />
      <div className="absolute pointer-events-none"
        style={{
          width: '420px', height: '420px',
          border: '1px solid rgba(245,226,0,0.04)',
          borderRadius: '50%',
          top: '50%', right: '50px',
          transform: 'translateY(-50%)',
        }}
      />

      {/* Warm amber glow bottom-left (brand warmth) */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 15% 85%, rgba(180,100,20,0.12) 0%, transparent 50%)' }}
      />
      {/* Cool blue hint top-right */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 85% 15%, rgba(30,60,120,0.1) 0%, transparent 45%)' }}
      />

      {/* Dynamic yellow glow following mouse */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ background: `radial-gradient(ellipse at ${50 + mousePos.x * 0.5}% ${50 + mousePos.y * 0.5}%, rgba(245,226,0,0.07) 0%, transparent 50%)` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />

      {/* Fine grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
        }}
      />

      {/* Animated scanning line */}
      <motion.div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ height: '1px', background: 'linear-gradient(90deg, transparent 0%, rgba(245,226,0,0.0) 10%, rgba(245,226,0,0.5) 40%, rgba(245,226,0,0.5) 60%, rgba(245,226,0,0.0) 90%, transparent 100%)' }}
        animate={{ top: ['10%', '90%', '10%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Glow trail behind scan line */}
      <motion.div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ height: '60px', background: 'linear-gradient(180deg, transparent, rgba(245,226,0,0.03) 50%, transparent)' }}
        animate={{ top: ['calc(10% - 30px)', 'calc(90% - 30px)', 'calc(10% - 30px)'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <FloatingParticles />

      {/* 3D parallax text container */}
      <motion.div
        style={{ y, opacity }}
        animate={{ rotateX: mousePos.y * 0.08, rotateY: mousePos.x * 0.05 }}
        transition={{ type: 'spring', stiffness: 60, damping: 20 }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full"
        style={{ transformStyle: 'preserve-3d', perspective: '1200px' }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-outfit font-semibold text-xs tracking-[0.3em] text-brand-yellow uppercase mb-6 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-brand-yellow inline-block" />
          New Season — SS 2025
        </motion.p>

        {/* GRAB THE — solid */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-outfit font-black text-white leading-[0.88] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 9.5rem)' }}
          >
            GRAB THE
          </motion.h1>
        </div>

        {/* Cycling word — outline */}
        <div className="overflow-hidden" style={{ height: 'clamp(3.5rem, 11vw, 9.5rem)' }}>
          <AnimatePresence mode="wait">
            <motion.h1
              key={taglines[wordIndex]}
              initial={{ y: '110%', skewY: 4 }}
              animate={{ y: 0, skewY: 0 }}
              exit={{ y: '-110%', skewY: -4 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-outfit font-black text-stroke-white italic leading-[0.88] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(3.5rem, 11vw, 9.5rem)' }}
            >
              {taglines[wordIndex]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="font-jakarta text-gray-400 text-base md:text-lg mt-7 max-w-md leading-relaxed"
        >
          A curated collection for the disruptors.<br className="hidden sm:block" />
          Defined by speed, sharpened by design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="flex flex-wrap gap-4 mt-9"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/search?q=" className="btn-primary text-[11px] tracking-[0.2em] inline-block">
              SHOP NEW ARRIVALS
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/collections/womens-outerwear-jackets" className="btn-outline-white text-[11px] tracking-[0.2em] inline-block">
              VIEW LOOKBOOK
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex items-center gap-6 mt-10"
        >
          {[
            { label: 'Free Shipping', icon: '🚚' },
            { label: '30-Day Returns', icon: '↩' },
            { label: 'Secure Payment', icon: '🔒' },
          ].map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + i * 0.12 }}
              className="flex items-center gap-2 text-gray-500 text-[11px] font-outfit font-medium tracking-wider"
            >
              <span className="text-sm">{b.icon}</span>
              <span className="hidden sm:inline">{b.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-gray-600"
      >
        <span className="text-[9px] font-outfit tracking-[0.25em] uppercase"
          style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        <motion.div
          animate={{ height: [12, 28, 12] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px bg-gradient-to-b from-gray-600 to-transparent"
        />
      </motion.div>

      {/* Corner accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute top-8 right-8 w-16 h-16 border border-brand-yellow/20 rotate-45"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute top-12 right-12 w-8 h-8 border border-brand-yellow/10 rotate-45"
      />
    </section>
  )
}

const CATEGORY_BG = {
  Women: {
    gradient: 'linear-gradient(145deg, #1a0f0a 0%, #2d1a12 35%, #1f1209 70%, #0f0804 100%)',
    glow: 'radial-gradient(ellipse at 30% 70%, rgba(245,226,0,0.12) 0%, transparent 55%)',
    pattern: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='rgba(255,255,255,0.04)' stroke-width='0.5'%3E%3Cline x1='0' y1='60' x2='60' y2='0'/%3E%3C/g%3E%3C/svg%3E")`,
    accent: 'rgba(205,133,63,0.15)',
    letter: 'W',
  },
  Men: {
    gradient: 'linear-gradient(145deg, #080c14 0%, #0f1829 35%, #0a1020 70%, #060a10 100%)',
    glow: 'radial-gradient(ellipse at 70% 30%, rgba(60,120,255,0.1) 0%, transparent 55%)',
    pattern: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='rgba(255,255,255,0.04)' stroke-width='0.5'%3E%3Crect x='0' y='0' width='40' height='40'/%3E%3C/g%3E%3C/svg%3E")`,
    accent: 'rgba(60,120,255,0.12)',
    letter: 'M',
  },
  'Bags & Shoes': {
    gradient: 'linear-gradient(145deg, #0f0c08 0%, #1e1810 35%, #140f08 70%, #0a0806 100%)',
    glow: 'radial-gradient(ellipse at 60% 60%, rgba(180,140,60,0.12) 0%, transparent 55%)',
    pattern: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1' cy='1' r='0.8' fill='rgba(255,255,255,0.04)'/%3E%3C/svg%3E")`,
    accent: 'rgba(180,140,60,0.12)',
    letter: 'B',
  },
}

function CategoryTileBg({ catKey, index }) {
  const bg = CATEGORY_BG[catKey] || CATEGORY_BG.Women
  return (
    <div className="absolute inset-0">
      {/* Base gradient */}
      <div className="absolute inset-0" style={{ background: bg.gradient }} />
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-100" style={{ backgroundImage: bg.pattern, backgroundSize: index === 1 ? '40px 40px' : index === 2 ? '20px 20px' : '60px 60px' }} />
      {/* Glow */}
      <div className="absolute inset-0" style={{ background: bg.glow }} />
      {/* Giant ghost letter */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
        <span
          className="font-outfit font-black text-white select-none"
          style={{
            fontSize: 'clamp(12rem, 35vw, 28rem)',
            opacity: 0.04,
            lineHeight: 1,
            letterSpacing: '-0.05em',
            transform: 'translateY(15%)',
          }}
        >
          {bg.letter}
        </span>
      </div>
      {/* Accent ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: '300px', height: '300px',
          background: `radial-gradient(circle, ${bg.accent} 0%, transparent 70%)`,
          top: index === 0 ? '-60px' : '50%',
          right: index === 0 ? '-60px' : 'auto',
          left: index !== 0 ? '-60px' : 'auto',
          transform: index !== 0 ? 'translateY(-50%)' : 'none',
        }}
      />
      {/* Bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
    </div>
  )
}

function CategoryShowcase({ collections }) {
  const { ref, visible } = useScrollAnimation()

  const CATEGORY_ORDER = [
    { key: 'Women', label: 'WOMEN', sub: 'New Collection', cta: 'SHOP COLLECTION', handle: 'womens-outerwear-jackets', size: 'large' },
    { key: 'Men', label: 'MEN', sub: 'Essentials', cta: 'EXPLORE', handle: 'mens-outerwear-jackets', size: 'small' },
    { key: 'Bags & Shoes', label: 'BAGS & SHOES', sub: 'Accessories', cta: 'EXPLORE', handle: 'womens-shoes', size: 'small' },
  ]

  function getCollectionImage(key) {
    const col = collections.find(c => {
      if (key === 'Women') return c.handle.startsWith('womens-') && !c.handle.includes('shoes') && !c.handle.includes('luggage') && !c.handle.includes('bags')
      if (key === 'Men') return c.handle.startsWith('mens-') && !c.handle.includes('shoes') && !c.handle.includes('luggage') && !c.handle.includes('bags')
      return c.handle.includes('-shoes') || c.handle.includes('luggage') || c.handle.includes('-bags')
    })
    return col?.image?.url
  }

  return (
    <section ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-10"
      >
        <p className="font-outfit font-semibold text-xs tracking-[0.25em] text-gray-400 uppercase mb-2">Collections</p>
        <h2 className="section-title text-3xl md:text-5xl">Shop by Category</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:h-[72vh] min-h-[500px]">
        {CATEGORY_ORDER.map((cat, i) => {
          const imgUrl = getCollectionImage(cat.key)
          return (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 50 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden group cursor-pointer"
            >
              <Link to={`/collections/${cat.handle}`} className="block h-full min-h-[300px]">
                <div className="absolute inset-0">
                  {imgUrl ? (
                    <>
                      <img
                        src={imgUrl}
                        alt={cat.label}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-107"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    </>
                  ) : (
                    <CategoryTileBg catKey={cat.key} index={i} />
                  )}
                </div>

                {/* Top label */}
                <div className="absolute top-5 left-5">
                  <span className="text-[10px] font-outfit font-bold tracking-[0.2em] uppercase text-white/40 border border-white/15 px-2.5 py-1">
                    {cat.sub}
                  </span>
                </div>

                {/* Bottom content */}
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
                  {/* Yellow accent line animates in on hover */}
                  <div className="w-0 group-hover:w-12 h-0.5 bg-brand-yellow mb-3 transition-all duration-400" />
                  <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300 }}>
                    <h3 className="font-outfit font-black text-white leading-none tracking-tight mb-3"
                      style={{ fontSize: i === 0 ? 'clamp(2rem, 4vw, 3.5rem)' : 'clamp(1.5rem, 3vw, 2.2rem)' }}>
                      {cat.label}
                    </h3>
                    <div className="flex items-center gap-2 text-white/70 group-hover:text-brand-yellow transition-colors duration-300">
                      <span className="text-[11px] font-outfit font-bold tracking-[0.2em] uppercase">
                        {cat.cta}
                      </span>
                      <motion.svg
                        animate={{ x: 0 }}
                        whileHover={{ x: 4 }}
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-2"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </motion.svg>
                    </div>
                  </motion.div>
                </div>

                {/* Hover overlay shimmer */}
                <div className="absolute inset-0 bg-brand-yellow/0 group-hover:bg-brand-yellow/5 transition-colors duration-500" />
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function BestSellers() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { ref, visible } = useScrollAnimation()

  useEffect(() => {
    getBestSellers(8).then(p => { setProducts(p); setLoading(false) })
  }, [])

  return (
    <section ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex items-end justify-between mb-8"
      >
        <div>
          <p className="font-outfit font-semibold text-xs tracking-[0.25em] text-gray-400 uppercase mb-2">Trending</p>
          <h2 className="section-title text-3xl md:text-5xl">Best Sellers</h2>
        </div>
        <Link to="/search?q=" className="hidden sm:flex items-center gap-2 text-xs font-outfit font-bold tracking-[0.15em] uppercase hover:text-gray-500 transition-colors">
          View All
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      ) : null}
    </section>
  )
}

function TrustStrip() {
  const { ref, visible } = useScrollAnimation()
  const items = [
    { icon: '🚀', title: 'Free Worldwide Shipping', desc: 'On every single order' },
    { icon: '🔄', title: '30-Day Returns', desc: 'Easy & hassle-free' },
    { icon: '🔒', title: 'Secure Checkout', desc: 'Powered by Razorpay' },
    { icon: '💬', title: '24/7 Support', desc: 'We reply within 48 hrs' },
  ]

  return (
    <section ref={ref} className="border-y border-gray-100 py-12 my-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-outfit font-black text-sm tracking-wide mb-1">{item.title}</h3>
              <p className="text-xs text-gray-400 font-jakarta">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function NewsletterSection() {
  const { ref, visible } = useScrollAnimation()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section ref={ref} className="bg-brand-black text-white py-20 my-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-outfit font-semibold text-xs tracking-[0.25em] text-brand-yellow uppercase mb-4">Stay in the loop</p>
          <h2 className="section-title text-3xl md:text-5xl text-white mb-4">
            JOIN THE MOVEMENT
          </h2>
          <p className="text-gray-400 font-jakarta text-sm mb-8">
            Get early access to new drops, exclusive deals, and style inspiration.
          </p>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-brand-yellow text-brand-black font-outfit font-black text-sm px-8 py-4 inline-block"
            >
              YOU'RE IN! WELCOME TO THE MOVEMENT ✓
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-0 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-500 px-5 py-4 text-sm font-jakarta focus:outline-none focus:border-brand-yellow transition-colors"
              />
              <button type="submit" className="bg-brand-yellow text-brand-black font-outfit font-black text-xs tracking-[0.15em] px-6 py-4 hover:bg-white transition-colors whitespace-nowrap">
                SUBSCRIBE
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  const [collections, setCollections] = useState([])

  useEffect(() => {
    getAllCollections().then(setCollections)
  }, [])

  return (
    <>
      <Helmet>
        <title>FlashGrab — Grab the Movement</title>
        <meta name="description" content="FlashGrab — A curated fashion collection for the disruptors. Free worldwide shipping on every order." />
      </Helmet>
      <HeroSection />
      <TrustStrip />
      <CategoryShowcase collections={collections} />
      <BestSellers />
      <NewsletterSection />
    </>
  )
}
