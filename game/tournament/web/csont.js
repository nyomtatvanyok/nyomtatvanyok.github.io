/* Az utolsó pékség 3 – csontváz: testtartás → ízületek (IK) → rugós ruha/farok */
'use strict';
const PN = {}, PM = [], PLIST = [];
{ const u = (n, s, p) => { PN[n] = PLIST.length; PLIST.push(n); PM.push([p || n, s]); };
  for (const n of ['hx-', 'hy', 'hz', 'hp', 'hw-', 'hr-', 'sp', 'sw-', 'sr-', 'cp', 'cw-', 'cr-', 'np', 'nw-', 'nr-', 'lk', 'fp', 'fw-', 'fr-', 'fy', 'j', 'b', 'i', 'tk', 'tp', 'tw-', 'tc-', 'tu', 'bp', 'bs-', 'fel']) u(n.replace('-', ''), n.endsWith('-') ? -1 : 1);
  for (const [a, b] of [['L', 'R'], ['R', 'L']]) for (const n of ['x-', 'y', 'z', 'e', 'w', 't', 's', 'g', 'a']) u(a + n[0], n[1] ? -1 : 1, b + n[0]);
  for (const [a, b] of [['l', 'r'], ['r', 'l']]) for (const n of ['x-', 'y', 'z', 'p', 'w-', 'k']) u('f' + a + n[0], n[1] ? -1 : 1, 'f' + b + n[0]); }
