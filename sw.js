/* ==========================================================================
   FIGENTRA SUPER APP — SERVICE WORKER (sw.js)
   Play Store TWA Ready • Live Sheet Sync • Safe Sub-App Isolation
   ========================================================================== */

const SHELL_CACHE = 'figentra-shell-v1';
const DATA_CACHE = 'figentra-data-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './content.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './main.png',
  './varnovya.png'
];

// Keep all 5 sub-apps completely isolated so their own SWs work cleanly
const SUB_APP_PREFIXES = [
  '/astraguard/',
  '/chakravyuh/',
  '/intradoc/',
  '/intraedit/',
  '/intragraphic/'
];

function createOfflineResponse() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FIGENTRA — Offline Mode</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: #070a12;
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      text-align: center;
    }
    .box {
      max-width: 380px;
      width: 100%;
      background: #101626;
      border: 1px solid #222d46;
      border-radius: 20px;
      padding: 28px 22px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
    }
    .badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.32);
      padding: 4px 12px;
      border-radius: 999px;
      margin-bottom: 14px;
    }
    h1 { font-size: 22px; font-weight: 900; margin-bottom: 8px; }
    p { font-size: 14px; color: #94a3b8; line-height: 1.55; margin-bottom: 20px; }
    button {
      width: 100%;
      padding: 12px 16px;
      border: none;
      border-radius: 12px;
      background: #38bdf8;
      color: #041624;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="box">
    <div class="badge">FIGENTRA OFFLINE</div>
    <h1>No Internet Connection</h1>
    <p>Reconnect to mobile data or Wi-Fi to load the latest AI prompts, editing materials, store picks, and Varnovya comics.</p>
    <button type="button" onclick="window.location.reload()">Try Again</button>
  </div>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

/* ==================== INSTALL ==================== */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

/* ==================== ACTIVATE ==================== */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== SHELL_CACHE && key !== DATA_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* ==================== FETCH STRATEGY ==================== */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 1. Google Sheets live data: Network-first, cache fallback when offline
  if (url.hostname === 'docs.google.com' && url.pathname.includes('/gviz/tq')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(DATA_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // 2. Skip all other external domains (Drive downloads, YouTube, Socials)
  if (url.origin !== self.location.origin) return;

  // 3. Do not interfere with sub-app folders
  if (SUB_APP_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
    return;
  }

  // 4. Page Navigations: Network-first -> Cache -> Branded Offline Page
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const exact = await caches.match(req);
          if (exact) return exact;
          const home = await caches.match('./index.html');
          if (home) return home;
          return createOfflineResponse();
        })
    );
    return;
  }

  // 5. Core code files (JS/JSON/CSS/HTML): Network-first so GitHub updates show instantly
  if (/\.(html|js|json|css)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // 6. Local Images & Icons: Stale-While-Revalidate for instant speed
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
