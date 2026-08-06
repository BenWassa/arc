import { useReducer } from 'react';
import { GATES } from '@/content/gates';
import { RunnerGate } from './RunnerGate';
import { RunnerStart } from './RunnerStart';
import { RunnerVerdict } from './RunnerVerdict';
import { INITIAL_STATE, runnerReducer } from './runnerState';

/**
 * Five gates, asked one at a time. The answers never leave this component —
 * no storage, no network, no analytics.
 */
export function FilterRunner() {
  const [state, dispatch] = useReducer(runnerReducer, INITIAL_STATE);
  const { step } = state;

  return (
    <section className="runner" id="runner" aria-labelledby="runner-title">
      <header className="runner__head">
        <p className="eyebrow">Instrument</p>
        <h3 id="runner-title">Run the filter</h3>
        <p>
          Name what you are weighing, answer the five gates honestly, and take the verdict with you.
          Nothing is saved and nothing is sent — this runs entirely in the page.
        </p>
      </header>

      <div className="runner__stage" id="runnerStage">
        {step === 'start' && (
          <RunnerStart
            onBegin={(subject) => {
              dispatch({ type: 'begin', subject });
            }}
          />
        )}

        {step === 'verdict' && (
          <RunnerVerdict
            state={state}
            onRunAgain={() => {
              dispatch({ type: 'reset' });
            }}
          />
        )}

        {typeof step === 'number' && GATES[step] !== undefined && (
          <RunnerGate
            gate={GATES[step]}
            index={step}
            answers={state.answers}
            subject={state.subject}
            onAnswer={(answer) => {
              dispatch({ type: 'answer', index: step, answer });
            }}
            onBack={() => {
              dispatch({ type: 'back', index: step });
            }}
          />
        )}
      </div>
    </section>
  );
}
