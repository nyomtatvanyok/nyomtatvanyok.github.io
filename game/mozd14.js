/* 14.0 – A KÜLÖNLEGES ÉS A VÉGSŐ MOZDULATOK SAJÁT TESTJÁTÉKA, a végsők szintenként más nyitánya és befejezése, ütésérzet.
   Egy képkocka-sor: [idő, előre, le, dőlés, fej, hátsó láb, elülső láb, láb emelése, kar (0 fent, 1 lent), könyök, nyújtás, másik kar, összenyomódás]
   A számok arányok: a tényleges mértéket minden alak a saját alaptámadásának ízületi határaiból kapja (koreo14.js), így semmi nem szakad el. */
(function (G) {
'use strict';
const C = G.Core, { max, min, abs, sign: sg, round, floor: F } = Math, { dis, ut, kozel, sz, robb } = C.S12, ev = (S, ...a) => S.ev.push(a), kx = e => e.x + e.w / 2, ky = e => e.y + e.h / 2;
const M = {
  /* emel: két lépésben a feje fölé viszi, kitartja, aztán leereszti */
  E: [[.16, -.4, .8, .2, .5, -.4, 0, 0, .9, .5, -.5, .5, .06], [.38, .1, -3, -.7, -.9, -.3, .4, 0, 0, -.4, .6, -1, -.05], [.6, .1, -3.5, -.75, -1, -.3, .4, 0, .04, -.5, .7, -1, -.05], [.8, .3, .3, .3, .2, -.2, .5, 0, .7, .2, 0, .2, .02]],
  /* dobbant: térdet húz, majd teljes súllyal a földre lép */
  D: [[.24, -.6, .2, -.8, -.6, -.4, .3, 1.2, .25, .4, -.6, .8, -.03], [.4, .6, 1.3, .6, .5, -.8, 1, 0, .8, .4, .4, -.8, .1], [.6, .5, 1.1, .5, .4, -.8, 1, 0, .75, .3, .3, -.7, .08], [.8, .2, .4, .2, 0, -.3, .4, 0, .6, 0, 0, 0, .02]],
  /* kiált: beszívja a levegőt, aztán kitárt karral kiereszti */
  K: [[.28, -.5, .3, -.9, -.8, -.2, 0, 0, .35, 1, -.8, 1, -.06], [.42, .7, .7, .8, .9, -.7, .6, 0, .55, -.9, 1, -1, .07], [.52, .5, .5, .7, .6, -.7, .6, 0, .5, -.8, .9, -.9, .03], [.66, .7, .7, .8, .9, -.7, .6, 0, .6, -.9, 1, -1, .07], [.84, .2, .2, .2, 0, -.2, .2, 0, .5, 0, .2, 0, 0]],
  /* felugrik, és egész testtel lecsapódik */
  Z: [[.18, -.3, 1.4, .3, .4, -.5, .4, 0, .7, .6, -.5, .6, .12], [.34, .2, -13, -.6, -.5, -.6, .7, 1.4, .05, -.3, .4, -.9, -.07], [.44, .8, 1.5, .7, .5, -.9, 1, 0, .95, .5, .5, .9, .15], [.6, .6, 1, .5, .3, -.9, .9, 0, .85, .3, .3, .6, .07], [.82, .2, .3, .1, 0, -.3, .3, 0, .55, 0, 0, 0, .01]],
  /* kétszer átfordítja a törzsét, a kar végigsöpör */
  P: [[.18, -.9, .5, -.9, -.6, -.6, 0, 0, 0, .8, -.4, .9, .02], [.36, .9, .6, .9, .7, -.6, .8, 0, 1, -.4, .8, -.9, .02], [.5, -.6, .4, -.7, -.5, -.6, .8, 0, .1, .7, -.2, .8, .02], [.66, 1, .7, 1, .7, -.8, 1, 0, .95, -.5, 1, -1, .03], [.84, .3, .2, .3, .1, -.3, .3, 0, .6, 0, .2, 0, 0]],
  /* egy int, amire minden megindul: a test alig, a kar határozottan */
  I: [[.22, -.3, -.8, -.4, -.5, 0, 0, 0, .1, .7, -.4, .4, -.03], [.38, .4, .3, .5, .5, -.3, .5, 0, .6, -.6, 1, -.3, .02], [.68, .45, .3, .5, .4, -.3, .5, 0, .62, -.6, 1, -.3, .02], [.84, .1, 0, .1, 0, 0, .1, 0, .4, 0, .2, 0, 0]],
  /* mindent magához gyűjt, összehúzódik, majd szétnyílik */
  G: [[.3, -.5, 1.2, .5, .8, .5, -.5, 0, .75, 1.1, -1, 1.1, .13], [.38, -.5, 1.3, .55, .8, .5, -.5, 0, .75, 1.1, -1, 1.1, .15], [.5, .4, -2.5, -.5, -.7, -.7, .8, 0, .25, -.9, 1, -1, -.07], [.68, .3, -1.5, -.3, -.5, -.6, .7, 0, .3, -.7, .8, -.8, -.03], [.86, 0, .2, 0, 0, -.2, .2, 0, .5, 0, 0, 0, 0]],
  /* alulról, ívben feldob */
  H: [[.26, -.8, 1.2, .5, .3, -.7, .2, 0, 1, .6, -.3, .5, .08], [.42, .5, -2, -.8, -.9, -.6, .6, .3, 0, -.7, 1, -.6, -.06], [.62, .4, -1, -.6, -.9, -.6, .6, 0, .05, -.5, .8, -.5, -.03], [.84, .1, .2, 0, -.2, -.2, .2, 0, .45, 0, .1, 0, 0]],
  /* mélyen lehajol, aláfog, és vállból megemel */
  M: [[.24, .5, 1.6, .9, .7, -.7, .7, 0, 1, .3, .5, 1, .1], [.36, .5, 1.7, .95, .7, -.7, .7, 0, 1, .4, .6, 1, .12], [.52, -.3, -1.5, -.6, -.5, -.5, .5, 0, .15, .8, -.2, -.6, -.05], [.7, -.2, -.6, -.4, -.3, -.4, .4, 0, .25, .6, -.1, -.4, -.02], [.86, 0, .2, .1, 0, -.1, .1, 0, .5, 0, 0, 0, 0]],
  /* nekiveti magát, és kitartóan tol */
  T: [[.2, -.8, .4, -.5, -.2, -.3, 0, 0, .4, 1, -1, .6, .03], [.36, .9, .9, .8, .3, -1, .7, 0, .55, -.6, .9, .9, .03], [.5, 1, 1.1, .95, .4, -1.1, .7, 0, .58, -.8, 1, 1, .05], [.7, 1.1, 1, .9, .4, -1.2, .8, 0, .55, -.8, 1, 1, .04], [.88, .2, .3, .2, 0, -.2, .2, 0, .5, 0, .1, 0, 0]],
  /* remeg, egyre gyorsabban, aztán kiengedi */
  R: [[.12, -.3, .4, -.3, .3, 0, 0, 0, .4, .5, -.3, .4, .02], [.18, .3, .5, .3, -.3, 0, 0, 0, .55, .4, -.2, -.3, .03], [.24, -.35, .6, -.35, .35, 0, 0, 0, .4, .6, -.4, .5, .04], [.29, .35, .7, .35, -.4, 0, 0, 0, .6, .4, -.3, -.4, .05], [.34, -.4, .9, -.4, .4, 0, 0, 0, .35, .7, -.5, .6, .08], [.46, .5, -2, .5, -.6, -.6, .7, 0, .5, -1, 1, -1, -.08], [.66, .3, 0, .3, -.2, -.4, .5, 0, .5, -.5, .6, -.6, 0], [.86, 0, .1, 0, 0, 0, 0, 0, .5, 0, 0, 0, 0]],
  /* méltósággal meghajol, aztán lassan felegyenesedik */
  J: [[.34, .3, 1, 1, 1, -.2, .2, 0, .9, .3, .2, .8, .06], [.46, .3, 1, 1, 1, -.2, .2, 0, .9, .3, .2, .8, .06], [.68, -.1, -2, -.4, -.8, -.1, .1, 0, .15, -.3, .5, -.7, -.04], [.86, 0, 0, -.1, -.2, 0, 0, 0, .4, 0, .1, 0, 0]],
  /* egy teljes kört ír le a karjával, a test ellensúlyoz */
  O: [[.14, .3, .2, .4, .2, -.2, .2, 0, 1, 0, .4, .4, .01], [.26, -.5, .2, -.5, -.2, -.3, .2, 0, .5, .9, -.8, .8, .02], [.36, -.2, -1.5, -.6, -.6, -.3, .3, 0, 0, .3, .2, -.2, -.04], [.48, .7, .6, .7, .4, -.6, .8, 0, .8, -.6, 1, -.9, .04], [.62, .5, .7, .6, .4, -.6, .8, 0, 1, -.2, .7, -.5, .03], [.84, .1, .2, .1, 0, -.2, .2, 0, .5, 0, .1, 0, 0]],
  /* mélyre ereszkedik, és teljes hosszában előrevetődik */
  V: [[.26, -1.1, 1.3, -.3, -.4, -1, .1, 0, .2, .8, -.8, .7, .1], [.4, 1.35, .9, 1, .6, -1.5, 1.4, .2, .65, -.8, 1, -1, -.02], [.58, 1.4, 1, .95, .5, -1.5, 1.4, 0, .7, -.7, 1, -.9, .02], [.8, .5, .5, .4, .2, -.5, .6, 0, .55, -.1, .2, -.2, .02]]
};
/* melyik alak mit csinál: [1., 2., 3. szint különlegese | 1., 2., 3. szint végsője] – a képesség tartalma szerint */
const S6 = { gabor: 'MTIDPE', bnorbi: 'IOKRGP', nnorbi: 'IHOJTE', joci: 'GPIDVK', pek: 'HODTZK', magus: 'OEHIGZ', lipot: 'EJKHGO', teknos: 'VKMIDZ', sheriff: 'GOPIVR', elek: 'IPTMDO', hos: 'RPOVDZ', exec: 'IKHJPT', sun: 'JVIHPO', foldes: 'IMEJOK', hajdu: 'EVPOIK', croass: 'KTHDIZ', akcio: 'PTIRVO', kim: 'KHPIOZ', kope: 'IODMVZ', szabi: 'EPIJVO', ragcsi: 'RDKGJT', lama: 'JGIROE', helyettes: 'IDTVKG', rkeeper: 'KRODGP', sztal: 'EHDGIZ', mao: 'GMEDKT', lisan: 'KOZIVP', suni: 'HIPJDO', los: 'GMIKRZ', nav: 'HDZIPK', sanyi: 'EHVJDP', uzemv: 'IDTMRK', eger: 'VHIJKE', keny: 'RTDGKP', gomboc: 'DVEJZO', oskov: 'GHTKRZ', dzsingisz: 'HPIVOK', attila: 'KPVTRO', hengerik: 'HTVIDJ', makus: 'OTGRMD', sandwich: 'PEITOV', julius: 'VTIOKP' };
G.MOZD14 = S6;
const HAT = {}, hatar = id => { if (HAT[id]) return HAT[id]; const q = G.KOR[id]; if (!q) return 0; const [A, B] = q, m = (i, a) => max(abs(A[i]), abs(B[i]), a || 0); return HAT[id] = { lo: min(A[7], B[7]), hi: max(A[7], B[7]), v: [m(0, 5), m(1, 3), m(2, .06), m(3, .08), m(4), m(5), min(8, m(6, A[4] || A[5] ? 5 : 0)), 0, m(8), m(9), m(10), m(11), 1] }; };
const sm = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); }, NUL = [0, 0, 0, 0, 0, 0, 0, .5, 0, 0, 0, 0], KER = /^(kerek|gurul|lo|siklos|kuszik|billeg|ugral)$/;
/* a tartás: id, betű, t 0..1 → ugyanaz a 13 szám, amit a koreo is ad */
G.mozd14 = (id, b, t) => {
  const h = hatar(id), L = M[b]; if (!h || !L || t === null || t < 0 || t >= 1) return 0; const f = G.BAB && G.BAB[id], ne = f && KER.test(f.m || '') ? .45 : 1, get = u => { let p = [0, ...NUL], q = [1, ...NUL]; for (const k of L) { if (k[0] <= u) p = k; else { q = k; break; } } if (q[0] <= u) return p.slice(1); const w = sm((u - p[0]) / (q[0] - p[0])), nyug = [p[0] === 0, q[0] === 1]; return p.slice(1).map((v, i) => v + (q[i + 1] - v) * w); };
  const a = get(t), z = get(max(0, t - .03)), be = sm(t / .12) * sm((1 - t) / .14), kar = (h.lo + (h.hi - h.lo) * a[7]) * be;
  return [a[0] * h.v[0], a[1] < 0 ? a[1] * ne : a[1] * h.v[1], a[2] * h.v[2], a[3] * h.v[3], a[4] * h.v[4], a[5] * h.v[5], a[6] * h.v[6], kar, a[8] * h.v[8], z[8] * h.v[9], a[9] * h.v[10] * (G.KCS.has(id) ? a[9] < 0 ? .3 : .6 : 1), a[10] * h.v[11], a[11]]; };
