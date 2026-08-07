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
 * without repeating a syllable of it. The whole plate stays one tap away.
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const emblem = (name: string) => asset(`emblems/${name}.webp`);

export interface Plate {
  readonly id: string;
  readonly href: string;
  /** Names the artefact. Never repeats the heading it sits under. */
  readonly title: string;
  /** Where this plate sits in the document, for the viewer's eyebrow. */
  readonly station: string;
}

const define = (id: string, station: string, title: string): Plate => ({
  id,
  station,
  title,
  href: asset(`plates/${id}.webp`),
});

/**
 * Reading order, so paging through the viewer walks the document rather than
 * the filesystem. There is no north-star plate; the arc diagram already draws
 * that chapter, and a plate would have been the third telling of one idea.
 */
export const PLATES: readonly Plate[] = [
  define('thesis-operator-and-steward', 'Chapter I', 'Stories as instructions'),
  define('law-01-master-restraint', 'Law 01', 'Master restraint before you master force'),
  define('law-02-keep-the-oath', 'Law 02', 'Keep the oath, especially the unwitnessed'),
  define('law-03-conduct-invariant-to-rank', 'Law 03', 'Let conduct stay invariant to rank'),
  define('law-04-earn-the-name', 'Law 04', 'Earn the name before you claim it'),
  define('law-05-stay-auditable', 'Law 05', 'Stay auditable'),
  define('law-06-compete-against-yesterday', 'Law 06', 'Compete against yesterday'),
  define('law-07-act-on-conviction', 'Law 07', 'Act on the conviction others cannot see yet'),
  define('filter-five-gates', 'Chapter IV', 'Five gates for decision'),
  define('reversals-how-virtues-curdle', 'Chapter V', 'How virtues curdle'),
];

export const PLATE_INDEX = new Map(PLATES.map((entry, position) => [entry.id, position]));
