import { GATES } from '@/content/gates';
import { useCopyToClipboard, type CopyState } from '@/hooks/useCopyToClipboard';
import { useStepFocus } from '@/hooks/useStepFocus';
import { RunnerTicks } from './RunnerTicks';
import { RunnerWeighing } from './RunnerWeighing';
import { flaggedIndices, verdictFor, verdictText, type RunnerState } from './runnerState';

const COPY_LABEL: Record<CopyState, string> = {
  idle: 'Copy verdict',
  copied: 'Copied',
  failed: 'Press Ctrl+C',
};

interface RunnerVerdictProps {
  readonly state: RunnerState;
  readonly onRunAgain: () => void;
}

export function RunnerVerdict({ state, onRunAgain }: RunnerVerdictProps) {
  const headlineRef = useStepFocus<HTMLHeadingElement>('verdict');
  const { state: copyState, copy } = useCopyToClipboard();

  const flagged = flaggedIndices(state.answers);
  const verdict = verdictFor(flagged);
  const cleared = GATES.length - flagged.length;

  return (
    <>
      <div className="runner__progress">
        <span>
          {String(cleared).padStart(2, '0')} of {String(GATES.length).padStart(2, '0')} cleared
        </span>
        <RunnerTicks answers={state.answers} currentIndex={-1} />
      </div>

      <h4 className="verdict__headline" tabIndex={-1} ref={headlineRef}>
        {verdict.headline}
      </h4>
      <p className="verdict__instruction">{verdict.instruction}</p>

      <ul className="verdict__ledger">
        {GATES.map((gate, index) => (
          <li key={gate.id}>
            <span>{gate.number}</span>
            <span>{gate.short}</span>
            <span className="verdict__state" data-state={state.answers[index]}>
              {state.answers[index] === 'clear' ? 'Clear' : 'Flag'}
            </span>
          </li>
        ))}
      </ul>

      <RunnerWeighing subject={state.subject} />

      <div className="runner__actions">
        <button
          type="button"
          className="button"
          onClick={() => {
            void copy(verdictText(state, verdict));
          }}
        >
          {COPY_LABEL[copyState]}
        </button>
        <button type="button" className="button" onClick={onRunAgain}>
          Run again
        </button>
      </div>
    </>
  );
}
