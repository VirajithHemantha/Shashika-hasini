import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Bi } from './content';

export type Lang = 'en' | 'si';

const en = {
  // intro
  openInvitation: 'Open Invitation',
  // hero
  cordiallyInvite: 'We cordially invite',
  heroInvite: 'We invite you to celebrate',
  heroOccasion: 'our engagement',
  weekday: 'Wednesday',
  month: 'December',
  monthYear: 'December 2026',
  startTime: '09:00 AM',
  endTime: '04:00 PM',
  venue: 'Amaya Green',
  venueShort: 'Weerangula · Attanagalla',
  venueFull: 'Weerangula, Attanagalla, Gampaha District',
  scroll: 'Scroll',
  couplePhotoAlt: 'Shashika and Hasini',
  // countdown
  foreverBegins: 'Forever Begins In',
  graceFilled: 'A grace-filled occasion',
  days: 'Days',
  hours: 'Hours',
  mins: 'Mins',
  secs: 'Secs',
  // couple
  happyCouple: ['The Happy', 'Couple'],
  coupleTagline: ['What began as a moment', 'became our forever'],
  groomName: 'Shashika Amith',
  brideName: 'Hasini Saumya',
  theGroom: 'The Groom',
  theBride: 'The Bride',
  sonOf: 'Beloved son of',
  daughterOf: 'Beloved daughter of',
  // story & gallery
  ourStory: 'Our Story',
  storyLine: 'Side by side, every step of the way',
  thePromise: 'The Promise',
  promiseLine: 'One ring, one promise, forever',
  promiseAlt: 'Shashika placing the engagement ring on Hasini’s hand by the sea',
  storyAlt: 'Shashika and Hasini together',
  saveTheDate: 'Save the Date',
  saveDateLine: '30 · 12 · 2026',
  saveDateAlt: 'Save the Date, 30 December 2026: Shashika and Hasini in an antique-gold mirror at sunset',
  coverAlt: 'Shashika and Hasini inside an antique-gold engagement ring',
  gallery: 'Our Moments',
  galleryLabel: 'Captured with love',
  close: 'Close',
  previous: 'Previous photo',
  next: 'Next photo',
  // details
  theDetails: 'The Details',
  ceremony: 'Engagement Ceremony',
  engagementDay: 'Engagement Day',
  celebrationBegins: 'Celebration Begins',
  celebrationEnds: 'Celebration Ends',
  liveLocation: 'Live Location',
  // note
  heartsFull: 'Our Hearts Are Full',
  note1:
    'Our engagement day would not be complete without the people who have been part of our journey. Thank you for celebrating this beautiful beginning with us and for surrounding us with your love and blessings.',
  note2: 'We cannot wait to create memories that we’ll cherish for a lifetime.',
  withLove: 'With love always',
  // rsvp
  please: 'Please',
  kindlyRespond: 'kindly respond',
  rsvpBy: 'By December 20, 2026',
  rsvpIntro:
    "Where forever begins, and we’d love for you to be there. Please let us know if you'll be joining us on our special day.",
  call: 'Call',
  guestName: 'Guest Name',
  guestNamePh: 'Eg: Namal Perera',
  willAttend: 'Will you attend?',
  yesAttend: 'Yes, I will attend',
  noAttend: 'No, I cannot',
  guestCount: 'Number of Guests (including yourself)',
  guestOption: (n: number) => (n === 1 ? '1 Guest (Just me)' : `${n} Guests`),
  messageOptional: 'Message (Optional)',
  messagePh: 'Leave the couple a beautiful note!',
  errName: 'Please enter your name',
  errAttend: 'Please let us know if you can attend',
  errRsvp: 'Failed to submit RSVP. Please try again.',
  sending: 'Sending...',
  submitRsvp: 'Submit RSVP',
  addCalendar: 'Add to Google Calendar',
  thankYou: 'Thank you!',
  recorded: 'Your response has been lovingly recorded.',
  // wishes
  wishes: 'Wishes',
  forCouple: 'For the happy couple',
  wishesIntro: 'Leave a blessing, a memory or a few kind words for Shashika & Hasini as they begin their forever.',
  yourName: 'Your name',
  writeWish: 'Write your wish...',
  errWish: 'Please add your name and a wish',
  errWishSend: 'Could not send your wish. Please try again.',
  wishSent: 'Wish sent with love',
  sendWish: 'Send Wish',
  firstWish: 'Be the first to leave a wish',
  showFewer: 'Show fewer',
  viewAll: (n: number) => `View all ${n} wishes`,
  dateLocale: 'en-GB',
  // footer
  footerThanks:
    'Thank you for visiting our engagement website and being part of our love story. The honor of your presence would mean the world to us.',
  quickLinks: 'Quick Links',
  details: 'Details',
  story: 'Story',
  rsvp: 'RSVP',
  engagementDetails: 'Engagement Details',
  footerDate: 'Wednesday, 30th December 2026 · 9:00 AM – 4:00 PM',
  footerVenue: 'Amaya Green, Weerangula, Attanagalla',
  copyright: "© 2026 Shashika & Hasini's Engagement",
};

