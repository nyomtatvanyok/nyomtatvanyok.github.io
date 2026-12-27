/* 7.0 – LOGISZTIKAI KÁOSZ ÉS ÜZEM: tárgyak saját fizikával, üzleti helyzetek, gyártósorok, az üzem ellenfelei, főellenségei és pályája.
   Itt csak a játékszabály van, a rajz az uzemkep.js-ben. */
(function (G) {
'use strict';
const C = G.Core, { T, H, EN, BO, P, rnd, hit, tile, solid, moveX, moveY, groundY, hurt, spawn, shoot, phys, foot, edge, dmg } = C, sg = Math.sign;
const R = (S, a, b) => a + rnd(S) * (b - a), of = (S, L) => L[Math.floor(rnd(S) * L.length)], ev = (S, ...a) => S.ev.push(a);
/* ================= TÁRGYAK =================
   w,h méret · hp életerő · tol: milyen gyorsan tolható (0: nem) · gur: ennyire gurul tovább · fix: nem mozdul · t: törmelék fajtája */
const OB = C.OB = {
  rek: { w: 26, h: 15, hp: 30, tol: .9, gur: .8, t: 'mu', n: 'ÜRES REKESZ' }, rekt: { w: 26, h: 17, hp: 60, tol: .5, gur: .6, t: 'mu', n: 'TELI REKESZ' },
  roszl: { w: 30, h: 66, hp: 150, tol: 0, t: 'mu', n: 'REKESZOSZLOP', sok: 5 }, rhal: { w: 54, h: 92, hp: 400, tol: 0, t: 'mu', n: 'HÁROMNAPOS FELHALMOZÓDÁS', sok: 14 }, rfal: { w: 54, h: 176, hp: 800, tol: 0, t: 'mu', n: 'ÜNNEPEK ELŐTTI REKESZFAL', sok: 26 },
  zsak: { w: 26, h: 14, hp: 40, tol: .55, gur: .5, t: 'li' }, sutok: { w: 26, h: 42, hp: 90, tol: 1.5, gur: .985, t: 'fe' }, raklap: { w: 40, h: 9, hp: 60, tol: .9, gur: .7, t: 'fa' }, arukocsi: { w: 36, h: 24, hp: 80, tol: 1.5, gur: .98, t: 'fe' },
  doboz: { w: 22, h: 18, hp: 20, tol: 1.3, gur: .8, t: 'pa' }, vekni: { w: 22, h: 11, hp: 50, tol: 1.6, gur: .992, t: 'je' }, allv: { w: 26, h: 46, hp: 70, tol: 0, t: 'fa', dol: 1 }, tabla: { w: 18, h: 26, hp: 30, tol: 1.1, gur: .7, t: 'fa' }, bkocsi: { w: 28, h: 25, hp: 50, tol: 1.8, gur: .99, t: 'fe' },
  polto: { w: 11, h: 22, hp: 25, tol: 1, gur: .9, t: 'ha' }, ken: { w: 18, h: 10, hp: 14, tol: 1.2, gur: .8, t: 'mo' }, artab: { w: 34, h: 12, hp: 30, tol: .8, gur: .6, t: 'pa', log: 1 },
  kapu: { w: 14, h: 208, hp: 1e9, fix: 1, tol: 0 }, ajto: { w: 10, h: 52, hp: 1e9, fix: 1, tol: 0, aut: 1 }, leng: { w: 12, h: 48, hp: 120, fix: 1, tol: 0, t: 'fa' }
};
function ob(S, k, x, y, o) { const D = OB[k], q = Object.assign({ k, id: S.nid++, x: x - D.w / 2, y: y - D.h, w: D.w, h: D.h, vx: 0, vy: 0, hp: D.hp, mh: D.hp, g: 0, dx: 0 }, o || {}); S.ob.push(q); return q; }
C.ob = ob;
const tomor = o => !o.dead && !(o.k === 'ajto' && o.ny) && !(o.k === 'leng' && o.ny > 14) && !(o.k === 'artab' && !o.le);
/* tárgy vízszintes mozgatása: fal, másik tárgy megállítja */
function tolX(S, o, dx) { const x0 = o.x; let w = moveX(S, o, dx); for (const q of S.ob) if (q !== o && tomor(q) && !(q.y >= o.y + o.h - 2 || q.y + q.h <= o.y + 2) && hit(o, q)) { if (dx > 0) o.x = Math.max(x0, q.x - o.w); else o.x = Math.min(x0, q.x + q.w); w = q; } return w; }
function obStep(S, h) {
  for (const o of S.ob) {
    if (o.dead) continue; const D = OB[o.k], x0 = o.x; o.dx = 0; if (o.fl > 0) o.fl--; if (Math.abs(o.x - h.x) > 620 && o.g) continue;
    if (o.k === 'ajto') { const q = Math.abs(o.x + 5 - h.x - 6) < 46 ? 1 : 0; o.ny = Math.max(0, Math.min(20, (o.ny || 0) + (q ? 2 : -1))); if (q && o.ny === 2) ev(S, 'ajto', o.x, o.y); continue; }
    if (o.k === 'leng') { o.sz = (o.sz || 0) + 1; const q = Math.sin((o.sz + o.id * 40) / 46); o.ny = q > 0 ? Math.round(q * 24) : 0; if (o.ny === 0 && q > -.1 && q < 0 && hit(h, o)) hurt(S, o.x + (h.x < o.x ? 30 : -20), 12, 'ajto'); continue; }
    if (D.log && !o.le) { if (Math.abs(o.x + o.w / 2 - h.x - 6) < 34) o.r = (o.r || 0) + 1; if (o.r > 26) { o.le = 1; ev(S, 'rekcs', o.x, o.y, 1); } continue; }
    if (D.fix) continue;
    /* dőlő torony és kenyérállvány */
    if (o.dol && !o.dd && Math.abs(o.x + o.w / 2 - h.x - 6) < 78 && h.y + 28 > o.y - 60) { const d = sg(h.x + 6 - o.x - o.w / 2) || 1; for (const q of S.ob) if (q.cs === o.cs && !q.dead) { q.dd = 1; q.vt = 26 + q.em * 5; q.vd = d; } ev(S, 'dol', o.x, o.y); }
    if (o.vt > 0 && --o.vt === 0) { o.vx = o.vd * (.5 + o.em * .55); o.vy = -1.2; o.g = 0; }
    if (D.dol && !o.bo) { if (Math.abs(o.x + 13 - h.x - 6) < 60) o.r = (o.r || 0) + 1; if (o.r === 1) ev(S, 'dol', o.x, o.y); if (o.r > 34) { o.bo = 1; const d = sg(h.x + 6 - o.x - 13) || 1; o.x += d > 0 ? 4 : -22; o.y += 22; o.w = 44; o.h = 24; ev(S, 'rekcs', o.x + 22, o.y); if (hit(h, o)) hurt(S, o.x + 22 - d * 9, 20, 'rek'); for (let i = 0; i < 3; i++) S.it.push({ k: 'kenyer', x: o.x + 22 + d * (24 + i * 14), y: o.y + 14 }); } }
    /* szalag viszi a rajta lévő árut */
    const by = Math.floor((o.y + o.h + 2) / T), bx = Math.floor((o.x + o.w / 2) / T), bt = o.g ? tile(S, bx, by) : 0, bv = bt >= 10 && bt <= 14 && bt !== 12 ? szal(S, bx, by, bt) : 0; if (bv) tolX(S, o, bv);
    if (o.vx) { const w = tolX(S, o, o.vx); if (w) { if (typeof w === 'object' && !OB[w.k].fix && OB[w.k].gur > .9) w.vx = o.vx * .7; if (Math.abs(o.vx) > 1.4) ev(S, 'rekcs', o.x + o.w / 2, o.y, 1); o.vx *= -.25; } if (o.g) o.vx *= D.gur || .7; if (Math.abs(o.vx) < .04) o.vx = 0; }
    /* guruló tárgy elsodorja a játékost és az ellenfelet */
    if (Math.abs(o.vx) > 1.1 && o.g) { for (const e of S.en) if (!e.dead && e.ai === undefined && hit(o, e) && S.t % 12 === 0) dmg(S, e, 22, e.x + e.w / 2, e.y, { nocrit: 1 }); }
    const vy0 = o.vy = Math.min(5.6, o.vy + .3), pb = o.y + o.h; let r = moveY(S, o, o.vy); 
    if (r !== 1 && o.vy >= 0) for (const q of S.ob) if (q !== o && tomor(q) && o.x + o.w > q.x + 1 && o.x < q.x + q.w - 1 && pb <= q.y + 6 && o.y + o.h >= q.y) { o.y = q.y - o.h; r = 1; if (q.dx) o.x += q.dx; break; }
    if (r === 1) { if (!o.g && vy0 > 2.6) ev(S, 'rekcs', o.x + o.w / 2, o.y + o.h, D.t === 'li' ? 2 : 0); o.vy = 0; o.g = 1; } else o.g = 0;
    if (!o.g && vy0 > 2 && S.mode === 'play' && hit(h, o) && h.y > o.y) { hurt(S, o.x + o.w / 2, D.t === 'mo' ? 8 : 20, 'rek'); o.vy = -1; o.vx = (rnd(S) - .5) * 2; }
    if (o.y > H * T + 30 || tile(S, bx, Math.floor((o.y + o.h - 2) / T)) === 8) o.dead = 1; o.dx = o.x - x0;
  }
  if (S.ob.some(o => o.dead)) S.ob = S.ob.filter(o => !o.dead);
}
/* a hős oldalról: eltol vagy megáll */
C.obX = (S, h, dx) => {
  for (const o of S.ob) { if (!tomor(o) || !hit(h, o) || h.y + h.h <= o.y + 5) continue; if (OB[o.k].tol === undefined) continue; const d = h.x + h.w / 2 < o.x + o.w / 2 ? 1 : -1, tol = OB[o.k].tol * (S.mb > 0 ? 3 : 1);
    if (h.y + h.h - o.y <= 10 && o.k !== 'raklap' && o.g) { h.y = o.y - h.h; continue; } /* alacsony dologra fellép */
    if (tol && d === sg(dx) && h.g && o.g) { const m = Math.min(Math.abs(dx), tol), x0 = o.x; tolX(S, o, d * m); if (o.x !== x0) { o.dx = 0; if (OB[o.k].gur > .9) o.vx = d * Math.min(2.6, tol * 1.1); S.tolt = S.t; for (const q of S.ob) if (q !== o && !q.dead && Math.abs(q.y + q.h - o.y) < 2 && q.x + q.w > x0 && q.x < x0 + o.w) tolX(S, q, o.x - x0); } }
    if (hit(h, o)) { const x = d > 0 ? o.x - h.w : o.x + o.w; moveX(S, h, x - h.x); if (sg(h.vx) === d) h.vx *= .35; } }
};
/* rálépés, fejjel nekiugrás; igaz: áll rajta */
C.obY = (S, h, pb) => { let r = 0; for (const o of S.ob) { if (!tomor(o) || h.x + h.w <= o.x + 1 || h.x >= o.x + o.w - 1) continue; if (h.vy >= 0 && pb <= o.y + 6 && h.y + h.h >= o.y - .01) { h.y = o.y - h.h; r = 1; h.oid = o.id; } else if (h.vy < 0 && h.y < o.y + o.h && h.y > o.y + o.h - 10 && !OB[o.k].fix) { h.y = o.y + o.h; r = r || -1; } } return r; };
C.obE = (S, e) => { for (const o of S.ob) if (tomor(o) && e.y + e.h > o.y + 4 && hit(e, o)) return o; return 0; };
const REKN = ['A DÉLUTÁNOS MAJD ELVISZI.', 'NEM FÉRT FEL AZ AUTÓRA.', 'ÉN CSAK A KENYERET HOZTAM.', 'A TEGNAPI SOFŐRNEK KELLETT VOLNA ELVINNIE.', 'HOLNAP BIZTOSAN ELVISZIK.'];
function obDie(S, o) {
  const D = OB[o.k], x = o.x + o.w / 2, y = o.y + o.h / 2; o.dead = 1; S.score += Math.min(2000, 40 + D.hp * 2); ev(S, 'szet', D.t, x, y, o.w, o.h, o.k);
  if (D.t === 'mu') { S.lgs.rek += D.sok || 1; S.kf += D.sok ? 4 : 1; if (D.sok && rnd(S) < .6) ev(S, 'say', x, o.y, of(S, REKN)); if (D.sok) { S.it.push({ k: of(S, ['kenyer', 'csiga', 'w_energia', 'bagett']), x, y: o.y + o.h - 10 }); if (S.log && !S.tr && !S.hy && S.ar < 0 && rnd(S) < .16) teher(S, x + 60, 'rek'); } }
  if (D.t === 'li') { S.lf.push({ x, y, r: 74, l: 300, m: 300 }); if (S.lf.length > 5) S.lf.shift(); }
  if (o.k === 'doboz' && rnd(S) < .5) S.it.push({ k: of(S, ['kifli', 'pogacsa', 'csiga', 'w_ropi']), x, y }); if (o.k === 'allv') for (const d of [-12, 0, 12]) S.it.push({ k: 'kenyer', x: x + d, y }); if (o.k === 'zsak' && rnd(S) < .3) S.it.push({ k: 'w_liszt', x, y });
}
function obDmg(S, o, d) { if (OB[o.k].hp > 1e8 || S.inFake && !S.kil) return 0; d = Math.max(1, Math.round(d * 2 * (rnd(S) < .1 ? 2 : 1) * S.cc.at)); o.hp -= d; o.fl = 5; ev(S, 'dmg', o.x + o.w / 2, Math.max(o.y, S.h.y - 30), d, 0); if (o.hp <= 0) obDie(S, o); return 1; }
C.obDmg = obDmg;
/* lövedék tárgyat ér: igaz, ha elakadt benne */
C.obLo = (S, b) => { if (b.gh && !b.ex) { if (b.i !== 4) return 0; } for (const o of S.ob) { if (!tomor(o) || !hit(b, o) || (b.ho || (b.ho = [])).includes(o.id)) continue; b.ho.push(o.id); if (b.ex) return 2; obDmg(S, o, b.d); if (o.g && OB[o.k].tol > 1 && !o.dead) o.vx += sg(b.vx) * .7; if (OB[o.k].hp > 1e8) return 1; if (!b.pc) return 1; } return 0; };
C.obBoom = (S, x, y, r, d) => { for (const o of S.ob) if (tomor(o) && Math.hypot(Math.max(o.x - x, 0, x - o.x - o.w), Math.max(o.y - y, 0, y - o.y - o.h)) < r) { obDmg(S, o, d); if (!o.dead && OB[o.k].tol) { o.vx += sg(o.x + o.w / 2 - x) * 1.6; o.vy = -2; o.g = 0; } } };
/* a Mintadolgozó lapátja a tárgyakat is üti */
{ const L = C.LEG.hos, o0 = L.sw; L.sw = (S, h, d) => { o0(S, h, d); if (S.ob.length) { const w = 60, B = { x: h.d > 0 ? h.x + 4 : h.x + 8 - w, y: h.y - 20, w, h: 46 }; let n = 0; for (const o of S.ob) if (tomor(o) && hit(B, o) && n++ < 4) { obDmg(S, o, d * 2.1); if (!o.dead && OB[o.k].tol) o.vx += h.d * 1.4; } } }; }
/* ================= SZALAGOK, GÉPEK ================= */
function szal(S, x, y, v) { let q = (v === 10 || v === 13) ? .75 : -.75; if (S.be && S.be.length) for (const b of S.be) if (b.y === y && x >= b.x0 && x < b.x1) { q = b.v; break; } return S.be && S.be.length ? q * S.gyv * (S.all ? 0 : 1) : q; }
C.szal = szal;
function gepek(S, h) {
  const t = S.t, near = x => Math.abs(x - h.x) < 420;
  for (const g of S.gp) {
    if (!near(g.x)) continue; const all = S.all ? 0 : 1;
    if (g.k === 'kar') { g.a = (g.a || g.ph || 0) + all * 6.283 / g.per * (g.d || 1); for (const s of [1, -1]) for (const q of [.55, .8, 1]) { const x = g.x + Math.cos(g.a) * g.r * q * s, y = g.y + Math.sin(g.a) * g.r * q * s; if (all && x > h.x - 4 && x < h.x + h.w + 4 && y > h.y - 3 && y < h.y + h.h + 3) hurt(S, x, 22, 'gep'); } }
    else if (g.k === 'prs' || g.k === 'kaj') { const q = ((t * all + g.ph) % g.per) / g.per; g.p = q < .5 ? 0 : q < .56 ? (q - .5) / .06 : q < .74 ? 1 : 1 - (q - .74) / .26; if (g.k === 'kaj') g.p = q < .4 ? 0 : q < .5 ? (q - .4) * 10 : q < .8 ? 1 : 1 - (q - .8) * 5; if (g.p === 1 && !g.u) { g.u = 1; if (near(g.x)) ev(S, 'pres', g.x, g.y + g.l); } if (g.p < .5) g.u = 0; const l = g.p * g.l; if (l > 6 && all && hit(h, { x: g.x + 2, y: g.y, w: g.w - 4, h: l })) { hurt(S, g.x + g.w / 2, 24, 'gep'); } }
    else if (g.k === 'rob') { const a = Math.sin((t * all + g.ph) / g.per * 6.283) * 1.1; g.a = a; g.tx = g.x + Math.sin(a) * g.r; g.ty = g.y + Math.cos(a) * g.r; if (all && hit(h, { x: g.tx - 9, y: g.ty - 8, w: 18, h: 18 })) hurt(S, g.tx, 20, 'gep'); }
    else if (g.k === 'oml') { const q = (t + g.ph) % g.per; g.on = q < 90 ? 1 : 0; if (q === 1) { S.lf.push({ x: g.x, y: g.fy - 26, r: 60, l: 190, m: 190 }); if (S.lf.length > 5) S.lf.shift(); ev(S, 'omlik', g.x, g.fy); } if (g.on && Math.abs(h.x + 6 - g.x) < 15) { S.slow = Math.max(S.slow, 20); if (t % 40 === 0) ev(S, 'cough', h.x + 6, h.y); } }
    else if (g.k === 'hul') { if (all && S.ar < 0 && (t + g.ph) % g.per === 0) S.hz.push({ k: 'eso', p: g.p || 'egett', s: 15, d2: 16, x: Math.max(g.x, Math.min(g.x + g.w - 20, h.x - 6 + R(S, -50, 70))), y: g.y, w: 18, h: 3, l: 44 }); }
    else if (g.k === 'lem') { const q = (t * all + g.ph) % g.per; g.ho = q > g.per * .62 ? 2 : q > g.per * .42 ? 1 : 0; if (g.ho === 2 && all && h.g && h.x + h.w > g.x + 2 && h.x < g.x + g.w - 2 && Math.abs(h.y + h.h - g.y) < 5) hurt(S, g.x + g.w / 2, 18, 'gep'); }
    else if (g.k === 'jar' && g.on) { /* rakodókapu: a megfelelő járathoz kell vinni az árut */ }
  }
  /* kelő tésztaplatformok: nőnek, aztán összeesnek */
  for (let i = 0; i < S.plats.length; i++) { const p = S.plats[i]; if (p.k !== 'n') continue; const q = ((t + p.ph) % p.per) / p.per, W = p.mw; p.q = q; const w = q < .72 ? 14 + (W - 14) * q / .72 : q < .9 ? W : 0; if (!w) { if (p.x > 0) { ev(S, 'crumble', p.bx + W / 2, p.by); if (h.on === i) h.on = -1; } p.x = -9999; p.w = 0; } else { p.w = Math.round(w); p.x = p.bx + (W - p.w) / 2; } p.dx = 0; }
}
/* ================= TEHERAUTÓ: hoz és lerak ================= */
function teher(S, x, k, n) { const y = groundY(S, x, 40); if (!y) return 0; S.tr = { x: x + 420, tx: x + 26, y, st: 0, t: 0, r: k, n: n || 20 }; ev(S, 'teher', x); return 1; }
C.teher = teher;
function teherStep(S) {
  const q = S.tr; if (!q) return; q.t++;
  if (q.st === 0) { q.x -= 3.2; if (S.t % 26 === 0) ev(S, 'tolat', q.x); if (q.x <= q.tx) { q.st = 1; q.t = 0; } }
  else if (q.st === 1) { if (q.t % 6 === 0 && q.i !== q.n) { q.i = (q.i || 0) + 1; if (q.r === 'rek') { const c = (q.i - 1) % 4; ob(S, 'rek', q.x - 24 - c * 29, q.y - 40 - Math.floor((q.i - 1) / 4) * 17, { em: 0 }); } else { const o = ob(S, 'ken', q.x - 20 - (q.i % 6) * 21, q.y - 70 - R(S, 0, 40), { er: q.er }); o.vx = -R(S, .2, 1.4); } } if (q.i >= q.n) { q.st = 2; q.t = 0; ev(S, 'duda', q.x, q.y); if (q.r === 'rek') ev(S, 'say', q.x, q.y - 60, 'MAJD VALAKI ELVISZI!'); } }
  else { q.x += 3.6; if (q.t > 200) S.tr = null; }
}
/* ================= ÜZLETI HELYZETEK =================
   Pontok: gy felvesz · ta mellette állva javít · le lerakóhely · fo forrás (hordás) · va választás. */
function hol(S, x, back) { const lim = Math.min(S.w * T - 60, S.goal.x - 30, ...S.arenas.filter(a => !a.done && a.x0 > S.h.x).map(a => a.x0 - 24)), min = Math.max(40, ...S.arenas.filter(a => a.x1 < S.h.x && !a.done).map(a => a.x1)); if (x > lim) x = back ? S.h.x - (x - S.h.x) : lim - R(S, 10, 60); x = Math.max(min, x); for (let i = 0; i < 40; i++) for (const d of [1, -1]) { const q = x + d * i * 8; if (q < min || q > lim) continue; const y = groundY(S, q, 40); if (y && ![7].includes(tile(S, Math.floor(q / T), Math.floor(y / T) - 1))) return { x: q, y }; } return { x: S.h.x + 6, y: Math.floor((S.h.y + 30) / T) * T }; }
const pt = (S, H0, tp, k, n, dx, o) => { const q = hol(S, S.h.x + dx, 1); H0.pt.push(Object.assign({ tp, k, n, x: q.x, y: q.y, got: 0, p: 0, kell: tp === 'ta' ? 70 : 0 }, o || {})); return q; };
const kapu = (S, dx) => { const q = hol(S, S.h.x + dx); if (q.x < S.h.x + 90) return; ob(S, 'kapu', q.x, q.y, { hy: 1 }); };
const HY = C.HY = {
  rekesz: { n: 'REKESZAPOKALIPSZIS', c: 'A SOFŐRÖK MEGINT NEM VITTÉK EL A REKESZEKET!', s: 1, in(S) { teher(S, S.h.x + 210, 'rek', 14); return 1; } },
  plusz: { n: 'ÜZEMI KENYÉRPLUSZ', c: 'GRATULÁLUNK! AZ ÜZEM PLUSZ KENYERET KÜLDÖTT!', s: 75, in(S, q) { q.db = of(S, [20, 50, 100]); const tele = rnd(S) < .3; q.tele = tele; q.max = Math.max(10, q.db / 4); q.bes = 0; const n = Math.min(20, q.db / 5 + 6); if (!teher(S, S.h.x + 230, 'ken', n)) return 0; S.tr.er = q.db / n; q.er = q.db / n; pt(S, q, 'le', 'huto', 'HŰTŐ', 70, { cap: Math.round(q.db * .3), n0: 0 }); pt(S, q, 'le', 'fagyi', tele ? 'TELE VAN!' : 'FAGYASZTÓ', 380, { cap: tele ? 0 : Math.round(q.db * .35), n0: 0 }); pt(S, q, 'le', 'pult', 'ELADÁS', 470, { cap: 999, n0: 0, las: 1 }); S.lgs.telj = 0; ev(S, 'pszov'); if (tele) ev(S, 'nagy', 'A FAGYASZTÓ TELE!'); },
    /* a leesett vagy szétlőtt kenyér selejt: ha már nincs mit elrakni, a 80 százalék is elég */
    ok: (S, q) => { if (q.bes >= q.db - .5) return 1; if (S.tr || q.cv > 0 || q.t > 4200 || S.ob.some(o => o.k === 'ken' && !o.dead)) return 0; if (q.bes >= q.db * .8) return 1; q.t = 0; return 0; }, jo(S, q) { const m = Math.max(0, Math.round(q.db - q.bes)); if (m) { S.selejt = (S.selejt || 0) + m; ev(S, 'nagy', 'SELEJT: +' + m + ' DB'); } S.lgs.plusz += Math.round(q.bes); S.lgs.mind = 1; S.kf += Math.round(q.db / 4); }, nem(S, q) { const m = Math.max(0, Math.round(q.db - q.bes)); S.lgs.plusz += Math.round(q.bes); S.selejt = (S.selejt || 0) + m; ev(S, 'nagy', 'SELEJT: +' + m + ' DB'); for (const o of S.ob) if (o.k === 'ken') o.dead = 1; } },
  nemjott: { n: 'NEM ÉRKEZETT MEG A RENDELÉS', c: 'ÜRES A POLC, NŐ A SOR!', s: 62, tur: 1, in(S, q) { pt(S, q, 'ta', 'telefons', 'SOFŐR HÍVÁSA', 90, { kell: 110, hiv: 1 }); pt(S, q, 'gy', 'fagy', 'FAGYASZTOTT KÉSZLET', 230); pt(S, q, 'gy', 'masik', 'MÁSIK ÜZLET', 390); pt(S, q, 'gy', 'csomag', 'ELTŰNT SZÁLLÍTMÁNY', 520); pt(S, q, 'ta', 'var', 'SOFŐR MEGVÁRÁSA', -70, { kell: 900, opt: 1 }); q.sor = 1; }, jo(S) { S.lgs.ido++; } },
  rossz: { n: 'ROSSZ ÜZLETBE ÉRKEZETT AZ ÁRU', c: 'A NYUGATI NAGY RENDELÉSE A KICSIBE JÖTT!', s: 80, in(S, q) { q.max = 4; q.tul = 8; q.db = 8; pt(S, q, 'fo', 'rekt', 'NYUGATI KICSI', 60, { n0: 8 }); pt(S, q, 'le', 'bolt', 'NYUGATI NAGY', 420, { cap: 8, n0: 0 }); for (const d of [200, 320]) { const y = hol(S, S.h.x + d); spawn(S, 'vasarlo', y.x, y.y, { ev: 1 }); } q.kocsi = 1; },
    tick(S, q) { if (!q.po && q.t < q.m * .6) { q.po = 1; ev(S, 'msg', { w: 'ISMERETLEN SZÁM', t: 'HA MÁR ÚGYIS ARRA MÉSZ, A POSTAI ANYAGOT IS ELHOZNÁD?' }, 0); pt(S, q, 'gy', 'posta', 'POSTAI ANYAG', 160, { opt: 1, bon: 800 }); } }, ok: (S, q) => q.pt[1].n0 >= 8, jo(S) { S.lgs.teves++; S.lgs.ido++; }, nem(S) { S.lgs.teves++; } },
  hiany: { n: 'HIÁNYOS SZÁLLÍTMÁNY', c: 'EGYEZTESD A SZÁLLÍTÓLEVELET!', s: 1, in(S) { S.lgs.teves++; ev(S, 'mini', 'szlev'); return 1; } },
  suto: { n: 'ELROMLOTT A SÜTŐ', c: 'JAVÍTSD MEG, ÖMLIK A FÜST!', s: 32, in(S, q) { const g = pt(S, q, 'ta', 'suto', 'SÜTŐ', 220, { kell: 110 }); q.x = g.x; q.y = g.y; }, tick(S, q) { if (q.t % 80 === 0 && S.hz.length < 8) S.hz.push({ k: 'fust', x: q.x - 20 + R(S, -60, 60), y: q.y - 36, w: 40, h: 34, l: 150, vx: R(S, -.4, .4), dm: 4 }); } },
  fagy: { n: 'LEÁLLT A FAGYASZTÓ', c: 'OLVAD AZ ÁRU, CSÚSZIK A PADLÓ!', s: 32, csu: 1, in(S, q) { pt(S, q, 'ta', 'fagyi', 'FAGYASZTÓ', 250); for (const d of [130, 170, 330]) { const y = hol(S, S.h.x + d); ob(S, 'vekni', y.x, y.y - 4); } } },
  klima: { n: 'CSÖPÖG A KLÍMA', c: 'TEDD A VÖDRÖT A KLÍMA ALÁ!', s: 30, in(S, q) { pt(S, q, 'gy', 'vodor', 'VÖDÖR', 120); pt(S, q, 'ta', 'klima', 'KLÍMA', 270); }, tick(S, q) { if (q.t % 46 === 0) { const x = S.h.x + R(S, -50, 90), y = groundY(S, x, 40); if (y) S.hz.push({ k: 'eso', p: 'csepp', s: 9, d2: 8, x, y, w: 18, h: 3, l: 40 }); } } },
  lefolyo: { n: 'ELDUGULT A LEFOLYÓ', c: 'EMELKEDIK A VÍZ!', s: 34, in(S, q) { const g = pt(S, q, 'ta', 'pumpa', 'LEFOLYÓ', 240, { kell: 120 }); q.vy = g.y; q.vx = g.x; }, tick(S, q) { q.viz = Math.min(44, (q.viz || 0) + .035); if (q.viz > 40 && S.t % 60 === 0) { S.hp = Math.max(1, S.hp - 3); ev(S, 'cough', S.h.x + 6, S.h.y); } } },
  zacsko: { n: 'ELFOGYOTT A ZACSKÓ', c: 'HOZZ A MÁSIK ÜZLETBŐL!', s: 45, in(S, q) { q.max = 6; q.db = 6; pt(S, q, 'fo', 'masik', 'MÁSIK ÜZLET', 360, { n0: 6 }); pt(S, q, 'le', 'pult', 'PULT', 60, { cap: 6, n0: 0 }); }, ok: (S, q) => q.pt[1].n0 >= 6 },
  blokk: { n: 'ELFOGYOTT A BLOKKPAPÍR', c: 'A KASSZA LEZÁRTA AZ UTAT!', s: 34, in(S, q) { pt(S, q, 'gy', 'blokk', 'BLOKKPAPÍR', 90); pt(S, q, 'ta', 'kassza', 'KASSZA', 190, { kell: 50 }); kapu(S, 290); } },
  fiok: { n: 'BERAGADT A PÉNZTÁRFIÓK', c: 'GYORSAN RÁNGASD KI!', s: 1, in(S) { ev(S, 'mini', 'fiok'); return 1; } },
  terminal: { n: 'NEM MŰKÖDIK A TERMINÁL', c: 'TORLÓDNAK A VÁSÁRLÓK!', s: 32, in(S, q) { pt(S, q, 'ta', 'terminal', 'TERMINÁL', 250, { kell: 90 }); for (let i = 0; i < 4; i++) { const y = hol(S, S.h.x + 150 + i * 26); spawn(S, 'vasarlo', y.x, y.y, { ev: 1 }); } } },
  valto: { n: 'ELFOGYOTT A VÁLTÓPÉNZ', c: 'SZEDD ÖSSZE AZ APRÓT!', s: 32, in(S, q) { for (let i = 0; i < 8; i++) pt(S, q, 'gy', 'ft', '', 60 + i * 46, { emel: (i % 3) * 22 }); } },
  nyitos: { n: 'NEM JÖTT A NYITÓS', c: 'KÉT EMBER MUNKÁJA VÁR RÁD!', s: 55, in(S, q) { pt(S, q, 'gy', 'kulcs', 'KULCS', 70); pt(S, q, 'ta', 'suto', 'SÜTÉS', 170); pt(S, q, 'ta', 'kassza', 'KASSZANYITÁS', 280); pt(S, q, 'gy', 'csomag', 'ÁTVÉTEL', 380); pt(S, q, 'ta', 'pult', 'KIPAKOLÁS', 470); } },
  valtas: { n: 'NEM ÉRKEZETT MEG A VÁLTÁS', c: 'HOSSZABB LETT A PÁLYA!', s: 1, in(S) { const u = (C.UE || []).find(q => q[2] === 'hossz'); if (!u || S.hsz) return 0; C.ujEv(S, u); return 1; } },
  ragcs: { n: 'MEGÉRKEZETT A RÁGCSÁLÓIRTÓ', c: 'EGY RÉSZT IDEIGLENESEN LEZÁRTAK', s: 14, var: 1, in(S) { kapu(S, 170); for (let i = 0; i < 4; i++) { const y = hol(S, S.h.x + 60 + i * 24); spawn(S, 'patkany', y.x, y.y, { ev: 1 }); } } },
  merleg: { n: 'LEJÁRT A MÉRLEGHITELESÍTÉS', c: 'A MÉRLEG NEM HASZNÁLHATÓ: NINCS BEVÉTEL', s: 36, nom: 1, in(S, q) { pt(S, q, 'gy', 'irat', 'HITELESÍTŐ LAP', 160); pt(S, q, 'ta', 'merleg', 'MÉRLEG', 290); } },
  polto: { n: 'ITT A TŰZOLTÓKÉSZÜLÉK-SZERELŐ', c: 'KÉSZÜLÉKEK TORLASZOLJÁK EL AZ UTAT', s: 26, in(S, q) { for (let i = 0; i < 9; i++) { const y = hol(S, S.h.x + 130 + (i % 5) * 13); ob(S, 'polto', y.x, y.y - Math.floor(i / 5) * 23); } pt(S, q, 'ta', 'olto', 'ALÁÍRÁS', 260, { kell: 40 }); } },
  artabla: { n: 'ROSSZ ÁRTÁBLA KERÜLT KI', c: 'MELYIK A JÓ? KIFLI: 129 FT', s: 32, in(S, q) { const L = [['129 FT', 1], ['1290 FT', 0], ['12,9 FT', 0]], k = Math.floor(rnd(S) * 3); L.push(...L.splice(0, k)); L.forEach((l, i) => pt(S, q, 'va', 'artabla', l[0], 120 + i * 90, { jo: l[1], opt: !l[1] })); } },
  kavetej: { n: 'ELFOGYOTT A KÁVÉTEJ', c: 'A KÁVÉS VÁSÁRLÓK NEM VÁRNAK!', s: 20, tur: 1, in(S, q) { pt(S, q, 'gy', 'tej', 'TEJ', 110); pt(S, q, 'gy', 'tej', 'TEJ', 230); pt(S, q, 'ta', 'kavegep', 'KÁVÉGÉP', 330, { kell: 40 }); } },
  aram: { n: 'ÁRAMSZÜNET', c: 'CSAK A ZSEBLÁMPA VILÁGÍT', s: 34, sot: 1, in(S, q) { pt(S, q, 'ta', 'biztosit', 'BIZTOSÍTÉK', 330, { kell: 60 }); } },
  rkeeper: { n: 'R_KEEPER-FRISSÍTÉS', c: 'MINDEN KASSZA ÁLL', s: 13, var: 1, nom: 1, sav: 1, in(S) { kapu(S, 200); } },
  otp: { n: 'OTP-KOMMUNIKÁCIÓS HIBA', c: 'ÚJRAPRÓBÁLKOZÁS...', s: 30, in(S, q) { const g = pt(S, q, 'ta', 'terminal', 'TERMINÁL', 260, { kell: 80 }); q.x = g.x; q.y = g.y; }, tick(S, q) { if (q.t % 90 === 0) { shoot(S, 'hiba', q.x, q.y - 60, sg(S.h.x - q.x) * 1.4, -1.2, .02, 15, 10); q.pr = (q.pr || 1) + 1; if (q.pr % 2) ev(S, 'say', q.x, q.y - 40, 'ÚJRAPRÓBÁLKOZÁS: ' + q.pr); } } },
  vezetes: { n: 'ITT A REGIONÁLIS VEZETÉS', c: 'MINDENKI HIRTELEN TAKARÍT!', s: 14, var: 1, jo: S => { S.kf += 10; }, in(S) { C.takarit(S, 780); S.fed = 300; } }
};
C.HYK = Object.keys(HY);
C.hyInd = (S, k) => {
  const D = HY[k], h = S.h; if (S.hy || S.ar >= 0 || S.tr || !S.ob) return 0; const q = { k, n: D.n, pt: [], t: D.s * 60, m: D.s * 60, cv: 0 }; for (const z of ['csu', 'nom', 'sot', 'tur', 'var', 'sav']) if (D[z]) q[z] = 1; if (S.ch === 'nnorbi') q.t = q.m = Math.round(q.m * 1.3);
  const r = D.in(S, q); if (r === 0) return 0; S.lgs.hy++; ev(S, 'helyzet', D.n, D.c, k); if (r === 1 || D.s === 1) return 1; S.hy = q; return 1;
};
function hyVege(S, jo) { const q = S.hy, D = HY[q.k]; S.hy = null; for (const o of S.ob) if (o.hy) o.dead = 1; for (const o of S.ob) if (o.k === 'ken') { o.dead = 1; ev(S, 'szet', 'mo', o.x + 9, o.y + 5, 18, 10, 'ken'); }
  if (jo) { S.score += 2000 + Math.round(q.t / 60) * 20; S.kf += 15; S.hp = Math.min(S.mhp, S.hp + 25); if (D.jo) D.jo(S, q); ev(S, 'hyok', q.n, q.k); } else { S.missed++; S.lgs.kes = 1; S.hp = Math.max(Math.min(S.hp, 5), S.hp - 15); if (D.nem) D.nem(S, q); ev(S, 'hybad', q.n, q.k); } }
C.hyVege = hyVege;
function hyStep(S, h) {
  const q = S.hy; if (!q) return; const D = HY[q.k]; q.t--; if (D.tick) D.tick(S, q); if (S.hy !== q) return; if (q.sot) { S.dark = Math.max(S.dark, 2); }
  if (S.fix > 0 || S.dlg > 0 || (S.spc && S.ch === 'joci') || S.mb > 0) { const z = q.pt.find(z => !z.got && !z.opt && z.tp !== 'le' && z.tp !== 'fo'); if (z && S.t % 50 === 0) { z.got = 1; ev(S, 'qitem', z.k, z.x, z.y - 20, 0); } } /* a megfelelő képesség segít */
  /* felvehető pluszkenyér */
  if (q.er && q.cv < q.max) for (const o of S.ob) if (o.k === 'ken' && !o.dead && hit({ x: h.x - 3, y: h.y - 3, w: h.w + 6, h: h.h + 6 }, o)) { if (q.cv + q.er > q.max + q.er) break; q.cv += o.er || q.er; o.dead = 1; ev(S, 'felv', o.x + 9, o.y); }
  for (const z of q.pt) {
    if (z.got) continue; const n = Math.abs(z.x - h.x - 6) < (z.tp === 'le' || z.tp === 'fo' ? 24 : 17) && Math.abs(z.y - (z.emel || 0) - h.y - 26) < 34; if (!n) { if (z.p > 0 && z.tp === 'ta' && !z.opt) z.p -= .3; continue; }
    if (z.tp === 'gy') { z.got = 1; S.score += 200 + (z.bon || 0); ev(S, 'qitem', z.k, z.x, z.y - 20, q.pt.filter(a => !a.got && !a.opt).length); }
    else if (z.tp === 'ta') { if (!h.g) continue; if (z.opt && Math.abs(h.vx) > .3) { z.p = 0; continue; } z.p += S.ch === 'gabor' && !z.opt ? 1.8 : 1; if (z.hiv && z.p % 28 < 1) ev(S, 'say', z.x, z.y - 34, ['ÉN ÚGY TUDOM, ELINDULT.', 'AZ NEM AZ ÉN JÁRATOM.', 'MINDJÁRT OTT VAGYOK.', 'HÚSZ PERC.'][Math.min(3, Math.floor(z.p / 28) - 1 | 0)] || 'HALLÓ?'); if (z.opt && z.p === 440) ev(S, 'nagy', '2 ÓRÁVAL KÉSŐBB'); if (z.opt && (z.p === 60 || z.p === 540)) ev(S, 'say', z.x, z.y - 34, '"HÚSZ PERC."'); if (z.p % 16 < 1) ev(S, 'javit', z.x, z.y - 10); if (z.p >= z.kell) { z.got = 1; S.score += 400; ev(S, 'qitem', z.k, z.x, z.y - 20, q.pt.filter(a => !a.got && !a.opt).length); if (z.opt) { S.lgs.husz = 1; S.lgs.jott = 1; for (const a of q.pt) a.got = 1; } } }
    else if (z.tp === 'va') { if (!h.g || Math.abs(h.vx) > .5 || ++z.p < 24) continue; if (z.jo) { z.got = 1; ev(S, 'qitem', z.k, z.x, z.y - 20, 0); } else { z.got = 1; S.hp = Math.max(1, S.hp - 8); ev(S, 'say', z.x, z.y - 30, 'EZ NEM AZ!'); ev(S, 'hybad2', z.x, z.y); } }
    else if (z.tp === 'fo') { if (z.n0 > 0 && q.cv < (q.tul || q.max) && S.t % 12 === 0) { z.n0--; q.cv++; ev(S, 'felv', z.x, z.y - 20); } }
    else if (z.tp === 'le') { if (q.cv > 0 && z.n0 < z.cap && S.t % (z.las ? 9 : 5) === 0) { const m = Math.min(q.er ? Math.max(1, q.db / 50) : 1, q.cv, z.cap - z.n0); q.cv -= m; if (q.cv < .01) q.cv = 0; z.n0 += m; q.bes = (q.bes || 0) + m; if (z.k === 'pult' && q.er) S.kf++; ev(S, 'lerak', z.x, z.y - 24); } else if (q.cv > 0 && z.n0 >= z.cap && S.t - (z.u || 0) > 90) { z.u = S.t; ev(S, 'say', z.x, z.y - 40, 'TELE VAN!'); } }
  }
  if (q.cv > 0 && h.inv === 99 && q.kocsi) { const m = Math.min(2, q.cv); q.cv -= m; q.pt[0].n0 += m; ev(S, 'say', h.x, h.y, 'FELBORULT!'); ev(S, 'rekcs', h.x, h.y); }
  const ok = D.ok ? D.ok(S, q) : q.pt.length && q.pt.every(z => z.got || z.opt); if (ok) return hyVege(S, 1); if (q.t <= 0) hyVege(S, q.var ? 1 : 0);
}
C.lassu = S => { const q = S.hy; let v = 1; if (q && q.cv > q.max && q.max) v *= .5; else if (q && q.kocsi && q.cv) v *= .85; if (viz(S)) v *= .66; if (S.rag) v *= .5; return v; };
const viz = S => { const q = S.hy; return q && q.viz > 6 && Math.abs(S.h.x - q.vx) < 460 && S.h.y + 28 > q.vy - q.viz; }; C.viz = viz;
/* ================= SZÓRÁS A MEGLÉVŐ PÁLYÁKRA ================= */
const CSOP = {
  kis: (S, x, y) => { for (let i = 0; i < 2; i++) ob(S, 'rek', x, y - i * 15); ob(S, 'rek', x + 28, y); }, dolo: (S, x, y) => { const c = S.nid; for (let i = 0; i < 4; i++) ob(S, i ? 'rek' : 'rekt', x, y - (i ? 17 + (i - 1) * 15 : 0), { dol: 1, cs: c, em: i }); },
  oszl: (S, x, y) => ob(S, 'roszl', x, y), hal: (S, x, y) => ob(S, 'rhal', x, y), fal: (S, x, y) => ob(S, 'rfal', x, y, { y: 0, h: y }), zsak: (S, x, y) => { ob(S, 'zsak', x, y); ob(S, 'zsak', x + 27, y); ob(S, 'zsak', x + 13, y - 14); }, kocsi: (S, x, y) => ob(S, of(S, ['sutok', 'arukocsi', 'bkocsi']), x, y), dob: (S, x, y) => { ob(S, 'doboz', x, y); ob(S, 'doboz', x + 24, y); ob(S, 'doboz', x + 10, y - 18); }, rakl: (S, x, y) => { ob(S, 'raklap', x, y); ob(S, 'rekt', x - 5, y - 9); ob(S, 'doboz', x + 2, y - 26); }, allv: (S, x, y) => ob(S, 'allv', x, y), tabla: (S, x, y) => ob(S, 'tabla', x, y), vek: (S, x, y) => { ob(S, 'vekni', x, y); ob(S, 'vekni', x + 25, y); }, artab: (S, x, y) => ob(S, 'artab', x, y - 74), leng: (S, x, y) => ob(S, 'leng', x, y)
};
C.CSOP = CSOP;
C.szor = (S, su) => {
  const jo = x => { const y = groundY(S, x * T + 8, 40); if (!y) return 0; const r = y / T; for (let i = 1; i <= 5; i++) { const v = tile(S, x, r - i); if (v && v !== 6) return 0; } const v = tile(S, x, r); return v === 1 ? y : 0; };
  const X = []; for (const a of S.arenas) X.push([a.x0 - 90, a.x1 + 70]); for (const c of S.cps) X.push([c.x - 56, c.x + 40]); for (const c of S.needs) X.push([c.x - 40, c.x + 40]); for (const c of S.minis) X.push([c.x - 60, c.x + 40]); for (const c of S.springs) X.push([c.x - 50, c.x + 60]); for (const c of S.jets.concat(S.plats.map(p => ({ x: p.bx })))) X.push([c.x - 46, c.x + 80]); for (const c of S.pins) X.push([(c.bx || 0) - 40, (c.bx || 0) + c.r + 60]); X.push([S.goal.x - 200, S.goal.x + 900]); X.push([0, 420]); for (const e of S.en) if (e.ai === undefined && (e.k === 'auto' || e.k === 'kavegep')) X.push([e.x - 60, e.x + 90]);
  const W = [['kis', 5], ['dolo', 4], ['oszl', 3], ['hal', 1], ['fal', .7], ['zsak', 2], ['kocsi', 4], ['dob', 3], ['rakl', 2], ['allv', 2], ['tabla', 2], ['vek', 1.5], ['artab', 2], ['leng', 1]], sum = W.reduce((a, q) => a + q[1], 0); let last = 0, n = 0;
  for (let x = 28; x < S.w - 30; x++) { if (x - last < 26 + rnd(S) * 26) continue; const y = jo(x); if (!y) continue; let ok = 1; for (let i = -3; i <= 5; i++) if (jo(x + i) !== y) ok = 0; const px = x * T + 8; if (!ok || X.some(q => px > q[0] && px < q[1])) continue; let r = rnd(S) * sum, k = 'kis'; for (const q of W) if ((r -= q[1]) <= 0) { k = q[0]; break; } CSOP[k](S, px, y); last = x; if (++n >= (su || 11)) break; }
  for (const o of S.ob) o.g = 1;
};
/* ================= AZ ÜZEM SZAKASZAI ================= */
function szakasz(S, h) {
  const Z = S.o.sz; if (!Z) return; let i = 0; while (i < Z.length - 1 && h.x > Z[i + 1]) i++; if (S.sz !== i) { S.sz = i; ev(S, 'szakasz', i); if (i === 1 && !S.lser) S.lgs.lisz = 1; }
  const gt = h.g ? tile(S, Math.floor((h.x + 6) / T), Math.floor((h.y + h.h + 2) / T)) : 0; S.rag = gt === 15 ? 1 : 0; if (i === 0 && h.inv === 99) S.lser = 1; if (S.all) return;
  if (i === 2 && S.ar < 0 && !S.hy) { S.gyT = (S.gyT === undefined ? 700 : S.gyT) - 1; if (S.gyT === 0) { S.gyn = (S.gyn || 0) + 1; if (S.gyn & 1) { S.gyv = -1; ev(S, 'termekv'); } else { S.gyv = 2; ev(S, 'terv'); } } if (S.gyT < -560) { S.gyv = 1; S.gyT = 760; } }
  else if (S.ar < 0) S.gyv = i === 2 ? S.gyv : 1;
  if (i === 4) { const hv = S.ar >= 0 || (S.o.hut || []).some(q => h.x + 6 > q[0] && h.x + 6 < q[1]); S.ho = Math.max(0, Math.min(700, (S.ho || 0) + (hv ? -9 : 1))); if (S.ho > 520 && S.t % 40 === 0) { S.hp = Math.max(1, S.hp - 3); ev(S, 'hot', h.x + 6, h.y, 1); } } else S.ho = Math.max(0, (S.ho || 0) - 6);
  /* járatok: a felvett szállítmányt a kiírt rámpához kell vinni */
  const J = S.jr; if (J) { const n = J.db.find(q => !q.ok); if (!n) { if (!J.kesz) { J.kesz = 1; for (const o of S.ob) if (o.jr) o.dead = 1; S.score += 3000; S.kf += 20; ev(S, 'hyok', 'MINDEN JÁRAT ÚTON', 'jarat'); S.lgs.ido++; } return; }
    if (!J.kez) { if (Math.abs(J.x - h.x - 6) < 22 && Math.abs(J.y - h.y - 28) < 30) { J.kez = n.v; ev(S, 'felv', J.x, J.y - 20); ev(S, 'say', J.x, J.y - 40, n.v + ' RENDELÉSE'); } }
    else for (const r of J.ra) if (!(Math.abs(r.x - h.x - 6) < 20 && Math.abs(r.y - h.y - 28) < 30 && h.g && Math.abs(h.vx) < .5)) r.p = 0; else if (++r.p >= 26) { r.p = 0; if (r.v === J.kez) { n.ok = 1; J.kez = 0; S.score += 700; ev(S, 'lerak', r.x, r.y - 24); ev(S, 'qitem', 'rekt', r.x, r.y - 20, J.db.filter(q => !q.ok).length); } else if (S.t - (J.u || 0) > 150) { J.u = S.t; J.ro = (J.ro || 0) + 1; J.kez = 0; S.hp = Math.max(1, S.hp - 15); ev(S, 'jarbad', n.v, r.v); } } }
}
C.uz = (S, h, I) => { if (S.ob.length) obStep(S, h); if (S.gp.length || S.o.sz) gepek(S, h); teherStep(S); hyStep(S, h); szakasz(S, h); for (const f of S.lf) f.l--; if (S.lf.length) S.lf = S.lf.filter(f => f.l > 0); };
C.uzRe = S => { if (S.hosre) return; /* csak a hős mozdulatai záródnak, a pálya eseménye fut tovább */ S.hy = null; S.tr = null; S.lf.length = 0; S.gyv = 1; S.ho = 0; S.gyT = 700; for (const o of S.ob) if (o.hy || o.bs || o.k === 'ken') o.dead = 1; S.ob = S.ob.filter(o => !o.dead); if (S.jr) S.jr.kez = 0; };
/* ================= ELLENFELEK ================= */
const near = (e, h, dx, r, v) => Math.abs(dx) < r && Math.abs(h.y + h.h - e.y - e.h) < (v || 40), turn = (e, dx) => { if (Math.abs(dx) > 6) e.d = sg(dx); };
const walk = (S, e, v) => { e.vx = e.d * v; if (e.g && edge(S, e, e.d)) { e.d = -e.d; e.vx = 0; } if (phys(S, e)) e.d = -e.d; }, still = (S, e) => { e.vx = 0; phys(S, e); };
const thr = (S, k, e, vx, vy, g, s, dm, o) => { shoot(S, k, e.x + e.w / 2 + e.d * e.w / 2, e.y + 8, vx, vy, g, s, dm); if (o) Object.assign(S.pr[S.pr.length - 1], o); }, lob = (dx, t) => Math.max(-3, Math.min(3, dx / (t || 55)));
const D = (k, w, h, hp, dm, f, o) => { EN[k] = Object.assign({ w, h, hp, dm, f }, o || {}); };
D('lisztatka', 20, 16, 24, 12, (S, e, h, dx, cx) => { e.x += e.d * .8; e.y = e.by + Math.sin(e.t / 15) * 16; if (Math.abs(e.x - e.bx) > 70) e.d = e.x > e.bx ? -1 : 1; if (e.t % 130 === 70 && Math.abs(dx) < 150) { S.lf.push({ x: cx, y: e.y + 20, r: 34, l: 110, m: 110 }); thr(S, 'puff', e, lob(dx, 50), .8, .05, 10, 12); } }, { fly: 1 });
D('zsakeger', 26, 18, 34, 18, (S, e, h, dx, cx) => { const q = S.ob.find(o => o.k === 'zsak' && !o.dead && Math.abs(o.x + 13 - cx) < 90 && Math.abs(o.y + o.h - e.y - e.h) < 6); if (q && !near(e, h, dx, 60)) { e.d = sg(q.x + 13 - cx) || 1; if (Math.abs(q.x + 13 - cx) < 24) { still(S, e); e.a = 1; if (e.t % 50 === 0) { q.hp -= 14; if (q.hp <= 0) obDie(S, q); } } else walk(S, e, 1); } else { e.a = 0; const c = near(e, h, dx, 110); if (c && e.t % 30 === 0) turn(e, dx); walk(S, e, c ? 1.6 : .6); } }, { sc: 250 });
D('mutkov', 26, 30, 70, 20, (S, e, h, dx) => { walk(S, e, .4); if (e.t % 120 === 80 && Math.abs(dx) < 190) { turn(e, dx); for (const v of [40, 58]) thr(S, 'tesz', e, lob(dx, v), -3.2, .1, 13, 14); } }, { sc: 350, die: (S, e) => { for (const d of [-1, 0, 1]) spawn(S, 'dough', e.x + 13 + d * 10, e.y + 24, { d: d || 1, vy: -3 }); } });
D('golem', 38, 46, 150, 24, (S, e, h, dx, cx) => { if (e.w8 > 0) { e.w8--; e.a = 1; e.vx = 0; if (e.w8 === 14) { ev(S, 'quake'); for (const d of [-1, 1]) { shoot(S, 'puff', cx + d * 22, e.y + e.h - 6, d * 1.9, 0, 0, 12, 15); } S.lf.push({ x: cx, y: e.y + 26, r: 50, l: 130, m: 130 }); } phys(S, e); } else { e.a = 0; walk(S, e, .45); if (near(e, h, dx, 84) && e.t % 90 === 0) { turn(e, dx); e.w8 = 46; } } }, { sc: 700, nostomp: 1 });
D('gozlk', 22, 28, 40, 16, (S, e, h, dx, cx) => { e.x += sg(dx) * (Math.abs(dx) < 170 ? .7 : 0); e.y = e.by + Math.sin(e.t / 22) * 9; e.d = sg(dx) || 1; e.lat = Math.max(0, Math.min(1, (120 - Math.abs(dx)) / 60)); if (e.t % 140 === 100 && Math.abs(dx) < 130) thr(S, 'puff', e, e.d * 1.8, 0, 0, 12, 12); }, { fly: 1, sc: 300 });
D('targonca', 50, 34, 120, 24, (S, e, h, dx, cx) => { const q = e.t % 260; e.a = q > 40 && q < 190 ? 1 : 0; if (q === 10 && Math.abs(dx) < 260) { turn(e, dx); ev(S, 'tolat', cx); } if (e.a) { e.vx = e.d * 1.9; if (e.g && edge(S, e, e.d)) { e.d = -e.d; e.vx = 0; } if (phys(S, e)) { e.d = -e.d; const o = C.obE(S, { x: e.x - 6, y: e.y, w: e.w + 12, h: e.h }); if (o) obDmg(S, o, 20); } } else still(S, e); }, { sc: 500 });
D('selejt', 22, 16, 26, 14, (S, e, h, dx) => { if (e.g) { e.vx = 0; e.w8 = (e.w8 || 0) + 1; if (e.w8 > 26) { e.w8 = 0; turn(e, dx); e.vy = -3.4 - rnd(S); e.vx = e.d * 1.5; e.g = 0; } } phys(S, e); }, { sc: 80 });
/* ================= FŐELLENSÉGEK ================= */
const put = (S, o) => Object.assign(S.pr[S.pr.length - 1], o), B = (k, w, h, hp, n, sub, o) => { BO[k] = Object.assign({ w, h, hp, n, sub, spd: .7, wait: 60, mul: 5 }, o); }, tk = (k, n, l) => ({ k, n, l });
const vihar = () => (S, e, h, dx, cx, a, t) => { if (t === 1) ev(S, 'nagy', 'LISZTVIHAR!'); if (t === 14) { S.wind = { v: sg(h.x - cx) * .9 || .9, l: 150 }; for (let i = 0; i < 4; i++) S.lf.push({ x: a.x0 + (i + .5) * (a.x1 - a.x0) / 4, y: a.fy - 40, r: 70, l: 170, m: 170 }); } return P.rain('puff', 8, 13, 12)(S, e, h, dx, cx, a, t); };
const zsakd = n => (S, e, h, dx, cx, a, t) => { if (t % 30 === 1 && t < 30 * n) { shoot(S, 'zsakp', cx, e.y + 6, lob(dx, 52), -3.6, .11, 20, 18); } return t > 30 * n + 26; };
B('m_liszt', 66, 70, 2500, 'A LISZTKIRÁLY', 'NEKEM EZ MIND BL55!', { mini: 1, mv: 'hop', song: 'uzmini', snd: 'roar', ph: [{ at: 1, say: 'HÓDOLJ A FEHÉR POR ELŐTT!', pat: [zsakd(3), P.slam('puff'), P.sum('lisztatka', 1, 3)] }, { at: .5, say: 'JÖN A LISZTVIHAR!', pat: [vihar(), zsakd(4), P.slam('puff'), P.fan('puff', 8, 2.1, 13, 12)] }] });
B('m_teszta', 60, 54, 3500, 'A MEGÁLLÍTHATATLAN TÉSZTA', 'EZ MÉG SIMÁN JÓ LESZ!', { mini: 1, mv: 'hop', song: 'uzmini', snd: 'roar', ph: [{ at: 1, say: 'EZ MÉG SIMÁN JÓ LESZ!', pat: [P.arc('tesz', 4), P.slam('tesz'), P.sum('dough', 2, 4)] }, { at: .5, say: 'NEM KELESZTETTÉL TÚL. ÉN KELTEM TÚL.', pat: [P.fan('tesz', 9, 2.3), P.slam('tesz'), P.rain('tesz', 8), P.sum('dough', 2, 5)] }] });
const zapor = n => (S, e, h, dx, cx, a, t) => { if (t > 10 && t % 5 === 0 && t < 10 + n * 5) { const q = -.2 - ((t * 37) % 100) / 100 * 2.7; shoot(S, 'kiflip', cx + Math.cos(q) * 40, e.y + 26, Math.cos(q) * 2.7, Math.sin(q) * 2.7, .035, 12, 11); put(S, { gh: 1, l: 170 }); } return t > n * 5 + 40; };
const sorok = () => (S, e, h, dx, cx, a, t) => { if (t % 40 === 1 && t < 160) { const lo = (t / 40 | 0) % 2; for (let i = 0; i < 3; i++) { shoot(S, 'kiflip', cx + e.d * (40 + i * 16), a.fy - (lo ? 44 : 10), e.d * 2.4, 0, 0, 13, 13); put(S, { gh: 1 }); } } return t > 180; };
B('m_sodro', 96, 70, 4000, 'A KIFLISODRÓ 3000', 'A KIFLIVERSENYNEK MÉG NINCS VÉGE!', { mini: 1, song: 'uzmini', snd: 'nagy', spd: .4, mul: 6, ph: [{ at: 1, say: 'A KIFLIVERSENYNEK MÉG NINCS VÉGE!', pat: [zapor(16), sorok(), P.dash(1.7)] }, { at: .5, say: 'HÁROMSZÁZ KIFLI PERCENKÉNT!', rush: 1, pat: [zapor(28), sorok(), P.roll('kiflip', 4, 2.2, 14, 14), P.dash(2.2)] }] });
B('m_orzo', 54, 72, 4500, 'A KOVÁSZ ŐRZŐJE', '1992 ÓTA ETETEM. TE MIÓTA DOLGOZOL ITT?', { mini: 1, mv: 'hover', song: 'uzmini', snd: 'roar', mul: 6, ph: [{ at: 1, say: 'AMÍG KELESZTEK, ÉLEK!', kap: 1, pat: [P.home('tesz', 3, 13, 13), P.sum('gozlk', 1, 3), P.arc('tesz', 4)] }, { at: .5, say: 'MEGINT KELNI KEZDEK!', kap: 1, pat: [P.home('tesz', 4, 13, 13), P.fan('tesz', 9, 2.2), P.rain('tesz', 8), P.cloud('fust')] }] });
const csova = () => (S, e, h, dx, cx, a, t) => { if (t === 1) ev(S, 'warn', e.k, cx, e.y); if (t > 34 && t < 110) { e.lang = 1; const L = Math.min(150, (t - 34) * 6), B0 = { x: e.d > 0 ? e.x + e.w - 14 : e.x + 14 - L, y: a.fy - 36, w: L, h: 22 }; e.ll = L; if (hit(h, B0)) hurt(S, cx, 24); if (t % 8 === 0) ev(S, 'lang', cx + e.d * 50, a.fy - 26, e.d); } else e.lang = 0; return t > 130; };
const robban = n => (S, e, h, dx, cx, a, t) => { if (t % 34 === 1 && t < 34 * n) { const y = { x: Math.max(a.x0 + 30, Math.min(a.x1 - 30, h.x + R(S, -60, 60))) }; spawn(S, 'nulla', cx + e.d * 40, a.fy - 40, { sk: 'zsemle', vy: -3, d: e.d }); } return t > 34 * n + 20; };
B('m_pokol', 100, 92, 5500, 'A POKOL KEMENCÉJE', '260 FOK. ALSÓ-FELSŐ SÜTÉS.', { mini: 1, song: 'uzmini', snd: 'roar', spd: .3, mul: 6, orias: 0, ph: [{ at: 1, say: 'KI NYITOTTA KI AZ AJTÓMAT?!', pat: [csova(), P.arc('egett', 4, 16, 15), P.roll('lemezp', 2, 1.9, 16, 16)] }, { at: .66, say: 'ELŐMELEGÍTVE!', pat: [robban(2), csova(), P.rain('egett', 8, 16, 15)] }, { at: .33, say: 'KEMENCECSERE? SOHA!', rush: 1, pat: [csova(), P.fan('ember', 9, 2.4, 16, 12), robban(3), P.roll('lemezp', 4, 2.3, 16, 16)] }] });
/* A SOFŐR */
const rekd = n => (S, e, h, dx, cx, a, t) => { if (t % 26 === 1 && t < 26 * n) { const nagy = (t / 26 | 0) % 3 === 2; shoot(S, nagy ? 'rekpn' : 'rekp', cx + e.d * 10, e.y + 4, lob(dx, 48), -3.8, .12, nagy ? 26 : 18, nagy ? 22 : 16); put(S, { rk: 1 }); } return t > 26 * n + 24; };
const tolat = () => (S, e, h, dx, cx, a, t) => { if (t === 1) { e.jm = 1; e.dd = cx < (a.x0 + a.x1) / 2 ? 1 : -1; ev(S, 'say', cx, e.y, 'VIGYÁZAT, TOLATOK!'); } if (t < 60) { if (t % 20 === 1) ev(S, 'tolat', cx); e.d = -e.dd; return 0; } e.d = -e.dd; if (t % 20 === 1) ev(S, 'tolat', cx); const v = e.dd * (e.rush ? 3.4 : 2.7); e.vx = v; if (hit(h, { x: e.x - 22, y: a.fy - 50, w: e.w + 44, h: 46 }) && h.y + 28 > a.fy - 44) hurt(S, cx, 26); if (e.dd > 0 && e.x + e.w >= a.x1 - 26 || e.dd < 0 && e.x <= a.x0 + 26 || t > 220) { e.jm = 0; ev(S, 'quake'); for (let i = 0; i < 3; i++) ob(S, 'rek', cx - e.dd * (60 + i * 30), a.fy - 90, { bs: 1 }); return 1; } return 0; };
B('m_sofor', 24, 50, 6500, 'A SOFŐR', 'A REKESZEK EL NEM SZÁLLÍTÓJA', { mini: 1, song: 'sofor', scene: 'sofor', rvs: 'sofor2', revive: 2000 / 6500, mul: 7, fk: 240, ph: [{ at: 1, say: 'NINCS HELY!', pat: [rekd(4), rekd(6), P.dash(2.2)] }, { at: .55, say: 'BEÁLLOK A RÁMPÁRA!', pat: [tolat(), rekd(4), tolat()] }, { at: 0, rv: 1, say: 'JA, EZ MÉG ITT MARADT!', rush: 1, pat: [rekd(8), tolat(), P.sum('targonca', 1, 2)] }] });
/* AZ ÜZEMVEZETŐ: a gyártósor tetején áll, egyszerre irányít minden gépet */
const plusz = n => (S, e, h, dx, cx, a, t) => { if (t % 7 === 1 && t < 7 * n) S.hz.push({ k: 'eso', p: 'kenp', s: 16, d2: 14, x: t % 21 === 1 ? h.x - 4 : R(S, a.x0 + 8, a.x1 - 26), y: a.fy, w: 18, h: 3, l: 42 }); return t > 7 * n + 44; };
const szalv = v => (S, e, h, dx, cx, a, t) => { if (t === 6) { S.gyv = v * (S.gyv > 0 ? -1 : 1); ev(S, 'szalagv', Math.abs(v)); } return t > 34; };
const ismer = n => (S, e, h, dx, cx, a, t) => { if (t % 24 === 1 && t < 24 * n) { shoot(S, 'ism' + (t / 24 | 0) % 3, t % 48 === 1 ? a.x0 + 12 : a.x1 - 12, a.fy - (t % 72 === 1 ? 64 : 18), t % 48 === 1 ? 1.9 : -1.9, 0, 0, 16, 14); put(S, { gh: 1, l: 330 }); } return t > 24 * n + 30; };
const borul = () => (S, e, h, dx, cx, a, t) => { if (t % 16 === 1 && t < 80) ob(S, 'rek', Math.max(a.x0 + 30, Math.min(a.x1 - 30, h.x + R(S, -80, 80))), a.fy - 170, { bs: 1 }); return t > 110; };
const langok = n => (S, e, h, dx, cx, a, t) => { if (t % 26 === 1 && t < 26 * n) S.hz.push({ k: 'langs', x: Math.max(a.x0 + 4, Math.min(a.x1 - 24, h.x - 4 + R(S, -30, 30))), y: a.fy - 74, w: 20, h: 74, l: 74, w0: 34, dm: 20 }); return t > 26 * n + 40; };
B('b_uzem', 84, 86, 12000, 'AZ ÜZEMVEZETŐ', 'A TÚLGYÁRTÁS NAGYMESTERE', { fo: 1, mv: 'hover', spd: .55, wait: 54, mul: 5, song: 'b_uzem', scene: 'uzembe', ph: [
  { at: 1, say: 'OSZD SZÉT A BOLTOK KÖZÖTT!', pat: [plusz(16), P.fan('kenp', 8, 2.2, 14, 14), plusz(22)] },
  { at: .8, say: 'A TERMÉK MÁR KIMENT, AZ INFORMÁCIÓ MAJD MEGY!', task: tk('artabla', 3, 'KERESD MEG AZ ÁRTÁBLÁKAT'), pat: [ismer(6), P.home('ism1', 3, 13, 15), szalv(1.2)] },
  { at: .6, say: 'EZ MÉG HATÁRÉRTÉKEN BELÜL VAN!', pat: [borul(), langok(5), szalv(2), P.roll('lemezp', 3, 2.1, 16, 16)] },
  { at: .4, say: 'AZ ÜZEMBEN NEM LEHET SELEJT!', pat: [P.sum('selejt', 4, 9), P.rain('egett', 8, 14, 15), P.sum('selejt', 3, 9), langok(4)] },
  { at: .2, say: '34 ÜZLET KÖZÖTT ELOSZTVA EZ NEM IS OLYAN SOK.', rush: 1, pat: [plusz(26), szalv(2.4), P.fan('kenp', 11, 2.5, 14, 14), langok(6), ismer(8), P.sum('selejt', 3, 7)] }] });
const old = C.bossAI;
C.bossAI = (S, e, h, dx, cx) => {
  if (!/^(m_teszta|m_orzo|m_sofor|m_pokol|b_uzem)$/.test(e.k)) return old(S, e, h, dx, cx); const a = S.arenas[S.ar], pi = e.pi; if (e.st === 'init' || e.hp === undefined) { S.gyv = 1; e.gr = 1; e.jm = 0; e.lang = 0; }
  if (e.k === 'm_sofor' && e.st === 'fake') { e.jm = 1; e.vx = 0; e.x = Math.min(a.x1 + 200, e.x); if (e.w8 > 0 && e.w8 < 100) e.fx = (e.fx || 0) + 4; if (e.w8 > 160) { e.fx = Math.max(0, (e.fx || 0) - 6); if (S.t % 20 === 0) ev(S, 'tolat', cx); } }
  const vf = e.st; old(S, e, h, dx, cx); if (e.dead) { S.gyv = 1; for (const o of S.ob) if (o.bs) o.dead = 1; if (e.k === 'b_uzem') { S.all = 1; } return; }
  if (e.k === 'm_teszta' && !/init|intro/.test(e.st)) { /* minden másodperccel nagyobb */ const g = e.gr = Math.min(2.3, (e.gr || 1) + (e.st === 'roar' ? 0 : .0007)), w = Math.round(60 * g), hh = Math.round(54 * g); if (w !== e.w) { e.x -= (w - e.w) / 2; e.y -= hh - e.h; e.w = w; e.h = hh; e.x = Math.max(a.x0, Math.min(a.x1 - e.w, e.x)); } }
  if (e.k === 'm_teszta' && vf === 'init') { e.w = 60; e.h = 54; }
  if (e.k === 'm_orzo') { const D0 = BO.m_orzo.ph[e.pi]; if (e.st === 'walk' && D0.kap && e.kp !== e.pi) { e.kp = e.pi; C.newTasks(S, e, 'kapcs', 3); e.reg = 1; ev(S, 'nagy', 'REGENERÁLÓDIK!'); } if (S.tasks.length && S.tasks.every(q => q.done)) { S.tasks.length = 0; if (e.reg) { e.reg = 0; e.st = 'shock'; e.w8 = 0; S.pr.length = 0; ev(S, 'open', cx, e.y); } } if (e.reg && e.hp < e.cap && !/roar|intro/.test(e.st)) { e.hp = Math.min(e.cap, e.hp + e.mh * .0011); if (S.t % 50 === 0) ev(S, 'reg', cx, e.y); } if (vf === 'init') { e.kp = -1; e.reg = 0; } }
  if (e.k === 'm_sofor' && vf === 'fake' && e.st !== 'fake') { e.jm = 0; e.fx = 0; let n = 0; for (let i = 0; i < 12; i++) ob(S, i % 3 ? 'rek' : 'rekt', a.x0 + 40 + (i % 6) * ((a.x1 - a.x0 - 80) / 6), a.fy - 120 - i * 14, { bs: 1 }); }
  if (e.k === 'b_uzem') { e.y0 = a.fy - e.h - 26; e.gyart = 1847 + Math.floor(S.t / 3) % 9000; if (pi !== e.pi && e.pi === 4) ev(S, 'uzem5'); }
};
C.kapuzar = kapu;
/* ================= A PÁLYA ================= */
if (C.Builder) {
  const uzem = () => {
    const b = C.Builder('gy1', true), OBL = [], GP = [], BE = [], SZ = [], HUT = []; b.h = 3; b.o = { ts: 'gy', dal: 'uzem', gy: 1, sz: SZ, hut: HUT, nomsg: 1 }; const IT = ['kifli', 'kenyer', 'pogacsa', 'csiga', 'bagett']; let ii = 0; const it = () => IT[ii++ % 5];
    const X = dx => (b.sx + dx) * T + 8, Y = up => (H - b.h - (up || 0)) * T, O = (k, dx, up, o) => { OBL.push(Object.assign({ k, x: X(dx), y: Y(up) }, o || {})); return K; }, g = (k, dx, up, o) => { GP.push(Object.assign({ k, x: X(dx), y: Y(up), ph: 0 }, o)); return K; };
    const K = {
      f(n, h) { b.g(n, h || b.h); return K; }, gap(n) { b.gap(n); return K; }, O, g, sz() { SZ.push(b.x * T); return K; }, cp(dx) { b.cp(dx); return K; },
      c(dx, up, n, k) { b.c(dx, up, n, k || it()); return K; }, e(k, dx, up, o) { b.e(k, dx, up, o); return K; }, p(dx, up, n) { b.p(dx, up, n); return K; },
      /* gyártószalag: felülről átugorható, sebessége és iránya van; sz: a rajta utazó tészta készültsége 0..5 */
      be(dx, up, n, v, sz) { for (let i = 0; i < n; i++) b.tiles.push([b.sx + dx + i, H - b.h - up, v > 0 ? 13 : 14]); BE.push({ x0: b.sx + dx, x1: b.sx + dx + n, y: H - b.h - up, v, sz: sz || 0 }); return K; },
      rag(dx, n) { for (let i = 0; i < n; i++) b.tiles.push([b.sx + dx + i, H - b.h, 15]); return K; },
      nov(dx, up, w, per, ph) { b.plats.push({ k: 'n', bx: (b.sx + dx) * T, by: (H - b.h - up) * T, w: 14, mw: w * T, per: per || 420, ph: ph || 0 }); return K; },
      mp(dx, up, w, ax, r, per, ph, sk) { b.mp(dx, up, w, ax, r, per, ph); if (sk) b.plats[b.plats.length - 1].us = sk; return K; },
      boss(k, n, w1, w2, o) { b.g(10, b.h).cp(4).heart(2, 1).wep(w1, 6).wep(w2, 7); b.g(n, b.h).boss(k, n); if (!(o && o.flat)) b.p(3, 3, 4).p(n - 7, 3, 4); return K; }
    };
    /* ---- 1. LISZTRAKTÁR ---- */
    K.sz(); K.f(22).c(8, 1, 4).O('zsak', 13).O('zsak', 15).O('zsak', 14, .9).e('zsakeger', 19); b.wep('ropi', 11);
    K.f(18).p(3, 3, 4).c(3, 4, 4).p(9, 6, 4).c(9, 7, 4, 'csiga').g('oml', 13, 0, { per: 260, fy: Y(0) }).e('mutkov', 15).e('lisztatka', 8, 9);
    K.gap(12).mp(-11, 0, 3, 'y', 5, 260, 0, 'zsakem').mp(-6, 1, 3, 'y', 5, 260, .5, 'zsakem').c(-10, 6, 3).c(-5, 6, 3); K.f(16).O('zsak', 4).O('zsak', 4, .9).O('zsak', 4, 1.8).O('zsak', 6).O('zsak', 6, .9).e('golem', 12).g('oml', 9, 0, { per: 300, ph: 120, fy: Y(0) });
    K.f(18); b.s(3, 3, 11, 3).fake(3, 2, 6, 2).gold(8, 1).c(4, 1, 3, 'bagett'); K.O('zsak', 1.6, 0).c(5, 4, 7).e('lisztatka', 9, 7).e('zsakeger', 15);
    K.f(20).p(3, 3, 3).p(8, 5, 3).p(13, 7, 3).c(13, 8, 3, 'csiga').c(8, 6, 3).g('oml', 6, 0, { per: 240, ph: 60, fy: Y(0) }).g('oml', 15, 0, { per: 240, ph: 180, fy: Y(0) }).e('mutkov', 11).e('zsakeger', 17).O('raklap', 18).O('zsak', 18, .55);
    K.gap(9).mp(-8, 0, 3, 'x', 4, 220, 0, 'zsakem').c(-7, 3, 6); K.f(12).e('golem', 8).c(3, 1, 4); K.boss('m_liszt', 24, 'zsemle', 'energia');
    /* ---- 2. DAGASZTÓÜZEM ---- */
    K.f(4).sz(); K.f(18).rag(6, 7).c(7, 2, 5).e('dough', 12).e('mutkov', 15); K.f(20).p(2, 3, 4).g('kar', 9, 4.4, { r: 42, per: 230 }).c(7, 1, 4).p(13, 3, 4).c(13, 4, 4).e('dough', 17).e('kovasz', 18);
    K.gap(16).mp(-15, 1, 3, 'x', 3, 240, 0, 'ust').mp(-9, 2, 3, 'x', 3, 240, .5, 'ust').mp(-4, 1, 2, 'y', 3, 200, 0, 'ust').c(-14, 4, 4).c(-8, 5, 4); K.f(22).rag(3, 6).g('kar', 6, 5.2, { r: 48, per: 260, d: -1 }).rag(13, 5).g('kar', 16, 5.2, { r: 48, per: 210 }).c(4, 1, 4).c(13, 1, 4).e('dough', 11).e('dough', 20);
    K.f(14).e('mutkov', 9).p(3, 3, 3).p(8, 6, 4).c(8, 7, 4, 'csiga'); b.gold(4, 9); K.p(3, 8, 3); K.gap(18).nov(-17, 0, 4, 420, 0).nov(-12, 1, 4, 420, 140).nov(-7, 0, 4, 420, 280).c(-15, 3, 10); K.f(16).cp(3).rag(7, 5).e('kovasz', 13).e('dough', 9).c(6, 2, 5);
    K.f(18).g('kar', 5, 5, { r: 44, per: 200 }).g('kar', 13, 5, { r: 44, per: 200, ph: 1.5, d: -1 }).c(2, 1, 12).e('mutkov', 16); K.boss('m_teszta', 28, 'kovasz', 'kave');
    /* ---- 3. A GYÁRTÓSOR ---- */
    K.f(4).sz(); K.f(20).be(4, 3, 9, 1, 0).c(5, 4, 7).be(12, 6, 7, -1, 0).c(12, 7, 6).e('targonca', 17); K.gap(26).be(-25, 1, 10, 1.1, 1).be(-13, 2, 11, -.8, 1).be(-22, 5, 14, 1.4, 1).c(-24, 2, 8).c(-20, 6, 10, 'csiga').g('prs', -19, 9, { w: 22, l: 92, per: 250 }).g('prs', -9, 9, { w: 22, l: 76, per: 250, ph: 120 }); K.f(9).cp(3).e('zsemle', 6);
    K.gap(30).be(-29, 1, 8, 1.2, 2).be(-19, 3, 9, 1.5, 2).be(-8, 1, 7, -1, 2).be(-24, 6, 8, -1.2, 2).c(-28, 2, 6).c(-18, 4, 7).c(-23, 7, 6, 'csiga').g('rob', -11, 11, { r: 110, per: 260 }); b.gold(-20, 9); K.f(10).e('nyomtato', 6).c(2, 1, 4);
    K.gap(8).mp(-7, 0, 3, 'y', 7, 300, 0, 'lift').c(-6, 8, 2); K.f(24, 7).be(2, 3, 9, -1.3, 3).be(13, 3, 9, 1.3, 3).c(3, 4, 7).c(13, 4, 7).g('prs', 11, 7, { w: 22, l: 100, per: 220 }).e('zsemle', 8).e('kavegep', 20); K.gap(24).be(-23, 0, 10, 1.6, 3).be(-11, 1, 10, -1.2, 3).be(-20, 4, 12, 1, 4).c(-22, 1, 9).c(-10, 2, 8).c(-18, 5, 9).g('rob', -12, 8, { r: 84, per: 230, ph: 60 });
    K.f(14, 5).cp(3).e('targonca', 9).c(5, 1, 5); K.f(22, 3).be(3, 3, 7, 1, 4).be(11, 5, 8, -1, 4).c(4, 4, 5).c(12, 6, 6).O('sutok', 7).O('arukocsi', 16).e('zsemle', 13).e('zsemle', 19); K.boss('m_sodro', 28, 'bagett', 'zsemle');
    /* ---- 4. KELESZTŐKAMRA ---- */
    K.f(4).sz(); K.f(18).e('gozlk', 10, 2).e('gozlk', 15, 3).c(5, 1, 6); b.jet(8, 200, 0); K.gap(20).nov(-19, 0, 4, 460, 0).nov(-14, 1, 4, 460, 115).nov(-9, 2, 4, 460, 230).nov(-4, 1, 3, 460, 345).c(-17, 4, 13); K.f(16).e('gozlk', 6, 2).e('mutkov', 11); b.jet(4, 180, 40).jet(13, 180, 130); K.p(5, 3, 4).c(5, 4, 4);
    K.f(20).O('sutok', 5).O('sutok', 7).O('sutok', 14).p(9, 4, 4).c(9, 5, 4, 'csiga').e('gozlk', 12, 2).e('gozlk', 17, 6); b.s(8, 8, 6, 2).gold(10, 10); b.p(5, 7, 2); K.gap(22).nov(-21, 1, 4, 400, 0).nov(-15, 3, 4, 400, 200).nov(-9, 2, 4, 400, 100).nov(-4, 0, 3, 400, 300).c(-20, 4, 16); K.f(16).cp(3).e('kovasz', 9).e('gozlk', 12, 4); b.jet(7, 160, 0).jet(11, 160, 80); K.boss('m_orzo', 28, 'kave', 'liszt');
    /* ---- 5. A KEMENCÉK POKLA ---- */
    const hut = (dx, n) => { HUT.push([X(dx) - 8, X(dx + n)]); b.deco.push({ k: 'venti', x: X(dx) - 8, y: Y(0), n }); return K; };
    K.f(4).sz(); K.f(20).c(5, 1, 6).e('suto', 14); b.jet(8, 170, 0).jet(17, 170, 90); hut(1, 4); K.f(20).g('lem', 4, 0, { w: 64, per: 230 }).g('lem', 11, 0, { w: 64, per: 230, ph: 115 }).c(4, 2, 4).c(11, 2, 4).g('hul', 1, 0, { w: 300, per: 110 }).e('suto', 17); K.f(16).g('kaj', 4, 8, { w: 26, l: 128, per: 240 }).g('kaj', 11, 8, { w: 26, l: 128, per: 240, ph: 120 }).c(2, 1, 12); hut(7, 3);
    K.gap(16).mp(-15, 0, 3, 'x', 3, 220, 0, 'lemez').mp(-9, 1, 3, 'x', 3, 220, .5, 'lemez').mp(-4, 0, 2, 'y', 3, 200, 0, 'lemez').c(-14, 3, 12); K.f(14).cp(3); hut(1, 5); K.e('suto', 11).p(6, 3, 4).c(6, 4, 4); b.jet(8, 150, 0);
    K.f(24).g('hul', 1, 0, { w: 360, per: 80 }).g('lem', 5, 0, { w: 80, per: 200 }).g('lem', 15, 0, { w: 80, per: 200, ph: 100 }).p(4, 4, 5).p(13, 5, 5).c(4, 5, 5).c(13, 6, 5, 'csiga').e('zsemle', 11).e('suto', 22); b.gold(15, 9); b.p(14, 8, 3); K.f(14).g('kaj', 6, 8, { w: 26, l: 128, per: 200 }).c(3, 1, 8); hut(9, 4); b.jet(3, 160, 40); K.boss('m_pokol', 30, 'liszt', 'kave');
    /* ---- 6. CSOMAGOLÓ ÉS EXPEDÍCIÓ ---- */
    K.f(4).sz(); K.f(20).be(3, 3, 9, 1, 5).c(4, 4, 7).O('raklap', 15).O('rekt', 15, .55).O('rekt', 15, 1.6).e('targonca', 18); b.pin(6, 1, 5, 170); K.f(20).O('roszl', 8).O('rek', 14).O('rek', 14, .95).O('rek', 16).e('targonca', 11).e('biztonsagi', 18).c(3, 1, 4); K.gap(18).be(-17, 1, 7, 1.3, 5).be(-9, 2, 8, -1, 5).c(-16, 2, 5).c(-8, 3, 6).g('prs', -10, 9, { w: 22, l: 80, per: 220 }); K.f(12).cp(3).O('arukocsi', 8).O('doboz', 8, 1.5);
    /* járatok */
    K.f(40); const jr = { x: X(3), y: Y(0), db: [{ v: 'GYŐR' }, { v: 'BUDAPEST' }, { v: 'SZOMBATHELY' }], ra: [{ v: 'SZOMBATHELY', x: X(12), y: Y(0) }, { v: 'GYŐR', x: X(21), y: Y(0) }, { v: 'BUDAPEST', x: X(30), y: Y(0) }] }; K.O('kapu', 37, 0, { jr: 1, y: 0, h: Y(0), ny: 0 }).e('targonca', 25).O('rek', 16.6).O('rek', 26);
    K.f(18).O('rhal', 8).e('biztonsagi', 15).c(11, 1, 4); K.boss('m_sofor', 32, 'zsemle', 'kovasz'); K.f(14).c(3, 1, 8, 'csiga'); b.heart(11, 1); b.g(12, 3).cp(4).wep('arany', 6).wep('bejgli', 8).heart(2, 1);
    /* ---- AZ ÜZEMVEZETŐ ---- */
    b.g(34, 3).boss('b_uzem', 34); K.be(4, 3, 9, 1, 5).be(21, 3, 9, -1, 5).be(12, 6, 10, .9, 3); K.f(30).c(3, 1, 8, 'csiga'); b.end(18);
    const d = b.build(); d.ob = OBL; d.gp = GP; d.be = BE; d.jr = jr; return d;
  };
  G.L7 = [{ n: 'A LIPÓTI ÜZEM', s: 'ITT KEZDŐDIK MINDEN PROBLÉMA', sub: 'A LISZTTŐL A TEHERAUTÓIG', boss: 'b_uzem', f: uzem }];
}
/* a pályaleírás tárgyai → élő tárgyak; hívja: Core.create */
C.uzInit = (S, def, opt) => {
  S.ob = []; S.gp = JSON.parse(JSON.stringify(def.gp || [])); S.be = def.be || []; S.jr = def.jr ? JSON.parse(JSON.stringify(def.jr)) : null; S.lf = []; S.hy = null; S.tr = null; S.gyv = 1; S.rag = 0; S.all = 0; S.lgs = { rek: 0, plusz: 0, teves: 0, ido: 0, hy: 0 }; S.log = opt.log ? 1 : 0;
  for (const o of def.ob || []) { const q = ob(S, o.k, o.x, o.y, o.h ? { h: o.h, y: 0 } : 0); q.g = 1; if (o.jr) q.jr = 1; }
  if (opt.log) C.szor(S);
};
})(typeof window !== 'undefined' ? window : globalThis);
