import { CHAPTERS } from '@/content/chapters';
import { useReadingProgress } from '@/hooks/useReadingProgress';

interface SiteHeaderProps {
  readonly activeChapter: string | null;
  /** Name of the chapter in view, shown on handhelds where the nav is a bar. */
  readonly activeLabel: string | null;
}

export function SiteHeader({ activeChapter, activeLabel }: SiteHeaderProps) {
  const progressRef = useReadingProgress<HTMLSpanElement>();

  return (
    <header className="site-header">
      <div className="site-header__progress" aria-hidden="true">
        <span id="progress" ref={progressRef} />
      </div>
      <div className="site-header__inner">
        <a className="wordmark" href="#top">
          <span className="wordmark__mark" aria-hidden="true">
            A
          </span>
          <span>The Arc</span>
        </a>

        <nav className="chapter-nav" aria-label="Chapters">
          {CHAPTERS.map((chapter) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={activeChapter === chapter.id ? 'location' : undefined}
            >
              <span className="chapter-nav__numeral" aria-hidden="true">
                {chapter.numeral}
              </span>{' '}
              {chapter.navLabel}
            </a>
          ))}
        </nav>

        {/* The chapter bar already carries this to assistive tech via
            aria-current, and every chapter announces its own heading — so this
            is a sighted-reader cue only, and stays out of the buffer. */}
        <p className="site-header__where" aria-hidden="true">
          {activeLabel}
        </p>
      </div>
    </header>
  );
}
