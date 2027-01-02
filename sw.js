/* أزياء فيردا — عامل الخدمة للتخزين المؤقت والعمل دون اتصال */
const CACHE_NAME = 'verda-store-v5';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/styles.css',
  './assets/css/admin.css',
  './assets/fonts/fonts.css',
  './assets/js/data.js',
  './assets/js/ui.js',
  './assets/js/views.js',
  './assets/js/admin.js',
  './assets/js/main.js',
  './assets/js/cloud.js',
  './assets/favicon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/placeholder.svg',
  './assets/p_5225265cb5da4054b44e.jpg',
  './assets/p_835f71c2032943128d28.jpg',
  './assets/p_9a58d5dd8b7e4d36b311.jpg',
  './assets/p1.jpg',
  './assets/p2.jpg',
  './assets/p3.jpg',
  './assets/p4.jpg',
  './assets/p6.jpg',
  './assets/p11.jpg',
  './assets/p12.jpg',
  './assets/p13.jpg',
  './assets/p14.jpg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS).catch(function () {
        // Add individually so a single missing asset never blocks SW installation
        return Promise.all(CORE_ASSETS.map(function (url) {
          return cache.add(url).catch(function () {});
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // Never cache catalog.json here — network-first ensures published updates reach visitors
  if (url.pathname.indexOf('catalog.json') !== -1) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put('./index.html', copy); });
          return res;
        })
        .catch(function () {
          return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
        })
    );
    return;
  }

  // Network-first for code, styles and images so updates/replaced photos show immediately when online,
  // with cached fallback for offline browsing.
  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (cached) {
        return cached || Response.error();
      });
    })
  );
});
