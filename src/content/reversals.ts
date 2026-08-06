import type { Reversal } from '@/types/content';

/** A set, not a sequence — so no numbers. Keyed by the virtue that turns. */
export const REVERSALS: readonly Reversal[] = [
  {
    virtue: 'Restraint',
    flaw: 'Avoidance',
    detail: 'The man so governed he never acts.',
    antidote: { label: 'Law 07', href: '#law-07' },
  },
  {
    virtue: 'The oath',
    flaw: 'Rigidity',
    detail: 'Loyalty to a dead promise the situation has outgrown.',
    antidote: { label: 'Law 05', href: '#law-05' },
  },
  {
    virtue: 'Invariant conduct',
    flaw: 'Inflexibility',
    detail: 'Principle mistaken for the refusal to adapt.',
    antidote: { label: 'separate conduct from tactics' },
  },
  {
    virtue: 'Deferred claiming',
    flaw: 'Permanent deferral',
    detail: 'The ranger who never takes the throne.',
    antidote: { label: 'Law 07', href: '#law-07' },
  },
  {
    virtue: 'Auditability',
    flaw: 'Chronic self-doubt',
    detail: 'Every critic granted a veto.',
    antidote: { label: 'audits inform the code, they do not replace it' },
  },
  {
    virtue: 'Stewardship',
    flaw: 'Martyrdom',
    detail: 'Capacity distributed until nothing remains.',
    antidote: { label: 'the completion condition', href: '#completion' },
  },
];
