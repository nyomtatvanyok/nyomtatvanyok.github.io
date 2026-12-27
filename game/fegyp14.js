/* 14.0 – A FEGYVER ÚTJA a játékmagban: ugyanabból az alakból és ütésstílusból számol, amiből a rajz készül.
   Így a találat ott és akkor van, ahol a fegyver vége látszik. A rajz csak olvassa, nem változtatja a harcot. */
(function (G) {
'use strict';
const C = G.Core, { sin, cos, max, min, abs, hypot } = Math, sm = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); };
/* a részek vége: a fő fegyveré a megadott pont, a többié a forgáspontjától legmesszebb eső sarok */
const VEG = {}, vege = (id, f, p) => { const k = id + p.n; if (VEG[k]) return VEG[k]; if (p.n === f.tip[0]) return VEG[k] = [f.tip[1], f.tip[2]]; const P = p.p[0], r = p.k[0]; let m = -1, q = P; for (const a of [r[4] + 3, r[4] + r[2] - 3]) for (const b of [r[5] + 3, r[5] + r[3] - 3]) { const d = hypot(a - P[0], b - P[1]); if (d > m) { m = d; q = [a, b]; } } return VEG[k] = q; };
const ELO = { ragcsi1: [[4, -6, 38, -12]], mao0: [[14, -14, 46, -20]], sandwich2: [[16, -30, 50, -34], [14, -8, 44, -22]], sanyi2: [[8, -28, 48, -34], [10, -10, 42, -12]], oskov2: [[6, -34, 58, -50], [10, -10, 60, -8]], makus2: [[10, -34, 58, -40], [30, -10, 58, -10]], makus0: [[20, -26, 40, -8]], keny1: [[8, -10, 40, -10]], sanyi0: [[2, -20, 34, -20]], sanyi1: [[4, -14, 38, -16]], croass0: [[6, -28, 26, -26]] };
/* minden fegyvert tartó rész szakasza a világban: [[x1, y1, x2, y2, aktív], …] */
C.fegySzak = (S, tam, kk) => {
  const h = S.h, n = S.l3 ? 2 : S.l2 ? 1 : 0, id = S.ch + n, bg = C.kopeBag && C.kopeBag(S), f = G.BAB && G.BAB[id], U = G.BABUT && G.BABUT[bg ? 'kope1b' : id] || [-.4, .4, 5, .08]; if (!f) return [];
  const TT = f.r.filter(p => p.r === 'T'), db = TT.length, K = G.koreo(bg ? 'kope1b' : id, tam, kk || 0) || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], fut = h.g && abs(h.vx) > .25 ? .75 : 1, px = f.cx, g = f.m === 'leb' || f.m === 'siklik' ? f.h * .6 : f.h, br = K[2] * fut, by = K[1] * (h.g ? fut : .3), sx = 1 + K[12] * .6, sy = 1 - K[12];
  const cb = cos(br), sb = sin(br), vil = (x, y) => { const a = (x - px) * sx, b = (y - g) * sy; return [h.x + 6 + h.d * (a * cb - b * sb + K[0] * fut), h.y + 28 + (a * sb + b * cb) + g - f.h + by]; }, L = [];
  TT.forEach((p, i) => { const fo = bg ? p.n === 'bag' : U[4] && db > 1 ? (db - 1 - i) === (kk || 0) % db : p.n === (G.KFO[id] || f.tip[0]), orr = p.n === 'orr', P = p.p[0], V = vege(id, f, p), iz = G.KIZ[id] || G.KIZ.x, cs = G.KCS.has(id) || orr, dx = fo && cs ? K[10] * (id === 'mao1' ? 1.9 : 1) : 0, a = fo ? G.karTalaj(f, K, P, V, iz, fut, orr, cs ? 0 : K[10]) : [K[11] * (U[4] ? .6 : 1), 0, 0], [B] = G.karPont([P[0] + dx, P[1]], [V[0] + dx, V[1]], a[0], a[1], a[2], iz, fo && !cs ? K[10] : 0), W = B.map(q => vil(q[0], q[1])); L.push([W[0][0], W[0][1], W[3][0], W[3][1], bg ? p.n === 'bag' ? 1 : 0 : U[4] && db > 1 ? fo ? 1 : 0 : 1, p.n, W[1][0], W[1][1], W[2][0], W[2][1]]); });
  /* ahol nem a kar üt, hanem a test eleje, a jármű orra, a pata vagy a kiszórt liszt: a látható elülső él */
  { const E = ELO[id]; if (E) for (const q of E) { const X = x => h.x + 6 + h.d * (x + K[0] * fut); L.push([X(q[0]), h.y + 28 + q[1], X(q[2]), h.y + 28 + q[3], 1, 'elo']); } }
  if (!L.length) { const e = vil(f.w - 3, f.h * .62); L.push([h.x + 6, e[1], e[0], e[1], 1, 'test']); }
  return L; };
