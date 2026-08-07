import { createContext, useContext } from 'react';

export interface PlateViewer {
  readonly open: (plateId: string) => void;
}

/** Lives apart from the provider so that file exports components only. */
export const PlateViewerContext = createContext<PlateViewer>({ open: () => undefined });

export const usePlateViewer = () => useContext(PlateViewerContext);
