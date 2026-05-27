import React from 'react';
import logoPng from '../assets/logo.png';

export const Logo = ({ className = "h-10", showTagline = false }) => {
  return (
    <div className={`flex flex-col select-none cursor-pointer group`}>
      <img
        src={logoPng}
        alt="FlashGrab"
        className={`${className} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]`}
        draggable={false}
      />

      {/* Spaced Brand Tagline: GRAB • THE • MOVEMENT */}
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
