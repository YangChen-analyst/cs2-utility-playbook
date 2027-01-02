// CS2 天梯手册 — lightweight offline cache (registered on HTTPS only)
const CACHE = 'cs2-playbook-v80';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './assets/data/maps.js',
  './assets/data/playbooks.js',
  './assets/fonts/barlow-semi-condensed-500.woff2',
  './assets/fonts/barlow-semi-condensed-600.woff2',
  './assets/icons/app-192.png',
  './assets/icons/ancient.png',
  './assets/icons/dust2.png',
  './assets/icons/anubis.png',
  './assets/icons/mirage.png',
  './assets/icons/inferno.png',
  './assets/icons/nuke.png',
  './assets/icons/cache.png',
  './assets/icons/overpass.webp'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('cs2-playbook-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const p = url.pathname;
  const isAsset = /\/assets\/(thumbs|fonts|radars|icons)\//.test(p);
  const isCore = req.mode === 'navigate' || /\/(index\.html|manifest\.json)?$/.test(p) || /\/assets\/data\/.*\.js$/.test(p);

  if (isAsset) {
    // Cache-First for lightweight static media (thumbnails, fonts, radars, map/app icons)
    e.respondWith(
      caches.open(CACHE).then(cache =>
        cache.match(req).then(hit => hit || fetch(req).then(res => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  if (isCore) {
    // Network-First for HTML & data scripts so deploys arrive immediately while staying offline-ready
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
  }
});
