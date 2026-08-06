/// <reference lib="webworker" />

/**
 * The Arc — service worker
 *
 * Strategy, by request type:
 *
 *   navigation   network first, cache as fallback. The reader always gets the
 *                current manifesto when they are online, and the last one they
 *                read when they are not.
 *   assets       precached by Workbox, then served cache-first. Build hashes
 *                make a revision a new URL, so no hand-edited version string.
 *
 * The worker never activates over a running page on its own. When a new one is
 * waiting, the page offers a reload and this worker skips waiting only when
 * told to — a manifesto should not change out from under someone reading it.
 */

import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';

declare const self: ServiceWorkerGlobalScope;

const RUNTIME = 'arc-runtime';
const OFFLINE_URL = new URL('offline.html', self.registration.scope).href;
const INDEX_URL = new URL('index.html', self.registration.scope).href;

precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

/* The page asks for this when the reader accepts a new revision. */
self.addEventListener('message', (event: ExtendableMessageEvent) => {
  if (event.data === 'SKIP_WAITING' || event.data === 'skip-waiting') {
    void self.skipWaiting();
  }
});

async function handleNavigation(request: Request): Promise<Response> {
  try {
    const response = await fetch(request);
    const cache = await caches.open(RUNTIME);
    void cache.put(request, response.clone());
    return response;
  } catch {
    return (
      (await caches.match(request)) ??
      (await caches.match(INDEX_URL)) ??
      (await caches.match(OFFLINE_URL)) ??
      Response.error()
    );
  }
}

self.addEventListener('fetch', (event: FetchEvent) => {
  const { request } = event;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  event.respondWith(handleNavigation(request));
});
