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
          className="h-7 sm:h-8 w-auto object-contain transition-transform group-hover:scale-105"
        />
      </Link>
    );
  }

  // Refined proportions: sleek, balanced, not overly big on desktop or mobile
  const heightClasses = {
    sm: 'h-5 sm:h-6',
    md: 'h-6 sm:h-7 md:h-7.5', // ~26px mobile, ~28px tablet, ~30px desktop: perfectly balanced with navigation items
    lg: 'h-8 sm:h-9',
    hero: 'h-10 sm:h-12',
  };

  return (
    <Link to="/" className={`inline-flex items-center group ${className}`} aria-label="BELLBRAY Asset Care Management">
      <img
        src="/brand/bellbray-logo.png"
        alt="BELLBRAY Asset Care Management"
        className={`${heightClasses[size]} w-auto object-contain transition-transform group-hover:scale-[1.01]`}
      />
    </Link>
  );
};
