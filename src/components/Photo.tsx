import React, { useState } from 'react';

/**
 * Image that falls back to a soft "S & H" monogram tile while the couple's
 * photo has not been added yet (or fails to load).
 */
export const Photo: React.FC<{
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
}> = ({ src, alt, className = '', loading = 'lazy', onLoad }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-beige via-ivory to-beige ${className}`}
      >
        <span className="font-names text-gold text-4xl sm:text-5xl leading-none">S &amp; H</span>
        <span className="mt-2 w-10 h-px bg-gold/70" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      onLoad={onLoad}
      className={className}
    />
  );
};
