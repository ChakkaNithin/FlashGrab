import React from 'react';

export const Logo = ({ className = "h-10", showText = true, showTagline = false }) => {
  return (
    <div className={`flex flex-col select-none cursor-pointer group ${className}`}>
      <div className="flex items-center gap-2.5">
        
        {/* Main Logo Text with exact visual match: Orange-red block lettering, black outline, yellow drop shadow */}
        <span 
          className="font-outfit font-black text-2xl tracking-tighter uppercase select-none transition-transform duration-300 group-hover:scale-102"
          style={{
            color: '#FF4500', // Exact brand orange-red
            WebkitTextStroke: '1px #000000', // Bold black outline
            textShadow: '2.5px 2.5px 0px #FFB800', // Retro yellow drop-shadow offset
            letterSpacing: '-0.02em',
            lineHeight: '1'
          }}
        >
          FlashGrab
        </span>
      </div>

      {/* Spaced Brand Tagline exactly matching: GRAB • THE • MOVEMENT */}
      {showTagline && (
        <span 
          className="font-outfit font-bold tracking-[0.25em] text-[7.5px] uppercase mt-1 text-white/50 transition-colors group-hover:text-secondary"
          style={{
            fontSize: '7px',
            letterSpacing: '0.28em',
            wordSpacing: '0.1em'
          }}
        >
          GRAB <span className="text-primary font-black">•</span> THE <span className="text-secondary font-black">•</span> MOVEMENT
        </span>
      )}
    </div>
  );
};
