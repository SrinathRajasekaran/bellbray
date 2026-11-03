import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'full' | 'icon' | 'badge';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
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
          src="/brand/bellbray-icon.jpg"
          alt="BELLBRAY"
          className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
        />
      </Link>
    );
  }

  // Exact authentic Bellbray Asset Care Management Logo uploaded by user
  const heightClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
  };

  return (
    <Link to="/" className={`inline-flex items-center group ${className}`} aria-label="BELLBRAY Asset Care Management">
      <img
        src="/brand/bellbray-logo.jpg"
        alt="BELLBRAY Asset Care Management"
        className={`${heightClasses[size]} w-auto object-contain transition-transform group-hover:scale-[1.02]`}
      />
    </Link>
  );
};