/* a fő fegyver vége (lövedék innen indul) */
const CSO = { sheriff1: [42, -38] }; /* a kinyújtott kézben tartott cső torkolata */
C.fegyVeg = (S, tam, kk) => { const cs = CSO[S.ch + (S.l3 ? 2 : S.l2 ? 1 : 0)]; if (cs) { const K = G.koreo(S.ch + 1, tam, kk || 0) || [0, 0]; return { x: S.h.x + 6 + S.h.d * (cs[0] + K[0]), y: S.h.y + 28 + cs[1] + K[1] }; } const L = C.fegySzak(S, tam, kk), n = S.l3 ? 2 : S.l2 ? 1 : 0, f = G.BAB && G.BAB[S.ch + n]; if (!L.length) return { x: S.h.x + 6 + S.h.d * 20, y: S.h.y + 10 }; const q = kk !== undefined && L.find(s => s[4]) || L.find(s => f && s[5] === f.tip[0]) || L[0]; return { x: q[2], y: q[3] }; };
/* a felvett fegyver a látható kézben van: a lövedék a cső végén jelenik meg, nem a test ütköződobozánál. Vissza: a kéz helye és a cső hossza */
C.cso = (S, i) => { const h = S.h, n = S.l3 ? 2 : S.l2 ? 1 : 0, f = G.BAB && G.BAB[S.ch + n]; if (!f || S.lov > 0 && S.ch !== 'hajdu' || S.lyk > 0 || S.tus > 0) return 0; const t = f.r.find(p => p.n === f.tip[0]) || f.r.find(p => p.r === 'T' || p.r === 'I'), P = t && t.p[0], K15 = G.KF15 && G.KF15[S.ch + n], x = K15 ? K15.h[0] : P ? P[0] + (f.tip[1] - P[0]) * .52 : f.w * .75, y = K15 ? K15.h[1] : P ? P[1] + (f.tip[2] - P[1]) * .52 : f.h * .5, z = S.inFake ? min(1, 37 / (f.h + 4)) : 1, W = C.WP[i], g = G.ATLAS && W && G.ATLAS['g_' + W.k];
  return { x: h.x + 6 + h.d * (x - f.cx) * z, y: h.y + 28 + (y - f.h) * z, l: ((g ? g[2] : 20) - 4) * [1, 1.15, 1.35][n] * z }; };
