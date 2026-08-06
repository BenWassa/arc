import { LAWS } from '@/content/laws';
import { ChapterHead } from './ChapterHead';
import { Permalink } from './Permalink';

export function CodeChapter() {
  return (
    <section id="code" className="chapter chapter--ledger" aria-labelledby="code-title">
      <ChapterHead
        numeral="II"
        titleId="code-title"
        title="Seven laws of governed capability."
        deck="Capability is common. Governed capability is rare. Each law exists to govern power, not to generate it — so each one carries the test that tells you whether it is actually in force."
      />

      <ol className="laws">
        {LAWS.map((law) => (
          <li className="law rail" id={law.id} key={law.id}>
            <p className="numeral law__number" aria-hidden="true">
              {law.number}
            </p>
            <div className="entry">
              <h3>
                {law.title}
                <Permalink targetId={law.id} label={`Link to law ${law.number}`} />
              </h3>
              <p>{law.body}</p>
            </div>
            <aside className="law__test">
              <p className="eyebrow">The test</p>
              <p>{law.test}</p>
            </aside>
          </li>
        ))}
      </ol>
    </section>
  );
}
