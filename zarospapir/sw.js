// Lipóti zárós papír – alkalmazás (PWA) háttérszolgáltatás.
// Mindig a weboldal legfrissebb változatát tölti (hálózat először), így az alkalmazás és a weboldal 100%-ban ugyanaz.
// A tárolt másolat csak akkor kell, ha épp nincs internet.
const TAR = 'zarospapir-v7';
const BETUK = 'zarospapir-betuk-v1';   // a Google betűtípusok (a papír kék tollas betűje is) offline is megmaradnak
const BETU_CSS = 'https://fonts.googleapis.com/css2?family=Carlito:ital,wght@0,400;0,700&family=Kalam:wght@700&family=Montserrat:wght@800&display=swap';
const ALAP = ['./', './index.html', './kep.html', './manifest.webmanifest', './ikon/ikon-192.png', './ikon/ikon-512.png'];

// ha se a szerver, se tárolt másolat nincs: barátságos magyar üzenet, magától újrapróbál
const HIBA_OLDAL = `<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zárós papír</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf6ec;color:#4a2810;font:20px/1.4 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
.d{max-width:420px;background:#fff;border:4px solid #7a3a0e;border-radius:18px;padding:24px}h1{margin:0 0 10px;font-size:24px;color:#7a3a0e}button{margin-top:16px;min-height:52px;padding:0 24px;border:0;border-radius:12px;background:#7a3a0e;color:#fff;font:700 19px system-ui}</style></head>
<body><div class="d"><h1>Egy pillanat…</h1><p>A tárhely (GitHub) most átmenetileg nem elérhető. Pár perc múlva magától újra próbálkozik.</p><button onclick="location.reload()">Újrapróbálom most</button></div>
<script>setTimeout(()=>location.reload(),30000)</script></body></html>`;

async function betukElore() {   // telepítéskor a betűtípusokat is letöltjük, hogy offline is szép legyen a felület és a papír
  try {
    const c = await caches.open(BETUK);
    const v = await fetch(BETU_CSS, { mode: 'cors' }); if (!v.ok) return;
    await c.put(BETU_CSS, v.clone());
    const css = await v.text();
    const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
    await Promise.all(urls.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => {})));
  } catch (e) {}
}
self.addEventListener('install', e => {
  e.waitUntil(Promise.all([caches.open(TAR).then(c => c.addAll(ALAP)).catch(() => {}), betukElore()]).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== TAR && n !== BETUK).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const k = e.request;
  if (k.method !== 'GET') return;
  const u = new URL(k.url);
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {   // betűtípus: tárolt először, háttérben frissít
    e.respondWith(caches.open(BETUK).then(async c => {
      const t = await c.match(k);
      const friss = fetch(k).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(k, r.clone()); return r; }).catch(() => null);
      return t || (await friss) || Response.error();
    }));
    return;
  }
  if (u.origin !== location.origin) return;   // a Google (súgók, archívum) kérései érintetlenül mennek
  // bolthoz rögzített link (QR-kód): /zarospapir/<bolt-rövid-neve> → /zarospapir/?bolt=<bolt-rövid-neve>
  const boltUt = k.mode === 'navigate' && /^\/zarospapir\/([a-z0-9-]+)\/?$/.exec(u.pathname);
  if (boltUt && boltUt[1] !== 'ikon') { e.respondWith(Response.redirect(u.origin + '/zarospapir/?bolt=' + boltUt[1], 302)); return; }
  e.respondWith((async () => {
    try {
      // Az oldal megnyitásakor is mindig a szerver legfrissebb változata jön (a böngésző 10 perces tárolója nélkül).
      // A navigációs kérésnek nem lehet beállítást adni, ezért ugyanarra a címre új, tárolót kerülő kérést küldünk.
      let v;
      if (k.mode === 'navigate') { try { v = await fetch(new Request(k.url, { cache: 'no-store', credentials: 'same-origin', redirect: 'follow' })); } catch (e) { v = await fetch(k); } }
      else v = await fetch(k, { cache: 'no-store' });
      if (v && v.ok && !u.searchParams.has('_')) {   // a változat-ellenőrző kérést nem tároljuk
        const kulcs = k.mode === 'navigate' ? new Request(u.origin + u.pathname) : k;
        const c = await caches.open(TAR); c.put(kulcs, v.clone()).catch(() => {});
      }
      if (v && v.status >= 500) throw new Error('szerverhiba');   // a GitHub hibaoldala helyett a tárolt (működő) változat jön
      return v;
    } catch (err) {
      const c = await caches.open(TAR);
      const tarolt = (await c.match(k, { ignoreSearch: true })) || (k.mode === 'navigate' ? await c.match('./index.html') || await c.match('./') : undefined);
      if (tarolt) return tarolt;
      if (k.mode === 'navigate') return new Response(HIBA_OLDAL, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      return Response.error();
    }
  })());
});

// Háttér-szinkron (Android/Chrome): ha a zárás internet nélkül készült, az alkalmazás bezárása után is
// feltöltődik az archívumba, amint a telefon újra internetre kerül.
function kimenoDb() {
  return new Promise((ok, hiba) => {
    const r = indexedDB.open('zarospapir-kimeno', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('z', { keyPath: 'id', autoIncrement: true });
    r.onsuccess = () => ok(r.result); r.onerror = () => hiba(r.error);
  });
}
function kimenoTx(db, mod, fn) {
  return new Promise((ok, hiba) => { const t = db.transaction('z', mod); const q = fn(t.objectStore('z')); t.oncomplete = () => ok(q && q.result); t.onerror = () => hiba(t.error); });
}
async function kimenoKuldSW() {
  const db = await kimenoDb();
  const lista = (await kimenoTx(db, 'readonly', st => st.getAll())) || [];
  let hiba = false;
  for (const x of lista) {
    if (!x.api) continue;
    if (x.hibas && Date.now() - (x.hibasIdo || 0) < 30 * 60000) continue;   // a szerver elutasította: félóránként próbáljuk újra
    try {
      const v = await fetch(x.api, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'zarasArchiv', key: '', payload: x.adat }) });
      const j = await v.json();
      if (j && j.ok) await kimenoTx(db, 'readwrite', st => st.delete(x.id));
      else if (j && j.code === 'BAD') await kimenoTx(db, 'readwrite', st => st.put(Object.assign({}, x, { hibas: String(j.error || 'A szerver nem fogadta el.'), hibasIdo: Date.now() })));   // nem dobjuk el csendben
      else hiba = true;
    } catch (e) { hiba = true; }
  }
  (await self.clients.matchAll()).forEach(c => c.postMessage({ kimeno: true }));
  if (hiba) throw new Error('később újra');   // a rendszer később újrapróbálja
}
self.addEventListener('sync', e => { if (e.tag === 'kimeno') e.waitUntil(kimenoKuldSW()); });