const tav = (x, y, e) => hypot(max(e.x - x, 0, x - e.x - e.w), max(e.y - y, 0, y - e.y - e.h));
/* a két egymást követő helyzet közt söpört terület; r: a fegyver vastagsága és a látható lendületcsík */
C.fegySor = (S, a, tam, kk) => {
  const R = 11, prev = a.sz14 && a.szk === kk ? a.sz14 : null, most = C.fegySzak(S, tam, kk), P = []; a.sz14 = most; a.szk = kk; const elo = prev || most;
  most.forEach((m, i) => { if (!m[4]) return; const e = elo[i] || m; const ut = q => q.length > 6 ? [[q[0], q[1]], [q[6], q[7]], [q[8], q[9]], [(q[8] + q[2]) / 2, (q[9] + q[3]) / 2], [q[2], q[3]]] : [0, .25, .5, .75, 1].map(v => [q[0] + (q[2] - q[0]) * v, q[1] + (q[3] - q[1]) * v]), A = ut(e), B = ut(m); for (let u = 0; u <= 1; u += .2) for (let v = 0; v < 5; v++) P.push([A[v][0] + (B[v][0] - A[v][0]) * u, A[v][1] + (B[v][1] - A[v][1]) * u]); });
  let x0 = 1e9, x9 = -1e9; for (const p of P) { x0 = min(x0, p[0]); x9 = max(x9, p[0]); }
  const also = S.h.y + 28; return { P, r: max(abs(x9 - S.h.x - 6), abs(x0 - S.h.x - 6)) + R, x0: x0 - R, x9: x9 + R,
    /* alacsony, földön futó célnál elég, ha a fegyver fölötte ér földközelbe */
    er: e => { for (const p of P) if (tav(p[0], p[1], e) < R) return 1; /* ugrásból és párkányról lefelé is: a lendülő fegyver a talpáig söpör */ if (e.y < also + 14 && (S.h.g ? e.y > also - 8 : e.y + e.h > also - 50)) for (const p of P) if (p[0] > e.x - R && p[0] < e.x + e.w + R) return 1; if (e.h <= 24 && abs(e.y + e.h - also) < 10) for (const p of P) if (p[1] > also - 48 && p[0] > e.x - R && p[0] < e.x + e.w + R) return 1; return 0; } }; };
/* az ostor: csak a külső harmada üt, a vége a legerősebb */
C.ostorSor = (S, a) => { const h = S.h, x0 = h.x + 6, y0 = h.y + 4, [x, y] = a.cel, P = []; for (let v = .62; v <= 1.001; v += .095) P.push([x0 + (x - x0) * v, y0 + (y - y0) * v]); return { P, r: abs(x - x0) + 10, er: e => P.some(p => tav(p[0], p[1], e) < 10) }; };
})(typeof window !== 'undefined' ? window : globalThis);
/* az első szint régebbi képességei a test közepéből szórták a lövedéket: mostantól a kézből, és újra céloznak */
(function (G) { const C = G.Core, s0 = C.step; C.kezbol = S => { const h = S.h, n = S.l3 ? 2 : S.l2 ? 1 : 0; if (S.wp || S.mode !== 'play' || !S.bl.length) return; let k = 0; for (const b of S.bl) { if (b.k15) continue; b.k15 = 1; const x = b.x + b.s / 2, y = b.y + b.s / 2; if (!(S.spc || S.l3s || S.ezt > 0) || S.t12 || b.bo || b.sz || Math.abs(x - h.x - 6) > 26 || y < h.y - 6 || y > h.y + 30 || Math.abs(b.vx) + Math.abs(b.vy) < 2) continue;
  k = k || C.cso(S, 0); if (!k || !C.lat12(S, h.x + 6, h.y + 6, { x: k.x - 1, y: k.y - 1, w: 2, h: 2 })) continue; b.x = k.x - b.s / 2; b.y = k.y - b.s / 2; if (b.g) continue; const v = Math.hypot(b.vx, b.vy); let e = null, m = 300; for (const q of S.en) { if (q.dead || q.hid || q.ai !== undefined && q.ai !== S.ar) continue; const dx = q.x + q.w / 2 - k.x, dy = q.y + q.h / 2 - k.y, d = Math.hypot(dx, dy); if (d < m && (b.vx * dx + b.vy * dy) > v * d * .4) { m = d; e = [dx / d, dy / d]; } } if (e && !b.vp) { b.vx = e[0] * v; b.vy = e[1] * v; } } };
C.step = (S, I) => { const r = s0(S, I); C.kezbol(S); return r; }; })(typeof window !== 'undefined' ? window : globalThis);
