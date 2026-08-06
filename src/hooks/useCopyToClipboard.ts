import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'failed';

interface Clipboard {
  readonly state: CopyState;
  readonly copy: (text: string) => Promise<void>;
}

/** The Clipboard API needs a secure context; fall back to a selection copy. */
function copyViaSelection(text: string): boolean {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('aria-hidden', 'true');
  field.style.cssText = 'position:fixed;top:-1000px;opacity:0';
  document.body.append(field);
  field.select();
  try {
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- the deprecated path is the point: it is the fallback for insecure contexts.
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

export function useCopyToClipboard(resetAfterMs = 2200): Clipboard {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(
    async (text: string) => {
      let ok: boolean;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = copyViaSelection(text);
      }

      setState(ok ? 'copied' : 'failed');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setState('idle');
      }, resetAfterMs);
    },
    [resetAfterMs],
  );

  return { state, copy };
}
