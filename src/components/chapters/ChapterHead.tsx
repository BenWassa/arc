import type { ReactNode } from 'react';

interface ChapterHeadProps {
  readonly numeral: string;
  readonly titleId: string;
  readonly title: string;
  readonly deck: ReactNode;
}

export function ChapterHead({ numeral, titleId, title, deck }: ChapterHeadProps) {
  return (
    <header className="chapter__head rail">
      <p className="numeral chapter__index" aria-hidden="true">
        {numeral}
      </p>
      <div>
        <h2 id={titleId}>{title}</h2>
        <p className="chapter__deck">{deck}</p>
      </div>
    </header>
  );
}
