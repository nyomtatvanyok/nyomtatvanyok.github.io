/* 9.0 – A KIÉGÉS ÚJ KORSZAKA: Szabi Réme, Rágcsi, Blahai Láma, Lipóti Seriffhelyettes, R_keeper, Süni Tanárbácsi.
   Ez a fájl a képességeket tartalmazza; a szövegek a kiegszov.js-ben, a látvány a kiegkep.js-ben van. */
(function (G) {
'use strict';
const C = G.Core, { T, H, EN, BO, rnd, hit, tile, solid, moveX, groundY, dmg, freeze, doTask, clearBad } = C, L = C.LEG, sg = Math.sign, F = Math.floor, ev = (S, ...a) => S.ev.push(a);
const fal = v => solid(v) || v === 7, near = (S, e, r) => Math.abs(e.x + e.w / 2 - S.h.x - 6) < r;
const lehet = (S, e) => !e.dead && !(e.hid > 1) && !(e.tars > 0) && (e.ai === undefined || e.ai === S.ar), foe = (S, e) => e.ai !== undefined && e.ai === S.ar, bev = e => /^(init|intro|roar|fake)$/.test(e.st || '');
/* közeli csapás: B téglalap, falon nem üt át; f(e) az eltalált ellenfélre */
function suhint(S, h, w, m, f) {
  const B = { x: h.d > 0 ? h.x + 2 : h.x + 10 - w, y: h.y - 34, w, h: h.h + 40 }, y0 = h.y + 13, szabad = x => { for (let q = h.x + 6; h.d > 0 ? q < x : q > x; q += h.d * 8) if ((S.kil ? solid : fal)(tile(S, F(q / T), F(y0 / T)))) return 0; return 1; }; let n = 0;
  for (const e of S.en) if (lehet(S, e) && hit(B, e) && szabad(h.d > 0 ? Math.max(h.x + 6, e.x) : Math.min(h.x + 6, e.x + e.w))) { n++; f(e); }
  let q = 0; for (const o of S.ob) if (!o.dead && hit(B, o) && szabad(h.d > 0 ? Math.max(h.x + 6, o.x) : Math.min(h.x + 6, o.x + o.w)) && q++ < 4) C.obDmg(S, o, m);
  for (const p of S.pr) if (!p.gh && hit(B, { x: p.x, y: p.y, w: p.s, h: p.s })) { p.l = 0; ev(S, 'puff', p.x + p.s / 2, p.y + p.s / 2, p.k); } if (S.gu) for (const g of S.gu) if (hit(B, g)) g.hp -= 26; return n + q;
}
/* a pálya órái: küldetés, nyitásig hátralévő idő, helyzet */
const orak = (S, n) => { if (S.q) { S.q.t += n; S.q.m = Math.max(S.q.m, S.q.t); } if (S.cnt !== undefined) S.cnt += n; if (S.hy && S.hy.t > 0) S.hy.t += n; };
/* ================= 20. SZABI RÉME ================= */
C.CHR.szabi = { hp: 190, v: 1.95, at: 1.25, df: .8 };
L.szabi = {
  sw(S, h, d) { S.cd = Math.round(22 / (S.dup > 0 ? 3 : 1)); h.sh = 16; S.ksz = 16; const n = suhint(S, h, 80, d * 1.8, e => { dmg(S, e, d * 1.9, e.x + e.w / 2, e.y + 4, {}); if (!e.dead && e.ai === undefined) moveX(S, e, h.d * 8); }); ev(S, 'kaszal', h.x + 6 + h.d * 40, h.y + 8, h.d, n); },
  spec(S) { S.spc = { l: 900, m: 900 }; S.szst = 900; orak(S, 900); let n = 0; for (const e of S.en) if (lehet(S, e) && near(S, e, 420)) { n++; ev(S, 'sziv', e.x + e.w / 2, e.y + e.h / 2); } S.hp = Math.min(S.mhp, S.hp + Math.min(80, n * 12)); ev(S, 'szivhp', Math.min(80, n * 12)); this.tick(S, S.h, 900); },
  /* a kicsik állnak, a főellenség csak tántorog: nem támad */
  tick(S, h, l) { if (l % 20) return; for (const e of S.en) if (!e.dead) { if (e.ai === undefined) e.frz = Math.max(e.frz || 0, Math.min(l, 24)); else if (foe(S, e) && !bev(e)) e.zav = Math.max(e.zav || 0, Math.min(l, 24)); } if (l % 100 === 0 && l < 900) { const n = S.en.filter(e => lehet(S, e) && near(S, e, 300)).length; if (n) { S.hp = Math.min(S.mhp, S.hp + n * 3); ev(S, 'szivhp', n * 3); } } },
  allando(S) { if (S.ksz > 0) S.ksz--; if (S.szst > 0) S.szst = S.spc ? S.szst - 1 : 0; }
};
/* ================= 21. RÁGCSI ================= */
C.CHR.ragcsi = { hp: 95, v: 2.3, at: 1.1, df: 1 };
L.ragcsi = {
  sw(S, h, d) {
    if (S.lyk > 0) { S.cd = 12; return; } S.cd = Math.round(14 / (S.dup > 0 ? 3 : 1)); h.sh = 13; S.rag9 = 13; const T0 = []; const n = suhint(S, h, 62, d * 1.4, e => { T0.push(e); const gep = C.TECH.has(e.k); dmg(S, e, d * (gep ? 3 : 1.5), e.x + e.w / 2, e.y + 4, {}); if (!e.dead && e.ai === undefined) e.bl = Math.max(e.bl || 0, gep ? 90 : 26); });
    /* a szikra továbbugrik két közeli ellenfélre */
    if (T0.length) { let a = T0[0], k = 0; for (const e of S.en) if (k < 2 && !T0.includes(e) && lehet(S, e) && Math.hypot(e.x + e.w / 2 - a.x - a.w / 2, e.y - a.y) < 105) { ev(S, 'szikra', a.x + a.w / 2, a.y + a.h / 2, e.x + e.w / 2, e.y + e.h / 2); dmg(S, e, d * .8, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); a = e; k++; } }
    ev(S, 'ragas', h.x + 6 + h.d * 34, h.y + 14, h.d, n);
  },
  seb: S => S.lyk > 0 ? 1.45 : 1, nyel(S) { if (S.lyk > 0) return 1; if (rnd(S) < .25) { ev(S, 'kiter', S.h.x + 6, S.h.y); return 1; } return 0; },
  spec(S, h) { S.spc = { l: 720, m: 720 }; S.lyk = 720; S.lyh = 0; S.wp9 = S.wp; S.wp = 0; S.god = Math.max(S.god, 720); S.kij = { x: h.x + 6, y: h.y + 28, t: 0 }; ev(S, 'lyukba', h.x + 6, h.y + 28); },
  tick(S, h, l) { if (l % 18 === 0 && S.lyh < 40) { S.lyh++; S.hp = Math.min(S.mhp, S.hp + 1); } },
  allando(S, h, I) {
    if (S.rag9 > 0) S.rag9--; if (S.kij && ++S.kij.t > 900) S.kij = null; if (S.bej9 && ++S.bej9.t > 90) S.bej9 = null; if (!(S.lyk > 0)) return; S.lyk--; h.inv = Math.max(h.inv, 2); S.wp = 0; for (const e of S.en) if (e.ai === undefined ? near(S, e, 260) : foe(S, e) && !bev(e)) e.zav = Math.max(e.zav || 0, 12);
    /* támadás gomb: korábban előbújik; csak szilárd talajon */
    if (S.lyk > 0 && !(I.f && S.lyk < 640 && h.g && !S.inFake)) return; S.hp = Math.min(S.mhp, S.hp + 40 - S.lyh); S.lyk = 0; S.spc = null; S.god = 0; S.wp = S.am[S.wp9] > 0 ? S.wp9 : 0; h.inv = 70; S.cd = 14; S.bej9 = { x: h.x + 6, y: h.y + 28, t: 0 }; ev(S, 'lyukbol', h.x + 6, h.y + 28); if (S.inFake) return;
    for (const e of S.en) if (lehet(S, e) && near(S, e, 95) && Math.abs(e.y + e.h - h.y - 28) < 80) { dmg(S, e, 45, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); if (!e.dead) { if (e.ai === undefined) e.bl = 150; else if (!bev(e)) e.zav = 90; } }
  }
};
/* ================= 22. BLAHAI LÁMA ================= */
C.CHR.lama = { hp: 155, v: 1.72, at: 1.2, df: .9 };
L.lama = {
  cd: 1.35, lo(S, b) { b.hu = 1; b.pc = 1; b.kb = 16; b.s = b.w = b.h = 18; b.y -= 5; b.l = 46; b.d *= 1.35; },
  spec(S, h) { S.spc = { l: 600, m: 600 }; S.med = 600; S.mdh = 0; clearBad(S); S.hy = null; S.pm = null; S.kam = 0; S.kl.length = 0; S.mute = Math.max(S.mute, 1800); S.pr.length = 0; ev(S, 'megvil', h.x + 6, h.y); },
  tick(S, h, l) { clearBad(S); if (l % 6 === 0 && S.mdh < 50) { S.mdh++; S.hp = Math.min(S.mhp, S.hp + 1); } if (S.q) S.q.t++; if (S.cnt !== undefined) S.cnt++; if (l % 12 === 0) for (const e of S.en) if (!e.dead && (e.ai === undefined ? near(S, e, 460) : foe(S, e) && !bev(e) && l > 240)) { e.zav = Math.max(e.zav || 0, 16); e.une = 20; } },
  /* az ugrás gombot tartva lebeg */
  allando(S, h, I) { if (S.med > 0) S.med = S.spc ? S.med - 1 : 0; S.leb = 0; if (I.j && !h.g && h.vy > 1.05 && S.mode === 'play') { h.vy = 1.05; S.leb = 1; } }
};
/* ================= 23. LIPÓTI SERIFFHELYETTES ================= */
const ELL = /^(ia|in|it|im|b_ia|b_nav|b_munka|b_tuz|b_la|b_proba|b_terulet|m_nagyt|m_ado)$/;
C.CHR.helyettes = { hp: 150, v: 2.05, at: 1.2, df: .8 };
L.helyettes = {
  lo(S, b) { b.ig = 1; b.pt9 = 3; b.l = 95; b.d *= .62; b.y -= 5; S.bl.push(Object.assign({}, b, { y: b.y + 10, ht: [], mg: 1 })); },
  ved: S => S.ar >= 0 && ELL.test(S.arenas[S.ar].k) ? .6 : 1,
  spec(S, h) { S.spc = { l: 300, m: 300 }; S.ben = 300; S.pr.length = 0; ev(S, 'benez', h.x + 6, h.y); },
  tick(S, h, l) { const t = 300 - l; if (t < 180) { S.pr.length = 0; freeze(S, 8, 8); } if (t === 120) ev(S, 'lista', h.x + 6, h.y); if (t === 180) { let n = 0; for (const e of S.en) if (lehet(S, e) && near(S, e, 460) && !bev(e)) { e.frz = 0; ev(S, 'bizony', e.x + e.w / 2, e.y); dmg(S, e, foe(S, e) ? 150 : 120, e.x + e.w / 2, e.y + 4, { krit: 1 }); n++; } ev(S, 'leleplez', n); } },
  allando(S) { if (S.ben > 0) S.ben = S.spc ? S.ben - 1 : 0; }
};
/* ================= 24. R_KEEPER ================= */
C.CHR.rkeeper = { hp: 250, v: 1.5, at: 1.25, df: .62 };
L.rkeeper = {
  cd: .85, lo(S, b) { b.bk = 1; b.vp = 1; b.s = b.w = b.h = 13; b.l = 80; b.d *= .95; },
  /* a blokk körbetekeri, akit eltalál */
  pat(S, b, e) { b.l = 0; if (!e.dead) { if (e.ai === undefined) { e.tek = 130; e.bl = Math.max(e.bl || 0, 130); } else if (e.hp !== undefined && !bev(e) && S.t > (e.tekc || 0)) { e.tek = 42; e.tekc = S.t + 260; e.frz = Math.max(e.frz || 0, 42); } } ev(S, 'teker', b.x + 6, b.y + 6); },
  spec(S, h) { S.spc = { l: 720, m: 720 }; S.nval = 720; S.pr.length = 0; S.hz.length = 0; freeze(S, 30, 30); ev(S, 'nemval', h.x + 6, h.y); },
  tick(S, h, l) { if (l % 10 === 0) freeze(S, Math.min(l, 14), Math.min(l, 14)); S.pr.length = 0; },
  /* pályánként egyszer magától újraindul */
  fel(S, es) { if (S.uj9) return 0; S.uj9 = 1; if (es) { S.uj9e = 1; return 1; } bekapcs(S, .6); return 1; },
  allando(S, h) { if (S.nval > 0) S.nval = S.spc ? S.nval - 1 : 0; if (S.ujr > 0) { S.ujr--; h.stun = Math.max(h.stun, 2); h.vx = 0; h.inv = Math.max(h.inv, 3); S.god = Math.max(S.god, 2); if (!S.ujr) { h.stun = 0; h.inv = 110; ev(S, 'ujraindult', h.x + 6, h.y); } } }
};
function bekapcs(S, r) { S.ujr = 200; S.hp = Math.round(S.mhp * r); S.h.inv = 200; S.h.stun = 0; S.pr.length = 0; ev(S, 'ujraindit', S.h.x + 6, S.h.y); }
/* ================= 25. SÜNI TANÁRBÁCSI ================= */
C.CHR.suni = { hp: 135, v: 1.95, at: 1.2, df: .95 };
L.suni = {
  cd: 1.15, lo(S, b) { b.px = 1; b.pc = 1; b.s = b.w = b.h = 16; b.y -= 3; b.l = 58; b.d *= 1.05; },
  spec(S, h) { S.spc = { l: 330, m: 330 }; S.olv = 330; S.ofe = F(rnd(S) * 3); for (const e of S.en) if (lehet(S, e) && near(S, e, 420) && !bev(e)) { e.fel9 = 1; e.va9 = 0; } S.pr.length = 0; ev(S, 'olvasd', h.x + 6, h.y); },
  tick(S, h, l) {
    const t = 330 - l; if (t < 190) { freeze(S, 8, 8); S.pr.length = 0; } if (t !== 190) { if (t === 300) for (const e of S.en) e.fel9 = 0; return; } let r = 0;
    for (const e of S.en.slice()) { if (!e.fel9 || e.dead) continue; e.frz = 0; if (!foe(S, e) && rnd(S) < .2) { e.va9 = 1; continue; } e.va9 = 2; r++; ev(S, 'rosszval', e.x + e.w / 2, e.y); dmg(S, e, foe(S, e) ? 170 : 75, e.x + e.w / 2, e.y + 4, { krit: 1 }); if (e.dead) continue; if (foe(S, e)) { e.zav = Math.max(e.zav || 0, 200); continue; }
      /* vissza a szakasz elejére: az utolsó ellenőrzőponthoz */
      const fly = (EN[e.k] || {}).fly || e.k === 'evil', x = S.cp.x - 40 + (e.id % 5) * 16, y = groundY(S, x, 32); if (S.ar < 0 && y && Math.abs(x - h.x) > 120) { e.x = x - e.w / 2; e.y = (fly ? y - 60 : y) - e.h; e.bx = e.x; e.by = e.y; e.vx = e.vy = 0; } e.bl = 90; e.fel9 = 0; } ev(S, 'osztalyoz', r);
  },
  allando(S) { if (S.olv > 0) S.olv = S.spc ? S.olv - 1 : 0; }
};
/* közös számlálók és újrakezdés */
{ const uz = C.uz, re = C.uzRe, be = C.uzInit; C.uz = (S, h, I) => { uz(S, h, I); if (S.ch === 'rkeeper' || S.ch === 'lama') for (const e of S.en) { if (e.tek > 0) e.tek--; if (e.une > 0) e.une--; } };
  const nul = S => { S.ksz = S.szst = S.rag9 = S.lyk = S.med = S.ben = S.nval = S.ujr = S.olv = 0; S.kij = S.bej9 = null; };
  C.uzRe = S => { if (S.lyk > 0) S.wp = S.am[S.wp9] > 0 ? S.wp9 : 0; re(S); nul(S); if (S.ch === 'rkeeper' || S.ch === 'suni') for (const e of S.en) e.tek = e.fel9 = 0; if (S.uj9e) { S.uj9e = 0; bekapcs(S, 1); } }; C.uzInit = (S, d, o) => { nul(S); be(S, d, o); if (S.ch === 'szabi' && o.sp9 > S.sp) S.sp = Math.min(100, o.sp9); }; }
})(typeof window !== 'undefined' ? window : globalThis);
