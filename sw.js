/* Service worker « Pilote » : réseau d'abord, cache en secours (hors ligne).
   Ne touche qu'à ses propres caches (« pilote-… ») : les anciennes applis du même compte GitHub ne sont pas dérangées.
   À chaque nouvelle version : changer CACHE ici et PILOTE_VERSION dans index.html. */
const CACHE = 'pilote-v1';
const FICHIERS = [
  './', './index.html', './manifest.webmanifest', './icon.svg',
  './icon-192.png', './icon-512.png', './maskable-192.png', './maskable-512.png', './apple-touch-icon.png', './favicon-48.png',
  './depenses/index.html', './depenses/recuperation.html', './depenses/icon.svg', './depenses/favicon-48.png', './depenses/apple-touch-icon.png', './depenses/icon-192.png',
  './cockpit/index.html', './cockpit/logo-192.png', './cockpit/logo-512.png', './cockpit/logo.svg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS); }).catch(function () {}));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE && k.indexOf('pilote-') === 0; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (rep) {
      if (rep && rep.ok) { var copie = rep.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copie); }); }
      return rep;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); });
    })
  );
});
self.addEventListener('message', function (e) { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
