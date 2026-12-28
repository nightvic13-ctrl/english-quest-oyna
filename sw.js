/* Önce ağ, internet yoksa saklanan kopya. */
const C = 'english-quest-722ac6af72f8';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'simge-180.png', 'simge-192.png', 'simge-512.png', 'oyun-722ac6af72f8.bin'].map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('english-quest-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  /* şifreli oyun dosyasının adı içeriğiyle değişir: saklanan kopya varsa yeniden indirme */
  if (e.request.url.endsWith('.bin')) return e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
