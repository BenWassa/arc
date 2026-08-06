import { useRegisterSW } from 'virtual:pwa-register/react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { usePwaInstall } from '@/hooks/usePwaInstall';

/**
 * A revised manifesto is worth nothing if the reader keeps getting the old one.
 * When a new worker is waiting, say so and offer the reload — never swap the
 * document out from under someone mid-read.
 */
export function AppDock() {
  const online = useOnlineStatus();
  const { canInstall, install } = usePwaInstall();
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  return (
    <div className="app-dock">
      {canInstall && (
        <button
          id="installApp"
          className="toast toast--action"
          type="button"
          onClick={() => {
            void install();
          }}
        >
          Install The Arc
        </button>
      )}

      {needRefresh && (
        <div id="updateToast" className="toast" role="status">
          <span>New revision available</span>
          <button
            type="button"
            onClick={() => {
              void updateServiceWorker(true);
            }}
          >
            Reload
          </button>
        </div>
      )}

      {!online && (
        <div id="connectionStatus" className="toast" role="status">
          Offline — reading the cached copy
        </div>
      )}
    </div>
  );
}
