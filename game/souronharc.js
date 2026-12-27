/* 15.0 – SÓURON harca: kilenc támadás, szintenként más végső mozdulat */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, { U, dis, kesobb, talaj, robb, kozel, ut, mind, uu, X0, huz, lehet, sz, ob, L0 } = C.S12, { max, min, sign: sg } = Math, ev = (S, ...a) => S.ev.push(a), kx = e => e.x + e.w / 2, han = (S, n) => ev(S, 'hang13', n), c = 'souron', q = D.ELSOK[c], kicsi = e => e.ai === undefined;
G.EVOSZ[c] = [q.l2[0], q.l3[0], ...q.ev]; D.M12[c] = q.m12; D.REAK12[c] = q.re;
/* mindhárom alak a saját szerszámával dolgozik */
Object.assign(G.KOR, {
  souron0: [[-9, 4, -.2, -.14, -9, 5, 4, .95, .1, .1, -3, -.35, .05], [15, 9, .26, .2, -12, 14, 0, -1.7, -.12, -.1, 6, .5, .04], [8, 6, .14, -1.1, -.1]],
  souron1: [[-12, 3, -.2, .1, -10, 6, 0, -.55, 0, 0, 0, 0, .03], [17, 5, .22, -.06, -13, 13, 0, .38, 0, 0, 0, 0, .02], [6, 1, .04, -.25, 0]],
  souron2: [[-8, 6, -.12, -.12, -8, 7, 0, -.65, 0, 0, 0, -.4, .05], [15, 7, .18, .16, -11, 15, 0, 1.3, 0, 0, 0, .5, .04], [7, 5, .08, .5, .1]] });
Object.assign(G.KIZ, { souron0: [.3, .55], souron1: [.28, .46], souron2: [.3, .5] });
/* ---- alaptámadások ---- */
C.TAM12[c] = [
  ['n', U(80, { fel: 46, lo: 20, v: 1.6, bl: 24 }), (S, h, a) => { han(S, 'puffan'); ev(S, 'quake'); const d = h.d; ob(S, { s: 'repedes15', fo: 1, x: h.x + 6 + d * 60, y: h.y + 20, vx: d * 4.4, r: 13, ry: 14, l: 20, i: d, d: a.d * .4, v: (o, e) => ut(S, e, .01, { v: 1.6 }) }); }],
  ['n', [U(104, { fel: 34, dm: .55, lo: 6, bl: 18 }), U(96, { kes: 16, fel: 74, dm: .65, v: 4.2, lo: 14 })], S => { han(S, 'gordul'); kesobb(S, 16, () => han(S, 'roppan')); }],
  ['n', U(118, { max: 1, fel: 60, dm: .35, bl: 40, f: (S, e, h, a) => { const d = h.d; han(S, 'katt'); if (kicsi(e)) { e.frz = max(e.frz || 0, 16); kesobb(S, 6, () => { if (lehet(S, e)) { e.y -= 26; e.vy = -1; } }); } kesobb(S, 15, () => { if (!lehet(S, e)) return; ut(S, e, a.d * .85, { lo: 26, ir: d, v: .5, bl: 40 }); robb(S, kx(e), e.y + e.h - 8, 40, 0); ev(S, 'quake'); }); } }), S => han(S, 'elakad')]];
