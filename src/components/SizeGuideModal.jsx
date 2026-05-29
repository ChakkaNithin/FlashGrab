import { motion, AnimatePresence } from 'framer-motion'

const SIZE_DATA = {
  tops: [
    { size: 'XS', chest: '82-86', waist: '62-66', hips: '88-92', uk: '6-8', eu: '34-36', us: '2-4' },
    { size: 'S', chest: '86-90', waist: '66-70', hips: '92-96', uk: '8-10', eu: '36-38', us: '4-6' },
    { size: 'M', chest: '90-94', waist: '70-74', hips: '96-100', uk: '10-12', eu: '38-40', us: '6-8' },
    { size: 'L', chest: '94-98', waist: '74-78', hips: '100-104', uk: '12-14', eu: '40-42', us: '8-10' },
    { size: 'XL', chest: '98-104', waist: '78-84', hips: '104-110', uk: '14-16', eu: '42-44', us: '10-12' },
    { size: 'XXL', chest: '104-110', waist: '84-90', hips: '110-116', uk: '16-18', eu: '44-46', us: '12-14' },
  ],
}

export default function SizeGuideModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-x-4 bottom-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-2xl bg-white z-50 p-6 sm:p-8 rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto no-scrollbar"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-outfit font-black text-xl tracking-tight">Size Guide</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Close">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-5 font-jakarta">All measurements are in centimeters (cm). For the best fit, measure yourself and compare with the chart below.</p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm font-jakarta">
                <thead>
                  <tr className="bg-brand-black text-white">
                    {['Size', 'Chest', 'Waist', 'Hips', 'UK', 'EU', 'US'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left font-outfit font-semibold text-xs tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_DATA.tops.map((row, i) => (
                    <tr key={row.size} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-3 py-2.5 font-semibold">{row.size}</td>
                      <td className="px-3 py-2.5">{row.chest}</td>
                      <td className="px-3 py-2.5">{row.waist}</td>
                      <td className="px-3 py-2.5">{row.hips}</td>
                      <td className="px-3 py-2.5">{row.uk}</td>
                      <td className="px-3 py-2.5">{row.eu}</td>
                      <td className="px-3 py-2.5">{row.us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 font-jakarta">
                <span className="font-semibold text-brand-black">Tip:</span> If you're between sizes, we recommend sizing up for a relaxed fit or sizing down for a more fitted look.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
