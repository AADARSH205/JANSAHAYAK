import React, { useState } from 'react';
import { Landmark } from 'lucide-react';

export const BrandEmblem: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#173B35" />
    {/* Minimalist open-arch shelter & guiding beacon */}
    <path
      d="M11 27V18.5C11 13.8056 14.8056 10 19.5 10H20.5C25.1944 10 29 13.8056 29 18.5V27"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M16 27V21C16 18.7909 17.7909 17 20 17C22.2091 17 24 18.7909 24 21V27"
      stroke="#21865D"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <circle cx="20" cy="24.5" r="2.5" fill="#F2B544" />
  </svg>
);

interface CivicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const CivicImage: React.FC<CivicImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'JANSAHAYAK',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#173B35] text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-10 h-10 text-[#F2B544] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-white/90 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
