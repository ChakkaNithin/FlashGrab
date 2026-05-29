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

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — FlashGrab</title>
        <meta name="description" content="FlashGrab privacy policy. How we collect, use, and protect your personal data." />
      </Helmet>

      <div className="bg-brand-black text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-outfit font-black text-4xl md:text-5xl tracking-tight">Privacy Policy</h1>
            <p className="text-gray-400 font-jakarta text-sm mt-3">Last updated: January 2025</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <PolicySection title="Overview">
          <p>FlashGrab ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit flashgrab.in or make a purchase.</p>
          <p>By using our website, you agree to the practices described in this policy.</p>
        </PolicySection>

        <PolicySection title="Information We Collect">
          <p>We collect the following information when you place an order or interact with our website:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li><strong>Personal details:</strong> name, email address, phone number</li>
            <li><strong>Shipping details:</strong> delivery address and country</li>
            <li><strong>Payment information:</strong> processed securely by Razorpay — FlashGrab does not store or have access to your card details</li>
            <li><strong>Browsing data:</strong> pages visited, products viewed (via cookies and analytics)</li>
            <li><strong>Device information:</strong> browser type, IP address, operating system (for security and analytics)</li>
          </ul>
        </PolicySection>

        <PolicySection title="How We Use Your Information">
          <p>Your data is used exclusively for:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Processing and fulfilling your orders</li>
            <li>Sending order confirmation and shipping updates</li>
            <li>Providing customer support</li>
            <li>Improving our website and user experience</li>
            <li>Preventing fraud and maintaining security</li>
          </ul>
          <p className="mt-2">We do <strong>not</strong> sell, rent, or trade your personal data to third parties for marketing purposes.</p>
        </PolicySection>

        <PolicySection title="Data Sharing">
          <p>We may share your data only with:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li><strong>Payment processors</strong> (Razorpay / Shopify) to process transactions securely</li>
            <li><strong>Fulfilment partners</strong> who require your shipping address to dispatch your order</li>
            <li><strong>Legal authorities</strong> if required by law or to protect our rights</li>
          </ul>
          <p className="mt-2">All third-party partners are contractually bound to handle your data securely and not use it for their own marketing purposes.</p>
        </PolicySection>

        <PolicySection title="Cookies">
          <p>We use cookies and similar technologies to:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Remember your shopping cart and wishlist</li>
            <li>Analyse site traffic via analytics tools</li>
            <li>Improve the performance and relevance of our website</li>
          </ul>
          <p className="mt-2">You can disable cookies in your browser settings, though this may affect some website functionality (such as the cart).</p>
        </PolicySection>

        <PolicySection title="Data Security">
          <p>We implement industry-standard security measures to protect your personal data from unauthorised access, disclosure, or loss. All payment transactions are encrypted via SSL and processed through PCI-DSS compliant payment gateways.</p>
        </PolicySection>

        <PolicySection title="Your Rights">
          <p>You have the right to:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data (subject to legal obligations)</li>
            <li>Withdraw consent to data processing</li>
          </ul>
          <p className="mt-2">To exercise these rights, email <a href="mailto:contact@flashgrab.in" className="font-semibold text-brand-black underline underline-offset-2">contact@flashgrab.in</a>.</p>
        </PolicySection>

        <PolicySection title="Compliance">
          <p>This policy is compliant with:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>The General Data Protection Regulation (GDPR) for EU/UK residents</li>
            <li>The Information Technology Act, 2000 and IT (Amendment) Act, 2008 for Indian residents</li>
          </ul>
        </PolicySection>

        <PolicySection title="Changes to This Policy">
          <p>We may update this Privacy Policy from time to time. Any significant changes will be communicated via email or a prominent notice on our website. Continued use of our services after changes are posted constitutes acceptance of the updated policy.</p>
        </PolicySection>
      </div>
    </>
  )
}
