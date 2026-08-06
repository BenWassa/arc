import { CHAPTERS } from '@/content/chapters';
import { useReadingProgress } from '@/hooks/useReadingProgress';

const ICON_OPEN = 'M4 7h16M4 12h16M4 17h16';
const ICON_CLOSE = 'M5 5l14 14M19 5L5 19';

interface SiteHeaderProps {
  readonly activeChapter: string | null;
  readonly menuOpen: boolean;
  readonly onToggleMenu: () => void;
}

export function SiteHeader({ activeChapter, menuOpen, onToggleMenu }: SiteHeaderProps) {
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

        <button
          id="menuButton"
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="chapter-menu"
          aria-label={menuOpen ? 'Close chapters' : 'Open chapters'}
          onClick={onToggleMenu}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={menuOpen ? ICON_CLOSE : ICON_OPEN} />
          </svg>
        </button>
      </div>
    </header>
  );
}
