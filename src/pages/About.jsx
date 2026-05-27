import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Target, Rocket } from 'lucide-react';

export const About = () => {
  return (
    <div className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Title Header */}
      <div className="text-center">
        <span className="text-[#8B5CF6] text-xs font-outfit font-bold uppercase tracking-widest bg-[#8B5CF6]/10 px-3 py-1 rounded border border-[#8B5CF6]/25">
          Who We Are
        </span>
        <h1 className="font-outfit font-black text-4xl sm:text-6xl uppercase tracking-tighter text-gradient-primary mt-4">
          Grab The Movement
        </h1>
        <p className="text-white/50 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mt-2.5">
          FlashGrab is a highly innovative, direct-to-consumer e-commerce brand designed to supply trending lifestyle products globally with extreme speed and zero friction.
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {/* Core Value 1 */}
        <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3.5">
          <div className="p-3 bg-primary/10 text-primary border border-primary/20 rounded-full inline-block">
            <Rocket className="w-6 h-6 animate-pulse" />
          </div>
          <h3 className="font-outfit font-black text-lg text-white uppercase tracking-wider">
            Lightning Speed Drops
          </h3>
          <p className="text-white/50 text-xs leading-relaxed">
            We partner with premier Chinese hubs in Shenzhen and Guangzhou to instantly list viral commodities and ship them straight to your door.
          </p>
        </div>

        {/* Core Value 2 */}
        <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3.5">
          <div className="p-3 bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20 rounded-full inline-block">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-outfit font-black text-lg text-white uppercase tracking-wider">
            Curated High Quality
          </h3>
          <p className="text-white/50 text-xs leading-relaxed">
            Every product goes through high-fidelity quality assurance before syncing. We only list items that deliver high visual and utility values.
          </p>
        </div>

        {/* Core Value 3 */}
        <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3.5">
          <div className="p-3 bg-primary/10 text-primary border border-primary/20 rounded-full inline-block">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-outfit font-black text-lg text-white uppercase tracking-wider">
            Zero Hidden Fees
          </h3>
          <p className="text-white/50 text-xs leading-relaxed">
            Our prices are completely transparent. Global shipping is entirely free, and checkout features zero hidden fees or surprise taxes.
          </p>
        </div>
      </div>

      {/* Brand story panel */}
      <div className="p-8 rounded-2xl bg-[#111115]/30 border border-white/5 space-y-4">
        <h2 className="font-outfit font-black text-2xl uppercase tracking-tighter text-white">
          Our Brand Mission
        </h2>
        <p className="text-white/60 text-sm leading-relaxed">
          At FlashGrab, we believe direct access to manufacturing represents the future of global logistics. By integrating our platform with advanced dropship suppliers like CJ Dropshipping and Zendrop, we bypass warehousing markups and ship high-end tech, accessories, and home items at wholesale pricing.
        </p>
        <p className="text-white/60 text-sm leading-relaxed">
          Join the movement today and experience direct, secure, and lightning-fast commerce.
        </p>
        <div className="pt-2">
          <Link to="/" className="btn-flash text-xs px-6 py-3.5 inline-block font-bold">
            Explore Deals Now ⚡
          </Link>
        </div>
      </div>

    </div>
  );
};
