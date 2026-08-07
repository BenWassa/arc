import { CodeChapter } from '@/components/chapters/CodeChapter';
import { FilterChapter } from '@/components/chapters/FilterChapter';
import { Hero } from '@/components/chapters/Hero';
import { NorthStarChapter } from '@/components/chapters/NorthStarChapter';
import { ReversalsChapter } from '@/components/chapters/ReversalsChapter';
import { ThesisChapter } from '@/components/chapters/ThesisChapter';
import { ChapterBar } from '@/components/layout/ChapterBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { PlateViewerProvider } from '@/components/plates/PlateViewer';
import { AppDock } from '@/components/pwa/AppDock';
import { CHAPTER_IDS, CHAPTERS } from '@/content/chapters';
import { useActiveChapter } from '@/hooks/useActiveChapter';
import { useAnchorFocus } from '@/hooks/useAnchorFocus';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function App() {
  const reduceMotion = useReducedMotion();
  const activeChapter = useActiveChapter(CHAPTER_IDS);
  const activeLabel = CHAPTERS.find((chapter) => chapter.id === activeChapter)?.shortLabel ?? null;

  useAnchorFocus(reduceMotion);

  return (
    <PlateViewerProvider>
      <div className="site-frame">
        <a className="skip-link" href="#main">
          Skip to the manifesto
        </a>

        <SiteHeader activeChapter={activeChapter} activeLabel={activeLabel} />

        <main id="main">
          <Hero />
          <ThesisChapter />
          <CodeChapter />
          <NorthStarChapter />
          <FilterChapter />
          <ReversalsChapter />
        </main>

        <SiteFooter />
      </div>

      <ChapterBar activeChapter={activeChapter} />
      <AppDock />
    </PlateViewerProvider>
  );
}
