interface PermalinkProps {
  readonly targetId: string;
  readonly label: string;
}

export function Permalink({ targetId, label }: PermalinkProps) {
  return (
    <a className="permalink" href={`#${targetId}`} aria-label={label}>
      #
    </a>
  );
}
