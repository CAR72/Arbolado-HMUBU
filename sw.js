// Guarda la app en el móvil para que funcione sin cobertura.
// Al publicar una versión nueva, sube el número de VERSION.
const VERSION = "qtra-v3.8";
const FILES = [
  "./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png",
  "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/ibm-plex-mono-latin-500-normal.woff2",
  "lib/leaflet.js", "lib/leaflet.css"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Red primero para la página (así llegan las actualizaciones); caché si no hay cobertura.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Las teselas del IGN y otros recursos externos van directos a la red, sin pasar por la caché.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  const isPage = e.request.mode === "navigate";
  if (isPage) {
    e.respondWith(fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); return r; })
      .catch(() => caches.match("index.html")));
  } else {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
  }
});
