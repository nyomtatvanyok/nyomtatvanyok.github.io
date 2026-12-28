/* 16.0 – KÉT ÉLETERŐCSÍK: minden főellenség, miniboss és párbajellenfél új harci motorja.
   Az első csík végén a boss átalakul: új támadásokat, saját végső támadást és sokszor új arénát kap.
   Szabály: minden támadásnak látható előjele, minden támadássornak sebezhető szünete van. */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, { BO, EN, T, rnd, hit, hurt, spawn, shoot, phys, P } = C, B5 = G.LHD && C.H5B, sg = Math.sign, { abs, max, min, floor: F, round, PI, cos, sin, hypot, atan2 } = Math;
const ev = (S, ...a) => S.ev.push(a), kx = e => e.x + e.w / 2, put = (S, o) => Object.assign(S.pr[S.pr.length - 1], o), R = (S, a, b) => a + rnd(S) * (b - a), say = (S, e, s) => ev(S, 'say', kx(e), e.y, s), zon = (S, x, a, w, w0, l, dm) => S.zo5.push({ x: max(a.x0, x), y: a.fy, w: min(w, a.x1 - max(a.x0, x)), t: 0, w0, l, dm });
const lo = (S, k, x, y, vx, vy, g, dm, o) => { shoot(S, k, x, y, vx, vy, g, 13, dm); put(S, Object.assign({ gh: 1, l: 200 }, o)); };
/* ================= VÉGSŐ TÁMADÁSOK =================
   k: a boss saját lövedéke, d: sebzés, f: a boss ereje (0–1). Mindegyik kikerülhető ugrással, futással vagy a biztos hely megkeresésével. */
