import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Bloom, SkyHeading, SkyOrnament } from './SkyDecor';
import { Photo } from './Photo';
import { GALLERY } from '../content';
import { useLang } from '../i18n';

// A gentle rhythm of tall and square tiles in the masonry columns
const shape = (i: number) => (['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-square'][i % 6]);

export const PhotoGallery: React.FC = () => {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => setOpen((o) => (o === null ? o : (o + dir + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go]);

  return (
    <section
      id="gallery"
      aria-label={t.gallery}
      className="w-full py-24 md:py-32 relative overflow-hidden bg-beige"
      style={{ backgroundImage: "url('/palette/chiffon-frame.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-ivory/55" />
      <Bloom variant={2} spin className="w-28 md:w-40 -top-8 -right-8 opacity-90" />
      <Bloom variant={1} spin className="w-24 md:w-36 -bottom-6 -left-8 opacity-90" delay={0.3} />

      <div className="container px-4 md:px-6 mx-auto relative z-10 max-w-5xl">
        <motion.div
          className="flex flex-col items-center text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SkyHeading className="text-6xl md:text-8xl">{t.gallery}</SkyHeading>
          <SkyOrnament label={t.galleryLabel} className="mt-3" />
        </motion.div>

        <div className="columns-2 md:columns-3 gap-3 sm:gap-5">
          {GALLERY.map((src, i) => (
            <motion.button
              key={src}
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative block w-full mb-3 sm:mb-5 break-inside-avoid overflow-hidden rounded-2xl ${i === 0 ? 'rounded-t-full' : ''} p-1.5 bg-ivory/80 border border-gold/50 shadow-[0_18px_40px_-18px_rgba(90,102,86,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
              aria-label={`${t.gallery} ${i + 1}`}
            >
              <div className={`relative overflow-hidden rounded-xl ${i === 0 ? 'rounded-t-full' : ''} ${shape(i)}`}>
                <Photo src={src} alt={`${t.gallery} ${i + 1}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery}
          >
            <motion.div
              key={open}
              className="relative max-w-3xl w-full max-h-[85vh] flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Photo
                src={GALLERY[open]}
                alt={`${t.gallery} ${open + 1}`}
                loading="eager"
                className="max-h-[85vh] w-auto max-w-full min-w-[60vw] sm:min-w-0 sm:min-h-[50vh] rounded-xl border-2 border-gold/70 object-contain bg-ink"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label={t.close}
              className="absolute top-4 left-4 w-11 h-11 rounded-full bg-ivory/15 border border-gold/60 text-ivory flex items-center justify-center hover:bg-ivory/25"
            >
              <X className="w-5 h-5" />
            </button>
            {GALLERY.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); go(-1); }}
                  aria-label={t.previous}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ivory/15 border border-gold/60 text-ivory flex items-center justify-center hover:bg-ivory/25"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); go(1); }}
                  aria-label={t.next}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ivory/15 border border-gold/60 text-ivory flex items-center justify-center hover:bg-ivory/25"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
            <p className="absolute bottom-5 inset-x-0 text-center text-ivory/80 text-xs tracking-[0.3em]">
              {open + 1} / {GALLERY.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
