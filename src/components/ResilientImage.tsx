import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B2016] via-[#1B140E] to-[#120D09] p-6 text-center text-white ${className}`}
      >
        <span className="font-display text-lg font-semibold tracking-wide text-[#D6A570]">
          {fallbackTitle ?? 'Times Network Healthverse'}
        </span>
        <span className="mt-1 text-xs text-white/70">Mapping India&apos;s Wellness Journey</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