const U = {
  /* a két faltól középre futó hullámok: ritmusra át kell ugrani */
  kereszt: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = f > .6 ? 50 : 60, n = f > .5 ? 4 : 3; if (t % hs === 1 && t < hs * n) { ev(S, 'quake'); for (const q of [-1, 1]) { shoot(S, 'puff', q < 0 ? a.x0 + 6 : a.x1 - 18, a.fy - 8, -q * 2.3, 0, 0, 13, d); put(S, { l: 170 }); } } return t > hs * n + 30; },
  spiral: (k, d, f) => (S, e, h, dx, cx, a, t) => { const n = f > .5 ? 100 : 78; if (t < n && t % 7 === 1) for (const q of [0, PI]) { const w = t * .105 + q; lo(S, k, cx, e.y + e.h * .4, cos(w) * 1.9, sin(w) * 1.9, 0, d); } return t > n + 50; },
  /* a bosstól kifelé vonuló tűzsávok */
  sav: (k, d, f) => (S, e, h, dx, cx, a, t) => { if (t % 9 === 1 && t < 9 * 9) { const i = F(t / 9) + 1; for (const q of [-1, 1]) { const x = cx + q * (18 + i * 30) - 14; if (x > a.x0 - 10 && x < a.x1 - 10) zon(S, x, a, 28, 38, 26, d); } } return t > 150; },
  /* fentről hulló sor, egyetlen biztos hellyel */
  res: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = 84, n = f > .5 ? 3 : 2, i = F((t - 1) / hs); if ((t - 1) % hs === 0 && i < n) { const W = a.x1 - a.x0, g = a.x0 + 30 + rnd(S) * (W - 60), sz = f > .6 ? 34 : 42; e.res16 = { x: g, w: sz, t: S.t + 62 }; for (let x = a.x0 + 8; x < a.x1 - 14; x += 24) if (abs(x + 6 - g) > sz) S.hz.push({ k: 'eso', p: k, s: 13, d2: d, x: x - 3, y: a.fy, w: 18, h: 3, l: 44 }); } return t > hs * n + 24; },
  bumer: (k, d, f) => (S, e, h, dx, cx, a, t) => { const n = f > .5 ? 4 : 3; if (t % 30 === 1 && t < 30 * n) { const q = sg(dx) || 1, y = t % 60 === 1 ? a.fy - 14 : e.y + 6; for (const v of [2.9]) lo(S, k, cx + q * 14, y, q * v, 0, 0, d, { bu16: q * -.045, l: 190 }); } return t > 30 * n + 70; },
  slam3: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = 62, n = f > .5 ? 4 : 3, q = (t - 1) % hs; if (t > hs * n) { e.sl = 0; return 1; } if (q === 0) { e.vy = -7.4; e.g = 0; e.jx = max(-3, min(3, dx / 42)); e.sl = 0; ev(S, 'bossjump'); } if (!e.g) e.vx = e.jx; else if (q > 6) { e.vx = 0; if (!e.sl) { e.sl = 1; ev(S, 'quake'); for (const v of [-1, 1]) { shoot(S, 'puff', cx + v * 24, a.fy - 8, v * 2.2, 0, 0, 12, d); put(S, { l: 80 }); } } } return 0; },
  zigzag: (k, d, f) => (S, e, h, dx, cx, a, t) => { const n = f > .5 ? 4 : 3; if (t === 1) { e.zz = 0; e.dd = sg(dx) || 1; e.zt = 20; } if (e.zt > 0) { e.zt--; e.vx = 0; e.d = e.dd; return 0; } e.d = e.dd; e.vx = e.dd * (3 + f * 1.3); if (t % 5 === 0) ev(S, 'por16', cx, a.fy); if (e.x <= a.x0 + 3 && e.dd < 0 || e.x + e.w >= a.x1 - 3 && e.dd > 0 || t > 400) { ev(S, 'quake'); e.dd = -e.dd; e.zt = 24; if (++e.zz >= n || t > 400) return 1; if (f > .4) for (const v of [1.2, 2.2]) lo(S, k, cx, a.fy - 40, e.dd * v, -2.6, .12, d); } return 0; },
  akna: (k, d, f) => (S, e, h, dx, cx, a, t) => { const n = f > .5 ? 7 : 5; if (t % 14 === 1 && t < 14 * n) { const x = t % 28 === 1 ? h.x + 6 : R(S, a.x0 + 24, a.x1 - 24); zon(S, x - 20, a, 40, 56, 22, d); lo(S, k, cx, e.y + 10, max(-3, min(3, (x - cx) / 46)), -2.6, .11, 0, { l: 46, disz: 1 }); } return t > 14 * n + 80; },
  vonz: (k, d, f) => (S, e, h, dx, cx, a, t) => { if (t === 8) { S.wind = { v: sg(cx - h.x) * .85 || .85, l: 150 }; } if (t > 34 && t % 24 === 0 && t < 160) { const q = sg(dx) || 1; lo(S, k, cx + q * 16, a.fy - (t % 48 ? 12 : 42), q * 2.3, 0, 0, d); } return t > 186; },
  klon: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = f > .6 ? 34 : 42, n = f > .5 ? 6 : 4; if (t % hs === 1 && t < hs * n) { const i = F(t / hs), q = i & 1 ? -1 : 1; S.pr.push({ k: 'arny16', bo: e.k, id: e.id, x: q > 0 ? a.x0 + 4 : a.x1 - 26, y: a.fy - 30, vx: q * (2.5 + f), vy: 0, g: 0, s: 24, l: 230, dm: d, gh: 1 }); ev(S, 'poff', q > 0 ? a.x0 + 14 : a.x1 - 14, a.fy - 20); } return t > hs * n + 50; },
  also: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = 40, n = f > .5 ? 6 : 4; if (t % hs === 1 && t < hs * n) { const l = F(t / hs) % 2, q = sg(dx) || 1; for (let i = 0; i < 3; i++) lo(S, k, cx + q * (14 + i * 15), a.fy - (l ? 46 : 11), q * 2.5, 0, 0, d); } return t > hs * n + 34; },
  /* a boss a hős mögött bukkan fel, jelzés után sújt */
  tele3: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = f > .6 ? 58 : 68, n = 3, q = (t - 1) % hs; if (t > hs * n) { e.hid = 0; e.cs16 = 0; return 1; } if (q === 0) { e.hid = 2; ev(S, 'poff', cx, e.y + 20); } if (q === 14) e.x = max(a.x0 + 6, min(a.x1 - e.w - 6, h.x + 6 - e.w / 2 - h.d * 52)); if (q === 16) { e.hid = 0; e.d = sg(h.x + 6 - kx(e)) || 1; ev(S, 'poff', kx(e), e.y + 20); } if (q > 16 && q < 44) { e.cs16 = { t: q - 16, m: 28, r: 58 }; if (q === 40) csap(S, e, h, 58, d); } if (q === 48) e.cs16 = 0; return 0; },
  idez: (k, d, f, m) => (S, e, h, dx, cx, a, t) => { if (t === 8) { const L = S.en.filter(q => !q.dead && q.sum && q !== e).length; for (let i = L; i < (f > .5 ? 4 : 3); i++) { const x = i & 1 ? a.x0 + 30 + i * 10 : a.x1 - 30 - i * 10, fl = (EN[m] || {}).fly; if (EN[m]) spawn(S, m, x, fl ? a.fy - 92 : a.fy, { nd: 1 }); ev(S, 'poff', x, a.fy - 20); } } if (t > 30 && t % 16 === 0 && t < 140) S.hz.push({ k: 'eso', p: k, s: 13, d2: d, x: (t % 32 ? h.x : R(S, a.x0 + 8, a.x1 - 24)) - 3, y: a.fy, w: 18, h: 3, l: 42 }); return t > 176; },
  fal: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = 74, n = f > .5 ? 4 : 3, i = F((t - 1) / hs); if ((t - 1) % hs === 0 && i < n) { const q = i & 1 ? -1 : 1, res = F(rnd(S) * 2), x = q > 0 ? a.x0 + 6 : a.x1 - 20; for (const y of res ? [70, 88, 106] : [10, 27]) lo(S, k, x, a.fy - y, q * 2, 0, 0, d, { l: 260 }); } return t > hs * n + 70; },
  /* gyűrű zárul a hős köré, a nyílás felé kell kiugrani */
  gyuru: (k, d, f) => (S, e, h, dx, cx, a, t) => { const hs = 88, n = f > .6 ? 3 : 2; if (t % hs === 10 && t < hs * n) { const X = h.x + 6, Y = min(h.y + 14, a.fy - 30), g = rnd(S) * 6.283, N = 12; for (let i = 0; i < N; i++) { const w = g + i * 6.283 / N; if (i < 4) continue; if (Y + sin(w) * 104 > a.fy - 4) continue; lo(S, k, X + cos(w) * 104, Y + sin(w) * 104, -cos(w) * 1.45, -sin(w) * 1.45, 0, d, { l: 120 }); } ev(S, 'glitch', X, Y); } return t > hs * n + 40; },
  ketto: (k, d, f) => (S, e, h, dx, cx, a, t) => { if (t % 58 === 1 && t < 58 * 3) { ev(S, 'quake'); for (const q of [-1, 1]) { shoot(S, 'puff', cx + q * 22, a.fy - 8, q * 2.2, 0, 0, 13, d); put(S, { l: 110 }); } } if (t % 58 === 30 && t < 58 * 3) for (let i = 0; i < 7; i++) { const w = -PI * (i + .5) / 7; lo(S, k, cx, e.y + 10, cos(w) * 2.1, sin(w) * 2.1, .03, d); } return t > 58 * 3 + 30; },
  zapor: (k, d, f) => (S, e, h, dx, cx, a, t) => { const n = f > .5 ? 30 : 20; if (t > 14 && t % 5 === 0 && t < 14 + n * 5) { const w = -.35 - ((t * 37) % 100) / 100 * 2.45; lo(S, k, cx + cos(w) * e.w * .4, e.y + 10, cos(w) * 2.5, sin(w) * 2.9, .05, d, { l: 170 }); } return t > n * 5 + 50; },
  raj: (k, d, f) => (S, e, h, dx, cx, a, t) => { const n = f > .5 ? 7 : 5; if (t % 22 === 1 && t < 22 * n) lo(S, k, cx, e.y + 4, (F(t / 22) & 1 ? 1 : -1) * 1.7, -1.8, 0, d, { hm: .05, l: 180 }); return t > 22 * n + 40; } };
