import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'full' | 'icon' | 'badge';
  className?: string;
  showSubtitle?: boolean;
  theme?: 'dark' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  className = '',
  showSubtitle = true,
  theme = 'dark',
}) => {
  if (variant === 'icon') {
    return (
      <Link to="/" className={`inline-flex items-center gap-2 group ${className}`} aria-label="BELLBRAY Home">
        <div className="w-10 h-10 rounded-lg overflow-hidden border border-neutral-800 bg-white p-1 flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm">
          <img
            src="/brand/bellbray-icon.jpg"
            alt="BELLBRAY Icon"
            className="w-full h-full object-contain"
          />
        </div>
      </Link>
    );
  }

  if (variant === 'badge') {
    return (
      <Link to="/" className={`inline-block group ${className}`} aria-label="BELLBRAY Home">
        <div className="bg-white px-3.5 py-1.5 rounded-md border border-neutral-300 shadow-sm transition-transform group-hover:scale-[1.02]">
          <img
            src="/brand/bellbray-logo.jpg"
            alt="BELLBRAY Asset Care Management"
            className="h-8 md:h-9 w-auto object-contain"
          />
        </div>
      </Link>
    );
  }

  // Full variant: clean high-contrast presentation designed for institutional credibility
  return (
    <Link to="/" className={`inline-flex items-center gap-3 group ${className}`} aria-label="BELLBRAY Asset Care Management">
      {/* Authentic Yellow Monogram */}
      <div className="w-11 h-11 rounded-lg overflow-hidden border border-neutral-700/80 bg-white p-1 flex-shrink-0 shadow-md group-hover:border-[#F5A623] transition-colors">
        <img
          src="/brand/bellbray-icon.jpg"
          alt="BELLBRAY"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Typography Lockup */}
      <div className="flex flex-col">
        <div className="flex items-baseline tracking-tight">
          <span className={`text-xl md:text-2xl font-black font-display tracking-wider ${theme === 'dark' ? 'text-white' : 'text-neutral-950'}`}>
            BEL
          </span>
          <span className="text-xl md:text-2xl font-black font-display text-[#F5A623] tracking-wider">
            LB
          </span>
          <span className={`text-xl md:text-2xl font-black font-display tracking-wider ${theme === 'dark' ? 'text-white' : 'text-neutral-950'}`}>
            RAY
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[9px] md:text-[10px] tracking-[0.28em] font-semibold uppercase text-neutral-400 -mt-0.5">
            Asset Care Management
          </span>
        )}
      </div>
    </Link>
  );
};
