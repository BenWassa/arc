import { CodeChapter } from '@/components/chapters/CodeChapter';
import { FilterChapter } from '@/components/chapters/FilterChapter';
import { Hero } from '@/components/chapters/Hero';
import { NorthStarChapter } from '@/components/chapters/NorthStarChapter';
import { ReversalsChapter } from '@/components/chapters/ReversalsChapter';
import { ThesisChapter } from '@/components/chapters/ThesisChapter';
import { ChapterMenu } from '@/components/layout/ChapterMenu';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { AppDock } from '@/components/pwa/AppDock';
import { CHAPTER_IDS } from '@/content/chapters';
import { useActiveChapter } from '@/hooks/useActiveChapter';
import { useAnchorFocus } from '@/hooks/useAnchorFocus';
import { useChapterMenu } from '@/hooks/useChapterMenu';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function App() {
  const reduceMotion = useReducedMotion();
  const activeChapter = useActiveChapter(CHAPTER_IDS);
  const menu = useChapterMenu();

  useAnchorFocus(reduceMotion);

  return (
    <>
      <div className="site-frame">
        <a className="skip-link" href="#main">
          Skip to the manifesto
        </a>

        <SiteHeader activeChapter={activeChapter} menuOpen={menu.open} onToggleMenu={menu.toggle} />
        <ChapterMenu open={menu.open} onClose={menu.close} />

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

      <AppDock />
    </>
  );
}
