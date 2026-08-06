import { useCallback, useEffect, useState } from 'react';

interface ChapterMenu {
  readonly open: boolean;
  readonly toggle: () => void;
  readonly close: () => void;
}

/**
 * Marks everything the open overlay covers as inert, which makes it a real
 * modal — focus cannot walk out behind it — without hand-rolling a focus trap.
 */
export function useChapterMenu(): ChapterMenu {
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => {
    setOpen((value) => !value);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const covered = [
      document.querySelector('.site-header'),
      document.getElementById('main'),
      document.querySelector('.site-footer'),
    ].filter((node): node is HTMLElement => node !== null);

    for (const region of covered) region.toggleAttribute('inert', open);
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      for (const region of covered) region.removeAttribute('inert');
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menuButton')?.focus();
      }
    };
    addEventListener('keydown', onKeyDown);
    return () => {
      removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return { open, toggle, close };
}
