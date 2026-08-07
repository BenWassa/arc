export interface Chapter {
  readonly id: string;
  readonly numeral: string;
  readonly navLabel: string;
  readonly shortLabel: string;
}

export interface Archetype {
  readonly role: string;
  readonly title: string;
  readonly body: string;
  readonly note: string;
  /** Medallion cut from the thesis plate. Decorative: the prose carries it. */
  readonly emblem: string;
}

export interface Law {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly body: string;
  readonly test: string;
  /** Medallion cut from this law's plate. Decorative. */
  readonly emblem: string;
  /** The full engraved plate, for reading large or printing. */
  readonly plate: string;
}

export interface Stage {
  readonly numeral: string;
  readonly title: string;
  readonly body: string;
}

/** A gate is both a section of the manifesto and a step in the runner. */
export interface Gate {
  readonly id: string;
  readonly number: string;
  /** The gate as it reads in the manifesto. */
  readonly title: string;
  readonly body: string;
  /** The gate as the runner asks it. */
  readonly question: string;
  readonly hint: string;
  /** Label used in the verdict ledger. */
  readonly short: string;
  readonly clear: string;
  readonly flag: string;
}

export interface Antidote {
  readonly label: string;
  readonly href?: string;
}

export interface Reversal {
  readonly virtue: string;
  readonly flaw: string;
  readonly detail: string;
  readonly antidote: Antidote;
}

export type GateAnswer = 'clear' | 'flag';

export interface Verdict {
  readonly headline: string;
  readonly instruction: string;
  /** Receives the indices of every flagged gate. */
  readonly when: (flagged: readonly number[]) => boolean;
}
