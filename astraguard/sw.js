const CACHE_NAME = 'varnovya-astraguard-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './game-data.js',
  './sound-engine.js',
  './game-engine.js',
  './heroes/veer.jpg',
  './heroes/raktkaal.jpg',
  './heroes/garud.jpg',
  './heroes/blueshadow.jpg',
  './heroes/turtle.jpg',
  './heroes/crow.jpg',
  './heroes/chinta.jpg',
  './heroes/flygirl.jpg',
  './heroes/mwosa.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isLocal = url.origin === self.location.origin;
  const isThreeCdn =
    url.hostname.includes('unpkg.com') ||
    url.hostname.includes('cdnjs.cloudflare.com') ||
    url.hostname.includes('cdn.jsdelivr.net');

  if (!isLocal && !isThreeCdn) return;

  event.respondWith(
    fetch(isLocal ? new Request(event.request.url, { cache: 'no-cache' }) : event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          return isLocal ? caches.match('./index.html') : undefined;
        })
      )
  );
});
