import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Truck, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/social';

export const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderDetails = location.state;

  // Protect route if someone visits directly without checkout state
  useEffect(() => {
    if (!orderDetails) {
      navigate('/');
    }
  }, [orderDetails, navigate]);

  if (!orderDetails) return null;

  // Generate random order tracking number
  const orderNo = 'FG-' + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="py-24 max-w-3xl mx-auto px-4 text-center min-h-[85vh]">
      
      {/* 1. Large Glowing Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="relative p-5 bg-green-500/10 rounded-full border border-green-500/35 text-green-400 glow-orange animate-pulse">
          <CheckCircle2 className="w-16 h-16" />
        </div>
      </div>

      <span className="text-[#FF4500] text-xs font-outfit font-bold uppercase tracking-widest bg-[#FF4500]/10 px-3 py-1 rounded border border-[#FF4500]/25">
        Grab Captured Successfully
      </span>
      
      <h1 className="font-outfit font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white mt-4 mb-2">
        Thank You For Your Order!
      </h1>
      
      <p className="text-white/50 text-sm max-w-md mx-auto">
        Your dynamic flash order was successfully synchronized with our global suppliers. A tracking receipt has been dispatched.
      </p>

      {/* 2. Order Specs Cards */}
      <div className="mt-10 p-6 rounded-2xl glass-card border border-white/5 text-left space-y-5">
        
        {/* Receipt Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-3">
          <div>
            <span className="text-[10px] uppercase font-outfit font-black tracking-wider text-white/40 block">Order Reference ID</span>
            <span className="font-mono font-black text-sm text-[#FFB800]">{orderNo}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-outfit font-black tracking-wider text-white/40 block">Total Charged</span>
            <span className="font-outfit font-black text-base text-gradient-primary">{orderDetails.subtotal}</span>
          </div>
        </div>

        {/* Details list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Customer info */}
          <div className="space-y-3 p-4 bg-[#111115] border border-white/5 rounded-xl">
            <h4 className="font-outfit font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
              <Mail className="w-3.5 h-3.5 text-primary" />
              Contact Details
            </h4>
            <p className="text-white/60"><span className="font-bold text-white/80">Recipient:</span> {orderDetails.customerName}</p>
            <p className="text-white/60 truncate"><span className="font-bold text-white/80">Receipt Sent:</span> {orderDetails.email}</p>
          </div>

          {/* Shipping Info */}
          <div className="space-y-3 p-4 bg-[#111115] border border-white/5 rounded-xl">
            <h4 className="font-outfit font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
              <MapPin className="w-3.5 h-3.5 text-[#FFB800]" />
              Fulfillment Destination
            </h4>
            <p className="text-white/60 leading-normal line-clamp-2">
              <span className="font-bold text-white/80">Address:</span> {orderDetails.address}
            </p>
          </div>
        </div>

        {/* Transit Policy and Delivery Times */}
        <div className="p-4 bg-green-500/10 border border-green-500/25 rounded-xl space-y-2 text-xs text-green-400">
          <p className="flex items-center gap-1.5 font-outfit font-black uppercase text-[10px] tracking-wider">
            <Truck className="w-4 h-4 animate-bounce" />
            Fulfillment status: Syncing with CJ Dropshipping Shenzhen Hub
          </p>
          <p className="text-white/50 text-[11px] leading-normal">
            Your item is being packaged. Expected tracking dispatch is 24 hours. Estimated delivery: <span className="text-white font-bold">10–15 business days</span>.
          </p>
        </div>

        {/* Returns policy warning exactly as required */}
        <div className="p-4 bg-[#0C0C0C] border border-white/5 rounded-xl space-y-1.5 text-xs text-white/40">
          <p className="flex items-center gap-1.5 font-outfit font-bold text-white/70">
            <ShieldCheck className="w-4 h-4 text-primary" />
            FlashGrab Shield Guarantee Policy
          </p>
          <p className="text-[11px] leading-relaxed">
            {BRAND_CONFIG.returnPolicy.text}
          </p>
        </div>

      </div>

      {/* Button CTAs */}
      <div className="mt-8 flex justify-center gap-4">
        <Link to="/" className="btn-flash text-xs px-6 py-3.5">
          Continue Grabbing Deals ⚡
        </Link>
      </div>

    </div>
  );
};
