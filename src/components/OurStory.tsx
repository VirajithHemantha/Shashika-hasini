import React from 'react';
import { motion } from 'motion/react';
import { SkyHeading, SkyOrnament } from './SkyDecor';
import { LuxeBackdrop } from './LuxeBackdrop';
import { useLang } from '../i18n';

/** One photograph in a gold arch with heading and a short line, image left or right. */
const PhotoFeature: React.FC<{
  id: string;
  title: string;
  line: string;
  src: string;
  alt: string;
  reverse?: boolean;
  objectPosition?: string;
  velvet?: boolean;
}> = ({ id, title, line, src, alt, reverse = false, objectPosition = 'center', velvet = false }) => (
  <section id={id} aria-label={title} className={`relative w-full pt-16 md:pt-28 overflow-hidden ${velvet ? 'pb-40 md:pb-48' : 'pb-16 md:pb-28'}`}>
    <LuxeBackdrop drape={velvet} />

    <div
      className={`relative z-10 container mx-auto px-4 md:px-6 max-w-5xl flex flex-col items-center gap-12 md:gap-20 ${
        reverse ? 'md:flex-row-reverse' : 'md:flex-row'
      }`}
    >
      <motion.div
        className="relative w-64 sm:w-72 md:w-80 shrink-0 aspect-[4/5] rounded-t-full p-2 bg-ivory/80 border border-gold/70 shadow-[0_25px_50px_-20px_rgba(90,102,86,0.55)]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-[5px] rounded-t-full border border-gold/40 pointer-events-none z-10" />
        <span
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-gold shadow-[0_0_10px_rgba(197,164,109,0.7)] z-20"
          aria-hidden="true"
        />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover rounded-t-full"
          style={{ objectPosition }}
        />
      </motion.div>

      <motion.div
        className="text-center md:text-left flex flex-col items-center md:items-start"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15 }}
      >
        <SkyHeading className="text-6xl md:text-8xl">{title}</SkyHeading>
        <SkyOrnament className="mt-2" />
        <p className="mt-5 font-serif italic text-ink text-lg md:text-2xl max-w-sm">{line}</p>
      </motion.div>
    </div>
  </section>
);

/** "The Promise" (the ring photograph) followed by "Our Story" (the two of them together). */
export const OurStory: React.FC = () => {
  const { t } = useLang();
  return (
    <>
      <PhotoFeature
        id="promise"
        title={t.thePromise}
        line={t.promiseLine}
        src="/photos/the-promise.jpg"
        alt={t.promiseAlt}
        objectPosition="40% 50%"
      />
      <PhotoFeature
        id="story"
        title={t.ourStory}
        line={t.storyLine}
        src="/photos/our-story.jpg"
        alt={t.storyAlt}
        objectPosition="60% 40%"
        reverse
        velvet
      />
    </>
  );
};
