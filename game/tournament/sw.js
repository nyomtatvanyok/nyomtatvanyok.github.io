/* Net nélküli működés: előbb a net, ha nincs, a tároló. Az alakok (ki mappa) verziószámmal jönnek, azok a tárolóból. */
const TAR = 'lipoti-v3-3.1.3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => (k.startsWith('lipoti-v3-') || k.startsWith('lipoti-apokalipszis')) && k !== TAR).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(TAR); if (u.pathname.endsWith('.bin.gz')) { const t = await c.match(e.request); if (t) return t; }
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (h) { const t = await c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }); if (t) return t; throw h; } })());
});
