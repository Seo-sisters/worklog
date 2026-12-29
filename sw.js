/* WorkLog 1.8.0: 화면 파일을 보관해 두었다가 인터넷이 안 될 때 씁니다. 늘 최신 파일을 먼저 받습니다. */
const CACHE = 'worklog-1.8.0';
const SHELL = ['./', 'index.html', 'mini/', 'config.js', 'manifest.webmanifest', 'mini/manifest.webmanifest', 'icons/icon-192.png', 'icons/mini-icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })));
});
