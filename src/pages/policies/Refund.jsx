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

export default function Refund() {
  return (
    <>
      <Helmet>
        <title>Refund & Returns Policy — FlashGrab</title>
        <meta name="description" content="FlashGrab refund and returns policy. 30-day returns on damaged or incorrect items." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight">Refund & Returns</h1>
            <p className="text-gray-400 font-jakarta text-sm mt-3">Last updated: January 2025</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="bg-green-50 border border-green-200 rounded-sm p-4">
            <p className="font-outfit font-black text-sm text-green-700 mb-1">✓ ELIGIBLE FOR REFUND</p>
            <ul className="text-xs text-green-600 font-jakarta space-y-1">
              <li>• Item arrived damaged</li>
              <li>• Wrong item received</li>
              <li>• Item not received within 60 days</li>
              <li>• Significantly not as described</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-sm p-4">
            <p className="font-outfit font-black text-sm text-red-700 mb-1">✗ NOT ELIGIBLE</p>
            <ul className="text-xs text-red-600 font-jakarta space-y-1">
              <li>• Changed mind / buyer's remorse</li>
              <li>• Wrong address by customer</li>
              <li>• Package refused by recipient</li>
              <li>• Minor colour variation from screen</li>
            </ul>
          </div>
        </div>

        <PolicySection title="Return Window">
          <p>Refund or replacement requests must be submitted within <strong>30 days of the delivery date</strong>. Requests raised after this window will not be accepted.</p>
        </PolicySection>

        <PolicySection title="Eligible Cases">
          <ul className="list-none space-y-3 mt-2">
            {[
              { case: 'Item arrived damaged', req: 'Photo or video evidence of damage required' },
              { case: 'Wrong item received', req: 'Photo of item received alongside order confirmation' },
              { case: 'Item not received (60 days)', req: 'We will investigate and issue refund or resend' },
              { case: 'Significantly not as described', req: 'Photo evidence compared to product listing' },
            ].map(c => (
              <li key={c.case} className="border border-gray-100 rounded-sm p-3">
                <p className="font-semibold text-brand-black text-sm mb-1">{c.case}</p>
                <p className="text-xs text-gray-500">{c.req}</p>
              </li>
            ))}
          </ul>
        </PolicySection>

        <PolicySection title="How to Raise a Return / Refund Request">
          <p>Send an email to <a href="mailto:contact@flashgrab.in" className="font-semibold text-brand-black underline underline-offset-2">contact@flashgrab.in</a> with:</p>
          <ol className="list-decimal list-inside space-y-1 mt-2 ml-2">
            <li>Your order number</li>
            <li>A clear description of the issue</li>
            <li>Photos or videos showing the problem</li>
          </ol>
          <p className="mt-2">Our team will respond within <strong>5–10 business days</strong> with a resolution.</p>
        </PolicySection>

        <PolicySection title="Resolution Process">
          <p>Depending on the situation, we will offer one of the following:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li><strong>Full refund</strong> to your original payment method</li>
            <li><strong>Resend</strong> of the correct or replacement item</li>
          </ul>
          <p className="mt-2">For low-value items, we may issue a refund without requiring the physical return of the product.</p>
        </PolicySection>

        <PolicySection title="Physical Returns (If Required)">
          <p>In cases where a physical return is required, the customer is responsible for the return shipping cost. We will provide the return address upon approval of the request.</p>
          <p>Items must be returned in their original condition and packaging.</p>
        </PolicySection>

        <PolicySection title="Refund Timeline">
          <p>Once a refund is approved, it will be processed to the original payment method within <strong>5–10 business days</strong>. Bank processing times may vary.</p>
        </PolicySection>
      </div>
    </>
  )
}
