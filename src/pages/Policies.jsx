import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Truck, ShieldCheck, FileText, ArrowLeft } from 'lucide-react';
import { BRAND_CONFIG } from '../config/social';

export const Policies = () => {
  const location = useLocation();

  // Scroll to targeted policy section if passed in path hash (e.g. /policies#shipping)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Title */}
      <div className="text-center mb-6">
        <span className="text-[#FF4500] text-xs font-outfit font-bold uppercase tracking-widest bg-[#FF4500]/10 px-3 py-1 rounded border border-[#FF4500]/25">
          Legal Frameworks
        </span>
        <h1 className="font-outfit font-black text-4xl sm:text-5xl uppercase tracking-tighter text-white mt-4">
          Store Policies & Trust
        </h1>
        <p className="text-white/50 text-xs sm:text-sm max-w-md mx-auto leading-relaxed mt-2.5">
          Read details about our shipping mechanisms, damage return guarantees, and visitor data privacy shields.
        </p>
      </div>

      {/* --- SHIPPING POLICY --- */}
      <section id="shipping" className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4 scroll-mt-24">
        <h3 className="font-outfit font-black text-xl uppercase tracking-wider text-primary flex items-center gap-2">
          <Truck className="w-6 h-6 animate-pulse" />
          Shipping Policy (Free Worldwide Delivery)
        </h3>
        <div className="text-white/60 text-sm leading-relaxed space-y-3">
          <p className="font-bold text-white">
            🚀 {BRAND_CONFIG.shippingPolicy.badge}
          </p>
          <p>
            We are proud to provide **100% Free Worldwide Shipping** on every single order placed on our store. There are absolutely no minimum purchase values or hidden shipping upcharges at checkout. 
          </p>
          <p>
            **How it works:** Shipping fees are completely built directly into the base product catalog prices. Whether you order one smart futuristic ring or an entire setup, checkout will always render: <span className="text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 text-xs">Shipping — FREE ✅</span>.
          </p>
          <p>
            **Fulfillment & Timelines:** All orders are processed, packaged, and shipped directly from our primary dropship supplier hubs in Shenzhen and Guangzhou to bypass wholesale storage markups. Estimated tracking dispatch is 24-48 hours, and global delivery takes **10–15 business days** depending on customs clearing in your country.
          </p>
        </div>
      </section>

      {/* --- RETURN POLICY --- */}
      <section id="return" className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4 scroll-mt-24">
        <h3 className="font-outfit font-black text-xl uppercase tracking-wider text-[#FFB800] flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" />
          Shield Returns Policy (No Return Shipments)
        </h3>
        <div className="text-white/60 text-sm leading-relaxed space-y-3">
          <p className="bg-[#FFB800]/10 border border-[#FFB800]/25 p-4 rounded-xl font-outfit font-bold text-white text-xs leading-normal">
            ⚠️ "{BRAND_CONFIG.returnPolicy.text}"
          </p>
          <p>
            **Our Guarantee Philosophy:** We do not require you to pack, print labels, or pay expensive cross-border shipping to return items back to Shenzhen factories. That represents unnecessary friction!
          </p>
          <p>
            Instead, if your item arrives damaged, non-functioning, or you receive the incorrect specification/color, simply shoot us an email within 7 days of delivery at <a href={`mailto:${BRAND_CONFIG.email}`} className="font-mono text-[#FFB800] font-bold hover:underline">{BRAND_CONFIG.email}</a> with photo/video proof, and we will issue a complete refund or re-dispatch a brand new item free of charge. Keep the original product!
          </p>
        </div>
      </section>

      {/* --- PRIVACY POLICY --- */}
      <section id="privacy" className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 space-y-4 scroll-mt-24">
        <h3 className="font-outfit font-black text-xl uppercase tracking-wider text-white flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Privacy & Data Protection Policy
        </h3>
        <div className="text-white/60 text-sm leading-relaxed space-y-3">
          <p>
            At **FlashGrab**, your privacy and transaction protection represent our ultimate values. We operate a highly encrypted, headless browser structure that ensures complete end-to-end data security.
          </p>
          <p>
            **Information we collect:** To complete transactions and sync shipping tracking logistics, we record your name, delivery address, phone number, and email. Visitor IP details are processed exclusively on page load to detect your country and supply correct converted regional exchange rates.
          </p>
          <p>
            **Transaction Security:** Payment transactions are handled directly through industry-leader **Razorpay**. Credit card particulars, UPI credentials, and PINs are processed via 256-bit secure gateway tunnels and are never visible or stored on our servers.
          </p>
        </div>
      </section>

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