export type Dict = typeof en;

const si: Dict = {
  openInvitation: 'ආරාධනය විවෘත කරන්න',
  cordiallyInvite: 'සාදරයෙන් ආරාධනා කරමු',
  heroInvite: 'අප සමඟ සතුට බෙදා ගැනීමට',
  heroOccasion: 'අපගේ විවාහ ගිවිස ගැනීමේ උත්සවයට',
  weekday: 'බදාදා',
  month: 'දෙසැම්බර්',
  monthYear: '2026 දෙසැම්බර්',
  startTime: 'පෙ.ව. 9.00',
  endTime: 'ප.ව. 4.00',
  venue: 'අමායා ග්‍රීන්',
  venueShort: 'වීරන්ගුල · අත්තනගල්ල',
  venueFull: 'වීරන්ගුල, අත්තනගල්ල, ගම්පහ දිස්ත්‍රික්කය',
  scroll: 'පහළට',
  couplePhotoAlt: 'ශෂික සහ හසිනි',
  foreverBegins: 'සුභ මොහොත එළඹෙන තුරු',
  graceFilled: 'ආශීර්වාද පිරි දිනයක්',
  days: 'දින',
  hours: 'පැය',
  mins: 'මිනිත්තු',
  secs: 'තත්පර',
  happyCouple: ['සුභ', 'යුවළ'],
  coupleTagline: ['මොහොතකින් ඇරඹි ආදරය', 'සදාකාලික බැඳීමක් විය'],
  groomName: 'ශෂික අමිත්',
  brideName: 'හසිනි සෞම්‍යා',
  theGroom: 'මනාලයා',
  theBride: 'මනාලිය',
  sonOf: 'ආදරණීය පුත්‍රයා',
  daughterOf: 'ආදරණීය දියණිය',
  ourStory: 'අපගේ කතාව',
  storyLine: 'හැම පියවරකදීම, එකිනෙකා ළඟින්',
  thePromise: 'පොරොන්දුව',
  promiseLine: 'එක් මුද්දක්, එක් පොරොන්දුවක්, සදාකාලයටම',
  promiseAlt: 'මුහුද අසල හසිනිගේ ඇඟිල්ලට විවාහ මුද්ද පළඳවන ශෂික',
  storyAlt: 'ශෂික සහ හසිනි එකට',
  saveTheDate: 'දිනය සටහන් කරගන්න',
  saveDateLine: '2026 · 12 · 30',
  saveDateAlt: 'දිනය සටහන් කරගන්න, 2026 දෙසැම්බර් 30',
  coverAlt: 'රන් මුද්දක් තුළ ශෂික සහ හසිනි',
  gallery: 'අපගේ මතක',
  galleryLabel: 'ආදරයෙන් රැකගත් මොහොත',
  close: 'වසන්න',
  previous: 'පෙර ඡායාරූපය',
  next: 'ඊළඟ ඡායාරූපය',
  theDetails: 'උත්සවයේ විස්තර',
  ceremony: 'විවාහ ගිවිස ගැනීමේ උත්සවය',
  engagementDay: 'ගිවිස ගැනීමේ දිනය',
  celebrationBegins: 'උත්සවය ආරම්භය',
  celebrationEnds: 'උත්සවය අවසානය',
  liveLocation: 'ස්ථානය බලන්න',
  heartsFull: 'අපගේ හදවත් පිරී ඉතිරේ',
  note1:
    'අපගේ ජීවන ගමනට එක්ව සිටි ඔබ නොමැතිව අපගේ ගිවිස ගැනීමේ දිනය සම්පූර්ණ නොවේ. මෙම සුන්දර ආරම්භය අප සමඟ සමරමින්, ඔබගේ ආදරය හා ආශීර්වාදය අප වෙත ලබා දීම ගැන ඔබට හෘදයාංගම ස්තූතිය.',
  note2: 'ජීවිත කාලය පුරාම රැකගන්නා මතකයන් ඔබ සමඟ ගොඩනගන්නට අපි නොඉවසිල්ලෙන් බලා සිටිමු.',
  withLove: 'සදා ආදරයෙන්',
  please: 'කරුණාකර',
  kindlyRespond: 'ඔබගේ පැමිණීම දන්වන්න',
  rsvpBy: '2026 දෙසැම්බර් 20 ට පෙර',
  rsvpIntro: 'අපගේ සදාකාලය ඇරඹෙන මේ දිනයේ ඔබ අප සමඟ සිටිනවාට අපි කැමැත්තෙමු. ඔබ පැමිණෙන්නේද යන්න කරුණාකර අපට දන්වන්න.',
  call: 'අමතන්න',
  guestName: 'අමුත්තාගේ නම',
  guestNamePh: 'උදා: නාමල් පෙරේරා',
  willAttend: 'ඔබ පැමිණෙනවාද?',
  yesAttend: 'ඔව්, මම පැමිණෙමි',
  noAttend: 'නැත, පැමිණිය නොහැක',
  guestCount: 'අමුත්තන් ගණන (ඔබද ඇතුළුව)',
  guestOption: (n: number) => (n === 1 ? '1 (මා පමණි)' : `${n} දෙනෙක්`),
  messageOptional: 'පණිවිඩය (අත්‍යවශ්‍ය නොවේ)',
  messagePh: 'යුවළට සුන්දර පණිවිඩයක් තබන්න!',
  errName: 'කරුණාකර ඔබගේ නම ඇතුළත් කරන්න',
  errAttend: 'ඔබ පැමිණෙන්නේද යන්න කරුණාකර දන්වන්න',
  errRsvp: 'ප්‍රතිචාරය යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.',
  sending: 'යවමින්...',
  submitRsvp: 'ප්‍රතිචාරය යවන්න',
  addCalendar: 'Google දින දර්ශනයට එක් කරන්න',
  thankYou: 'ස්තූතියි!',
  recorded: 'ඔබගේ ප්‍රතිචාරය ආදරයෙන් සටහන් කර ගත්තෙමු.',
  wishes: 'සුභ පැතුම්',
  forCouple: 'සුභ යුවළට',
  wishesIntro: 'සදාකාලික ගමනක් අරඹන ශෂික සහ හසිනි වෙත ආශීර්වාදයක්, මතකයක් හෝ කරුණාබර වචන කිහිපයක් තබන්න.',
  yourName: 'ඔබගේ නම',
  writeWish: 'ඔබගේ සුභ පැතුම ලියන්න...',
  errWish: 'කරුණාකර ඔබගේ නම සහ සුභ පැතුම ඇතුළත් කරන්න',
  errWishSend: 'සුභ පැතුම යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.',
  wishSent: 'ආදරයෙන් යැවුණා',
  sendWish: 'සුභ පැතුම යවන්න',
  firstWish: 'පළමු සුභ පැතුම ඔබෙන්ම වේවා',
  showFewer: 'අඩුවෙන් පෙන්වන්න',
  viewAll: (n: number) => `සුභ පැතුම් ${n} ම බලන්න`,
  dateLocale: 'si-LK',
  footerThanks:
    'අපගේ ගිවිස ගැනීමේ වෙබ් අඩවියට පැමිණ අපගේ ආදර කතාවේ කොටස්කරුවෙකු වූවාට ස්තූතියි. ඔබගේ පැමිණීම අපට ලොවක් තරම් වටිනවා.',
  quickLinks: 'ඉක්මන් සබැඳි',
  details: 'විස්තර',
  story: 'අපගේ කතාව',
  rsvp: 'ප්‍රතිචාරය',
  engagementDetails: 'උත්සවයේ විස්තර',
  footerDate: '2026 දෙසැම්බර් 30 බදාදා · පෙ.ව. 9.00 – ප.ව. 4.00',
  footerVenue: 'අමායා ග්‍රීන්, වීරන්ගුල, අත්තනගල්ල',
  copyright: '© 2026 ශෂික සහ හසිනිගේ විවාහ ගිවිස ගැනීම',
};

