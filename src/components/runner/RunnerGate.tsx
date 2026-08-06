import { GATES } from '@/content/gates';
import { useStepFocus } from '@/hooks/useStepFocus';
import type { Gate, GateAnswer } from '@/types/content';
import { RunnerTicks } from './RunnerTicks';
import { RunnerWeighing } from './RunnerWeighing';
import type { RunnerState } from './runnerState';

interface RunnerGateProps {
  readonly gate: Gate;
  readonly index: number;
  readonly answers: RunnerState['answers'];
  readonly subject: string;
  readonly onAnswer: (answer: GateAnswer) => void;
  readonly onBack: () => void;
}

export function RunnerGate({ gate, index, answers, subject, onAnswer, onBack }: RunnerGateProps) {
  const questionRef = useStepFocus<HTMLHeadingElement>(index);

  return (
    <>
      <div className="runner__progress">
        <span>
          Gate {gate.number} of {String(GATES.length).padStart(2, '0')}
        </span>
        <RunnerTicks answers={answers} currentIndex={index} />
      </div>
      <h4 className="runner__question" tabIndex={-1} ref={questionRef}>
        {gate.question}
      </h4>
      <p className="runner__hint">{gate.hint}</p>
      <div className="runner__actions">
        <button
          type="button"
          className="button button--clear"
          onClick={() => {
            onAnswer('clear');
          }}
        >
          {gate.clear}
        </button>
        <button
          type="button"
          className="button button--flag"
          onClick={() => {
            onAnswer('flag');
          }}
        >
          {gate.flag}
        </button>
        <button type="button" className="button" onClick={onBack}>
          Back
        </button>
      </div>
      <RunnerWeighing subject={subject} />
    </>
  );
}