/* ---- mikor melyik mozdulat látszik ---- */
C.moz14 = (S, veg) => { const n = sz(S), q = S6[S.ch]; if (!q || S.lov > 0) return; S.mo14 = { b: q[(veg ? 3 : 0) + n], t: 0, T: veg ? [44, 48, 52][n] : [38, 44, 46][n], c: S.ch, n }; };
/* a rajzolónak: tartás és 0..1 idő. Az ismétlődő ütemek a mozdulat második felét játsszák újra. */
C.tart14 = S => { const m = S.mo14, n = sz(S), id = S.ch + n; if (S.t12) return 0; const u = S.u12 || S.s13; if (u) { const q = u.t - (u.ut || -99); if (q >= 0 && q < 26) return [G.mozd14(id, S6[S.ch][(S.u12 ? 3 : 0) + n], .3 + q / 26 * .69), .33 + q / 26 * .66]; } if (m && m.c === S.ch && m.n === n) return [G.mozd14(id, m.b, m.t / m.T), min(.99, .05 + m.t / m.T * .9)]; return 0; };
/* ================= A VÉGSŐ MOZDULAT SZINTENKÉNT =================
   1. szint: a jelenet. 2. szint: a jelenet után a saját szerszámával tesz rá pontot.
   3. szint: a harmadik alak fegyverével nyit, és kettős ráadással zár. Az ütés helye mindig a látható szerszám. */
