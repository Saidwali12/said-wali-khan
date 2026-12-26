/* S-BOOK service worker — serve cached pages immediately, refresh in background. */
const CACHE_NAME = "sbook-pwa-v12";
const APP_FILES = [
  "./social.html",
  "./sbook-manifest.webmanifest",
  "./app-icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache the main S-BOOK page during installation so the next visit
    // can open immediately, even on a slow connection.
    await Promise.all(APP_FILES.map(async (file) => {
      try {
        const response = await fetch(file, { cache: "reload" });
        if (response && response.ok && response.status === 200) {
          await cache.put(file, response);
        }
      } catch (error) {
        console.warn("S-BOOK precache skipped:", file, error);
      }
    }));
    await self.skipWaiting();
  })());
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
    // Ignore version query strings so the same page can be served from cache.
    const cached = await cache.match(request, { ignoreSearch: true });

    const refresh = fetch(new Request(request, { cache: "no-store" }))
      .then(async (response) => {
        if (response && response.ok && response.status === 200) {
          try {
            await cache.put(request, response.clone());
          } catch (cacheError) {
            console.warn("S-BOOK background cache update skipped:", cacheError);
          }
        }
        return response;
      })
      .catch((networkError) => {
        console.warn("S-BOOK background refresh unavailable:", networkError);
        return null;
      });

    // Repeat visits render the saved page immediately; the newest copy is
    // downloaded quietly for the next visit. First visits use the network.
    if (cached) {
      event.waitUntil(refresh.then(() => undefined));
      return cached;
    }

    const response = await refresh;
    if (response) return response;

    if (request.mode === "navigate") {
      return (await cache.match("./social.html", { ignoreSearch: true })) || Response.error();
    }
    return Response.error();
  })());
});
