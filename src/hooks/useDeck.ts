import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';

interface Deck<T extends HTMLElement> {
  readonly ref: RefObject<T | null>;
  readonly index: number;
  readonly goTo: (index: number) => void;
}

/**
 * Tracks which card a horizontal deck is resting on, and drives it from the
 * tick strip beneath it.
 *
 * Position is derived from scrollLeft against the measured stride rather than
 * from an IntersectionObserver: the deck is a uniform snap grid, so the
 * arithmetic is exact, and it stays right mid-gesture instead of only settling
 * once a threshold is crossed.
 */
export function useDeck<T extends HTMLElement>(enabled: boolean): Deck<T> {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);

  /** Distance from one card's leading edge to the next, gap included. */
  const stride = useCallback((deck: T): number => {
    const cards = deck.children;
    const first = cards[0];
    const second = cards[1];
    if (!(first instanceof HTMLElement)) return 0;
    if (second instanceof HTMLElement) return second.offsetLeft - first.offsetLeft;
    return first.offsetWidth;
  }, []);

  useEffect(() => {
    // Off the handheld breakpoint the list is a vertical ledger with no
    // scrollport to track. The stale index is harmless — nothing reads it
    // until the deck comes back, and `update` runs on subscribe.
    if (!enabled) return;
    const deck = ref.current;
    if (!deck) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const step = stride(deck);
        if (step <= 0) return;
        const last = deck.children.length - 1;
        setIndex(Math.max(0, Math.min(last, Math.round(deck.scrollLeft / step))));
      });
    };

    deck.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(frame);
      deck.removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [enabled, stride]);

  const goTo = useCallback(
    (next: number) => {
      const deck = ref.current;
      if (!deck) return;
      const step = stride(deck);
      if (step <= 0) return;
      deck.scrollTo({
        left: next * step,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    },
    [stride],
  );

  return { ref, index, goTo };
}
