// Service worker: guarda los juegos en el celular para que anden sin internet.
// Cuando cambies algún archivo, subí el número de versión para que los celulares bajen lo nuevo.
const VERSION = 'juegos-v5';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/tema.css', './assets/fredoka.woff2', './assets/lilita.woff2', './assets/voz.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png',
  './juegos/comun.js', './juegos/escudo.png',
  './juegos/toca-y-aprende.html', './juegos/burbujas.html', './juegos/goles.html',
  './juegos/arma-la-palabra.html', './juegos/trivia.html', './juegos/ajedrez.html',
  './juegos/vierte.html', './juegos/buscaminas.html', './juegos/torre-alta.html',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero lo guardado (abre al instante, aun sin internet) y en segundo plano se baja la versión nueva para la próxima vez.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
        return res;
      });
      if (hit) { net.catch(() => {}); return hit; }
      return net.catch(() => caches.match('./index.html'));
    })
  );
});