const utes = (S, h, k, nagy) => { const n = sz(S), q = C.TAM12[S.ch] && C.TAM12[S.ch][n]; if (!q) return; const e = kozel(S, 130)[0]; if (e) h.d = sg(kx(e) - h.x - 6) || h.d; const U = S.u12, d = U.D * k * min(1.5, .6 + (C.EK12[S.ch + n] || 1) * .3);
  S.t12 = { c: S.ch, n, q, t: 0, u: [8, 6, 12], d, ht: [], nagy: 1, sor: (q[1] ? Array.isArray(q[1]) ? q[1] : [q[1]] : []).map(c => ({ c, ht: [] })) }; ev(S, 't12', 'fel', S.ch, n, h.x + 6, h.y); if (q[3]) q[3](S, h, S.t12); };
const PRE = n => n > 1 ? 34 : 0, UTO = n => [0, 40, 66][n];
for (const c in C.VEG12) { const [T0, f] = C.VEG12[c]; C.VEG12[c] = [T0, (S, h, t, u) => {
  const n = u.n, p = PRE(n); if (t <= p) { if (t === 4) { S.mo14 = 0; utes(S, h, .16, 1); } return; }
  const t1 = t - p; if (t1 <= T0) { const v = u.ut; if (v !== undefined) u.ut = v - p; u.t = t1; f(S, h, t1, u); u.t += p; if (u.ut !== undefined) u.ut += p; return; }
  const t2 = t1 - T0; if (t2 === 1) { u.rajz = 0; u.fut = 0; u.cel = 0; u.aram = 0; S.sot12 = 0; } if (t2 === 4 || n > 1 && t2 === 32) { u.ut = -99; utes(S, h, n > 1 ? t2 > 9 ? .3 : .2 : .24, 1); }
}, T0]; }
/* a ráadásokkal együtt is annyi az ereje, mint korábban */
const KIE = {"gabor":[1, 0.98, 0.7], "bnorbi":[1, 0.85, 0.66], "nnorbi":[1, 0.95, 0.77], "joci":[1, 0.92, 0.82], "pek":[1, 0.99, 0.78], "hos":[1, 0.91, 0.82], "akcio":[1, 0.98, 0.83], "uzemv":[1, 1.0, 1.2], "sheriff":[1, 0.99, 0.8], "helyettes":[1, 0.85, 0.69], "elek":[1, 0.93, 0.83], "nav":[1, 0.77, 0.76], "szabi":[1, 0.91, 0.7], "exec":[1, 0.92, 0.86], "foldes":[1, 0.93, 0.79], "hajdu":[1, 0.98, 0.86], "magus":[1, 0.62, 0.54], "croass":[1, 1.05, 0.88], "kim":[1, 0.89, 0.65], "sztal":[1, 0.88, 0.71], "mao":[1, 0.84, 0.73], "sun":[1, 0.85, 0.64], "ragcsi":[1, 0.86, 0.92], "eger":[1, 0.91, 0.71], "kope":[1, 0.75, 0.79], "suni":[1, 0.84, 0.77], "lipot":[1, 0.91, 0.64], "teknos":[1, 0.87, 0.71], "lama":[1, 0.91, 0.82], "lisan":[1, 0.98, 0.76], "rkeeper":[1, 0.87, 0.9], "los":[1, 0.94, 0.75], "keny":[1, 0.94, 0.69], "gomboc":[1, 0.84, 0.67], "oskov":[1, 0.85, 0.79], "sanyi":[1, 0.87, 1.05], "dzsingisz":[1, 0.81, 0.56], "attila":[1, 0.85, 0.62], "hengerik":[1, 1.05, 0.98], "makus":[1, 0.98, 0.84], "sandwich":[1, 0.9, 0.82], "julius":[1, 0.84, 0.58]};
{ const b0 = C.u12be; C.u12be = (S, h) => { b0(S, h); const u = S.u12; if (!u) return; const n = u.n, T = u.T + PRE(n) + UTO(n); u.D *= (KIE[S.ch] || [1, 1, 1])[n]; u.T = T; S.spc = { l: T + 2, m: T + 2, egy: 1 }; h.inv = max(h.inv, T + 20); C.moz14(S, 1); }; }
{ const b1 = C.s13be, b2 = C.egyL2; C.s13be = (S, h) => { b1(S, h); C.moz14(S, 0); }; C.egyL2 = (S, h) => { b2(S, h); C.moz14(S, 0); }; }
/* ================= ÜTÉSÉRZET =================
   A találat pillanatában egy-négy lépésnyi megállás (a közben lenyomott gomb nem vész el), a cél megtántorodik, és anyagának megfelelő nyom fröccsen. */
