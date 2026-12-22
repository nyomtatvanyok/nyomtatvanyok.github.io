/* 8.0 – A BIRODALOM FELEMELKEDÉSE: hét új karakter képességei, a segédalakok (másolatok, munkabrigád, croissanthadsereg)
   és a LIPÓTI FEUDALIZMUS pálya játékszabályai. A rajz a birkep.js-ben, a szövegek a birszov.js-ben vannak. */
(function (G) {
'use strict';
const C = G.Core, { T, H, EN, BO, P, HPS, rnd, hit, tile, solid, moveX, moveY, groundY, hurt, spawn, shoot, phys, edge, dmg, doTask } = C, L = C.LEG, sg = Math.sign, ev = (S, ...a) => S.ev.push(a);
const near = (S, x, r) => Math.abs(x - S.h.x) < r, of = (S, A) => A[Math.floor(rnd(S) * A.length)], hp0 = e => HPS[e.k] || (EN[e.k] || {}).hp || 30;
const lov = (S, o) => S.bl.push(Object.assign({ i: 0, vx: 0, vy: 0, g: 0, s: 12, w: 12, h: 12, l: 80, d: 12, ht: [], mg: 1 }, o));
const cel = (S, x, r) => { let b = null, bd = r; for (const e of S.en) { if (e.dead || e.hid || e.tars > 0 || e.vevo > 0 || (e.ai !== undefined && e.ai !== S.ar)) continue; const d = Math.abs(e.x + e.w / 2 - x); if (d < bd) { bd = d; b = e; } } return b; };
/* ================= 12. LIPÓTI EXECUTIVE ================= */
C.CHR.exec = { hp: 170, v: 1.95, at: 1.2, df: .85 };
L.exec = {
  lo(S, b) { b.kv = 1; b.bu = 150; b.pud = 1; b.i = 5; b.mg = 1; b.s = b.w = b.h = 11; },
  spec(S) { S.spc = { l: 900, m: 900 }; S.alku = 900; S.kupon = 1; atall(S, 900); ev(S, 'ingyen'); },
  tick(S, h, l) { if (l % 30 === 0) atall(S, l); },
  allando(S) { if (S.alku > 0 && !S.spc) S.alku = 0; else if (S.alku > 0) S.alku--; },
  ved: S => S.alku > 0 && S.ar >= 0 && (BO[S.arenas[S.ar].k] || {}).mini ? .5 : 1,
  ol(S, e) { if (S.alku > 0) S.it.push({ k: 'gkifli', x: e.x + e.w / 2, y: Math.min(e.y + e.h - 9, H * T - 50) }); }
};
/* a közeli ellenfelek átállnak; a főellenség nem vesztegethető meg */
function atall(S, n) { for (const e of S.en) if (!e.dead && e.ai === undefined && !e.hid && near(S, e.x, 230)) { if (!(e.tars > 0)) ev(S, 'atall', e.x + e.w / 2, e.y); e.tars = n; e.frz = e.zav = 0; } }
function tars(S, e, h) {
  e.tars--; const c = cel(S, e.x + e.w / 2, 280), fly = (EN[e.k] || {}).fly || e.k === 'evil', cx = e.x + e.w / 2, tx = c ? c.x + c.w / 2 : h.x + 6 - h.d * 34, dx = tx - cx; e.d = sg(dx) || e.d;
  if (fly) { e.x += Math.max(-2, Math.min(2, dx * .05)); e.y += Math.max(-1.6, Math.min(1.6, ((c ? c.y + c.h / 2 : h.y - 14) - e.y - e.h / 2) * .05)); } else { e.vx = Math.abs(dx) > (c ? (c.w + e.w) / 2 - 2 : 14) ? e.d * 1.7 : 0; if (phys(S, e) && e.g) { e.vy = -4.6; e.g = 0; } if (e.g && edge(S, e, e.d)) { e.vy = -4.2; e.g = 0; } }
  if (c && S.t % 20 === e.id % 20 && Math.abs(dx) < (c.w + e.w) / 2 + 10 && Math.abs(c.y + c.h - e.y - e.h) < 60) { dmg(S, c, 15, c.x + c.w / 2, c.y, { nocrit: 1 }); }
}
/* ================= 13. SUN TZU ================= */
C.CHR.sun = { hp: 130, v: 2.05, at: 1.1, df: .95 };
L.sun = {
  /* három irány; az első találat után mindegyik irányt vált */
  lo(S, b) { b.su = S.st.shots % 3; b.vp = 2; b.d *= .55; const sp = Math.hypot(b.vx, b.vy) || 5, a = Math.atan2(b.vy, b.vx); for (const q of [-1, 1]) S.bl.push(Object.assign({}, b, { vx: Math.cos(a + q * .3) * sp, vy: Math.sin(a + q * .3) * sp, su: (b.su + q + 3) % 3, ht: [], mg: 1 })); },
  pat(S, b, e) { b.vp--; if (b.vp <= 0) { b.l = 0; ev(S, 'splat', 0, b.x + 6, b.y + 6); return; } const c = S.en.filter(q => q !== e && !q.dead && !q.hid && !(q.tars > 0) && (q.ai === undefined || q.ai === S.ar) && Math.hypot(q.x + q.w / 2 - b.x, q.y + q.h / 2 - b.y) < 170)[0], a = c ? Math.atan2(c.y + c.h / 2 - b.y, c.x + c.w / 2 - b.x) : -1.57 + (rnd(S) - .5) * 2.4; b.vx = Math.cos(a) * 5; b.vy = Math.sin(a) * 5; b.g = c ? 0 : .14; b.l = 50; b.ht = [e.id]; ev(S, 'patt', b.x + 6, b.y + 6); },
  spec(S, h) { S.spc = { l: 720, m: 720 }; S.lth = Math.max(S.lth, 720); S.god = Math.max(S.god, 720); S.sg = S.sg.filter(q => q.k !== 'sun'); for (let i = 0; i < 5; i++) { const x = h.x + 6 + (i - 2) * 46 + (i > 1 ? 10 : -10), y = groundY(S, x, Math.max(32, h.y - 40)) || h.y + 28; S.sg.push({ k: 'sun', n: i, x, y, x0: x, d: i & 1 ? -1 : 1, t: i * 9, l: 720 }); ev(S, 'poff', x, y - 20); } S.pr.length = 0; },
  tick() {}
};
/* az ellenfelek a legközelebbi másolatra figyelnek */
C.csal = (S, e, h) => { let b = null, bd = 1e9; for (const q of S.sg) if (q.k === 'sun') { const d = Math.abs(q.x - e.x - e.w / 2); if (d < bd) { bd = d; b = q; } } return b ? { x: b.x - 6, y: b.y - 28, w: 12, h: 28, vx: 0, vy: 0, d: b.d, g: 1, inv: 60, stun: 0, on: -1, csali: 1 } : h; };
const ELL = /^(ia|in|it|im|b_ia|b_nav|b_munka|b_tuz|b_la|b_proba|b_terulet|m_nagyt|m_ado)$/;
/* ================= 14. A LIPÓTI FÖLDESÚR ================= */
C.CHR.foldes = { hp: 190, v: 1.82, at: 1.2, df: .72 };
L.foldes = {
  lo(S, b) { b.rd = 1; b.vp = 1; b.s = b.w = b.h = 13; },
  pat(S, b, e) { b.l = 0; if (!e.dead) { if (e.ai === undefined) e.gyk = 85; else if (e.hp !== undefined && S.t > (e.gykc || 0) && !/^(init|intro|roar|fake)$/.test(e.st)) { e.gyk = 40; e.gykc = S.t + 260; } } ev(S, 'pecset', b.x + 6, b.y + 6); },
  spec(S, h) { S.spc = { l: 900, m: 900 }; S.sg = S.sg.filter(q => q.k !== 'jobb'); for (let i = 0; i < 6; i++) { const x = h.x + 6 + (i < 3 ? -1 : 1) * (26 + (i % 3) * 22), y = groundY(S, x, Math.max(32, h.y - 40)) || h.y + 28; S.sg.push({ k: 'jobb', o: (i - 2.5) * 32, n: i % 3, x, y, vy: 0, d: i < 3 ? 1 : -1, t: i * 7, l: 900 }); ev(S, 'poff', x, y - 14); } let n = 0; while (doTask(S) && n++ < 3); },
  tick(S, h, l) { if (l % 60 === 0) doTask(S); if (S.hy && l % 70 === 0) { const z = S.hy.pt.find(z => !z.got && !z.opt && z.tp !== 'le' && z.tp !== 'fo'); if (z) { z.got = 1; ev(S, 'qitem', z.k, z.x, z.y - 20, 0); } } },
  allando(S, h) { const n = Math.floor(S.items / 10); if (S.tiz === undefined || n < S.tiz) S.tiz = n; else if (n > S.tiz) { S.kf += n - S.tiz; S.tiz = n; S.score += 100; ev(S, 'tized', h.x + 6, h.y); } }
};
/* ================= 15. A LIPÓTI HAJDÚ ================= */
C.CHR.hajdu = { hp: 165, v: 2.2, at: 1.2, df: .95 };
L.hajdu = {
  /* karikás ostor: hosszú, több ellenfelet és tárgyat ér egyszerre, a falon nem megy át */
  sw(S, h, d) {
    const w = 124, B = { x: h.d > 0 ? h.x + 2 : h.x + 10 - w, y: h.y - 34, w, h: h.h + 40 }, y0 = h.y + 13; S.cd = Math.round(26 / (S.dup > 0 ? 3 : 1)); h.sh = 16; S.osl = 16; ev(S, 'ostor', h.x + 6, h.y + 12, h.d);
    const szabad = x => { for (let q = h.x + 6; h.d > 0 ? q < x : q > x; q += h.d * 8) { const v = tile(S, Math.floor(q / T), Math.floor(y0 / T)); if (solid(v) || v === 7 && !S.kil) return 0; } return 1; };
    let n = 0; for (const e of S.en) { if (e.dead || e.hid > 1 || e.tars > 0 || (e.ai !== undefined && e.ai !== S.ar) || !hit(B, e) || !szabad(h.d > 0 ? Math.max(h.x + 6, e.x) : Math.min(h.x + 6, e.x + e.w))) continue; n++; const veg = Math.abs(e.x + e.w / 2 - h.x - 6) > 70; dmg(S, e, d * (veg ? 2.2 : 1.7), e.x + e.w / 2, e.y + 4, { krit: veg && rnd(S) < .25 }); if (!e.dead && e.ai === undefined) moveX(S, e, h.d * 9); }
    let m = 0; for (const o of S.ob) if (!o.dead && hit(B, o) && szabad(h.d > 0 ? Math.max(h.x + 6, o.x) : Math.min(h.x + 6, o.x + o.w)) && m++ < 5) C.obDmg(S, o, d * 1.8);
    for (const p of S.pr) if (!p.gh && hit(B, { x: p.x, y: p.y, w: p.s, h: p.s })) { p.l = 0; ev(S, 'puff', p.x + p.s / 2, p.y + p.s / 2, p.k); }
    for (const g of S.gu) if (hit(B, g)) g.hp -= 30; if (n) ev(S, 'csatt', h.x + 6 + h.d * 110, h.y + 6);
  },
  seb: S => S.lov > 0 ? 2.25 : 1, ved: S => S.lov > 0 ? .4 : 1,
  spec(S) { S.spc = { l: 900, m: 900 }; S.lov = 900; S.agk = 44; ispan(S, 1); },
  tick(S, h, l) { if (l % 24 === 0) ispan(S, 0); if (l === 30) S.agk = 30; },
  allando(S, h) {
    if (S.osl > 0) S.osl--; if (S.agk > 0) S.agk--;
    const q = Math.floor(h.x / 160); if (S.kmo === undefined) S.kmo = S.kmk = q; else if (q > S.kmo) { S.score += 25 * (q - S.kmo); S.kmo = q; if (q - S.kmk >= 6) { S.kmk = q; S.score += 150; ev(S, 'menet', h.x + 6, h.y); } }
    if (!(S.lov > 0)) return; S.lov--; if (!S.spc) S.lov = 0; if (S.ev.some(e => e[0] === 'jump')) h.vy = -6.5; if (S.inFake) return;
    const B = { x: h.d > 0 ? h.x : h.x - 30, y: h.y - 12, w: 42, h: 40 }; let n = 0, o; while (n++ < 5 && (o = S.ob.find(z => !z.dead && z.k !== 'ajto' && hit(B, z) && z.hp < 1e8))) { C.obDmg(S, o, 2000); if (!o.dead) break; }
    if (Math.abs(h.vx) > 1.2) for (const e of S.en) if (!e.dead && !e.hid && (e.ai === undefined || e.ai === S.ar) && hit(B, e) && S.t > (e.pat || 0)) { e.pat = S.t + 26; dmg(S, e, e.ai === undefined ? 60 : 34, e.x + e.w / 2, e.y, { nocrit: 1 }); ev(S, 'pata', e.x + e.w / 2, e.y + e.h); }
    if (h.g && Math.abs(h.vx) > 1.2 && S.t % 9 === 0) ev(S, 'pata0', h.x + 6, h.y + 28);
  }
};
/* „Jön a területis!”: a kicsik szétszaladnak, a többiek takarítani kezdenek */
function ispan(S, be) { for (const e of S.en) { if (e.dead) continue; if (e.ai !== undefined) { if (be && e.ai === S.ar) { e.zav = 200; e.tak = 1; } continue; } if (!near(S, e.x, 300)) continue; if (hp0(e) <= 45 || (e.hh !== undefined && e.hh < 40)) { if (!(e.fut > 0) && be) ev(S, 'atvalt2', e.x + e.w / 2, e.y); e.fut = 60; } else { e.zav = 60; e.tak = 1; } } }
function futas(S, e, h) { e.fut--; e.d = sg(e.x + e.w / 2 - h.x - 6) || 1; const fly = (EN[e.k] || {}).fly || e.k === 'evil'; if (fly) { moveX(S, e, e.d * 2.4); e.y -= .4; } else { e.vx = e.d * 2.5; if (e.g && edge(S, e, e.d)) { e.vy = -4; e.g = 0; } if (phys(S, e) && e.g) e.vy = -4.4; } }
/* ================= 16. CROASS GENERÁLIS ================= */
C.CHR.croass = { hp: 180, v: 1.82, at: 1.2, df: .72 };
L.croass = {
  cd: .82, lo(S, b) { b.vj = 1; b.vx *= 1.45; b.vy *= 1.45; b.d *= .86; b.vp = 1; b.l = 50; b.s = b.w = 13; b.h = 9; },
  pat(S, b, e) { b.l = 0; ev(S, 'vaj', b.x + 6, b.y + 4); C.vajt(S, b.x + 6, b.y); if (!e.dead && e.ai === undefined) e.csu = 70; },
  spec(S, h) { S.spc = { l: 840, m: 840 }; S.crd = h.d; hadsor(S, h); }, tick(S, h, l) { if (l === 600 || l === 360 || l === 150) { S.crd = h.d; hadsor(S, h); } },
  nyel(S) { S.ret = (S.ret || 0) + 1; if (S.ret % 5) return 0; ev(S, 'reteg', S.h.x + 6, S.h.y); return 1; }
};
C.vajt = (S, x, y) => { const g = groundY(S, x, Math.max(32, y - 8)); if (!g || Math.abs(g - y) > 90) return; S.vt.push({ x: x - 22, y: g, w: 44, l: 320 }); if (S.vt.length > 14) S.vt.shift(); };
/* három sorban menetelnek, a hős mögül indulnak */
function hadsor(S, h) { const d = S.crd; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = h.x + 6 - d * (24 + c * 24 + r * 8), y = groundY(S, x, Math.max(32, h.y - 40)) || h.y + 28; S.sg.push({ k: 'cr', r, x, y, y0: y, d, t: c * 7 + r * 5, l: 330 }); } ev(S, 'indulo', h.x + 6, h.y); }
function robban(S, q) { q.l = 0; ev(S, 'morzsaf', q.x, q.y - 14); for (const e of S.en) if (!e.dead && !e.hid && (e.ai === undefined || e.ai === S.ar) && Math.hypot(Math.max(e.x - q.x, 0, q.x - e.x - e.w), Math.max(e.y - q.y + 14, 0, q.y - 14 - e.y - e.h)) < 40) dmg(S, e, 34, e.x + e.w / 2, e.y, { nocrit: 1 }); C.obBoom(S, q.x, q.y - 14, 36, 60); }
/* ================= 17. A FÜLÖP-SZIGETEKI AKCIÓFIGURA ================= */
C.CHR.akcio = { hp: 145, v: 2.2, at: 1.1, df: .95 };
const TERM = new Set('terminal gep kassza kartya halo'.split(' '));
L.akcio = {
  lo(S, b) { b.gyu = 1; b.vp = 3; b.s = b.w = b.h = 14; b.l = 56; b.gh = 0; }, pat(S, b, e) { b.vp--; if (b.vp <= 0) b.l = 0; ev(S, 'fizet', e.x + e.w / 2, e.y); },
  spec(S, h) { S.spc = { l: 900, m: 900 }; S.dp = 900; S.dps = S.score; let n = 0; while (doTask(S, TERM) && n++ < 9); if (S.hy && /^(terminal|otp|nemjott|kavetej|blokk|zacsko)$/.test(S.hy.k)) C.hyVege(S, 1); for (const e of S.en) if (e.ai === undefined && C.TECH.has(e.k) && near(S, e.x, 400)) e.gyk = 900; },
  tick(S, h, l) {
    if (l % 14 === 0) { const q = S.en.find(e => !e.dead && e.ai === undefined && SOR.has(e.k) && near(S, e.x, 260)); if (q) { q.dead = 1; S.score += 250; S.kf += 2; S.st.kills++; ev(S, 'kiszolg', q.x + q.w / 2, q.y); } }
    if (l % 16 === 0) { const o = l % 32 ? 1 : -1, c = cel(S, h.x + 6, 250), x = h.x + 6 + o * 14, y = h.y + 10, a = c && l % 48 ? Math.atan2(c.y + c.h / 2 - y, c.x + c.w / 2 - x) : o > 0 ? 0 : 3.14; if (o > 0) lov(S, { x: x - 7, y: y - 7, vx: Math.cos(a) * 4.8, vy: Math.sin(a) * 4.8, s: 14, w: 14, h: 14, d: 15, gyu: 1, vp: 2 }); else lov(S, { x: x - 6, y: y - 6, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5, d: 14 }); }
    if (l % 80 === 0) doTask(S, TERM);
    for (const i of S.it) if (!i.got && i.k !== 'arany' && Math.hypot(i.x - h.x, i.y - h.y) < 230) { i.x += (h.x + 6 - i.x) * .13; i.y += (h.y + 12 - i.y) * .13; }
  },
  allando(S, h) { if (S.dp > 0) { S.dp--; if (!S.spc) S.dp = 0; const d = S.score - S.dps; if (d > 0) S.score += d; S.dps = S.score; } kesz(S, h); }
};
const SOR = new Set('vasarlo akcios csomagos strando kofa turista jobbagy'.split(' '));
/* Already done: minden újonnan érkező feladatnál 25% az esély, hogy már kész */
function kesz(S, h) {
  let n = 0; if (S.ndb === undefined) { S.ndb = 1; for (const q of S.needs) if (!q.got && rnd(S) < .25) { q.got = 1; n++; } }
  if (S.q && S.q !== S.qv) { S.qv = S.q; if (rnd(S) < .25) { const i = S.q.it.find(z => !z.got); for (const z of S.q.it) if (z !== i) z.got = 1; if (i) { i.x = h.x + 6; i.y = h.y + 14; i.mv = 1; } n++; } }
  if (S.tasks.length && S.tasks[0] !== S.tv) { S.tv = S.tasks[0]; if (rnd(S) < .25) { while (doTask(S)) if (n++ > 9) break; } }
  if (S.hy && S.hy !== S.hv) { S.hv = S.hy; if (!S.hy.var && rnd(S) < .25) { C.hyVege(S, 1); n++; } } if (n) ev(S, 'mar', h.x + 6, h.y);
}
/* ================= 18. KIM JONG ROLL ================= */
C.CHR.kim = { hp: 210, v: 1.82, at: 1.25, df: .7 };
L.kim = {
  cd: 1.35, lo(S, b) { b.ny = 1; b.vp = 1; b.d *= 1.55; b.s = b.w = b.h = 15; },
  /* becsapódáskor a töltelék szétfröccsen, és ráragad a közelben állókra */
  pat(S, b, e) { b.l = 0; C.toltelek(S, b, e); },
  spec(S, h) { S.spc = { l: 720, m: 720 }; S.va = 720; S.pr.length = 0; let n = 0; for (const i of S.it) if (!i.got && i.k === 'nyr') { i.got = 1; n++; } if (n) { S.score += n * C.PTS.nyr * 5; S.kf += n; S.items += n; } S.nye = n; ev(S, 'nyrel', h.x + 6, h.y, n); vevok(S, 720); },
  tick(S, h, l) { if (l % 30 === 0) vevok(S, l); if (l % 7 === 0) { const q = S.en.find(e => !e.dead && e.vevo > 0 && near(S, e.x, 330)); if (q) { q.dead = 1; S.score += 300; S.kf += 2; S.st.kills++; ev(S, 'vett', q.x + q.w / 2, q.y); } } if (l === 1) for (const e of S.en) e.vevo = 0; },
  allando(S) { if (S.va > 0) S.va--; }
};
function vevok(S, n) { for (const e of S.en) { if (e.dead) continue; if (e.ai !== undefined) { if (e.ai === S.ar && n > 300) { e.zav = Math.min(n - 300, 420); e.tak = 0; } } else e.vevo = n; } }
C.toltelek = (S, b, e) => { ev(S, 'toltelek', b.x + 7, b.y + 7); for (let i = 0; i < 6; i++) { const a = -Math.PI * (i + .5) / 6; lov(S, { x: b.x + 4, y: b.y + 2, vx: Math.cos(a) * 2.8, vy: Math.sin(a) * 3.2, g: .16, s: 7, w: 7, h: 7, l: 46, d: 5, tl: 1, bl: 70, ht: e ? [e.id] : [] }); } };
/* ================= AZ ELLENFELEK KÜLÖNLEGES ÁLLAPOTAI (a core.js hívja) ================= */
C.birE = (S, e, h, t) => {
  if (e.tars > 0) { tars(S, e, h); return 1; } if (e.vevo > 0) { e.vevo--; e.d = sg(h.x + 6 - e.x - e.w / 2) || 1; if (!(EN[e.k] || {}).fly && e.k !== 'evil') { e.vx = near(S, e.x, 60) || !near(S, e.x, 400) ? 0 : e.d * .7; if (e.g && edge(S, e, e.d)) e.vx = 0; phys(S, e); } return 1; }
  if (e.fut > 0) { futas(S, e, h); return 1; }
  if (e.gyk > 0) { e.gyk--; if (e.ai === undefined ? !(EN[e.k] || {}).fly && e.k !== 'evil' : !(BO[e.k] || {}).orias && (BO[e.k] || {}).mv !== 'hover') { e.vx = 0; phys(S, e); } return 1; }
  if (e.csu > 0 && e.ai === undefined) { e.csu--; if (!(EN[e.k] || {}).fly && e.k !== 'evil') { if (e.csu === 69) { e.vx = sg(e.x + e.w / 2 - h.x) * 3; e.vy = -1.6; e.g = 0; } e.vx *= .985; phys(S, e); return 1; } }
  if (S.ch === 'sun' && t & 1 && e.ai !== undefined && ELL.test(e.k) && e.st === 'walk') { if (!(BO[e.k] || {}).orias && (BO[e.k] || {}).mv !== 'hover') { e.vx = 0; phys(S, e); } return 1; }
  return 0;
};
/* ================= KÖZÖS LÉPÉS ================= */
function seged(S, h) {
  for (const q of S.sg) {
    q.t++; q.l--;
    if (q.k === 'sun') { if (q.n === 4) { q.x += q.d * .9; if (Math.abs(q.x - q.x0) > 46 || !groundY(S, q.x + q.d * 12, q.y - 40)) { q.x -= q.d * .9; q.d = -q.d; } const g = groundY(S, q.x, q.y - 34); if (g) q.y = g; } }
    else if (q.k === 'jobb') {
      if (S.inFake) continue; const c = cel(S, q.x, 230), o = !c && S.ob.find(z => !z.dead && z.hp < 1e8 && Math.abs(z.x + z.w / 2 - q.x) < 150), i = !c && !o && S.it.find(z => !z.got && z.k !== 'arany' && Math.abs(z.x - q.x) < 170 && Math.abs(z.x - h.x) < 260), tx = c ? c.x + c.w / 2 : o ? o.x + o.w / 2 : i ? i.x : h.x + 6 + q.o, dx = tx - q.x, kz = c ? c.w / 2 + 12 + Math.abs(q.o) * .4 : o ? o.w / 2 + 12 : 8;
      if (Math.abs(dx) > kz) { q.d = sg(dx); const nx = q.x + q.d * Math.min(2.4, Math.abs(dx) * .1 + 1); if (!solid(tile(S, Math.floor(nx / T), Math.floor((q.y - 30) / T)))) q.x = nx; q.fut = 1; } else { q.fut = 0; if (q.t % 22 === 0) { if (c) { dmg(S, c, c.ai === undefined ? 17 : 9, c.x + c.w / 2, c.y, { nocrit: 1 }); ev(S, 'kasza', q.x, q.y - 16); } else if (o) { C.obDmg(S, o, 40); } } }
      const g = groundY(S, q.x, Math.max(32, q.y - 60)); if (g) { if (g < q.y - 2) q.y = Math.max(g, q.y - 5); else if (g > q.y) { q.vy = Math.min(5, (q.vy || 0) + .3); q.y = Math.min(g, q.y + q.vy); } else q.vy = 0; } if (Math.abs(q.x - h.x) > 330) { q.x = h.x + 6; q.y = h.y + 28; ev(S, 'poff', q.x, q.y - 14); }
      for (const z of S.it) if (!z.got && z.k !== 'arany' && Math.hypot(z.x - q.x, z.y - q.y + 12) < 80) { z.x += (h.x + 6 - z.x) * .16; z.y += (h.y + 12 - z.y) * .16; }
    } else if (q.k === 'cr') {
      if (S.inFake) { q.l++; continue; } q.x += q.d * 1.9; const g = groundY(S, q.x, Math.max(32, q.y - 70)); if (g) q.y += Math.max(-6, Math.min(5, g - q.y)); if (solid(tile(S, Math.floor((q.x + q.d * 8) / T), Math.floor((q.y - 60) / T)))) { robban(S, q); continue; }
      const B = { x: q.x - 9, y: q.y - 28, w: 18, h: 28 }; if (S.en.some(e => !e.dead && !e.hid && (e.ai === undefined || e.ai === S.ar) && hit(B, e)) || S.ob.some(o => !o.dead && o.hp < 1e8 && hit(B, o))) robban(S, q); else if (q.l <= 1) robban(S, q);
    }
  }
  if (S.sg.length) S.sg = S.sg.filter(q => q.l > 0 && (q.k === 'cr' || S.spc)); S.csali = S.sg.some(q => q.k === 'sun') ? 1 : 0;
  for (const v of S.vt) { v.l--; for (const e of S.en) if (!e.dead && e.ai === undefined && !(e.csu > 0) && e.x + e.w > v.x && e.x < v.x + v.w && Math.abs(e.y + e.h - v.y) < 5) { e.csu = 70; ev(S, 'csuszik', e.x + e.w / 2, e.y); } } if (S.vt.length) S.vt = S.vt.filter(v => v.l > 0);
}
const uz0 = C.uz, re0 = C.uzRe, in0 = C.uzInit;
C.uz = (S, h, I) => { uz0(S, h, I); if (S.sg.length || S.vt.length) seged(S, h); if (S.o.feud) tort(S, h); };
C.uzRe = S => { re0(S); S.sg.length = S.vt.length = S.gu.length = 0; S.csali = S.lov = S.alku = S.dp = S.va = S.agk = S.osl = 0; for (const e of S.en) e.tars = e.vevo = e.fut = e.gyk = e.csu = 0; };
C.uzInit = (S, def, opt) => {
  S.sg = []; S.vt = []; S.gu = []; S.csali = 0; S.lov = S.alku = S.dp = S.va = S.agk = S.osl = 0; in0(S, def, opt);
  /* New York Rollok a pályákon: minden kilencedik pékáru az */
  let n = 0; for (const i of S.it) if (/^(kifli|pogacsa|csiga|kenyer)$/.test(i.k) && ++n % 9 === 5) i.k = 'nyr';
  S.tj = JSON.parse(JSON.stringify(def.tj || [])); S.tet = 780; if (S.o.feud) { let m = 0; for (const p of S.plats) if (p.k === 'v') { const q = p.ph0; p.x = p.cx + Math.cos(q) * p.r - p.w / 2; p.y = p.cy + Math.sin(q) * p.r; m++; } }
};
{ const k0 = C.kamera; C.kamera = (S, h) => { if (S.ch === 'sun' && S.t & 1) return; k0(S, h); }; }
/* ================= LIPÓT, 1792: ELLENFELEK ================= */
const D = (k, w, h, hp, dm, f, o) => { EN[k] = Object.assign({ w, h, hp, dm, f }, o || {}); }, turn = (e, dx) => { if (Math.abs(dx) > 6) e.d = sg(dx); }, walk = (S, e, v) => { e.vx = e.d * v; if (e.g && edge(S, e, e.d)) { e.d = -e.d; e.vx = 0; } if (phys(S, e)) e.d = -e.d; }, still = (S, e) => { e.vx = 0; phys(S, e); }, lob = (dx, t) => Math.max(-3, Math.min(3, dx / (t || 55)));
D('jobbagy', 16, 32, 40, 16, (S, e, h, dx, cx) => { const q = e.t % 150; e.a = 0; if (q > 110 && Math.abs(dx) < 190) { if (q === 111) turn(e, dx); e.a = 1; still(S, e); if (q === 132) { shoot(S, 'vekn', cx, e.y + 6, lob(dx, 48), -3.3, .12, 14, 14); } } else walk(S, e, .6); }, { sc: 250 });
D('liba', 20, 20, 24, 14, (S, e, h, dx, cx) => { const c = Math.abs(dx) < 120 && Math.abs(h.y + 28 - e.y - e.h) < 40; if (c && e.t % 40 === 0) { turn(e, dx); ev(S, 'gagog', cx, e.y); } e.a = c ? 1 : 0; walk(S, e, c ? 1.8 : .5); }, { sc: 200 });
D('varju', 24, 16, 20, 14, (S, e, h, dx, cx) => { if (e.zu) { e.x += e.vx; e.y += e.vy; e.vy -= .05; if (e.vy < -2.2) { e.zu = 0; e.by = Math.max(40, e.y); e.w8 = 0; } } else { e.x += e.d * .9; e.y = e.by + Math.sin(e.t / 20) * 8; if (Math.abs(e.x - e.bx) > 90) e.d = e.x > e.bx ? -1 : 1; if (++e.w8 > 100 && Math.abs(dx) < 110 && h.y > e.y) { e.zu = 1; e.vx = sg(dx) * 1.7; e.d = sg(dx) || 1; e.vy = 2.3; ev(S, 'karog', cx, e.y); } } }, { fly: 1, sc: 250 });
/* a búzából kinövő vekni: a közelében kiugrik */
D('vekninov', 22, 30, 34, 18, (S, e, h, dx, cx) => { if (e.nott === undefined) { e.nott = 0; e.hid = 0; } if (!e.nott) { e.vx = 0; phys(S, e); if (Math.abs(dx) < 62) { e.nott = 1; e.vy = -5; e.g = 0; ev(S, 'kinott', cx, e.y + e.h); } e.a = 0; return; } e.a = 1; if (e.g) { e.w8 = (e.w8 || 0) + 1; e.vx = 0; if (e.w8 > 34) { e.w8 = 0; turn(e, dx); e.vy = -3.8; e.vx = e.d * 1.3; e.g = 0; } } phys(S, e); }, { sc: 300 });
D('vadlo', 46, 42, 110, 24, (S, e, h, dx, cx) => { const c = Math.abs(dx) < 230; if (!e.rf && c && e.t % 70 === 0) { turn(e, dx); e.rf = 40; ev(S, 'nyerit', cx, e.y); } if (e.rf > 1) { e.rf--; e.a = 2; still(S, e); if (e.rf === 1) e.ro = 110; } else if (e.ro > 0) { e.ro--; e.a = 1; if (e.ro === 0) e.rf = 0; if (e.g && edge(S, e, e.d)) { e.d = -e.d; } walk(S, e, 3.1); } else { e.rf = 0; e.a = 0; walk(S, e, .5); } }, { sc: 600 });
D('ispan', 44, 60, 900, 24, (S, e, h, dx, cx) => { const q = e.t % 300; if (q === 10) turn(e, dx); if (q < 150) { e.a = 1; walk(S, e, 2.4); if (q === 80 && e.g) { e.vy = -5; e.g = 0; } } else if (q < 190) { e.a = 2; still(S, e); if (q === 152) { turn(e, dx); ev(S, 'nyerit', cx, e.y); } } else { e.a = 0; still(S, e); if (q === 200 || q === 236) { turn(e, dx); shoot(S, 'rendel', cx + e.d * 20, e.y + 14, e.d * 2.2, 0, 0, 14, 16); shoot(S, 'rendel', cx + e.d * 20, e.y + 14, lob(dx, 50), -3, .11, 14, 16); } } }, { sc: 3000, nostomp: 0, die: (S, e) => { S.kf += 20; for (let i = 0; i < 5; i++) S.it.push({ k: 'gkifli', x: e.x + i * 10, y: e.y + e.h - 14 }); ev(S, 'hyok', 'ISPÁNI ELLENŐRZÉS', 'ispan'); } });
/* rombolható kenyérkupac és hordó */
Object.assign(C.OB, { khal: { w: 64, h: 84, hp: 380, tol: 0, t: 'mo', n: 'ÓRIÁSI KENYÉRKUPAC', kh: 9 }, khalk: { w: 46, h: 40, hp: 150, tol: 0, t: 'mo', kh: 4 }, hordo: { w: 24, h: 26, hp: 60, tol: 1.3, gur: .985, t: 'fa' }, kerites: { w: 10, h: 40, hp: 70, tol: 0, t: 'fa' } });
/* ================= MINIBOSS: A KIRÁLYI ADÓSZEDŐ ================= */
const put = (S, o) => Object.assign(S.pr[S.pr.length - 1], o), tk = (k, n, l) => ({ k, n, l });
const ado = n => (S, e, h, dx, cx, a, t) => { if (t === 1) ev(S, 'nagy', '-' + n + ' KIFLI ADÓ!'); if (t === 40) { const m = Math.min(S.kf, n); S.kf -= m; for (let i = 0; i < 7; i++) { shoot(S, 'erme', h.x + 6, h.y, (i - 3) * .7, -3 - (i % 3), .14, 11, 0); put(S, { gh: 1, l: 40, dm: 1 }); } S.hp = Math.max(1, S.hp - 6); ev(S, 'say', cx, e.y, 'A KINCSTÁR KÖSZÖNI!'); } return t > 70; };
BO.m_ado = { w: 28, h: 54, hp: 6000, n: 'A KIRÁLYI ADÓSZEDŐ', sub: 'A NAV-ELLENŐR TÖRTÉNELMI ELŐDJE', mini: 1, mul: 5, spd: .8, wait: 54, song: 'inspector', snd: 'boss_in', ph: [
  { at: 1, say: 'A KIRÁLY NEVÉBEN KÉREM A TEGNAPI BEFIZETÉSI BIZONYLATOT!', pat: [P.line('rendel', 3, 2.1, 14, 14), P.arc('erme', 5, 11, 9), P.dash(2.3)] },
  { at: .66, say: 'EZ NEM NYUGTA. EZ EGY DARAB PERGAMEN.', task: tk('irat', 3, 'GYŰJTSD ÖSSZE A PERGAMENEKET'), pat: [ado(20), P.fan('erme', 10, 2.3, 11, 9), P.home('rendel', 3, 13, 14)] },
  { at: .33, say: 'ADÓT AZ ADÓRA! ÉS ARRA IS!', pat: [P.rain('erme', 12, 11, 9), ado(30), P.dash(3), P.wall('rendel'), P.fan('rendel', 8, 2.3, 13, 14)] }] };
/* ================= FŐELLENSÉG: A NAGY LIPÓTI BÁRÓ (a kastélya erkélyéről irányít) ================= */
const kenyad = n => (S, e, h, dx, cx, a, t) => { if (t % 8 === 1 && t < 8 * n) S.hz.push({ k: 'eso', p: 'vekn', s: 16, d2: 14, x: t % 24 === 1 ? h.x - 4 : a.x0 + 8 + rnd(S) * (a.x1 - a.x0 - 30), y: a.fy, w: 18, h: 3, l: 42 }); return t > 8 * n + 44; };
const balak = n => (S, e, h, dx, cx, a, t) => { if (t % 46 === 1 && t < 46 * n) S.gu.push({ k: 'bala', x: e.x - 20, y: a.fy - 34, w: 32, h: 32, vx: -2.3 - (t / 46 | 0) * .25, vy: -1, a: 0, hp: 40, l: 300 }); return t > 46 * n + 20; };
const lovas = n => (S, e, h, dx, cx, a, t) => { if (t === 1) ev(S, 'nyerit', cx, e.y); if (t % 60 === 20 && t < 60 * n) S.gu.push({ k: 'lo', x: t % 120 === 20 ? a.x0 - 40 : a.x1 - 10, y: a.fy - 40, w: 44, h: 38, vx: t % 120 === 20 ? 3.2 : -3.2, vy: 0, a: 0, hp: 90, l: 260 }); return t > 60 * n + 30; };
const rend = n => (S, e, h, dx, cx, a, t) => { if (t % 18 === 1 && t < 18 * n) { const y = e.y + 30, q = Math.hypot(h.x + 6 - cx, h.y + 14 - y) || 1, z = ((t / 18 | 0) % 3 - 1) * .16, an = Math.atan2(h.y + 14 - y, h.x + 6 - cx) + z; shoot(S, 'rendel', cx - 20, y, Math.cos(an) * 2.3, Math.sin(an) * 2.3, 0, 13, 14); put(S, { gh: 1, l: 190 }); } return t > 18 * n + 24; };
BO.b_baro = { w: 96, h: 128, hp: 15000, n: 'A NAGY LIPÓTI BÁRÓ', sub: 'AZ ELSŐ HÁLÓZATI IGAZGATÓ', fo: 1, orias: 1, spd: 0, wait: 52, mul: 6, song: 'b_baro', scene: 'baro', ph: [
  { at: 1, say: 'KÖTELEZŐ ROBOT! MINDENKINEK! MA IS!', pat: [P.sum('jobbagy', 2, 4), rend(5), kenyad(12)] },
  { at: .8, say: 'MEGEMELEM A KENYÉRBESZOLGÁLTATÁST!', task: tk('irat', 3, 'ÍRD ALÁ A BESZOLGÁLTATÁST'), pat: [kenyad(20), P.fan('vekn', 9, 2.3, 14, 13), balak(3)] },
  { at: .6, say: 'CSÖKKENTETT LÉTSZÁM! TE MARADTÁL.', pat: [lovas(2), rend(8), P.sum('ispan', 1, 1), balak(3)] },
  { at: .4, say: 'MEGDUPLÁZOM A TERMELÉSI TERVET!', task: tk('beszam', 3, 'TELJESÍTSD A DUPLA TERVET'), pat: [kenyad(26), P.sum('jobbagy', 3, 6), P.fan('rendel', 11, 2.5, 13, 14), balak(4)] },
  { at: .2, say: 'JÖVŐ HÉTEN ÚJ VÁRMEGYÉT NYITUNK!', rush: 1, pat: [kenyad(24), lovas(3), rend(10), balak(4), P.sum('varju', 3, 5), P.fan('vekn', 12, 2.6, 14, 13)] }] };
{ const old = C.bossAI; C.bossAI = (S, e, h, dx, cx) => { if (e.k !== 'b_baro') return old(S, e, h, dx, cx); const a = S.arenas[S.ar], p0 = e.pi; if (S.bvt > 0 && S.bvt < 330 && p0 === 4) e.hp = Math.max(e.hp, 80); old(S, e, h, dx, cx); if (e.dead) return; e.x = a.x1 - e.w - 104; e.y = a.fy - e.h; e.vx = e.vy = 0; e.d = -1; if (e.pi === 4 && p0 !== 4) S.bvt = 1; if (S.bvt > 0 && ++S.bvt < 420) { if (S.bvt === 170) ev(S, 'say', h.x + 6, h.y - 20, 'ÉS HONNAN LESZ EMBER?'); if (S.bvt === 300) ev(S, 'bsay', e.k, 'AZT MAJD HELYBEN MEGOLDJÁTOK.'); if (S.bvt < 330) e.hp = Math.max(e.hp, 80); /* a záró szóváltás mindig elhangzik */ } }; }
/* ================= TÖRTÉNELMI ESEMÉNYEK: [név, hatás, függvény] ================= */
C.TE = [
  ['FÖLDESÚRI TIZED', 0, S => { const n = Math.ceil(S.kf * .1); S.kf -= n; return '-' + n + ' KIFLI (10%)'; }],
  ['KÖTELEZŐ ROBOT', 0, S => { if (S.q) return 0; C.quest(S, 'KÖTELEZŐ ROBOT', ['sarlo', 'kosar'], 2400); return 1; }],
  ['CÉGES LÓ MEGHIBÁSODÁSA', 0, S => { S.slow = Math.max(S.slow, 480); return 'LASSABB MOZGÁS'; }],
  ['ROSSZ TERMÉS', 0, S => { let n = 0; for (const i of S.it) if (!i.got && /^(kifli|kenyer|pogacsa|csiga|bagett|nyr)$/.test(i.k) && i.x > S.h.x + 60 && i.x < S.h.x + 1400 && n++ % 3 === 0) i.got = 1; return 'KEVESEBB PÉKÁRU'; }],
  ['JOBBÁGY NEM JELENT MEG', 0, S => { if (S.q) return 0; C.quest(S, 'DUPLA FELADAT', ['sarlo', 'kosar', 'buza', 'zsakb'], 3300); return 1; }],
  ['NEM ÉRKEZETT MEG A SZEKÉR', 0, S => { S.szek = 600; return 'KÉSŐ SZÁLLÍTMÁNY'; }],
  ['VÁRATLAN ISPÁNI ELLENŐRZÉS', 0, S => { if (S.en.some(e => e.k === 'ispan')) return 0; for (let d = 190; d > 60; d -= 16) { const y = groundY(S, S.h.x + d, 40); if (y) { spawn(S, 'ispan', S.h.x + d, y, { ev: 1 }); return 'MINIBOSSHARC'; } } return 0; }],
  ['A KIRÁLY MEGEMELTE AZ ADÓT', -30], ['FELTALÁLTÁK A SZABADSÁGOT', 0, S => { S.lives = Math.min(S.maxLives, S.lives + 1); return '+1 ÉLET'; }, 1], ['A SZABADSÁGKÉRELMET ELUTASÍTOTTÁK', -20]
];
C.tortEv = (S, i) => { const [n, v, f, jo] = C.TE[i]; let s = 0; if (f) { s = f(S); if (!s) return 0; } if (v) S.hp = Math.max(Math.min(S.hp, 5), S.hp + v); if (s !== 1) ev(S, 'event', n, v || (jo ? 1 : -1), s || 0); S.tel = (S.tel || 0) + 1; return 1; };
/* ================= A PÁLYA SZERKEZETEI ================= */
function tort(S, h) {
  const t = S.t;
  for (const g of S.tj) { if (Math.abs(g.x - h.x) > 380 || S.ar >= 0) continue; const q = (t + (g.ph || 0)) % g.per; if (g.k === 'lo' && q === g.per - 50) ev(S, 'nyerit', g.x, g.y); if (q === 0) S.gu.push(g.k === 'bala' ? { k: 'bala', x: g.x - 16, y: g.y - 34, w: 32, h: 32, vx: g.v || -1.9, vy: 0, a: 0, hp: 40, l: 420 } : { k: 'lo', x: h.x - sg(g.v || -3) * 300, y: g.y - 40, w: 44, h: 38, vx: g.v || -3, vy: 0, a: 0, hp: 90, l: 230 }); }
  for (const g of S.gu) {
    g.l--; g.a += g.vx / 15; if (g.k === 'lo') { const y = groundY(S, g.x + 22 + sg(g.vx) * 34, g.y - 30); if (g.g && !y) { g.vy = -4.6; g.g = 0; } } g.vy = Math.min(5, g.vy + .28); const x0 = g.x; moveX(S, g, g.vx); if (Math.abs(g.x - x0) < .2) { if (g.k === 'lo' && g.g) { g.vy = -4.8; g.g = 0; } else if (g.k === 'bala' && (g.ko = (g.ko || 0) + 1) > 3) g.hp = 0; } const r = moveY(S, g, g.vy); if (r === 1) { if (!g.g && g.vy > 2) ev(S, 'rekcs', g.x + 16, g.y + g.h, 1); g.g = 1; g.vy = 0; } else if (r) g.vy = 0; else g.g = 0;
    if (g.y > H * T) g.l = 0; for (const b of S.bl) if (b.l > 0 && !b.gh && hit(b, g)) { g.hp -= b.d; if (!b.pc) b.l = 0; ev(S, 'splat', b.i, b.x + 5, b.y + 5); }
    const B = { x: g.x + 5, y: g.y + 5, w: g.w - 10, h: g.h - 6 }; if (g.hp > 0 && hit(h, B) && !(S.lov > 0)) { if (h.vy > 0 && h.y + h.h - h.vy <= g.y + 12) { h.vy = -5; h.g = 0; g.hp -= 25; ev(S, 'spring', g.x + 16, g.y); } else if (h.inv <= 0) hurt(S, g.x + g.w / 2, g.k === 'lo' ? 24 : 18, g.k); }
    for (const e of S.en) if (!e.dead && e.ai === undefined && t % 14 === 0 && hit(e, B)) dmg(S, e, 16, e.x + e.w / 2, e.y, { nocrit: 1 }); if (g.hp <= 0) { g.l = 0; S.score += 150; ev(S, 'szet', g.k === 'bala' ? 'sz' : 'po', g.x + g.w / 2, g.y + g.h / 2, g.w, g.h, g.k); if (g.k === 'bala' && rnd(S) < .4) S.it.push({ k: 'kifli', x: g.x + 16, y: g.y + 20 }); }
  } if (S.gu.length) S.gu = S.gu.filter(g => g.l > 0);
  /* malomlapátok: a végükön utazni lehet */
  for (let i = 0; i < S.plats.length; i++) { const p = S.plats[i]; if (p.k !== 'v') continue; const a = p.ph0 + (S.halt > 0 ? 0 : (p.tt = (p.tt || 0) + 1)) * 6.283 / p.per, ox = p.x, oy = p.y; if (S.halt > 0) continue; p.x = p.cx + Math.cos(a) * p.r - p.w / 2; p.y = p.cy + Math.sin(a) * p.r; if (h.on === i) { moveX(S, h, p.x - ox); h.y = p.y - h.h; if (h.y < 34) { h.y += 1; } } }
  if (S.szek > 0 && --S.szek === 0) { for (let i = 0; i < 9; i++) S.it.push({ k: of(S, ['kenyer', 'csiga', 'bagett']), x: h.x + 40 + i * 13, y: Math.max(60, h.y - 30 - (i % 3) * 10) }); ev(S, 'hyok', 'MEGJÖTT A SZEKÉR', 'szeker'); }
  if (S.ar < 0 && S.mode === 'play' && !S.q && --S.tet <= 0) { let i, n = 0; do i = Math.floor(rnd(S) * C.TE.length); while (i === S.tei || n++ > 9 && 0); S.tei = i; S.tet = C.tortEv(S, i) ? 840 + Math.floor(rnd(S) * 600) : 60; }
}
/* ================= A PÁLYA ================= */
if (C.Builder) {
  const feud = () => {
    const b = C.Builder('feud'), OBL = [], TJ = []; b.h = 3; b.o = { ts: 'feud', dal: 'feud', feud: 1, nomsg: 1 }; const IT = ['kifli', 'kenyer', 'pogacsa', 'bagett', 'csiga']; let ii = 0;
    const X = dx => (b.sx + dx) * T + 8, Y = up => (H - b.h - (up || 0)) * T;
    const K = {
      f(n, h) { b.g(n, h || b.h); return K; }, viz(n) { b.gap(n); return K; }, mely(n) { b.gap(n, 0); return K; }, O(k, dx, up) { OBL.push({ k, x: X(dx), y: Y(up) }); return K; }, c(dx, up, n, k) { b.c(dx, up, n, k || IT[ii++ % 5]); return K; }, e(k, dx, up) { b.e(k, dx, up); return K; }, p(dx, up, n) { b.p(dx, up, n); return K; }, cp(dx) { b.cp(dx); return K; }, d(k, dx) { b.d(k, dx); return K; },
      bala(dx, v, per, ph) { TJ.push({ k: 'bala', x: X(dx), y: Y(0), v, per: per || 210, ph: ph || 0 }); return K; }, lo(dx, v, per, ph) { TJ.push({ k: 'lo', x: X(dx), y: Y(0), v, per: per || 330, ph: ph || 0 }); return K; },
      hid(dx, up, n) { const i = b.plats.length; b.cr(dx, up, n); for (let q = i; q < b.plats.length; q++) b.plats[q].us = 'hid'; return K; },
      malom(dx, up, r, per) { const cx = X(dx), cy = Y(up); for (let i = 0; i < 4; i++) b.plats.push({ k: 'v', us: 'mal', bx: cx, by: cy, cx, cy, r: r * T, w: 48, per, ph0: i * 1.5708, i }); b.deco.push({ k: 'malom', x: cx, y: cy, r: r * T }); return K; },
      lift(dx, up, r, per, ph) { b.mp(dx, up, 3, 'y', r, per, ph); b.plats[b.plats.length - 1].us = 'glift'; return K; }, szeker(dx, up, r, per) { b.mp(dx, up, 5, 'x', r, per); b.plats[b.plats.length - 1].us = 'szek'; return K; },
      boss(k, n, w1, w2, flat) { b.g(10, b.h).cp(4).heart(2, 1).wep(w1, 6).wep(w2, 7); b.g(n, b.h).boss(k, n); if (!flat) b.p(3, 3, 4).p(n - 7, 3, 4); return K; }
    };
    /* ---- 1. A BÚZAMEZŐ ---- */
    K.f(20).c(7, 1, 5).d('fa1', 3).e('jobbagy', 16); K.f(22).c(3, 1, 6).e('vekninov', 8).e('vekninov', 15).bala(26, -1.7, 230).e('varju', 12, 6); b.wep('ropi', 11);
    K.f(18, 4).p(4, 3, 4).c(4, 4, 4).e('liba', 10).e('jobbagy', 14).O('khalk', 7); K.f(16, 5).c(3, 1, 5).e('vekninov', 9).bala(15, -2, 200, 90); K.f(20, 3).p(4, 3, 3).p(9, 5, 4).c(9, 6, 4, 'csiga').e('varju', 6, 7).e('jobbagy', 16).O('khal', 13);
    K.viz(9).hid(-9, 0, 9).c(-8, 2, 7); K.f(20); b.s(3, 3, 10, 3).fake(3, 2, 6, 2).gold(7, 1).c(4, 1, 3, 'bagett'); K.c(4, 6, 8).e('varju', 8, 8).e('liba', 15).e('liba', 17);
    /* ---- 2. A TÉGLAKEMENCÉK ---- */
    K.f(20).cp(3).d('kemence_t', 8).c(5, 1, 4).e('jobbagy', 16); b.jet(12, 190, 0); K.f(22).O('khal', 5).p(9, 3, 4).c(9, 4, 4).e('jobbagy', 14).e('liba', 18).d('kemence_t', 12); b.jet(16, 170, 60); K.mely(7).szeker(-7, 0, 3, 240).c(-6, 3, 5);
    K.f(20).p(3, 3, 3).p(8, 5, 3).p(13, 7, 3).c(13, 8, 3, 'csiga').c(8, 6, 3).O('khal', 16).e('varju', 11, 9).e('jobbagy', 6).d('kemence_t', 2); b.gold(14, 10); K.f(16).O('hordo', 5).O('hordo', 5, 1.7).O('hordo', 8).e('jobbagy', 13).c(2, 1, 3); b.jet(10, 150, 0);
    K.viz(8).hid(-8, 0, 3).hid(-3, 1, 3).c(-7, 3, 6); K.f(14).e('liba', 5).e('liba', 8).e('jobbagy', 11).c(3, 1, 6);
    /* ---- 3. A MALOM ---- */
    K.f(16).cp(3).d('fa1', 7).c(5, 1, 5).e('vekninov', 12); K.viz(19).malom(-9.5, 6, 5.2, 620).c(-14, 11, 4, 'kenyer').c(-6, 11, 3, 'kenyer').c(-11, 6, 3, 'csiga'); K.f(14, 5).e('jobbagy', 8).c(4, 1, 5).O('khalk', 11);
    K.mely(12).lift(-11, 0, 6, 260).lift(-6, 1, 6, 260, .5).c(-10, 5, 2).c(-5, 7, 2); K.f(14, 8).e('varju', 7, 4).e('jobbagy', 9).c(3, 1, 7); b.wep('zsemle', 11); K.mely(10).lift(-9, 0, 5, 240, .3).hid(-5, 0, 4).c(-8, 4, 2); K.f(20, 3).p(3, 6, 4).p(8, 4, 4).c(3, 7, 4).c(8, 5, 4).e('liba', 13).e('vekninov', 17).O('khal', 15);
    K.boss('m_ado', 26, 'zsemle', 'energia');
    /* ---- 4. A MÉNES ---- */
    K.f(18).c(4, 1, 6).d('fa1', 12).lo(16, -3, 330).e('jobbagy', 14); K.f(26).e('vadlo', 14).c(6, 1, 5).p(16, 3, 4).c(16, 4, 4).O('kerites', 10).O('kerites', 22).lo(24, -3.3, 300, 140);
    K.viz(16).szeker(-15, 0, 3, 230).szeker(-7, 0, 3, 230).c(-14, 3, 5).c(-6, 3, 5); K.f(18).cp(3).e('vadlo', 12).p(5, 3, 3).c(5, 4, 3, 'csiga').bala(17, -2.2, 190); K.f(20, 5).O('khal', 6).e('ispan', 14).c(3, 1, 4); b.wep('bagett', 17);
    K.viz(14).hid(-14, 0, 5).hid(-8, 1, 3).hid(-4, 0, 4).c(-12, 2, 3).c(-7, 3, 3); K.f(18, 3).p(4, 3, 4).p(9, 6, 5).c(9, 7, 5, 'bagett').e('varju', 8, 9).e('varju', 13, 8).e('jobbagy', 14); b.gold(11, 9); b.heart(16, 1);
    /* ---- 5. A KASTÉLY ---- */
    K.f(16).cp(3).O('khal', 8).O('khal', 13).e('jobbagy', 11).c(3, 1, 4); K.viz(18).malom(-9, 6, 5, 560).c(-12, 11, 3, 'csiga').c(-7, 11, 3, 'csiga'); K.f(18).e('ispan', 11).c(3, 1, 6).lo(16, -3.4, 280);
    K.f(12).c(3, 1, 6, 'csiga'); b.wep('arany', 9).wep('bejgli', 10); K.boss('b_baro', 29, 'kave', 'energia', 1); b.p(3, 3, 4).p(8, 5, 4).p(23, 3, 4); K.f(26).c(3, 1, 8, 'csiga'); b.end(17);
    const d = b.build(); d.ob = OBL; d.tj = TJ; return d;
  };
  G.L8 = [{ n: 'A LIPÓTI FEUDALIZMUS', s: 'LIPÓT, 1792 - KÉTSZÁZ ÉVVEL A KEZDETEK ELŐTT', sub: 'TÖRTÉNELMI PÁLYA', boss: 'b_baro', f: feud }];
}
})(typeof window !== 'undefined' ? window : globalThis);
