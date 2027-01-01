const CACHE_NAME = 'varnovya-chakravyuh-v40';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './data.js',
  './packs/heroes-pack.js',
  './packs/weapons-pack.js',
  './packs/worlds-vehicles-pack.js',
  './audio.js',
  './world3d.js',
  './gameplay.js',
  './extras.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' }))))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.includes('/chars/') || url.pathname.endsWith('.png') || url.hostname.includes('jsdelivr')) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.status === 200) { const cp = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, cp)); }
        return res;
      }).catch(() => cached))
    );
    return;
  }
  event.respondWith(
    fetch(new Request(req.url, { cache: 'no-cache' }))
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) { const cp = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, cp)); }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
