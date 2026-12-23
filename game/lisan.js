/* 9.3 – LISAN AL-BEJGLIB, a bejgli messiása (képesség, előrelátás, szövegek, látvány) */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, { T, dmg, hit, rnd } = C, L = C.LEG, ev = (S, ...a) => S.ev.push(a);
const lehet = (S, e) => !e.dead && !(e.hid > 1) && !(e.tars > 0) && (e.ai === undefined || e.ai === S.ar), bev = e => /^(init|intro|roar|fake)$/.test(e.st || ''), sg = v => v < 0 ? -1 : 1;
C.CHR.lisan = { hp: 195, v: 2.05, at: 1.3, df: .74 };
const MOND = { plusz: 'A PRÓFÉCIA NEGYVENET ÍGÉRT. AZ ÜZEM SZÁZHÚSZAT KÜLDÖTT.', hiany: 'LÁTOM A KENYERET. EGY MÁSIK ÜZLETBEN.', rekesz: 'EZ A CIVILIZÁCIÓ MÁR AKKOR ITT VOLT, AMIKOR AZ ELSŐ SOFŐR MEGÍGÉRTE, HOGY HOLNAP ELVISZI.', ber: 'A NÉP ÖRVEND. A TULAJDONOS ÚJRASZÁMOLTATJA A LÉTSZÁMOT.' };
const mond = (S, k) => { S.lmond = { t: 80, k }; };
L.lisan = {
  /* pörgő bejgliszelet, átmegy az első ellenfélen */
  cd: 1, lo(S, b) { b.bj = 1; b.pc = 1; b.s = b.w = b.h = 15; b.y -= 3; b.d *= 1.05; b.l = Math.min(b.l, 66); },
  /* a máknak áramolnia kell: 8 másodperc az óriási mákos bejgli hátán */
  spec(S, h) { S.spc = { l: 480, m: 480 }; S.bejg = 480; S.makv = S.makv || []; h.inv = Math.max(h.inv, 20); ev(S, 'bejg', h.x + 6, h.y + h.h); },
  tick(S, h, l) {
    S.fast = Math.max(S.fast, 3); h.inv = Math.max(h.inv, 2); if (Math.abs(h.vx) > .6) C.moveX(S, h, sg(h.vx) * .9);
    const B = { x: h.x - 38, y: h.y - 30, w: 88, h: 62 };
    if (l % 8 === 0) { for (const e of S.en) if (lehet(S, e) && !bev(e) && hit(B, e)) { if (e.ai === undefined) { dmg(S, e, 34, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); if (!e.dead) { C.moveX(S, e, sg(e.x + e.w / 2 - h.x - 6) * 16); e.vy = -3.4; e.g = 0; } } else if (!(e.bjt > S.t)) { e.bjt = S.t + 60; dmg(S, e, 52, e.x + e.w / 2, e.y + 10, { nocrit: 1 }); ev(S, 'bejgut', e.x + e.w / 2, e.y + e.h / 2); } }
      for (const o of S.ob.slice()) if (!o.dead && hit(B, o)) C.obDmg(S, o, 400); S.pr = S.pr.filter(p => !hit(B, { x: p.x, y: p.y, w: p.w || 8, h: p.h || 8 })); }
    if (l % 7 === 0 && Math.abs(h.vx) > .6) S.makv.push({ x: h.x + 6 - sg(h.vx) * 34, y: h.y + h.h - 14, l: 100 });
    if (l % 48 === 0) ev(S, 'dubor', h.x + 6, h.y + h.h);
  },
  /* az előrelátó: pályánként egyszer kikerüli a halálos találatot */
  fel(S, es) { if (es || S.josf) return 0; S.josf = 1; S.hp = Math.max(1, Math.round(S.mhp * .3)); S.h.inv = 170; S.h.stun = 0; S.pr.length = 0; ev(S, 'joslat', S.h.x + 6, S.h.y); return 1; },
  allando(S, h) {
    S.bejg = S.spc && S.bejg > 0 ? S.bejg - 1 : 0;
    if (S.makv) { for (const m of S.makv) { m.l--; if (m.l % 14 === 0) for (const e of S.en) if (lehet(S, e) && !bev(e) && Math.abs(e.x + e.w / 2 - m.x) < 24 && Math.abs(e.y + e.h - 12 - m.y) < 40) dmg(S, e, e.ai === undefined ? 7 : 2, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); } S.makv = S.makv.filter(m => m.l > 0); }
    /* a helyzethez illő megszólalások */
    if (S.hy !== S.lhy) { S.lhy = S.hy; if (S.hy) { const k = S.lastH; if (k === 'plusz') mond(S, 'plusz'); else if (/^(nemjott|hiany|rossz)$/.test(k)) mond(S, 'hiany'); else if (k === 'rekesz') mond(S, 'rekesz'); } }
    if (!S.lrek && S.t % 20 === 0 && S.ar < 0) { let n = 0; for (const o of S.ob) if (!o.dead && /^(rek|rekt|rfal|rhal|roszl)$/.test(o.k) && Math.abs(o.x + o.w / 2 - h.x) < 120) n++; if (n >= 3) { S.lrek = 1; mond(S, 'rekesz'); } }
    if (S.lmond && --S.lmond.t <= 0) { ev(S, 'say', h.x + 6, h.y - 8, MOND[S.lmond.k]); S.lmond = null; }
  }
};
{ const re = C.uzRe, be = C.uzInit, nul = S => { S.bejg = 0; S.makv = []; S.lmond = null; }; C.uzRe = S => { re(S); nul(S); }; C.uzInit = (S, d, o) => { S.josf = S.lrek = 0; S.lhy = null; nul(S); be(S, d, o); }; }
/* ================= SZÖVEGEK ================= */
D.CHAR.lisan = { leg: 5, n: 'LISAN AL-BEJGLIB', t: 'A BEJGLI MESSIÁSA', bs: 'MITIKUS', c: '#a8541c', q: '"A KIVÁLASZTOTT, AKINEK NEM REPED MEG A BEJGLI."', st: [['SEBESSÉG', 4], ['TÁMADÁS', 5], ['VÉDELEM', 4], ['JÖVŐBELÁTÁS', 5], ['TÖLTELÉK', 5, '100%'], ['REPEDÉS', 0, '0%'], ['ÁT NEM VETT ELŐRENDELÉS', -1, '47 DB'], ['SELEJTBE VETETT HIT', -1, 'MEGINGATHATATLAN']],
  ta: 'PÖRGŐ BEJGLISZELET, ÁTMEGY AZ ELLENFÉLEN', sp: 'A MÁKNAK ÁRAMOLNIA KELL!', sd: '8 MP AZ ÓRIÁSI MÁKOS BEJGLI HÁTÁN: LETAROL MINDENKIT, ÁTTÖRI A REKESZFALAKAT, MÁKVIHART HAGY MAGA UTÁN, A FŐELLENSÉGET MÁSODPERCENKÉNT SEBZI', say: 'ELJÖTT DECEMBER 23. 12:00. AZ ELŐRENDELÉSEK FELSZABADULTAK.', pa: 'AZ ELŐRELÁTÓ: KÉK MÁKSZEMEK MUTATJÁK, HOVÁ ÉRKEZIK 1,5 MP MÚLVA A TÁMADÁS. PÁLYÁNKÉNT EGYSZER KIKERÜLI A HALÁLOS TALÁLATOT', rel: 'A VISSZAIGAZOLATLAN PRÓFÉCIA', win: 'AZ ELŐRENDELÉSEK FELSZABADULTAK.', lose: 'A TESTEM MEGHALT. AZ R_KEEPER SZERINT MÉG DOLGOZOM.' };
