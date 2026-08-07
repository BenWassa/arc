import { CHAPTERS } from '@/content/chapters';

interface ChapterBarProps {
  readonly activeChapter: string | null;
}

/**
 * Standing wayfinding for handhelds, in place of a hamburger.
 *
 * A menu you have to open answers "where can I go" and refuses to answer
 * "where am I" — which is the question that matters in a document read in
 * passes. This sits in the thumb's arc, names all five chapters at once, and
 * marks the one you are in without covering what you are reading.
 */
export function ChapterBar({ activeChapter }: ChapterBarProps) {
  return (
    <nav className="chapter-bar" aria-label="Chapters">
      {CHAPTERS.map((chapter) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          aria-current={activeChapter === chapter.id ? 'location' : undefined}
        >
          <span className="chapter-bar__numeral" aria-hidden="true">
            {chapter.numeral}
          </span>
          <span className="chapter-bar__label">{chapter.shortLabel}</span>
        </a>
      ))}
    </nav>
  );
}
