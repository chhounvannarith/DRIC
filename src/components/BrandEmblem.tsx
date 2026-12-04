import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

export const BrandEmblem: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mskShieldGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#03409B" />
        <stop offset="55%" stopColor="#123C83" />
        <stop offset="100%" stopColor="#C71511" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#mskShieldGrad)" />
    <rect x="5" y="5" width="38" height="38" rx="7.5" stroke="white" strokeOpacity="0.28" strokeWidth="1" />
    {/* Architectural pediment & three civic pillars */}
    <path d="M24 10L36 17H12L24 10Z" fill="white" fillOpacity="0.95" />
    <rect x="13" y="19" width="22" height="2" rx="1" fill="white" fillOpacity="0.9" />
    <rect x="15" y="23" width="3.5" height="11" rx="0.75" fill="white" />
    <rect x="22.25" y="23" width="3.5" height="11" rx="0.75" fill="white" />
    <rect x="29.5" y="23" width="3.5" height="11" rx="0.75" fill="white" />
    <rect x="12" y="35.5" width="24" height="2.5" rx="1" fill="#FDE68A" />
  </svg>
);

interface InstitutionalImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const InstitutionalImage: React.FC<InstitutionalImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#03409B]/10 via-[#123C83]/10 to-[#C71511]/10 border border-[#E5EAF3] text-[#263449] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-lg bg-[#03409B]/10 text-[#03409B] flex items-center justify-center mb-2">
          <Building2 className="w-5 h-5" />
        </div>
        {fallbackTitle && (
          <p className="text-xs font-medium text-[#263449]/80 max-w-[220px] line-clamp-2">
            {fallbackTitle}
          </p>
        )}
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
      loading="lazy"
    />
  );
};
