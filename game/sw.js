// Lipóti Bakery Adventure – offline működés. Új kiadásnál a VERZIO értékét, a main.js VERSION értékét és a version.json fájlt kell növelni.
const VERZIO = 'lipoti-game-v11.0.0';
const FAJLOK = ['./', './index.html', './atlas.js', './core.js', './enemies.js', './bosses.js', './bosses4.js', './los.js', './levels.js', './levels3.js', './levels4.js', './content.js', './content4.js', './legenda.js', './mitikus.js', './uzem.js', './parbeszed.js', './uzemszov.js', './mitkep.js', './uzemkep.js', './birodalom.js', './birszov.js', './birkep.js', './fegyver.js', './kopetusi.js', './kieges.js', './kiegszov.js', './ujbir.js', './lisan.js', './terulet.js', './szint2.js', './bolt.js', './kiegkep.js', './l2lap.js', './atalltlap.js', './atallt.js', './egyedi.js', './parbaj.js', './l3lap.js', './szint3.js', './l3.png', './terkep10.js', './felulet10.js', './pekmenu.js', './fira.woff', './l2b.png', './kepek/pekseg.webp', './l2rajz.js', './menu.js', './l2.png', './online.js', './audio.js', './bg.js', './bg3.js', './bg4.js', './bg5.js', './main.js', './atlas.png', './los.png', './los_kez.png', './manifest.webmanifest', './icons/pp-192.png', './icons/pp-512.png', './icons/pp-apple.png', './icons/pp-mask-192.png', './icons/pp-mask-512.png'];
const tolt = async () => { const c = await caches.open(VERZIO); await c.addAll(FAJLOK.map(u => new Request(u, { cache: 'reload' }))); };
// az új kiadás letöltés után megvárja, hogy a játékos a játékban jóváhagyja; csak a verziófigyelő nélküli régi kiadásokat (1.0, 3.0) váltja azonnal
self.addEventListener('install', e => e.waitUntil(tolt().then(() => caches.keys()).then(k => { if (k.includes('lipoti-game-v1') || k.includes('lipoti-game-v3')) return self.skipWaiting(); })));
// csak a játék saját régi tárolóit töröljük, a webhely többi alkalmazásáét nem
self.addEventListener('activate', e => e.waitUntil((async () => {
  const k = await caches.keys(), regi = k.includes('lipoti-game-v1');
  await Promise.all(k.filter(n => n.startsWith('lipoti-game-') && n !== VERZIO).map(n => caches.delete(n))); await self.clients.claim();
  // az 1.0 még nem tudta magát újratölteni: helyette a háttérszolgáltatás tölti be az új változatot
  if (regi) for (const a of await self.clients.matchAll({ type: 'window' })) a.navigate(a.url).catch(() => {});
})()));
// a webhely másik alkalmazása kiürítheti a közös tárolót: indításkor ellenőrizzük és pótoljuk
self.addEventListener('message', e => { if (e.data === 'frissites') self.skipWaiting(); if (e.data === 'ellenoriz') e.waitUntil((async () => { const c = await caches.open(VERZIO); if ((await c.keys()).length < FAJLOK.length) await tolt(); })().catch(() => {})); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.zip') || u.pathname.endsWith('/version.json')) return;
  if (u.pathname.startsWith(new URL('./tournament/', self.registration.scope).pathname)) return; // a másik játéknak saját háttérszolgáltatása van
  e.respondWith((async () => { const c = await caches.open(VERZIO); const t = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await c.match('./index.html') : null); return t || fetch(e.request); })());
});
