/* MY Tracker service worker — makes the app open instantly and work offline.
   Your financial data is NOT stored here; it lives in the app's on-device database. */
const CACHE = 'my-tracker-v5.2.1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(ASSETS.map(u => c.add(u).catch(() => null))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // exchange-rate API etc. go straight to network
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isPage) {
    // network-first (so updates arrive), fall back to cache when offline / slow
    e.respondWith(Promise.race([
      fetch(req).then(res => { if (res && res.ok) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(req, cl)); } return res; }),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000)),
    ]).catch(() => caches.match(req).then(r => r || caches.match('./index.html') || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(req, cl)); }
    return res;
  })));
});
