// Network first, so a new push shows up right away. The cache is only for playing offline.
const CACHE = 'sole-mates-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./')).then(r => r || Response.error()))
  );
});
