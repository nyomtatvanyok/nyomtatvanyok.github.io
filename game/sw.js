// Lipóti Bakery Adventure – offline működés. Új kiadásnál a VERZIO értékét kell növelni.
const VERZIO = 'lipoti-game-v3';
const FAJLOK = ['./', './index.html', './atlas.js', './core.js', './enemies.js', './bosses.js', './levels.js', './levels3.js', './content.js', './online.js', './audio.js', './bg.js', './bg3.js', './main.js', './atlas.png', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/maskable-192.png', './icons/maskable-512.png'];
const tolt = async () => { const c = await caches.open(VERZIO); await c.addAll(FAJLOK.map(u => new Request(u, { cache: 'reload' }))); };
self.addEventListener('install', e => e.waitUntil(tolt().then(() => self.skipWaiting())));
// csak a játék saját régi tárolóit töröljük, a webhely többi alkalmazásáét nem
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('lipoti-game-') && n !== VERZIO).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// a webhely másik alkalmazása kiürítheti a közös tárolót: indításkor ellenőrizzük és pótoljuk
self.addEventListener('message', e => { if (e.data === 'ellenoriz') e.waitUntil((async () => { const c = await caches.open(VERZIO); if ((await c.keys()).length < FAJLOK.length) await tolt(); })().catch(() => {})); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.zip')) return;
  e.respondWith((async () => { const c = await caches.open(VERZIO); const t = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await c.match('./index.html') : null); return t || fetch(e.request); })());
});
