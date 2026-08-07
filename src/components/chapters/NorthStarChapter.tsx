import { COMPLETION_CONDITION, NORTH_STATEMENT, STAGES } from '@/content/stages';
import { useDeck } from '@/hooks/useDeck';
import { useIsHandheld } from '@/hooks/useMediaQuery';
import { ChapterHead } from './ChapterHead';
import { DeckStatus } from './DeckStatus';

export function NorthStarChapter() {
  // The three stages are a left-to-right climb — the same shape the arc diagram
  // draws in the hero. Here the reading gesture matches the argument.
  const handheld = useIsHandheld();
  const { ref: deckRef, index, goTo } = useDeck<HTMLOListElement>(handheld);

  return (
    <section id="north-star" className="chapter" aria-labelledby="north-title">
      <ChapterHead
        numeral="III"
        titleId="north-title"
        title="The north star."
        deck="One sentence, to test every other sentence against. The three stages below are the route it describes, in order."
      />

      <blockquote className="north-statement">{NORTH_STATEMENT}</blockquote>

      <ol
        className="stages deck"
        aria-label="The three stages"
        ref={deckRef}
        tabIndex={handheld ? 0 : undefined}
      >
        {STAGES.map((stage) => (
          <li className="stage rail" key={stage.title}>
            <span className="stage__rule" aria-hidden="true" />
            <p className="stage__numeral" aria-hidden="true">
              {stage.numeral}
            </p>
            <div className="stage__body">
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <DeckStatus
        count={STAGES.length}
        index={index}
        onSelect={goTo}
        label={(position) => `Stage ${STAGES[position]?.title ?? ''}`}
        enabled={handheld}
      />

      <aside className="completion" id="completion" aria-labelledby="completion-title">
        <p className="eyebrow" id="completion-title">
          Completion condition
        </p>
        <p>{COMPLETION_CONDITION}</p>
      </aside>
    </section>
  );
}
