/* 8.2 – KÓPÉ & TÜSI, a műszak rémei: két figura, egy irányítás, egy életerő.
   1. rész: képességek (játékmag)  2. rész: szövegek  3. rész: látvány */
(function (G) {
'use strict';
const C = G.Core, { T, H, EN, BO, rnd, hit, tile, solid, moveX, groundY, dmg, gain } = C, L = C.LEG, sg = Math.sign, ev = (S, ...a) => S.ev.push(a), F = Math.floor;
const ELL = /^(ia|in|it|im|b_ia|b_nav|b_munka|b_tuz|b_la|b_proba)$/, fal = v => solid(v) || v === 7, at = (S, x, y) => tile(S, F(x / T), F(y / T));
const lehet = (S, e) => !e.dead && !(e.hid > 1) && !(e.tars > 0) && (e.ai === undefined || e.ai === S.ar);
C.CHR.kope = { hp: 175, v: 2.2, at: 1.2, df: .92 };
/* Tüsi: x, y a talpa közepe; st: ko követ, tam önálló támadás, gur gurul, vis visszatér, oru HACCP-rémálom */
const uj = h => ({ x: h.x + 6 - h.d * 28, y: h.y + 28, vx: 0, vy: 0, d: h.d, st: 'ko', t: 0, kov: 200, cd: 0, run: 0, ht: {} });
const lent = (S, x, y) => groundY(S, x, Math.max(32, y - 44));
/* minden, amihez Tüsi hozzáér; e.ts: ugyanazt csak néha sebzi újra */
function karmol(S, u, d, r, ujra) {
  if (S.inFake) return 0; const B = { x: u.x - r, y: u.y - 30, w: r * 2, h: 32 }; let n = 0;
  for (const e of S.en) if (lehet(S, e) && hit(B, e) && C.lat12(S, u.x, u.y - 12, e) && S.t > (u.ht[e.id] || 0)) { u.ht[e.id] = S.t + ujra; dmg(S, e, d, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); n++; if (e.dead) S.tuk++; ev(S, 'tuszur', e.x + e.w / 2, e.y + e.h / 2); }
  return n;
}
/* a rombolható akadályok: gurulva és őrjöngve egyszerre törnek */
function tor(S, u, r) { const B = { x: u.x - r, y: u.y - 26, w: r * 2, h: 24 }; let n = 0, o; while (n++ < 6 && (o = S.ob.find(z => !z.dead && z.k !== 'ajto' && z.hp < 1e8 && hit(B, z)))) { C.obDmg(S, o, 4000); if (!o.dead) break; } return n > 1; }
/* ütközés tárggyal, ami nem törhető el */
const all = (S, x, y) => S.ob.some(o => !o.dead && x > o.x && x < o.x + o.w && y > o.y && y < o.y + o.h);
function kovet(S, h, u) {
  const tx = h.x + 6 - h.d * 28, dx = tx - u.x, be = Math.abs(dx); u.vx = be > 5 ? sg(dx) * Math.min(be > 60 ? 4.4 : 3, .5 + be * .09) : 0; u.x += u.vx; if (u.vx) u.d = sg(u.vx); else u.d = h.d; u.run += Math.abs(u.vx);
  const g = lent(S, u.x, u.y); if (g && g <= u.y + 3 && u.vy >= 0) { u.y = Math.max(g, u.y - 6); u.vy = 0; u.lg = 0; if (!h.g && h.vy < -2.4 && be < 50) u.vy = -4.2; } else { u.vy = Math.min(5.5, u.vy + .3); u.y += u.vy; u.lg = 1; if (g && u.y >= g && u.vy > 0) { u.y = g; u.vy = 0; u.lg = 0; } }
  if (be > 300 || Math.abs(u.y - h.y - 28) > 150 || !g && u.y > h.y + 90) { u.x = h.x + 6 - h.d * 16; u.y = h.y + 28; u.vy = 0; ev(S, 'poff', u.x, u.y - 12); }
}
function gurul(S, u) {
  u.t++; const nx = u.x + u.vx; let fordul = 0; if (fal(at(S, nx + sg(u.vx) * 11, u.y - 12)) || nx < 14) fordul = 1; if (S.ar >= 0) { const a = S.arenas[S.ar]; if (nx < a.x0 + 12 || nx > a.x1 - 12) fordul = 1; }
  tor(S, u, 17); if (!fordul && S.ob.length && all(S, nx + sg(u.vx) * 12, u.y - 10)) fordul = 1; if (fordul) { u.vx = -u.vx; u.pat = (u.pat || 0) + 1; u.ht = {}; ev(S, 'tupatt', u.x + sg(-u.vx) * 12, u.y - 12); } else u.x = nx;
  u.d = sg(u.vx); u.vy = Math.min(5.5, u.vy + .32); u.y += u.vy; const g = lent(S, u.x, u.y - u.vy); if (g && u.y >= g && g > u.y - u.vy - 14) { u.y = g; u.vy = u.vy > 2.2 ? -u.vy * .35 : 0; }
  karmol(S, u, 24, 15, 26); if (S.t % 3 === 0) ev(S, 'tupor', u.x, u.y); if (u.t > 96 || (u.pat || 0) > 3 || Math.abs(u.x - S.h.x) > 380 || u.y > H * T - 6 || at(S, u.x, u.y - 2) === 8 || at(S, u.x, u.y - 2) === 3) { u.st = 'vis'; u.t = 0; u.ht = {}; }
}
function vissza(S, h, u, csend) { u.t++; const dx = h.x + 6 - u.x, dy = h.y + 26 - u.y, m = Math.hypot(dx, dy) || 1, v = Math.min(9, 4 + u.t * .12); u.x += dx / m * Math.min(v, m); u.y += dy / m * Math.min(v, m); u.d = sg(dx) || u.d; karmol(S, u, 16, 14, 30); if (m < 16) { u.st = 'ko'; u.cd = 60; u.t = 0; u.vy = 0; if (!csend) ev(S, 'tuvissza'); } }
const felszed = (S, u, r) => { for (const i of S.it) if (!i.got && i.k !== 'arany' && Math.abs(i.x - u.x) < r && Math.abs(i.y - u.y + 14) < 30) { i.got = 1; gain(S, i.k, i.x, i.y); } };
/* Létszámoptimalizálás: Tüsi 10 másodpercre átveszi */
function atvesz(S, h) {
  S.kofel = 1; S.tus = 600; S.tui = S.items; S.hp = 1; S.sp0 = S.sp; S.sp = 0; S.wp0 = S.wp; S.wp = 0; h.stun = 0; h.inv = 3; S.pr.length = 0; S.spc = null; S.hcp = 0;
  /* nyolc pékáru a közelben, csak oda, ahová falmászás nélkül el lehet jutni */
  const a = S.ar >= 0 ? S.arenas[S.ar] : null, K = ['kifli', 'csiga', 'pogacsa', 'kenyer'], J = []; for (const d of [h.d, -h.d]) { let y0 = h.y + 28; for (let i = 1; i <= 7; i++) { const x = h.x + 6 + d * (8 + i * 34); if (x < 20 || x > S.w * T - 20 || a && (x < a.x0 + 14 || x > a.x1 - 14)) break; const y = groundY(S, x, Math.max(32, y0 - 56)); if (!y) continue; if (y - y0 > 60 || y0 - y > 50 || at(S, x, y - 12) === 7) break; y0 = y; J.push([x, y - 12, i]); } }
  J.sort((p, q) => p[2] - q[2]); for (let i = 0; i < 8; i++) { const j = J[i] || [h.x + 6 + ((i & 1) ? 1 : -1) * (14 + i * 3), h.y + 14]; S.it.push({ k: K[i % 4], x: j[0], y: j[1], dup: 1 }); } ev(S, 'atvesz', h.x + 6, h.y);
}
function vege(S, h, el) { S.tus = 0; S.sp = S.sp0 || 0; S.wp = S.wp0 || 0; S.tu = uj(h); if (el) { S.hp = Math.round(S.mhp * .4); h.inv = 130; ev(S, 'kofel', h.x + 6, h.y); return; } S.hp = 0; S.lives--; S.mode = 'dying'; S.mt = 0; h.vy = -5; h.vx = 0; ev(S, 'tuido'); ev(S, 'die'); }
L.kope = {
  /* a tegnapi bagett: két ütés, aztán a nagy lendítés */
  sw(S, h, d) {
    const gy = S.dup > 0 ? 3 : 1; if (S.tus > 0) { S.cd = 15; h.sh = 8; S.tuh = 12; const u = { x: h.x + 6 + h.d * 16, y: h.y + 28, ht: {} }; karmol(S, u, d * 1.5, 24, 1); tor(S, u, 22); ev(S, 'tuharap', u.x, u.y - 10, h.d); return; }
    const k = S.t - (S.kot || -99) < 46 ? ((S.kom || 0) + 1) % 3 : 0; S.kom = k; S.kot = S.t; S.cd = Math.round([15, 15, 27][k] / gy); h.sh = 14; S.bgl = S.bgm = k === 2 ? 18 : 13; const w = k === 2 ? 78 : 66, m = [1.4, 1.4, 2.2][k];
    const B = { x: h.d > 0 ? h.x + 2 : h.x + 10 - w, y: h.y - 34, w, h: h.h + 40 }, y0 = h.y + 13, szabad = x => { for (let q = h.x + 6; h.d > 0 ? q < x : q > x; q += h.d * 8) if (S.kil ? solid(at(S, q, y0)) : fal(at(S, q, y0))) return 0; return 1; }; let n = 0;
    for (const e of S.en) { if (!lehet(S, e) || !hit(B, e) || !szabad(h.d > 0 ? Math.max(h.x + 6, e.x) : Math.min(h.x + 6, e.x + e.w))) continue; n++; ev(S, 'morzsa', e.x + e.w / 2, e.y + Math.min(e.h / 2, 20)); dmg(S, e, d * m, e.x + e.w / 2, e.y + 4, {}); if (k === 2 && !e.dead && e.ai === undefined && !e.inv) { moveX(S, e, h.d * 14); moveX(S, e, h.d * 14); e.vy = -2.8; e.g = 0; } }
    let q = 0; for (const o of S.ob) if (!o.dead && hit(B, o) && szabad(h.d > 0 ? Math.max(h.x + 6, o.x) : Math.min(h.x + 6, o.x + o.w)) && q++ < 4) { const r = /^r/.test(o.k); C.obDmg(S, o, d * m * (r ? 2 : 1)); ev(S, 'morzsa', o.x + o.w / 2, Math.max(o.y + 6, h.y)); if (o.dead && r) ev(S, 'bagrek', { roszl: 5, rhal: 14, rfal: 26 }[o.k] || 1); else if (!o.dead && k === 2 && o.g) o.vx += h.d * 1.6; }
    for (const p of S.pr) if (!p.gh && hit(B, { x: p.x, y: p.y, w: p.s, h: p.s })) { p.l = 0; ev(S, 'puff', p.x + p.s / 2, p.y + p.s / 2, p.k); } if (S.gu) for (const g of S.gu) if (hit(B, g)) g.hp -= 26; ev(S, 'bagutes', h.x + 6 + h.d * 40, h.y + 10, k, n + q);
  },
  seb: S => S.tus > 0 ? 1.12 : 1, dmg: S => S.hcp > 0 ? 2 : 1,
  spec(S, h) { S.spc = { l: 600, m: 600 }; S.hcp = 600; S.hcpn = (S.hcpn || 0) + 1; if (!S.tu) S.tu = uj(h); const u = S.tu; u.st = 'oru'; u.t = 0; u.ir = h.d; u.vy = 0; u.ht = {}; riad(S, 600, 1); },
  tick(S, h, l) { if (l % 20 === 0) riad(S, l, 0); },
  /* a HP elfogyott; szakadékba esve nincs, aki átvegye */
  fel(S, es) { if (es || S.kofel || S.tus > 0) return 0; atvesz(S, S.h); return 1; },
  allando(S, h, I) {
    if (!S.tu) { S.tu = uj(h); S.tuk = 0; } const u = S.tu; if (u.cd > 0) u.cd--; if (S.bgl > 0) S.bgl--; if (S.tuh > 0) S.tuh--; if (S.dobt > 0) S.dobt--; if (S.gom > 0) S.gom--;
    if (S.hcp > 0) { S.hcp--; if (!S.spc && S.hcp > 0) S.hcp = 0; if (!S.hcp) { ev(S, 'hcpveg'); if (u.st === 'oru') { u.st = 'vis'; u.t = 0; } } }
    if (S.tus > 0) { S.tus--; h.inv = 3; h.stun = 0; S.hp = 1; S.sp = 0; S.wp = 0; u.x = h.x + 6; u.y = h.y + 28; u.st = 'ko'; for (const i of S.it) if (!i.got && i.dup && Math.abs(i.x - h.x - 6) < 40 && Math.abs(i.y - h.y - 14) < 56) { i.x += (h.x + 6 - i.x) * .12; i.y += (h.y + 14 - i.y) * .12; } if (S.items - S.tui >= 5) return vege(S, h, 1); if (S.tus <= 0 && S.mode === 'play') vege(S, h, 0); S.pt = I.t; return; }
    if (S.inFake && u.st !== 'ko') { u.st = 'ko'; u.x = h.x + 6; u.y = h.y + 28; }
    const J = I.t && !S.pt; S.pt = I.t; if (J && u.st !== 'gur' && u.st !== 'vis' && u.st !== 'oru' && !S.inFake && h.stun <= 0) { if (u.cd > 0) return; S.dobt = 22; Object.assign(u, { st: 'gur', x: h.x + 6 + h.d * 12, y: h.y + 28, vx: h.d * 5.6, vy: -1.2, t: 0, pat: 0, ht: {} }); if (fal(at(S, u.x, u.y - 12))) u.x = h.x + 6; ev(S, 'tudob', u.x, u.y - 10, h.d); }
    if (u.st === 'gur') { gurul(S, u); felszed(S, u, 26); } else if (u.st === 'vis') { vissza(S, h, u, S.hcpv); felszed(S, u, 26); if (u.st === 'ko') S.hcpv = 0; }
    else if (u.st === 'oru') { /* fel-alá száguld a képernyőn, a földet követve */
      S.hcpv = 1; u.t++; u.x += u.ir * 9.5; u.d = u.ir; const a = S.ar >= 0 ? S.arenas[S.ar] : null, bal = Math.max(a ? a.x0 + 14 : 14, h.x - 240), jobb = Math.min(a ? a.x1 - 14 : S.w * T - 14, h.x + 250); if (u.x < bal) { u.x = bal; u.ir = 1; } else if (u.x > jobb) { u.x = jobb; u.ir = -1; } const g = groundY(S, u.x, Math.max(32, h.y - 70)); u.y += Math.max(-13, Math.min(13, (g || h.y + 28) - u.y)); u.run += 9; if (at(S, u.x, u.y - 12) !== 7) { karmol(S, u, 22, 20, 34); tor(S, u, 20); } if (u.t % 3 === 0) ev(S, 'tupor', u.x, u.y);
    } else if (u.st === 'tam') { u.t++; const e = S.en.find(q => q.id === u.cel && lehet(S, q)); if (!e || u.t > 46 || S.inFake) { u.st = 'ko'; u.kov = 150; } else { const dx = e.x + e.w / 2 - u.x; u.d = sg(dx) || u.d; const nx = u.x + u.d * Math.min(4.6, Math.abs(dx)); if (!fal(at(S, nx + u.d * 9, u.y - 12))) u.x = nx; u.run += 4.6; const g = lent(S, u.x, u.y); if (g && Math.abs(g - u.y) < 40) u.y += Math.max(-6, Math.min(6, g - u.y)); if (karmol(S, u, 15, 17, 40)) { ev(S, 'tuharap', u.x, u.y - 10, u.d); u.st = 'ko'; u.kov = 130 + F(rnd(S) * 90); } } }
    else { kovet(S, h, u); if (--u.kov <= 0 && !S.inFake && !(S.gom > 0)) { let b = null, bd = 120; for (const e of S.en) if (lehet(S, e) && !e.hid && Math.abs(e.y + e.h - u.y) < 34) { const q = Math.abs(e.x + e.w / 2 - u.x); if (q < bd) { bd = q; b = e; } } if (b) { u.st = 'tam'; u.cel = b.id; u.t = 0; u.ht = {}; } else u.kov = 30; } }
  }
};
/* „Élő állat az eladótérben!”: a normál ellenfelek menekülnek, az ellenőrök pánikolnak */
function riad(S, n, be) { for (const e of S.en) { if (e.dead || Math.abs(e.x - S.h.x) > 460) continue; if (e.ai !== undefined) { if (e.ai === S.ar && ELL.test(e.k)) { e.zav = Math.max(e.zav || 0, Math.min(n, 60)); e.tak = 0; if (be) ev(S, 'panikol', e.x + e.w / 2, e.y); } continue; } if (!(e.fut > 0)) ev(S, 'panikol', e.x + e.w / 2, e.y); e.fut = n; } }
{ const re = C.uzRe, be = C.uzInit; C.uzRe = S => { re(S); S.hcp = S.tus = S.bgl = S.dobt = S.gom = S.hcpv = 0; if (S.tu) S.tu = uj(S.h); }; C.uzInit = (S, d, o) => { S.hcp = S.tus = S.bgl = S.tuk = 0; be(S, d, o); }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* ================= SZÖVEGEK ================= */
(function (G) {
'use strict';
const D = G.DATA; if (!D || !D.PARB) return;
/* véletlen beszélgetések játék közben: [ki beszél: k Kópé, t Tüsi, g Tüsi összegömbölyödik; szöveg] */
const BE = [
  [['k', 'SZERINTED MEDDIG DOLGOZUNK ITT?'], ['t', 'ÉN HAT-NYOLC ÉVIG ÉLEK. NEKED ROSSZABB.']],
  [['k', 'TÜSI, NEKED VAN SZABADSÁGOD?'], ['t', 'NEKEM MÉG SZERZŐDÉSEM SINCS.']],
  [['k', 'MIÉRT NINCS KITÖLTVE AZ ONIR?'], ['t', 'PRÓBÁLTÁL MÁR TÜSKÉKKEL QR-KÓDOT OLVASNI?']],
  [['k', 'MEGJÖTT A BEOSZTÁS!'], ['g', ''], ['k', 'MÉG MEG SEM NYITOTTAM.'], ['t', 'ÉN MÁR ISMEREM.']],
  [['k', 'TE MIT KÉRTÉL KARÁCSONYRA?'], ['t', 'DECEMBER 24-ÉT.']],
  [['k', 'TÜSI, MEGINT JÖN AZ ELLENŐR!'], ['t', 'TEGYÉL KI A PULTRA.'], ['k', 'MINEK?'], ['t', 'ÍRD KI, HOGY ÚJ TERMÉK VAGYOK. AKKOR ÚGYSEM LESZ RÓLAM SEMMILYEN INFORMÁCIÓ.']]
];
D.CHAR.kope = { leg: 1, n: 'KÓPÉ & TÜSI', t: 'A MŰSZAK RÉMEI', q: '"KETTEN VANNAK, EGY FIZETÉSBŐL. A BÉRKÖLTSÉG RENDBEN."', st: [['SEBESSÉG', 5], ['TÁMADÁS', 5], ['VÉDELEM', 3], ['PIMASZSÁG', 5], ['HACCP-MEGFELELŐSÉG', -1, '0%'], ['BEJELENTETT LÉTSZÁM', -1, '1 FŐ'], ['TÉNYLEGES LÉTSZÁM', -1, '2 FŐ'], ['MENTÁLIS STABILITÁS', -1, 'ELLENŐRZÉS ALATT']], ta: 'TEGNAPI BAGETT: HÁROM ÜTÉS, AZ UTOLSÓ HÁTRALÖK, REKESZRE DUPLA. A TÜSI GOMBBAL (BILLENTYŰ: F) TÜSI VÉGIGGURUL A PÁLYÁN', sp: 'HACCP-RÉMÁLOM', sd: '10 MP: TÜSI VÉGIGSZÁGULD, TÖR ÉS SEBEZ, AZ ELLENFELEK MENEKÜLNEK, AZ ELLENŐRÖK PÁNIKOLNAK, KÓPÉ DUPLÁT ÜT', say: 'ÉLŐ ÁLLAT AZ ELADÓTÉRBEN!', pa: 'LÉTSZÁMOPTIMALIZÁLÁS: HA KÓPÉ KIDŐL, TÜSI 10 MP-RE ÁTVESZI. ÖT PÉKÁRU UTÁN KÓPÉ 40%-KAL VISSZATÉR (PÁLYÁNKÉNT EGYSZER)', rel: 'A MEGKÖVÜLT BAGETT', lose: 'A MÁSIK KOLLÉGA SEM JÖN.', win: 'KÉT FŐ, EGY BÉR. EZ IS MEGVAN.', c: '#a04a26', bs: 'LEGENDÁS', be: BE };
D.CHK = D.CHK.concat('kope'); D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('KÓPÉ ÉS TÜSI (EGY FŐKÉNT)');
/* a hatodik elem: 't' = Tüsi mondja */
const PB = {
  b_la: [[1, 'MIT KERES EGY SÜN AZ ELADÓTÉRBEN?', 'sz', 'nn', 0], [0, 'DOLGOZIK.', 'gu', 'nn', 0], [1, 'ÉS HOL VAN A MUNKARUHÁJA?', 'sz', 'nn', 0], [0, 'EGY PILLANAT. EZ A LEGNAGYOBB PROBLÉMÁD?', 'sz', 'iz', 1, 't']],
  b_balint: [[1, 'TI KETTEN EGY MŰSZAKBAN DOLGOZTOK?', 'ke', 'nn', 0], [0, 'IGEN.', 'nn', 'nn', 0], [1, 'ÉS MINDKETTEN KAPTOK FIZETÉST?', 'ke', 'nn', 0], [0, 'ÉN NEM.', 'sz', 'me', 1, 't'], [1, 'AKKOR EZT A RENDSZERT NÉZZÜK MEG A TÖBBI ÜZLETBEN IS.', 'gu', 'me', 1]],
  b_los: [[1, 'KÉRJÜK, ADJA MEG A MAI MUNKAVÉGZÉS RÉSZLETEIT.', 'sz', 'nn', 0], [0, 'TÜSI, MIT CSINÁLTUNK MA?', 'ke', 'nn', 0], [0, 'AMIT TEGNAP.', 'nn', 'nn', 0, 't'], [0, 'ÉS TEGNAP?', 'ke', 'nn', 0], [0, 'AKKOR IS HAZUDTUNK VALAMIT.', 'gu', 'so', 1, 't']],
  b_munka: [[1, 'A SÜN MILYEN JOGVISZONYBAN DOLGOZIK?', 'sz', 'nn', 0], [0, 'ALKALMI.', 'gu', 'nn', 0], [1, 'MIKOR LETT BEJELENTVE?', 'sz', 'nn', 0], [0, 'MOST MÁR ENGEM IS ÉRDEKEL.', 'sz', 'iz', 1, 't'], [2, 'VEZETŐI PÓTLÉK VESZÉLYBEN!', 'potlek']],
  b_ia: [[1, 'AZONNAL HÍVJÁK A KÁRTEVŐIRTÓT!', 'ki', 'nn', 0], [0, 'TEGNAP ITT VOLT.', 'nn', 'nn', 0, 't'], [1, 'ÉS?', 'ke', 'nn', 0], [0, 'ALÁÍRTAM NEKI A MUNKALAPOT.', 'gu', 'me', 1, 't']],
  m_nagyt: [[1, 'A KAMERA SZERINT TÜSI EGÉSZ NAP ALUDT.', 'sz', 'nn', 0], [0, 'TÉLI ÁLMOT ALSZIK.', 'gu', 'nn', 0], [1, 'AKKOR MINEK VAN BEOSZTVA?', 'sz', 'nn', 0], [0, 'MÁS NEM VÁLLALTA.', 'nn', 'so', 1]],
  b_uzem: [[1, 'KÜLDTÜNK MÉG 80 PLUSZ KENYERET.', 'gu', 'nn', 0], [0, 'TÜSI, MIT CSINÁLJUNK VELE?', 'ke', 'nn', 0], [0, 'ÉPÍTSÜNK BELŐLE FALAT.', 'nn', 'nn', 0, 't'], [0, 'ÉS UTÁNA?', 'ke', 'nn', 0], [0, 'MARADJUNK A MÁSIK OLDALÁN.', 'gu', 'me', 1, 't']],
  m_sofor: [[0, 'ELVINNÉD VÉGRE A REKESZEKET?', 'sz', 'nn', 0], [1, 'NINCS HELY.', 'nn', 'nn', 0], [2, 'TÜSI KIMÁSZIK A SAJÁT REKESZÉBŐL.', 'kimaszik'], [0, 'NA, MOST MÁR VAN EGY.', 'sz', 'iz', 1, 't']],
  b_baro: [[1, 'HOL VAN A MÁSIK JOBBÁGY?', 'ki', 'nn', 0], [0, 'ITT VAGYOK LENT.', 'sz', 'me', 0, 't'], [1, 'EZ EGY SÜN!', 'me', 'nn', 0], [0, 'DE EGY FŐNEK SZÁMÍT.', 'gu', 'so', 1]]
};
D.PARB.kope = PB;
/* Elek Felügy és Szent Lipót nem főellenség: ellenőrzőpontnál futnak össze velük */
D.KTAL = {
  elek: [[1, 'MI VAN A TÜSKÉIDRE SZÚRVA?', 'ke', 'nn', 0], [0, 'A DECEMBERI JELENLÉTI ÍVEK.', 'nn', 'nn', 0, 't'], [1, 'EZEKET MÁR KÉT HETE KERESIK A KÖNYVELÉSEN!', 'ki', 'nn', 0], [0, 'AKKOR LEGALÁBB MEGVANNAK.', 'gu', 'me', 1]],
  lipot: [[1, 'GYERMEKEIM, MIÉRT HAGYTÁTOK EL A HELYES UTAT?', 'nn', 'nn', 0], [0, 'A MÁSIKON RÖVIDEBB VOLT.', 'gu', 'nn', 0], [0, 'ÉS OTT NEM VOLT KAMERA.', 'nn', 'so', 1, 't']]
};
{ const s0 = D.sorok; D.sorok = (p, b, ch) => { const L = s0(p, b, ch); if (ch === 'kope' && p) L.forEach((q, i) => { q.tu = p[i][5] === 't' ? 1 : 0; }); return L; }; }
D.BESZ.kope = ['{t}? TEGNAP MÉG ROSSZABB VOLT.', '{t}? TÜSI, TE CSINÁLTAD? JÓ LETT.', 'BAGETTEL VAGY SÜNNEL KÉRED?', '{t}? EZ MÉG SIMÁN ELADHATÓ.', 'MI KETTEN VAGYUNK. PAPÍRON EGYEN.', '{t}? ÍRD A MÁSIK MŰSZAKHOZ.', 'NEM ALSZUNK KEDD ÓTA. NE HÚZD AZ IDŐT.'];
D.HARC.kope = ['EZ MÉG SIMÁN ELADHATÓ!', 'HÁROMNAPOS. KÉTSZER AKKORÁT ÜT.', 'TÜSI, HARAPD MEG!', 'EZT A PULT ALÁ!', 'KI VOLT ZÁRÓS? MI. MINDIG MI.', 'NE VÉDEKEZZ, CSAK LELTÁROZUNK!'];
/* titkos kitüntetések: a negyedik elem jelzi, hogy a feltétel csak megszerzés után látszik */
D.ACH.push(['kt_be', 'BE NEM JELENTETT MUNKATÁRS', 'PÁLYA TELJESÍTVE TÜSI SEGÍTSÉGÉVEL', 1], ['kt_bio', 'BIOLÓGIAI VESZÉLY', 'AZ ÁNTSZ-ELLENŐR LEGYŐZVE', 1], ['kt_let', 'LÉTSZÁMOPTIMALIZÁLÁS', 'KÓPÉ FELTÁMASZTVA TÜSIVEL', 1], ['kt_rek', 'NEM SELEJT, FEGYVER', '100 REKESZ ÖSSZETÖRVE BAGETTEL', 1], ['kt_los', 'SÜNDISZNÓ A RENDSZERBEN', 'A LOS LEGYŐZVE', 1], ['kt_ber', 'KÉT FŐ, EGY BÉR', 'ÖT PÁLYA VÁSÁRLÁS NÉLKÜL', 1], ['kt_hac', 'HACCP 0%', 'TÍZ HACCP-RÉMÁLOM', 1]);
D.ERTEK.push(['kope', 'EGY FŐKÉNT VANNAK JELEN. KETTEN.', 'kope']);
})(typeof window !== 'undefined' ? window : globalThis);

/* ================= LÁTVÁNY ================= */
(function (G) {
'use strict';
G.KopeKep = function (api) {
  const { X, A, txt, wrap, P, COL, Lg, Mk, Bk, Kz, Uz, Snd, vib, box } = api, D = G.DATA, C = G.Core, K = {}, sin = Math.sin, cos = Math.cos, F = Math.floor, R = Math.random, cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const rc = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }, korr = (x, y, a, c) => { X.fillStyle = c; X.beginPath(); X.arc(Math.round(x), Math.round(y), Math.max(0, a), 0, 7); X.fill(); };
  /* talpra állított kép; rot: a kép közepe körül */
  const all = (n, x, y, z, fl, al, rot) => { const r = A[n]; if (!r) return; z = z || 1; X.save(); X.globalAlpha *= al === undefined ? 1 : al; X.translate(Math.round(x), Math.round(y)); X.scale((fl ? -1 : 1) * z, z); if (rot) { X.translate(0, -r[3] / 2); X.rotate(rot); X.translate(0, r[3] / 2); } X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3], r[2], r[3]); X.restore(); };
  /* ---- Tüsi: álló, futó, támadó, gömb ---- */
  const gomb = (x, y, a, z, al) => all('tu_gomb', x, y, z, 0, al, a);
  const tusi = K.tusi = (u, x, y, fr, z) => { const v = Math.abs(u.vx || 0) > .3 || u.st === 'oru'; if (u.st === 'gur' || u.st === 'vis') { gomb(x, y + 2, (fr * .42) * u.d, z); return; } all(u.st === 'tam' ? 'tu_' + (fr >> 2 & 1 ? 'tam' : 'fut1') : u.lg ? 'tu_fut1' : v ? 'tu_fut' + (F(u.run / 9) & 3) : 'tu_al' + (fr >> 5 & 1), x, y + 2, z, u.d < 0); };
  /* a két figura részecskéi és hangjai */
  K.esem = (k, a, b, c, d, o) => {
    const { S, pop, shake, says, burst } = o, tu = { get x() { return S.tus > 0 ? S.h.x + 6 : S.tu.x; }, get y() { return (S.tus > 0 ? S.h.y + 28 : S.tu.y) + 6; } }, ko = { get x() { return S.h.x + 6; }, get y() { return S.h.y + 14; } }, kv = o.save.kt;
    if (k === 'bagutes') { Snd.play(d ? c === 2 ? 'bagnagy' : 'bagutes' : 'baglend'); if (d) { shake(c === 2 ? 9 : 4); vib(c === 2 ? 45 : 18); } }
    else if (k === 'morzsa') for (let i = 0; i < 11; i++) P(a + R() * 12 - 6, b + R() * 14 - 7, (R() - .4) * 3.4 * S.h.d, -R() * 2.8, ['#e8b060', '#b8702a', '#fff0c8', '#8a4c18'][i & 3], 30 + R() * 14, .16, i % 4 ? 2 : 4);
    else if (k === 'bagrek') { kv.rek += a; if (kv.rek >= 100) o.ach('kt_rek'); o.store(); }
    else if (k === 'tudob') { Snd.play('tudob'); vib(14); for (let i = 0; i < 6; i++) P(a, b + 8, -c * R() * 2, -R(), '#fff1cf', 16, 0, 2); }
    else if (k === 'tupor') P(a, b - 2, (R() - .5), -.4, ['#d8c8a8', '#fff1cf'][F(R() * 2)], 16, 0, 2);
    else if (k === 'tupatt') { Snd.play('tupatt'); shake(3); burst(a, b, 6, ['#fff', '#ffd84a'], 1.4, 14); }
    else if (k === 'tuszur') { burst(a, b, 5, ['#fff', '#ff5a4a', '#1c1616'], 1.6, 14); Snd.play('tuszur'); }
    else if (k === 'tuharap') { Snd.play('tuszur'); pop(a, b - 22, 'HRR!', '#ffb09a'); }
    else if (k === 'tuvissza') { Snd.play('tuvissza'); }
    else if (k === 'panikol') pop(a, b - 6, ['SÜN!', 'JAJ!', '!!!', 'EZ ÉL!'][F(R() * 4)], '#ffd84a');
    else if (k === 'spec' && a === 'kope') { kv.hac++; if (kv.hac >= 10) o.ach('kt_hac'); o.store(); o.banner({ l: wrap('HACCP-RÉMÁLOM', 2), v: '', c: '#ff5a4a', t: 0 }); shake(12); vib([80, 50, 80, 50, 80]); }
    else if (k === 'hcpveg') { Snd.play('tuvissza'); o.banner({ l: wrap(D.KHELY.oru[0], 2), l1: 1, v: '', c: '#9ad84a', t: -40, g: 1, sz: D.KHELY.oru[1] }); }
    else if (k === 'atvesz') { S.kox = a; S.koy = b + 28; Snd.play('sziren'); shake(10); o.banner({ l: wrap('LÉTSZÁMOPTIMALIZÁLÁS', 2), v: 'SZEDJ ÖT PÉKÁRUT!', c: '#ffd84a', t: 0, g: 1, kis: 1 }); says().length = 0; says().push({ o: tu, tu: 1, s: D.KHELY.atvesz[1], t: -60 }); }
    else if (k === 'kofel') { Snd.play('feltam'); burst(a, b + 14, 24, ['#ffd84a', '#fff', '#e8b060'], 2, 34); pop(a, b - 20, 'KÓPÉ: 40% ÉLETERŐ', '#9ad84a'); says().length = 0; says().push({ o: ko, s: D.KHELY.ujra, t: 10 }); o.ach('kt_let'); }
    else if (k === 'tuido') says().push({ o: { x: S.h.x + 6, y: S.h.y + 14 }, s: D.KHELY.letelt, t: 0 });
  };
  K.nyert = (S, o) => { if (S.tuk > 0) o.ach('kt_be'); const kv = o.save.kt; kv.ber++; if (kv.ber >= 5) o.ach('kt_ber'); };
  /* a kétszereplős beszélgetés soronként */
  let sor = null; K.beszel = (L, er) => { sor = { L, i: -1, t: 0, er }; };
  K.tick = (S, says) => { if (!sor) return; if (!S || S.ch !== 'kope' || !sor.er && (S.ar >= 0 || S.mode !== 'play' || S.tus > 0)) { sor = null; return; } if (says.length && (says[0].tu !== undefined || S.mode === 'play')) return; if (--sor.t > 0) return; const q = sor.L[++sor.i]; if (!q) { sor = null; return; } if (q[0] === 'g') { S.gom = 90; sor.t = 60; Snd.play('tupatt'); return; } const n = 58 + q[1].length * 2.3 | 0; sor.t = 8; const t = q[0] === 't'; says.push({ tu: t, o: t ? { get x() { return S.tu.x; }, get y() { return S.tu.y + 6; } } : { get x() { return S.h.x + 6; }, get y() { return S.h.y + 14; } }, s: q[1], t: 130 - n }); };
  K.szabad = () => !sor;
  /* ---- a világban: Tüsi, és ha ő irányít, az elalélt Kópé ---- */
  const labda = (u, x, y, fr, z) => { const k = api.E4 && api.E4.resz('kope', 1, 'tus'); if (!k) return gomb(x, y + 2, u.run / 17 * u.d, z); X.save(); X.imageSmoothingEnabled = false; X.translate(Math.round(x), Math.round(y - 21 * z)); X.rotate((u.run || 0) / (21 * z) * (u.d || 1)); X.scale(z, z); X.drawImage(k[0], k[1], k[2], k[3], k[4], -29, -22, k[3], k[4]); X.restore(); };
  /* egyetlen Tüsi van: ha a helyén ül, a páros rajza mutatja, különben csak itt látszik */
  { const v0 = Mk.vilag; Mk.vilag = (S, cx, cy, ...q) => { v0(S, cx, cy, ...q); if (S.ch !== 'kope' || !S.tu || S.mode === 'fell') return; const fr = q[2], u = S.tu, E = api.E4; if (S.tus > 0) { if (!(E && E.kesz('kope', 0) && E.alak('kope', 0, 'lose', S.kox - cx, S.koy - cy, 1, 1, 0, { nincs: 'tus' }))) all('c_kope_lose', S.kox - cx, S.koy - cy + 3); if (fr % 60 < 40) txt('Z'.repeat(1 + (fr >> 4) % 3), S.kox - cx, S.koy - cy - 54, '#cfd8ff', 1, 1, COL.ou); return; } if (S.mode !== 'play' && S.mode !== 'win' || S.l3 || u.st === 'ko' && !(S.gom > 0)) return; const x = u.x - cx, y = u.y - cy, z = S.l2 ? 1 : .8; X.globalAlpha = .3; X.fillStyle = '#1c100a'; X.beginPath(); X.ellipse(x, y, 17 * z, 3, 0, 0, 7); X.fill(); X.globalAlpha = 1; if (S.gom > 0 || u.st === 'gur' || u.st === 'vis') return labda(u, x, y, fr, z); if (!(E && E.tusi(x, y, u.d, S.l2 ? 1.15 : 1, u.run ? F(u.run * .9) : fr, u.st === 'tam' ? 'tam' : 'fut', S.l2))) tusi(u, x, y, fr, 1); }; }
  /* a hős helyén: igaz, ha kirajzolta (Tüsi irányít, vagy Kópé épp dob) */
  K.hos = (S, x, y, fr) => {
    const h = S.h; if (S.ch !== 'kope' || S.mode !== 'play') return 0;
    if (S.tus > 0) { X.globalAlpha = .3 + .12 * sin(fr / 6); X.strokeStyle = '#ffd84a'; X.lineWidth = 2; X.beginPath(); X.ellipse(x, y - 14, 27, 21, 0, 0, 7); X.stroke(); X.globalAlpha = 1; if (api.E4 && api.E4.tusi(x, y, h.d, 1.1, Math.abs(h.vx) > .3 ? F(h.run * 1.4) : 0, S.tuh > 0 ? 'tam' : Math.abs(h.vx) > .3 || !h.g ? 'fut' : 'all')) return 1; all(S.tuh > 0 ? 'tu_tam' : !h.g ? 'tu_fut1' : Math.abs(h.vx) > .3 ? 'tu_fut' + (F(h.run / 9) & 3) : 'tu_al' + (fr >> 5 & 1), x, y + 2, 1, h.d < 0); return 1; }
    return 0;
  };
  K.jelzok = (S, chip) => { if (S.ch !== 'kope') return; if (S.tus > 0) chip('TÜSI DOLGOZIK ' + Math.ceil(S.tus / 60) + ' MP   PÉKÁRU ' + Math.max(0, Math.min(5, S.items - S.tui)) + '/5', S.tus < 180 && S.t & 8 ? COL.re : COL.go); if (S.hcp > 0) chip('HACCP-RÉMÁLOM ' + Math.ceil(S.hcp / 60), '#ff7a5a'); };
  { const f0 = Mk.fole; Mk.fole = (S, cx, cy, VW, VH, fr) => { if (S.hcp > 0) { const q = .5 + .5 * sin(fr / 7); X.globalAlpha = .10 + .10 * q; rc(0, 0, VW, VH, '#ff1a0a'); X.globalAlpha = .75 * q; rc(0, 0, VW, 4, '#ff3a1a'); rc(0, VH - 4, VW, 4, '#ff3a1a'); rc(0, 0, 4, VH, '#ff3a1a'); rc(VW - 4, 0, 4, VH, '#ff3a1a'); X.globalAlpha = 1; if (fr % 44 === 0) Snd.play('sziren'); } f0(S, cx, cy, VW, VH, fr); }; }
  /* ---- a karakter körüli hatások és belépő: nincs külön fény, csak liszt ---- */
  for (const f of ['hatul', 'kor', 'belep', 'lo']) { const g = Lg[f]; Lg[f] = (c, ...q) => { if (c !== 'kope') return g(c, ...q); if (f === 'belep') return [0, 1]; if (f === 'kor' && q[4]) { const [x, y, z, fr] = q; for (let i = 0; i < 3; i++) { const u = (fr * .5 + i * 25) % 74; X.globalAlpha = .6 * (1 - u / 74); rc(x + (sin(i * 2.7) * 15 + sin(u / 9) * 3) * z, y - (44 - u * .6) * z, z, z, '#fff6e2'); } X.globalAlpha = 1; } return 0; }; }
  { const g = Lg.gun; Lg.gun = (c, w) => c === 'kope' ? w ? 0 : 'g_bag' : g(c, w); const n = Bk.nev; Bk.nev = (c, w) => c === 'kope' && !w ? 'TEGNAPI BAGETT' : n(c, w); }
  /* Kópé a bagettel, bárhol: st a mozdulat (bgl/bgm/kom a csapás) */
  const kop = K.kop = (po, x, y, z, fr, o) => Kz.rajz(Object.assign({ c: 'kope', po, gun: 'g_bag', x, y: y + 4 * z, z, d: 1, fr }, o || {}));
  /* ---- karakterválasztó: sötét, bezárt pékség, 04:32 ---- */
  const szp = Bk.szinpad; Bk.szinpad = (c, x0, x1, g, fr) => {
    if (c !== 'kope') return szp(c, x0, x1, g, fr); const w = x1 - x0, m = (x0 + x1) / 2, vill = fr % 97 < 5 || fr % 53 < 3 || fr % 211 > 190 && fr & 4, f = vill ? .25 : 1;
    X.save(); X.beginPath(); X.rect(x0, 0, w, g + 60); X.clip(); for (let i = 0; i < 12; i++) rc(x0, g * i / 12, w, g / 12 + 1, ['#0c1212', '#0e1616', '#101a1a', '#121d1c', '#13201f', '#142220', '#152321', '#162422', '#172523', '#182624', '#192725', '#1a2826'][i]);
    for (let i = 0; i < w / 34; i++) { rc(x0 + 10 + i * 34, 0, 3, g, '#0a0f10'); rc(x0 + 13 + i * 34, 0, 1, g, '#243432'); } rc(x0, g, w, 60, '#2a2420'); for (let i = 0; i < w / 22; i++) rc(x0 + i * 22, g, 1, 60, '#1c1714'); rc(x0, g, w, 2, '#4a3c30');
    /* polcok, rekeszek, kemence */
    const L = x0 + w * .15, Q = x1 - w * .2; for (let r = 0; r < 4; r++) { const y = g - 22 - r * 25; rc(L - 26, y, 52, 3, '#5a625e'); rc(L - 26, y + 3, 52, 1, '#1a2020'); for (let i = 0; i < 4; i++) { X.globalAlpha = .75; korr(L - 19 + i * 13, y - 3, 5, ['#8a4c18', '#a8641c', '#7a4014'][i % 3]); rc(L - 22 + i * 13, y - 6, 5, 1, '#d89a50'); X.globalAlpha = 1; } } rc(L - 27, g - 104, 2, 104, '#48504c'); rc(L + 25, g - 104, 2, 104, '#48504c');
    const kq = .7 + .3 * sin(fr / 9) * sin(fr / 23); rc(Q - 32, g - 86, 64, 86, '#2c2a28'); rc(Q - 32, g - 86, 64, 3, '#5a5048'); rc(Q - 25, g - 62, 50, 26, '#160a06'); X.globalAlpha = kq; rc(Q - 22, g - 58, 44, 19, '#d8641c'); for (let i = 0; i < 5; i++) rc(Q - 20 + i * 9, g - 54 + (i & 1), 7, 9, '#ffb03a'); X.globalAlpha = .12 * kq; korr(Q, g - 48, 54, '#ff9a3a'); X.globalAlpha = 1; for (let i = 0; i < 3; i++) rc(Q + 28, g - 60 + i * 8, 3, 3, i ? '#ff5a2a' : '#c42a1a');
    /* falióra: 04:32 */
    const ox = Q - 2, oy = g - 104; rc(ox - 36, oy - 12, 72, 24, '#05080a'); rc(ox - 35, oy - 11, 70, 22, '#3a4442'); rc(ox - 33, oy - 9, 66, 18, '#120404'); txt('04' + (fr & 32 ? ':' : ' ') + '32', ox, oy - 11, '#ff3a2a', 2, 1);
    /* neoncső */
    const nx = x0 + w * .3, ny = g - 119, nw = 62; rc(nx - nw / 2, ny - 5, nw, 3, '#4a5654'); rc(nx - nw / 2 + 2, ny - 2, nw - 4, 3, vill ? '#3a5a54' : '#d8fff0'); X.globalAlpha = .13 * f; X.fillStyle = '#bff8e4'; X.beginPath(); X.moveTo(nx - nw / 2, ny); X.lineTo(nx + nw / 2, ny); X.lineTo(nx + nw * 1.5, g + 20); X.lineTo(nx - nw * 1.3, g + 20); X.fill(); X.globalAlpha = 1; if (fr % 97 === 4) for (let i = 0; i < 3; i++) rc(nx + (i - 1) * 9, ny + 4 + i * 4, 2, 2, '#fff');
     X.globalAlpha = vill ? .4 : .16; rc(x0, 0, w, g + 60, '#000'); X.globalAlpha = 1; X.restore();
  };
  const bub = (s, x, y, t, sw, x0) => { const L = wrap(s, 1, Math.min(196, sw - x0 - 24)), w = Math.max(...L.map(l => l.length)) * 6 + 8, h = L.length * 11 + 5, bx = cl(x - w / 2, x0 + 3, sw - w - 3) | 0, by = Math.max(y - h, K.fent || 0) | 0; if (t < 4) return; rc(bx - 1, by - 1, w + 2, h + 2, '#1a0c03'); rc(bx, by, w, h, '#fcf8e8'); rc(cl(x - 3, bx + 3, bx + w - 8), by + h, 5, 3, '#fcf8e8'); L.forEach((l, i) => txt(l, bx + 4, by + 2 + i * 11, '#1a0c03')); };
  K.BE = 560; /* a bemutatkozó jelenet hossza képkockában */
  K.valaszt = (x, g, st, fr, sw, x0, tam, w, cx, VH) => {
    const z = 2, kx = x - 14, tx = x + 58; const rek = (al, dy) => all('kt_rek', tx, g + 4 + (dy || 0), 1.3, 0, al);
    if (st < K.BE) {
      const V = D.KHELY.valaszto, q0 = cl(st / 40, 0, 1), be = (1 - q0) * (1 - q0) * 60, ky = g - 6; all('c_kope_idle' + (fr >> 5 & 1), kx + 8, ky + 4 * z - 4, z); all('kt_rek', kx + 4 + be, g + 6, 1.7); all('kt_rek', kx + 50 + be, g + 6, 1.2);
      /* Tüsi: a kifli hegyével tépkedi a tüskéit */ const k = st % 46, h = k < 12 ? k / 12 : k < 20 ? 1 : 1 - (k - 20) / 26, tt = tx + be; all('tu_al' + (fr >> 5 & 1), tt, g + 5, 1.7, 1); { const r = A.w_kifli; X.save(); X.translate(Math.round(tt - 20 + h * 9), Math.round(g - 22 - h * 17)); X.rotate(-.6 + h * 1.5); X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2], -r[3], r[2] * 2, r[3] * 2); X.restore(); } if (k === 13) Snd.play('tupatt'); if (k > 12) { const u = k - 12; X.save(); X.translate(tt - 6 - u * 1.3, g - 46 - u * 1.7 + u * u * .11); X.rotate(u / 4); rc(-1, -6, 3, 12, '#1a0c03'); rc(0, -5, 1, 10, '#e8dcc0'); X.restore(); } for (let i = 0; i < Math.min(9, st / 46 | 0); i++) rc(tt - 34 + (i * 13) % 40, g + 5 + i % 3, 7, 1, '#e8dcc0');
      const T = [[24, 134], [142, 232], [240, 312], [320, 474]]; T.forEach(([a, b], i) => { if (st > a && st < b) bub(V[i][1], V[i][0] === 'k' ? kx + 40 : tx - 8, V[i][0] === 'k' || g - (K.fent || 0) < 150 ? g - 106 : g - 62, st - a, sw, x0); if (st === a + 2) Snd.play('gepel'); });
      if (st > 480) { const q = cl((st - 480) / 12, 0, 1), k = cl((K.BE - st) / 14, 0, 1), y = Math.max(20, g - 100) | 0; X.globalAlpha = .82 * q * k; rc(x0, y - 8, sw, 34, '#0a0604'); X.globalAlpha = q * k; rc(x0, y - 8, sw, 2, '#c4381e'); rc(x0, y + 24, sw, 2, '#c4381e'); txt('KÓPÉ & TÜSI', (x0 + sw) / 2, y - 4 - (1 - q) * 20, '#ffc64a', 2, 1, '#8c1c0c'); if (st === 481) { Snd.play('nagy'); vib(60); } X.globalAlpha = 1; } return;
    }
    if (tam) { const u = (w - 300) % 40, q = u < 23 ? u / 22 : 1 - (u - 23) / 16; if (u < 14) all('c_kope_dob', kx, g + 4 * z, z); else kop('idle' + (fr >> 5 & 1), kx, g, z, fr); gomb(kx + 34 + (cx - kx - 50) * q, g + 4, fr * .45 * (u < 23 ? 1 : -1), 1.5); if (u === 1) Snd.play('tudob'); if (u === 23) Snd.play('tuszur'); return; }
    const spc = w > 150 && w < 260, ut = w > 40 && w <= 150; let o = {}; if (ut) { const k = F((w - 41) / 36) % 3, v = (w - 41) % 36, m = k === 2 ? 18 : 13; if (v < m) o = { bgl: m - v, bgm: m, kom: k }; if (v === 1) Snd.play(k === 2 ? 'bagnagy' : 'bagutes'); }
    if (spc) { const q = ((w - 150) * 6) % ((sw - x0) * 2 - 80), bal = q > sw - x0 - 40, xx = x0 + 20 + (bal ? (sw - x0) * 2 - 80 - q : q); all('tu_fut' + (fr >> 1 & 3), xx, g + 4, 1.6, bal); all('c_kope_spec', kx, g + 4 * z, z); X.globalAlpha = .14 + .1 * sin(fr / 5); rc(x0, 0, sw, VH, '#ff1a0a'); X.globalAlpha = 1; } else { kop(w < 40 && w > 0 ? 'run' + (fr >> 3 & 3) : 'idle' + (fr >> 5 & 1), kx, g, z, fr, o); all(w < 40 && w > 0 ? 'tu_fut' + (fr >> 2 & 3) : 'tu_al' + (fr >> 5 & 1), tx - 14, g + 5, 1.6); }
  };
  /* ---- párbeszéd: két arckép; aki beszél, az él ---- */
  let most = 0; const arc = (n, x, y, z, a, besz, fr) => { if (api.E4 && api.E4.arcKesz('kope')) return api.E4.portre(n === 'pt_tusi' ? 'tusi' : 'kope', n === 'pt_tusi' ? 0 : api.szint ? api.szint() : 0, x, y, z, a, besz, fr); const r = A[n], s = n === 'pt_tusi' ? 41 : 39; let ox = 0, oy = 0; if (a === 'ki' || a === 'sz' && besz) ox = (fr & 2) - 1; else if (a === 'me') oy = -2; else if (besz) oy = fr >> 3 & 1 ? -1 : 0; X.save(); X.translate(Math.round(x), Math.round(y)); X.scale(z, z); X.beginPath(); X.rect(0, 0, 52, 52); X.clip(); const ny = besz && (fr >> 2) % 3 ? 2 : 0; X.drawImage(api.img, r[0], r[1], 52, 52, ox, oy, 52, 52);
    if (ny) { X.drawImage(api.img, r[0], r[1] + (n === 'pt_tusi' ? 36 : 31), 52, n === 'pt_tusi' ? 8 : 9, ox, oy + (n === 'pt_tusi' ? 37 : 32), 52, n === 'pt_tusi' ? 8 : 9); } const pis = fr % 190 < 7 || a === 'so' && fr % 80 < 40, E = n === 'pt_tusi' ? [[25, 28, 9, 5]] : [[17, 27, 8, 5], [29, 22, 7, 5]]; if (pis || a === 'gu') for (const [ex, ey, ew, eh] of E) { rc(ex + ox, ey + oy, ew, pis ? eh : 2, n === 'pt_tusi' ? '#b07a50' : '#c47a48'); rc(ex + ox, ey + oy + (pis ? eh - 1 : 2), ew, 1, '#1a0c06'); } X.restore(); };
  { const p0 = Mk.portre; Mk.portre = (c, x, y, z, a, besz, fr) => { if (c !== 'kope') return p0(c, x, y, z, a, besz, fr); const tu = most; if (z < 2) return arc('pt_kope', x, y, z, a, besz, fr); const a0 = X.globalAlpha; X.globalAlpha = a0 * (tu ? .8 : 1); const all0 = X.canvas.height > X.canvas.width, qx = Math.max(4, x - (all0 ? 14 : 50)); arc('pt_kope', qx, y, z, tu ? 'nn' : a, besz && !tu, fr); X.globalAlpha = a0; const tz = all0 ? 1.15 : z * .72, ux = all0 ? qx : qx + 106, uy = all0 ? y - 52 * tz - 6 : y + 104 - 52 * tz; rc(ux - 2, uy - 2, 52 * tz + 4, 52 * tz + 4, tu ? '#ffd84a' : '#1a0c03'); X.globalAlpha = a0 * (tu ? 1 : .8); arc('pt_tusi', ux, uy, tz, tu ? a : 'nn', besz && tu, fr); X.globalAlpha = a0; }; }
  { const q0 = Mk.parb; Mk.parb = (c, ...q) => { most = c.ch === 'kope' && c.tu ? 1 : 0; q0(c, ...q); most = 0; }; }
  { const l0 = Mk.leir; Mk.leir = (c, t, VW, VH, fr, o) => { if (c.fx === 'potlek') { const q = Math.min(1, t / 14), w = Math.min(VW - 20, 210), x = (VW - w) / 2, y = -40 + q * (o.by * .32 + 40); rc(x - 1, y - 1, w + 2, 42, '#1a0c03'); rc(x, y, w, 40, fr & 16 ? '#c42a1a' : '#8c1010'); rc(x + 3, y + 3, w - 6, 34, '#1c1210'); txt('ÉRTESÍTÉS', VW / 2, y + 5, '#ffd84a', 1, 1); txt('VEZETŐI PÓTLÉK VESZÉLYBEN!', VW / 2, y + 20, fr & 8 ? '#ff7a5a' : '#fff', 1, 1); if (t === 6) { Snd.play('pling'); } if (t === 16) { Snd.play('sziren'); vib([60, 40, 60]); } return; }
    if (c.fx === 'kimaszik') { const x = VW / 2, g = o.by - 10, q = cl((t - 14) / 60, 0, 1); X.save(); X.beginPath(); X.rect(0, 0, VW, g - 22 + (q > .9 ? 40 : 0)); X.clip(); all('tu_' + (t >> 3 & 1 ? 'fut1' : 'mer'), x, g + 34 - Math.min(1, q * 1.3) * 48, 2); X.restore(); all('kt_rek', x, g + (t >> 2 & 1 && q < 1 ? -1 : 0), 2); if (t === 16) Snd.play('tupatt'); return; } l0(c, t, VW, VH, fr, o); }; }
  /* a hálózati értekezleten ők kapják az utolsó, közös képet */
  K.ertek = (x, g, t, w, fr) => { const k = F(t / 30) % 3, v = t % 30, m = k === 2 ? 18 : 13; kop('idle0', x - 16, g, 1.5, fr, v < m ? { bgl: m - v, bgm: m, kom: k } : {}); all('tu_fut' + (fr >> 2 & 3), x + 44 + sin(t / 11) * 14, g + 3, 1.4, cos(t / 11) < 0); };
  /* a Tüsi gomb képe */
  K.gomb = cv => { const q = cv.getContext('2d'), r = A.tu_gomb; q.clearRect(0, 0, 46, 40); q.imageSmoothingEnabled = false; q.fillStyle = '#d8c8a0'; q.fillRect(6, 1, 34, 25); q.fillRect(5, 2, 36, 23); q.drawImage(api.img, r[0], r[1], r[2], r[3], 8, 0, 31, 27); [['#1a0c03', 1], ['#fcf8e8', 0]].forEach(([c, d]) => { const f = api.font(c); [...'TÜSI'].forEach((b, i) => q.drawImage(f, FONTCH.indexOf(b) * 6, 0, 5, 10, 11 + i * 6 + d, 29 + d, 5, 10)); }); };
  return K;
};
})(typeof window !== 'undefined' ? window : globalThis);
