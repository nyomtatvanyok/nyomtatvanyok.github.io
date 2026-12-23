/* Net nélküli működés. A nevet minden kiadásnál léptetni kell. */
const VERZIO = 'lipoti-apokalipszis-v2.1.0';
const FAJLOK = ['./', 'index.html', 'manifest.webmanifest', 'version.json', 'ikon-192.png', 'ikon-512.png',
  't/pos.js', 't/betu.js', 't/karakterek.js', 't/szoveg.js', 't/harc.js', 't/torna.js', 't/rig.js', 't/ruha.js', 't/vegzo.js', 't/fej.js', 't/mozgas.js', 't/targy.js', 't/szinter.js', 't/rajz.js', 't/jelenet.js', 't/hang.js', 't/iranyit.js', 't/fo.js',
  't/test.png', 't/anyag.png', 't/korvonal.png', 't/bolt.png', 't/kellek.png', 't/eredeti.png', 't/betu.png', 't/arc_pek.png', 't/arc_ell.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERZIO).then(c => c.addAll(FAJLOK.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('lipoti-apokalipszis') && k !== VERZIO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('version.json')) return;
  e.respondWith(caches.open(VERZIO).then(c => c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
