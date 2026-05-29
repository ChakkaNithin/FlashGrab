import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { social } from '../config/social'

const FAQS = [
  { q: 'Where is my order?', a: 'Once dispatched, you\'ll receive a tracking number via email. Delivery takes 7–20 business days depending on your location. If you haven\'t received your item within 60 days, contact us for a full refund or resend.' },
  { q: 'Do you offer free shipping?', a: 'Yes — FREE worldwide shipping on every single order, no minimum required. Shipping cost is already included in the product price.' },
  { q: 'How do I return or get a refund?', a: 'We accept refund or replacement requests within 30 days of delivery for damaged items, wrong items, or items not received. Email us at contact@flashgrab.in with your order number and photos/videos.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, net banking, and wallets through Razorpay — India\'s most trusted payment gateway.' },
  { q: 'Can I cancel or change my order?', a: 'Orders can be cancelled or changed within 12 hours of placement. After that, the order is processed for fulfilment. Contact us immediately at contact@flashgrab.in.' },
  { q: 'Are sizes international?', a: 'Yes. All our products use international sizing (XS–XXL). We have a detailed size guide on every product page.' },
]

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      <Helmet>
        <title>Customer Support — FlashGrab</title>
        <meta name="description" content="Get help with your FlashGrab order. Contact us at contact@flashgrab.in." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight">Help & Support</h1>
            <p className="text-gray-400 font-jakarta text-sm mt-3 max-w-lg">We're here to help. Our team responds within 24–48 business hours.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {[
            {
              icon: '✉️',
              title: 'Email Us',
              desc: 'The fastest way to reach us.',
              action: `mailto:${social.email}`,
              label: social.email,
            },
            {
              icon: '📦',
              title: 'Track Order',
              desc: 'Find your tracking number in the dispatch email.',
              action: '/policies/shipping',
              label: 'Shipping Policy',
            },
            {
              icon: '↩️',
              title: 'Returns & Refunds',
              desc: 'Easy returns within 30 days.',
              action: '/policies/refund',
              label: 'Return Policy',
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border border-gray-100 p-6 rounded-sm hover:border-brand-black transition-colors group"
            >
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-outfit font-black text-sm tracking-wide mb-1">{card.title}</h3>
              <p className="text-xs text-gray-500 font-jakarta mb-3">{card.desc}</p>
              {card.action.startsWith('mailto') ? (
                <a href={card.action} className="text-xs font-outfit font-bold underline underline-offset-2 hover:text-gray-500 transition-colors">{card.label}</a>
              ) : (
                <Link to={card.action} className="text-xs font-outfit font-bold underline underline-offset-2 hover:text-gray-500 transition-colors">{card.label}</Link>
              )}
            </motion.div>
          ))}
        </div>

        <div>
          <h2 className="font-outfit font-black text-2xl md:text-3xl tracking-tight mb-7">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="border border-gray-100 rounded-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-outfit font-bold text-sm">{faq.q}</span>
                  <svg className={`w-4 h-4 shrink-0 transition-transform ml-4 ${openFaq === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-sm text-gray-500 font-jakarta leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-brand-black text-white p-8 rounded-sm text-center">
          <p className="font-outfit font-black text-xs tracking-[0.2em] uppercase text-brand-yellow mb-3">Still need help?</p>
          <h3 className="font-outfit font-black text-2xl mb-3">Contact Us Directly</h3>
          <p className="text-gray-400 font-jakarta text-sm mb-5">
            Email us with your order number for the fastest resolution.<br />
            We reply within 24–48 business hours.
          </p>
          <a href={`mailto:${social.email}`} className="btn-primary inline-block text-[11px] tracking-[0.18em] bg-brand-yellow text-brand-black hover:bg-white">
            {social.email}
          </a>
        </div>
      </div>
    </>
  )
}
