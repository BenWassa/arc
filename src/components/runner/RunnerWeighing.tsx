interface RunnerWeighingProps {
  readonly subject: string;
}

export function RunnerWeighing({ subject }: RunnerWeighingProps) {
  if (!subject) return null;
  return <p className="runner__weighing">Weighing: {subject}</p>;
}
