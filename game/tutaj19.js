/* 19.0 – vízi járművek a történelmi pályák mozgó pallói helyett: hordókon úszó rönktutaj, tölgybárka, festett antik bárka.
   Csak a látvány: a palló helye, szélessége és mozgása változatlan. */
(function (G) {
'use strict';
const T = 16, { sin, max, min, floor: F } = Math, K = '#1a0e0a', KP = {};
const zaj = (a, b) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5; return v - F(v); };
const FA = { ronk: ['#3e2413', '#6b4122', '#96602f', '#bf8646', '#dcae6c'], tolgy: ['#2a1a16', '#4a2e22', '#6d4630', '#926644', '#b88c60'], festett: ['#4a2418', '#7c4426', '#a8683a', '#cf9654', '#ecc488'] };
const tipus = th => /tudor/.test(th) ? 'tolgy' : /mak|make|roma/.test(th) ? 'festett' : 'ronk';
/* w: a palló szélessége, m: a palló tetejétől a vízig */
const kep = (t, w, m) => { const k = t + w + '/' + m; if (KP[k]) return KP[k]; const c = document.createElement('canvas'), W = w + 20, H = m + 12; c.width = W; c.height = H; const g = c.getContext('2d'), P = FA[t], r = (x, y, a, b, s) => { g.fillStyle = s; g.fillRect(F(x), F(y), F(a), F(b)); }, x0 = 10, d = 3;
  if (t === 'ronk') {
    /* hordók a vízvonalig */ const n = max(2, Math.round((w - 4) / 20)), hb = max(9, m - 9); for (let i = 0; i < n; i++) { const bx = x0 + 3 + i * (w - 6 - 20) / max(1, n - 1), by = d + 11; r(bx, by, 20, hb, K); r(bx + 1, by, 18, hb - 1, P[1]); r(bx + 1, by, 18, 2, P[0]); for (let y = 0; y < hb - 2; y++) { r(bx + 2, by + y, 4, 1, P[2]); r(bx + 3, by + y, 1, 1, P[3]); r(bx + 15, by + y, 4, 1, P[0]); } for (const q of [6, 10, 14]) r(bx + q, by, 1, hb - 1, P[0]); for (const y of [3, hb - 5]) { r(bx, by + y, 20, 3, K); r(bx + 1, by + y, 18, 1, '#a8a4b0'); r(bx + 1, by + y + 1, 18, 1, '#5c5866'); } }
    /* felső rönk: kéreg, évgyűrűs vég, kötélkötés */ r(x0 - 4, d, w + 8, 13, K); for (let x = -3; x < w + 7; x++) for (let y = 1; y < 12; y++) { const v = y < 2 ? 4 : y < 4 ? 3 : y < 7 ? 2 : y < 10 ? 1 : 0, z = zaj(x >> 2, y); r(x0 - 4 + 3 + x, d + y, 1, 1, P[max(0, min(4, v + (z > .82 ? 1 : z < .16 ? -1 : 0)))]); }
    for (const x of [x0 - 3, x0 + w - 4]) { r(x, d + 1, 7, 11, K); r(x + 1, d + 2, 5, 9, P[4]); r(x + 2, d + 4, 3, 5, P[2]); r(x + 3, d + 6, 1, 1, P[0]); }
    for (let q = .2; q < 1; q += .3) { const x = x0 + w * q; r(x - 1, d - 1, 8, 15, K); for (let j = 0; j < 3; j++) { r(x + j * 2, d, 2, 13, j & 1 ? '#c8a468' : '#ecd49c'); r(x + j * 2 + 1, d, 1, 13, '#9a7440'); } }
  } else {
    /* bárka: ívelt test, palánksor, peremléc */ const b = m + 5; for (let y = 0; y < b; y++) { const q = y / b, be = F(q * q * 11), a = x0 - 7 + be, e = x0 + w + 7 - be; r(a, d + y, e - a, 1, K); const s = y % 5, v = s === 0 ? 3 : s === 4 ? 0 : s < 2 ? 2 : 1; r(a + 1, d + y, e - a - 2, 1, P[v]); for (let x = a + 2; x < e - 2; x++) if (zaj(x >> 3, y + 7) > .8) r(x, d + y, 1, 1, P[max(0, v - 1)]); }
    r(x0 - 8, d - 1, w + 16, 5, K); r(x0 - 7, d, w + 14, 3, t === 'festett' ? '#b8322a' : P[3]); r(x0 - 7, d, w + 14, 1, t === 'festett' ? '#f0785a' : P[4]);
    if (t === 'festett') for (let x = x0 - 2; x < x0 + w; x += 9) { r(x, d + 6, 5, 3, '#f0d08a'); r(x + 1, d + 7, 3, 1, '#b8842a'); } else for (let x = x0; x < x0 + w; x += 11) { r(x, d + 6, 3, 3, K); r(x, d + 6, 2, 2, '#b4b0ba'); }
    /* a két orr felkunkorodik */ for (const [x, i] of [[x0 - 9, 1], [x0 + w + 4, 0]]) { r(x, d - 3, 6, 9, K); r(x + 1, d - 2, 4, 7, P[2]); r(x + 1, d - 2, 1, 7, P[4]); r(i ? x - 1 : x + 3, d - 3, 4, 3, K); r(i ? x : x + 3, d - 3, 3, 2, P[3]); }
  } return KP[k] = c; };
const viz = (p, S) => { if (p.viz !== undefined) return p.viz; p.viz = 0; const xs = [p.x + p.w / 2, p.x + 4, p.x + p.w - 4], y0 = F(p.y / T); for (const x of xs) for (let y = y0; y < 17; y++) { const v = S.grid[y * S.w + F(x / T)]; if (v === 8) { p.viz = y * T - 4; break; } if (v === 1) break; } return p.viz; };
G.Tutaj19 = { rajz(X, p, S, x, y, fr) { if (S.m !== 'hd' && !S.h5 || p.k !== 'm' || p.w < 24 || p.h5 && !['raklap', 'lemez'].includes(p.h5)) return 0; const v = viz(p, S); if (!v) return 0; const m = max(16, v - F(p.yo19 === undefined ? p.yo19 = p.y : p.yo19)), t = tipus(S.theme), k = kep(t, p.w, min(m, 52)); X.drawImage(k, Math.round(x) - 10, Math.round(y) - 3);
    /* hullámgyűrű és sodorvíz a vízvonalon */ const vy = Math.round(y) + (v - F(p.yo19)); for (let i = 0; i < 9; i++) { const q = (fr / 9 + i * 2.3) % 9, u = x - 14 + i * (p.w + 28) / 9; X.globalAlpha = .75 - q * .07; X.fillStyle = i & 1 ? '#f0fbff' : '#a8dcec'; X.fillRect(Math.round(u + sin(fr / 14 + i) * 3), vy - 1 + (i % 3), 5 + i % 4, 1); } X.globalAlpha = 1; return 1; } };
})(window);
