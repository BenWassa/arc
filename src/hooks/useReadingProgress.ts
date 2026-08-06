import { useEffect, useRef } from 'react';

/**
 * Writes scroll progress straight to the element's transform. Routing this
 * through state would re-render the tree on every scroll frame.
 */
export function useReadingProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bar = ref.current;
        if (!bar) return;
        const range = document.documentElement.scrollHeight - innerHeight;
        const amount = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
        bar.style.transform = `scaleX(${String(amount)})`;
      });
    };

    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  return ref;
}
