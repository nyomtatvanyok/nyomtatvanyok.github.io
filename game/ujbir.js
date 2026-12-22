/* 9.2 – A BIRODALOM ÚJ VEZÉREI: Joszif Sztálinzer és Mao Kelt-Tung (képességek, szövegek, látvány) */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, { T, H, EN, dmg, hit, rnd, groundY } = C, L = C.LEG, F = Math.floor, ev = (S, ...a) => S.ev.push(a);
const foe = (S, e) => e.ai !== undefined && e.ai === S.ar, lehet = (S, e) => !e.dead && !(e.hid > 1) && !(e.tars > 0) && (e.ai === undefined || e.ai === S.ar), near = (S, e, r) => Math.abs(e.x + e.w / 2 - S.h.x - 6) < r, bev = e => /^(init|intro|roar|fake)$/.test(e.st || '');
/* ================= 26. JOSZIF SZTÁLINZER ================= */
C.CHR.sztal = { hp: 200, v: 1.72, at: 1.22, df: .74 };
L.sztal = {
  cd: 1.1, lo(S, b) { b.lz = 1; b.s = b.w = b.h = 15; b.y -= 3; b.kb = 12; b.d *= 1.12; b.l = 70; },
  /* ötéves sütési terv: 15 másodpercig hatszoros termelés, linzereső, zászlók a földből */
  spec(S, h) { S.spc = { l: 900, m: 900 }; S.terv = 900; S.zasz = []; for (let i = 0; i < 5; i++) { const x = h.x + 6 + (i - 2) * 62 + 14, y = groundY(S, x, Math.max(32, h.y - 40)); if (y) S.zasz.push({ x, y, t: -i * 7 }); } ev(S, 'terv', h.x + 6, h.y); },
  tick(S, h, l) {
    if (l % 3 === 0) { const R = S.en.filter(e => lehet(S, e) && near(S, e, 240)), q = R.length && l % 2 === 0 ? R[F(rnd(S) * R.length)] : 0, x = q ? q.x + q.w / 2 + (rnd(S) - .5) * 26 : h.x + 6 + (rnd(S) - .5) * 420, y0 = h.y - 170, le = Math.ceil((h.y + 30 - y0) / 6.4); S.bl.push({ i: 0, lz: 1, eso: 1, q9: 1, mg: 1, gh: 1, x: x - 7, y: y0, vx: (rnd(S) - .5) * .5, vy: 6.4, g: 0, s: 14, w: 14, h: 14, l: le, d: 8, ht: [] }); }
    if (l % 45 === 0) S.it.push({ k: 'gkifli', x: h.x + 6 + (rnd(S) - .5) * 60, y: h.y + 6 });
  },
  ol(S, e) { if (S.terv > 0) for (let i = 0; i < 5; i++) S.it.push({ k: 'gkifli', x: e.x + e.w / 2 + (i - 2) * 11, y: Math.min(e.y + e.h - 9, H * T - 50) }); },
  /* statisztikai korrekció: pályánként egyszer a bukott célkitűzés is teljesül */
  allando(S, h) {
    if (S.terv > 0) S.terv = S.spc ? S.terv - 1 : 0; if (S.zasz) { for (const z of S.zasz) z.t++; if (!S.terv) S.zasz = S.zasz.filter(z => (z.v = (z.v || 0) + 1) < 24); if (!S.zasz.length) S.zasz = null; }
    if (S.stat) return; const ok = () => { S.stat = 1; ev(S, 'stat', h.x + 6, h.y); };
    if (S.q && S.q.t <= 3) { for (const i of S.q.it) i.got = 1; S.q.t = 60; ok(); } else if (S.hy && S.hy.t > 0 && S.hy.t <= 3 && C.hyVege) { ok(); C.hyVege(S, 1); } else if (S.o.timer && S.cnt > 0 && S.cnt <= 3 && S.ar < 0 && S.needs.some(q => !q.got)) { S.cnt = 3600; ok(); }
  }
};
/* ================= 27. MAO KELT-TUNG ================= */
C.CHR.mao = { hp: 185, v: 1.74, at: 1.22, df: .74 };
const ROB = 40, durr = (S, x, y, d, r) => { ev(S, 'keltrob', x, y, r); if (S.ob.length) C.obBoom(S, x, y, r, d); for (const e of S.en) if (lehet(S, e) && Math.hypot(Math.max(e.x - x, 0, x - e.x - e.w), Math.max(e.y - y, 0, y - e.y - e.h)) < r) dmg(S, e, d, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); };
L.mao = {
  /* a tésztagolyó rátapad, kel, lassít, aztán felrobban */
  cd: 1.2, lo(S, b) { b.kt = 1; b.vp = 1; b.g = .05; b.vy -= .7; b.s = b.w = b.h = 14; b.y -= 3; b.d *= .55; b.l = 76; },
  pat(S, b, e) { b.l = 0; if (e.dead) { durr(S, b.x + 7, b.y + 7, 12, ROB); return; } if (e.kelt > 0) e.keltn = Math.min(4, e.keltn + 1); else { e.kelt = 72; e.keltn = 1; e.kx = undefined; } ev(S, 'ragad', b.x + 6, b.y + 6); },
  spec(S, h) {
    S.spc = { l: 600, m: 600 }; S.dagad = 600; S.pr.length = 0; ev(S, 'elore', h.x + 6, h.y);
    /* minden közeli, még fel nem vett pékáru háromszor annyi */
    const N = S.it.filter(i => !i.got && !i.x3 && !/^(arany|cipo|heart|w_)/.test(i.k) && Math.abs(i.x - h.x) < 520); for (const i of N) { i.x3 = 1; for (const d of [-9, 9]) S.it.push(Object.assign({}, i, { x: i.x + d, y: i.y - 7, got: 0 })); }
    for (const e of S.en) if (lehet(S, e) && near(S, e, 300)) temet(S, e, 1);
    for (const o of S.ob.slice()) if (!o.dead && Math.abs(o.x + o.w / 2 - h.x) < 300) C.obDmg(S, o, 400);
  },
  tick(S, h, l) { S.hp = l % 60 === 0 ? Math.min(S.mhp, S.hp + 2) : S.hp; if (l % 10 === 0) for (const e of S.en) { if (foe(S, e) && !bev(e)) { e.frz = Math.max(e.frz || 0, Math.min(l, 14)); e.ragt = 14; } } if (l % 75 === 0 && l < 600) for (const e of S.en) if (e.ai === undefined && lehet(S, e) && near(S, e, 260)) temet(S, e, 0); },
  allando(S, h) {
    if (S.dagad > 0) S.dagad = S.spc ? S.dagad - 1 : 0; if (S.kolt > 0 && S.t % 40 === 0) { ev(S, 'kollekt', h.x + 6, h.y - 24, S.kolt); S.kolt = 0; }
    for (const e of S.en) {
      if (e.dead) { e.kelt = 0; continue; } if (e.ragt > 0) e.ragt--; if (e.tem > 0) e.tem--;
      if (e.kelt > 0) { if (e.ai === undefined) { if (e.kx !== undefined && Math.abs(e.x - e.kx) < 4) e.x = e.kx + (e.x - e.kx) * .45; e.kx = e.x; } if (--e.kelt === 0) { const n = e.keltn; e.kx = undefined; durr(S, e.x + e.w / 2, e.y + e.h / 2, 13 + n * 9, ROB + n * 6); } }
      /* kollektivizálás: aki a közelbe ér, attól a kifli közös tulajdonba kerül */
      if (!e.koll && e.ai === undefined && lehet(S, e) && near(S, e, 105) && Math.abs(e.y - h.y) < 90 && !S.inFake) { e.koll = 1; S.kf += 2; S.score += 40; S.kolt = (S.kolt || 0) + 2; }
    }
  }
};
const temet = (S, e, elso) => { if (e.ai !== undefined) { if (elso && !bev(e)) dmg(S, e, 60, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); return; } e.tem = 90; e.frz = Math.max(e.frz || 0, 90); ev(S, 'temet', e.x + e.w / 2, e.y + e.h); dmg(S, e, elso ? 70 : 34, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); };
{ const re = C.uzRe, be = C.uzInit, nul = S => { S.terv = S.dagad = 0; S.zasz = null; for (const e of S.en || []) e.kelt = e.ragt = e.tem = 0; }; C.uzRe = S => { re(S); nul(S); }; C.uzInit = (S, d, o) => { S.stat = 0; nul(S); be(S, d, o); }; }
/* ================= SZÖVEGEK ================= */
Object.assign(D.CHAR, {
  sztal: { leg: 5, n: 'JOSZIF SZTÁLINZER', t: 'A LINZEREK FŐTITKÁRA', bs: 'KÜLÖNLEGES', c: '#8c1a18', q: '"A TERVET TELJESÍTETTÜK. A LEKVÁR JÖVŐRE ÉRKEZIK."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 4], ['VÉDELEM', 4], ['TERVTELJESÍTÉS', 5, '120%'], ['LEKVÁRTARTALOM', 0, '0%'], ['DOLGOZÓI ELÉGEDETTSÉG', -1, 'TITKOSÍTOTT']], ta: 'NEHÉZ LINZERKORONG, HÁTRALÖKI AZ ELLENFELET', sp: 'ÖTÉVES SÜTÉSI TERV', sd: '15 MP: HATSZOROS TERMELÉS, TÖBB SZÁZ LINZER HULLIK AZ ÉGBŐL, VÖRÖS ZÁSZLÓK EMELKEDNEK KI A FÖLDBŐL', say: 'A SELEJT A KAPITALIZMUS TALÁLMÁNYA!', pa: 'STATISZTIKAI KORREKCIÓ: PÁLYÁNKÉNT EGYSZER ÁTÍRJA AZ ELBUKOTT CÉLKITŰZÉST', rel: 'AZ ÁTÍRT TERVSZÁMOK', win: 'A TERVET TELJESÍTETTÜK.', lose: 'EZT A SZÁMOT MÉG ÁTÍRJUK.' },
  mao: { leg: 5, n: 'MAO KELT-TUNG', t: 'A KELT TÉSZTÁK VEZÉRE', bs: 'KÜLÖNLEGES', c: '#9c2418', q: '"EGY NÉP. EGY KOVÁSZ. EGY KÖZPONTI RENDELÉS."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 4], ['VÉDELEM', 4], ['KELESZTÉS', 5, '300%'], ['SZABAD HELY', 0, '0%'], ['EGYÉNI RENDELÉSI JOG', -1, 'MEGSZÜNTETVE'], ['SELEJT', -1, 'ÁLLAMTITOK']], ta: 'NÉPI KOVÁSZ: A TÉSZTAGOLYÓ RÁRAGAD AZ ELLENFÉLRE, KEL, LASSÍT, MAJD FELROBBAN', sp: 'A NAGY ELŐREKELESZTÉS', sd: '10 MP: A TÉSZTA MAGA ALÁ TEMETI A KICSIKET, A REKESZEK SZÉTROBBANNAK, HÁROMSZOR ANNYI PÉKÁRU, A FŐELLENSÉG BELERAGAD A KOVÁSZBA', say: 'MINDEN ÜZLET MEGKAPJA, AMIT NEM RENDELT!', pa: 'KOLLEKTIVIZÁLÁS: A KÖZELI ELLENFELEK KIFLIJE KÖZÖS TULAJDON. AZAZ AZ ÖVÉ', rel: 'A VÖRÖS RECEPTKÖNYV', win: 'A KENYÉR KÖZÖS. A SELEJT A TIETEK.', lose: 'NEM TÚLTERMELÉS TÖRTÉNT, HANEM ALULFOGYASZTÁS.' }
});
const UJ = ['sztal', 'mao']; D.CHK = D.CHK.concat(UJ); D.UJ9.push(...UJ); D.KATEG.find(q => q[0] === 'BIRODALOM')[1].push(...UJ);
D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('JOSZIF SZTÁLINZER', 'MAO KELT-TUNG');
Object.assign(D.PARB, {
  sztal: {
    b_balint: [[1, 'TAVALYHOZ KÉPEST 20%-OS NÖVEKEDÉST SZERETNÉK.', 'nn', 'nn', 0], [0, 'MEGOLDHATÓ.', 'nn', 'nn', 0], [1, 'HOGYAN?', 'ke', 'nn', 0], [0, 'ÁTÍRJUK A TAVALYIT.', 'gu', 'me', 1], [2, 'BÁLINT ELGONDOLKODIK.', 'csend'], [1, 'JOCI, GYERE MÁR IDE EGY KICSIT.', 'nn', 'gu', 0]],
    b_los: [[1, 'ÖNNEK 37 ELMARADT FELADATA VAN.', 'sz', 'nn', 0], [0, 'KI KÉSZÍTETTE EZT A JELENTÉST?', 'sz', 'nn', 0], [1, 'ÉN.', 'nn', 'sz', 0], [0, 'AKKOR MOSTANTÓL 36.', 'gu', 'iz', 1]]
  },
  mao: {
    b_balint: [[0, 'MEGSZÜNTETTEM AZ ÜZLETEK ÖNÁLLÓ RENDELÉSI JOGÁT.', 'gu', 'nn', 0], [1, 'ÉS HONNAN TUDOD, HOGY MENNYI KELL NEKIK?', 'ke', 'nn', 0], [0, 'NEM TUDOM.', 'nn', 'me', 0], [1, 'MIKORTÓL TUDJUK BEVEZETNI?', 'gu', 'gu', 1]],
    b_uzem: [[1, 'MARADT 1200 KENYÉR.', 'iz', 'nn', 0], [0, 'OSSZUK SZÉT!', 'gu', 'nn', 0], [1, 'MÁR SZÉTOSZTOTTUK.', 'nn', 'nn', 0], [0, 'AKKOR MI MARADT?', 'ke', 'nn', 0], [1, 'A BOLTOKBAN 1200 KENYÉR.', 'so', 'iz', 1]],
    b_los: [[1, 'A MAI SELEJT MEGHALADTA A MEGENGEDETT ÉRTÉKET.', 'sz', 'nn', 0], [0, 'TÖRÖLD A MEGENGEDETT ÉRTÉKET.', 'sz', 'nn', 0], [1, 'A PROBLÉMA TOVÁBBRA IS FENNÁLL.', 'sz', 'nn', 0], [0, 'AKKOR TÉGED.', 'ki', 'iz', 1]]
  }
});
Object.assign(D.KTAL, {
  sztal: [['kim', [[1, 'NÁLUNK 100%-OS A VEVŐARÁNY!', 'gu', 'nn', 0], [0, 'KEZDŐ.', 'gu', 'me', 1]]], ['mao', [[0, 'MI ÖT ÉV ALATT TELJESÍTJÜK AZ ÖTÉVES TERVET.', 'gu', 'nn', 0], [1, 'MI HÁROM NAP ALATT.', 'gu', 'me', 0], [0, 'HOGYAN?', 'ke', 'gu', 0], [1, 'DECEMBER 21., 22., 23.', 'gu', 'iz', 1]]]],
  mao: [['sztal', [[1, 'MI ÖT ÉV ALATT TELJESÍTJÜK AZ ÖTÉVES TERVET.', 'gu', 'nn', 0], [0, 'MI HÁROM NAP ALATT.', 'gu', 'me', 0], [1, 'HOGYAN?', 'ke', 'gu', 0], [0, 'DECEMBER 21., 22., 23.', 'gu', 'iz', 1]]], ['kim', [[1, 'NÁLUNK MINDEN VÁSÁRLÓ VESZ NEW YORK ROLLT.', 'gu', 'nn', 0], [0, 'NÁLUNK MINDEN ÜZLET KAP.', 'gu', 'nn', 0], [1, 'ÉS HA NEM KÉR?', 'ke', 'nn', 0], [0, 'MIT NEM ÉRTETTÉL AZON, HOGY MINDEN ÜZLET?', 'ki', 'iz', 1]]], ['joci', [[0, 'KÉSZÍTS EGY TÁBLÁZATOT A KÖZPONTI ÁRUELOSZTÁSRÓL.', 'sz', 'nn', 0], [1, 'FORGALOM, VEVŐSZÁM VAGY TAVALYI FOGYÁS ALAPJÁN?', 'ke', 'nn', 0], [0, 'ÁBÉCÉSORRENDBEN.', 'gu', 'iz', 1]]]]
});
Object.assign(D.BESZ, {
  sztal: ['NINCS LÉTSZÁMHIÁNY. KEVESEBB EMBERRE TERVEZTÜNK.', 'AKI NEM TELJESÍTI A TERVET, AZ JÖVŐ HÉTEN MÁR NEM SZEREPEL A BEOSZTÁSBAN.', 'A KÉSZLET NEM HIÁNYOS. A LELTÁROS TÚL KÍVÁNCSI.', 'A DOLGOZÓK EGYHANGÚLAG ELFOGADTÁK A BEOSZTÁST. A TÖBBIEK MÁR NEM DOLGOZNAK ITT.', 'NINCS ÁRUHIÁNY. TÚL SOK A VÁSÁRLÓ.'],
  mao: ['A RENDELÉS CSAK EGY VÉLEMÉNY.', 'A KERESLET MAJD ALKALMAZKODIK A KÍNÁLATHOZ.', 'AKI NEM TUDJA ELADNI, AZ NEM HISZ ELÉGGÉ A TERMÉKBEN.', 'A FAGYASZTÓ NEM KICSI. A PAKOLÁSI TECHNIKA KAPITALISTA.', 'A KENYÉR KÖZÖS. A SELEJT A TIETEK.', 'NEM TÚLTERMELÉS TÖRTÉNT, HANEM ALULFOGYASZTÁS.', 'AZ ÜZLETVEZETŐK SZABADON DÖNTHETNEK ARRÓL, MELYIK REKESZBE TESZIK A PLUSZT.']
});
D.HARC.sztal = D.BESZ.sztal.slice(); D.HARC.mao = D.BESZ.mao.slice();
D.ERTEK.push(['sztal', '120%-RA TELJESÍTETTE', 'k9'], ['mao', 'MINDENKINEK RENDELT', 'k9']);
/* ================= LÁTVÁNY ================= */
G.UJBIR = kep;
function kep() {
  if (G.UJBIRK) return; G.UJBIRK = 1; const k0 = G.KiegKep; const SZ = { sztal: [40, 7, 14, 24], mao: [28, 8, 27, 12] };
  G.KiegKep = api => {
    const K = k0(api), { X, A, txt, wrap, P, COL, Lg, Mk, Bk, Snd } = api, UJ = /^(sztal|mao)$/, sin = Math.sin, cos = Math.cos, cl = (v, a, b) => Math.max(a, Math.min(b, v)); let glc = '';
    const rc = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }, korr = (x, y, a, c) => { X.fillStyle = c; X.beginPath(); X.arc(Math.round(x), Math.round(y), Math.max(0, a), 0, 7); X.fill(); }, sok = (L, c) => { X.fillStyle = c; X.beginPath(); L.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.fill(); };
    const kep = (n, x, y, z, al, rot) => { const r = A[n]; if (!r) return; X.save(); X.globalAlpha *= al === undefined ? 1 : al; X.translate(Math.round(x), Math.round(y)); if (rot) X.rotate(rot); X.scale(z || 1, z || 1); X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3] >> 1, r[2], r[3]); X.restore(); };
    const all = (n, x, y, z, m) => { const r = A[n], h = r[3] * (m === undefined ? 1 : m); if (h < 1) return; X.drawImage(api.img, r[0], r[1], r[2], h, Math.round(x - r[2] * z / 2), Math.round(y - h * z), r[2] * z, h * z); };
    const teszta = (x, y, w, h, fr) => { const n = Math.max(3, w / 9 | 0); for (const [q, c] of [[2, '#1a0c03'], [0, '#d8b070'], [-2, '#f4e0b0']]) { for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1; korr(x + u * w / 2, y - h * (1 - u * u) * .62 - 3 + sin(fr / 9 + i) * 1.2, 7 + h * .26 * (1 - Math.abs(u) * .5) + q, c); } } X.globalAlpha *= .7; korr(x - w * .16, y - h * .72, 3, '#fffdf4'); korr(x + w * .1, y - h * .5, 2, '#fffdf4'); X.globalAlpha /= .7; };
    { const g = Lg.gun; Lg.gun = (c, w) => UJ.test(c) ? w ? 0 : c === 'mao' ? 'u9_teszta' : 'u9_linz' : g(c, w); const n = Bk.nev; Bk.nev = (c, w) => UJ.test(c) && !w ? c === 'mao' ? 'NÉPI KOVÁSZ' : 'LINZERKORONG' : n(c, w); const b = Bk.gun; Bk.gun = (c, w, lo) => UJ.test(c) ? w ? 0 : c === 'mao' ? 'g_teszta' : 'g_linz' : b(c, w, lo); }
    Object.assign(Bk.PROB, { sztal: { lz: 1 }, mao: { kt: 1 } });
    const o = {}; for (const f of ['hatul', 'kor', 'belep', 'lo']) o[f] = Lg[f];
    Lg.hatul = (c, x, y, z, fr) => { if (!UJ.test(c)) return o.hatul(c, x, y, z, fr); X.save(); X.globalAlpha = .09 + .02 * sin(fr / 16); korr(x, y - 30 * z, 27 * z, '#ff5a3a'); X.restore(); };
    Lg.kor = (c, x, y, z, fr, el) => { if (!UJ.test(c)) return o.kor(c, x, y, z, fr, el); if (!el) return; X.save(); for (let i = 0; i < 3; i++) { const u = (fr + i * 33) % 100; X.globalAlpha = .6 * (1 - u / 100); rc(x + sin(i * 2.6 + u / 14) * 18 * z, y - (54 - u * .4) * z, z, z, '#fffaf0'); } X.restore(); };
    Lg.belep = (c, x, y, st, fr, VH) => { if (!UJ.test(c)) return o.belep(c, x, y, st, fr, VH); const q = Math.min(1, st / 34), e = (1 - q) * (1 - q); if (st === 34) Snd.play('nagy'); if (st > 24 && st < 90) for (let i = 0; i < 7; i++) { const u = st - 24; X.save(); X.globalAlpha = Math.max(0, 1 - u / 60); kep(c === 'mao' ? 'u9_teszta' : 'u9_linz', x + (i - 3) * u * .7, y - 20 - Math.abs(sin(u / 14 + i)) * 26, .8, 1, u / 8 + i); X.restore(); } return c === 'mao' ? [0, q] : [-e * 130, q]; };
    Lg.lo = (b, x, y, fr) => {
      const c9 = b.l9 === 1 ? glc : b.l9; if (b.l9 && UJ.test(c9)) { X.save(); X.globalAlpha = .3; korr(x, y, 13 + (fr & 2), c9 === 'mao' ? '#ffe0a0' : '#ff5a3a'); X.globalAlpha = 1; if (c9 === 'mao') { const s = 8 + sin(fr / 3) * 1.6; korr(x, y, s + 1.5, '#1a0c03'); korr(x, y, s, '#d8b070'); korr(x - 2, y - 2, s * .7, '#fff4d0'); for (let i = 1; i < 4; i++) korr(x - Math.sign(b.vx || 1) * i * 7, y + sin(fr / 4 + i) * 2, 4 - i * .8, '#f4e0b0'); } else { kep('u9_linz', x, y, 1.2, 1, fr / 4); for (let i = 1; i < 4; i++) korr(x - Math.sign(b.vx || 1) * i * 8, y + sin(i * 2 + fr / 3) * 3, 3.4 - i * .7, '#c01e36'); } X.restore(); return 1; }
      if (b.lz) { if (b.eso) { X.save(); X.globalAlpha = .35; rc(x - 1, y - 20, 2, 14, '#ffd84a'); X.restore(); } kep('u9_linz', x, y, b.eso ? .85 : .95, 1, fr / 5 * (b.vx < 0 ? -1 : 1)); return 1; }
      if (b.kt) { kep('u9_teszta', x, y, .85 + .15 * sin(fr / 3), 1, 0); if (fr & 1 && b.x > -900) P(b.x + 6, b.y + 8, 0, .2, '#f4e0b0', 14, .06, 2); return 1; }
      return o.lo(b, x, y, fr);
    };
    { const p0 = Mk.portre; Mk.portre = (c, x, y, z, a, besz, fr) => { const q = SZ[c]; if (!q) return p0(c, x, y, z, a, besz, fr); const r = A['pt_' + c]; let ox = 0, oy = 0; if (a === 'ki') ox = (fr & 2) - 1; else if (a === 'me') oy = -2; else if (a === 'so') oy = 1; else if (besz) oy = fr >> 3 & 1 ? -1 : 0; X.save(); X.translate(Math.round(x), Math.round(y)); X.scale(z, z); X.beginPath(); X.rect(0, 0, 52, 52); X.clip(); X.drawImage(api.img, r[0], r[1], 52, 52, ox, oy, 52, 52); if (besz && (fr >> 2) % 3) X.drawImage(api.img, r[0] + q[2], r[1] + q[0], q[3], q[1], q[2] + ox, q[0] + oy + 2, q[3], q[1]); if (a === 'iz') for (let i = 0; i < 2; i++) { const u = (fr + i * 34) % 68; rc(i ? 42 : 9, 12 + u / 6, 2, 3, '#8adcff'); } if (a === 'ki') { X.globalAlpha = .15; rc(0, 0, 52, 52, '#ff2a1a'); } X.restore(); }; }
    /* színpad a képek alapján: sugaras vörös ég, zászlók, füstölgő sütöde */
    { const s0 = Bk.szinpad; Bk.szinpad = (c, x0, x1, g, fr) => {
      if (!UJ.test(c)) return s0(c, x0, x1, g, fr); const w = x1 - x0, m = (x0 + x1) / 2, L = x0 + w * .13, Q = x1 - w * .13; X.save(); X.beginPath(); X.rect(x0, 0, w, g + 60); X.clip(); rc(x0, 0, w, g, '#a81412'); for (let i = 0; i < 18; i += 2) { const a = i / 18 * 6.283 + fr / 500; sok([[m, g - 50], [m + cos(a) * 600, g - 50 + sin(a) * 600], [m + cos(a + .35) * 600, g - 50 + sin(a + .35) * 600]], c === 'mao' ? '#e0501c' : '#c82420'); }
      for (const [s, d] of [[L, 1], [Q, -1]]) { for (let i = 0; i < 3; i++) { const kx = s + d * (i * 17 - 14), kh = g - 74 + i * 9; rc(kx - 4, kh, 9, 70, '#4a1c18'); rc(kx - 5, kh, 11, 4, '#7a3428'); for (let k = 0; k < 4; k++) { const u = (fr * .4 + k * 13 + i * 7) % 52; X.globalAlpha = .7 * (1 - u / 52); korr(kx + u * .35 * d, kh - 4 - u * .7, 3 + u / 9, '#f0b098'); } X.globalAlpha = 1; } rc(s - 34, g - 40, 68, 40, '#3a1614'); rc(s - 34, g - 40, 68, 3, '#5a2620'); for (let i = 0; i < 6; i++) if ((i + (fr >> 6)) % 5) rc(s - 28 + i * 10, g - 31, 6, 7, '#ffc84a'); }
      for (const s of [L, Q]) all(c === 'mao' ? 'u9_zaszlo2' : 'u9_zaszlo', s, g - 34, 1.5); for (const s of [L, Q]) { if (c === 'mao') { teszta(s, g - 6, 34, 16, fr + s); sok([[s - 24, g - 9], [s + 24, g - 9], [s + 15, g + 6], [s - 15, g + 6]], '#1a0c03'); sok([[s - 22, g - 8], [s + 22, g - 8], [s + 14, g + 5], [s - 14, g + 5]], '#8a4420'); rc(s - 23, g - 9, 46, 3, '#c8783a'); } else for (const [a, b] of [[-15, 0], [0, 0], [15, 0], [-8, 13], [8, 13], [0, 26]]) kep('u9_linz', s + a, g - 6 - b, .9); }
      rc(x0, g, w, 60, '#7a0c10'); rc(x0, g, w, 3, '#d8403a'); X.restore(); }; }
    /* események */
    { const e0 = K.esem; K.esem = (k, a, b, c, d, f, O) => { switch (k) {
      case 'terv': Snd.play('indul9'); break; case 'stat': Snd.play('pecset'); O.banner({ l: wrap('STATISZTIKAI KORREKCIÓ', 2), v: 'A TERV TELJESÜLT', c: '#ffd84a', t: 0, g: 1 }); break;
      case 'elore': Snd.play('indul9'); break; case 'ragad': Snd.play('puff'); for (let i = 0; i < 6; i++) P(a, b, (Math.random() - .5) * 3, -Math.random() * 2, '#f4e0b0', 22, .12, 3); break;
      case 'keltrob': Snd.play('puff'); for (let i = 0; i < 18; i++) { const u = i / 18 * 6.283; P(a, b, cos(u) * (2 + Math.random() * 2), sin(u) * (2 + Math.random() * 2) - 1, i % 3 ? '#f4e0b0' : '#d8b070', 28, .12, 4); } break;
      case 'temet': for (let i = 0; i < 8; i++) P(a, b - 6, (Math.random() - .5) * 4, -1 - Math.random() * 3, '#f4e0b0', 26, .14, 4); break; case 'kollekt': Snd.play('item'); O.pop && O.pop(a, b - 12, 'KÖZÖS: +' + c, '#ffd84a'); break;
    } return e0(k, a, b, c, d, f, O); }; }
    { const j0 = K.jelzok; K.jelzok = (S, chip) => { j0(S, chip); if (S.terv > 0) chip('ÖTÉVES TERV ' + Math.ceil(S.terv / 60), '#ff7a5a'); if (S.dagad > 0) chip('KELESZTÉS ' + Math.ceil(S.dagad / 60), '#ffe0a0'); }; }
    { const v0 = Mk.vilag; Mk.vilag = (S, cx, cy, VW, VH, fr, ...q) => { glc = S.ch; v0(S, cx, cy, VW, VH, fr, ...q); if (!UJ.test(S.ch)) return;
      if (S.zasz) for (const z of S.zasz) { const m = cl(z.t / 26, 0, 1) * (z.v ? 1 - z.v / 24 : 1); X.save(); X.translate(Math.round(z.x - cx), Math.round(z.y - cy)); X.transform(1, 0, sin(fr / 14 + z.x) * .05, 1, 0, 0); all('u9_zaszlo', 0, 0, 1, m); X.restore(); if (z.t === 1) for (let i = 0; i < 8; i++) P(z.x, z.y, (Math.random() - .5) * 3, -Math.random() * 3, '#8a5a30', 24, .15, 3); }
      for (const e of S.en) if (!e.dead) { const x = e.x + e.w / 2 - cx, y = e.y + e.h - cy; if (e.kelt > 0) { const u = 1 - e.kelt / 72, r = 4 + u * 8 + e.keltn * 2 + sin(fr / (e.kelt < 20 ? 1.5 : 5)) * 1.4; korr(x, y - e.h * .55, r + 1.5, '#1a0c03'); korr(x, y - e.h * .55, r, e.kelt < 20 && fr & 2 ? '#fff' : '#e4c080'); korr(x - r * .3, y - e.h * .55 - r * .3, r * .45, '#fff8e0'); } if (e.tem > 0 || e.ragt > 0) { X.save(); X.globalAlpha = Math.min(1, (e.tem || e.ragt) / 12); teszta(x, y + 2, e.w + 16, e.tem > 0 ? e.h * .8 : 16, fr + e.id); X.restore(); } } }; }
    return K;
  };
}
})(typeof window !== 'undefined' ? window : globalThis);
