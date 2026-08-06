import { GATES } from '@/content/gates';
import { VERDICTS } from '@/content/verdicts';
import type { GateAnswer, Verdict } from '@/types/content';

/** 'start' asks what is being weighed; a number is a gate index. */
export type RunnerStep = 'start' | 'verdict' | number;

export interface RunnerState {
  readonly subject: string;
  readonly answers: readonly (GateAnswer | undefined)[];
  readonly step: RunnerStep;
}

export type RunnerAction =
  | { type: 'begin'; subject: string }
  | { type: 'answer'; index: number; answer: GateAnswer }
  | { type: 'back'; index: number }
  | { type: 'reset' };

export const INITIAL_STATE: RunnerState = { subject: '', answers: [], step: 'start' };

export function runnerReducer(state: RunnerState, action: RunnerAction): RunnerState {
  switch (action.type) {
    case 'begin':
      return { ...state, subject: action.subject, step: 0 };

    case 'answer': {
      const answers = [...state.answers];
      answers[action.index] = action.answer;
      const next = action.index + 1;
      return { ...state, answers, step: next < GATES.length ? next : 'verdict' };
    }

    case 'back':
      return {
        ...state,
        answers: state.answers.slice(0, action.index),
        step: action.index === 0 ? 'start' : action.index - 1,
      };

    case 'reset':
      return INITIAL_STATE;
  }
}

export function flaggedIndices(answers: RunnerState['answers']): number[] {
  return answers.reduce<number[]>((flagged, answer, index) => {
    if (answer === 'flag') flagged.push(index);
    return flagged;
  }, []);
}

const FALLBACK_VERDICT: Verdict = {
  when: () => true,
  headline: 'Half-held.',
  instruction: 'Run it again.',
};

export function verdictFor(flagged: readonly number[]): Verdict {
  return VERDICTS.find((candidate) => candidate.when(flagged)) ?? FALLBACK_VERDICT;
}

/** The plain-text ledger the reader can copy and take with them. */
export function verdictText(state: RunnerState, verdict: Verdict): string {
  const lines = ['THE ARC — THE FILTER'];
  if (state.subject) lines.push(`Weighing: ${state.subject}`);
  lines.push('');
  GATES.forEach((gate, index) => {
    const status = state.answers[index] === 'clear' ? 'CLEAR' : 'FLAG';
    lines.push(`${gate.number}  ${gate.short.padEnd(30, '.')} ${status}`);
  });
  lines.push('', `VERDICT — ${verdict.headline}`, verdict.instruction);
  return lines.join('\n');
}
