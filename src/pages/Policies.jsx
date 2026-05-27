import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Truck, ShieldCheck, FileText, ArrowLeft } from 'lucide-react';
import { BRAND_CONFIG } from '../config/social';

// Determine which policy to show based on current route
const getPolicyType = (pathname) => {
  if (pathname.includes('shipping')) return 'shipping';
  if (pathname.includes('return')) return 'return';
  if (pathname.includes('privacy')) return 'privacy';
  return 'all'; // fallback: show all
};

const ShippingPolicy = () => (
  <section className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4">
    <h2 className="font-outfit font-black text-xl uppercase tracking-wider text-primary flex items-center gap-2">
      <Truck className="w-6 h-6 animate-pulse" />
      Shipping Policy
    </h2>
    <div className="text-white/60 text-sm leading-relaxed space-y-3">
      <p className="font-bold text-white">
        🚀 {BRAND_CONFIG.shippingPolicy.badge}
      </p>
      <p>
        We provide <strong>100% Free Worldwide Shipping</strong> on every single order placed on our store. There are absolutely no minimum purchase values or hidden shipping upcharges at checkout.
      </p>
      <p>
        <strong>How it works:</strong> Shipping fees are completely built directly into the base product catalog prices. Whether you order one item or an entire setup, checkout will always show: <span className="text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 text-xs">Shipping — FREE ✅</span>.
      </p>
      <p>
        <strong>Fulfillment & Timelines:</strong> All orders are processed, packaged, and shipped directly from our primary supplier hubs. Estimated tracking dispatch is 24-48 hours, and global delivery takes <strong>10–15 business days</strong> depending on customs clearing in your country.
      </p>
    </div>
  </section>
);

const ReturnPolicy = () => (
  <section className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4">
    <h2 className="font-outfit font-black text-xl uppercase tracking-wider text-[#FFB800] flex items-center gap-2">
      <ShieldCheck className="w-6 h-6" />
      Return & Refund Policy
    </h2>
    <div className="text-white/60 text-sm leading-relaxed space-y-3">
      <p className="bg-[#FFB800]/10 border border-[#FFB800]/25 p-4 rounded-xl font-outfit font-bold text-white text-xs leading-normal">
        ⚠️ "{BRAND_CONFIG.returnPolicy.text}"
      </p>
      <p>
        <strong>Our Guarantee:</strong> We do not require you to pack, print labels, or pay expensive cross-border shipping to return items. That represents unnecessary friction!
      </p>
      <p>
        Instead, if your item arrives damaged, non-functioning, or you receive the incorrect specification/color, simply email us within 7 days of delivery at <a href={`mailto:${BRAND_CONFIG.email}`} className="font-mono text-[#FFB800] font-bold hover:underline">{BRAND_CONFIG.email}</a> with photo/video proof, and we will issue a complete refund or re-dispatch a brand new item free of charge. Keep the original product!
      </p>
    </div>
  </section>
);

const PrivacyPolicy = () => (
  <section className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4">
    <h2 className="font-outfit font-black text-xl uppercase tracking-wider text-white flex items-center gap-2">
      <FileText className="w-6 h-6" />
      Privacy & Data Protection Policy
    </h2>
    <div className="text-white/60 text-sm leading-relaxed space-y-3">
      <p>
        At <strong>FlashGrab</strong>, your privacy and transaction protection represent our ultimate values. We operate a highly encrypted, headless browser structure that ensures complete end-to-end data security.
      </p>
      <p>
        <strong>Information we collect:</strong> To complete transactions and sync shipping tracking logistics, we record your name, delivery address, phone number, and email. Visitor IP details are processed exclusively on page load to detect your country and supply correct converted regional exchange rates.
      </p>
      <p>
        <strong>Transaction Security:</strong> Payment transactions are handled directly through industry-leader <strong>Razorpay</strong>. Credit card particulars, UPI credentials, and PINs are processed via 256-bit secure gateway tunnels and are never visible or stored on our servers.
      </p>
    </div>
  </section>
);

export const Policies = () => {
  const location = useLocation();
  const policyType = getPolicyType(location.pathname);

  // Dynamic page title
  const titles = {
    shipping: 'Shipping Policy',
    return: 'Return & Refund Policy',
    privacy: 'Privacy Policy',
    all: 'Store Policies & Trust'
  };

  return (
    <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Title */}
      <div className="text-center mb-6">
        <span className="text-[#FF4500] text-xs font-outfit font-bold uppercase tracking-widest bg-[#FF4500]/10 px-3 py-1 rounded border border-[#FF4500]/25">
          Legal Frameworks
        </span>
        <h1 className="font-outfit font-black text-4xl sm:text-5xl uppercase tracking-tighter text-white mt-4">
          {titles[policyType]}
        </h1>
        <p className="text-white/50 text-xs sm:text-sm max-w-md mx-auto leading-relaxed mt-2.5">
          Read details about our shipping mechanisms, damage return guarantees, and visitor data privacy shields.
        </p>
      </div>

      {/* Render the appropriate policy sections */}
      {(policyType === 'shipping' || policyType === 'all') && <ShippingPolicy />}
      {(policyType === 'return' || policyType === 'all') && <ReturnPolicy />}
      {(policyType === 'privacy' || policyType === 'all') && <PrivacyPolicy />}

      {/* Back button */}
      <div className="flex justify-center pt-4">
        <Link to="/" className="inline-flex items-center gap-2 btn-flash text-xs font-bold px-6 py-3.5">
          <ArrowLeft className="w-4 h-4" />
          Go Back to Storefront
        </Link>
      </div>

    </div>
  );
};
