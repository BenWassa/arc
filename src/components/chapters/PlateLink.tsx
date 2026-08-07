import { usePlateViewer } from '@/components/plates/plateViewerContext';
import { PLATES, PLATE_INDEX } from '@/content/plates';

interface PlateLinkProps {
  readonly plateId: string;
}

/**
 * Opens the plate in the viewer — but stays a real link to the image.
 *
 * Middle-click, cmd-click and "open in new tab" therefore still do what they
 * look like they do, and with scripting off the plate is still reachable. The
 * viewer is the enhancement, not the only door.
 */
export function PlateLink({ plateId }: PlateLinkProps) {
  const viewer = usePlateViewer();
  const plate = PLATES[PLATE_INDEX.get(plateId) ?? -1];
  if (!plate) return null;

  return (
    <a
      className="plate-link"
      href={plate.href}
      aria-label={`View the engraved plate for ${plate.title}`}
      onClick={(event) => {
        // Leave the modified clicks to the browser; they mean "somewhere else".
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        viewer.open(plateId);
      }}
    >
      Plate
      <span aria-hidden="true">↗</span>
    </a>
  );
}
