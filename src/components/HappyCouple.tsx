import React from 'react';
import { motion } from 'motion/react';
import { Bloom, SkyHeading, SkyOrnament } from './SkyDecor';
import { PARENTS, type Bi } from '../content';
import { useLang } from '../i18n';

type Family = { father: Bi; mother: Bi; surname: Bi };

/** "Mr. Sunil & Mrs. Kamala Kuruppuarachchi" (or "Mr. & Mrs. Kuruppuarachchi" until first names are in) */
const ParentsLine: React.FC<{ family: Family; relation: string }> = ({ family, relation }) => {
  const { lang, pick } = useLang();
  const father = pick(family.father).trim();
  const mother = pick(family.mother).trim();
  const surname = pick(family.surname);
  if (lang === 'si') {
    const names = father || mother ? `${surname} ${father} මහතා සහ ${mother} මහත්මියගේ` : `${surname} මහතා සහ මහත්මියගේ`;
    return (
      <>
        {names}
        <br />
        {relation}
      </>
    );
  }
  const names = father || mother ? `Mr. ${father} & Mrs. ${mother} ${surname}` : `Mr. & Mrs. ${surname}`;
  return (
    <>
      {relation}
      <br />
      <span className="not-italic font-medium">{names}</span>
    </>
  );
};

const Person: React.FC<{ name: string; role: string; parents: React.ReactNode }> = ({ name, role, parents }) => (
  <div className="flex-1 min-w-0 w-full text-center">
    <h3 className="font-serif text-ink text-3xl sm:text-4xl md:text-5xl tracking-[0.12em] sm:tracking-[0.15em] uppercase break-words">{name}</h3>
    <SkyOrnament label={role} className="my-4 [&>div]:w-8 sm:[&>div]:w-16 md:[&>div]:w-24" />
    <p className="font-serif text-ink text-sm sm:text-base md:text-lg leading-relaxed italic px-2 sm:px-0">{parents}</p>
  </div>
);

const cardClass =
  'w-full glass-sky rounded-[32px] px-5 pt-10 pb-9 sm:p-10 flex flex-col items-center gap-10 sm:gap-10';

export const HappyCouple: React.FC = () => {
  const { t, lang } = useLang();
  return (
    <section
      aria-label="The happy couple"
      className="w-full pt-14 pb-20 md:py-32 relative overflow-hidden flex items-center justify-center md:min-h-[100dvh] bg-beige"
      style={{
        backgroundImage: `url('/palette/chiffon-frame.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-ivory/25" />
      <Bloom variant={2} className="w-28 md:w-40 -top-4 -right-6 md:right-10 opacity-90" />
      <Bloom variant={1} className="w-24 md:w-36 bottom-6 -left-6 md:left-8" delay={0.3} />

      <div className="container px-4 md:px-8 mx-auto relative z-10 flex flex-col items-center max-w-4xl">
        <motion.div
          className="text-center mb-10 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <SkyHeading className="text-6xl md:text-8xl">
            {lang === 'si' ? t.happyCouple.join(' ') : <>{t.happyCouple[0]}<br />{t.happyCouple[1]}</>}
          </SkyHeading>
          <p className="mt-3 md:mt-5 font-serif italic text-ink text-lg md:text-2xl leading-snug">
            {t.coupleTagline[0]}<br />{t.coupleTagline[1]}
          </p>
          <SkyOrnament className="mt-4 md:mt-6" />
        </motion.div>

        <motion.div
          className={`${cardClass} mb-10 sm:mb-14`}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Person
            name={t.groomName}
            role={t.theGroom}
            parents={<ParentsLine family={PARENTS.groom} relation={t.sonOf} />}
          />
        </motion.div>

        <motion.div
          className={cardClass}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <Person
            name={t.brideName}
            role={t.theBride}
            parents={<ParentsLine family={PARENTS.bride} relation={t.daughterOf} />}
          />
        </motion.div>
      </div>
    </section>
  );
};
