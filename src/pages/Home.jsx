import { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { getBestSellers } from '../lib/shopify'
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
        style={{ y, opacity, transformStyle: 'preserve-3d', perspective: '1200px' }}
        animate={{ rotateX: mousePos.y * 0.08, rotateY: mousePos.x * 0.05 }}
        transition={{ type: 'spring', stiffness: 60, damping: 20 }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full"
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

function WomenArtwork() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg, #1a0d14 0%, #2a1020 50%, #0f0810 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 60%, rgba(220,100,150,0.18) 0%, transparent 55%)' }} />
      {[380, 280, 180, 90].map((s, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: s, height: s, border: `1px solid rgba(240,160,200,${0.12 - i * 0.02})`, top: '50%', left: '50%', marginLeft: -s/2, marginTop: -s/2 }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360, scale: [1, 1.03, 1] }}
          transition={{ rotate: { duration: 18 + i * 6, repeat: Infinity, ease: 'linear' }, scale: { duration: 4 + i, repeat: Infinity } }}
        />
      ))}
      {[...Array(6)].map((_, i) => (
        <motion.div key={i} className="absolute"
          style={{ width: 6, height: 6, background: 'rgba(240,160,200,0.6)', borderRadius: '50%', top: `${15 + i * 14}%`, left: `${10 + i * 13}%` }}
          animate={{ y: [-10, 10, -10], opacity: [0.2, 0.8, 0.2], scale: [1, 1.4, 1] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
      <motion.div className="absolute" style={{ width: 2, height: '60%', background: 'linear-gradient(180deg, transparent, rgba(240,160,200,0.4), transparent)', top: '20%', left: '50%' }}
        animate={{ opacity: [0, 1, 0], scaleY: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity }} />
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
    </div>
  )
}

function MenArtwork() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg, #070c18 0%, #0d1830 50%, #060a14 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 65% 35%, rgba(60,120,255,0.2) 0%, transparent 55%)' }} />
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      {[250, 170].map((s, i) => (
        <motion.div key={i} className="absolute"
          style={{ width: s, height: s, border: `1px solid rgba(100,160,255,${0.2 - i * 0.05})`, top: '50%', left: '50%', marginLeft: -s/2, marginTop: -s/2, rotate: '45deg' }}
          animate={{ rotate: [45, 90, 45], scale: [1, 1.06, 1] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <motion.svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" style={{ opacity: 0.08 }}>
        <motion.line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="0.5"
          animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.line x1="200" y1="0" x2="200" y2="400" stroke="white" strokeWidth="0.5"
          animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.circle cx="200" cy="200" r="80" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="10 5"
          animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '200px 200px' }} />
      </motion.svg>
      {[...Array(4)].map((_, i) => (
        <motion.div key={i} className="absolute"
          style={{ width: 4, height: 4, background: 'rgba(100,160,255,0.8)', top: `${20 + i * 20}%`, right: `${10 + i * 8}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
    </div>
  )
}

function BagsArtwork() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg, #110c04 0%, #201608 50%, #0d0a04 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 55% 55%, rgba(200,150,40,0.22) 0%, transparent 55%)' }} />
      {[360, 260, 160, 80].map((s, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: s, height: s, border: `1px solid rgba(210,170,60,${0.15 - i * 0.02})`, top: '50%', left: '50%', marginLeft: -s/2, marginTop: -s/2 }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 20 - i * 3, repeat: Infinity, ease: 'linear' }}
        />
      ))}
      <motion.div className="absolute rounded-full"
        style={{ width: 20, height: 20, background: 'radial-gradient(circle, rgba(255,200,60,0.9), rgba(200,140,20,0.4))', top: 'calc(50% - 130px)', left: '50%', marginLeft: -10 }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {[...Array(5)].map((_, i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <motion.div key={i} className="absolute rounded-full"
            style={{ width: 5, height: 5, background: 'rgba(210,170,60,0.7)', top: `calc(50% + ${Math.sin(angle) * 140}px)`, left: `calc(50% + ${Math.cos(angle) * 140}px)` }}
            animate={{ scale: [1, 1.8, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          />
        )
      })}
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '25px 25px' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
    </div>
  )
}

const CAT_ARTWORK = { Women: WomenArtwork, Men: MenArtwork, 'Bags & Shoes': BagsArtwork }

function CategoryTile3D({ cat, index, visible }) {
  const tileRef = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 120, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 120, damping: 20 })
  const Artwork = CAT_ARTWORK[cat.key]

  const handleMouseMove = useCallback((e) => {
    if (!tileRef.current) return
    const rect = tileRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    rotateX.set(-y * 14)
    rotateY.set(x * 14)
  }, [rotateX, rotateY])

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
  }, [rotateX, rotateY])

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.18, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        ref={tileRef}
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden cursor-pointer h-full min-h-[320px] group"
      >
        <Link to={`/collections/${cat.handle}`} className="block h-full">
          <Artwork />

          {/* Shine overlay on hover */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 100%)' }}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Top badge */}
          <motion.div
            className="absolute top-5 left-5"
            style={{ transform: 'translateZ(20px)' }}
          >
            <span className="text-[10px] font-outfit font-bold tracking-[0.2em] uppercase text-white/50 border border-white/15 px-2.5 py-1 backdrop-blur-sm">
              {cat.sub}
            </span>
          </motion.div>

          {/* Bottom content — lifted in Z */}
          <div className="absolute bottom-0 inset-x-0 p-6 md:p-8" style={{ transform: 'translateZ(30px)' }}>
            <motion.div
              className="w-0 h-0.5 bg-brand-yellow mb-4 group-hover:w-14 transition-all duration-500"
            />
            <h3 className="font-outfit font-black text-white leading-none tracking-tight mb-3"
              style={{ fontSize: index === 0 ? 'clamp(2.2rem, 4vw, 3.8rem)' : 'clamp(1.6rem, 3vw, 2.4rem)', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
              {cat.label}
            </h3>
            <div className="flex items-center gap-2 text-white/60 group-hover:text-brand-yellow transition-colors duration-300">
              <span className="text-[11px] font-outfit font-black tracking-[0.22em] uppercase">{cat.cta}</span>
              <motion.svg
                className="w-3.5 h-3.5"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                animate={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </motion.svg>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  )
}

function CategoryShowcase() {
  const { ref, visible } = useScrollAnimation()

  const CATEGORIES = [
    { key: 'Women', label: 'WOMEN', sub: 'New Collection', cta: 'SHOP COLLECTION', handle: 'womens-outerwear-jackets' },
    { key: 'Men', label: 'MEN', sub: 'Essentials', cta: 'EXPLORE', handle: 'mens-outerwear-jackets' },
    { key: 'Bags & Shoes', label: 'BAGS & SHOES', sub: 'Accessories', cta: 'EXPLORE', handle: 'womens-shoes' },
  ]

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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:h-[72vh]">
        {CATEGORIES.map((cat, i) => (
          <CategoryTile3D key={cat.key} cat={cat} index={i} visible={visible} />
        ))}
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
  return (
    <>
      <Helmet>
        <title>FlashGrab — Grab the Movement</title>
        <meta name="description" content="FlashGrab — A curated fashion collection for the disruptors. Free worldwide shipping on every order." />
      </Helmet>
      <HeroSection />
      <TrustStrip />
      <CategoryShowcase />
      <BestSellers />
      <NewsletterSection />
    </>
  )
}