const SUGJAK = 'LISAN AL-BEJGLIB... Ő AZ, AKI VISSZAIGAZOLÁS NÉLKÜL IS TUDJA, MIT RENDELTÜNK.';
D.CHK = D.CHK.concat('lisan'); D.UJ9.push('lisan'); D.KATEG.find(q => q[0] === 'BIRODALOM')[1].push('lisan'); D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('LISAN AL-BEJGLIB');
D.PARB.lisan = {
  b_sanyi: [[1, 'AZT MONDJÁK, LÁTOD A JÖVŐT.', 'nn', 'nn', 0], [0, 'IGEN.', 'nn', 'nn', 0], [1, 'AKKOR TUDTAD, HOGY JÖVÖK TIZENKÉT DIÓSÉRT.', 'gu', 'nn', 0], [0, 'TUDTAM.', 'nn', 'me', 0], [1, 'ÉS AKKOR MIÉRT NEM TETTÉL FÉLRE?', 'ki', 'nn', 0], [0, 'TE IS TUDTAD, BAZMEG.', 'sz', 'iz', 1]],
  b_balint: [[1, 'HÁNY LEHETSÉGES JÖVŐT LÁTTÁL?', 'ke', 'nn', 0], [0, 'TIZENNÉGYMILLIÓT.', 'nn', 'me', 0], [1, 'HÁNYBAN NINCS KARÁCSONYI SELEJT?', 'ke', 'nn', 0], [0, 'EGYBEN.', 'nn', 'nn', 0], [1, 'MIT CSINÁLTUNK MÁSKÉPP?', 'gu', 'nn', 0], [0, 'LEÉGETT AZ ÜZEM.', 'nn', 'iz', 1]],
  b_los: [[1, 'A NAPI VEZETŐI BESZÁMOLÓ MÉG NEM ÉRKEZETT MEG.', 'sz', 'nn', 0], [0, 'LÁTTAM AZ EMBERISÉG PUSZTULÁSÁT.', 'nn', 'nn', 0], [1, 'ÉS A BEJGLIFORGALOM?', 'nn', 'nn', 0], [0, 'MINDENKI MEGHALT.', 'nn', 'nn', 0], [1, 'CSAK SZÁMOT KÉREK.', 'sz', 'iz', 1]]
};
D.KTAL.lisan = [['sheriff', [[1, 'RAJTA KAPLAK MÉG!', 'ki', 'nn', 0], [0, 'TUDOM. DECEMBER 27-ÉN, 9:43-KOR.', 'nn', 'me', 0], [1, 'MIN?', 'ke', 'nn', 0], [0, 'EZT MÉG ÉN IS KURVÁRA VÁROM.', 'gu', 'me', 1]]]];
D.BESZ.lisan = [MOND.plusz, MOND.hiany, MOND.rekesz, MOND.ber, 'EZT A JÖVŐT MÁR LÁTTAM. EBBEN IS NEKEM KELL BEUGRANOM.'];
for (const c of ['sztal', 'mao', 'lisan']) D.CHAR[c].be = D.BESZ[c];
D.HARC.lisan = ['EZT A JÖVŐT MÁR LÁTTAM. EBBEN IS NEKEM KELL BEUGRANOM.', 'A MÁKNAK ÁRAMOLNIA KELL!', 'LÁTOM A KENYERET. EGY MÁSIK ÜZLETBEN.', 'A KIVÁLASZTOTT, AKINEK NEM REPED MEG A BEJGLI.', MOND.plusz];
D.ERTEK.push(['lisan', 'MÁR LÁTTA AZ EGÉSZET', 'k9']);
/* ================= LÁTVÁNY ================= */
{ const u0 = G.UJBIR; G.UJBIR = () => { u0(); kep0(); }; }
function kep0() {
  if (G.LISK) return; G.LISK = 1; const k0 = G.KiegKep;
  G.KiegKep = api => {
    const K = k0(api), { X, A, txt, wrap, P, COL, Lg, Mk, Bk, Snd, vib } = api, W = 'lisan', sin = Math.sin, cos = Math.cos, PI = Math.PI, cl = (v, a, b) => Math.max(a, Math.min(b, v)); let glc = '', akt = null, bst = 0, sx1 = 0;
    const rc = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }, korr = (x, y, a, c) => { X.fillStyle = c; X.beginPath(); X.arc(Math.round(x), Math.round(y), Math.max(0, a), 0, 7); X.fill(); }, sok = (Q, c) => { X.fillStyle = c; X.beginPath(); Q.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.fill(); };
    const kep = (n, x, y, z, rot) => { const r = A[n]; X.save(); X.translate(Math.round(x), Math.round(y)); if (rot) X.rotate(rot); X.scale(z, z); X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3] >> 1, r[2], r[3]); X.restore(); };
    const all = (n, x, y, z, fl, m) => { const r = A[n], h = r[3] * (m === undefined ? 1 : m); if (h < 1) return; X.save(); X.translate(Math.round(x), Math.round(y - h * z)); if (fl) X.scale(-1, 1); X.drawImage(api.img, r[0], r[1], r[2], h, Math.round(-r[2] * z / 2), 0, r[2] * z, h * z); X.restore(); };
    const mak = (x, y, a, fr) => { X.save(); X.globalAlpha = a * .22; korr(x, y, 9 + sin(fr / 6 + x) * 1.5, '#3a9aff'); X.globalAlpha = a; for (let i = 0; i < 4; i++) { const u = i * 1.7 + x; korr(x + cos(u) * 5, y + sin(u) * 4, 1.8, '#0c2a6a'); rc(x + cos(u) * 5 - 1, y + sin(u) * 4 - 1, 2, 2, fr + i * 5 & 8 ? '#9ae0ff' : '#4ab0ff'); } X.restore(); };
    /* az óriásbejgli és rajta a lovas */
    K.bejgli = (S, x, y, fr) => { const h = S.h, fel = cl((480 - S.bejg) / 18, 0, 1), le = cl(S.bejg / 14, 0, 1), f = Math.floor(h.x / 11) & 3, m = fel * le, bo = Math.abs(h.vx) > .5 ? Math.abs(sin(fr / 4)) * 2 : 0; X.save(); if (S.bejg < 90 && fr & 4) X.globalAlpha = .65;
      Bk.Kz.rajz({ c: W, po: 'fall', gun: Bk.gun(W, S.wp) || 'g_' + C.WP[S.wp].k, x: x - h.d * 4, y: y - 27 * m - bo, d: h.d, sh: h.sh, aa: S.aa, osl: S.osl, muz: S.muz, fr }); if (S.muz > 0) S.muz--; all('u9_rud' + (h.d > 0 ? f : 3 - f), x, y + 4 - bo, 1, h.d < 0, m); X.restore();
      if (h.g && Math.abs(h.vx) > .5) for (let i = 0; i < 2; i++) P(h.x + 6 - h.d * (24 + Math.random() * 20), h.y + 26, -h.d * (1 + Math.random() * 2), -Math.random() * 2, ['#f4dcb0', '#e0a860', '#2a222a'][Math.random() * 3 | 0], 26, .05, 4); };
    { const g = Lg.gun; Lg.gun = (c, w) => c === W ? w ? 0 : 'u9_bejg' : g(c, w); const n = Bk.nev; Bk.nev = (c, w) => c === W && !w ? 'BEJGLISZELET' : n(c, w); const b = Bk.gun; Bk.gun = (c, w, lo) => c === W ? w ? 0 : 'g_bejg' : b(c, w, lo); Bk.PROB.lisan = { bj: 1 }; }
    const o = {}; for (const f of ['hatul', 'kor', 'belep', 'lo']) o[f] = Lg[f];
    Lg.hatul = (c, x, y, z, fr) => { if (c !== W) return o.hatul(c, x, y, z, fr); X.save(); X.globalAlpha = .1 + .02 * sin(fr / 16); korr(x, y - 30 * z, 27 * z, '#ffb04a'); X.restore(); };
    Lg.kor = (c, x, y, z, fr, el) => { if (c !== W) return o.kor(c, x, y, z, fr, el); if (!el) return; if (z > 1 && bst > 58 && bst < 205) { const q = Math.min(1, (bst - 58) / 12, (205 - bst) / 14); X.globalAlpha = q; wrap(SUGJAK, 1, sx1 - x - 34).forEach((t, i) => { if (bst > 58 + i * 9) txt(t, sx1 - 6, y - 106 + i * 12, i ? '#fff6dc' : '#9ae0ff', 1, 2, COL.ou); }); X.globalAlpha = 1; } X.save(); for (let i = 0; i < 4; i++) { const u = (fr + i * 31) % 124; X.globalAlpha = .7 * (1 - u / 124); rc(x + sin(i * 2.4 + u / 15) * 20 * z, y - (8 + u * .4) * z, z, z, i & 1 ? '#4ab0ff' : '#2a222a'); } X.restore(); };
    /* belépő: megremeg a föld, a lisztből kitör a bejgli, hátán a kiválasztottal */
    Lg.belep = (c, x, y, st, fr, VH) => { if (c !== W) return o.belep(c, x, y, st, fr, VH); bst = st; if (st === 4) Snd.play('dubor9'); if (st === 40) { Snd.play('nagy'); vib(50); } const u = cl((st - 34) / 26, 0, 1), e = 1 - (1 - u) * (1 - u), ki = cl((st - 150) / 40, 0, 1), re = st < 40 ? (st & 2 ? 1 : -1) : 0;
      if (st < 200) { const bx = x + 4 + ki * 260, h = A.u9_rud0; if (e > 0) all('u9_rud' + (st >> 3 & 3), bx, y + 4, 1.3, 0, e); for (let i = 0; i < 9; i++) { const q = (st * 1.6 + i * 17) % 60; if (st < 80 || ki > 0) { X.globalAlpha = .7 * (1 - q / 60); korr(bx + (i - 4) * 13 + re, y - q * .7, 4 + q / 9, i & 1 ? '#fff0d0' : '#e8c890'); X.globalAlpha = 1; } } return [-20 * e * (1 - ki) + re, cl((st - 38) / 12, 0, 1)]; } return [0, 1]; };
    Lg.lo = (b, x, y, fr) => { const c9 = b.l9 === 1 ? glc : b.l9; if (b.l9 && c9 === W) { X.save(); X.globalAlpha = .35; korr(x, y, 12 + (fr & 2), '#3a9aff'); X.globalAlpha = 1; for (let i = 3; i > 0; i--) korr(x - sg(b.vx || 1) * i * 7, y + sin(fr / 4 + i) * 3, 4.5 - i, i & 1 ? '#4ab0ff' : '#0c2a6a'); korr(x, y, 8, '#0a1430'); korr(x, y, 6.4, '#1a3a7a'); for (let i = 0; i < 6; i++) { const a = i * 1.05 + fr / 7; rc(x + cos(a) * 4 - 1, y + sin(a) * 4 - 1, 2, 2, i & 1 ? '#9ae0ff' : '#4ab0ff'); } X.restore(); return 1; } if (b.bj) { kep('u9_bejg', x, y, .95, fr / 4 * (b.vx < 0 ? -1 : 1)); return 1; } return o.lo(b, x, y, fr); };
    { const p0 = Mk.portre, q = [25, 6, 29, 12]; Mk.portre = (c, x, y, z, a, besz, fr) => { if (c !== W) return p0(c, x, y, z, a, besz, fr); const r = A.pt_lisan; let ox = 0, oy = 0; if (a === 'ki') ox = (fr & 2) - 1; else if (a === 'me') oy = -2; else if (a === 'so') oy = 1; else if (besz) oy = fr >> 3 & 1 ? -1 : 0; X.save(); X.translate(Math.round(x), Math.round(y)); X.scale(z, z); X.beginPath(); X.rect(0, 0, 52, 52); X.clip(); X.drawImage(api.img, r[0], r[1], 52, 52, ox, oy, 52, 52); if (besz && (fr >> 2) % 3) X.drawImage(api.img, r[0] + q[2], r[1] + q[0], q[3], q[1], q[2] + ox, q[0] + oy + 1, q[3], q[1]); if (fr % 260 < 50) { X.globalAlpha = .8 * sin(fr % 260 / 50 * PI); rc(32 + ox, 16 + oy, 4, 2, '#4ab8ff'); } X.restore(); }; }
    /* színpad: lisztsivatag, narancssárga bolygó, távoli kemencék, térdelő pékek */
    { const s0 = Bk.szinpad; Bk.szinpad = (c, x0, x1, g, fr) => {
      if (c !== W) return s0(c, x0, x1, g, fr); const w = x1 - x0, m = (x0 + x1) / 2; sx1 = x1; X.save(); X.beginPath(); X.rect(x0, 0, w, g + 60); X.clip(); ['#4a1a1e', '#6e2820', '#943a20', '#b85424', '#d8782e', '#eca04a'].forEach((k, i) => rc(x0, g * i / 6, w, g / 6 + 1, k));
      const R = Math.min(62, w * .3), bx = m + w * .16, by = g - 78; X.globalAlpha = .25; korr(bx, by, R + 7, '#ffd890'); X.globalAlpha = 1; korr(bx, by, R, '#f0a040'); korr(bx - R * .12, by - R * .1, R * .84, '#f8b858'); for (const [a, b, r, k] of [[-.4, -.3, .16, '#e89a40'], [.2, -.5, .1, '#e08a34'], [.35, .1, .2, '#e08a34'], [-.2, .35, .13, '#e89a40'], [-.55, .15, .08, '#e08a34']]) korr(bx + a * R, by + b * R, r * R, k);
      const dune = (h, a, f, k, k2) => { for (let i = 0; i < w; i += 2) { const y = g - h - sin((i + f) / a) * h * .32 - sin((i + f) / a * 2.3) * h * .12; rc(x0 + i, y, 2, g - y, k); rc(x0 + i, y, 2, 2, k2); } }; dune(40, 47, 20, '#b8662c', '#d88a44');
      for (const s of [.12, .3, .88]) { const x = x0 + w * s, y = g - 34; rc(x - 9, y - 14, 18, 16, '#5a2c1c'); korr(x, y - 14, 9, '#5a2c1c'); rc(x + 3, y - 32, 4, 12, '#4a2016'); korr(x, y - 6, 5, fr >> 3 & 1 ? '#ffd84a' : '#ff9a2a'); rc(x - 5, y - 5, 10, 6, '#ff9a2a'); const u = (fr * .3 + s * 90) % 40; X.globalAlpha = .5 * (1 - u / 40); korr(x + 5 + u * .3, y - 34 - u * .5, 2 + u / 10, '#f4d0a0'); X.globalAlpha = 1; }
      dune(22, 33, 60, '#d89a54', '#f0c080');
      for (let i = 0; i < 6; i++) { const x = x0 + w * [.06, .17, .27, .75, .86, .96][i], y = g + 2, d = i < 3 ? 1 : -1, b = sin(fr / 26 + i) * 1.5; X.save(); X.translate(Math.round(x), Math.round(y + b * .3)); X.scale(d, 1); rc(-8, -7, 15, 7, '#7a6a5a'); sok([[-8, -6], [-6, -18 + b], [3, -20 + b], [7, -8], [6, 0], [-8, 0]], '#f4ecdc'); korr(5, -21 + b, 4, '#d8a070'); rc(1, -30 + b, 8, 7, '#fff'); korr(5, -30 + b, 5, '#fff'); rc(5, -14 + b, 7, 3, '#d8a070'); X.restore(); }
      rc(x0, g, w, 60, '#e8b46c'); rc(x0, g, w, 2, '#fbe0ac'); for (let i = 0; i < 26; i++) { const q = (i * 67 + fr * (1 + i % 3)) % (w + 40) - 20; X.globalAlpha = .5; rc(x0 + q, g - 60 + (i * 41) % 90, 3 + i % 4, 1, i % 4 ? '#fff0d0' : '#2a222a'); X.globalAlpha = 1; } X.restore(); }; }
    { const e0 = K.esem; K.esem = (k, a, b, c, d, f, O) => { switch (k) {
      case 'bejg': Snd.play('dubor9'); Snd.play('mak9'); O.shake(12); vib(60); for (let i = 0; i < 26; i++) P(a + (Math.random() - .5) * 70, b, (Math.random() - .5) * 4, -1 - Math.random() * 5, i % 3 ? '#f4dcb0' : '#2a222a', 36, .15, 5); break;
      case 'dubor': Snd.play('dubor9'); O.shake(4); vib(18); break;
      case 'bejgut': Snd.play('rekt'); for (let i = 0; i < 12; i++) P(a, b, (Math.random() - .5) * 6, (Math.random() - .7) * 5, i & 1 ? '#2a222a' : '#f0b050', 26, .12, 4); break;
      case 'joslat': Snd.play('feltam9') ; O.flash(16, '#3a9aff'); O.shake(8); O.banner({ l: wrap('EZT A JÖVŐT MÁR LÁTTAM.', 2), v: 'EBBEN IS NEKEM KELL BEUGRANOM.', c: '#8ad4ff', t: 0, g: 1 }); for (let i = 0; i < 30; i++) { const u = i / 30 * 6.283; P(a, b + 10, cos(u) * 3.4, sin(u) * 3.4, i & 1 ? '#4ab0ff' : '#0c2a6a', 34, 0, 3); } break;
      case 'event': if (glc === W && akt && /MINIMÁLBÉR|BÉRMINIMUM/.test(a)) akt.lmond = { t: 80, k: 'ber' }; break;
    } return e0(k, a, b, c, d, f, O); }; }
    { const j0 = K.jelzok; K.jelzok = (S, chip) => { j0(S, chip); if (S.bejg > 0) chip('ÓRIÁSBEJGLI ' + Math.ceil(S.bejg / 60), '#ffc070'); }; }
    /* előrelátás: a pálya másolata 90 lépéssel előbbre jár; ahol ott veszély van, ott most kék mákszem világít */
    let jo = null, jel = new Map(), nem = typeof structuredClone !== 'function';
    const josol = S => {
      for (const [k, v] of jel) if (v.t < S.t || v.t > S.t + 140) jel.delete(k); if (nem || S.mode !== 'play' || S.inFake || S.bejg > 0) { jo = null; if (S.mode !== 'play') jel.clear(); return; }
      if (!jo || jo.e !== S || jo.v || jo.s.t <= S.t) { if (!S.pr.length && !S.en.some(e => e.on && !e.dead && Math.abs(e.x - S.h.x) < 330)) { jo = null; return; } try { const ev0 = S.ev; S.ev = []; const c = structuredClone(S); S.ev = ev0; jo = { e: S, s: c, v: 0 }; } catch (x) { nem = true; jo = null; return; } }
      try { const c = jo.s, h = S.h; for (let i = 0; i < 5; i++) { c.h.inv = 1e6; c.ev.length = 0; C.step(c, {}); if (c.mode !== 'play' || c.t > S.t + 95) { jo.v = 1; break; } if (c.t % 5) continue; const be = (x, y, r) => { if (Math.abs(x - h.x) < 190 && y > h.y - 34 && y < h.y + 44) jel.set((x / 14 | 0) + '|' + (y / 14 | 0), { x, y, t: c.t }); }; for (const p of c.pr) be(p.x + (p.w || 8) / 2, p.y + (p.h || 8) / 2); for (const e of c.en) if (!e.dead && e.ai !== undefined && e.ai === c.ar && (Math.abs(e.vx) > 2 || e.vy > 4)) be(e.x + e.w / 2, e.y + e.h - 5); } } catch (x) { nem = true; jo = null; }
    };
    { const v0 = Mk.vilag; let ut = -1; Mk.vilag = (S, cx, cy, VW, VH, fr, ...q) => { glc = S.ch; akt = S; v0(S, cx, cy, VW, VH, fr, ...q); if (S.ch !== W) { jo = null; return; }
      for (const m of S.makv || []) { const a = Math.min(1, m.l / 40), x = m.x - cx, y = m.y - cy; X.globalAlpha = a * .32; korr(x + sin(fr / 9 + m.x) * 3, y, 13, '#3a3040'); korr(x - 8, y - 9 + sin(fr / 7 + m.x) * 3, 9, '#5a4a5a'); X.globalAlpha = a * .9; for (let i = 0; i < 4; i++) { const u = fr / 8 + i * 1.6 + m.x; rc(x + cos(u) * (7 + i * 3), y - 6 + sin(u * 1.3) * 11, 2, 2, i & 1 ? '#120e16' : '#e8b060'); } X.globalAlpha = 1; }
      if (S.t !== ut) { ut = S.t; josol(S); } for (const v of jel.values()) mak(v.x - cx, v.y - cy, cl(1.15 - (v.t - S.t) / 130, .35, 1), fr); }; }
    return K;
  };
}
})(typeof window !== 'undefined' ? window : globalThis);
