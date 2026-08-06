import { useEffect, useRef } from 'react';

/**
 * Moves focus to the new step so the reader is not stranded at the button they
 * just pressed — but never on the very first paint.
 */
export function useStepFocus<T extends HTMLElement>(step: unknown) {
  const ref = useRef<T>(null);
  const firstPaint = useRef(true);

  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false;
      return;
    }
    ref.current?.focus({ preventScroll: true });
  }, [step]);

  return ref;
}
