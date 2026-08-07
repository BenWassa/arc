interface PlateLinkProps {
  readonly href: string;
  /** Completes "View the engraved plate for …" — keep it a noun phrase. */
  readonly label: string;
}

/**
 * Opens the full engraved plate. It is deliberately a plain link to the image
 * rather than a lightbox: the plate is a thing to keep, so handing the reader
 * the file itself lets them zoom, save, or print it with the tools they
 * already have.
 */
export function PlateLink({ href, label }: PlateLinkProps) {
  return (
    <a
      className="plate-link"
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={`View the engraved plate for ${label}`}
    >
      Plate
      <span aria-hidden="true">↗</span>
    </a>
  );
}
