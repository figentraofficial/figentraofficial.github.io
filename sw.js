/* ==========================================================================
   FIGENTRA SUPER APP — SERVICE WORKER (CACHE v2.1.0)
   ========================================================================== */

const CACHE_NAME = "figentra-superapp-v2.1.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./content.js",
  "./varnovya.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./astraguard/icon-192.png",
  "./chakravyuh/icon-192.png",
  "./intradoc/icon-192.png",
  "./intraedit.png",
  "./intragraphic.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = event.request.url;
  if (url.includes("docs.google.com") || url.includes("drive.google.com")) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