const NP = PLIST.length, PMI = PM.map(([n, s]) => [PN[n], s]);
const poz = (o, b) => { const p = b ? Float32Array.from(b) : new Float32Array(NP); for (const k in o) { if (PN[k] === undefined) throw new Error('testrész? ' + k); p[PN[k]] = o[k]; } return p; };
const pozM = (p, o = new Float32Array(NP)) => { for (let i = 0; i < NP; i++) o[i] = p[PMI[i][0]] * PMI[i][1]; return o; };
const pozL = (a, b, t, o = new Float32Array(NP)) => { for (let i = 0; i < NP; i++) o[i] = a[i] + (b[i] - a[i]) * t; return o; };
class Vaz {
  constructor(M, mod, rugo) {
    this.M = M; this.mod = mod; this.n = mod.bones.length; this.b = M.csontTex(this.n); this.ix = {}; mod.bones.forEach((b, i) => this.ix[b[0]] = i); this.bp = mod.bones.map(b => b[2]); this.pa = mod.bones.map(b => b[1]); this.R = this.bp.map(() => Q.id()); this.W = this.bp.map(p => p.slice()); this.ok = new Uint8Array(this.n);
    const B = n => this.bp[this.ix[n]], L = (a, b) => ln(sub(B(a), B(b))); this.lu = L('uarmL', 'farmL'); this.lf = L('farmL', 'handL'); this.lt = L('thighL', 'shinL'); this.ls = L('shinL', 'footL'); this.arm = this.lu + this.lf; this.an = B('footL')[1]; this.ft = B('toeL')[2] - B('footL')[2]; this.hip = B('hip')[1]; this.D = [nr(sub(B('farmL'), B('uarmL'))), nr(sub(B('farmR'), B('uarmR')))];
    /* rugós csontok: [név, merevség, súly, csillapítás, sugár] */
    this.ru = (rugo || []).map(r => { const i = this.ix[r[0]], gy = mod.bones.findIndex(b => b[1] === i && b[0].slice(0, 2) === r[0].slice(0, 2)); const p = this.bp[i], v = gy >= 0 ? sub(this.bp[gy], p) : r[5] || [0, -.15, 0]; return { i, k: r[1], g: r[2], d: r[3], r: r[4], v: nr(v), l: ln(v), p: null, o: null, far: r[0].slice(0, 3) === 'far' ? +r[0].slice(3) : -1, kab: /^k\d/.test(r[0]) }; }); this.lk = 1; this.hk = 1; this.vp = { kezL: null, kezR: null }; this.tk0 = 0;
  }
  /* p: testtartás, hol: {x,y,z,yaw}, tuk: tükrözött, nez: világpont a fejnek */
  old(p, h, tuk, nez, dt = 1 / 60) {
    const { ix, bp, R, W } = this, LK = this.lk; if (!!tuk !== !!this.tk0) { for (const r of this.ru) if (r.p) { r.p[0] *= -1; r.o[0] *= -1; } if (this.regi) this.regi[0] *= -1; this.tk0 = tuk; } if (tuk) { h = { ...h, x: -h.x, yaw: -h.yaw }; if (nez) nez = [-nez[0], nez[1], nez[2]]; } this.p = p; const v = n => p[PN[n]], ok = this.ok.fill(0);
    const Y = Q.ax([0, 1, 0], h.yaw), F = Q.mul(Y, Q.e(v('fp'), v('fw'), v('fr'))), pv = this.hip * .92, S = h.s || 1; /* teljes test forgatása a csípő körül */
    const T = q => { const a = Q.rot(F, [q[0], q[1] - pv, q[2]]); return [h.x + a[0], h.y + a[1] + pv + v('fy') * this.hk, h.z + a[2]]; };
    const set = (n, q, w) => { const i = ix[n]; R[i] = q; if (w) W[i] = w; else { const k = this.pa[i]; W[i] = add(W[k], Q.rot(R[k], sub(bp[i], bp[k]))); } ok[i] = 1; return i; };
    /* lábak célja, csípő magassága */
    const lab = {}; for (const [s, L] of [[1, 'l'], [-1, 'r']]) { const pi = v('f' + L + 'p') * D2; lab[L] = [v('f' + L + 'x') * LK, v('f' + L + 'y') * LK + this.an + (pi > 0 ? sin(pi) * this.ft * .95 : -sin(pi) * this.ft * .28), v('f' + L + 'z') * LK - (pi > 0 ? (1 - cos(pi)) * this.ft * -.8 : 0)]; }
    let hp = [v('hx') * LK, this.hip + v('hy') * LK, v('hz') * LK]; const hr = Q.e(v('hp'), v('hw'), v('hr')), LL = (this.lt + this.ls) * .995;
    for (let k = 0; k < 2; k++) for (const [n, L] of [['thighL', 'l'], ['thighR', 'r']]) { if (v('f' + L + 'y') > .06 && !this.gor) continue; const t = add(hp, Q.rot(hr, sub(bp[ix[n]], bp[ix.hip]))), d = sub(t, lab[L]), hz = Math.hypot(d[0], d[2]); if (d[1] * d[1] + hz * hz > LL * LL) hp[1] -= max(0, d[1] - sqrt(max(.01, LL * LL - hz * hz))); }
    set('root', F, T([0, 0, 0])); const HR = Q.mul(F, hr); set('hip', HR, T(hp)); const SR = Q.mul(HR, Q.e(v('sp'), v('sw'), v('sr'))); set('spine', SR); const CR = Q.mul(SR, Q.e(v('cp'), v('cw'), v('cr'))); set('chest', CR);
    /* fej: követi az ellenfelet, de csak amennyit a nyak enged */
    let NR = Q.mul(CR, Q.e(v('np') * .4, v('nw') * .4, v('nr') * .4)), hq = Q.mul(NR, Q.e(v('np') * .6, v('nw') * .6, v('nr') * .6)); const lk = v('lk'); set('neck', NR);
    if (lk > .01 && nez) { const d = Q.rot(Q.inv(CR), sub(nez, add(W[ix.neck], Q.rot(CR, [0, .12, 0])))); const yw = cl(Math.atan2(d[0], d[2]) / D2, -78, 78), pt = cl(-Math.atan2(d[1], Math.hypot(d[0], d[2])) / D2, -48, 48); NR = Q.mul(CR, Q.e(lp(v('np') * .4, pt * .4 + v('np') * .4, lk), lp(v('nw') * .4, yw * .42, lk), v('nr') * .4)); set('neck', NR); hq = Q.mul(CR, Q.e(lp(v('np'), pt + v('np'), lk), lp(v('nw'), yw + v('nw') * .5, lk), v('nr'))); }
    set('head', hq); set('jaw', Q.mul(hq, Q.e(v('j') * 30, 0, 0))); set('eyes', hq); for (const [s, n] of [[1, 'L'], [-1, 'R']]) { const b = v('b'); const i = set('brow' + n, Q.mul(hq, Q.e(0, 0, s * b * 16))); W[i] = add(W[i], Q.rot(hq, [0, b * -.006, 0])); const l = set('lid' + n, Q.mul(hq, Q.e(0, 0, s * b * 10))); W[l] = add(W[l], Q.rot(hq, [0, -v('i') * .021, .003 * v('i')])); }
    /* karok */
    const mid = add(W[ix.chest], Q.rot(CR, [0, bp[ix.uarmL][1] - bp[ix.chest][1], bp[ix.uarmL][2] - bp[ix.chest][2]]));
    for (const [s, n, k] of [[1, 'L', 0], [-1, 'R', 1]]) {
      const o = [v(n + 'x'), v(n + 'y'), v(n + 'z')], ab = v(n + 'a'); let tg = add(mid, Q.rot(F, mul(o, this.arm))); if (ab > .001) tg = lp3(tg, T([o[0] * LK, o[1] * LK + .05, o[2] * LK]), ab);
      const cb = add(W[ix.chest], Q.rot(CR, sub(bp[ix['clav' + n]], bp[ix.chest]))), rd = Q.rot(CR, nr([s, -.25, 0])), wd = nr(sub(tg, cb)); set('clav' + n, Q.mul(Q.sl(Q.id(), Q.ft(rd, wd), .2), CR)); const A = set('uarm' + n, CR), sh = W[A];
      let d = sub(tg, sh), l = ln(d); const mx = this.arm * .992, mn = this.arm * .3; if (l > mx) { d = mul(d, mx / l); l = mx; } else if (l < mn) { d = l < .01 ? Q.rot(F, [0, 0, mn]) : mul(d, mn / l); l = mn; } const h1 = mul(d, 1 / l); const e = v(n + 'e') * D2; let po = Q.rot(F, [s * sin(e), -cos(e), -.35]); po = sub(po, mul(h1, dot(po, h1))); if (ln(po) < .02) po = sub(Q.rot(F, [s, 0, -.3]), mul(h1, dot(Q.rot(F, [s, 0, -.3]), h1))); po = nr(po);
      const ca = cl((this.lu * this.lu + l * l - this.lf * this.lf) / (2 * this.lu * l), -1, 1), sa = sqrt(1 - ca * ca), el = add(sh, add(mul(h1, this.lu * ca), mul(po, this.lu * sa))), wr = add(sh, d), u1 = nr(sub(el, sh)), u2 = nr(sub(wr, el)), be = mul(po, -1);
      const fold = nr(sub(u2, mul(u1, dot(u1, u2)))), b1 = sa > .12 ? fold : be, b2 = sa > .12 ? nr(sub(mul(u1, -1), mul(u2, -dot(u1, u2)))) : be; R[A] = Q.b2(this.D[k], [0, 0, 1], u1, b1); const f0 = Q.b2(this.D[k], [0, 0, 1], u2, b2), tw = v(n + 't') * D2 * s; set('farm' + n, Q.mul(Q.ax(u2, tw * .55), f0), el); const hq2 = Q.mul(Q.ax(u2, tw), f0), Dk = this.D[k], N = cross(Dk, [0, 0, s]);
      const HQ = Q.mul(hq2, Q.mul(Q.ax([0, 0, 1], v(n + 'w') * D2 * -s), Q.ax(N, v(n + 's') * D2))); set('hand' + n, HQ, wr); const g = v(n + 'g'), f1 = Q.mul(HQ, Q.ax([0, 0, 1], -s * g * 1.45)); set('f1' + n, f1); set('f2' + n, Q.mul(f1, Q.ax([0, 0, 1], -s * g * 1.75))); set('th' + n, Q.mul(HQ, Q.mul(Q.ax(Dk, g * .95 * s), Q.ax([0, 0, 1], -s * g * .55)))); this.vp['kez' + n] = this['kez' + n] = { q: HQ, p: wr, D: Q.rot(HQ, Dk), N: Q.rot(HQ, N) };
      if (ix['feg' + n] !== undefined) { const G = n === 'R' ? Q.mul(HQ, Q.mul(Q.e(90 + v('bp'), 0, v('bs')), FEG0)) : HQ; set('feg' + n, G, add(W[ix['hand' + n]], Q.rot(HQ, sub(bp[ix['feg' + n]], bp[ix['hand' + n]])))); }
    }
    /* lábak */
    for (const [s, n, L] of [[1, 'L', 'l'], [-1, 'R', 'r']]) {
      const A = set('thigh' + n, HR), sh = W[A], tg = T(lab[L]); let d = sub(tg, sh), l = ln(d); const mx = (this.lt + this.ls) * .997, mn = (this.lt + this.ls) * .34; if (l > mx) { d = mul(d, mx / l); l = mx; } else if (l < mn) { d = mul(d, mn / l); l = mn; } const h1 = mul(d, 1 / l), yw = v('f' + L + 'w') + s * v('f' + L + 'k'); let po = Q.rot(F, [sin(yw * D2), .12, cos(yw * D2)]); po = sub(po, mul(h1, dot(po, h1))); if (ln(po) < .05) po = sub(Q.rot(F, [0, 1, 0]), mul(h1, dot(Q.rot(F, [0, 1, 0]), h1))); po = nr(po);
      const ca = cl((this.lt * this.lt + l * l - this.ls * this.ls) / (2 * this.lt * l), -1, 1), sa = sqrt(1 - ca * ca), kn = add(sh, add(mul(h1, this.lt * ca), mul(po, this.lt * sa))), an = add(sh, d), BT = nr(sub(bp[ix['shin' + n]], bp[A])), BS = nr(sub(bp[ix['foot' + n]], bp[ix['shin' + n]])); R[A] = Q.b2(BT, [0, 0, 1], sub(kn, sh), po); set('shin' + n, Q.b2(BS, [0, 0, 1], sub(an, kn), po), kn);
      const pi = v('f' + L + 'p'), fq = Q.mul(F, Q.e(pi, v('f' + L + 'w'), 0)); set('foot' + n, fq, an); set('toe' + n, pi > 0 && v('f' + L + 'y') < .08 ? Q.mul(fq, Q.e(-min(pi, 58), 0, 0)) : fq);
    }
    if (ix.htL !== undefined) { const LQ = Q.mul(F, Q.e(v('hp') * .25, v('hw') * .3, 0)), li = ix.lo; R[li] = LQ; W[li] = add(W[ix.hip], Q.rot(LQ, sub(bp[li], bp[ix.hip]))); ok[li] = 1; set('lo2', LQ); for (const [a, b] of [['L', 'R'], ['R', 'L']]) { set('ht' + a, R[ix['thigh' + b]]); set('hs' + a, R[ix['shin' + b]]); set('hf' + a, R[ix['foot' + b]]); } const dy = min(W[ix.hfL][1], W[ix.hfR][1]) - this.an - h.y - .005; if (Math.abs(v('fp')) < 25 && Math.abs(dy) < .5) for (const n of ['lo2', 'htL', 'htR', 'hsL', 'hsR', 'hfL', 'hfR']) W[ix[n]] = [W[ix[n]][0], W[ix[n]][1] - dy, W[ix[n]][2]]; }
    if (ix.ker !== undefined) set('ker', Q.mul(F, Q.e(8, (this.kt = (this.kt || 0) + dt * 70), 0))); if (ix.szL !== undefined) { const f = sin((this.kt = (this.kt || 0) + dt) * (h.y > .05 ? 16 : 2.2)) * (h.y > .05 ? 34 : 5) + (h.y > .05 ? 0 : -14); for (const [s, n] of [[1, 'L'], [-1, 'R']]) { set('sz' + n, Q.mul(CR, Q.e(0, s * (h.y > .05 ? 0 : 42), s * f))); set('sz' + n + '2', Q.mul(CR, Q.e(0, s * (h.y > .05 ? 0 : 60), s * f * 1.7))); } }
    if (Math.abs(v('fp')) > 25 || Math.abs(v('fr')) > 25 || v('fel')) { let lo = 9; for (const [n, r] of LOW) { const i = ix[n]; if (i !== undefined) lo = min(lo, W[i][1] - r - (h.tal || 0)); } if (lo > 0) lo *= cl(v('fel'), 0, 1); if (lo) { for (let i = 0; i < this.n; i++) if (ok[i]) W[i] = [W[i][0], W[i][1] - lo, W[i][2]]; for (const n of ['kezL', 'kezR']) this[n].p = add(this[n].p, [0, -lo, 0]); if (ix.fegR !== undefined && !ok[ix.fegR]) 0; } }
    this.tal = h.tal || 0; this.rugok(v, F, dt, ok); for (let i = 0; i < this.n; i++) if (!ok[i]) { const k = this.pa[i]; R[i] = R[k]; W[i] = add(W[k], Q.rot(R[k], sub(bp[i], bp[k]))); }
    const d = this.b.d; for (let i = 0; i < this.n; i++) { const m = M4.trs([0, 0, 0], R[i]), b = bp[i], w = W[i], o = i * 12; for (let r = 0; r < 3; r++) { const a = m[r], c = m[4 + r], e = m[8 + r]; d[o + r * 4] = a; d[o + r * 4 + 1] = c; d[o + r * 4 + 2] = e; d[o + r * 4 + 3] = w[r] - (a * b[0] + c * b[1] + e * b[2]); } }
    if (tuk) { for (let i = 0; i < this.n; i++) { const o = i * 12; for (let k = 0; k < 4; k++) d[o + k] = -d[o + k]; W[i] = [-W[i][0], W[i][1], W[i][2]]; } for (const n of ['kezL', 'kezR']) { const k = this.vp[n]; this[n] = { q: k.q, p: [-k.p[0], k.p[1], k.p[2]], D: [-k.D[0], k.D[1], k.D[2]], N: [-k.N[0], k.N[1], k.N[2]] }; } }
    this.M.csontFel(this.b);
  }
  rugok(v, F, dt, ok) {
    const { R, W, bp, ix } = this, st = max(1, Math.round(dt * 60)), hp = W[ix.hip]; const ug = this.regi ? ln(sub(hp, this.regi)) > 1.2 : 1; this.regi = hp.slice(); const lab = this.ru.length && this.ru.some(r => r.kab) ? ['L', 'R'].map(n => [W[ix['thigh' + n]], W[ix['shin' + n]], W[ix['foot' + n]]]) : null;
    for (const r of this.ru) { const i = r.i, k = this.pa[i]; const base = add(W[k], Q.rot(R[k], sub(bp[i], bp[k]))); let q0 = R[k], kk = r.k, g = r.g; if (r.far >= 0) { const tk = v('tk'), t = this.t = (this.t || 0) + dt / 9; const j = r.far, w = 1 - tk; const lo = Q.e(v('tp') * (j ? 0 : 1) + v('tu') + w * sin(t * 1.7 - j * .8) * 2, v('tw') * (j ? 0 : 1) + v('tc') + w * sin(t * 2.3 - j * .7) * 3.5, 0); q0 = Q.mul(q0, lo); kk = lp(r.k, .72, tk); g = r.g * (1 - tk); }
      const want = add(base, mul(Q.rot(q0, r.v), r.l)); if (!r.p || ug) { r.p = want.slice(); r.o = want.slice(); }
      for (let s = 0; s < st; s++) { const c = r.p, vel = mul(sub(c, r.o), 1 - r.d); let n = add(add(c, vel), add(mul(sub(want, c), kk), [0, -g / 3600, 0])); if (r.kab && lab) for (const L of lab) for (let u = 0; u < 2; u++) { const a = L[u], b = L[u + 1], ab = sub(b, a), t = cl(dot(sub(n, a), ab) / dot(ab, ab), 0, 1), q = add(a, mul(ab, t)), e = sub(n, q), l = ln(e), R0 = .1; if (l < R0) n = add(q, mul(e, R0 / (l || 1))); } n = add(base, mul(nr(sub(n, base)), r.l)); if (n[1] < r.r + this.tal) { n[1] = r.r + this.tal; n = add(base, mul(nr(sub(n, base)), r.l)); } r.o = c; r.p = n; }
      R[i] = Q.mul(Q.ft(Q.rot(q0, r.v), sub(r.p, base)), q0); W[i] = base; ok[i] = 1; }
  }
  hol(n) { return this.W[this.ix[n]]; }
  meret(ref) { this.lk = ref ? 1 : (this.lt + this.ls) / .862; this.hk = ref ? 1 : this.hip / .98; return this; }
}
const LOW = [['head', .02], ['handL', .05], ['handR', .05], ['footL', .06], ['footR', .06], ['shinL', .07], ['shinR', .07], ['hip', .15], ['chest', .15], ['farmL', .06], ['farmR', .06], ['neck', .1]];
const FEG0 = Q.inv(Q.e(90, 0, 0));
/* egy csontból álló tárgy (bot, telefon) kézben */
class Kellek { constructor(M, mod, lat) { this.m = mod; this.b = M.csontTex(mod.bones.length); this.M = M; this.lat = lat; } hol(p, q, s = 1, tuk) { const m = M4.trs(p, q, s), d = this.b.d; if (tuk) for (const c of [0, 4, 8, 12]) m[c] = -m[c]; for (let i = 0; i < this.b.n; i++) for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) d[i * 12 + r * 4 + c] = m[c * 4 + r]; this.M.csontFel(this.b); } }
