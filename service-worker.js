const CACHE_NAME = 'saidwali-main-app-v4';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './said.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('saidwali-main-app-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // لومړی تازه نسخه واخله؛ که انټرنېټ نه وي، خوندي شوې نسخه وښیه.
  event.respondWith(
    fetch(request, { cache: 'no-store' })
      .then(async (response) => {
        if (response && response.ok && response.status === 200) {
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          } catch (cacheError) {
            // د Cache ناکامي دې د پاڼې اصلي ځواب او نور فعالیتونه نه خرابوي.
          }
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          return (await caches.match('./index.html')) || Response.error();
        }
        return Response.error();
      })
  );
});