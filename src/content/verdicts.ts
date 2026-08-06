import type { Verdict } from '@/types/content';

/**
 * Ordered by severity, not by gate number: the first match decides the headline.
 * Gate 01 flips the burden of proof, so it outranks everything; a decision
 * written by the trigger outranks the rest.
 */
export const VERDICTS: readonly Verdict[] = [
  {
    when: (flagged) => flagged.length === 0,
    headline: 'Clear.',
    instruction:
      'Nothing here is holding you back. Act — and let the work reach the conclusion before you do.',
  },
  {
    when: (flagged) => flagged.includes(0),
    headline: 'Burden flipped.',
    instruction:
      'This concentrates capacity rather than distributing it. That is not a refusal, but the proof is now yours to give: say plainly why this must be held rather than handed on.',
  },
  {
    when: (flagged) => flagged.includes(3),
    headline: 'The trigger is signing.',
    instruction:
      'Principle and wound write in similar handwriting, and this is the wound’s. Set it down. Read it again when the heat has gone, and see whether it still asks for the same thing.',
  },
  {
    when: (flagged) => flagged.includes(1) || flagged.includes(4),
    headline: 'A status game.',
    instruction:
      'Remove the audience and the appeal goes with it. Motion measured against someone else is motion in their direction — pick the version of this that survives an empty room.',
  },
  {
    when: () => true,
    headline: 'Half-held.',
    instruction:
      'One half of you would not sign this. Find the version the operator respects and the steward is proud of, and run it again.',
  },
];
