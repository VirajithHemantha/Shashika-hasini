import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SkyOrnament } from './SkyDecor';
import { useLang } from '../i18n';
import { LuxeBackdrop } from './LuxeBackdrop';

/**
 * Main cover: the couple inside the antique-gold engagement ring, set on
 * ivory marble with flowing sage velvet and geometric gold detail (no florals),
 * beside the gold arch with the names and date.
 */
const ArchFrame: React.FC = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <motion.path
      d="M2,99 L2,30 A48,29 0 0 1 98,30 L98,99 Z"
      fill="none"
      stroke="#C5A46D"
      strokeWidth="1.2"
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2.6, delay: 0.4, ease: 'easeInOut' }}
    />
    <motion.path
      d="M4.5,97 L4.5,31 A45.5,27 0 0 1 95.5,31 L95.5,97 Z"
      fill="none"
      stroke="#C5A46D"
      strokeOpacity="0.7"
      strokeWidth="0.8"
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.6, delay: 0.9, ease: 'easeInOut' }}
    />
  </svg>
);

const Sparkles: React.FC = () => {
  const dots = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: 15 + Math.random() * 70,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 4,
        duration: Math.random() * 2 + 2.5,
      })),
    []
  );
  return (
    <div className="absolute inset-0 pointer-events-none z-[5]" aria-hidden="true">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full bg-ivory shadow-[0_0_10px_3px_rgba(245,240,229,0.9)]"
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

export const HeroContent: React.FC = () => {
  const { t } = useLang();
  const searchParams = new URLSearchParams(window.location.search);
  const prefix = searchParams.get('prefix');
  const name = searchParams.get('name');

  const getDisplayName = (p: string, n: string) => {
    const trimmedName = n.trim();
    if (!trimmedName) return '';
    switch (p) {
      case 'Mr.': return `Mr. ${trimmedName}`;
      case 'Mrs.': return `Mrs. ${trimmedName}`;
      case 'Miss': return `Miss ${trimmedName}`;
      case 'Mr. & Mrs.': return `Mr. & Mrs. ${trimmedName}`;
      case 'Family': return `${trimmedName} and Family`;
      case 'Dear': return trimmedName;
      default: return p ? `${p} ${trimmedName}` : trimmedName;
    }
  };

  let guestNameString = '';
  const pathname = window.location.pathname.slice(1);
  if (pathname && pathname !== 'admin') {
    guestNameString = getDisplayName(prefix || '', decodeURIComponent(pathname));
  } else if (prefix || name) {
    guestNameString = getDisplayName(prefix || '', name || '');
  }

  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center bg-ivory"
    >
      {/* Marble, sage velvet and geometric gold */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
      >
        <LuxeBackdrop />
      </motion.div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,229,0.7)_0%,rgba(245,240,229,0.2)_50%,transparent_80%)]" />

      <Sparkles />

      {/* Content */}
      <motion.div
        className="relative z-30 w-full flex flex-col items-center px-4 pt-16 pb-24 sm:pt-20 md:pt-24 md:pb-28"
      >
        {guestNameString && (
          <motion.div
            className="relative z-30 flex flex-col items-center mb-6 glass-sky px-7 py-3 rounded-2xl text-center"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-sans text-ink">{t.cordiallyInvite}</p>
            <p className="font-serif text-xl sm:text-3xl text-ink">{guestNameString}</p>
          </motion.div>
        )}

        <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
        {/* Cover photograph: couple inside the gold ring */}
        <motion.figure
          className="relative w-[82%] max-w-[19rem] sm:max-w-sm lg:max-w-md shrink-0"
          initial={{ opacity: 0, y: 30, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-3 sm:-inset-4 border border-gold/70" aria-hidden="true" />
          <div className="absolute -inset-1.5 sm:-inset-2 border border-gold/40" aria-hidden="true" />
          <img
            src="/photos/cover-ring.jpg"
            alt={t.coverAlt}
            fetchPriority="high"
            decoding="async"
            className="relative block w-full aspect-[1086/1448] object-cover shadow-[0_30px_60px_-20px_rgba(90,102,86,0.6)]"
          />
        </motion.figure>

        <div className="relative w-[92%] max-w-[21rem] sm:max-w-md md:max-w-lg px-4 sm:px-10 pt-20 sm:pt-24 pb-10 text-center">
          {/* Soft rotating halo of light behind the arch */}
          <div
            className="absolute -inset-16 sm:-inset-24 -z-10 rounded-full opacity-70 blur-2xl animate-slow-spin pointer-events-none"
            style={{ background: 'conic-gradient(from 0deg, rgba(135,150,129,0.0), rgba(135,150,129,0.55), rgba(245,240,229,0.0), rgba(197,164,109,0.35), rgba(135,150,129,0.0), rgba(135,150,129,0.5), rgba(135,150,129,0.0))' }}
            aria-hidden="true"
          />
          {/* Frosted glass arch body */}
          <motion.div
            className="absolute inset-0 bg-ivory/45 backdrop-blur-md shadow-[0_30px_70px_-20px_rgba(90,102,86,0.45)]"
            style={{ borderRadius: '50% 50% 0 0 / 29% 29% 0 0' }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }}
            aria-hidden="true"
          />
          <ArchFrame />

          {/* Gold diamond at the arch apex */}
          <motion.span
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-gold shadow-[0_0_12px_rgba(197,164,109,0.7)] pointer-events-none"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            aria-hidden="true"
          />

          <div className="relative">
            <motion.p
              className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-sans text-ink font-medium"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
            >
              {t.heroInvite}
            </motion.p>
            <motion.p
              className="mt-1 font-serif italic text-ink text-sm sm:text-base"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.6 }}
            >
              {t.heroOccasion}
            </motion.p>

            <div className="my-3 sm:my-5 flex flex-col items-center">
              <motion.h1
                className="font-names text-sky-shimmer text-[3.6rem] sm:text-7xl md:text-8xl leading-[1.15]"
                initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.6, delay: 1.8, ease: 'easeOut' }}
              >
                Shashika
              </motion.h1>
              <motion.span
                className="font-names text-4xl sm:text-5xl text-gold leading-none -my-2 drop-shadow-[0_2px_6px_rgba(197,164,109,0.5)]"
                initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 2.4, type: 'spring', bounce: 0.4 }}
              >
                &amp;
              </motion.span>
              <motion.h1
                className="font-names text-sky-shimmer text-[3.6rem] sm:text-7xl md:text-8xl leading-[1.15]"
                initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.6, delay: 2.1, ease: 'easeOut' }}
              >
                Hasini
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2.8 }}
            >
              <SkyOrnament />
              <div className="mt-4 flex items-center justify-center gap-3 sm:gap-5 font-serif text-ink">
                <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase border-y border-gold/50 py-1.5 w-20 sm:w-24">{t.weekday}</span>
                <span className="flex flex-col items-center leading-none">
                  <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-ink">{t.month}</span>
                  <span className="text-4xl sm:text-5xl my-0.5">30</span>
                  <span className="text-[9px] sm:text-[10px] tracking-[0.3em] text-ink">2026</span>
                </span>
                <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase border-y border-gold/50 py-1.5 w-20 sm:w-24">{t.startTime}</span>
              </div>
              <p className="mt-5 text-[10px] sm:text-xs tracking-[0.3em] uppercase text-ink leading-relaxed">
                {t.venue}<br />{t.venueShort}
              </p>
            </motion.div>
          </div>
        </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-4 inset-x-0 z-30 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
      >
        <div className="flex flex-col items-center animate-bounce text-ink bg-ivory/60 backdrop-blur-sm rounded-full px-4 py-1.5">
          <p className="text-[10px] font-sans tracking-[0.25em] uppercase">{t.scroll}</p>
          <ChevronDown className="h-4 w-4" />
        </div>
      </motion.div>
    </section>
  );
};
