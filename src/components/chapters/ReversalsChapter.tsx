import { REVERSALS } from '@/content/reversals';
import { CHAPTER_PLATES } from '@/content/plates';
import { ChapterHead } from './ChapterHead';

export function ReversalsChapter() {
  return (
    <section id="reversals" className="chapter" aria-labelledby="reversals-title">
      <ChapterHead
        numeral="V"
        titleId="reversals-title"
        title="Every virtue has a counterfeit."
        deck="A law becomes dangerous when its appearance survives after its purpose has been lost. Audit not only whether the virtue is present, but what it is doing."
        plate={CHAPTER_PLATES.reversals}
      />

      <ul className="reversals">
        {REVERSALS.map((reversal) => (
          <li className="reversal" key={reversal.virtue}>
            <h3>{reversal.virtue}</h3>
            <span className="reversal__turn">becomes</span>
            <p className="reversal__flaw">{reversal.flaw}</p>
            <p className="reversal__detail">
              {reversal.detail}{' '}
              <span className="reversal__antidote">
                Antidote ·{' '}
                {reversal.antidote.href ? (
                  <a href={reversal.antidote.href}>{reversal.antidote.label}</a>
                ) : (
                  reversal.antidote.label
                )}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
