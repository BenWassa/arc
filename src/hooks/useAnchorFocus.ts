import { useEffect } from 'react';

/**
 * In-page links work natively. This only moves focus to the landing section, so
 * a keyboard or screen-reader user continues from where the viewport went
 * instead of from where they clicked.
 */
export function useAnchorFocus(reduceMotion: boolean): void {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;

      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : document.body;
      if (!target) return;

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');

      // Let the browser own scrolling (CSS handles smoothness and
      // scroll-margin), then take focus without a second jump.
      requestAnimationFrame(() => {
        target.focus({ preventScroll: true });
      });

      if (!id) {
        event.preventDefault();
        scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        history.replaceState(null, '', location.pathname + location.search);
      }
    };

    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
    };
  }, [reduceMotion]);
}
