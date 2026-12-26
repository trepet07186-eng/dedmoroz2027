const CACHE_NAME = 'dedmoroz2027-v12';
const ASSETS = ['./', './index.html', './russia-data.js', './maplibre-gl.js', './maplibre-gl.css', './manifest.json', './icon-192.png', './icon-512.png', './ny1.mp3', './ny2.mp3', './xmas1.mp3'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});











