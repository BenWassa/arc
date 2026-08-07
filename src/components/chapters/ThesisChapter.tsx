import { ARCHETYPES } from '@/content/archetypes';
import { CHAPTER_PLATES } from '@/content/plates';
import { useDeck } from '@/hooks/useDeck';
import { useIsHandheld } from '@/hooks/useMediaQuery';
import { ChapterHead } from './ChapterHead';
import { DeckStatus } from './DeckStatus';

export function ThesisChapter() {
  // A deck of two rather than a toggle: the chapter says the arc "runs from the
  // first to the second", and swiping operator → steward performs that sentence
  // instead of hiding one behind the other.
  const handheld = useIsHandheld();
  const { ref: deckRef, index, goTo } = useDeck<HTMLUListElement>(handheld);

  return (
    <section id="thesis" className="chapter" aria-labelledby="thesis-title">
      <ChapterHead
        numeral="I"
        titleId="thesis-title"
        title="Stories as instructions."
        deck="The stories a man returns to are diagnostic. Two figures recur in these ones, and the whole arc runs from the first to the second."
        plate={CHAPTER_PLATES.thesis}
      />

      <div className="thesis">
        <p className="thesis__lead">
          Every man is drawn to certain stories long before he understands why. They are
          instructions his psyche is sending him about what he lacks and what he must become. Ignore
          them and they govern you anyway. <em>Read them consciously and they become a map.</em>
        </p>

        <ul
          className="archetypes deck"
          aria-label="The two figures"
          ref={deckRef}
          tabIndex={handheld ? 0 : undefined}
        >
          {ARCHETYPES.map((archetype) => (
            <li className="archetype" key={archetype.role}>
              <img
                className="emblem archetype__emblem"
                src={archetype.emblem}
                alt=""
                width={240}
                height={240}
                loading="lazy"
                decoding="async"
              />
              <p className="archetype__role">{archetype.role}</p>
              <h3>{archetype.title}</h3>
              <p className="archetype__body">
                {archetype.body} <strong className="archetype__note">{archetype.note}</strong>
              </p>
            </li>
          ))}
        </ul>

        <DeckStatus
          count={ARCHETYPES.length}
          index={index}
          onSelect={goTo}
          label={(position) => ARCHETYPES[position]?.role ?? ''}
          enabled={handheld}
        />
      </div>
    </section>
  );
}