const UK = Object.keys(U);
const csap = (S, e, h, r, d) => { ev(S, 'h5', 'suhint', kx(e), e.y); if (hit(h, { x: e.d > 0 ? kx(e) - 6 : kx(e) - r, y: e.y - 8, w: r + 6, h: e.h + 10 })) hurt(S, kx(e), d); };
/* ================= ELLENTÁMADÁSOK ================= */
const ELL = {
  csap: (k, d) => (S, e, h, dx, cx, a, t) => { if (t === 1) e.d = sg(dx) || e.d; e.cs16 = { t, m: 22, r: 52 }; if (t < 18) e.vx = e.d * 1.5; if (t === 18) csap(S, e, h, 52, d); if (t > 30) { e.cs16 = 0; return 1; } },
  lo3: (k, d) => (S, e, h, dx, cx, a, t) => { if (t === 6 || t === 16) { const y = e.y + 12, w = atan2(h.y + 14 - y, dx); for (const q of [-.22, 0, .22]) lo(S, k, cx, y, cos(w + q) * 2.7, sin(w + q) * 2.7, 0, d, { l: 130 }); } return t > 34; },
  reng: (k, d) => (S, e, h, dx, cx, a, t) => { if (t === 8) { ev(S, 'quake'); for (const q of [-1, 1]) { shoot(S, 'puff', cx + q * (e.w / 2 + 6), a.fy - 8, q * 2.5, 0, 0, 13, d); put(S, { l: 90 }); } } return t > 30; },
  mogott: (k, d) => (S, e, h, dx, cx, a, t) => { if (t === 1) { e.hid = 2; ev(S, 'poff', cx, e.y + 20); } if (t === 14) e.x = max(a.x0 + 6, min(a.x1 - e.w - 6, h.x + 6 - e.w / 2 - h.d * 46)); if (t === 16) { e.hid = 0; e.d = sg(h.x + 6 - kx(e)) || 1; ev(S, 'poff', kx(e), e.y + 20); } if (t > 16) { e.cs16 = { t: t - 16, m: 24, r: 48 }; if (t === 37) csap(S, e, h, 48, d); } if (t > 48) { e.cs16 = 0; return 1; } },
  roham: (k, d) => (S, e, h, dx, cx, a, t) => { if (t === 1) e.dd = sg(dx) || 1; e.d = e.dd; e.vx = t < 8 ? -e.dd : e.dd * 3.6; return t > 40 || t > 10 && (e.x <= a.x0 + 3 && e.dd < 0 || e.x + e.w >= a.x1 - 3 && e.dd > 0); } };
/* harci stílusok: k kitérés, h hárítás esélye; táv: [hátrál, közelít]; e: ellentámadások; sz: a sebezhető szünet hossza */
const ST = {
  b: { n: 'BUNYÓS', k: .16, h: .3, tav: [24, 52], e: ['csap', 'roham'], sz: 46 }, l: { n: 'LÖVÉSZ', k: .38, h: .08, tav: [96, 160], e: ['lo3'], sz: 50 },
  v: { n: 'VÍVÓ', k: .2, h: .46, tav: [36, 66], e: ['csap', 'lo3'], sz: 40 }, n: { n: 'NEHÉZSÚLYÚ', k: 0, h: .26, tav: [20, 60], e: ['reng'], sz: 58 },
  t: { n: 'TRÜKKÖS', k: .46, h: .1, tav: [60, 110], e: ['mogott', 'lo3'], sz: 44 }, i: { n: 'SEREGVEZÉR', k: .26, h: .14, tav: [84, 150], e: ['reng', 'lo3'], sz: 52 },
  r: { n: 'ROHAMOZÓ', k: .3, h: .06, tav: [30, 120], e: ['roham'], sz: 50 }, a: { n: 'ÁLLÓ', k: 0, h: .18, tav: 0, e: ['lo3', 'reng'], sz: 60 } };
/* ================= HARCI TERVEK =================
   stílus | végső támadás | a második csík arénája | a végső támadás neve | erő (0 kezdő … 1 végső)
   aréna: t felforrósodó padló, s széllökések, e hulló áru, v villámok, h hullámok a fal felől, k köd, - nincs */
