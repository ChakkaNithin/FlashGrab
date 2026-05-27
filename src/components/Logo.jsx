import React from 'react';

export const Logo = ({ className = "h-10", showText = true }) => {
  return (
    <div className={`flex items-center gap-2 select-none cursor-pointer ${className}`}>
      {/* Dynamic Lightning Bolt Shopping Bag SVG Icon */}
      <svg
        viewBox="0 0 100 100"
        className="h-full aspect-square filter drop-shadow-[0_0_8px_rgba(255,69,0,0.5)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF4500" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Shopping Bag Outer Path */}
        <path
          d="M30 40 L20 85 C20 88, 22 90, 25 90 H75 C78 90, 80 88, 80 85 L70 40 Z"
          stroke="url(#logo-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(12, 12, 12, 0.6)"
        />
        
        {/* Bag Handle */}
        <path
          d="M38 40 C38 25, 62 25, 62 40"
          stroke="url(#logo-grad)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* High-Energy Glowing Lightning Bolt Inside */}
        <path
          d="M52 48 L38 66 H48 L44 82 L62 60 H52 L58 48 Z"
          fill="url(#logo-grad)"
          filter="url(#glow)"
        />
      </svg>
      
      {showText && (
        <span className="font-outfit font-black text-2xl tracking-tighter uppercase text-white flex items-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Flash
          </span>
          <span className="text-white hover:text-secondary transition-colors duration-300">
            Grab
          </span>
        </span>
      )}
    </div>
  );
};
