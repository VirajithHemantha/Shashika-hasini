import React from 'react';
import { Heart } from 'lucide-react';
import { useLang } from '../i18n';

export const Footer: React.FC = () => {
  const { t } = useLang();
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-16 bg-ink text-ivory relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-2xl h-48 bg-gold/25 blur-[100px] rounded-full pointer-events-none" />
      <img src="/palette/flower-2.png" alt="" aria-hidden="true" className="absolute -right-10 -bottom-10 w-40 opacity-30 animate-slow-spin pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Heart className="h-7 w-7 text-gold" strokeWidth={1.2} />
              <span className="font-names text-5xl text-ivory">S &amp; H</span>
            </div>
            <p className="text-ivory/70 leading-[1.8] font-serif tracking-wide text-sm md:text-base pr-4">
              {t.footerThanks}
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-sans font-semibold text-gold uppercase tracking-[0.2em]">{t.quickLinks}</h3>
            <div className="w-8 h-[1px] bg-gold/50" />
            <ul className="space-y-4">
              {[
                ['story', t.story],
                ['gallery', t.gallery],
                ['details', t.details],
                ['rsvp', t.rsvp],
                ['wishes', t.wishes],
              ].map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => scrollToSection(id)} className="text-ivory/70 hover:text-gold transition-colors tracking-[0.1em] text-sm uppercase">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-sans font-semibold text-gold uppercase tracking-[0.2em]">{t.engagementDetails}</h3>
            <div className="w-8 h-[1px] bg-gold/50" />
            <div className="space-y-3 text-ivory/70 tracking-[0.1em] text-sm">
              <p>{t.footerDate}</p>
              <p>{t.footerVenue}</p>
              <p className="text-ivory italic mt-4 font-serif tracking-widest text-xs">#Shashika&amp;Hasini2026</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 text-center flex flex-col items-center">
          <p className="text-gold/80 text-[10px] md:text-xs tracking-[0.2em] uppercase">{t.copyright}</p>
          <p className="text-ivory/40 text-[10px] mt-4 tracking-[0.1em]">
            Want a beautiful wedding website like this? Create yours with{' '}
            <a target="_blank" rel="noreferrer" className="text-gold hover:text-ivory transition-colors underline underline-offset-2" href="https://wa.me/94707819074">
              invitemint
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
