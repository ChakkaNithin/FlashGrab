import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found — FlashGrab</title>
      </Helmet>

      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md"
        >
          <p className="font-outfit font-black text-[10rem] leading-none text-gray-100 select-none">
            404
          </p>
          <h1 className="font-outfit font-black text-2xl md:text-3xl tracking-tight -mt-6 mb-4">Page Not Found</h1>
          <p className="font-jakarta text-gray-400 text-sm mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back to the collection.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary text-[11px] tracking-[0.18em]">GO HOME</Link>
            <Link to="/search?q=" className="btn-outline text-[11px] tracking-[0.18em]">SEARCH</Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