const dicts: Record<Lang, Dict> = { en, si };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  /** pick the right half of a bilingual content string */
  pick: (b: Bi) => string;
}

const Ctx = createContext<LangCtx | null>(null);

const initialLang = (): Lang => {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'si' || fromUrl === 'en') return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'si' || saved === 'en') return saved;
  } catch {
    /* storage blocked */
  }
  return 'en';
};

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('lang', l);
    } catch {
      /* storage blocked */
    }
  };

  const pick = (b: Bi) => b[lang] || b.en;

  return <Ctx.Provider value={{ lang, setLang, t: dicts[lang], pick }}>{children}</Ctx.Provider>;
};

export const useLang = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useLang must be used inside LangProvider');
  return c;
};

/** Floating EN | සිං switch, shown on the intro and the invitation. */
export const LanguageToggle: React.FC = () => {
  const { lang, setLang } = useLang();
  const opt = (l: Lang, label: string, aria: string) => (
    <button
      type="button"
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      aria-label={aria}
      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
        lang === l ? 'bg-ink text-ivory shadow' : 'text-ink hover:bg-ivory'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Language"
      className="fixed top-4 right-4 z-[70] flex items-center gap-0.5 p-1 rounded-full bg-ivory/85 backdrop-blur-md border border-gold/60 shadow-[0_8px_24px_-8px_rgba(90,102,86,0.5)]"
    >
      {opt('en', 'EN', 'English')}
      {opt('si', 'සිංහල', 'Sinhala')}
    </div>
  );
};
