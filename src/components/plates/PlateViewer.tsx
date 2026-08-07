import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { PLATES, PLATE_INDEX } from '@/content/plates';
import { PlateViewerContext } from './plateViewerContext';

/**
 * A full-view reader for the engraved plates.
 *
 * Built on <dialog>, which hands over the parts that are easy to get wrong:
 * a real focus trap, Escape to close, and the rest of the page marked inert
 * while it is up. What is left is paging, which walks the plates in reading
 * order so the set can be browsed rather than only sampled.
 */
export function PlateViewerProvider({ children }: { readonly children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const invokerRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState<number | null>(null);

  const open = useCallback((plateId: string) => {
    // Remembered before the dialog steals focus, so closing can hand it back
    // to the exact link that was pressed.
    invokerRef.current = document.activeElement as HTMLElement | null;
    setPosition(PLATE_INDEX.get(plateId) ?? 0);
  }, []);

  const close = useCallback(() => {
    setPosition(null);
  }, []);

  const step = useCallback((delta: number) => {
    setPosition((current) =>
      current === null ? null : (current + delta + PLATES.length) % PLATES.length,
    );
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (position === null) {
      if (dialog.open) dialog.close();
      invokerRef.current?.focus();
      invokerRef.current = null;
      return;
    }

    if (!dialog.open) dialog.showModal();
    // The dialog owns the scroll while it is up; the document behind it must
    // not drift under the reader's thumb.
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [position]);

  useEffect(() => {
    if (position === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    addEventListener('keydown', onKeyDown);
    return () => {
      removeEventListener('keydown', onKeyDown);
    };
  }, [position, step]);

  // Narrowed as a pair: the index is needed for the counter, the plate for the
  // content, and neither is meaningful without the other.
  const candidate = position === null ? undefined : PLATES[position];
  const shown = position !== null && candidate ? { at: position, plate: candidate } : null;

  return (
    <PlateViewerContext.Provider value={{ open }}>
      {children}

      <dialog
        className="plate-viewer"
        ref={dialogRef}
        aria-label={shown ? `Plate: ${shown.plate.title}` : 'Plate'}
        onClose={close}
        onClick={(event) => {
          // Only the backdrop; the figure inside stops its own clicks.
          if (event.target === dialogRef.current) close();
        }}
      >
        {shown && (
          <div className="plate-viewer__inner">
            <header className="plate-viewer__bar">
              <div>
                <p className="eyebrow">{shown.plate.station}</p>
                <p className="plate-viewer__title">{shown.plate.title}</p>
              </div>
              <button
                className="plate-viewer__close"
                type="button"
                onClick={close}
                aria-label="Close the plate"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </header>

            <figure className="plate-viewer__stage">
              <img
                src={shown.plate.href}
                alt={`Engraved plate: ${shown.plate.title}. The same words appear as text in the chapter behind this view.`}
                width={1000}
                height={1249}
                decoding="async"
              />
            </figure>

            <nav className="plate-viewer__foot" aria-label="Plates">
              <button
                type="button"
                className="button"
                onClick={() => {
                  step(-1);
                }}
              >
                <span aria-hidden="true">←</span> Previous
              </button>

              <p className="plate-viewer__count" aria-hidden="true">
                {String(shown.at + 1).padStart(2, '0')} / {String(PLATES.length).padStart(2, '0')}
              </p>

              <button
                type="button"
                className="button"
                onClick={() => {
                  step(1);
                }}
              >
                Next <span aria-hidden="true">→</span>
              </button>
            </nav>

            {/* The plate is a thing to keep. This hands over the file itself,
                so it can be zoomed, saved or printed with the usual tools. */}
            <a
              className="plate-viewer__original"
              href={shown.plate.href}
              target="_blank"
              rel="noopener"
            >
              Open the full file <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </dialog>
    </PlateViewerContext.Provider>
  );
}
