/* 12.0 – az új alakok bekötése: ahol eddig a régi atlasz figurája, arcképe látszott, ott az új rajz jelenik meg.
   A régi képkivágások helye alapján ismeri fel, mit kértek; így minden jelenet, átvezető és menü egyszerre vált át. */
(function (G) {
'use strict';
const F = Math.floor;
G.EvoKot = o => { /* o: {X, A, img(), E4, Kz, L2K, L3K, Lg, Mk, Ki, S(), fr(), szint()} */
  const { X, A, E4, Kz, L2K, L3K, Mk, Ki } = o, M = new Map(), R = new Map(), rajz = X.drawImage.bind(X), kulcs = (x, y) => y * 8192 + x; let be = 0;
  const vegtelen = { hatra: 'spec', ketkez: 'spec', dob: 'spec', pancel: 'lose', tocsa: 'lose', fust: 'hurt', trayi: 'idle0', ujj: 'win' };
  for (const n in A) { const r = A[n]; if (r.length > 4 && r[4]) continue; let m;
    if ((m = /^[cn]_([a-z]+)_([a-z]+\d?)$/.exec(n)) && G.EVO[m[1]]) M.set(kulcs(r[0], r[1]), { c: m[1], po: vegtelen[m[2]] || m[2], r, al: 4 });
    else if ((m = /^h_([a-z]+\d?)$/.exec(n))) M.set(kulcs(r[0], r[1]), { c: 'pek', po: vegtelen[m[1]] || m[1].replace(/^tray(\d)$/, 'run$1'), r, al: 2 });
    else if ((m = /^tu_([a-z]+)\d?$/.exec(n)) && m[1] !== 'ijed') M.set(kulcs(r[0], r[1]), { tu: m[1], r });
    else if ((m = /^pt_([a-z]+)$/.exec(n)) && G.EVOK.includes(m[1])) R.set(kulcs(r[0], r[1]), { c: m[1], r }); }
  const KP = Kz.KAR, ANIM = /^(idle|run|jump|fall|hurt|win|lose|spec|ut)/;
  const alak = (q, sx, sy, sw, sh, dx, dy, dw, dh) => { const { c, r } = q; if (!ANIM.test(q.po) || !E4.kesz(c)) return 0; const z = dw / sw, zy = dh / sh, ax = KP[c] ? KP[c].ax : r[2] / 2, g = dy + (r[3] - q.al) * zy, resz = sh < r[3] - 1;
    X.save(); if (resz) { X.beginPath(); X.rect(dx - 60 * z, dy - 40, dw + 120 * z, dh + 40); X.clip(); } const ut = /^ut(\d)/.exec(q.po); E4.alak(c, 0, ut ? 'idle0' : q.po, dx + (sx - r[0]) * z + ax * z, g, 1, zy, o.fr(), { tusiki: 1, tam: ut ? [.1, .5, .7][+ut[1]] : null }); X.restore(); return 1; };
  X.drawImage = (im, sx, sy, sw, sh, dx, dy, dw, dh) => {
    if (dh === undefined) { if (sh !== undefined) return rajz(im, sx, sy, sw, sh); return sw === undefined ? rajz(im, sx, sy) : rajz(im, sx, sy, sw, sh); }
    if (im === o.img() && !be) { const k = kulcs(sx, sy), q = M.get(k); if (q) { be = 1; let ok = 0; try { if (q.c) ok = alak(q, sx, sy, sw, sh, dx, dy, dw, dh); else if (E4.kesz('kope')) { const z = dh / sh, n = o.szint(); ok = q.tu === 'gomb' ? (X.save(), X.translate(dx + dw / 2, dy + dh / 2), E4.tusi(n, 0, dh * .6 * [1, 1.2, 1.5][n], 1, z * 1.1, 0, 'gur'), X.restore(), 1) : E4.tusi(n, dx + dw / 2, dy + dh - 1 * z, 1, z, o.fr(), q.tu === 'fut' || q.tu === 'tam' ? 'fut' : 'all'); } } finally { be = 0; } if (ok) return; }
      const p = R.get(k); if (p && sw > 44) { be = 1; const ok = E4.arc(p.c, 0, dx, dy, dw); be = 0; if (ok) return; } }
    return rajz(im, sx, sy, sw, sh, dx, dy, dw, dh); };
  /* a karok és fegyverek régi rajzolója helyett az új alak */
  { const r0 = Kz.rajz; Kz.rajz = q => { const id = q.c, m = /^x[N]?([a-z].*)$/.exec(id), c = G.EVO[id] ? id : m && G.EVO[m[1]] ? m[1] : 0, n = G.EVO[id] ? 0 : 1; if (!c || !E4.kesz(c, n)) return r0(q); if (q.muz) o.S() && o.S().muz; const t = q.bgl > 0 && q.bgm ? 1 - q.bgl / q.bgm : q.ksz > 0 ? .5 : q.sh > 0 && !/^g_(?!bag)/.test(q.gun || '') ? 1 - q.sh / 16 : null; const a0 = X.globalAlpha; E4.alak(c, n, q.ujj ? 'ujj' : q.po, q.x, q.y - (n ? 2 : c === 'pek' ? 2 : 4) * (q.z || 1), q.d || 1, q.z || 1, q.fr || 0, { tusiki: 1, tam: t }); X.globalAlpha = a0; return 1; }; }
  { const a0 = L2K.alak; L2K.alak = (c, po, x, y, d, z, fr, q) => E4.alak(c, 1, po, x, y - 2 * z, d, z, fr, { tam: q && q.sh > 0 ? 1 - q.sh / 16 : null }) || a0(c, po, x, y, d, z, fr, q); }
  { const a0 = L3K.alak, l0 = L3K.lap, k0 = L3K.kesz, PZ = { i: 'i0', r0: 'r0', r1: 'r1', r2: 'r3', r3: 'r4', j: 'j', s: 's', a: 'a1' };
    L3K.kesz = c => E4.kesz(c, 2) || k0(c);
    L3K.alak = (c, po, x, y, d, z, fr, tam) => E4.alak(c, 2, po, x, y - 2 * z, d, z, fr, { tam: tam ? Math.min(.99, tam / 18) : null }) || a0(c, po, x, y, d, z, fr, tam);
    L3K.lap = (n, x, y, d, z, szin, forg) => { if (n[0] === 'k' && n[1] === '_') { if (G.EVOP[n]) return E4.kell(n, x, y, d, z, forg); if (n === 'k_tusi') return E4.kesz('kope') ? (X.save(), X.translate(x, y - 34 * z), X.rotate(forg || 0), X.translate(0, 34 * z), E4.tusi(2, 0, 0, d, z * 1.15, 0, 'gur'), X.restore(), 1) : 0; return l0(n, x, y, d, z, szin, forg); } const i = n.lastIndexOf('_'), c = n.slice(0, i), p = PZ[n.slice(i + 1)]; if (!p || !E4.kesz(c, 2)) return l0(n, x, y, d, z, szin, forg); return E4.kocka(c, '2' + p, x, y - 2 * z, d, z, szin, forg, 0, .8); }; }
  /* a fénykörök, szárnyak, hátsó szerkezetek az új rajzok részei: a régi kiegészítők elmaradnak */
  if (o.Lg) for (const f of ['hatul', 'kor']) { const g = o.Lg[f]; if (g) o.Lg[f] = (c, ...q) => G.EVO[c] && E4.kesz(c) ? 0 : g(c, ...q); }
  if (Ki) for (const f of ['l2hatul', 'l2elol']) { const g = Ki[f]; if (g) Ki[f] = (c, ...q) => E4.kesz(c) ? 0 : g(c, ...q); }
  /* mozgó arckép: pislogás, szemöldök, száj, izzadás; minden szintnek saját arca van */
  const portre = E4.portre = (c, n, x, y, z, arc, besz, fr) => {
    let ox = 0, oy = 0; if (arc === 'ki') ox = (fr & 2) - 1; else if (arc === 'me') oy = -2; else if (arc === 'so') oy = 1 + (fr >> 4 & 1); else if (besz) oy = fr >> 3 & 1 ? -1 : 0; else oy = fr >> 5 & 1; const ou = '#1a0c06', f = G.EVOF[c] && G.EVOF[c][n];
    X.save(); X.translate(Math.round(x), Math.round(y)); X.scale(z, z); X.beginPath(); X.rect(0, 0, 52, 52); X.clip(); if (arc === 'gu' || arc === 'so') { X.translate(26, 52); X.rotate(arc === 'gu' ? -.03 : .04); X.translate(-26, -52); } E4.arc(c, n, ox, oy, 52); const p = (a, b, w, h, s) => { X.fillStyle = s; X.fillRect(a + ox, b + oy, w, h); };
    if (f) { const [lx, ly, lw, lh, rx, rw, mx, my, mw, sk, szem] = f, pis = fr % 170 < 7 || arc === 'so' && fr % 90 < 34;
      if (!szem) for (const [ex, ew, s] of [[lx, lw, 1], [rx, rw, -1]]) { if (pis) { p(ex - 1, ly - 1, ew + 1, lh + 1, sk); p(ex, ly + lh - 2, ew, 2, ou); } else if (arc === 'gu' || arc === 'so') { p(ex - 1, ly - 1, ew + 1, 3, sk); p(ex, ly + 1, ew, 1, ou); } else if (arc === 'me') { p(ex, ly - 1, ew, lh + 2, '#fff'); p(ex + (ew >> 1), ly + 2, 2, 2, ou); } if (arc === 'ke' && s < 0 || arc === 'me') { p(ex - 1, ly - 7, ew + 1, 2, ou); } }
      if (besz && (fr >> 2) % 3) { const h = arc === 'ki' ? 6 : (fr >> 2) % 3 * 2; p(mx, my - 1, mw, h + 1, '#4a140c'); if (h > 2) p(mx + 1, my - 1, mw - 2, 2, '#fff'); } else if (arc === 'me') p(mx + (mw >> 1) - 2, my - 1, 4, 5, '#4a140c');
      if (arc === 'iz') for (let i = 0; i < 2; i++) { const u = (fr + i * 34) % 68; p(i ? rx + rw + 3 : lx - 6, ly - 6 + u / 5, 2, 4, '#8adcff'); } }
    if (arc === 'ki') { X.globalAlpha *= .16; p(-2, -2, 60, 60, '#ff2a1a'); } X.restore(); };
  { const p0 = Mk.portre; Mk.portre = (c, x, y, z, a, besz, fr) => G.EVOK.includes(c) && c !== 'kope' && E4.arcKesz(c) ? portre(c, c === (o.S() || {}).ch ? o.szint() : 0, x, y, z, a, besz, fr) : p0(c, x, y, z, a, besz, fr); }
};
})(typeof window !== 'undefined' ? window : globalThis);
