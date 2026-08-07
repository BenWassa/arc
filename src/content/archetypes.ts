import type { Archetype } from '@/types/content';
import { emblem } from './plates';

export const ARCHETYPES: readonly Archetype[] = [
  {
    role: 'The operator',
    title: 'Masterless, and owing nothing',
    body: 'Reacher arrives in a town with a toothbrush. Wick is retired and returns only on his own terms. Kovacs carries his ethics through environments built to dissolve them.',
    note: 'These men owe nothing and need nothing. They are competence in exile.',
    emblem: emblem('archetype-operator'),
  },
  {
    role: 'The steward',
    title: 'Holding power, reluctantly',
    body: 'Aragorn holds a crown for decades without claiming it. Picard commands through principle and reaches for force last.',
    note: 'These men hold real power and treat it as a weight to be carried, never a prize to be enjoyed.',
    emblem: emblem('archetype-steward'),
  },
];
