import { GATES } from '@/content/gates';
import type { RunnerState } from './runnerState';

interface RunnerTicksProps {
  readonly answers: RunnerState['answers'];
  /** -1 once every gate has been answered. */
  readonly currentIndex: number;
}

/** The five tick marks: cleared, flagged, current, or not yet reached. */
export function RunnerTicks({ answers, currentIndex }: RunnerTicksProps) {
  return (
    <div className="runner__ticks" aria-hidden="true">
      {GATES.map((gate, index) => {
        const answered = answers[index];
        const state = answered ?? (index === currentIndex ? 'current' : 'pending');
        return <span key={gate.id} data-state={state} />;
      })}
    </div>
  );
}
