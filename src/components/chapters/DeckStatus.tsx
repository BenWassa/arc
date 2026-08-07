interface DeckStatusProps {
  readonly count: number;
  readonly index: number;
  readonly onSelect: (index: number) => void;
  /** Accessible name for the tick at a given position, e.g. "Law 03 of 07". */
  readonly label: (index: number) => string;
  readonly enabled: boolean;
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * The position readout under a horizontal deck: how far along you are, and a
 * tick you can hit to jump. It borrows the runner's tick strip on purpose —
 * the document already uses that mark to mean "step N of a fixed set".
 */
export function DeckStatus({ count, index, onSelect, label, enabled }: DeckStatusProps) {
  return (
    <div className="deck-status" hidden={!enabled}>
      <p className="deck-status__count" aria-hidden="true">
        {pad(index + 1)}
        <span> / </span>
        {pad(count)}
      </p>

      <div className="deck-status__ticks">
        {Array.from({ length: count }, (_, position) => (
          <button
            key={position}
            className="deck-status__tick"
            type="button"
            data-state={position === index ? 'current' : undefined}
            aria-current={position === index ? 'true' : undefined}
            onClick={() => {
              onSelect(position);
            }}
          >
            <span className="visually-hidden">{label(position)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
