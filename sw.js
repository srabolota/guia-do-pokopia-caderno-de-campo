const CACHE_NAME = 'guia-pokopia-shell-v50';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './guia-pokopia-icon-192.png',
  './guia-pokopia-icon-512.png',
  './guia-pokopia-icon-48.png',
  './tangrowth-professor.png',
  './habitat-requirements-en.json',
  './avatar-mudkip.png',
  './avatar-gengar.png',
  './avatar-ditto.png',
  './avatar-pikachu.png',
  './avatar-charmander.png',
  './avatar-bulbasaur.png',
  './avatar-squirtle.png',
  './avatar-eevee.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => (key.startsWith('pokodex-shell-') || key.startsWith('guia-pokopia-shell-')) && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(async () => (await caches.match('./index.html')) || (await caches.match('./')))
    );
    return;
  }

  const url = new URL(request.url);
  if (url.pathname.endsWith('/manifest.json') || /\/icon-(192|512)\.png$/.test(url.pathname)) {
    event.respondWith(caches.match(request).then((cached) => cached || fetch(request)));
  }
});
