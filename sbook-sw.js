/* S-BOOK service worker — network-first to prevent stale social page assets. */
const CACHE_NAME = "sbook-pwa-v9";
const APP_FILES = [
  "./social.html",
  "./sbook-manifest.webmanifest",
  "./app-icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith("sbook-pwa-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      // Always try the latest GitHub Pages copy first; do not reuse the browser HTTP cache.
      const freshRequest = new Request(request, { cache: "no-store" });
      const response = await fetch(freshRequest);
      if (response && response.ok && response.status === 200) {
        try { await cache.put(request, response.clone()); }
        catch (cacheError) { console.warn("S-BOOK cache update skipped:", cacheError); }
      }
      return response;
    } catch (networkError) {
      const cached = await cache.match(request) || await caches.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") {
        return (await cache.match("./social.html")) || Response.error();
      }
      return Response.error();
    }
  })());
});