const TERV = {};
const X = (L, f0, f1) => L.trim().split('\n').forEach((s, i, A) => { const [k, st, u, ar, n, f, m] = s.trim().split('|'); TERV[k] = { st, u, ar, n, m, f: f ? +f : f0 + (f1 - f0) * i / max(1, A.length - 1) }; });
/* a történet főbossai és minibossai */
X(`b_oskov|n|slam3|e|HÁROMSZOROS KELESZTÉS|.05
b_turelm|r|zigzag|-|SORON KÍVÜL, HÁROMSZOR|.1
b_torzs|b|bumer|-|VISSZAHOZOM A KÁPOSZTÁT|.12
b_ia|v|res|t|TELJES HIGIÉNIAI ZÁRLAT|.2
b_kiraly|t|kereszt|h|A PERON KÉT VÉGE|.22
b_fokoz|v|fal|-|KETTŐS ZÁRÓVONAL|.28
b_proba|t|tele3|k|NÉVTELEN PRÓBAVÁSÁRLÁS|.3
b_munka|l|also|e|VÉGTELEN JELENLÉTI ÍV|.36
b_terulet|t|gyuru|-|MEGLEPETÉS-ELLENŐRZÉS|.38
b_info|l|spiral|v|VÉGTELEN CIKLUS|.44
b_nyar|a|idez|e|MÉG EGY BUSZ JÖTT|.46|strando
b_nav|v|sav|-|ONLINE ADATKAPCSOLAT|.5
b_konyv|l|gyuru|e|KÖRBEZÁRT MÉRLEG|.54
b_sanyi|r|zapor|-|TIZENKÉT DIÓS, NYOLC MÁKOS|.55
b_tuz|b|sav|t|TELJES TŰZRIADÓ|.58
b_hads|a|idez|h|AZ UTOLSÓ PERC ROHAMA|.6|csomagos
b_norbi|t|raj|s|CSAK EGY GYORS KÉRDÉS|.64
b_norbix|t|klon|s|HÉTFŐ REGGEL, MINDENHOL|.8
b_la|v|fal|t|TELJES HÁLÓZATI AUDIT|.8
b_balint|t|raj|e|HARMINCÖT ÜZLET EGYSZERRE|.9
b_los|a|spiral|v|RENDSZERSZINTŰ ÖSSZEOMLÁS|1
m_atka|r|raj|-|ATKAFELHŐ|.04
m_dagaszto|n|zigzag|-|LEÁLLÍTHATATLAN FORDULAT|.06
m_tulkelt|n|slam3|-|ÉJFÉLI TÚLKELÉS|.08
m_cipo|n|bumer|-|KÉT KILÓ HARAG|.1
m_parfum|l|gyuru|k|EREDETI MÁSOLAT FELHŐ|.24
m_tolvaj|t|tele3|-|HÁROM ZSEB EGY MOZDULATTAL|.26
m_zenesz|l|kereszt|h|A TELJES HANGERŐ|.28
m_galamb|i|raj|e|MINDET NÉV SZERINT|.3
m_strici|b|klon|-|ISMEREK MINDENKIT|.32
m_kork|n|spiral|-|LÁSD: ÖNMAGA|.4
m_serult|l|zapor|-|JAVÍTÁS SIKERTELEN|.41
m_ossze|n|fal|-|EGYESÍTETT CELLAFAL|.42
m_torolt|a|raj|k|VISSZAVONÁS NEM LEHETSÉGES|.43
m_fker|l|res|-|A KERESETT HELY NINCS MEG|.44
m_mentes|n|akna|-|NEM MENTETT VÁLTOZÁSOK|.45
m_bejgli|n|bumer|-|DIÓS IS, MÁKOS IS|.5
m_vissza|b|also|-|NEGYVENSZER MÉGSEM|.52
m_24|r|klon|h|MÉG NYITVA VANNAK, UGYE?|.54
m_patron|l|zapor|-|MINDEN SZÍN EGYSZERRE|.56
m_masolo|a|klon|-|KÉTSZÁZ PÉLDÁNYBAN|.57
m_ertek|a|gyuru|k|MÉG EGY NAPIRENDI PONT|.58
m_valasz|n|kereszt|-|VÁLASZ MINDENKINEK|.6
m_level|a|zapor|e|4 812 OLVASATLAN|.61
m_surgos|r|slam3|t|MINDEN SÜRGŐS|.62
m_nagyt|a|res|v|MINDENT LÁTÓ KAMERARENDSZER|.8
m_liszt|n|res|k|LISZTOMLÁS|.45
m_teszta|n|slam3|e|AZ UTOLSÓ KELÉS|.5
m_sodro|a|also|h|HÁROMSZÁZ KIFLI PERCENKÉNT|.55
m_orzo|a|raj|t|HARMINCÉVES KOVÁSZ|.6
m_pokol|a|sav|t|KÉTSZÁZHATVAN FOK|.65
m_sofor|r|akna|-|MINDEN REKESZ VISSZAJÖN|.7
b_uzem|a|zapor|e|TÚLGYÁRTÁSI CSÚCS|.78
m_ado|v|vonz|-|TIZED, KILENCED, MINDEN|.7
b_baro|a|kereszt|v|A NAGY ROBOT|.85
tv0|r|zigzag|-|NYOLC BOLT, EGY AUTÓ|.5
tv1|l|raj|-|TIZENHÁROM HÍVÁS PERCENKÉNT|.58
tv2|v|fal|h|RÓMAI ALAKZAT|.62
tv3|t|vonz|s|FÉL LÁBBAL A HATÁRON|.66
tv4|b|gyuru|-|GYÖKÉRKEZELÉS|.7
tv5|r|klon|s|NÉGYSZÁZ KILOMÉTER|.76`);
/* a harmincnégy üzlet főbossa */
X(`u01|n|zapor|e|PIACI NAGYÁRUHULLÁM
u02|l|res|-|LEJÁRT KUPONESŐ
u03|v|bumer|-|VISSZAHOZTAM, HÁROMSZOR
u04|r|zigzag|h|KIMARADÓ JÁRAT
u05|i|idez|-|HÉT ÓRA NULLA NEGYED||vasarlo
u06|n|vonz|-|MINDENKI BELJEBB LÉP
u07|r|klon|h|EGYSZERRE JÖTT HÁROM
u08|v|fal|-|KÖZGYŰLÉSI HATÁROZAT
u09|t|gyuru|-|BUDAI KÖRPANASZ
u10|n|kereszt|t|IDEIGLENES ZÁRLAT
u11|a|raj|k|AZ ÖRÖK SOR ÁRNYAI
u12|i|also|h|TELTHÁZAS LELÁTÓ
u13|i|idez|e|MIND A NEGYVENEN||vasarlo
u14|v|sav|-|NEGYED ÖTÖS KOPOGÁS
u15|r|slam3|-|HÁROM FORINTÉRT BÁRMIT
u16|t|bumer|s|KÖRBEVEZETÉS
u17|r|spiral|-|HETEDIK KÁVÉ
u18|b|akna|-|UTOLSÓ ÁR, MÉG UTOLSÓBB
u19|i|raj|e|JÓZSI ÉS A TÖBBIEK
u20|v|ketto|-|FELSÉGES REKLAMÁCIÓ
u21|l|res|e|DECEMBERIG ALÁÍRVA
u22|t|tele3|k|MINDEN VASÁRNAP A TIÉD
u23|b|akna|t|HOLNAPRA MEGLESZ
u24|r|zigzag|s|MÉG ELÉREM!
u25|l|gyuru|-|SZÁZASBÓL VISSZAJÁRÓ
u26|t|vonz|-|ZUHANÓ ÁRFOLYAM
u27|n|fal|-|NEGYVEN KENYÉR FALA
u28|b|ketto|h|KÉT MŰSZAK EGYSZERRE
u29|a|spiral|s|A TURUL KÖRE
u30|n|also|t|NEGYVEN PERC ÁLLÁS
u31|n|zigzag|h|ELSZABADULT KOCSISOR
u32|r|klon|s|ÖT TIZENKETTES VONAT
u33|b|kereszt|t|A HÍD KÉT VÉGE
u34|b|sav|e|FORRÓ OLAJ, SAJT NÉLKÜL`, .3, .78);
/* az üzletek minibossai */
X(`k01|r|zigzag|-|FÉKPRÓBA NÉLKÜL
k02|l|kereszt|-|KEDVES VÁSÁRLÓINK
k03|r|slam3|-|CSENGŐ VAN, FÉK NINCS
k04|v|fal|-|JEGYELLENŐRZÉS KÉT OLDALRÓL
k05|a|zapor|t|TÚLNYOMÁS
k06|b|akna|-|LETESZEM IDE
k07|t|tele3|-|CSAK A HELYET KERESEM
k08|l|also|-|HATVANKETTEDIK HOZZÁSZÓLÁS
k09|n|vonz|-|KÉREM, TÁVOZZANAK
k10|r|klon|-|ÚJRATERVEZÉS
k11|i|idez|-|A TEGNAPI LAKOMA||mouse
k12|b|ketto|-|REKEDT KÓRUS
k13|l|res|-|MÍNUSZ HETVEN
k14|a|raj|-|KILENCEDIK CSÍPÉS
k15|a|spiral|-|ISMERETLEN TÁRGY
k16|b|kereszt|h|VÖDÖRSZÓLÓ
k17|l|zapor|-|KILENCVENKILENC ÚJ ÜZENET
k18|n|akna|-|HÁZI KOVÁSZOS
k19|i|raj|e|ETETNI TILOS
k20|v|ketto|-|ÁLLJ, A FELSÉG!
k21|t|gyuru|-|TEGNAPI HATÁRIDŐ
k22|l|also|h|A NÉGYES KASSZÁHOZ
k23|n|spiral|v|RÖVIDZÁRLAT
k24|r|bumer|-|MELYIK KOCSIÁLLÁS?
k25|b|slam3|-|HÁROM FRÖCCS UTÁN
k26|l|res|-|FOGÉRZÉKENYSÉG
k27|r|vonz|-|KETTŐS PARKOLÁS
k28|a|sav|t|NEGYEDIK MŰSZAK
k29|a|bumer|s|SÓS LÉGI CSAPÁS
k30|r|akna|-|HÚSZPERCES KISZÁLLÍTÁS
k31|v|gyuru|-|KEREKBILINCS
k32|a|kereszt|-|NÉGY ÓRA TÍZ
k33|a|zapor|s|KORLÁTFOGLALÁS
k34|n|ketto|h|HÁROM SÁV EGYSZERRE`, .22, .66);
/* párbajok: a végső támadás neve a karakter saját végső támadása */
const DU = `hos|b|zigzag|-
keny|n|sav|t
suni|l|fal|-
croass|i|kereszt|h
helyettes|v|bumer|-
gomboc|n|slam3|-
exec|l|zapor|e
eger|r|klon|-
lama|a|gyuru|k
ragcsi|t|tele3|-
kim|l|akna|-
kope|r|klon|k
akcio|v|also|-
lipot|l|res|v
teknos|n|zigzag|-
sun|t|bumer|-
rkeeper|l|spiral|v
sztal|n|also|h
mao|n|slam3|e
szabi|t|gyuru|-
elek|v|fal|-
magus|t|raj|s
hajdu|r|zigzag|s
foldes|l|vonz|e
lisan|r|spiral|k
sheriff|l|also|-
dzsingisz|r|bumer|s
attila|v|spiral|-
hengerik|b|ketto|-
makus|l|zapor|k
sandwich|v|kereszt|-
julius|v|fal|h
souron|n|gyuru|t`.split('\n').forEach((s, i, A) => { const [c, st, u, ar] = s.split('|'); TERV['d_' + c] = { st, u, ar, f: .25 + .6 * i / A.length, n: D.T12 && D.T12[c] && D.T12[c].v ? D.T12[c].v[0].toUpperCase() : 'VÉGSŐ TÁMADÁS' }; });
/* a birodalmak és Középkovász */
X(`m5_kan|r|akna|-|HAT REKESZ, NULLA SZÁLLÍTÓLEVÉL|.4
m5_beugros|b|tele3|-|MINDEN MŰSZAK AZ ENYÉM|.42
m5_felugy|v|fal|-|PRÓBAIDŐS SZŰRÉS|.46
m5_selejt|t|gyuru|-|A SELEJT KÖRFORGÁSA|.46
m5_felvag|v|bumer|-|SZELETELŐ FORDULAT|.48
m5_brutus|t|klon|-|HUSZONHÁROM CETLI|.5
f5_dzsingisz|r|idez|s|A SZTYEPPE HORDÁJA|.55|h5fanklo
f5_attila|v|kereszt|k|KÉT MŰSZAK KÖZÖTT|.58
f5_hengerik|n|also|t|A HATODIK FELMONDÁS|.6
f5_makus|n|zapor|k|MÁKFELHŐ-MEDITÁCIÓ|.58
f5_sandwich|v|slam3|h|PÁNCÉLOS FALANX|.6
f5_julius|i|fal|h|VENI, VIDI, ZSEMLE|.62
m8_futar|r|zigzag|s|KÉZBESÍTÉS MINDEN SAROKRA|.36
m8_hago|l|res|-|A HEGY FELÉBRED|.4
m8_maz|r|sav|-|TELJES MÁZOLÁS|.44
m8_valto|v|ketto|-|HUSZONNÉGY ÓRÁS VÁLTÁS|.42
m8_nadas|t|gyuru|-|AZ UTOLSÓ MÁSODPERC|.46
m8_kapuor|n|slam3|-|ZÁRÓRA|.5
m8_pites|l|zapor|-|TÉTELES PITELELTÁR|.44
m8_barka|n|zigzag|h|HULLÁMTÖRŐ ROHAM|.48
m8_cukrasz|b|also|t|KIRÁLYI KINYÚJTÁS|.54
m8_horrea|n|akna|-|HATEZER ZSÁK|.44
m8_komalom|n|spiral|h|TELJES ŐRLÉS|.5
m8_makado|l|vonz|k|A CÉZÁR TIZEDE|.52
m8_palcas|v|tele3|-|ZÁRÓVIZSGA|.46
m8_reteg|b|fal|e|HÉTRÉTEGŰ SZENDVICS|.52
m8_olaj|i|raj|-|MAGZÁPOR|.54
m8_gall|n|kereszt|-|KÉSZLETKISÖPRÉS|.48
m8_centurio|v|fal|h|ZSEMLETEKNŐS|.54
m8_brutus|t|klon|-|HUSZONHÁROM CETLI|.56
m5_gandal|l|raj|s|A SZÜRKE LISZT VIHARA|.66
m5_balropi|n|ketto|t|ÁTSÜLT HARAG|.72
m5_szirup|l|akna|e|ÚJ RECEPTÚRA|.74
m5_gollan|t|zigzag|k|A DRÁGASZÁG NYOMÁBAN|.78
m5_nazg|r|klon|t|A HÁROM ÁRNY VÁGTÁJA|.84
f5_souron|n|gyuru|t|EGY KARIKA MIND FÖLÖTT|1
f5_kemura|a|sav|t|ÖNTISZTÍTÓ PROGRAM|1`);
/* ================= KÉT CSÍK, ÚJ FÁZISOK ================= */
const ELSO = { mouse: 0 }, lov = ph => { for (const p of ph) for (const q of p.pat) if (q.arg) for (const v of q.arg) if (typeof v === 'string' && !EN[v] && !/[ .!?ÁÉÍÓÖŐÚÜŰ]/.test(v) && v !== 'slow' && v !== 'dark' && v !== 'nosp' && v !== 'wind0' && v !== 'puff' && !/^(villam|parf|fust|malomko|sodro|fank|zsemle)$/.test(v)) return v; return 'puff'; };
const KOZ = /^(dash|slam|foam|hide|csapas|roham|tele)$/;
for (const k in BO) { const Z = BO[k], t = TERV[k] = TERV[k] || { st: 'b', u: 'kereszt', ar: '-', n: 'VÉGSŐ TÁMADÁS', f: .5 }, n = Z.ph.length, s = ST[t.st], f = t.f; t.k = lov(Z.ph); t.d = round(12 + f * 7); t.i = Object.keys(TERV).indexOf(k);
  if (n === 2) Z.ph[1].at = .5; else if (Z.ph[n - 1].rv && !Z.ph[n - 1].heal) { /* az álhalál az első csík végén jön: onnan indul a második */ const m = n - 1; Z.ph.forEach((p, i) => { p.at = i < m ? 1 - .5 * i / m : .5; }); if (!Z.mini) Z.ph.push({ at: .25, say: Z.ph[m].say, rush: 1, pat: Z.ph[m].pat.concat(Z.ph[m - 1].pat.slice(0, 2)) }); }
  else { const a = n === 3 ? [1, .75, .5] : n === 4 ? [1, .75, .5, .25] : [1, .83, .67, .5, .25]; Z.ph.forEach((p, i) => { p.at = a[i]; delete p.rv; delete p.heal; }); if (n === 3) Z.ph.push({ at: .25, say: Z.ph[1].say === Z.ph[2].say ? Z.sub : t.n.replace(/!*$/, '') + '!', rush: f > .3 ? 1 : 0, pat: Z.ph[2].pat.concat(Z.ph[1].pat.filter(q => !Z.ph[2].pat.some(w => w.nev && w.nev === q.nev)).slice(0, 2)) }); }
  Z.b2 = Z.ph.findIndex(p => p.at <= .5); if (!Z.v15) Z.hp = round(Z.hp * (Z.mini ? 1.12 + .3 * f : 1.14 + .4 * f) / 10) * 10; if (s.tav && !(Z.mv === 'hover')) { const w = max(0, (Z.w - 26) / 2); Z.t0 = s.tav[0] + w; Z.t1 = s.tav[1] + w; }
  Z.terv = t; Z.wait = round(Z.wait * (t.st === 'n' || t.st === 'a' ? .92 : .82)); }
