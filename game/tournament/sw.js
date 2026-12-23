/* Net nélküli működés: előbb a net, ha nincs, a tároló. Az alakok (ki mappa) verziószámmal jönnek, azok a tárolóból. */
const TAR = 'lipoti-v3-4.1.0';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const l = await caches.keys(), regi = l.some(k => k.startsWith('lipoti-apokalipszis')); await Promise.all(l.filter(k => (k.startsWith('lipoti-v3-') || k.startsWith('lipoti-apokalipszis')) && k !== TAR).map(k => caches.delete(k))); await self.clients.claim();
  /* aki még a régi, 2D-s változatot látja, annál azonnal betöltjük az újat */
  if (regi) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => 0);
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json')) return;
  e.respondWith((async () => { const c = await caches.open(TAR); if (u.pathname.endsWith('.bin.gz')) { const t = await c.match(e.request); if (t) return t; }
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (h) { const t = await c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }); if (t) return t; throw h; } })());
});
