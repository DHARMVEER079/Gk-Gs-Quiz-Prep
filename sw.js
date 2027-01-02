// Offline PWA Service Worker for Complete GS — Topic-Wise Test Hub
const CACHE_NAME = "complete-gs-pwa-v4";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./data/gs-index.js",
  "./manifest.json?v=4",
  "./icon.svg",
  "./icon-gs-192.png",
  "./icon-gs-512.png",
  "./icon-gs-maskable-192.png",
  "./icon-gs-maskable-512.png"
];
const QUIZ_ASSETS = [
  "./data/quizzes/modern-history-advent.js",
  "./data/quizzes/modern-history-socio.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith("complete-gs-pwa-") && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
    const cache = await caches.open(CACHE_NAME);
    for (let i = 0; i < QUIZ_ASSETS.length; i += 8) {
      const batch = QUIZ_ASSETS.slice(i, i + 8);
      await Promise.allSettled(batch.map(async (url) => {
        const hit = await cache.match(url);
        if (!hit) {
          const resp = await fetch(url);
          if (resp && resp.ok) await cache.put(url, resp);
        }
      }));
    }
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).then((resp) => {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put("./index.html", clone));
        return resp;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Network-first for manifest & icons so mobile WebAPK installs always pull fresh icons
  if (reqUrl.pathname.endsWith("manifest.json") || /\.(png|svg)$/i.test(reqUrl.pathname)) {
    event.respondWith(
      fetch(event.request).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
