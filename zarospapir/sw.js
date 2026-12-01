// Lipóti zárós papír – alkalmazás (PWA) háttérszolgáltatás.
// Mindig a weboldal legfrissebb változatát tölti (hálózat először), így az alkalmazás és a weboldal 100%-ban ugyanaz.
// A tárolt másolat csak akkor kell, ha épp nincs internet.
const TAR = 'zarospapir-v3';
const ALAP = ['./', './index.html', './kep.html', './manifest.webmanifest', './ikon/ikon-192.png', './ikon/ikon-512.png'];

// ha se a szerver, se tárolt másolat nincs: barátságos magyar üzenet, magától újrapróbál
const HIBA_OLDAL = `<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zárós papír</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf6ec;color:#4a2810;font:20px/1.4 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
.d{max-width:420px;background:#fff;border:4px solid #7a3a0e;border-radius:18px;padding:24px}h1{margin:0 0 10px;font-size:24px;color:#7a3a0e}button{margin-top:16px;min-height:52px;padding:0 24px;border:0;border-radius:12px;background:#7a3a0e;color:#fff;font:700 19px system-ui}</style></head>
<body><div class="d"><h1>Egy pillanat…</h1><p>A tárhely (GitHub) most átmenetileg nem elérhető. Pár perc múlva magától újra próbálkozik.</p><button onclick="location.reload()">Újrapróbálom most</button></div>
<script>setTimeout(()=>location.reload(),30000)</script></body></html>`;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(TAR).then(c => c.addAll(ALAP)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== TAR).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const k = e.request;
  if (k.method !== 'GET') return;
  const u = new URL(k.url);
  if (u.origin !== location.origin) return;   // a Google (súgók, archívum) kérései érintetlenül mennek
  e.respondWith((async () => {
    try {
      const v = k.mode === 'navigate' ? await fetch(k) : await fetch(k, { cache: 'no-store' });   // Safari-ban a navigációs kérés nem kaphat beállítást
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
