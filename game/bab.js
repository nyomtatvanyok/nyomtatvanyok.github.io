/* 12.0 – a 2. és 3. alakok rajzolója: a megbízás képei rétegekre vágva (bab/*.png, babadat.js), futás közben mozgatva.
   A test, a fej, a karok, a fegyver, a lábak, a kerekek és a lobogó részek külön rétegek. Az 1. szint az eredeti figura. */
(function (G) {
'use strict';
const F = Math.floor, { sin, cos, PI, min, max, abs, round, atan2, hypot, sign } = Math, TAU = PI * 2;
G.EvoKep = api => {
  const { X, A } = api, M = {}, I = {}, D = G.BAB, sor = [];
  /* járás üteme; nehéz alak lassabban lép */
  const JAR = { teknos: .7, lipot: .8, keny: .85, sztal: .8, exec: .8, lama: .8, nav: .9, oskov: .85, akcio: 1.2, kope: 1.25, hajdu: 1.15, joci: 1.1, ragcsi: 1.15 };
  /* ütésstílus: [hátrahúzás szöge, kicsapás szöge, előretolás, test dőlése]; f: a részek egymás után */
  const UT = { gabor1: [-.5, .3, 4, .1], gabor2: [-.9, .5, 3, .08], bnorbi1: [.35, -.15, 7, .08], bnorbi2: [-.4, .25, 8, .04, 1], nnorbi1: [.4, -.1, 5, .05], nnorbi2: [-.15, .1, 13, -.05], joci1: [-.12, .12, 5, .12], joci2: [-.2, .28, 4, .05, 1], pek1: [-.7, .28, 6, .12], pek2: [-.5, .6, 7, .16, 1], magus1: [-.6, .4, 5, .06], magus2: [-.7, .5, 5, .05], lipot1: [-.4, .5, 4, .06], lipot2: [-.5, .4, 4, 0, 1], teknos1: [-.2, .25, 10, .14], teknos2: [0, 0, 12, .08, 1], sheriff1: [-.35, 0, -4, -.04, 1], sheriff2: [-.3, 0, -5, -.05, 1], elek1: [-.4, .35, 6, .08], elek2: [0, 0, 13, 0, 1], hos1: [-.8, .7, 5, .1, 1], hos2: [-.6, .6, 6, .06, 1], exec1: [.4, -.5, 5, -.08], exec2: [.1, -.1, 3, .16], sun1: [-.3, .4, 5, .1], sun2: [-.1, .12, 7, .1], foldes1: [-.4, .45, 5, .08], foldes2: [-.1, .14, 6, .04], hajdu1: [-1.1, .9, 2, .04], hajdu2: [-.9, .9, 2, .06], croass1: [-.12, .04, -6, -.05], croass2: [-.12, .05, -6, -.03, 1], akcio1: [.3, -.1, 10, .12], akcio2: [0, 0, 15, -.05], kim1: [-.3, .2, 9, .1, 1], kim2: [-.3, .3, 5, .05], kope1: [-.7, .6, 6, .12], kope2: [-.25, .3, 7, .08], szabi1: [-.9, .8, 4, .1], szabi2: [-.5, .6, 5, .05, 1], ragcsi1: [-.2, .2, 4, .28], ragcsi2: [-.3, .3, 6, .05, 1], lama1: [-.35, .25, 3, 0, 1], lama2: [-.35, .25, 3, 0, 1], helyettes1: [.25, -.12, 14, .1], helyettes2: [-.15, .18, 9, .03], rkeeper1: [-.3, .3, 9, .06], rkeeper2: [-.35, .3, 9, .06], sztal1: [-.15, .12, 10, .1], sztal2: [-.08, .1, 4, .05], mao1: [-.4, .25, 14, .1], mao2: [-.5, .4, 5, .06], lisan1: [0, 0, 5, .12], lisan2: [-.5, .7, 7, .16], suni1: [-.5, .5, 5, .1], suni2: [-.5, .55, 5, .06], los1: [-.3, .5, 7, .05, 1], los2: [-.5, .35, 8, .08, 1], nav1: [-.9, .55, 5, .1], nav2: [-.4, .3, 6, .14], sanyi1: [-.8, .7, 7, .08, 1], sanyi2: [-.5, .4, 4, .06], uzemv1: [.25, -.15, 5, .06], uzemv2: [-.4, .3, 5, .02], eger1: [-.25, .12, 9, .1], eger2: [-.35, .4, 7, .1], keny1: [-.5, .35, 6, .14, 1], keny2: [-.4, .8, 6, .08, 1], gomboc1: [-.4, .55, 5, .18], gomboc2: [-.5, .7, 6, .08], oskov1: [-.4, .6, 7, .1, 1], oskov2: [-.3, .5, 9, .08, 1] };
  /* vágtában rajzolt ló: állva a lábai a test alá kerülnek */
  const ALL = { hajdu1: { h1: -.26, h2: -.2, e1: -.2, e2: .16, by: -3 } };
  const kepT = c => { let k = I[c]; if (!k) { k = I[c] = new Image(); k.jo = 0; k.onload = () => { k.jo = 1; }; k.onerror = () => { setTimeout(() => { if (I[c] === k) delete I[c]; }, 4000); }; k.src = 'bab/' + c + '.png'; sor.push(c); } k.t = performance.now(); if (sor.length > 14) { sor.sort((a, b) => (I[a] ? I[a].t : 0) - (I[b] ? I[b].t : 0)); if (!I[sor[0]] || k.t - I[sor[0]].t > 1500) delete I[sor.shift()]; } return k; };
  M.van = c => I[c] && I[c].jo ? 1 : 0;
  /* n: 0 az eredeti figura (azt a régi rajzoló adja), 1 és 2 az új alak */
  M.kesz = (c, n) => n > 0 && D[c + n] ? kepT(c).jo : 0;
  M.elo = c => { if (D[c + 1]) kepT(c); };
  const v = document.createElement('canvas'), q = v.getContext('2d'), FX = 100, FY = 150; v.width = 440; v.height = 400; /* 2× nagyítású munkalap: 220×200 képpont, talaj a 150. sorban */
  const sm = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); };
  /* a csapás menete: 0..0,33 felkészülés, ..0,5 találat, utána visszahúzás; vissza [szög-keverő, kitolás] */
  const csap = (t, U, i, db, kk) => { if (t === null) return [0, 0, 0]; if (U[4] && db > 1 && kk !== undefined) { if ((db - 1 - i) !== kk % db) return [0, 0, 0]; } else if (U[4] && db > 1) { const w = .55 / db; t = (t - i * w) / (1 - (db - 1) * w); if (t <= 0 || t >= 1) return [0, 0, 0]; } if (t < .33) { const k = sm(t / .33); return [U[0] * k, -abs(U[2]) * .45 * k, 0]; } if (t < .5) { const k = sm((t - .33) / .1); return [U[0] + (U[1] - U[0]) * k, U[2] * k - abs(U[2]) * .45 * (1 - k), 1]; } const k = sm((t - .5) / .5); return [U[1] * (1 - k), U[2] * (1 - k), 0]; };
  const kez = f => { const t = f.r.find(p => p.n === f.tip[0]) || f.r.find(p => p.r === 'T' || p.r === 'I') || 0; return t ? [t, t.p[0][0] + (f.tip[1] - t.p[0][0]) * .52, t.p[0][1] + (f.tip[2] - t.p[0][1]) * .52] : [0, f.w * .75, f.h * .5]; };
  /* két csontos láb: a csípőből és a bokából a térd */
  const terd = (H, B, a, b, el) => { let dx = B[0] - H[0], dy = B[1] - H[1], d = hypot(dx, dy); const m = a + b - .05; if (d > m) { dx *= m / d; dy *= m / d; d = m; } d = max(d, abs(a - b) + .1); const k = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(max(0, a * a - k * k)), ux = dx / d, uy = dy / d; return [[H[0] + ux * k + uy * h * el, H[1] + uy * k - ux * h * el], [H[0] + dx, H[1] + dy]]; };
  /* ennyivel kerülne az elforgatott láb alja a talaj alá */
  const lent = (p, r) => { const k = p.k[0], P = p.p[0], b = k[5] + k[3] - P[1]; let m = 0; for (const x of [k[4] - P[0], k[4] + k[2] - P[0]]) m = max(m, x * .8 * sin(r) + b * cos(r)); return max(0, m - b); };
  let hold = {}; /* a legutóbbi rajz kapcsolódási pontjai a világhoz képest */
  /* mozdulat összeállítása; po: idle|run|jump|fall|hurt|lose|win|spec|ujj */
  function rajz(c, n, po, fr, o) {
    const id = c + n, f = D[id], K = I[c], J = JAR[c] || 1, las = [1, .92, .8][n], t = fr * .055 * las, tam = o.tam === undefined ? null : o.tam, U = UT[id] || [-.4, .4, 5, .08], fut = /^run/.test(po), leveg = po === 'jump' || po === 'fall', leb = f.m === 'leb' || f.m === 'siklik', ph = (o.ph !== undefined && o.ph !== null ? o.ph : fr / 6) * .82 * J * las, TT = f.r.filter(p => p.r === 'T'), db = TT.length;
    let bx = 0, by = 0, br = 0, sx = 1, sy = 1; const fo = csap(tam, U, 0, 1), px = f.cx;
    if (tam !== null) { br += fo[0] < 0 && !fo[2] && tam < .4 ? -U[3] * sm(tam / .33) : U[3] * (fo[1] > 0 ? fo[1] / max(1, abs(U[2])) : 0); bx += fo[1] * .75; }
    if (po === 'spec') { by -= 1; if (!leb) { sy = 1.02; } }
    if (leb) by += sin(t * .9) * 1.6 - 1.6; else if (!fut && !leveg) by += sin(t) > .25 ? 1 : 0;
    if (fut) { if (f.m === 'lo') { br += sin(ph * 1.25) * .06; by -= abs(sin(ph * 1.25)) * 4; } else if (f.m === 'ugral') { const k = abs(sin(ph * .62)); by -= k * 9; sy = .96 + k * .06; } else if (f.m === 'billeg') { br += sin(ph * .8) * .1; } else if (f.m === 'kuszik') { sx = 1 + sin(ph) * .035; sy = 1 - sin(ph) * .035; br += .02; } else if (f.m === 'kerek' || f.m === 'gurul') { by += (F(ph * 1.6) & 1) * .8; br += .035; } else if (f.m === 'siklos') { by -= abs(sin(ph * .8)) * 1.8; br += .04; } else if (leb) br += .09; else { by += -abs(sin(ph)) * 2 + 1; br += n === 1 ? .07 : .05; } }
    if (leveg) { sy = po === 'jump' ? 1.03 : 1; br += po === 'jump' ? -.05 : .05; } if (o.fold > 0) { const k = o.fold; sy *= 1 - .09 * k; sx *= 1 + .06 * k; }
    if (po === 'hurt') { br -= .17; bx -= 4; } if (po === 'win' && !f.m) by -= abs(sin(fr / 9)) * 5; if (po === 'lose') { br -= f.m ? .28 : .1 + .9; if (!f.m) by -= 6; }
    const HOME = f.r.filter(p => p.r === 'L'), talp = HOME.length ? max(...HOME.map(p => p.p[2][1])) : 0, all = HOME.length > 1 && abs(HOME[0].p[2][1] - HOME[1].p[2][1]) > 2.5; /* futó pózban rajzolt alak: állva egyenes lábra áll */
    if (f.m && !leb && br && po !== 'lose') by -= abs(br) * f.w * (f.m === 'lo' ? .3 : .42);
    if (ALL[id] && !fut && !leveg) by += ALL[id].by;
    if (all && !fut && !leveg && po !== 'lose') { const p = HOME[0].p, m = hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) + hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]); by -= max(0, min(5, m - (talp - p[0][1]) - 1)); }
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 440, 400); q.imageSmoothingEnabled = false; const alap = [2, 0, 0, 2, (FX - px) * 2, (FY - f.h) * 2];
    const forg = (p, r, dx, dy, kx, ky) => { q.translate(p[0] + dx, p[1] + dy); if (r) q.rotate(r); if (kx) q.scale(kx, ky); q.translate(-p[0], -p[1]); };
    const testre = () => { q.setTransform(...alap); const g = leb ? f.h * .6 : f.h; q.translate(px + bx, g + by); q.rotate(br); q.scale(sx, sy); q.translate(-px, -g); };
    const ki = k => { if (k) q.drawImage(K, k[0], k[1], k[2], k[3], k[4], k[5], k[2], k[3]); };
    /* a test pontja a munkalapon */
    const vil = (x, y) => { const m = q.getTransform(); return [(m.a * x + m.c * y + m.e) / 2 - FX, (m.b * x + m.d * y + m.f) / 2 - FY]; };
    const rend = { F: 0, W: 0, S: 1, L: 1, B: 2 }, R = f.r.map((p, i) => [rend[p.r] !== undefined ? rend[p.r] : 3, -i, p]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); let li = 0, ti = db; const S0 = f.r.filter(p => p.r === 'S'); hold = {};
    for (const [, , p] of R) {
      if (o.nincs === p.n) continue;
      const P = p.p[0]; testre();
      if (p.r === 'L') {
        const [H, T0, B0] = p.p, a = hypot(T0[0] - H[0], T0[1] - H[1]), b = hypot(B0[0] - T0[0], B0[1] - T0[1]), i = HOME.indexOf(p), talpI = f.h - max(4, min(9, p.k[2] ? p.k[2][5] + p.k[2][3] - B0[1] : 5)), kr = (T0[0] - H[0]) * (B0[1] - H[1]) - (T0[1] - H[1]) * (B0[0] - H[0]); let el = kr >= 0 ? 1 : -1, bo = [B0[0], B0[1]], fp = 0; const H2 = vil(H[0], H[1]); H2[0] += px; H2[1] += f.h;
        if (fut) { el = 1; const w = ph + i * PI, lep = (n === 1 ? 13 : 16) * min(1.25, o.seb || 1), hx = H[0] + 1; bo = [hx + cos(w) * lep, talpI - max(0, sin(w)) * (n === 1 ? 9 : 10) + 0]; fp = sin(w) > 0 ? .55 * cos(w - .9) : 0; if (sin(w) > 0) fp = -cos(w) * .5 + .2; }
        else if (leveg) { el = 1; bo = i ? [H[0] + 8, H[1] + (a + b) * .72] : [H[0] - 8, H[1] + (a + b) * .86]; fp = i ? -.15 : .55; } else if (po === 'hurt') bo = [B0[0] + 3, B0[1]]; else if (tam !== null && i) bo = [B0[0] + max(0, fo[1]) * .4, B0[1]];
        let szt = 0; if (all && !fut && !leveg && po !== 'lose') { el = 1; bo = [H[0] + (i ? 7 : -6) + (tam !== null ? (i ? max(0, fo[1]) * .8 + 2 : -3) : 0), talpI]; szt = 1; } if (po === 'lose') { bo = [B0[0], B0[1]]; }
        const [T1, B1] = terd(H2, bo, a, b, el), r1 = atan2(T1[1] - H2[1], T1[0] - H2[0]) - atan2(T0[1] - H[1], T0[0] - H[0]), r2 = atan2(B1[1] - T1[1], B1[0] - T1[0]) - atan2(B0[1] - T0[1], B0[0] - T0[0]), rf = fut || leveg || szt ? fp - p.e[0] * PI / 180 : 0; /* p.e: a rajzon mennyire lóg a lábfej */
        q.setTransform(...alap); q.lineCap = 'round'; for (const [vs, k] of [[2, 0], [0, 1]]) { q.lineWidth = p.e[1] + vs; for (const [u, w, sz] of [[H2, T1, p.e[2]], [T1, B1, p.e[3]]]) { q.strokeStyle = k ? 'rgb(' + sz + ')' : '#1c100c'; q.beginPath(); q.moveTo(u[0], u[1]); q.lineTo(w[0], w[1]); q.stroke(); } } forg(B0, rf, B1[0] - B0[0], B1[1] - B0[1]); ki(p.k[2]); q.setTransform(...alap); forg(T0, r2, T1[0] - T0[0], T1[1] - T0[1]); ki(p.k[1]); q.setTransform(...alap); forg(H, r1, H2[0] - H[0], H2[1] - H[1]); ki(p.k[0]); continue; }
      let r = 0, dx = 0, dy = 0, kx = 0, ky = 0, z9 = 0;
      if (p.r === 'S') { const i = S0.indexOf(p); if (f.tron) { /* a hordozók lába: a talp a földön, a test mozgása nem viszi */ const w = ph * 1.25 + (i & 1) * PI + (i > 1 ? 1.4 : 0); q.setTransform(...alap); if (fut) { r = cos(w) * .5; dy = -max(0, sin(w)) * 3; } else if (leveg) r = i & 1 ? .4 : -.3; }
        else if (f.m === 'lo') { const el = P[0] > f.w * .5 ? 1.1 : 0; if (fut) { const w = ph * 1.25 + el + (i & 1) * .6; r = -cos(w) * (n === 2 ? .34 : .62); dy = -max(0, sin(w)) * 3 - lent(p, r) * .8; } else if (leveg) r = P[0] > f.w * .5 ? -.55 : .5; else if (ALL[id]) r = ALL[id][p.n] || 0; else if (tam === null) r = i === 0 && F(fr / 70) % 4 === 1 ? -.18 * abs(sin(fr / 6)) : 0; }
        else if (f.m === 'kuszik') r = sin((fut ? ph : t * .6) + i * 1.5) * (fut ? .22 : .05); else if (f.m === 'siklos') { r = fut ? sin(ph * .9 + i * 1.6) * .16 : 0; dy = fut ? -max(0, cos(ph * .9 + i * 1.6)) * 4 : 0; }
        else if (fut) { const w = ph + i * PI; r = -cos(w) * .42; dy = -max(0, sin(w)) * 4 - lent(p, r); } else if (leveg) r = i ? -.35 : .4; else if (tam !== null && i) dx = max(0, fo[1]) * .35; if (!leveg && !fut && !f.tron) dy -= by * .9; }
      else if (p.r === 'F') { const i = f.r.indexOf(p); r = sin(t * 1.3 + i * 1.7) * .055 + (fut ? sin(ph * 1.2 + i) * .07 - .05 : 0) + (leveg ? (po === 'jump' ? .14 : -.16) : 0); if (/^(gz|fu\d|cs|goz|por|erm|morz)/.test(p.n)) { r *= .4; dy = -abs(sin(t + i)) * 2; } }
      else if (p.r === 'W') { kx = 1 + sin(t * 2.1) * .05; ky = 1 + cos(t * 1.7) * .03; r = sin(t * 1.4) * .05 - (fut ? -.12 : 0); }
      else if (p.r === 'H') { r = sin(t * .8 + .8) * .018 + (fut ? sin(ph * 2 + .7) * .025 : 0) + (tam !== null ? fo[0] * -.05 : 0) + (po === 'hurt' ? .12 : 0); dy = fut || sin(t - .5) <= .25 ? 0 : 0; if (po === 'idle' && F(fr / 90) % 5 === 3) r += .05; }
      else if (p.r === 'Z') { q.setTransform(...alap); if (fut) dy = -abs(sin(ph * 1.25 + P[0] * .02)) * 1.4; else if (tam !== null) dx = fo[1] * .12; if (leveg) dy = by; }
      else if (p.r === 'K') r = (o.gur !== undefined && o.gur !== null ? o.gur : fut ? ph * 6 : 0) / max(5, p.e) + (tam !== null && f.m === 'kerek' ? fo[1] * .05 : 0);
      else if (p.r === 'T') { const i = --ti, z = csap(tam, U, i, db, o.utk); z9 = z[1]; r = z[0] * (p.n === 'orr' ? .1 : 1); dx = max(-3, min(3, z[1])); r += sin(t * .9 + i * 1.3) * .03 + (fut && tam === null ? sin(ph + i * PI) * .1 : 0) + (po === 'jump' ? -.12 : po === 'fall' ? .1 : 0) + (po === 'win' || po === 'ujj' ? -.35 + sin(fr / 6 + i) * .15 : 0) + (po === 'spec' ? -.28 + sin(fr / 9 + i) * .08 : 0); if (o.gun && p.n === f.tip[0]) { r *= .3; dx *= .5; } }
      else if (p.r === 'I') r = sin(t * .7) * .04 + (po === 'idle' && F(fr / 80) % 4 === 2 ? -.12 : 0) + (tam !== null ? fo[0] * .3 : 0);
      if (f.m === 'gurul' && p.r === 'B') { r += (o.gur || 0) / 40; if (r) { q.setTransform(...alap); const k = f.g || [56, 44]; forg(k, r % TAU, 0, by); ki(p.k[0]); continue; } }
      if (id === 'mao1' && p.n === 'okl' && tam !== null && !o.gun) { dx = z9 * 2.6; if (dx > 4) { q.lineCap = 'butt'; for (const [w, s] of [[11, '#3a2410'], [9, '#f0d09a'], [4, '#fbe6bc']]) { q.lineWidth = w; q.strokeStyle = s; q.beginPath(); q.moveTo(P[0] + 1, P[1] + 2); q.lineTo(P[0] + dx + 4, P[1] + 5); q.stroke(); } } }
      forg(P, r, dx, dy, kx, ky);
      if (p.r === 'T' && p.n === f.tip[0]) { hold.tip = vil(f.tip[1], f.tip[2]); if (o.gun) { const [, hx, hy] = kez(f); hold.hand = vil(hx, hy); q.save(); q.beginPath(); q.arc(P[0], P[1], hypot(hx - P[0], hy - P[1]) + 3, 0, TAU); q.clip(); ki(p.k[0]); q.restore(); continue; } }
      if (f.kez && p.n === 'kar') hold.kez = vil(f.kez[0], f.kez[1]);
      ki(p.k[0]); }
    if (!hold.tip) { testre(); hold.tip = vil(f.tip[1] || f.w, f.tip[2] || f.h * .5); } if (o.gun && !hold.hand) { testre(); const [, hx, hy] = kez(f); hold.hand = vil(hx, hy); }
    q.setTransform(1, 0, 0, 1, 0, 0); if (o.szin) { q.globalCompositeOperation = 'source-atop'; q.globalAlpha = o.al || .8; q.fillStyle = o.szin; q.fillRect(0, 0, 440, 400); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; }
    return f; }
  /* az ostor: a kéztől a végéig, csak a csapáskor feszül ki; m: fémszál (2.), 3.: fény fut a szíjban */
  const ostor = (x, y, d, z, n, tam, fr, cel, ar) => { const k = hold.kez; if (!k) return; const hx = x + d * k[0] * z, hy = y + k[1] * z, N = 22, P = []; let vx, vy, hul = 0; if (tam === null) { vx = hx - d * 20 * z; vy = hy + 24 * z; } else if (tam < .33) { const u = sm(tam / .33); vx = hx - d * (20 + 26 * u) * z; vy = hy + (24 - 44 * u) * z; hul = u; } else if (tam < .5) { const u = sm((tam - .33) / .1), tx = cel ? cel[0] : hx + d * 92 * z, ty = cel ? cel[1] : hy + 26 * z; vx = hx - d * 46 * z * (1 - u) + (tx - hx) * u; vy = hy - 20 * z * (1 - u) + (ty - hy) * u; hul = 1 - u; } else { const u = sm((tam - .5) / .5), tx = cel ? cel[0] : hx + d * 92 * z, ty = cel ? cel[1] : hy + 26 * z; vx = tx + (hx - d * 20 * z - tx) * u; vy = ty + (hy + 24 * z - ty) * u; hul = u * (1 - u) * 3; }
    for (let i = 0; i <= N; i++) { const u = i / N, w = sin(u * PI); P.push([hx + (vx - hx) * u + (tam === null ? -d * w * 5 * z : 0), hy + (vy - hy) * u + w * (tam === null ? 9 : 5 - 20 * hul) * z + sin(u * 11 - fr * .5) * hul * 5 * u * z]); }
    const huz = (sz, w) => { X.strokeStyle = sz; X.lineWidth = w; X.beginPath(); P.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.stroke(); }; huz('#1c100a', 4 * z); huz(n === 2 ? '#54422e' : '#7a4a22', 2.2 * z);
    X.fillStyle = n === 2 ? '#c8ccd4' : '#d0d4dc'; for (let i = 2; i < N; i += 3) X.fillRect(P[i][0] - 1, P[i][1] - 1, 2 * z, 2 * z); if (n === 2 && ar > 0) { const m = F(ar * N); for (let i = 0; i < m && i < N; i++) { X.strokeStyle = i % 3 ? '#8fe4ff' : '#fff'; X.lineWidth = 1.6 * z; X.beginPath(); X.moveTo(P[i][0], P[i][1]); X.lineTo(P[i + 1][0], P[i + 1][1]); X.stroke(); } }
    const e = P[N]; X.fillStyle = '#1c100a'; X.fillRect(e[0] - 3 * z, e[1] - 3 * z, 6 * z, 6 * z); X.fillStyle = n === 2 ? '#e8b840' : '#b8bcc8'; X.fillRect(e[0] - 2 * z, e[1] - 2 * z, 4 * z, 4 * z); };
  M.alak = (c, n, po, x, y, d, z, fr, o) => {
    o = o || {}; po = String(po || 'idle').replace(/^h_/, '').replace(/^idle\d?$/, 'idle'); if (/^(hatra|ketkez|dob)$/.test(po)) po = 'spec'; if (/^(pancel|tocsa)$/.test(po)) po = 'lose'; if (po === 'fust') po = 'hurt';
    if (!(n > 0)) return api.elso ? api.elso(c, po, x, y, d, z, fr, o) : 0; if (!M.kesz(c, n)) return 0;
    const f = rajz(c, n, po, fr, o); X.save(); X.imageSmoothingEnabled = false; X.translate(round(x * 2) / 2, round(y * 2) / 2); X.scale(d * z, z); X.drawImage(v, 0, 0, 440, 400, -FX, -FY, 220, 200); X.restore();
    if (f.kez && !o.szin && !o.gun) ostor(x, y, d, z, n, o.tam === undefined ? null : o.tam, fr, o.cel, o.ar);
    if (o.gun && A[o.gun] && hold.hand) { const g = A[o.gun], a = o.aa && o.sh > 0 ? max(-1.35, min(1.2, o.aa)) : 0, gz = z * [1, 1.15, 1.35][n], vis = o.sh > 10 ? -2.5 : 0; X.save(); X.translate(x + d * hold.hand[0] * z, y + hold.hand[1] * z); X.scale(d * gz, gz); X.rotate(a); X.drawImage(api.img, g[0], g[1], g[2], g[3], -4 + vis, -g[3] / 2 - 1, g[2], g[3]); if (o.muz > 0) { X.fillStyle = '#fff7d0'; X.fillRect(g[2] - 2, -4, 7, 6); X.fillStyle = '#ffb03a'; X.fillRect(g[2] + 4, -2, 4, 3); } X.restore(); }
    return 1; };
  /* egy pillanatkép (a régi hívások neveivel) */
  const PO = { i: ['idle'], r: ['run'], j: ['jump'], a: ['idle', .42], s: ['spec'], h: ['hurt'], l: ['lose'], w: ['win'] };
  M.kocka = (c, n, x, y, d, z, szin, forg, le, al) => { const m = +n[0], p = PO[n[1]] || PO.i; if (!m) return M.alak(c, 0, p[0], x, y, d, z, 0, {}); if (forg) { X.save(); X.translate(x, y - M.magas(c, m) * z / 2); X.rotate(forg); X.translate(-x, -(y - M.magas(c, m) * z / 2)); } const ok = M.alak(c, m, p[0], x, y, d, z, api.fr ? api.fr() : 0, { szin: szin || 0, al, tam: p[1], ph: n[1] === 'r' ? (+n[2] || 0) * 1.3 : null }); if (forg) X.restore(); return ok; };
  M.magas = (c, n) => n > 0 && D[c + n] ? D[c + n].h : ({ hajdu: 92, lisan: 94 })[c] || 51;
  M.szeles = (c, n) => { const f = n > 0 && D[c + n]; return f ? [-f.cx, f.w - f.cx] : c === 'hajdu' ? [-44, 46] : c === 'lisan' ? [-43, 43] : c === 'kope' ? [-24, 40] : [-20, 22]; };
  M.kez = (c, n) => { const f = n > 0 && D[c + n]; return f ? [f.tip[1] - f.cx, f.tip[2] - f.h] : [20, -30]; };
  M.resz = (c, n, nev) => { const f = D[c + n], p = f && f.r.find(q => q.n === nev), k = p && p.k[0]; return k && I[c] && I[c].jo ? [I[c], k[0], k[1], k[2], k[3], k[4], k[5]] : 0; }; M.pont = () => hold; M.tusi = () => 0; M.kell = () => 0; M.arcKesz = () => 0;
  /* kis fejkép a 2. és 3. szintről: a figura nyugalmi rajzának feje */
  M.arcRaj = (g, c, n, x, y, m) => { const f = n > 0 && M.kesz(c, n) && D[c + n]; if (!f) return 0; const h = f.r.find(p => p.n === 'fej') || f.r.find(p => p.r === 'H'), k = h && h.k[0], w = k ? max(k[2], k[3]) * 1.12 : min(f.w, f.h) * .7, X0 = k ? k[4] + k[2] / 2 - w / 2 : (f.w - w) / 2, Y0 = k ? k[5] + k[3] / 2 - w * .5 : 0, z = m / w; g.save(); g.beginPath(); g.rect(x, y, m, m); g.clip(); g.imageSmoothingEnabled = false; g.translate(x, y); g.scale(z, z); g.translate(-X0, -Y0); const R = f.r.slice().sort((a, b) => (a.r === 'B' ? -1 : 0) - (b.r === 'B' ? -1 : 0)); for (const p of [R[0]].concat(R.slice(1).reverse())) for (const q of p.k) if (q) g.drawImage(I[c], q[0], q[1], q[2], q[3], q[4], q[5], q[2], q[3]); g.restore(); return 1; }; M.arc = (c, n, x, y, m) => M.arcRaj(X, c, n, x, y, m);
  return M;
};
})(typeof window !== 'undefined' ? window : globalThis);
