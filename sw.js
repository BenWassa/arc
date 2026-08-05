/* ==========================================================================
   The Arc — service worker

   Strategy, by request type:

     navigation   network first, cache as fallback. The reader always gets the
                  current manifesto when they are online, and the last one they
                  read when they are not.
     assets       stale-while-revalidate. Instant from cache, refreshed in the
                  background, so a deployed revision lands on the next visit
                  instead of waiting for a hand-edited version string.

   The worker never activates over a running page on its own. When a new one is
   waiting, the page offers a reload and this worker skips waiting only when
   told to — a manifesto should not change out from under someone reading it.
   ========================================================================== */

const VERSION = 'arc-v3';
const STATIC = `${VERSION}-static`;
const RUNTIME = `${VERSION}-runtime`;

const absolute = (path) => new URL(path, self.registration.scope).href;

/* Without these the app is not usable offline. */
const CORE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './offline.html',
  './manifest.webmanifest',
  './fonts/literata-latin-var.woff2',
  './fonts/plex-mono-latin-500.woff2'
].map(absolute);

/* Wanted, but not worth failing an install over. */
const EXTRAS = [
  './icon.svg',
  './fonts/literata-latin-italic-var.woff2',
  './fonts/plex-mono-latin-400.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
].map(absolute);

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC);
      await cache.addAll(CORE);
      await Promise.allSettled(EXTRAS.map((url) => cache.add(url)));
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => !key.startsWith(VERSION)).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

/* The page asks for this when the reader accepts a new revision. */
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

async function handleNavigation(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(RUNTIME);
    cache.put(request, response.clone());
    return response;
  } catch {
    return (
      (await caches.match(request)) ||
      (await caches.match(absolute('./index.html'))) ||
      (await caches.match(absolute('./offline.html'))) ||
      Response.error()
    );
  }
}

async function handleAsset(request) {
  const cached = await caches.match(request);

  const network = fetch(request)
    .then((response) => {
      if (response.ok) {
        caches.open(RUNTIME).then((cache) => cache.put(request, response.clone()));
      }
      return response;
    })
    .catch(() => cached);

  return cached || network;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (new URL(request.url).origin === location.origin) {
    event.respondWith(handleAsset(request));
  }
});
