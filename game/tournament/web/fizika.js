/* Az utolsó pékség 3 – hiteles mozgás: helyben maradó talp, súlypont, rugós törzs, félig szabadon eső végtagok,
   kétkezes fogás, nehéz tárgyak, egyedi mozdulatok, a fertőzés mozgása */
'use strict';
/* a második kéz helye a fegyver nyelén (méter, a jobb marok az origó; mínusz = a fegyver vége felé) */
const FOG2 = { pek: -.42, erno: -.44, harcsa: -.42, turul: -.32, radioleo: -.28, kalman: -.38, uzemv: -.3, huba: .3 };
/* a kézi fegyver hossza a markolattól (m) */
const FEGH = { arnold: .26, bela: .5, elemer: .6, erno: 1, erzsi: .55, ferenc: .73, geza: .52, harcsa: 1.06, helga: .9, huba: .56, kalman: .95, lajos: .91, marika: .36, milliardos: .81, nav: .33, pali: .55, pek: 1.04, radioleo: .59, roland: 1.08, szandi: 1.07, szavarius: .67, tibi: .63, tomi: .52, tulaj: .8, turul: .74, ubi: .56, ubul: .49, uzemv: .64, valdo: .87 };
/* lengő, súlyos kézi tárgyak: mennyire lóg és leng */
const LENG = { nav: 1, erzsi: 1, ramona: .7, imre: .8, joci: .4, bela: .3, balint: 0 };
/* ---- csontváz ---- */
{ const V = Vaz.prototype, OLD = V.old;
  V.ragP = function (n, t, sh, L, dt) { /* a végtag vége saját lendülettel esik, a mozdulat csak húzza maga után */
    const w = this.rw || 0; let r = this.rg[n]; if (w < .02) { if (r) this.rg[n] = null; return t; } if (!r) r = this.rg[n] = { p: t.slice(), o: t.slice() }; const st = max(1, min(3, Math.round(dt * 60))), k = this.rk || .08, gr = (this.tal || 0) + (n[0] === 'f' ? .07 : .05);
    for (let i = 0; i < st; i++) { const p = r.p, q = [0, 1, 2].map(j => p[j] + (p[j] - r.o[j]) * .94 + (t[j] - p[j]) * k); q[1] -= .0044; if (q[1] < gr) { q[1] = gr; for (const j of [0, 2]) q[j] = lp(q[j], p[j], .35); } r.o = p; r.p = q; }
    const d = sub(r.p, sh), l = ln(d); if (l > L) r.p = add(sh, mul(d, L / l)); return lp3(t, r.p, w); };
  V.old = function (p, h, tuk, nez, dt = 1 / 60) {
    if (!this.rg) this.rg = {}; if (!!tuk !== !!this.tkf) { this.tkf = tuk; this.lz = null; for (const n in this.rg) if (this.rg[n]) { this.rg[n].p[0] *= -1; this.rg[n].o[0] *= -1; } if (this.el) this.el.x *= -1; }
    if (h.moz) { p = Float32Array.from(p); const X = tuk ? -h.x : h.x, yaw = tuk ? -h.yaw : h.yaw, cy = Math.cos(yaw), sy = sin(yaw), LK = this.lk, n = max(1, dt * 60);
      /* súlypont: a törzs lendületből dől indulásnál és megállásnál */
      const E = this.el || (this.el = { x: X, z: h.z, vx: 0, vz: 0, d: 0, o: 0 }); let vx = (X - E.x) / n, vz = (h.z - E.z) / n; if (abs(vx) > .4) vx = E.vx; E.x = X; E.z = h.z; const ax = vx - E.vx, az = vz - E.vz; E.vx = lp(E.vx, vx, 1 - Math.pow(.8, n)); E.vz = lp(E.vz, vz, 1 - Math.pow(.8, n)); E.d = lp(E.d, cl((ax * sy + az * cy) * 190, -9, 11), .22); E.o = lp(E.o, cl((ax * cy - az * sy) * 170, -7, 7), .22); p[PN.hp] += E.d * .6; p[PN.sp] += E.d * .4; p[PN.hr] -= E.o * .5;
      /* a letett talp nem csúszik: ha a test elhagyta, a láb lép egyet */
      if (h.moz === 2 && abs(p[PN.fp]) < 6 && abs(p[PN.fr]) < 6 && abs(p[PN.fy]) < .02) { const fw = p[PN.fw] * D2, c2 = Math.cos(yaw + fw), s2 = sin(yaw + fw), L = this.lz || (this.lz = {}), thr = h.thr || .15;
        for (const [a, b] of [['l', 'r'], ['r', 'l']]) { const lx = p[PN['f' + a + 'x']] * LK, lz = p[PN['f' + a + 'z']] * LK, D = [X + lx * c2 + lz * s2, h.z - lx * s2 + lz * c2]; let K = L[a]; if (!K) K = L[a] = { x: D[0], z: D[1], u: 0 }; const le = p[PN['f' + a + 'y']] > .035;
          if (le) { K.x = D[0]; K.z = D[1]; K.u = 0; continue; } const t = Math.hypot(D[0] - K.x, D[1] - K.z), m = L[b];
          if (!K.u && t > .75) { K.x = D[0]; K.z = D[1]; } else if (!K.u && (t > thr * 2.1 || t > thr && !(m && m.u))) { K.u = .001; K.fx = K.x; K.fz = K.z; }
          let e = 0; if (K.u) { K.u = min(1, K.u + n / (t > .4 ? 5 : 7)); const s = sm(K.u); K.x = lp(K.fx, D[0], s); K.z = lp(K.fz, D[1], s); e = sin(K.u * PI); if (K.u >= 1) K.u = 0; }
          const wx = K.x - X, wz = K.z - h.z; p[PN['f' + a + 'x']] = (wx * c2 - wz * s2) / LK; p[PN['f' + a + 'z']] = (wx * s2 + wz * c2) / LK; if (e) { p[PN['f' + a + 'y']] += e * .075; p[PN['f' + a + 'p']] += (K.u < .5 ? 24 : -8) * e; } } }
      else this.lz = null; } else { this.lz = null; this.el = null; }
    return OLD.call(this, p, h, tuk, nez, dt); };
}
/* ---- egyedi alapállás-mozdulatok ---- t: 0..1; a kijelölt testrészek célértékei */
const hul = (t, n) => sin(t * PI * 2 * n), GE = {
  palca: [80, t => ({ bs: 360 * sm(t), Rx: -.5, Ry: -.25, Rz: .55, Rg: .8, hr: -3 })], szemuveg: [70, t => ({ Lx: .02, Ly: .5 + .03 * hul(t, 2), Lz: .36, Le: 60, Lt: 120, Lg: .6, np: -8, hp: -4 })],
  ora: [100, t => ({ Lx: -.12, Ly: -.02, Lz: .46, Le: 40, Lt: 150, Lg: .8, np: 24, nw: 8, lk: .15, b: .3 })], ingujj: [90, t => ({ Lx: -.02, Ly: -.18, Lz: .5, Lg: .9, Rx: -.02 + .04 * hul(t, 2), Ry: -.12, Rz: .48, Rg: .8, np: 18, lk: .3 })],
  telefon: [120, t => ({ Lx: .26, Ly: .38, Lz: .1, Le: 40, Lt: 100, Lg: .8, nr: 12, lk: .3, j: .2 + .3 * abs(hul(t, 5)), sp: 8 })], rang: [44, t => ({ b: t % .3 < .12 ? 1 : -.4, i: t % .3 < .12 ? 1 : 0, nr: 5 * hul(t, 3) })],
  szagol: [100, t => ({ hy: -.36, hp: 30, sp: 22, np: -30 + 5 * hul(t, 5), nw: 26 * hul(t, 1), lk: .1, Lx: .3, Ly: -.8, Lz: .45, flk: 20, frk: 26 })], vakar: [80, t => ({ Rx: -.2, Ry: .52 + .05 * hul(t, 7), Rz: .12, Re: 80, Rg: .4, nr: -14, np: 8 })],
  ujjak: [120, t => ({ Lg: .4 + .4 * hul(t, 4), Rg: .4 - .4 * hul(t, 4), Lx: .42 + .1 * hul(t, 1), Ly: .25, Lz: .6, Rx: -.42 - .1 * hul(t, 1), Ry: .1, Rz: .6, Lt: 160, np: -6 })],
  has: [80, t => ({ Lx: .02, Ly: -.4, Lz: .42 + .05 * abs(hul(t, 2)), hp: -8, cp: -4, j: .3 })], derek: [110, t => ({ hp: -10, sp: -8, Rx: -.36, Ry: -.6, Rz: -.22, Re: 80, np: -8, b: .8, j: .5 })], nyak: [90, t => ({ nr: 24 * hul(t, 1), np: 6, hr: 2 * hul(t, 1), Lx: .35, Rx: -.4, cp: -3 })],
  vall: [70, t => ({ Lx: -.22, Ly: .16, Lz: .22 + .05 * hul(t, 3), Lg: .4, nw: -20, np: 8, lk: .2 })], ropog: [90, t => ({ Lx: .02, Ly: -.02, Lz: .5, Lg: 1, Rx: -.02, Ry: -.02, Rz: .5, Rg: .9, Le: 60, Re: 60, np: 10, cp: 6 })],
  pasztaz: [90, t => ({ nw: 50 * Math.round(hul(t, 1) * 3) / 3, np: 0, lk: 0 })], tiszt: [80, t => ({ Lx: .14, Ly: .52, Lz: .22, Le: 70, Lg: .05, hp: -4, cp: -5, np: -4 })], asit: [110, t => ({ j: 1.1 * sm(min(1, 3 * min(t, 1 - t))), np: -14, Lx: .1, Ly: .42, Lz: .32, Lg: .5, i: 1, lk: .3 })],
  ideg: [70, t => ({ nw: 30 * hul(t, 5), hy: -.08, Lx: .3, Ly: .3, Lz: .2, j: .4 })], ugral: [80, t => ({ hy: -.05 + .05 * abs(hul(t, 4)), hx: .04 * hul(t, 2), Lx: .2, Ly: .1, Lz: .5, Lg: 1 })]
};
const GESZK = { sanyi: ['palca', 'palca', 'szemuveg'], patkany: ['szagol', 'vakar', 'szagol'], rozalia: ['ujjak'], balint: ['ora', 'ingujj'], joci: ['telefon', 'rang', 'telefon'], norbi: ['ora', 'ugral'], ellenor: ['telefon', 'ora'], tulaj: ['derek', 'tiszt'], nav: ['ora', 'szemuveg'], pek: ['derek', 'ropog'], uzemv: ['has', 'ropog'], ramona: ['ora', 'vall'], pali: ['asit', 'vakar'], pista: ['ideg'], geza: ['asit', 'nyak'] };
const GESZA = { boxer: ['nyak', 'ugral'], laza: ['asit', 'nyak'], fegy: ['nyak', 'vall'], oreg: ['derek', 'vakar'], szumo: ['has', 'ropog'], elegans: ['vall', 'ingujj'], lebeg: ['ujjak'], robot: ['pasztaz'], orias: ['ropog', 'has'], orult: ['ideg', 'vakar'], mago: ['ujjak'], lovag: ['tiszt', 'nyak'], roller: ['vall', 'nyak'], maci: ['has', 'vakar'] };
/* ---- harcos ---- */
const RT = ['sp', 'sw', 'sr', 'cp', 'cw', 'cr', 'np', 'nr'].map(n => PN[n]);
{ const H = Harcos.prototype, TART = H.tartas, UJ = H.uj;
  H.uj = function () { UJ.call(this); this.rsz = null; this.ge = null; this.gv = 0; this.nyu = 0; this.lokF = null; this.huz = 0; if (this.v) { this.v.fh = FEGH[this.c]; this.v.rw = 0; this.v.k2 = 0; this.v.rg = {}; this.v.lz = null; } };
  /* a találat lökése a törzs rugóiba: hely, erő szerint */
  H.lok = function (cy, d, big, sz) { const e = min(1.6, .45 + d * .07) * (big ? 1.25 : 1), o = (cy - this.y) / this.mag, S = this.rsz; if (!S) return; const r = rnd() < .5 ? -1 : 1, v = (n, x) => { S.v[RT.indexOf(PN[n])] += x * e; }; if (sz === 'l' || o < .38) { v('sr', 7 * r); v('sp', 6); this.bic = { t: 0, s: r, e }; } else if (o > .7) { v('np', -9); v('nr', 8 * r); v('cw', 5 * r); v('cp', -3); } else { v('sp', 7); v('cp', 6); v('np', 5); v('sw', 4 * r); } };
  H.tartas = function (dt) {
    const o0 = TART.call(this), st = this.st, V = this.v, J = this.H; if (this.jeg > 0 && st === 'toro') return this.pz || o0; const p = this.pz = Float32Array.from(o0), n = max(1, (dt || 1 / 60) * 60), nyug = st === 'all' && !this.fp_;
    /* egyedi mozdulat, ha épp nem történik semmi */
    const b = this.be, bek = nyug && !this.vedo && !this.gugg && !this.targy && abs(this.vx) < .3 && !b.x && !b.y && J.all_ === 'harc'; this.nyu = bek ? this.nyu + n : 0;
    if (!this.ge && this.nyu > (this.gk || 130)) { const L = this.csup ? CSGE(this.c) : GESZK[this.c] || GESZA[this.K.A ? this.K.A[0] : ''] || ['nyak'], k = L[Math.floor(rnd(L.length))]; this.ge = { g: GE[k], t: 0, w: 0 }; this.gk = rnd(420, 200); this.nyu = 0; }
    if (this.gyut && nyug && !this.ge) { this.ge = { g: GE[this.gyut], t: 0, w: 0 }; this.gyut = 0; }
    if (this.ge) { const G = this.ge; G.t += n; const u = G.t / G.g[0]; G.w = bek && u < .86 ? min(1, G.w + .1 * n) : max(0, G.w - .13 * n); if (u >= 1 || !bek && G.w <= 0 || !nyug) this.ge = null; else { const q = G.g[1](min(1, u)); for (const k in q) p[PN[k]] = lp(p[PN[k]], q[k], sm(G.w)); } }
    this.fertMoz(p, n, nyug);
    /* rugós törzs: a csípő indít, a mellkas és a fej utánamegy, túllendül */
    if (!this.rsz) this.rsz = { x: RT.map(i => p[i]), v: RT.map(() => 0) }; const S = this.rsz; for (let s = 0; s < Math.min(3, Math.round(n)); s++) RT.forEach((i, k) => { S.v[k] += (p[i] - S.x[k]) * .34 - S.v[k] * .52; S.x[k] += S.v[k]; }); RT.forEach((i, k) => { if (abs(S.x[k] - p[i]) > 70) { S.x[k] = p[i]; S.v[k] = 0; } p[i] = S.x[k]; });
    /* lábra kapott ütés: megbicsaklik */
    if (this.bic) { const B = this.bic; B.t += n; const w = sin(min(1, B.t / 20) * PI) * B.e; p[PN.hy] -= .09 * w; p[PN.hr] += 9 * w * B.s; p[PN[B.s > 0 ? 'flz' : 'frz']] -= .08 * w; if (B.t > 20) this.bic = null; }
    /* a nehéz kézi tárgy lemarad, belendül, visszaleng */
    const lg = LENG[this.c]; if (lg) { const a = p[PN.hw] + p[PN.cw] + p[PN.Rx] * 60, d = this.lgA === undefined ? 0 : cl(a - this.lgA, -14, 14); this.lgA = a; const s = this.lgS || (this.lgS = { x: 0, v: 0 }); s.v += -s.x * .045 - s.v * .07 - d * .42 * lg; s.x = cl(s.x + s.v, -75, 75); p[PN.bs] += s.x; p[PN.bp] += abs(s.x) * .15; }
    /* félig szabad végtagok esés közben */
    const rw = this.fp_ ? 0 : st === 'rep' ? .85 : st === 'ko' ? .8 : st === 'fek' ? .75 : st === 'fogva' ? .6 : 0; V.rw = rw ? min(rw, (V.rw || 0) + .16 * n) : (V.rw || 0) * Math.pow(.72, n); V.rk = st === 'rep' ? .05 : st === 'fek' || st === 'ko' ? .09 : .07;
    /* kétkezes fogás: a bal kéz a nyélen marad, ha a mozdulat nem használja másra */
    const f2 = FOG2[this.c]; let k2 = 0; if (f2 !== undefined && !this.civ && !this.targy && !this.csup && !this.ge) { V.f2 = f2; if (st === 'all' || st === 'blokk') k2 = 1; else if (st === 'tam' && this.M && this.M.h && this.M.h[0] && this.M.h[0].fegyver) k2 = 1; } if (this.ell_k > 0) k2 = this.ell_k; V.k2 = lp(V.k2 || 0, k2, k2 ? .16 : .4); V.k2kez = this.ell_k > 0 ? 1 : 0; return p; };
  /* a LOS-fertőzés mozgása: 20% rángás, 40% megtorpanás, 60% gépies, 80% zavar, és ellenállás */
  H.fertMoz = function (p, n, nyug) { const J = this.H, w = this.fe || J.fert && J.fert[this.c] || 0; this.ell_k = 0; if (w < .15) return; if (this.civ) { p[PN.nr] += 7 * w * sin(J.ido * .8 + this.i); return; } const T = this.ft_ = (this.ft_ || 0) + n;
    if (!this.fr || T > this.fr.v) { const r = rnd(); this.fr = { t: T, v: T + rnd(190, 70) * (1.2 - w * .5), k: w >= .6 && r < .34 ? 'ell' : w >= .4 && r < .6 ? 'all' : 'rang', s: rnd() < .5 ? 1 : -1 }; } const F = this.fr, a = T - F.t;
    if (F.k === 'rang' && a < 14) { const q = sin(a / 14 * PI * 3) * F.s * (6 + 12 * w); p[PN.nw] += q; p[PN.nr] += q * .7; p[PN.Lx] += q * .006; p[PN.cw] += q * .3; }
    if (nyug) { if (F.k === 'all' && a < 34 && this.fall) { p.set(this.fall); p[PN.lk] = 0; p[PN.np] = 0; } else this.fall = Float32Array.from(p); if (F.k === 'ell' && a < 66 && abs(this.vx) < .3) { const e = sm(min(1, a / 12, (66 - a) / 12)); p[PN.Rx] = lp(p[PN.Rx], -.1, e); p[PN.Ry] = lp(p[PN.Ry], .25 + .06 * sin(T * .9), e); p[PN.Rz] = lp(p[PN.Rz], .72 + .05 * sin(T * 1.3), e); p[PN.sp] += 12 * e; p[PN.b] = -1; this.ell_k = e; }
      if (w >= .6) { const g = w >= .9 ? 5 : 4; if (!this.fq || T - this.fqt >= g) { this.fq = Float32Array.from(p); this.fqt = T; } else p.set(this.fq); p[PN.hr] = p[PN.hr] * .3; } }
    if (w >= .8 && (T * .37 | 0) % 41 === 0) { p[PN.cw] += rnd(18, -18); p[PN.np] += rnd(16, -16); p[PN.hx] += rnd(.05, -.05); } };
}
/* ---- tárgyak: tömeg, fogás, új nehéz darabok ---- */
Object.assign(TARGY, {
  suto: { n: 'Ipari sütő', N: 1, r: .5, m: 1.15, dob: 30, suly: 150, kabel: 1, robban: 1, tor: ['fem', 22, 'uveg', 14], hang: 'fem', rajz: G => { G.b(0, .58, 0, .86, 1.08, .62, 'b4bcc2', 4); for (let i = 0; i < 3; i++) { G.b(-.07, .28 + i * .33, .315, .62, .27, .02, '20242a', 12); G.b(-.07, .28 + i * .33, .327, .5, .17, .01, 'ff8020', 5); G.b(-.07, .43 + i * .33, .35, .56, .025, .03, 'e0e4e8', 4); } G.b(.33, .6, .315, .14, .9, .02, '181c22', 12); G.b(.33, .92, .33, .09, .05, .01, '40ff80', 5); for (let i = 0; i < 4; i++) G.c([.33, .3 + i * .13, .32], [.33, .3 + i * .13, .35], .03, .03, 'd8dce0', 4, 8); for (const x of [-.36, .36]) for (const z of [-.24, .24]) G.b(x, .03, z, .08, .06, .08, '30343a', 12); } },
  huto: { n: 'Hűtőszekrény', N: 1, r: .4, m: 1.55, dob: 26, suly: 110, kabel: 1, tor: ['fem', 16, 'uveg', 16], hang: 'fem', rajz: G => { G.b(0, .78, 0, .7, 1.5, .6, 'e8eef0', 12); G.b(0, .74, .305, .58, 1.18, .02, '9ad0e0', 5); for (let i = 0; i < 4; i++) { G.b(0, .3 + i * .27, .3, .58, .02, .05, 'c0c8cc', 4); for (let k = 0; k < 5; k++) G.c([-.22 + k * .11, .31 + i * .27, .318], [-.22 + k * .11, .45 + i * .27, .318], .035, .025, ['d02020', '20a040', 'f0a020', '2060d0'][(i + k) % 4], 12, 7); } G.b(.31, .8, .34, .03, .7, .03, '606870', 4); G.b(0, 1.46, .305, .6, .1, .02, 'c01c20', 12); } },
  termi: { n: 'Bankterminál', N: 3, r: .1, m: .12, dob: 8, suly: .4, tor: ['fem', 4], hang: 'fem', rajz: G => { G.b(0, .035, 0, .1, .06, .2, '2a3038', 12); G.b(0, .07, -.045, .08, .012, .07, '60e0a0', 5); for (let i = 0; i < 9; i++) G.b(-.027 + (i % 3) * .027, .068, .01 + (i / 3 | 0) * .025, .018, .01, .016, i === 8 ? '30c050' : 'c8ccd0', 12); G.b(0, .05, .13, .06, .004, .09, 'f8f8f0', 5); } }
});
for (const [k, s] of Object.entries({ rekesz: 12, zsak: 25, lapat: 2, olto: 9, kuka: 8, kocsi: 18, kassza: 9, fedel: 40, borond: 14, szek_: 5, monit: 5 })) TARGY[k].suly = s;
const NEHT = t => t && TARGY[t.k].suly >= 80, KONT = t => t && TARGY[t.k].suly < 1;
Object.assign(KOZOSM, {
  felvN: { t: 62, gk: 27, k: [[0, {}], [10, { hw: 0, sw: 0, cw: 0, hp: 20, sp: 14, Lx: .5, Ly: -.2, Lz: .6, Rx: -.5, Ry: -.2, Rz: .6, Lg: .1, Rg: .1, flz: .24, frz: -.1 }, 's'], [22, { hw: 0, sw: 0, cw: 0, hy: -.44, hp: 30, sp: 18, cp: 8, np: -14, Lx: .62, Ly: -.62, Lz: .7, Rx: -.62, Ry: -.62, Rz: .7, Lg: .9, Rg: .9, flx: .2, frx: -.2, flz: .2, frz: -.06, flk: 16, frk: 16, lk: .1, b: 1 }, 's'], [34, { hw: 0, sw: 0, cw: 0, hy: -.38, hp: 24, sp: 10, np: -20, Lx: .62, Ly: -.55, Lz: .68, Rx: -.62, Ry: -.55, Rz: .68, Lg: 1, Rg: 1, flx: .2, frx: -.2, flz: .2, frz: -.06, flk: 16, frk: 16, b: 1, i: .2, j: .9, lk: .1 }, 's'], [50, { hw: 0, sw: 0, cw: 0, hy: -.13, hp: -10, sp: -12, cp: -8, Lx: .62, Ly: -.16, Lz: .64, Rx: -.62, Ry: -.16, Rz: .64, Lg: 1, Rg: 1, flx: .2, frx: -.2, flz: .14, frz: -.12, b: 1, j: .8 }, 'k'], [62, { hw: 0, sw: 0, cw: 0, hy: -.1, hp: -9, sp: -9, cp: -6, Lx: .62, Ly: -.12, Lz: .62, Rx: -.62, Ry: -.12, Rz: .62, Lg: 1, Rg: 1, flx: .18, frx: -.18, flz: .14, frz: -.12, b: 1 }]] },
  dobN: { t: 58, dk: 25, k: [[0, { hw: 0, sw: 0, cw: 0, hy: -.1, hp: -9, sp: -9, Lx: .62, Ly: -.12, Lz: .62, Rx: -.62, Ry: -.12, Rz: .62, Lg: 1, Rg: 1, flx: .18, frx: -.18 }], [17, { hw: -34, sw: -10, cw: -16, hy: -.24, hp: 4, sp: -6, hz: -.12, Lx: .5, Ly: -.4, Lz: .5, Rx: -.7, Ry: -.4, Rz: .3, Lg: 1, Rg: 1, flx: .18, flz: .3, frx: -.2, frz: -.2, b: 1, j: .4 }, 's'], [26, { hw: 14, sw: 8, cw: 10, hy: -.04, hp: 12, sp: 10, cp: 8, hz: .18, Lx: .5, Ly: .1, Lz: .92, Rx: -.5, Ry: .1, Rz: .92, Lg: .3, Rg: .3, flx: .14, flz: .46, frx: -.16, frz: -.32, frp: 44, j: 1.1, b: 1 }, 'k'], [38, { hw: 10, hy: -.14, hp: 34, sp: 24, cp: 10, hz: .24, Lx: .4, Ly: -.5, Lz: .7, Rx: -.4, Ry: -.5, Rz: .7, flz: .5, frz: -.1, fry: .04, frp: 30, j: .7 }, 's'], [48, { hp: 12, sp: 14, Lx: .4, Ly: -.6, Lz: .4, Rx: -.4, Ry: -.6, Rz: .4, j: .6 }], [58, {}]] },
  felvK: { t: 15, gk: 7, k: [[0, {}], [7, { hy: -.3, hp: 34, sp: 20, Rx: -.2, Ry: -.75, Rz: .7, Rg: .3, lk: .3, flz: .3, frz: -.24, frp: 36 }, 's'], [15, { Rx: -.42, Ry: .0, Rz: .35, Rg: 1 }, 'k']] },
  dobK: { t: 21, dk: 8, k: [[0, {}], [5, { hw: -52, cw: -28, sw: -10, Rx: -.5, Ry: .55, Rz: -.3, Re: 60, Rg: 1, fly: .1, flz: .3, b: 1 }, 's'], [9, { hw: 30, cw: 26, sw: 12, hz: .12, hp: 10, Rx: .0, Ry: .2, Rz: 1.1, Rg: .1, flz: .42, frp: 40, j: .7, b: 1 }, 'k'], [13, { hw: 40, cw: 30, sw: 14, hp: 16, Rx: .5, Ry: -.4, Rz: .6, flz: .42, frp: 40 }], [21, {}]] },
  tolas: { t: 30, k: [[0, {}], [7, { hw: 0, cw: 0, hy: -.16, hp: 22, hz: -.08, Lx: .28, Ly: -.12, Lz: .62, Rx: -.28, Ry: -.12, Rz: .62, Lg: .95, Rg: .95, flz: .1, frz: -.36, frp: 40 }, 's'], [13, { hw: 0, cw: 0, hy: -.14, hp: 30, sp: 8, hz: .14, Lx: .26, Ly: -.08, Lz: .98, Rx: -.26, Ry: -.08, Rz: .98, Lg: .8, Rg: .8, flz: .42, frz: -.4, frp: 50, j: .7, b: 1 }, 'k'], [20, { hw: 0, hp: 20, Lx: .3, Ly: -.2, Lz: .8, Rx: -.3, Ry: -.2, Rz: .8, flz: .4, frz: -.3, frp: 40 }], [30, {}]] },
  /* könnyű harcosok felpattanása és oldalra támaszkodó felállás */
  felpat: { t: 26, k: [[0, { fp: -90, fy: -.84, Lx: .9, Ly: .1, Lz: -.12, Rx: -.85, Ry: -.4, Rz: -.12, lk: 0 }], [8, { fp: -118, fy: -.6, hp: 40, sp: 30, Lx: .3, Ly: .8, Lz: -.3, Rx: -.3, Ry: .8, Rz: -.3, fly: .5, flz: .5, fry: .5, frz: .5, lk: 0 }, 's'], [15, { fp: -40, fy: -.1, hp: -20, sp: -10, Lx: .6, Ly: .1, Lz: -.3, Rx: -.6, Ry: .1, Rz: -.3, fly: .1, flz: .25, fry: .1, frz: .1, lk: .3, j: .6 }, 'k'], [20, { hy: -.34, hp: 26, sp: 20, flz: .22, frz: -.16, flk: 14, frk: 16, Lx: .4, Ly: -.4, Lz: .5, Rx: -.4, Ry: -.4, Rz: .5 }, 's'], [26, {}]] },
  felold: { t: 32, k: [[0, { fp: -90, fy: -.84, Lx: .9, Ly: .1, Lz: -.12, Rx: -.85, Ry: -.4, Rz: -.12, lk: 0 }], [10, { fp: -48, fr: 34, fy: -.62, sp: 26, sw: 24, np: 10, Lx: .3, Ly: -.2, Lz: .3, Rx: -.7, Ry: -.7, Rz: -.1, flz: .4, fly: .1, frz: .24, fry: .06, lk: .1 }, 's'], [20, { fr: 8, hy: -.5, hp: 34, sp: 28, hw: -30, flz: .3, frz: -.24, frp: 46, flk: 12, frk: 20, Lx: .2, Ly: -.5, Lz: .5, Rx: -.4, Ry: -.95, Rz: .3, lk: .5 }, 's'], [32, {}]] }
});
/* ---- bekötés a harcba ---- */
Object.assign(Harcos.prototype, {
  /* felvétel és dobás a tárgy súlya szerint */
  fogd(t) { this.targy = t; const n = NEHT(t) ? 'felvN' : KONT(t) ? 'felvK' : 'felvesz'; this.set('mozg', n); this.mid = 'felvesz'; if (NEHT(t)) this.dir = t.x >= this.x ? 1 : -1; },
  dobd() { const t = this.targy, n = NEHT(t) ? 'dobN' : KONT(t) ? 'dobK' : 'dobas'; this.ell_(); this.set('mozg', n); this.mid = 'dobas'; },
  felall() { const k = SUL(this) > .98 && rnd() < .5 ? 'felpat' : rnd() < .5 ? 'felold' : 'felall'; this.set('mozg', k); this.mid = 'felall'; this.H.hang('suh'); }
});
{ const M = Meccs.prototype, TA = M.talal, EL = M.eltalal, UT = [['handL', .1], ['handR', .1], ['footL', .12], ['footR', .12], ['fegR', .3], ['fegL', .2], ['head', .12], ['farmR', .05], ['farmL', .05]];
  M.talal = function (a, h, X) { const e = a.e, r = TA.call(this, a, h, X); if (r === 2 && e) { const cy = cl(a.y + (h.y[0] + h.y[1]) / 2, e.y + .3, e.y + 1.7); e.lok(cy, h.d, h.big, h.sz);
      /* csak látható érintkezés sebez: ha az ököl vagy a láb még nem ért oda, a támadó rácsúszik a célra */
      if (!h.lanc && !h.foldre && a.foldon() && a.v.W) { const nx = e.x, ir = a.dir; let g = 9; const ix = a.v.ix; for (const [n, s] of UT) if (ix[n] !== undefined) { const w = a.v.W[ix[n]]; g = min(g, (nx - w[0]) * ir - s - e.rad * .42); } if (g > .03 && g < .6) a.huz = min(.34, g) / 3, a.huzt = 3; } }
    return r; };
  M.eltalal = function (a, e, o) { const r = EL.call(this, a, e, o); if (r === 3) e.lok(e.y + (o.al ? .3 : 1.25), o.d, o.d > 9, o.al ? 'l' : 'f'); return r; };
}
