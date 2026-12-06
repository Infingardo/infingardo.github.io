// Cache versionata: cambiare il numero a ogni modifica di struttura (file precaricati).
const CACHE = 'pwa-dashboard-v2';
const PRECACHE = [
  './',
  './index.html',
  './apps.js',
  './app.js',
  './manifest.json',
  './android-chrome-192x192.png',
  './android-chrome-512x512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  // Elimina le cache precedenti della dashboard (pwa-dashboard-v1 e le vecchie dashboard-*).
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => (key.startsWith('pwa-dashboard-') || key.startsWith('dashboard-')) && key !== CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Network-first per pagina, elenco e script: una modifica all'elenco appare subito
// se online; offline si usa l'ultima copia valida. Solo risposte ok finiscono in cache.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;
  if (!url.pathname.startsWith('/dashboard/')) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then(cached => cached || (request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
