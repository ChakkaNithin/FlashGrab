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

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions — FlashGrab</title>
        <meta name="description" content="FlashGrab terms and conditions. Read our terms of service." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight">Terms & Conditions</h1>
            <p className="text-gray-400 font-jakarta text-sm mt-3">Last updated: January 2025</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <PolicySection title="Acceptance of Terms">
          <p>By accessing or using flashgrab.in, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our website or services.</p>
        </PolicySection>

        <PolicySection title="About FlashGrab">
          <p>FlashGrab operates as a retail eCommerce business, curating and selling fashion products to customers worldwide. We source products through established international fulfilment partners who are responsible for manufacturing and logistics.</p>
          <p>Product images shown on our website are representative of the items sold. Minor variations in colour (due to screen calibration differences) or slight differences in product measurements are not considered defects.</p>
        </PolicySection>

        <PolicySection title="Products & Pricing">
          <p>All prices displayed on FlashGrab are in the selected currency and are inclusive of the product cost and handling. Shipping is always free — there are no additional charges at checkout.</p>
          <p>We reserve the right to change product prices at any time without prior notice. The price displayed at the time of order placement will be honoured for that order.</p>
          <p>FlashGrab reserves the right to cancel an order if:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>A product was listed at an incorrect price due to a technical error</li>
            <li>A product becomes out of stock before fulfilment</li>
          </ul>
          <p className="mt-2">In such cases, a full refund will be issued to the original payment method.</p>
        </PolicySection>

        <PolicySection title="Orders & Payment">
          <p>By placing an order, you confirm that the information provided is accurate and complete. Payment is processed through Razorpay, a PCI-DSS compliant payment gateway. FlashGrab does not store any payment card details.</p>
          <p>Orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order at our discretion.</p>
        </PolicySection>

        <PolicySection title="Intellectual Property">
          <p>All content on flashgrab.in — including the brand name "FlashGrab", logo, tagline "Grab the Movement", product descriptions, images, and website design — is the intellectual property of FlashGrab and may not be used, reproduced, or distributed without prior written consent.</p>
        </PolicySection>

        <PolicySection title="Limitation of Liability">
          <p>FlashGrab shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Use or inability to use our website or products</li>
            <li>Shipping delays beyond our control</li>
            <li>Unauthorised access to your account or data</li>
          </ul>
          <p className="mt-2">Our maximum liability shall not exceed the total amount paid by you for the order in question.</p>
        </PolicySection>

        <PolicySection title="User Responsibilities">
          <p>You agree not to misuse this website, including but not limited to:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Attempting to gain unauthorised access to our systems</li>
            <li>Submitting false or fraudulent orders</li>
            <li>Engaging in any activity that disrupts or interferes with our services</li>
          </ul>
        </PolicySection>

        <PolicySection title="Governing Law">
          <p>These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts located in India.</p>
        </PolicySection>

        <PolicySection title="Contact">
          <p>For any queries regarding these Terms, contact us at <a href="mailto:contact@flashgrab.in" className="font-semibold text-brand-black underline underline-offset-2">contact@flashgrab.in</a>.</p>
        </PolicySection>
      </div>
    </>
  )
}
