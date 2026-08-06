import { GATES } from '@/content/gates';
import { FilterRunner } from '@/components/runner/FilterRunner';
import { ChapterHead } from './ChapterHead';
import { Permalink } from './Permalink';

export function FilterChapter() {
  return (
    <section id="filter" className="chapter chapter--ledger" aria-labelledby="filter-title">
      <ChapterHead
        numeral="IV"
        titleId="filter-title"
        title="Five gates before action."
        deck="A code governs identity. A filter governs decisions. Use these questions when the answer is emotionally convenient, reputationally attractive, or difficult to reverse. They are in order: the first gate carries the most weight."
      />

      <ol className="gates">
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

      <FilterRunner />
    </section>
  );
}
