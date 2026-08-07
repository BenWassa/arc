/**
 * The engraved plates and the emblems cut from them.
 *
 * The plates restate the manifesto in full: title, supporting prose, the test.
 * That text is *not* brought into the page, because the page already says it —
 * and says it canonically. Two of the plates paraphrase the body copy and drop
 * the character references the thesis chapter depends on, and their chapter
 * numerals predate the current I–V scheme, so the words on them are treated as
 * artwork rather than as a second source of truth.
 *
 * What the page does take is the iconography: each medallion, cropped clear of
 * its lettering. An emblem carries no copy, so it can sit beside the prose
 * without repeating a syllable of it. The whole plate stays one tap away for
 * anyone who wants the printable thing.
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const emblem = (name: string) => asset(`emblems/${name}.webp`);
export const plate = (name: string) => asset(`plates/${name}.webp`);

interface ChapterPlate {
  readonly href: string;
  /** Names the artefact, never the chapter — the heading already did that. */
  readonly title: string;
}

/* Keys are concrete rather than an index signature, so each chapter reads its
   own plate as a value and not as "possibly undefined". */
export const CHAPTER_PLATES = {
  thesis: { href: plate('thesis-operator-and-steward'), title: 'Stories as instructions' },
  filter: { href: plate('filter-five-gates'), title: 'Five gates for decision' },
  reversals: { href: plate('reversals-how-virtues-curdle'), title: 'How virtues curdle' },
} as const satisfies Record<string, ChapterPlate>;
