/* 12.0 – a 108 karakterforma rajzolója: minden szint külön kidolgozott alak, saját mozgással (evo/*.png, evolap.js).
   Egy rajzi képpont fél játékképpont. A képek igény szerint töltődnek; amíg nincsenek meg, a régi rajz látszik. */
(function (G) {
'use strict';
const F = Math.floor, { sin, cos, PI, min, max, abs, round } = Math;
G.EvoKep = api => {
  const { X, A } = api, M = {}, I = {}, FEST = {}, SOR = [], NAGY = 12; let ido = 0;
  /* járás: [lépés üteme, nyugalmi ütem]; nehéz alak lassan, könnyű gyorsan */
  const JAR = { gabor: [1, .8], bnorbi: [1.1, 1.2], nnorbi: [.9, .8], joci: [1.1, 1], pek: [1, .9], magus: [.85, .7], lipot: [.75, .6], teknos: [.6, .45], sheriff: [1, .8], elek: [1, .9], helyettes: [.9, .8], rkeeper: [1.1, 1.5], hos: [1.1, 1.3], exec: [.85, .7], szabi: [.8, .6], sun: [1, .7], foldes: [.85, .7], hajdu: [1.15, 1], ragcsi: [1.2, .7], lama: [.7, .5], croass: [1, .9], akcio: [1.35, 1.5], suni: [.95, .9], kope: [1.35, 1.4], los: [.95, 1.1], nav: [.95, .8], sanyi: [1, 1], uzemv: [1, .9], eger: [1.2, 1.2], keny: [1.1, 1.3], gomboc: [1.1, 1], oskov: [1, 1.2], kim: [.9, .9], sztal: [.85, .8], mao: [.8, .7], lisan: [1.15, .8] };
  const LASSU = [1, .88, .72];
  const kepT = n => { let k = I[n]; if (!k) { k = I[n] = new Image(); k.jo = 0; k.onload = () => { k.jo = 1; }; k.onerror = () => { k.hiba = 1; setTimeout(() => { if (I[n] === k) delete I[n]; }, 4000); }; k.src = 'evo/' + n + '.png'; } return k; };
  const arcok = kepT('arc'), kell = kepT('kellek');
  /* a kép készen van-e; közben betölti, a rég nem használtakat elengedi. Nagy tömegnél (stáblista) a kis közös lap elég */
  const tomeg = kepT('tomeg'), mikor = {}; let most = 0;
  M.van = c => I[c] && I[c].jo ? 1 : 0;
  M.kesz = (c, n) => { if (!G.EVO[c]) return 0; const t = performance.now(); mikor[c] = t; if (!I[c]) { most = 0; for (const k in mikor) if (t - mikor[k] < 400) most++; if (most <= 9) { kepT(c); SOR.push(c); if (SOR.length > NAGY) { SOR.sort((a, b) => mikor[a] - mikor[b]); const r = SOR[0]; if (t - mikor[r] > 1000) { SOR.shift(); delete I[r]; for (const k in FEST) if (k.startsWith(r + '|')) delete FEST[k]; } } } } return M.van(c) || (!n && tomeg.jo ? 1 : 0); };
  M.elo = c => { if (G.EVO[c]) M.kesz(c); };
  const festett = (c, n, k, a) => { const id = c + '|' + n + k + a; if (FEST[id]) return FEST[id]; const r = G.EVO[c][n], v = document.createElement('canvas'); v.width = r[2]; v.height = r[3]; const q = v.getContext('2d'); q.drawImage(I[c], r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = a; q.fillStyle = k; q.fillRect(0, 0, r[2], r[3]); return FEST[id] = v; };
  /* egy kocka: x közép, y talaj */
  M.kocka = (c, n, x, y, d, z, szin, forg, le, a) => {
    let r = G.EVO[c] && G.EVO[c][n], K9 = I[c]; if (!r || !M.kesz(c, +n[0])) return 0; if (!M.van(c)) { const q = n.slice(1); r = G.EVOT[c][q] || G.EVOT[c][/^r[1-3]|^q/.test(q) ? 'r3' : q[0] === 'r' ? 'r0' : q[0] === 'a' ? 's' : 'i0']; K9 = tomeg; szin = 0; } const s = z * .5; X.save(); X.translate(round(x * 2) / 2, round(y * 2) / 2); if (forg) { X.translate(0, -r[3] * s * .5); X.rotate(forg); X.translate(0, r[3] * s * .5); } X.scale(d * s, s);
    if (szin) X.drawImage(festett(c, n, szin, a || .8), r[4], r[5]);
    else if (le) { /* lélegzés: a felsőtest süllyed, a láb áll */ const v = max(10, r[3] - F(r[3] * .24)), l = r[3] - v; X.drawImage(K9, r[0], r[1] + v, r[2], l, r[4], r[5] + v, r[2], l); X.drawImage(K9, r[0], r[1], r[2], v, r[4], r[5] + le, r[2], v); }
    else X.drawImage(K9, r[0], r[1], r[2], r[3], r[4], r[5], r[2], r[3]); X.restore(); return 1; };
  M.magas = (c, n) => { const r = G.EVO[c] && G.EVO[c][n + 'i0']; return r ? -r[5] / 2 : 50; };
  M.szeles = (c, n) => { const r = G.EVO[c] && G.EVO[c][n + 'i0']; return r ? [r[4] / 2, (r[4] + r[2]) / 2] : [-20, 20]; };
  /* mozdulat neve a régi nevekből; o: {ph: lépésfázis 0..6, tam: 0..1 ütés, sp: különleges ideje} */
  const valaszt = (c, n, po, fr, o) => {
    if (o.tam !== undefined && o.tam !== null) return [o.tam < .26 ? 'a0' : o.tam < .8 ? 'a1' : 'i1', 0];
    const J = JAR[c] || [1, 1], t = fr * J[1] * LASSU[n];
    if (/^run/.test(po)) { const p = o.ph !== undefined ? o.ph * J[0] * LASSU[n] * (n ? 1.15 : 1.3) : fr / 6 * J[0] * LASSU[n]; return ['r' + (F(p) % 6 + 6) % 6, 0]; }
    if (po === 'jump' || po === 'fall') return ['j', 0]; if (po === 'hurt') return ['h', 0]; if (po === 'lose' || po === 'pancel') return ['l', 0]; if (po === 'win') return [F(fr / 22) % 3 === 2 ? 'i1' : 'w', 0];
    if (/spec|hatra|ketkez/.test(po)) return ['s', 0]; if (po === 'ujj') return ['w', 0]; const k = (t % 84) / 84; return ['i0', k > .5 ? (k > .62 && k < .88 ? 2 : 1) : 0]; };
  /* c: karakter, n: szint 0..2 */
  M.alak = (c, n, po, x, y, d, z, fr, o) => {
    o = o || {}; if (!M.kesz(c, n)) return 0; po = String(po || 'idle0').replace(/^h_/, ''); let [p, le] = valaszt(c, n, po, fr, o); if (p === 'a1' && (o.fut || o.ugr)) p = o.ugr ? 'q3' : 'q' + (F((o.ph || 0) * (JAR[c] || [1])[0] * LASSU[n] * (n ? 1.15 : 1.3) / 2) % 3 + 3) % 3; else if (p !== 'a1' && o.tam != null && o.fut) p = valaszt(c, n, 'run', fr, { ph: o.ph })[0]; const r = G.EVO[c][n + p]; if (!r) return 0; let forg = 0; if (po === 'fall') forg = .05 * d;
    if (c === 'kope' && !o.tusiki) M.tusi(n, x - d * [30, 14, 44][n] * z, y - (n === 1 ? 46 * z : 0), d, z * (n === 1 ? .82 : 1), fr, /^run|jump|fall/.test(po) && n !== 1 ? 'fut' : 'all');
    const ok = M.kocka(c, n + p, x, y, d, z, o.szin, forg, le, o.al);
    if (o.gun && A[o.gun] && ok) { const g = A[o.gun], a = o.aa && o.sh > 0 ? max(-1.35, min(1.2, o.aa)) : 0, gz = z * [1, 1.15, 1.3][n], hx = x + d * r[6] * z / 2, hy = y + (r[7] + (le || 0)) * z / 2, vis = o.sh > 10 ? -2.5 : 0; X.save(); X.translate(hx, hy); X.scale(d * gz, gz); X.rotate(a); X.drawImage(api.img, g[0], g[1], g[2], g[3], -4 + vis, -g[3] / 2 - 1, g[2], g[3]); if (o.muz > 0) { X.fillStyle = '#fff7d0'; X.fillRect(g[2] - 2, -4, 7, 6); X.fillStyle = '#ffb03a'; X.fillRect(g[2] + 4, -2, 4, 3); } X.restore(); }
    return ok; };
  M.kez = (c, n, p) => { const r = G.EVO[c] && G.EVO[c][n + (p || 'a1')]; return r ? [r[6] / 2, r[7] / 2] : [20, -30]; };
  /* Tüsi mindhárom szinten: áll, fut, gömbölyödve gurul */
  M.tusi = (n, x, y, d, z, fr, mit) => { if (!M.kesz('kope', 1)) return 0; if (mit === 'gur') { const r = G.EVO.kope[n + 'tg']; X.save(); X.translate(x, y - r[3] * z / 4); X.rotate(fr * .42 * d); X.scale(z / 2, z / 2); X.drawImage(I.kope, r[0], r[1], r[2], r[3], -r[2] / 2, -r[3] / 2, r[2], r[3]); X.restore(); return 1; } return M.kocka('kope', n + (mit === 'fut' ? ['t1', 't0', 't2', 't0'][F(fr / 4) & 3] : 't0'), x, y - (mit === 'fut' ? abs(sin(fr / 5)) * 2 : 0), d, z, 0, 0, mit === 'fut' || (fr >> 5 & 1) ? 0 : 1); };
  /* kellék a különleges jelenetekhez (k_…): x közép, y talaj */
  M.kell = (n, x, y, d, z, forg) => { const r = G.EVOP[n]; if (!r || !kell.jo) return 0; X.save(); X.translate(round(x), round(y)); if (forg) { X.translate(0, -r[3] * z / 4); X.rotate(forg); X.translate(0, r[3] * z / 4); } X.scale(d * z / 2, z / 2); X.drawImage(kell, r[0], r[1], r[2], r[3], r[4], r[5], r[2], r[3]); X.restore(); return 1; };
  /* arckép: 52×52-es rajz az m×m-es helyen */
  M.arcKesz = c => arcok.jo && G.EVOK.includes(c) ? 1 : 0;
  M.arc = (c, n, x, y, m) => { const i = G.EVOK.indexOf(c); if (i < 0 || !arcok.jo) return 0; X.drawImage(arcok, (i % 4 * 3 + n) * 52, F(i / 4) * 52, 52, 52, x, y, m, m); return 1; };
  M.arcRaj = (q, c, n, x, y, m) => { const i = G.EVOK.indexOf(c); if (i < 0 || !arcok.jo) return 0; q.imageSmoothingEnabled = false; q.drawImage(arcok, (i % 4 * 3 + n) * 52, F(i / 4) * 52, 52, 52, x, y, m, m); return 1; };
  return M;
};
})(typeof window !== 'undefined' ? window : globalThis);