const ANYAG = { gabor: 'szikra', bnorbi: 'hang', nnorbi: 'csepp', joci: 'jel', pek: 'morzsa', magus: 'csillag', lipot: 'mag', teknos: 'papir', sheriff: 'morzsa', elek: 'papir', hos: 'morzsa', exec: 'csepp', sun: 'liszt', foldes: 'mag', hajdu: 'szikra', croass: 'morzsa', akcio: 'jel', kim: 'liszt', kope: 'morzsa', szabi: 'papir', ragcsi: 'csepp', lama: 'szikra', helyettes: 'szikra', rkeeper: 'papir', sztal: 'lekvar', mao: 'liszt', lisan: 'mak', suni: 'papir', los: 'jel', nav: 'papir', sanyi: 'morzsa', uzemv: 'szikra', eger: 'morzsa', keny: 'parazs', gomboc: 'lekvar', oskov: 'liszt', dzsingisz: 'lekvar', attila: 'szikra', hengerik: 'liszt', makus: 'mak', sandwich: 'mag', julius: 'szikra' };
C.ANY14 = ANYAG; const NEHEZ = new Set('gabor1 gabor2 pek1 pek2 hos1 hos2 teknos2 elek2 keny1 keny2 eger2 hengerik1 hengerik2 mao1 mao2 sztal2 helyettes2 nav2 gomboc2 oskov2 makus2 julius1 sandwich2 kope0 kope2 uzemv2 los2 exec2 lisan2 foldes2 croass2'.split(' '));
{ const s0 = C.step; C.step = (S, I) => {
  if (S.hs14 > 0 && S.mode === 'play') { S.hs14--; S.ev.length = 0; const J = S.hsI = S.hsI || {}; for (const k in I) if (I[k] && k !== 'l' && k !== 'r') J[k] = 1; return S; }
  if (S.hsI) { const J = S.hsI; S.hsI = 0; I = Object.assign({}, I); for (const k in J) if (!I[k]) I[k] = 1; }
  S.hs14 = 0; const t12 = S.t12, r = s0(S, I); if (S.mo14) { if (S.mode !== 'play' || S.h.stun > 0 || ++S.mo14.t >= S.mo14.T) S.mo14 = 0; }
  if (S.hsz14 > 0) S.hsz14--; let db = 0; const id = S.ch + sz(S), mx = S.h.x + 6; for (const q of S.ev.slice()) if (q[0] === 't12tal' && db < 3) { db++; dis(S, 'tal14', q[1], q[2], { l: 11, at: 0, i: ANYAG[S.ch], m: NEHEZ.has(id) || t12 && t12.nagy ? 1.5 : 1 + sz(S) * .12 }); S.ev.push(['tal14', ANYAG[S.ch], NEHEZ.has(id) || t12 && t12.nagy ? 1 : 0, q[1], q[2]]); }
  for (const e of S.en) { if (e.re14 > 0) e.re14--; if (e.fl > (e.fl14 || 0) && !e.dead) { e.re14 = e.ai !== undefined ? 6 : 10; e.rd14 = sg(kx(e) - mx) || 1; } e.fl14 = e.fl || 0; }
  if (db && t12 && !(S.hsz14 > 0) && S.mode === 'play' && !G.NOHS14) { S.hs14 = t12.nagy ? 5 : NEHEZ.has(id) ? 4 : 2; S.hsz14 = 12; }
  return r; }; }
{ const l0 = C.lezar; C.lezar = (S, m) => { if (m !== 'vegso') S.mo14 = 0; S.hs14 = 0; S.hsI = 0; l0(S, m); }; }
/* a megállás alatt a játéklogika áll, a kép nem villog */
/* ================= SZÖVEGEK: minden leírás azt mondja, ami tényleg történik ================= */
const L3D = {
  gabor: 'A KOCSIRÓL VEZÉRELT GÉPSOR SORBAN BEINDUL: FŰRÉSZ, GŐZ, PRÉS, KALAPÁCS', bnorbi: 'EGYMÁST KÖVETŐ HÍVÁSGYŰRŰK INDULNAK A FÜLESBŐL. AKIT ELÉRNEK, MEGSZÉDÜL', nnorbi: 'A TRÓNRÓL OSZTOTT LAPOK EGYENKÉNT ZUHANNAK A CÉLOKRA', joci: 'A KIJELZŐK SORBAN LEKAPCSOLNAK, ÉS EGY-EGY ELLENFÉL LEFAGY. A VÉGÉN MIND ÚJRAINDUL, ÉS FÁJ', pek: 'A PADLÓ SZAKASZONKÉNT FELFŰL, LÁNGRA KAP, MAJD KIHŰL. A JELZÉS ELŐRE MUTATJA', magus: 'PERGAMENEK ÖRVÉNYÉBŐL EGYRE NAGYOBB ÁRU POTYOG, A VÉGÉN EGY ÓRIÁSCSIGA', lipot: 'ARANY KENYÉRMEZŐ TERÜL SZÉT LASSAN. AKI RAJTA ÁLL, SEBZŐDIK, TE GYÓGYULSZ', teknos: 'A FIÓKOK SORBAN KINYÍLNAK, HÁROM EGYRE NAGYOBB IRATLAVINA ZÚDUL KI', sheriff: 'A JELVÉNY KIJELÖL, A KÉT PISZTOLY HAT LÖVÉSSEL SORRA INTÉZI ŐKET', elek: 'A JEGYZŐKÖNYV ÚTKÉNT KIBOMLIK, MAJD VISSZACSAPÓDIK, ÉS MAGÁVAL RÁNTJA, AKI RAJTA ÁLL', hos: 'NÉGY KARRAL NÉGY IRÁNYBA ÜT: ELŐRE, HÁTRA, FEL ÉS LE', exec: 'BEFEKTETŐK SÉTÁLNAK ÁT, ÉS PÉNZESZSÁKKAL ÜTNEK', sun: 'HADITÉRKÉP, AZTÁN HÁROM ELŐRE JELZETT ROHAM, KÉT IRÁNYBÓL', foldes: 'KOSARAK TELNEK MEG, ÉS A JELZETT HELYRE BORUL A GABONA', hajdu: 'FELTÖLTÖTT LOVAS ROHAM ODA-VISSZA. AZ ÁRAM AZ OSTOR VÉGÉRŐL UGRIK TOVÁBB', croass: 'AZ ÁGYÚ ÍVELT CROISSANTBOMBÁKAT LŐ AZ ELŐRE JELZETT HELYEKRE', akcio: 'NÉGY PULT NYÍLIK, A KISZOLGÁLÓK SORBAN LEOLVASSÁK A KÖZELI ELLENFELET', kim: 'HÁROM TEKERCSGYŰRŰ GURUL KI EGYRE MESSZEBB, MAJD VISSZATEKEREDIK', sztal: 'VÉGIGGURUL A KIJELÖLT MEZŐKÖN, ÉS LEKVÁRRAL LEZÁRJA MINDET', mao: 'ELŐRE JELZETT HELYEKEN MEGDAGAD A TÉSZTA, ÉS MAGASBA DOBJA ŐKET', lisan: 'A BEJGLI KÉTSZER MAGASRA UGRIK A LOVASÁVAL, ÉS A JELZETT HELYRE ZUHAN', los: 'MEZŐKET JELÖL KI, MAJD EGYENKÉNT KIÜRÍTI ŐKET', nav: 'ELŐRE JELZETT HELYEKRE SORBAN CSAPÓDIK LE AZ ÓRIÁSPECSÉT', sanyi: 'VÉGIGTOLJA A SORT, KÖZBEN PAKOL, A VÉGÉN LEFÉKEZ, ÉS KIBORUL AZ EGÉSZ', uzemv: 'ÖSSZEFÜGGŐ GYÁRTÓSOR INDUL: SZALAG, HÁROM PRÉS, A VÉGÉN REPÜL A KENYÉR', eger: 'NYOLC TESTŐREGÉR ROHAN KI KÉT IRÁNYBA, MAJD VISSZATÉR', keny: 'REPEDÉSEK NYÍLNAK, LÁNG CSAP FEL BELŐLÜK, AZTÁN KIHŰLNEK', gomboc: 'JELZETT HELYRE ÓRIÁSGOMBÓC ZUHAN, ÉS SZILVAHULLÁM FUT KÉTFELÉ', oskov: 'A MASSZA NÉGY LÉPÉSBEN KIÁRAD AZ ÜVEGBŐL, MAJD VISSZAHÚZÓDIK', ragcsi: 'NŐ A NYOMÁS, AZTÁN A KÉT CSŐBŐL ÜTEMESEN KIFÚJ A GŐZ', lama: 'JELZŐLÁMPÁK, SÍN, AZTÁN ÁTHALAD AZ UTOLSÓ SZERELVÉNY', helyettes: 'A PULTREDŐNYÖK KÍVÜLRŐL BEFELÉ, SORBAN LECSAPÓDNAK', rkeeper: 'A SZALAGOK TÉTELENKÉNT SZÉTFUTNAK, MAJD VISSZATEKEREDNEK', suni: 'ÖT VIZSGAMEZŐ ZÁRUL BE SORBAN. AKI IDEJÉBEN KILÉP, MEGÚSZTA', szabi: 'IDŐKERETEK CSUKÓDNAK RÁJUK, A VÉGÉN MINDENKI KAP MÉG EGY ÓRÁT', kope: 'TÜSI KÉTSZER VÉGIGROHAN, KÓPÉ A HÁTÁN ÜLVE A BAGETTEL IS ODAÜT' };
for (const c in L3D) if (C.L3 && C.L3[c]) C.L3[c].s.d = L3D[c];
{ const Q = C.L2 || {}; if (Q.hajdu) Q.hajdu.d = 'A SAJÁT LOVÁN VÁGTAT ODA-VISSZA, ÉS FELLÖKI, AKIT ELÉR'; if (Q.gomboc) Q.gomboc.d = 'Ő MAGA GURUL VÉGIG, A FALNÁL VISSZAFORDUL'; if (Q.kope) Q.kope.d = 'TÜSI NYOLCASBAN CIKÁZIK KÖRÜLÖTTED, MAJD VISSZATÉR HOZZÁD'; }
})(typeof window !== 'undefined' ? window : globalThis);
