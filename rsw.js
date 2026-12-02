/* tiny service worker: lets the parent page be installed as an app and opens it offline */
const C = 'parent-reports-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode !== 'navigate') return;
  e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(C).then(k => k.put('shell', c)).catch(() => {}); return x; })
    .catch(() => caches.match('shell').then(h => h || Response.error())));
});
