import { GATES } from '@/content/gates';
import { CHAPTER_PLATES } from '@/content/plates';
import { FilterRunner } from '@/components/runner/FilterRunner';
import { useDeck } from '@/hooks/useDeck';
import { useIsHandheld } from '@/hooks/useMediaQuery';
import { ChapterHead } from './ChapterHead';
import { DeckStatus } from './DeckStatus';
import { Permalink } from './Permalink';

export function FilterChapter() {
  // Same shape as the laws: five ordered peers you consult. The runner below
  // stays in plain sight rather than behind a tab — it is the "active" in
  // "active manifesto", and a reader who never finds it has missed the point.
  const handheld = useIsHandheld();
  const { ref: deckRef, index, goTo } = useDeck<HTMLOListElement>(handheld);

  return (
    <section id="filter" className="chapter chapter--ledger" aria-labelledby="filter-title">
      <ChapterHead
        numeral="IV"
        titleId="filter-title"
        title="Five gates before action."
        deck="A code governs identity. A filter governs decisions. Use these questions when the answer is emotionally convenient, reputationally attractive, or difficult to reverse. They are in order: the first gate carries the most weight."
        plate={CHAPTER_PLATES.filter}
      />

      <ol
        className="gates deck"
        aria-label="The five gates"
        ref={deckRef}
        tabIndex={handheld ? 0 : undefined}
      >
        {GATES.map((gate) => (
          <li className="gate rail" id={gate.id} key={gate.id}>
            <p className="numeral gate__number" aria-hidden="true">
              {gate.number}
            </p>
            <div className="entry">
              <h3>
                {gate.title}
                <Permalink targetId={gate.id} label={`Link to gate ${gate.number}`} />
              </h3>
              <p>{gate.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <DeckStatus
        count={GATES.length}
        index={index}
        onSelect={goTo}
        label={(position) => `Gate ${GATES[position]?.number ?? ''} of ${String(GATES.length)}`}
        enabled={handheld}
      />

      <FilterRunner />
    </section>
  );
}