/* ---- szintképességek ---- */
C.SP13[c] = [
  [120, (S, h, t, u) => { if (t === 10) { const d = h.d; u.ut = t; han(S, 'gordul'); u.o = ob(S, { s: 'karika15', x: h.x + 6 + d * 24, y: h.y, vx: d * 6, r: 19, l: 104, u: 20, rot: .32 * d, d: u.D * .44, gh: 1, f: o => { if (o.t > 34) { const X = h.x + 6 - o.x, Y = h.y + 4 - o.y, m = Math.hypot(X, Y) || 1, v = min(7, 1 + (o.t - 34) * .22); o.vx = X / m * v; o.vy = Y / m * v; if (m < 20 && o.t > 40) { o.l = 1; han(S, 'katt'); dis(S, 'szikra15', h.x + 6, h.y + 4, { l: 14 }); } } }, v: (o, e) => ut(S, e, .01, { lo: 14, ir: sg(o.vx) || 1, bl: 24, bu: 90 }) }); } }],
  [176, (S, h, t, u) => { h.vx *= .5; h.inv = max(h.inv, 3); const x = h.x + 6 + (u.d = u.d || h.d) * 62; if (t === 8) { han(S, 'fuj'); dis(S, 'magnes15', x, h.y + 4, { l: 128 }); } if (t > 12 && t < 134) { huz(S, x, .13, 260); if (t % 20 === 0) { han(S, 'ketyeg'); for (const e of kozel(S, 110, 0, x, h.y + 6)) { ut(S, e, u.D * .09, { bl: 20 }); if (kicsi(e)) e.frz = max(e.frz || 0, 14); } } } if (t === 142) { u.ut = t; han(S, 'puffan'); ev(S, 'quake'); for (const e of kozel(S, 120, 0, x, h.y + 6)) ut(S, e, u.D * .6, { v: 3.6, lo: 20, ir: u.d }); robb(S, x, h.y + 14, 52, 0); } }],
  [170, (S, h, t, u) => { h.vx *= .4; if (t === 18 || t === 58 || t === 98) { const k = (t - 18) / 40; u.ut = t; han(S, 'puffan'); ev(S, 'quake'); for (const d of [-1, 1]) ob(S, { s: 'hohullam15', fo: 1, x: h.x + 6 + d * 20, y: h.y + 10, vx: d * (4 + k * .7), r: 20 + k * 4, ry: 26 + k * 6, l: 44 + k * 6, u: 60, i: d, m: 1 + k * .25, d: u.D * .4, v: (o, e) => ut(S, e, .01, { lo: 22, ir: d, v: 2.4, bu: 120 }) }); } }]];
/* ---- végső mozdulatok: szintenként más ---- */
C.VEG12[c] = [190, (S, h, t, u) => { const n = sz(S); h.inv = max(h.inv, 8); h.vx *= .4;
  if (t === 4) { const e = L0(S)[0]; u.x = e ? h.x + 6 + max(-130, min(130, kx(e) - h.x - 6)) : X0(S, 76); u.g = talaj(S, u.x, e ? e.y : h.y) || h.y + 28; u.d = h.d; }
  if (n === 0) { if (t === 22) { han(S, 'gordul'); dis(S, 'csapda15', u.x, u.g - 30, { l: 104 }); } if (t > 26 && t < 122) { huz(S, u.x, .14); if (t % 28 === 0) { u.ut = t; han(S, 'ketyeg'); for (const e of kozel(S, 120, 0, u.x, u.g - 24)) uu(S, u, e, .11, { bl: 40 }); } } if (t === 126) { u.ut = t; han(S, 'puffan'); ev(S, 'quake'); for (const e of kozel(S, 140, 0, u.x, u.g - 24)) uu(S, u, e, .72, { v: 4, lo: 20, ir: sg(kx(e) - u.x) || 1 }); robb(S, u.x, u.g - 24, 64, 0); } }
  else if (n === 1) { const i = [36, 78, 126].indexOf(t); if (i >= 0) { u.ut = t; han(S, 'puffan'); ev(S, 'quake'); mind(S, u, [.2, .28, .56][i], { v: 2 + i, bl: 40 }); for (const d of [-1, 1]) for (let j = 0; j < 3 + i; j++) { const x = h.x + 6 + d * (36 + j * 34), g = talaj(S, x, h.y); if (g) dis(S, 'langoszlop15', x, g, { l: 22, kes: j * 3, m: .8 + i * .25 }); } } }
  else { if (t === 10) { han(S, 'redony'); dis(S, 'toltes15', h.x + 6, h.y - 20, { l: 58, f: o => { o.x = h.x + 6; o.y = h.y - 14; } }); } if (t === 68) { u.ut = t; ev(S, 'quake'); dis(S, 'hofal15', h.x + 6 + u.d * 24, h.y - 10, { l: 72, i: u.d, f: o => { o.x = h.x + 6 + u.d * 24; o.y = h.y - 10; } }); } if (t > 70 && t < 136 && t % 9 === 0) { u.ut = t - 8; han(S, 'fuj'); for (const e of kozel(S, 300, 0)) if ((kx(e) - h.x - 6) * u.d > -20) uu(S, u, e, .095, { bu: 160, lo: 8, ir: u.d }); } if (t === 142) { u.ut = t; han(S, 'puffan'); mind(S, u, .4, { v: 4.4, lo: 30 }); robb(S, h.x + 6 + u.d * 90, h.y, 80, 0); } } }];
Object.assign(C.EK12, { souron0: 2.5, souron1: 1.6, souron2: 2.3 }); C.SPM[c] = [1.1, .49, .4]; C.VKM[c] = [1.1, 1.05, .97];
})(typeof window !== 'undefined' ? window : globalThis);
