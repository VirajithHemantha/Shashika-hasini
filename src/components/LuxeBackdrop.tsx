import React, { useId } from 'react';

/**
 * Flower-free backdrop for the photo sections:
 *  - ivory marble with soft beige / antique-gold veining (SVG turbulence)
 *  - flowing sage velvet drapes along the bottom
 *  - thin geometric antique-gold corner brackets
 * Uses only the approved palette: #879681 · #F5F0E5 · #C5A46D · #D8D0C0.
 */
export const LuxeBackdrop: React.FC<{ drape?: boolean; corners?: boolean; className?: string }> = ({
  drape = true,
  corners = true,
  className = '',
}) => {
  const id = useId().replace(/:/g, '');
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {/* Marble */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <filter id={`marble-${id}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.004 0.011" numOctaves="4" seed="7" result="noise" />
            {/* noise → gold colour, alpha only in a narrow band of the noise = thin veins */}
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0.773
                      0 0 0 0 0.643
                      0 0 0 0 0.427
                      1 0 0 0 0"
            />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0 0 0 0 0 0 0 0.8 0 0 0 0 0 0 0 0" />
            </feComponentTransfer>
          </filter>
          <linearGradient id={`ivory-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5F0E5" />
            <stop offset="55%" stopColor="#F5F0E5" />
            <stop offset="100%" stopColor="#D8D0C0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ivory-${id})`} />
        <rect width="100%" height="100%" filter={`url(#marble-${id})`} opacity="0.3" />
      </svg>

      {/* Sage velvet drapes */}
      {drape && (
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-[18%] min-h-[110px]"
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`velvet-a-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#879681" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#879681" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id={`velvet-b-${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#879681" />
              <stop offset="30%" stopColor="#D8D0C0" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#879681" />
              <stop offset="80%" stopColor="#D8D0C0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#879681" />
            </linearGradient>
          </defs>
          <path
            d="M0,120 C180,40 320,190 520,110 C720,30 860,170 1040,90 C1110,60 1160,70 1200,80 L1200,300 L0,300 Z"
            fill={`url(#velvet-a-${id})`}
          />
          <path
            d="M0,190 C200,120 360,250 600,170 C820,100 980,230 1200,150 L1200,300 L0,300 Z"
            fill={`url(#velvet-b-${id})`}
            opacity="0.9"
          />
          <path
            d="M0,190 C200,120 360,250 600,170 C820,100 980,230 1200,150"
            fill="none"
            stroke="#C5A46D"
            strokeWidth="1.5"
            opacity="0.8"
          />
        </svg>
      )}

      {/* Geometric gold corners */}
      {corners &&
        (['top-4 left-4', 'top-4 right-4 -scale-x-100', 'bottom-4 left-4 -scale-y-100', 'bottom-4 right-4 -scale-100'] as const).map(
          (pos) => (
            <svg key={pos} className={`absolute ${pos} w-16 h-16 md:w-24 md:h-24`} viewBox="0 0 100 100" fill="none">
              <path d="M2 60 V2 H60" stroke="#C5A46D" strokeWidth="1.4" />
              <path d="M10 44 V10 H44" stroke="#C5A46D" strokeWidth="0.9" opacity="0.8" />
              <path d="M10 10 L24 24" stroke="#C5A46D" strokeWidth="0.9" opacity="0.8" />
              <rect x="20" y="20" width="8" height="8" transform="rotate(45 24 24)" fill="#C5A46D" />
            </svg>
          )
        )}
    </div>
  );
};
