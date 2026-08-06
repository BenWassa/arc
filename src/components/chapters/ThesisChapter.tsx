import { ARCHETYPES } from '@/content/archetypes';
import { ChapterHead } from './ChapterHead';

export function ThesisChapter() {
  return (
    <section id="thesis" className="chapter" aria-labelledby="thesis-title">
      <ChapterHead
        numeral="I"
        titleId="thesis-title"
        title="Stories as instructions."
        deck="The stories a man returns to are diagnostic. Two figures recur in these ones, and the whole arc runs from the first to the second."
      />

      <div className="thesis">
        <p className="thesis__lead">
          Every man is drawn to certain stories long before he understands why. They are
          instructions his psyche is sending him about what he lacks and what he must become. Ignore
          them and they govern you anyway. <em>Read them consciously and they become a map.</em>
        </p>

        <ul className="archetypes">
          {ARCHETYPES.map((archetype) => (
            <li className="archetype" key={archetype.role}>
              <p className="archetype__role">{archetype.role}</p>
              <h3>{archetype.title}</h3>
              <p className="archetype__body">
                {archetype.body} <strong className="archetype__note">{archetype.note}</strong>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
