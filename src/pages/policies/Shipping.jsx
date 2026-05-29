import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'

function PolicySection({ title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <h2 className="font-outfit font-black text-lg tracking-tight mb-3 pb-2 border-b border-gray-100">{title}</h2>
      <div className="space-y-2 text-sm text-gray-600 font-jakarta leading-relaxed">{children}</div>
    </motion.section>
  )
}

export default function Shipping() {
  return (
    <>
      <Helmet>
        <title>Shipping Policy — FlashGrab</title>
        <meta name="description" content="FlashGrab shipping policy. Free worldwide shipping on every order." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight">Shipping Policy</h1>
            <p className="text-gray-400 font-jakarta text-sm mt-3">Last updated: January 2025</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="bg-brand-yellow/15 border border-brand-yellow/30 rounded-sm p-5 mb-10 flex items-start gap-4">
          <span className="text-2xl">🚚</span>
          <div>
            <p className="font-outfit font-black text-sm tracking-wide mb-1">FREE WORLDWIDE SHIPPING — ALWAYS</p>
            <p className="text-sm text-gray-600 font-jakarta">Every order ships free, everywhere in the world. No minimum order. No hidden charges.</p>
          </div>
        </div>

        <PolicySection title="Order Processing">
          <p>All orders are processed within <strong>1–3 business days</strong> of payment confirmation. Orders placed on weekends or public holidays are processed the following business day.</p>
          <p>Once your order is dispatched, you will receive a confirmation email with your tracking number.</p>
        </PolicySection>

        <PolicySection title="Delivery Timeframes">
          <p>Estimated delivery times from dispatch:</p>
          <ul className="list-none space-y-2 mt-3">
            {[
              { region: 'India', time: '7–14 business days' },
              { region: 'USA, Canada, Australia', time: '10–20 business days' },
              { region: 'UK & Europe', time: '10–18 business days' },
              { region: 'Middle East & Southeast Asia', time: '8–16 business days' },
              { region: 'Rest of World', time: '12–25 business days' },
            ].map(r => (
              <li key={r.region} className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-medium text-brand-black">{r.region}</span>
                <span className="text-gray-500">{r.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-gray-400">These are estimates. Actual delivery may vary based on customs, local postal conditions, and other factors.</p>
        </PolicySection>

        <PolicySection title="Tracking Your Order">
          <p>A tracking number will be sent to your email address once your order is dispatched. You can use this number on the carrier's website to monitor your shipment in real time.</p>
          <p>It may take <strong>24–72 hours</strong> after dispatch for tracking information to become active on the carrier portal.</p>
        </PolicySection>

        <PolicySection title="Customs & Import Duties">
          <p>International orders may be subject to customs clearance processes, which can cause delays beyond our estimated delivery times. FlashGrab is not responsible for such delays.</p>
          <p>Import duties, taxes, or customs fees (if applicable in your country) are the responsibility of the recipient. FlashGrab does not collect or pre-pay these charges.</p>
        </PolicySection>

        <PolicySection title="Delays & Force Majeure">
          <p>FlashGrab is not liable for shipping delays caused by:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Natural disasters, pandemics, or extreme weather events</li>
            <li>Public holidays or carrier service disruptions</li>
            <li>International situations or geopolitical events</li>
            <li>Customs clearance holds</li>
          </ul>
          <p className="mt-2">If your order exceeds <strong>60 days</strong> from the dispatch date without delivery, contact us at <a href="mailto:contact@flashgrab.in" className="font-semibold text-brand-black underline underline-offset-2">contact@flashgrab.in</a> and we will investigate and resolve the issue.</p>
        </PolicySection>

        <PolicySection title="Incorrect Shipping Address">
          <p>Please ensure your shipping address is complete and accurate before placing your order. Shipping addresses <strong>cannot be changed</strong> after an order is placed.</p>
          <p>FlashGrab is not responsible for non-delivery resulting from an incorrect or incomplete address provided by the customer.</p>
        </PolicySection>
      </div>
    </>
  )
}
