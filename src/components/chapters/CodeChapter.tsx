import { LAWS } from '@/content/laws';
import { useDeck } from '@/hooks/useDeck';
import { useIsHandheld } from '@/hooks/useMediaQuery';
import { ChapterHead } from './ChapterHead';
import { DeckStatus } from './DeckStatus';
import { Permalink } from './Permalink';
import { PlateLink } from './PlateLink';

export function CodeChapter() {
  // Seven peers you look a law up in, not prose you read straight through —
  // so on a handheld they become a deck you thumb across instead of four
  // screens of scroll.
  const handheld = useIsHandheld();
  const { ref: deckRef, index, goTo } = useDeck<HTMLOListElement>(handheld);

  return (
    <section id="code" className="chapter chapter--ledger" aria-labelledby="code-title">
      <ChapterHead
        numeral="II"
        titleId="code-title"
        title="Seven laws of governed capability."
        deck="Capability is common. Governed capability is rare. Each law exists to govern power, not to generate it — so each one carries the test that tells you whether it is actually in force."
      />

      <ol
        className="laws deck"
        aria-label="The seven laws"
        ref={deckRef}
        tabIndex={handheld ? 0 : undefined}
      >
        {LAWS.map((law) => (
          <li className="law rail" id={law.id} key={law.id}>
            <div className="law__mark">
              <p className="numeral law__number" aria-hidden="true">
                {law.number}
              </p>
              {/* Decorative: every word on the plate this was cut from is
                  already in the prose beside it. */}
              <img
                className="emblem"
                src={law.emblem}
                alt=""
                width={240}
                height={240}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="entry">
              <h3>
                {law.title}
                <Permalink targetId={law.id} label={`Link to law ${law.number}`} />
              </h3>
              <p>{law.body}</p>
              <PlateLink href={law.plate} label={`law ${law.number}, ${law.title}`} />
            </div>
            <aside className="law__test">
              <p className="eyebrow">The test</p>
              <p>{law.test}</p>
            </aside>
          </li>
        ))}
      </ol>

      <DeckStatus
        count={LAWS.length}
        index={index}
        onSelect={goTo}
        label={(position) => `Law ${LAWS[position]?.number ?? ''} of ${String(LAWS.length)}`}
        enabled={handheld}
      />
    </section>
  );
}
