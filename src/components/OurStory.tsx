import React from 'react';
import { motion } from 'motion/react';
import { Bloom, SkyHeading, SkyOrnament } from './SkyDecor';
import { Photo } from './Photo';
import { STORY_PHOTOS } from '../content';
import { useLang } from '../i18n';

export const OurStory: React.FC = () => {
  const { t } = useLang();

  return (
    <section
      id="story"
      aria-label={t.ourStory}
      className="w-full py-24 md:py-32 relative overflow-hidden bg-ivory"
      style={{ backgroundImage: "url('/palette/hero-clouds.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <Bloom variant={1} className="w-24 md:w-36 -top-6 -left-8 md:left-6" />
      <Bloom variant={2} className="w-20 md:w-32 bottom-10 -right-8 md:right-6" delay={0.3} />

      <div className="container px-4 md:px-6 mx-auto relative z-10 max-w-5xl">
        <motion.div
          className="flex flex-col items-center text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SkyHeading className="text-6xl md:text-8xl">{t.ourStory}</SkyHeading>
          <SkyOrnament className="mt-3" />
        </motion.div>

        <div className="flex flex-col md:flex-row items-center md:items-end justify-center gap-10 md:gap-8">
          {STORY_PHOTOS.map((src, i) => (
            <motion.div
              key={src}
              className={`relative w-60 sm:w-64 md:w-1/3 max-w-xs aspect-[4/5] rounded-t-full p-2 bg-ivory/80 border border-gold/60 shadow-[0_25px_50px_-20px_rgba(90,102,86,0.5)] ${i === 1 ? 'md:mb-12' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.15 }}
            >
              <div className="absolute inset-[5px] rounded-t-full border border-gold/30 pointer-events-none z-10" />
              <Photo src={src} alt={`${t.ourStory} ${i + 1}`} className="w-full h-full object-cover rounded-t-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
