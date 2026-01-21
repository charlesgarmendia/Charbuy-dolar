const CACHE_NAME = 'charbuy-v1';
const ASSETS = [
  './',
  'index.html',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('googlesyndication') || e.request.url.includes('pagead')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});






