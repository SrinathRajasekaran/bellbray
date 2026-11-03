import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'full' | 'icon';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
}) => {
  if (variant === 'icon') {
    return (
      <Link to="/" className={`inline-flex items-center group ${className}`} aria-label="BELLBRAY Home">
        <img
          src="/brand/bellbray-icon.png"
          alt="BELLBRAY"
          className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105"
        />
      </Link>
    );
  }

  // Tightly-cropped transparent logo with proportional responsive sizing
  const heightClasses = {
    sm: 'h-7 sm:h-8',
    md: 'h-8 sm:h-10 md:h-11',
    lg: 'h-11 sm:h-13 md:h-14',
    hero: 'h-14 sm:h-16 md:h-20',
  };

  return (
    <Link to="/" className={`inline-flex items-center group ${className}`} aria-label="BELLBRAY Asset Care Management">
      <img
        src="/brand/bellbray-logo.png"
        alt="BELLBRAY Asset Care Management"
        className={`${heightClasses[size]} w-auto max-w-[210px] sm:max-w-[280px] md:max-w-none object-contain transition-transform group-hover:scale-[1.01]`}
      />
    </Link>
  );
};
