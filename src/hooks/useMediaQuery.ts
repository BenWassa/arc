import { useEffect, useState } from 'react';

/**
 * Reports whether a media query currently matches. Used to keep mobile-only
 * behaviour (scroll decks, tab panels) from running its listeners and adding
 * its tab stops on a desktop where the same markup is laid out vertically.
 *
 * Starts false so the server-shaped first paint is the vertical document, then
 * corrects on mount — the vertical layout is the one that reads correctly if
 * the correction never arrives.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const list = matchMedia(query);
    const update = () => {
      setMatches(list.matches);
    };
    update();
    list.addEventListener('change', update);
    return () => {
      list.removeEventListener('change', update);
    };
  }, [query]);

  return matches;
}

/** The breakpoint where the rail folds and the document changes navigation model. */
export function useIsHandheld(): boolean {
  return useMediaQuery('screen and (max-width: 820px)');
}
