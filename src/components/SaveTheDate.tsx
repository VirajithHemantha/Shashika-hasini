import React from 'react';
import { motion } from 'motion/react';
import { SkyHeading, SkyOrnament } from './SkyDecor';
import { LuxeBackdrop } from './LuxeBackdrop';
import { useLang } from '../i18n';

/** Save the Date: the couple in the antique-gold oval mirror at sunset, 30 December 2026. */
export const SaveTheDate: React.FC = () => {
  const { t } = useLang();

  return (
    <section id="save-the-date" aria-label={t.saveTheDate} className="relative w-full py-20 md:py-28 overflow-hidden">
      <LuxeBackdrop drape={false} />

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SkyHeading className="text-6xl md:text-8xl">{t.saveTheDate}</SkyHeading>
          <SkyOrnament className="mt-3" label={t.saveDateLine} />
        </motion.div>

        <motion.figure
          className="relative w-[88%] max-w-md md:max-w-lg"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-3 md:-inset-4 border border-gold/70" aria-hidden="true" />
          <div className="absolute -inset-1.5 md:-inset-2 border border-gold/40" aria-hidden="true" />
          <img
            src="/photos/save-the-date-beach.jpg"
            alt={t.saveDateAlt}
            loading="lazy"
            decoding="async"
            className="relative block w-full aspect-[900/1600] object-cover shadow-[0_30px_60px_-20px_rgba(90,102,86,0.6)]"
          />
        </motion.figure>
      </div>
    </section>
  );
};
