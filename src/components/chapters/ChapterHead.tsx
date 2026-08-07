import type { ReactNode } from 'react';
import { PlateLink } from './PlateLink';

interface ChapterHeadProps {
  readonly numeral: string;
  readonly titleId: string;
  readonly title: string;
  readonly deck: ReactNode;
  /** Some chapters were engraved as a single plate; those offer it here. */
  readonly plate?: { readonly href: string; readonly title: string };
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
        {plate && <PlateLink href={plate.href} label={plate.title} />}
      </div>
    </header>
  );
}
