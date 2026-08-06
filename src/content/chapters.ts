import type { Chapter } from '@/types/content';

export const CHAPTERS: readonly Chapter[] = [
  { id: 'thesis', numeral: 'I', navLabel: 'Thesis', shortLabel: 'Thesis' },
  { id: 'code', numeral: 'II', navLabel: 'The code', shortLabel: 'The code' },
  { id: 'north-star', numeral: 'III', navLabel: 'North star', shortLabel: 'North star' },
  { id: 'filter', numeral: 'IV', navLabel: 'The filter', shortLabel: 'The filter' },
  { id: 'reversals', numeral: 'V', navLabel: 'Reversals', shortLabel: 'Reversals' },
];

/** Stable reference: hooks that observe these sections depend on its identity. */
export const CHAPTER_IDS: readonly string[] = CHAPTERS.map((chapter) => chapter.id);
