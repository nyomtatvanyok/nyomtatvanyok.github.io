/* LOS – a végső főellenség: óriási lebegő fej és két önálló kéz. Az első rész a harc szabálya, a második a kirajzolása. */
(function (G) {
'use strict';
const C = G.Core, { BO, P, hurt, shoot, hit } = C, sg = Math.sign, HI = 44; /* HI: ilyen magasat sebez a kéz a talajtól */
const D = BO.b_los, put = (S, o) => Object.assign(S.pr[S.pr.length - 1], o), old = C.bossAI;
/* a száj helye: innen indul a lövedék és a sugár */
const my = a => a.fy - 40;
/* ---- a fej támadásai ---- */
const kod = (n, sp, gap) => (S, e, h, dx, cx, a, t) => { e.mo = 1; if (t > 12 && (t - 13) % gap === 0 && t < 13 + gap * n) { const i = (t - 13) / gap, y = my(a), q = Math.atan2(h.y + 12 - y, h.x + 6 - cx) + ((i * 7) % 5 - 2) * .14; shoot(S, 'kod', cx, y, Math.cos(q) * sp, Math.sin(q) * sp - .3, .012, 15, 14); put(S, { gh: 1, l: 190, n: Math.floor(C.rnd(S) * 9) }); S.ev.push(['losk']); } return t > 24 + gap * n; };
const kor = (n, sp) => (S, e, h, dx, cx, a, t) => { e.mo = 1; if (t === 22 || t === 52) { for (let i = 0; i < n; i++) { const q = -Math.PI * (i + (t > 30 ? 1 : .5)) / (n + .5); shoot(S, 'kod', cx, my(a), Math.cos(q) * sp, Math.sin(q) * sp, .035, 15, 14); put(S, { gh: 1, l: 200, n: i % 9 }); } S.ev.push(['losk']); } return t > 80; };
/* energiasugár: előbb vékony célzóvonal, aztán végigsöpör a talajon – átugorható, a pallóról elkerülhető */
const sugar = (len, v) => (S, e, h, dx, cx, a, t) => { e.mo = 1; const W = 46; if (t === 1) { const d = sg(dx) || 1; e.bm = { x: h.x + 6 - d * 90, d, on: 0, t: 0 }; S.ev.push(['losw']); } const b = e.bm; if (!b) return 1; b.t = t; if (t === W) { b.on = 1; S.ev.push(['losb']); } if (t > W) { b.x += b.d * v; const y0 = my(a), py = h.y + 14, k = (py - y0) / (a.fy - y0); if (k > 0) { const bx = cx + (b.x - cx) * Math.min(1, k); if (Math.abs(h.x + 6 - bx) < 13 && h.y + h.h > a.fy - 34) hurt(S, bx - b.d, 22); } } if (t > W + len) { e.bm = null; return 1; } return 0; };
const kezek = k => (S, e, h, dx, cx, a, t) => { if (t === 1) { const n = e.hn.filter(q => q.st === 'var'); if (k === 'taps' ? n.length === 2 : n.length) { if (k === 'taps') taps(S, e, h, a); else n.forEach((q, i) => ind(S, q, k, h, a, i * 26)); } } return t > 46; };
/* ---- kezek: kétoldalt lebegnek, mindkettőnek saját órája van ---- */
const HX = 158;
function ind(S, q, k, h, a, wait) { q.st = k; q.t = -(wait || 0); q.n = 0; q.hitn = 0; q.tx = h.x + 6; if (k === 'okol') q.dd = q.s < 0 ? 1 : -1; S.ev.push(['losr', q.s]); }
function taps(S, e, h, a) { const x = Math.max(a.x0 + 70, Math.min(a.x1 - 70, h.x + 6)); for (const q of e.hn) { q.st = 'taps'; q.t = 0; q.tx = x; q.hitn = 0; } S.ev.push(['losr', 0]); }
function kez(S, e, q, o, h, cx, a) {
  q.t++; const F = a.fy, go = (x, y, v) => { q.x += (x - q.x) * v; q.y += (y - q.y) * v; }, bt = (w, hh, dm) => { if (!q.hitn && hit(h, { x: q.x - w / 2, y: q.y - hh, w, h: hh })) { q.hitn = 1; hurt(S, q.x, dm); } }, pi = e.pi || 0;
  if (q.st === 'var') { q.p = 'karom'; go(cx + q.s * HX, F - 44 + Math.sin(S.t / 26 + q.s) * 9, .06); return; }
  if (q.t < 0) { go(cx + q.s * HX, F - 90, .06); return; }
  if (q.st === 'teny' || q.st === 'dupla') { /* tenyércsapás; „dupla”: háromszor lecsapó ököl */
    const f = q.st === 'dupla', A = q.n ? 24 : 44 - pi * 3; q.p = f ? 'okol' : 'teny';
    if (q.t < A) { if (q.t < A - 13) q.tx = h.x + 6; go(q.tx, F - 128, q.n ? .2 : .14); q.sh = 1; }
    else if (q.t < A + 12) { if (q.t === A) q.vy = 4; q.y = Math.min(F, q.y + q.vy); q.vy += 3; bt(f ? 46 : 62, 40, f ? 20 : 24); if (q.y >= F) { q.t = A + 12; q.sh = 0; S.ev.push(['losc', q.x, F]); for (const d of [-1, 1]) { shoot(S, 'puff', q.x + d * 30, F - 8, d * 2.1, 0, 0, 12, 13); put(S, { l: 62 }); } } }
    else if (q.t > A + 12 + (f ? 12 : 34)) { if (f && ++q.n < 3) { q.t = 0; q.hitn = 0; } else vege(q); }
  } else if (q.st === 'okol') { /* vízszintes ökölcsapás a talaj fölött: át kell ugrani */
    q.p = 'okol'; const A = 46 - pi * 3; if (q.t < A) { go(q.dd > 0 ? Math.max(a.x0 + 16, h.x - 190) : Math.min(a.x1 - 16, h.x + 200), F + 4, .13); if (q.t > A - 20) q.x -= q.dd * 1.6; } else { if (q.t === A) S.ev.push(['losp']); q.y = F + 4; q.x += q.dd * (5 + pi * .3); bt(50, HI, 22); if (q.t > A + 62 || q.x < a.x0 - 30 || q.x > a.x1 + 30) vege(q); }
  } else if (q.st === 'taps') { /* a két kéz összenyomja a játékost */
    q.p = 'oldal'; const A = 56 - pi * 4; if (q.t < A) go(q.tx + q.s * (132 + (q.t > A - 14 ? 10 : 0)), F, .13); else { q.y = F; q.x -= q.s * Math.min(9, 3 + (q.t - A) * .7); if ((q.x - q.tx) * q.s <= 22) { q.x = q.tx + q.s * 22; if (!q.n) { q.n = 1; q.t = A + 60; if (q.s > 0) S.ev.push(['losz', q.tx, F - 30]); } } if (q.t < A + 64) bt(44, HI, 26); if (q.t > A + 84) { q.n = 0; vege(q); } }
  }
}
function vege(q) { q.st = 'var'; q.t = 0; q.n = 0; q.sh = 0; q.hitn = 0; }
/* ---- fázisok: a régi szövegek és feladatok maradnak, a támadások újak ---- */
const N = [[0, [kod(4, 2, 16), sugar(60, 2.6), kezek('teny')]], [1, [kod(5, 2.2, 14), kezek('dupla'), P.heal(.03, 'MENTÉS VISSZAVONVA'), kor(7, 2.2)]], [2, [sugar(70, 3), P.lag('slow', 'ÚJRACSATLAKOZÁS...'), kezek('taps'), kod(6, 2.3, 12)]], [3, [kezek('taps'), P.lag('nosp', 'KAPCSOLATI HIBA'), kor(9, 2.4), sugar(74, 3.3)]], [4, [sugar(80, 3.6), kezek('taps'), kod(9, 2.6, 9), P.lag('slow', 'VÉLETLEN OLDALFRISSÍTÉS'), kor(11, 2.6), kezek('dupla')]]];
for (const [i, L] of N) { const ph = D.ph[i]; ph.pat = L.concat(ph.pat.filter((f, j) => !([[], [0, 1, 2], [1], [0], [1, 5]][i] || []).includes(j))); }
Object.assign(D, { w: 150, h: 92, spd: 0, orias: 1 });
C.bossAI = function (S, e, h, dx, cx) {
  if (e.k !== 'b_los') return old(S, e, h, dx, cx);
  const a = S.arenas[S.ar], uj = e.hp === undefined || e.st === 'init'; if (uj || !e.hn) { e.hn = [-1, 1].map(s => ({ s, x: cx + s * HX, y: a.fy - 200, st: 'var', t: 0, n: 0, p: 'karom', vy: 0 })); e.hw = 200; e.bm = null; }
  const pi0 = e.pi, st0 = e.st; e.mo = 0; const w = e.w8, hp0 = e.hp; old(S, e, h, dx, cx); if (e.dead) return;
  /* a fej lassan a játékos felé dől, de nem megy el a helyéről */
  const mid = (a.x0 + a.x1) / 2, tx = mid + (h.x + 6 - mid) * .4; e.x += (tx - e.w / 2 - e.x) * .03; e.y = a.fy - 134 + Math.sin(S.t / 34) * 4; e.g = 1; e.vx = 0; cx = e.x + e.w / 2;
  if (e.st !== 'atk') e.bm = null; if (e.st === 'roar' || e.st === 'fake') { for (const q of e.hn) if (q.st !== 'var') vege(q); e.hw = 70; }
  if (S.t % 5 === 0 && hp0 !== undefined && e.hp < (e.hl === undefined ? e.mh : e.hl) - e.mh * .012) { e.ou = 26; } if (S.t % 5 === 0) e.hl = e.hp; if (e.ou > 0) e.ou--;
  const ok = !/^(init|intro|roar|shock|fake)$/.test(e.st); if (ok && --e.hw <= 0) { const n = e.hn.filter(q => q.st === 'var' && q.t > 40), r = C.rnd(S), pi = e.pi; if (n.length) { const q = n[Math.floor(C.rnd(S) * n.length)], K = pi < 1 ? ['teny', 'okol'] : ['teny', 'okol', 'dupla']; if (pi > 1 && n.length === 2 && r < .25) taps(S, e, h, a); else ind(S, q, K[Math.floor(r * 97) % K.length], h, a, 0); } e.hw = (e.shield ? 230 : 170) - pi * 20 + Math.floor(C.rnd(S) * 50); }
  for (let i = 0; i < 2; i++) kez(S, e, e.hn[i], e.hn[1 - i], h, cx, a);
};
})(typeof window !== 'undefined' ? window : globalThis);
/* ===== kirajzolás: a főprogram adja át a rajzfelületet és a segédfüggvényeket ===== */
(function (G) {
'use strict';
const POS = {"alapn":[0,0,358,250],"tatn":[359,0,358,250],"sebn":[718,0,358,250],"duhn":[0,251,358,250],"dtatn":[359,251,358,250],"dsebn":[718,251,358,250],"rep0n":[0,502,358,250],"rep1n":[359,502,358,250],"rep2n":[718,502,358,250],"rep3n":[0,753,358,250],"alap":[359,753,252,176],"tat":[612,753,252,176],"seb":[0,1004,252,176],"duh":[253,1004,252,176],"dtat":[506,1004,252,176],"dseb":[759,1004,252,176],"rep0":[0,1181,252,176],"rep1":[253,1181,252,176],"rep2":[506,1181,252,176],"rep3":[759,1181,252,176],"k_nyil":[0,1358,122,115],"k_karom":[123,1358,122,115],"k_teny":[246,1358,122,115],"k_okol":[369,1358,122,115],"k_oldal":[492,1358,122,115]}, KOD = ['404', '0X0F', '#HIV!', 'NULL', '500', 'ERR', '* !', '0101', 'NAN'];
G.LosKep = function (api) {
  const { X, txt, wrap, P, Snd, COL } = api, im = new Image(); im.src = 'los.png';
  const L = { d: null, fr: 0 }, ok = () => im.complete && im.naturalWidth, big = f => f > 246 ? 'n' : '';
  const rc = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(x | 0, y | 0, w, h); }, R = Math.random, kor = (x, y, r, c) => { X.fillStyle = c; for (let i = -Math.ceil(r); i <= r; i++) { const w = Math.sqrt(Math.max(0, r * r - i * i)); if (w >= 1) X.fillRect(Math.round(x - w), Math.round(y + i), Math.round(w * 2), 1); } };
  /* sötét, digitális pokol: hulló kód, forgó áramkör-pecsét, kábelek, villámok */
  L.bg = (VW, VH, fy, mx, fr, pi, t0) => {
    const Q = ['#04010a', '#08020f', '#0e0314', '#180518', '#26071a', '#3a0a18', '#54100f']; Q.forEach((c, i) => rc(0, fy * i / 7, VW, fy / 7 + 2, c)); rc(0, fy, VW, VH, '#0a0206');
    for (let y = 0; y * 15 < fy; y++) for (let x = -1; x * 30 < VW; x++) { const q = fy - y * 15, p = x * 30 + (y & 1) * 15; X.globalAlpha = .5; rc(p, q, 30, 1, '#020005'); rc(p, q, 1, 15, '#020005'); X.globalAlpha = .13; rc(p + 1, q + 1, 28, 1, '#ff8a9a'); X.globalAlpha = 1; } /* sötét kőfal */
    for (let i = 0; i < VW / 13; i++) { const v = .7 + (i * 37 % 10) / 7 + pi * .2, y = (fr * v + i * 71) % (fy + 90) - 60; for (let k = 0; k < 8; k++) { const q = y - k * 9; if (q < -8 || q > fy) continue; X.globalAlpha = (1 - k / 8) * .55; X.fillStyle = k ? pi > 1 ? '#c81e2a' : '#1c8a7c' : '#ffd0c0'; const b = (i * 7 + k * 3 + (fr >> 4)) % 5, x = i * 13 + 3; X.fillRect(x, q | 0, b & 1 ? 1 : 4, 1); X.fillRect(x + (b > 2 ? 3 : 0), q | 0, 1, 5); X.fillRect(x, (q | 0) + (b & 2 ? 5 : 2), 4, 1); } } X.globalAlpha = 1;
    for (const s of [-1, 1]) { const d = Math.min(208, VW / 2 - 16), x = mx + s * d, w = 17; rc(x - w, 0, w * 2, fy, '#0c0408'); for (let y = fy - 8, k = 0; y > -8; y -= 8, k++) for (let q = 0; q < 4; q++) { const on = (k * 5 + q * 3 + (fr >> 4)) % 7; rc(x - w + 2 + q * 8, y + 2, 6, 5, on ? '#1e0a10' : '#ff9a2a'); if (on > 3) rc(x - w + 3 + q * 8, y + 4, 3, 1, pi > 1 ? '#ff3a1a' : '#b0501a'); } rc(x - w, 0, 2, fy, '#5a2018'); X.globalAlpha = .1; for (let i = 0; i < 3; i++) kor(x, fy * .42, 26 + i * 11 + Math.sin(fr / 7) * 3, '#ff7a1a'); X.globalAlpha = 1; for (let i = 0; i < 7; i++) { const h = 6 + (Math.sin(fr / 4 + i * 2) + 1) * 6; rc(x - 14 + i * 4, fy * .42 - h, 4, h, i & 1 ? '#ff8a1a' : '#e03a10'); rc(x - 13 + i * 4, fy * .42 - h * .5, 2, h * .5, '#ffe08a'); } rc(x - 16, fy * .42, 32, 4, '#5a2018'); } /* szerveroszlopok tűzzel */
    const cy = fy - 88, r0 = Math.min(190, VW * .46); X.strokeStyle = pi > 1 ? '#ff2a1a' : '#b01838'; for (const [r, n, s] of [[r0, 44, 1], [r0 * .8, 30, -1.6]]) { X.globalAlpha = .4 + .15 * Math.sin(fr / 14); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + fr / 260 * s; rc(mx + Math.cos(a) * r - 2, cy + Math.sin(a) * r * .92 - 2, i % 5 ? 3 : 7, i % 5 ? 3 : 7, X.strokeStyle); } } X.globalAlpha = .3; X.lineWidth = 2; X.beginPath(); for (let i = 0; i <= 7; i++) { const a = i * 3 / 7 * 6.283 + fr / 260; X.lineTo(mx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * .92); } X.stroke(); X.globalAlpha = 1;
    for (let i = 0; i < 9; i++) { const x0 = mx + (i - 4) * 46, x1 = mx + (i - 4) * 20; for (let y = 0; y < fy * .5; y += 5) { const k = y / (fy * .5), x = x0 + (x1 - x0) * k + Math.sin(y / 17 + i + fr / 40) * 6; rc(x, y, 5, 6, '#14060f'); rc(x + 1, y, 1, 6, (y + fr * 2 + i * 30) % 90 < 9 ? '#ff5a3a' : '#3c1426'); } }
    for (let i = 0; i < VW / 7; i++) { const h = 8 + (Math.sin(i * 2.1 + fr / 9) + 1) * (7 + pi * 3) + (i * 13 % 9); rc(i * 7, fy - h, 6, h, '#5a0e10'); rc(i * 7 + 1, fy - h * .55, 4, h, '#a02412'); if (i % 3 === 0) rc(i * 7 + 2, fy - h * .25, 2, h, '#ff8a2a'); }
    if (api.fl() && pi > 2 && fr % (150 - pi * 18) < 5) { let x = (fr * 7) % VW; for (let y = 0; y < fy; y += 6) { rc(x, y, 3, 7, fr & 1 ? '#ffffff' : '#ff8a8a'); x += Math.sin(y * 9 + fr) * 7; } if (fr % (150 - pi * 18) === 0) Snd.play('vill'); }
  };
  /* arc: x közép, by az alja; o: {n: arckifejezés, hx, hy: hová néz, rep: repedés 0–4, jit, alfa} */
  L.arc = (x, by, s, o, fr) => {
    if (!ok()) return; const r = POS[o.n + s], z = s ? 1.42 : 1, x0 = Math.round(x - r[2] / 2), y0 = Math.round(by - r[3] + 3 * z); X.globalAlpha = o.a === undefined ? 1 : o.a;
    const D = q => { if (o.jit) for (let y = 0; y < q[3]; y += 9) { const j = R() < o.jit ? (R() - .5) * 26 * o.jit | 0 : 0; X.drawImage(im, q[0], q[1] + y, q[2], Math.min(9, q[3] - y), x0 + j, y0 + y, q[2], Math.min(9, q[3] - y)); } else X.drawImage(im, q[0], q[1], q[2], q[3], x0, y0, q[2], q[3]); };
    D(r); for (let i = 0; i < (o.rep || 0); i++) if (i === o.rep - 1) { X.globalAlpha = (o.a === undefined ? 1 : o.a) * (.72 + .28 * Math.sin(fr / 7)); D(POS['rep' + i + s]); } X.globalAlpha = o.a === undefined ? 1 : o.a;
    if (!/seb/.test(o.n)) for (const e of [-1, 1]) { /* a szemek mindig a játékost követik */ const ex = x + e * 38 * z, ey = y0 + 87 * z, dx = o.hx - ex, dy = o.hy - ey, m = Math.hypot(dx, dy) || 1, d = o.n[0] === 'd', j = d ? (fr & 2) - 1 : 0, px = ex + dx / m * 9 * z + j, py = ey + dy / m * 5 * z; kor(px, py, (d ? 5 : 7) * z, d ? '#5a0408' : '#8a1a10'); kor(px, py, (d ? 3 : 4.6) * z, '#000000'); rc(px - 2 * z, py - 3 * z, 2, 2, '#fff8e0'); }
    if (o.fel !== 0) { const c = o.hot ? ['#ff2010', '#ffe0a0'] : ['#0a9a8a', '#c8fff0'], y = y0 + 50 * z, q = s ? 4 : 3, g = .35 + .25 * Math.sin(fr / 9), k = o.jit && R() < .3 ? 3 : 0; X.globalAlpha = g * (o.a === undefined ? 1 : o.a); for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, 2], [2, -2]]) txt('LOS', x + a, y + b, c[0], q, 1); X.globalAlpha = o.a === undefined ? 1 : o.a; txt('LOS', x + k, y, c[1], q, 1, '#2a0408'); }
    X.globalAlpha = 1;
  };
  L.fej = (e, S, cx, cy, VW, VH, fr) => {
    const a = S.arenas[S.ar], fy = a.fy - cy, s = big(fy), z = s ? 1.42 : 1, pi = e.pi || 0, hot = pi > 1 || e.rv, seb = e.ou > 0 || e.st === 'shock' || e.st === 'hit', tat = e.mo || e.st === 'warn' || e.st === 'roar' && e.w8 > 14 && e.w8 >> 2 & 3 || e.st === 'intro' && e.w8 > 40, n = (seb ? 'seb' : tat ? 'tat' : hot ? 'duh' : 'alap'), nn = hot && !seb && tat ? 'dtat' : hot && seb ? 'dseb' : n;
    let x = e.x + e.w / 2 - cx; const m = Math.max(12, (VW - 250) * .3); x = Math.max(VW / 2 - m, Math.min(VW / 2 + m, x)); L.x = x; const k = e.hp === undefined ? 1 : e.hp / e.mh, by = fy + (e.y - a.fy + 134) + (seb ? (fr & 2) - 1 : 0) + (e.st === 'roar' ? -6 : 0);
    if (hot) x += Math.sin(fr / 3) * (pi - 1) * .5; X.globalAlpha = .16; for (let i = 0; i < 3; i++) { X.fillStyle = hot ? '#ff2a10' : '#8a1040'; X.beginPath(); X.ellipse(x, by - 80 * z, (120 + i * 16) * z, (82 + i * 12) * z, 0, 0, 7); X.fill(); } X.globalAlpha = 1;
    L.arc(x, by, s, { n: nn, hx: S.h.x + 6 - cx, hy: S.h.y + 10 - cy, rep: k < .2 ? 4 : k < .4 ? 3 : k < .6 ? 2 : k < .8 ? 1 : 0, jit: e.frz > 0 ? 0 : seb ? .5 : fr % (120 - pi * 20) < 5 + pi * 2 ? .35 + pi * .12 : 0, hot }, fr);
    for (let i = 0; i < 10; i++) { X.globalAlpha = .05 + i * .035; rc(0, fy - 44 + i * 4.4, VW, 5, '#060108'); } X.globalAlpha = 1;
    if (e.mo) { const y = fy - 40; for (let i = 0; i < 4; i++) { const q = R() * 6.28, d = 30 + R() * 34; P(x + cx + Math.cos(q) * d, y + cy + Math.sin(q) * d * .5, -Math.cos(q) * 2.2, -Math.sin(q) * 1.1, hot ? '#ff8a3a' : '#5affd8', 14, 0, 2); } X.globalAlpha = .3 + .15 * Math.sin(fr / 3); X.fillStyle = hot ? '#ff5a1a' : '#5affd8'; X.beginPath(); X.ellipse(x, y, 34, 13, 0, 0, 7); X.fill(); X.globalAlpha = 1; }
    if (e.shield && fr & 4) { X.strokeStyle = '#8fc4ff'; X.lineWidth = 2; X.beginPath(); X.ellipse(x, by - 84 * z, 122 * z, 84 * z, 0, 0, 7); X.stroke(); }
    if (e.frz > 0) { X.globalAlpha = .22; rc(0, 0, VW, fy, '#9ae4ff'); X.globalAlpha = 1; }
  };
  /* kezek, árnyékok, veszélyjelzés, energiasugár – a játékos előtt */
  L.kez = (q, cx, cy, VW, fy, fr) => {
    if (!ok()) return; const r = POS['k_' + q.p], v = q.st === 'var'; let x = q.x - cx, y = q.y - cy; { const u = v && L.port ? -128 : 0; q.dy = q.dy === undefined ? u : q.dy + (u - q.dy) * .14; y += q.dy; } if (v) x = Math.max(L.port ? 34 : 24, Math.min(VW - (L.port ? 34 : 24), x));
    for (let i = 0; i < 9; i++) { const k = (fr * 1.3 + i * 11) % 50, g = 7 - k / 9; if (q.st === 'okol' || q.st === 'taps') { const d = q.st === 'okol' ? -q.dd : q.s; rc(x + d * (52 + k), y - 24 + Math.sin(i * 5) * 12 - g / 2, g, g, i & 1 ? '#7d2126' : '#1fae9a'); } else if (q.p === 'karom') rc(x + Math.sin(i * 5) * 15 - g / 2, y - 4 + k * .7, g, g, i & 1 ? '#7d2126' : '#1fae9a'); else rc(x + Math.sin(i * 5) * 15 - g / 2, y - 112 - k * .7, g, g, i & 1 ? '#7d2126' : '#1fae9a'); }
    X.save(); if (q.st === 'okol') { X.translate(Math.round(x), Math.round(y - 27)); X.scale(q.dd < 0 ? -1 : 1, 1); X.rotate(-Math.PI / 2); X.drawImage(im, r[0], r[1], r[2], r[3], -r[2] >> 1, -80, r[2], r[3]); } else if (q.p === 'oldal') { X.translate(Math.round(x + q.s * 26), Math.round(y)); X.scale(q.s > 0 ? -1 : 1, 1); X.drawImage(im, r[0], r[1], r[2], r[3], -r[2] >> 1, -100, r[2], r[3]); } else { X.translate(Math.round(x), Math.round(y)); X.scale((q.s > 0) === (q.p !== 'karom') ? 1 : -1, 1); X.drawImage(im, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3] + (q.p === 'teny' ? 1 : 9), r[2], r[3]); } X.restore();
  };
  L.kezek = (e, S, cx, cy, VW, VH, fr) => { L.port = VH > VW;
    const a = S.arenas[S.ar], fy = a.fy - cy, b = e.bm;
    if (b) { const x0 = L.x, y0 = fy - 40, x1 = b.x - cx; if (!b.on) { for (let i = 0; i < 26; i++) if (i + (fr >> 2) & 1) rc(x0 + (x1 - x0) * i / 26 - 1, y0 + (fy - y0) * i / 26 - 1, 3, 3, '#ff4a3a'); rc(x1 - 12, fy - 2, 24, 2, fr & 4 ? '#ff4a3a' : '#ffd84a'); txt(b.d > 0 ? '>>' : '<<', x1 + b.d * 26, fy - 12, '#ff5a3c', 1, 1, '#1a0c03'); } else { for (const [w, c] of [[17, '#a0101a'], [11, '#ff4a1a'], [6, '#ffd84a'], [2, '#ffffff']]) { X.fillStyle = c; X.beginPath(); X.moveTo(x0 - w * .7, y0); X.lineTo(x0 + w * .7, y0); X.lineTo(x1 + w * 1.2, fy); X.lineTo(x1 - w * 1.2, fy); X.fill(); } for (let i = 0; i < 3; i++) P(b.x + (R() - .5) * 16, a.fy - 2, (R() - .5) * 4, -R() * 3.4, ['#ffd84a', '#fff', '#ff5a1a'][i], 18, .14, 3); } }
    for (const q of e.hn || []) { /* figyelmeztetés: itt fog lecsapni */
      const x = q.x - cx, w = q.st === 'dupla' ? 25 : 34; if (q.sh) { X.globalAlpha = .55; X.fillStyle = fr & 4 ? '#ff2a1a' : '#5a0408'; X.beginPath(); X.ellipse(x, fy, w, 5, 0, 0, 7); X.fill(); X.globalAlpha = 1; txt('!', x, fy - 22 - (fr >> 3 & 1) * 2, '#ffd84a', 2, 1, '#1a0c03'); }
      if (q.st === 'okol' && q.t > 8 && q.t < 46 && fr & 4) for (let i = 1; i < 7; i++) rc(x + q.dd * (34 + i * 26), fy - 3, 15, 3, '#ff4a3a'); if (q.st === 'taps' && q.t < 50 && fr & 4) { const t = q.tx - cx; for (let i = 1; i < 5; i++) rc(t + q.s * i * 21 - 6, fy - 3, 12, 3, '#ff4a3a'); if (q.s > 0) txt('UGORJ!', t, fy - 78, '#ffd84a', 1, 1, '#1a0c03'); } }
    for (const q of e.hn || []) L.kez(q, cx, cy, VW, fy, fr);
  };
  L.kod = (p, cx, cy, fr) => { const s = KOD[p.n || 0], x = p.x + 7 - cx, y = p.y + 1 - cy; X.globalAlpha = .4; rc(x - s.length * 3 - 3, y - 1, s.length * 6 + 5, 13, '#ff2a1a'); X.globalAlpha = 1; txt(s, x + (fr & 4 ? 1 : 0), y, '#ffffff', 1, 1, '#c01010'); txt(s, x - 1, y, fr & 8 ? '#5affd8' : '#ffe88a', 1, 1); };
  /* ---- vége: repedezik, majd pixelekre robban ---- */
  L.halal = (e, S, wx, fy0) => { L.d = { t: 0, x: wx, fy: fy0, hn: e.hn || [], f: null }; };
  L.vege = (cx, cy, VW, VH, fr, rob) => {
    const d = L.d; if (!d) return; d.t++; const fy = d.fy - cy, s = big(fy), z = s ? 1.42 : 1, x = d.x - cx, t = d.t; if (!ok()) { if (t === 150) { L.d = null; rob(); } return; }
    if (t < 150) { const q = t / 150; if (t % 9 === 1) { api.shake(8 + q * 16); Snd.play('losrep'); for (let i = 0; i < 10; i++) P(d.x + (R() - .5) * 170 * z, d.fy - 30 - R() * 120 * z, (R() - .5) * 4, -R() * 3, ['#ffe08a', '#ff5a1a', '#fff', '#c95638'][i & 3], 34, .14, 4); }
      for (let i = 0; i < 3; i++) if (d.hn[i]) { const h = d.hn[i]; h.p = 'karom'; h.st = 'var'; h.y += (d.fy - 30 - h.y) * .05; X.globalAlpha = 1; L.kez(h, cx + (R() - .5) * 5 * q, cy, VW, fy, fr); }
      L.arc(x + (R() - .5) * 9 * q, fy + (R() - .5) * 6 * q, s, { n: t % 34 < 17 ? 'dtat' : 'dseb', hx: x, hy: -200, rep: 1 + Math.min(3, q * 5 | 0), jit: .3 + q * .5, hot: 1 }, fr);
      for (let i = 0; i < 9 * q; i++) { const a = i * 2.4 + 1, l = 60 + q * 260; X.globalAlpha = .3 + q * .35; X.fillStyle = i & 1 ? '#fff0b0' : '#ff9a4a'; X.beginPath(); X.moveTo(x, fy - 86 * z); X.lineTo(x + Math.cos(a) * l, fy - 86 * z + Math.sin(a) * l); X.lineTo(x + Math.cos(a + .09) * l, fy - 86 * z + Math.sin(a + .09) * l); X.fill(); } X.globalAlpha = 1; if (api.fl() && t > 132) { X.globalAlpha = (t - 132) / 18; rc(0, 0, VW, VH, '#ffffff'); X.globalAlpha = 1; } return; }
    if (!d.f) { d.f = []; const cut = (r, X0, Y0, b) => { for (let y = 0; y < r[3]; y += b) for (let q = 0; q < r[2]; q += b) { const a = Math.atan2(y - r[3] / 2, q - r[2] / 2), v = 1.5 + R() * 5.5; d.f.push({ sx: r[0] + q, sy: r[1] + y, b: Math.min(b, r[2] - q), c: Math.min(b, r[3] - y), x: X0 + q, y: Y0 + y, vx: Math.cos(a) * v + (R() - .5) * 2, vy: Math.sin(a) * v - 2.2 - R() * 2, l: 60 + R() * 110 }); } }; const r = POS['dtat' + s]; cut(r, d.x - r[2] / 2, d.fy - r[3], s ? 12 : 9); for (const h of d.hn) { const k = POS.k_karom; cut(k, h.x - k[2] / 2, h.y - k[3], 12); } rob(); }
    let n = 0; for (const p of d.f) { if (p.l-- <= 0) continue; n++; p.vy += .13; p.vx *= .99; p.x += p.vx; p.y += p.vy; if (p.y > d.fy - 4 && p.vy > 0) { p.y = d.fy - 4; p.vy *= -.35; p.vx *= .7; } const k = Math.min(1, p.l / 40), w = Math.max(1, p.b * k | 0); X.drawImage(im, p.sx, p.sy, p.b, p.c, p.x - cx | 0, p.y - cy | 0, w, Math.max(1, p.c * k | 0)); }
    if (api.fl() && t < 172) { X.globalAlpha = 1 - (t - 150) / 22; rc(0, 0, VW, VH, '#ffffff'); X.globalAlpha = 1; } if (!n) L.d = null;
  };
  /* ---- megjelenés: remegés, csend, démoni nevetés, név ---- */
  L.be = (t, VW, VH, ins, fr) => {
    const mx = VW / 2, port = VH > VW, by = port ? VH * .6 : t > 250 ? VH - 52 - Math.min(22, (t - 250) * 2) : VH - 52, s = big(by), z = s ? 1.42 : 1, sh = t < 74 ? t / 12 : t > 196 && t < 250 ? (250 - t) / 7 : t > 88 && t < 190 ? 1.5 : 0, jx = (R() - .5) * sh * 2, jy = (R() - .5) * sh * 2;
    if (t === 1) { Snd.song(''); Snd.play('losreng'); api.vib([90, 60, 90, 60, 200]); } if (t === 88) Snd.play('nevet'); if (t === 196) { Snd.play('losbum'); api.vib(260); } X.save(); X.translate(jx | 0, jy | 0); const on = t >= 196; if (on) L.bg(VW, VH, by, mx, fr, 2); else { rc(-9, -9, VW + 18, VH + 18, '#030106'); for (let i = 0; i < 26; i++) { const a = i / 26 * VW; if (R() < t / 130) rc(a, by - R() * 9, 4, 2, '#5a0a0a'); } }
    const la = t > 88 && t < 196 && (t - 88) % 16 < 9, n = on ? t < 236 || t > 430 && t % 16 < 8 ? 'dtat' : 'duh' : la ? 'dtat' : 'duh', o = { n, hx: mx + Math.sin(t / 30) * 90, hy: by, hot: 1, rep: on ? 1 : 0 };
    if (on) { L.arc(mx, by + (t < 210 ? (210 - t) * 4 : Math.sin(t / 20) * 2), s, o, fr); const g = Math.min(1, (t - 196) / 34); L.port = port; for (const q of [-1, 1]) L.kez({ p: 'karom', st: 'var', s: q, x: mx + q * (Math.min(168, VW / 2 - 14) + (1 - g) * 160), y: by - 16 + Math.sin(t / 18 + q) * 5 }, 0, 0, VW + 400, by, fr); }
    else if (ok() && t > 74) { /* a sötétben előbb csak a szemek, aztán a vigyor */ const r = POS[n + s], x0 = mx - r[2] / 2 | 0, y0 = by - r[3] + 3 * z | 0, k = Math.min(1, (t - 74) / 20), W = (x, y, w, h) => X.drawImage(im, r[0] + x * z | 0, r[1] + y * z | 0, w * z | 0, h * z | 0, x0 + x * z | 0, y0 + y * z | 0, w * z | 0, h * z | 0); X.globalAlpha = k; for (const q of [-38, 38]) { X.save(); X.beginPath(); X.ellipse(mx + q * z, y0 + 87 * z, 23 * z, 18 * z, 0, 0, 7); X.clip(); W(126 + q - 25, 66, 50, 42); X.restore(); kor(mx + q * z + Math.sin(t / 14) * 8, y0 + 89 * z, 4 * z, '#000000'); } X.globalAlpha = Math.max(0, Math.min(1, (t - 104) / 26)); X.save(); X.beginPath(); X.ellipse(mx, y0 + 128 * z, 88 * z, 36 * z, 0, 0, 7); X.clip(); W(36, 104, 180, 64); X.restore(); X.globalAlpha = 1; if (la) txt('HA', mx + [-90, 84, -60, 66, 0, -84, 80][((t - 88) / 16 | 0) % 7] * (port ? .7 : 1.4), by - 150 * z + ((t * 7) % 40), '#c01818', 3, 1, '#1a0004'); }
    X.restore(); if (api.fl() && t >= 196 && t < 204) rc(0, 0, VW, VH, t < 200 ? '#ffffff' : '#ff3010');
    if (t > 250) { const y = port ? by + 14 : VH - 97, H = port ? 146 : 99; X.globalAlpha = .84; rc(0, y - 5, VW, H, '#0a0206'); X.globalAlpha = 1; rc(0, y - 5, VW, 2, '#ff2a1a'); rc(0, y - 7 + H, VW, 2, '#ff2a1a'); const q = t < 262 ? (262 - t) * 20 : 0; txt('TRUE FINAL BOSS', mx - q, y - 1, COL.go, 1, 1); if (t > 278) { const k = t < 286 ? 286 - t : 0; if (t === 279) { Snd.play('losc'); api.shake(14); } txt('LOS', mx + (t % 40 < 3 ? 3 : 0), y + 10 - k * 6, '#ffffff', port ? 5 : 3, 1, '#c01010'); } const y2 = y + (port ? 74 : 47); if (t > 304) txt('LIVING OPERATIONS SYSTEM', mx, y2, COL.cr, 1, 1); if (t > 326) { if (t === 327) Snd.play('losc'); txt('20 000 HP', mx, y2 + 12, '#ff5a3c', 1, 1); } if (t > 352) { const S0 = '"A NAPI VEZETŐI BESZÁMOLÓD MÉG MINDIG HIÁNYZIK."', m = Math.floor((t - 352) / 1.6); if (t % 5 === 0 && m < S0.length) Snd.play('gepel'); wrap(S0.slice(0, m), 1, VW - 14).forEach((l, i) => txt(l, mx, y2 + 26 + i * 11, COL.wh, 1, 1)); } }
  };
  return L;
};
})(typeof window !== 'undefined' ? window : globalThis);
