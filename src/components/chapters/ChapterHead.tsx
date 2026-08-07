import type { ReactNode } from 'react';
import { PlateLink } from './PlateLink';

interface ChapterHeadProps {
  readonly numeral: string;
  readonly titleId: string;
  readonly title: string;
  readonly deck: ReactNode;
  /** Id of this chapter's engraved plate, for chapters that have one. */
  readonly plate?: string;
}

export function ChapterHead({ numeral, titleId, title, deck, plate }: ChapterHeadProps) {
  return (
    <header className="chapter__head rail">
      <p className="numeral chapter__index" aria-hidden="true">
        {numeral}
      </p>
      <div>
        <h2 id={titleId}>{title}</h2>
        <p className="chapter__deck">{deck}</p>
        {plate && <PlateLink plateId={plate} />}
      </div>
    </header>
  );
}
