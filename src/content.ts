/**
 * Everything the couple sends us lives here.
 * Each text has an English (en) and a Sinhala (si) version.
 *
 * Photos go in /public:
 *   public/story/1.jpg … 3.jpg      – the three Our Story pictures
 *   public/gallery/1.jpg … 9.jpg    – gallery pictures (add or remove paths below)
 * Until a photo exists, an "S & H" monogram tile is shown in its place.
 */

export type Bi = { en: string; si: string };

/* ---------- Parents ----------
 * Fill in the first names when they arrive. While a first name is empty the line
 * falls back to "Mr. & Mrs. <surname>".
 */
export const PARENTS = {
  groom: {
    father: { en: '', si: '' },
    mother: { en: '', si: '' },
    surname: { en: 'Kuruppuarachchi', si: 'කුරුප්පුආරච්චි' },
  },
  bride: {
    father: { en: '', si: '' },
    mother: { en: '', si: '' },
    surname: { en: 'Rajapaksha', si: 'රාජපක්ෂ' },
  },
};

/* ---------- Our story (photos only) ---------- */
export const STORY_PHOTOS: string[] = ['/story/1.jpg', '/story/2.jpg', '/story/3.jpg'];

/* ---------- Gallery ---------- */
export const GALLERY: string[] = [
  '/gallery/1.jpg',
  '/gallery/2.jpg',
  '/gallery/3.jpg',
  '/gallery/4.jpg',
  '/gallery/5.jpg',
  '/gallery/6.jpg',
];
