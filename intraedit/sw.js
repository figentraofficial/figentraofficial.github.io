const CACHE_NAME = 'intraedit-cache-v18';
const CORE_FILES = [
  './',
  './index.html',
  './manifest.json',
  './packs/core-upgrade.js',
  './packs/fonts-text-pack.js',
  './packs/fx-filters-pack.js',
  './packs/transitions-anim-pack.js',
  './packs/security-tech-pack.js',
  './packs/audio-sfx-pack.js',
  './packs/shapes-templates-pack.js',
  './packs/backgrounds-pack.js',
  './packs/elements-pack-1.js',
  './packs/maps-pack.js',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_FILES.map((file) =>
          cache.add(new Request(file, { cache: 'reload' }))
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.headers.has('range')) return;

  const url = new URL(event.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isSameOrigin = url.origin === self.location.origin;
  const isFontCdn =
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';

  if (!isSameOrigin && !isFontCdn) return;

  const req = isSameOrigin
    ? new Request(event.request.url, { cache: 'no-cache' })
    : event.request;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          return isSameOrigin ? caches.match('./index.html') : undefined;
        })
      )
  );
});
