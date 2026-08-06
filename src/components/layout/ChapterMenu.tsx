import { useEffect, useRef } from 'react';
import { CHAPTERS } from '@/content/chapters';

interface ChapterMenuProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function ChapterMenu({ open, onClose }: ChapterMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;

    // The overlay is visibility:hidden until the open state is recalculated, and
    // a hidden element silently refuses focus. Reading a layout property forces
    // that recalculation now — requestAnimationFrame would not, since it runs
    // before style resolution for the frame.
    void menu.offsetHeight;
    menu.querySelector<HTMLElement>('a, button')?.focus();
  }, [open]);

  return (
    <div
      id="chapter-menu"
      className="chapter-menu"
      data-open={String(open)}
      aria-labelledby="chapter-menu-title"
      ref={menuRef}
      inert={!open}
      onClick={(event) => {
        // Close on the close button, on any chapter link, and on the backdrop.
        const target = event.target as Element;
        if (target.closest('[data-close-menu], a') || target === menuRef.current) onClose();
      }}
    >
      <div className="chapter-menu__inner">
        <h2 id="chapter-menu-title" className="visually-hidden">
          Chapters
        </h2>
        <button className="chapter-menu__close" type="button" data-close-menu>
          Close
        </button>
        <nav aria-label="Chapters">
          {CHAPTERS.map((chapter) => (
            <a key={chapter.id} href={`#${chapter.id}`}>
              <span>{chapter.shortLabel}</span>
              <span aria-hidden="true">{chapter.numeral}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