G.TERV16 = { TERV, ST, U: UK };
/* ================= SEBZÉS: nincs átugrott fázis, nincs elolvadó boss ================= */
const tip = S => S.u12 ? 'v' : S.spc || S.s13 || S.l3s || S.ezt > 0 ? 'k' : S.wp ? 'w' + S.wp : S.h && !S.h.g ? 'l' : 'f';
{ const d0 = C.dmg5; C.dmg5 = (S, e, d) => { const Z = BO[e.k]; if (!Z) return d; const m = Z.mul || 1, f = Z.terv.f, ma = S.t;
  /* ugyanaz a támadás sokszor egymás után: a boss kiismeri. Másik támadással azonnal megtörik. */
  if (f > .14 && e.k !== 'f5_souron') { const t = tip(S), q = e.is16 = e.is16 || { t: '', n: 0, l: 0 }; if (ma - q.l > 8) { if (q.t === t) q.n++; else { q.t = t; q.n = max(0, q.n - 7); if (q.n <= 5 && e.ism16) { e.ism16 = 0; ev(S, 'ism16', 0); } } q.l = ma; if (q.n > 15 - f * 5 && !e.ism16) { e.ism16 = 1; ev(S, 'ism16', 1); } } if (e.ism16) d *= .6; }
  if (e.pih16 > ma) d *= 1.35; if (Z.v15) return d0(S, e, d); const c = e.mh * (Z.mini ? .042 - .013 * f : .029 - .01 * f); let D0 = min(d * m, e.mh * (Z.mini ? .09 : .07)); e.w16 = (e.w16 || 0) * Math.pow(.985, ma - (e.wt16 || ma)); e.wt16 = ma; D0 /= 1 + (e.w16 / c) ** 2; e.w16 += D0; return D0 / m; }; }
{ const v0 = C.ved5; C.ved5 = (S, e, x, d, o) => { if (v0(S, e, x, d, o)) return 1; if (e.ki16 > S.t) return 1; if (e.har16 > S.t) { if (o && o.fej || (x - kx(e)) * e.d < -4) return 0; e.pt16 = (e.pt16 || 0) + 1; return 1; } return 0; }; }
/* ================= MOZDULATOK: kitérés, hárítás, légelhárítás ================= */
const kiter = (S, e, h, dx, cx, a, t) => { if (t === 1) { let q = -(sg(dx) || 1); if (e.x < a.x0 + 46 && q < 0 || e.x + e.w > a.x1 - 46 && q > 0) q = -q; e.kd = q; e.ki16 = S.t + 18; if (e.g) { e.vy = -3.1; e.g = 0; } ev(S, 'kit16', cx, e.y); } e.vx = t < 20 ? e.kd * 3.5 : 0; e.d = sg(dx) || e.d; return t > 24; };
const harit = (S, e, h, dx, cx, a, t) => { e.vx = 0; if (t === 1) { e.har16 = S.t + 46; e.pt16 = 0; e.d = sg(dx) || e.d; } if (e.pt16 >= 2) { e.har16 = 0; e.pt16 = 0; e.ell16 = 1; ev(S, 'har16', cx, e.y); return 1; } if (t > 46) { e.har16 = 0; e.cs9 = 1; return 1; } };
const lecsal = (S, e, h, dx, cx, a, t) => { if (t === 1) { e.vy = -7.6; e.g = 0; e.jx = max(-2.4, min(2.4, dx / 30)); e.sl = 0; ev(S, 'bossjump'); } if (!e.g) { e.vx = e.jx; if (e.vy < 0 && hit(h, { x: e.x - 6, y: e.y - 12, w: e.w + 12, h: 24 })) hurt(S, cx, BO[e.k].terv.d + 2); } else if (t > 6) { e.vx = 0; if (!e.sl) { e.sl = 1; ev(S, 'quake'); for (const q of [-1, 1]) { shoot(S, 'puff', cx + q * 24, a.fy - 8, q * 2, 0, 0, 12, 13); put(S, { l: 60 }); } } } if (t > 66) { e.sl = 0; return 1; } };
kiter.nev = 'kiter'; harit.nev = 'harit'; lecsal.nev = 'lecsal';
const ind = (S, e, f, w, w0) => { e.sp16 = f; e.st = w ? 'warn' : 'atk'; e.w8 = w ? w0 || 0 : 0; e.wl16 = w || 0; };
/* a második csík arénája: ismétlődő, mindig előre jelzett veszély */
const AR = { t(S, e, h, a) { const n = 5, W = (a.x1 - a.x0) / n, i = F(rnd(S) * n); for (const q of [i, (i + 2) % n]) zon(S, a.x0 + q * W, a, W, 70, 60, 13); }, s(S, e, h, a) { S.wind = { v: (rnd(S) < .5 ? -1 : 1) * .55, l: 130 }; ev(S, 'szo16', 'SZÉLLÖKÉS!'); }, e(S, e, h, a) { for (let i = 0; i < 4; i++) S.hz.push({ k: 'eso', p: BO[e.k].terv.k, s: 13, d2: 12, x: R(S, a.x0 + 8, a.x1 - 26), y: a.fy, w: 18, h: 3, l: 50 + i * 12 }); }, v(S, e, h, a) { for (const q of [0, 1]) S.hz.push({ k: 'villam', x: max(a.x0, min(a.x1 - 18, q ? R(S, a.x0, a.x1 - 18) : h.x - 4)), y: a.fy - 200, w: 18, h: 200, l: 74, w0: 34, dm: 16 }); }, h(S, e, h, a) { const q = rnd(S) < .5 ? 1 : -1; shoot(S, 'puff', q > 0 ? a.x0 + 6 : a.x1 - 18, a.fy - 8, q * 1.9, 0, 0, 13, 12); put(S, { l: 220 }); ev(S, 'h5', 'dorog', q > 0 ? a.x0 : a.x1, a.fy); }, k(S, e) { S.kod16 = 150; } };
{ const b0 = C.bossAI; C.bossAI = (S, e, h, dx, cx) => {
  const Z = BO[e.k], a = S.arenas[S.ar]; if (!Z || !a) return b0(S, e, h, dx, cx); const t = Z.terv, s = ST[t.st], f = t.f, los = e.k === 'b_los'; S.zo5 = S.zo5 || [];
  if (e.hp !== undefined && e.st !== 'init') { /* fázisok sorban: egyetlen csapás sem ugorhat át semmit */ const nx = Z.ph[(e.pi || 0) + 1]; if (nx && e.hp < nx.at * e.mh) e.hp = nx.at * e.mh; if (e.hpE !== undefined && e.hpE - e.hp > e.mh * .11) e.hp = max(nx ? nx.at * e.mh : 0, e.hpE - e.mh * .11); }
  if (e.st === 'init' || e.hp === undefined) { e.b2 = 0; e.vc16 = 0; e.pih16 = 0; e.sp16 = 0; e.ism16 = 0; e.is16 = 0; e.w16 = 0; e.cs16 = 0; e.har16 = 0; e.re16 = 0; e.ar16 = 300; e.nev16 = 0; e.hpE = undefined; }
  const st0 = e.st, pi0 = e.pi;
  /* sebezhető szünet a támadássor után */
  if (e.pih16 > S.t && e.st === 'walk' && e.hp > 0 && !e.shield && !(Z.ph[e.pi + 1] && e.hp <= Z.ph[e.pi + 1].at * e.mh)) { e.w8 = 0; e.f = 4; e.vx = 0; e.tam5 = null; if (Z.mv !== 'hover') phys(S, e); e.hpE = e.hp; return; }
  if (e.st === 'walk' && !e.shield && e.hp > 0 && !S.zav && S.mode === 'play') dont(S, e, h, dx, cx, a, Z, t, s, f, los);
  b0(S, e, h, dx, cx); e.hpE = e.hp; if (e.dead) { S.zo5.length = 0; S.kod16 = 0; S.wind = null; return; }
  if (e.st === 'roar' && st0 !== 'roar' || e.st === 'fake' && st0 !== 'fake' || e.st === 'shock' && st0 !== 'shock') { e.sp16 = 0; e.wl16 = 0; e.cs16 = 0; e.har16 = 0; e.hid = 0; e.nev16 = 0; e.res16 = 0; S.zo5.length = 0; }
  if (!e.b2 && e.pi >= Z.b2) { e.b2 = 1; e.vc16 = 2; e.ar16 = 240; e.ism16 = 0; e.is16 = 0; e.w16 = 0; S.hp = min(S.mhp, S.hp + S.mhp * .25); ev(S, 'csik2', cx, e.y, e.k); }
  if (st0 === 'walk' && e.st === 'warn' && !e.sp16) valaszt(S, e, h, dx, Z, t, f);
  if (st0 === 'atk' && e.st === 'walk') { const v = e.sp16, veg = v && v.veg; e.sp16 = 0; e.cs16 = 0; e.nev16 = 0; e.res16 = 0; if (e.ell16) { e.ell16 = 0; ind(S, e, ELL[s.e[F(rnd(S) * s.e.length)]](t.k, t.d), 12); return; } if (v === kiter) { if (rnd(S) < .3 + f * .4) ind(S, e, ELL[s.e[0]](t.k, t.d), 16); return; }
    if (e.cs9) { e.cs9 = 0; pihen(S, e, 40); return; } e.vc16++; if (los) return; if (e.b2 && !veg && !e.lanc && rnd(S) < .3 + f * .35) { /* támadássor a második csíkon */ e.lanc = 1; e.st = 'warn'; e.w8 = 0; e.wl16 = 20 - F(f * 6); valaszt(S, e, h, dx, Z, t, f); ev(S, 'warn', e.k, cx, e.y); return; } const l = e.lanc; e.lanc = 0; pihen(S, e, round((veg ? 96 : l ? 74 : s.sz) * (1.12 - f * .3))); }
  if (e.b2 && AR[t.ar] && !/^(roar|fake|intro|init)$/.test(e.st) && !(e.sp16 && e.sp16.veg) && --e.ar16 <= 0) { e.ar16 = round(420 - f * 130); AR[t.ar](S, e, h, a); }
}; }
const pihen = (S, e, n) => { e.pih16 = S.t + n; if (BO[e.k].v15) e.nyit5 = max(e.nyit5 || 0, S.t + n); ev(S, 'pih16', kx(e), e.y); };
/* döntés járás közben: végső támadás, kitérés, hárítás, légelhárítás */
function dont(S, e, h, dx, cx, a, Z, t, s, f, los) {
  if (e.vc16 >= (e.b2 ? 2 : f > .45 ? 6 : 99) && e.w8 > 12) { e.vc16 = 0; const u = U[t.u](t.k, t.d, f, t.m); u.veg = 1; ind(S, e, u, 64 - F(f * 12)); e.nev16 = S.t + 200; ev(S, 'veg16', cx, e.y, t.n); return; }
  if (los || S.t < (e.re16 || 0)) return; const ny = Z.mv === 'hover' || t.st === 'a', nagy = e.w > 60; let v = 0;
  for (const b of S.bl) if (b.l > 0 && !b.ht.includes(e.id) && (cx - b.x) * b.vx > 0 && abs(cx - b.x) < 74 + e.w / 2 && b.y > e.y - 14 && b.y < e.y + e.h + 8) { v = 1; break; } if (!v && S.t12 && S.t12.t < 10 && abs(dx) < 74 + e.w / 2 && dx * h.d < 0) v = 2;
  if (v) { const r = rnd(S), q = (e.ism16 ? 1.7 : 1) * (.45 + f * .75) * (e.b2 ? 1.2 : 1); let k = s.k * q, hh = s.h * q; if (ny || nagy || !e.g && Z.mv !== 'hover') { hh += k * .5; k = 0; } if (r < k) { e.re16 = S.t + round(230 - f * 90); return ind(S, e, kiter, 0); } if (r < k + hh) { e.re16 = S.t + round(260 - f * 90); return ind(S, e, harit, 0); } e.re16 = S.t + 34; }
  if (!ny && e.g && h.y + h.h < e.y + 4 && abs(dx) < e.w / 2 + 46) { if (++e.fol16 > 80 - f * 30) { e.fol16 = 0; ind(S, e, lecsal, 30); ev(S, 'warn', e.k, cx, e.y); } } else e.fol16 = 0; }
/* közelre és távolra más támadás; ugyanazt kétszer egymás után csak akkor, ha nincs más */
function valaszt(S, e, h, dx, Z, t, f) { const L = Z.ph[e.pi].pat, kz = abs(dx) < 92 + e.w / 2; let J = L.map((q, i) => [i, (KOZ.test(q.nev) === kz ? 2.2 : 1) * (i === e.up16 ? .12 : 1) * (q.nev === 'heal' ? .35 : 1)]), o = J.reduce((a, q) => a + q[1], 0), r = rnd(S) * o; for (const [i, w] of J) { r -= w; if (r <= 0) { e.pn = i; break; } } e.up16 = e.pn; }
/* visszatérő lövedékek, köd, zónák takarítása */
{ const s0 = C.step; C.step = (S, I) => { const r = s0(S, I); if (S.mode === 'play') { for (const p of S.pr) if (p.bu16) p.vx = max(-3.2, min(3.2, p.vx + p.bu16)); if (S.kod16 > 0) S.kod16--; if (S.ar < 0 && S.zo5 && S.zo5.length && !S.h5) S.zo5.length = 0; } return r; }; }
})(typeof window !== 'undefined' ? window : globalThis);
