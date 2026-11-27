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
    <circle cx="20" cy="20" r="11" stroke="#F2B544" strokeWidth="1.8" />
    <circle
      cx="20"
      cy="20"
      r="4"
      fill="#21865D"
      stroke="#FFFFFF"
      strokeWidth="1.2"
    />
    <path
      d="M20 8.5V13M20 27V31.5M8.5 20H13M27 20H31.5M11.9 11.9L15.1 15.1M24.9 24.9L28.1 28.1M28.1 11.9L24.9 15.1M15.1 24.9L11.9 28.1"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

interface CivicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const CivicImage: React.FC<CivicImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'JANSAHAYAK',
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
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
