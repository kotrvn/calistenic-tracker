const prefix = `ritm:${self.registration.scope}:`;
const cacheName = `${prefix}v1`;
const files = [
  './', './index.html', './style.css', './app.js', './exercises.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch.png',
  './images/technique/pull-up-01-hang.jpg',
  './images/technique/pull-up-02-transition.jpg',
  './images/technique/pull-up-03-top.jpg',
  './images/technique/dip-01-bent-arms.jpg',
  './images/technique/goblet-squat-01-standing.jpg',
  './images/technique/goblet-squat-02-descent.jpg',
  './images/technique/goblet-squat-03-bottom.jpg',
  './images/technique/inverted-row-01-top.jpg',
  './images/technique/push-up-01-plank.jpg',
  './images/technique/kettlebell-push-up-01-plank.jpg',
  './images/technique/kettlebell-push-up-02-descent.jpg',
  './images/technique/kettlebell-push-up-03-bottom.jpg',
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll(files.map((file) => new Request(file, { cache: 'reload' })))));
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match('./index.html') || fetch(event.request);
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(event.request) || fetch(event.request);
  })());
});
