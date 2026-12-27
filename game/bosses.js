/* A 3.0 főellenségei. Minden boss fázisokból áll: { at: ekkora életerőnél indul, say: szöveg, pat: támadások, task: szakmai feladat }.
   Feladat közben pajzs védi a bosst; amint kész, fegyverrel és ráugrással is sebezhető. */
(function (G) {
'use strict';
const C = G.Core, { BO, T, phys, rnd, spawn, shoot, hurt, tile } = C, sg = Math.sign;
const put = (S, o) => Object.assign(S.pr[S.pr.length - 1], o);
const R = (S, a, b) => a + rnd(S) * (b - a);
const alive = (S, e) => S.en.filter(q => q !== e && !q.dead && q.sum && q.x > S.arenas[S.ar].x0 - 30 && q.x < S.arenas[S.ar].x1 + 30).length;
/* támadásminták: (S, boss, hős, dx, cx, a = arena, t = eltelt kocka) → igaz, ha vége */
const P = {
  arc: (k, n, dm, s) => (S, e, h, dx, cx, a, t) => { if (t % 9 === 1 && t < 9 * n) shoot(S, k, cx + e.d * 14, e.y + 14, e.d * (.7 + (t / 9 | 0) * .55), -3, .1, s || 12, dm || 14); return t > 9 * n + 24; },
  line: (k, n, sp, dm, s) => (S, e, h, dx, cx, a, t) => { if (t % 22 === 1 && t < 22 * n) { const lo = (t / 22 | 0) % 2; shoot(S, k, cx + e.d * 16, a.fy - (lo ? 40 : 10), e.d * sp, 0, 0, s || 13, dm || 15); } return t > 22 * n + 22; },
  aim: (k, n, sp, dm, s) => (S, e, h, dx, cx, a, t) => { if (t % 20 === 1 && t < 20 * n) { const y = e.y + 14, q = Math.hypot(dx, h.y + 14 - y) || 1; shoot(S, k, cx, y, dx / q * sp, (h.y + 14 - y) / q * sp, 0, s || 13, dm || 14); put(S, { gh: 1, l: 170 }); } return t > 20 * n + 24; },
  fan: (k, n, sp, dm, s) => (S, e, h, dx, cx, a, t) => { if (t === 6) for (let i = 0; i < n; i++) { const q = -Math.PI * (i + .5) / n; shoot(S, k, cx, e.y + e.h / 2, Math.cos(q) * sp, Math.sin(q) * sp, .03, s || 12, dm || 13); put(S, { gh: 1, l: 190 }); } return t > 56; },
  rain: (k, n, dm, s) => (S, e, h, dx, cx, a, t) => { if (t % 13 === 1 && t < 13 * n) { const x = t % 3 === 1 ? h.x : R(S, a.x0 + 8, a.x1 - 20); S.hz.push({ k: 'eso', p: k, s: s || 14, d2: dm || 15, x: x - 3, y: a.fy, w: 18, h: 3, l: 40 }); } return t > 13 * n + 40; },
  roll: (k, n, sp, dm, s) => (S, e, h, dx, cx, a, t) => { if (t % 34 === 1 && t < 34 * n) { shoot(S, k, cx + e.d * 16, a.fy - 30, e.d * sp, -1, .12, s || 15, dm || 16); put(S, { ro: 1, l: 200 }); } return t > 34 * n + 20; },
  home: (k, n, dm, s) => (S, e, h, dx, cx, a, t) => { if (t % 26 === 1 && t < 26 * n) { shoot(S, k, cx, e.y + 6, e.d * 1.2, -1.6, 0, s || 14, dm || 13); put(S, { hm: .055, gh: 1, l: 200 }); } return t > 26 * n + 20; },
  sum: (k, n, mx) => (S, e, h, dx, cx, a, t) => { if (t === 10) for (let i = 0; i < n && alive(S, e) < (mx || 5); i++) { const x = i % 2 ? a.x0 + 26 + i * 12 : a.x1 - 26 - i * 12, f = (C.EN[k] || {}).fly; spawn(S, k, x, f ? a.fy - 90 - i * 14 : a.fy, { nd: 1 }); S.ev.push(['poff', x, a.fy - 20]); } return t > 40; },
  dash: sp => (S, e, h, dx, cx, a, t) => { if (t === 1) { e.dd = sg(dx) || 1; S.ev.push(['roar']); } if (t > 16) { e.d = e.dd; e.vx = e.dd * sp; } return t > 20 && (e.x <= a.x0 + 3 && e.dd < 0 || e.x + e.w >= a.x1 - 3 && e.dd > 0) || t > 130; },
  slam: k => (S, e, h, dx, cx, a, t) => { if (t === 1) { e.vy = -7; e.g = 0; e.vx = 0; e.jx = Math.max(-2.6, Math.min(2.6, dx / 46)); S.ev.push(['bossjump']); } if (!e.g) e.vx = e.jx; else if (t > 6) { e.vx = 0; if (!e.sl) { e.sl = 1; S.ev.push(['quake']); for (const d of [-1, 1]) { shoot(S, k || 'puff', cx + d * 24, a.fy - 8, d * 2, 0, 0, 12, 15); put(S, { l: 90 }); } } } if (t > 74) { e.sl = 0; return 1; } return 0; },
  cloud: k => (S, e, h, dx, cx, a, t) => { if (t === 8 || t === 26) S.hz.push({ k: k || 'parf', x: cx + e.d * (36 + (t > 9 ? 42 : 0)) - 20, y: a.fy - 36, w: 42, h: 34, l: 260, vx: e.d * .25, dm: 4 }); return t > 50; },
  wall: k => (S, e, h, dx, cx, a, t) => { if (t === 4) { const d = sg(dx) || 1, x = d > 0 ? a.x0 + 4 : a.x1 - 24, gap = rnd(S) < .5 ? 0 : 1; for (let i = 0; i < 5; i++) { if (gap ? i > 2 : i < 2) continue; } for (let i = 0; i < 2; i++) { shoot(S, k, x + 8, a.fy - 10 - i * 18, d * 1.45, 0, 0, 16, 17); put(S, { gh: 1, l: 260 }); } if (gap) { shoot(S, k, x + 8, a.fy - 100, d * 1.45, 0, 0, 16, 17); put(S, { gh: 1, l: 260 }); } } return t > 60; },
  bolt: n => (S, e, h, dx, cx, a, t) => { if (t % 24 === 1 && t < 24 * n) S.hz.push({ k: 'villam', x: Math.max(a.x0, Math.min(a.x1 - 18, h.x - 4 + (t > 2 ? R(S, -40, 40) : 0))), y: a.fy - 200, w: 18, h: 200, l: 62, w0: 34, dm: 20 }); return t > 24 * n + 40; },
  tow: () => (S, e, h, dx, cx, a, t) => { if (t === 12) { const L = []; for (let y = 2; y < C.H; y++) for (let x = a.x0 / T; x < a.x1 / T; x++) if (tile(S, x, y) === 2) L.push(y * S.w + x); if (L.length) { const x0 = L[Math.floor(rnd(S) * L.length)], row = Math.floor(x0 / S.w); for (const i of L) if (Math.floor(i / S.w) === row && Math.abs(i - x0) < 4) { S.tow.push([i, 2]); S.grid[i] = 0; S.ev.push(['crumble', (i % S.w) * T + 8, row * T]); } S.ev.push(['say', cx, e.y, 'ELSZÁLLÍTTATOM!']); } } return t > 50; },
  hide: n => (S, e, h, dx, cx, a, t) => { if (t === 1) { e.hid = 2; S.ev.push(['poff', cx, e.y + 20]); } if (t === 70) { e.x = Math.max(a.x0 + 6, Math.min(a.x1 - e.w - 6, h.x + (rnd(S) < .5 ? -76 : 70))); } if (t === 84) { e.hid = 0; S.ev.push(['poff', e.x + e.w / 2, e.y + 20], ['say', e.x + e.w / 2, e.y, 'MEGLEPETÉS!']); e.d = sg(h.x - e.x) || 1; for (const v of [1.4, 2.2]) shoot(S, 'csekk2', e.x + e.w / 2, e.y + 14, e.d * v, -1.4, .05, 13, 15); } return t > 110; },
  lag: (E, s) => (S, e, h, dx, cx, a, t) => { if (t === 6) { if (E === 'wind0') S.wind = { v: h.x < cx ? -1 : 1, l: 130 }; else S[E] = 210; S.ev.push(['say', cx, e.y, s], ['glitch', cx, e.y]); } return t > 34; },
  heal: (n, s) => (S, e, h, dx, cx, a, t) => { if (t === 10) { const q = Math.min(e.mh * n, e.cap - e.hp); if (q > 0) e.hp += q; S.ev.push(['say', cx, e.y, s], ['heal', cx, e.y]); } return t > 44; },
  tele: () => (S, e, h, dx, cx, a, t) => { if (t === 8) S.ev.push(['glitch', cx, e.y]); if (t === 14) { e.x = h.x < (a.x0 + a.x1) / 2 ? a.x1 - e.w - 16 : a.x0 + 16; } return t > 30; },
  foam: () => (S, e, h, dx, cx, a, t) => { if (t > 6 && t < 70) { if (C.hit(h, { x: e.d > 0 ? e.x + e.w : e.x - 74, y: a.fy - 36, w: 74, h: 18 })) hurt(S, cx, 16); if (t % 3 === 1) S.ev.push(['foam', cx + e.d * 18, a.fy - 28, e.d]); } if (t === 60) S.hz.push({ k: 'fust', x: cx + e.d * 60 - 20, y: a.fy - 36, w: 40, h: 34, l: 260, vx: e.d * .2, dm: 4 }); return t > 84; },
  num: (s, k, n) => (S, e, h, dx, cx, a, t) => { if (t === 1) S.ev.push(['nagy', s]); if (t > 40 && t % 8 === 0 && t < 40 + 8 * n) S.hz.push({ k: 'eso', p: k, s: 15, d2: 13, x: a.x0 + 8 + ((t / 8 * 67) % (a.x1 - a.x0 - 30)), y: a.fy, w: 18, h: 3, l: 40 }); return t > 60 + 8 * n; }
};
/* minden támadásminta tudja a nevét és a beállításait: ebből választ a boss közelre vagy távolra */
for (const n in P) { const f = P[n]; P[n] = (...a) => { const q = f(...a); q.nev = n; q.arg = a; return q; }; }
const B = (k, w, h, hp, n, sub, o) => { BO[k] = Object.assign({ w, h, hp, n, sub, spd: .7, wait: 62, mul: 1 }, o); };
const tk = (k, n, l) => ({ k, n, l });
/* ===== 1. LIPÓT ===== */
B('b_oskov', 70, 62, 620, 'AZ ŐSKOVÁSZ', '1992 ÓTA ÉREDEK!', { mv: 'hop', grow: 1, snd: 'roar', song: 'b1', ph: [
  { at: 1, say: 'ETESS MEG! LISZTET! VIZET!', pat: [P.arc('tesz', 3), P.sum('kovasz', 1, 3), P.slam('tesz')] },
  { at: .6, say: 'KELEK! ÉS MÉG JOBBAN KELEK!', pat: [P.fan('tesz', 6, 2.2), P.slam('tesz'), P.sum('dough', 2, 4)] },
  { at: .3, say: 'KINÖVÖM A DAGASZTÓTÁLAT!', pat: [P.slam('tesz'), P.fan('tesz', 8, 2.4), P.rain('tesz', 6), P.sum('kovasz', 1, 4)] }] });
/* ===== 2. GYŐR ===== */
B('b_turelm', 24, 50, 640, 'A TÜRELMETLEN VÁSÁRLÓ', 'ÉN CSAK EGY KIFLIT SZERETNÉK!', { song: 'b2', ph: [
  { at: 1, say: 'NEKEM MENNEM KELL A BUSZHOZ!', pat: [P.arc('erme', 4, 11, 9), P.line('erme', 3, 2.2, 11, 9), P.dash(2.4)] },
  { at: .66, say: 'KÉREM A PANASZKÖNYVET!', task: tk('kartya', 3, 'SZERELJ ÉLETET A TERMINÁLBA'), pat: [P.roll('konyv', 2, 1.8), P.arc('reklam', 3), P.sum('vasarlo', 1, 3)] },
  { at: .33, say: 'SORON KÍVÜL! AZONNAL!', pat: [P.rain('erme', 9, 11, 9), P.dash(3), P.aim('reklam', 3, 2.1), P.roll('konyv', 3, 2)] }] });
/* ===== 3. PIAC ===== */
B('b_torzs', 22, 46, 420, 'A TÖRZSVÁSÁRLÓ', 'TEGNAP EZ MÉG OLCSÓBB VOLT!', { mini: 1, song: 'mb', ph: [
  { at: 1, say: 'HARMINC ÉVE IDE JÁROK!', pat: [P.roll('kaposzta', 2, 1.8), P.arc('erme', 4, 11, 9)] },
  { at: .5, say: 'A FŐNÖKÖT KÉREM!', pat: [P.dash(2.3), P.roll('kaposzta', 3, 2.1), P.sum('galamb', 2, 4)] }] });
B('b_ia', 24, 48, 700, 'ÁNTSZ-ELLENŐR', 'A HIGIÉNIA ŐRE', { song: 'inspector', snd: 'boss_ia', ph: [
  { at: 1, say: 'HŰTŐK! HŐMÉRSÉKLET! MOST!', task: tk('homero', 3, 'MÉRD MEG A HŰTŐKET'), pat: [P.arc('csepp', 3, 13, 8), P.line('jegyzo', 2, 1.8)] },
  { at: .75, say: 'A HACCP-DOKUMENTÁCIÓT KÉREM!', task: tk('haccp', 4, 'GYŰJTSD ÖSSZE A HACCP-T'), pat: [P.arc('csepp', 5, 13, 8), P.rain('csep', 6, 12, 9)] },
  { at: .5, say: 'A TEJHABOSÍTÓHOZ KÜLÖN RONGY KELL!', task: tk('rongy', 3, 'SZEREZZ KÜLÖN RONGYOT'), pat: [P.fan('csepp', 7, 2, 12, 8), P.cloud('fust'), P.dash(2)] },
  { at: .25, say: 'EZ TEGNAP JÁRT LE!', task: tk('lejart', 4, 'DOBD KI A LEJÁRT TERMÉKET'), pat: [P.rain('csep', 9, 12, 9), P.fan('csepp', 9, 2.2, 12, 8), P.line('jegyzo', 3, 2.1)] }] });
/* ===== 4. NYUGATI ===== */
B('b_kiraly', 26, 52, 560, 'AZ ALULJÁRÓ KIRÁLYA', 'EZ AZ ÉN KÖNYÖKLŐM!', { mini: 1, song: 'mb2', ph: [
  { at: 1, say: 'EREDETI PÁRIZSI PARFÜM, TESÓ!', pat: [P.cloud('parf'), P.line('lanc', 3, 2.2, 14, 13)] },
  { at: .6, say: 'HANGOSÍTSD FEL!', pat: [P.roll('hangsz', 2, 1.9, 16, 17), P.arc('lanc', 4, 13, 13), P.cloud('parf')] },
  { at: .3, say: 'GALAMBOK! HOZZÁM!', pat: [P.sum('galamb', 3, 5), P.roll('hangsz', 3, 2.2, 16, 17), P.fan('lanc', 6, 2.1, 13, 13)] }] });
B('b_fokoz', 28, 54, 900, 'A FŐKÖZTERES', 'KÖZTERÜLET-HASZNÁLATI ENGEDÉLYT KÉREK!', { song: 'b4', ph: [
  { at: 1, say: 'ITT NEM LEHET MEGÁLLNI!', pat: [P.line('csekk2', 3, 2.2, 14, 13), P.arc('csekk2', 4, 13, 13), P.dash(2.1)] },
  { at: .66, say: 'A PLATFORM IS TILOSBAN ÁLL!', task: tk('artabla', 3, 'SZEREZD VISSZA A TÁBLÁKAT'), pat: [P.tow(), P.line('csekk2', 4, 2.4, 14, 13), P.rain('csekk2', 7, 13, 13)] },
  { at: .33, say: 'JEGYZŐKÖNYVET VESZÜNK FEL!', pat: [P.wall('jegyzo'), P.tow(), P.fan('csekk2', 7, 2.2, 13, 13), P.sum('kozter', 1, 2)] }] });
/* ===== 5. TESCO ===== */
B('b_proba', 24, 48, 480, 'A PRÓBAVÁSÁRLÓ', 'A LÁTHATATLAN VESZÉLY', { mini: 1, song: 'mb', ph: [
  { at: 1, say: 'JÓ NAPOT... CSAK NÉZELŐDÖM.', pat: [P.hide(), P.arc('csekk2', 3, 13, 13)] },
  { at: .5, say: 'NEM KÖSZÖNT RÁM SENKI!', pat: [P.hide(), P.aim('reklam', 3, 2.1), P.hide()] }] });
B('b_munka', 24, 50, 860, 'MUNKAÜGYI ELLENŐR', 'A JELENLÉTI ÍVEK URA', { song: 'inspector', snd: 'boss_im', ph: [
  { at: 1, say: 'A JELENLÉTI ÍVET SZERETNÉM LÁTNI!', task: tk('irat', 3, 'GYŰJTSD BE AZ ÍVEKET'), pat: [P.arc('iv', 3, 14, 12), P.line('jegyzo', 2, 1.9)] },
  { at: .66, say: 'EZ ELŐRE KI VAN TÖLTVE?!', task: tk('ember', 3, 'JELENTSD BE AZ EFO-SOKAT'), pat: [P.rain('iv', 7, 13, 12), P.arc('iv', 5, 14, 12), P.dash(2.2)] },
  { at: .33, say: 'VÉGTELEN DOKUMENTÁCIÓT KÉREK!', pat: [P.wall('jegyzo'), P.fan('iv', 8, 2.2, 13, 12), P.rain('jegyzo', 6, 15, 16)] }] });
/* ===== 6. SOPRON ===== */
B('b_terulet', 24, 50, 520, 'A TERÜLETI VEZETŐ', 'A VÁRATLAN LÁTOGATÁS', { mini: 1, song: 'mb2', ph: [
  { at: 1, say: 'CSAK ERRE JÁRTAM...', pat: [P.aim('msg', 2, 1.9), P.line('csekk2', 2, 2, 13, 13)] },
  { at: .5, say: 'EZ A PULT NEM ÍGY ÁLL A KÉPEN!', task: tk('artabla', 3, 'IGAZÍTSD MEG A TÁBLÁKAT'), pat: [P.dash(2.5), P.home('msg', 2), P.rain('ora', 5, 14, 14)] }] });
B('b_info', 24, 48, 940, 'AZ INFORMATIKUS', 'NÁLAM MŰKÖDIK.', { song: 'b6', ph: [
  { at: 1, say: 'NÁLAM MŰKÖDIK.', pat: [P.line('ip', 4, 2.4, 12, 10), P.sum('kabel', 2, 3), P.aim('hiba', 2, 1.8, 15, 16)] },
  { at: .66, say: 'INDÍTSD ÚJRA!', task: tk('halo', 3, 'INDÍTSD ÚJRA A ROUTEREKET'), pat: [P.lag('slow', 'FRISSÍTÉS TELEPÍTÉSE...'), P.heal(.05, 'ÚJRAINDÍTÁS KÉSZ'), P.fan('ip', 8, 2.2, 12, 10), P.tele()] },
  { at: .33, say: 'EZ NEM HOZZÁNK TARTOZIK.', pat: [P.wall('hiba'), P.sum('router', 1, 2), P.rain('hiba', 7, 14, 16), P.tele(), P.aim('ip', 4, 2.4, 12, 10)] }] });
/* ===== 7. BALATON ===== */
B('b_nyar', 44, 46, 1000, 'A NYÁRI SZEZON', 'EGY KISZOLGÁLT VENDÉG = KETTŐ ÚJ', { queue: ['strando', 'n_furdo', 'n_turista', 'n_vevo1', 'n_vevo2', 'strando', 'n_furdo'], song: 'b7', spd: .35, ph: [
  { at: 1, say: 'A SOR VÉGE HOL VAN?', pat: [P.sum('strando', 1, 3), P.arc('labda', 3, 13, 12), P.roll('labda', 2, 2, 13, 12)] },
  { at: .66, say: 'JEGESKÁVÉT, DE FORRÓN!', task: tk('kartya', 4, 'SZOLGÁLD KI ŐKET'), pat: [P.sum('vasarlo', 2, 4), P.rain('csep', 8, 12, 9), P.arc('erme', 5, 11, 9)] },
  { at: .33, say: 'JÖTT MÉG EGY BUSZ!', pat: [P.sum('bicikl', 1, 4), P.sum('strando', 2, 5), P.rain('labda', 7, 13, 12), P.dash(1.8)] }] });
/* ===== 8. KÖNYVELÉS ===== */
B('b_nav', 24, 50, 620, 'NAV-ELLENŐR', 'A NYUGTA VADÁSZA', { mini: 1, song: 'inspector', snd: 'boss_in', ph: [
  { at: 1, say: 'NYUGTÁT KAPTAM ERRŐL A KIFLIRŐL?', task: tk('kassza', 3, 'ZÁRD LE A KASSZÁKAT'), pat: [P.line('nyugta', 3, 2.2, 14, 12), P.arc('nyugta', 4, 13, 12)] },
  { at: .5, say: 'ONLINE LÁTOM ÖNT.', pat: [P.rain('kgep', 5, 20, 16), P.line('nyugta', 4, 2.5, 14, 12), P.aim('csekk2', 3, 2.2, 14, 13)] }] });
B('b_konyv', 24, 50, 1050, 'A KÖNYVELŐ', 'EZ A KÉT FORINT HONNAN VAN?', { song: 'b8', ph: [
  { at: 1, say: 'HIÁNYZIK EGY BIZONYLAT!', task: tk('beszam', 3, 'KERESD MEG A BIZONYLATOKAT'), pat: [P.arc('szamla', 4, 13, 13), P.line('xls', 3, 2, 14, 15)] },
  { at: .66, say: 'AZ R_KEEPER ÉS A NAV NEM EGYEZIK!', task: tk('ft', 2, 'KERESD MEG A KÉT FORINTOT'), pat: [P.fan('cella', 8, 2.1, 13, 12), P.sum('nulla', 1, 3), P.lag('slow', 'KÖRKÖRÖS HIVATKOZÁS!')] },
  { at: .33, say: 'EZT MÉG EGYSZER ÁTSZÁMOLJUK!', pat: [P.rain('cella', 9, 13, 12), P.wall('xls'), P.sum('hiv', 2, 4), P.fan('szamla', 8, 2.3, 13, 13)] }] });
/* ===== 9. DECEMBER 23. ===== */
B('b_sanyi', 28, 50, 640, 'SANYI', 'ÉN NEM SZOKTAM ELŐRE RENDELNI.', { mini: 1, song: 'mb', ph: [
  { at: 1, say: '12 DIÓS ÉS 8 MÁKOS KELLENE!', pat: [P.arc('bejgli', 4, 14, 13), P.roll('bejgli', 2, 2.1, 14, 13)] },
  { at: .5, say: 'TAVALY IS VOLT MÉG ILYENKOR!', pat: [P.dash(2.6), P.rain('bejgli', 8, 14, 13), P.roll('bejgli', 3, 2.4, 14, 13)] }] });
B('b_tuz', 26, 50, 700, 'TŰZVÉDELMI ELLENŐR', 'A LEJÁRT POROLTÓK RÉME', { mini: 1, song: 'inspector', snd: 'boss_it', ph: [
  { at: 1, say: 'KI ZÁRTA EL A MENEKÜLŐUTAT?', task: tk('olto', 3, 'ELLENŐRIZD SORRENDBEN'), pat: [P.foam(), P.arc('jegyzo', 3, 14, 15)] },
  { at: .5, say: 'EZ A POROLTÓ 2009-ES!', task: tk('olto', 4, 'CSERÉLD LE SORRENDBEN'), pat: [P.foam(), P.cloud('fust'), P.sum('suto', 1, 2), P.dash(2.2)] }] });
B('b_hads', 60, 46, 1200, 'A KARÁCSONYI HADSEREG', 'EGYSZERRE JÖTTEK. MIND.', { queue: ['csomagos', 'n_vevo3', 'csomagos', 'vasarlo', 'n_vevo2', 'csomagos', 'kofa'], song: 'b9', spd: .5, ph: [
  { at: 1, say: '1. HULLÁM: A KORÁN KELŐK', pat: [P.sum('csomagos', 2, 4), P.arc('bejgli', 3, 13, 13)] },
  { at: .75, say: '2. HULLÁM: AKIK MÉG BEUGRANAK', task: tk('kartya', 3, 'SZOLGÁLD KI ŐKET'), pat: [P.sum('hoember', 1, 3), P.rain('bejgli', 7, 13, 13), P.sum('telefons', 1, 4)] },
  { at: .5, say: '3. HULLÁM: ELFOGYOTT A KENYÉR', pat: [P.sum('bejglis', 2, 4), P.roll('bejgli', 3, 2.3, 14, 13), P.dash(2)] },
  { at: .25, say: '4. HULLÁM: ZÁRÁS ELŐTT 1 PERCCEL', pat: [P.sum('csomagos', 2, 5), P.fan('bejgli', 8, 2.3, 13, 13), P.rain('bejgli', 9, 13, 13)] }] });
/* ===== 10. KÖZPONT ===== */
B('b_norbi', 26, 52, 900, 'NORBI', 'CSAK EGY GYORS KÉRDÉS.', { mini: 1, song: 'mb2', sub2: 'A HÁLÓZATI VEZETŐ', ph: [
  { at: 1, say: 'CSAK EGY GYORS KÉRDÉS.', pat: [P.home('msg', 3), P.sum('telefons', 1, 3), P.line('ora', 3, 2.1, 14, 14)] },
  { at: .5, say: 'A HATÁRIDŐ TEGNAPRA MÓDOSULT.', pat: [P.rain('ora', 7, 14, 14), P.num('+1 ÜZLET', 'csekk2', 6), P.home('msg', 4)] },
  { at: .15, rv: 1, heal: .5, say: 'ERRŐL BESZÉLJÜNK INKÁBB TELEFONON.', pat: [P.sum('telefons', 2, 4), P.fan('msg', 8, 2.2, 13, 15), P.dash(2.6), P.home('msg', 4)] }] });
/* ===== ZÁRÓ TRIÓ ===== */
B('b_la', 28, 58, 10000, 'LIPÓTI ELLENŐR', 'A HÁLÓZAT RÉMÁLMA', { final: 1, mul: 5, song: 'f1', scene: 'la', rvs: 'la2', wait: 50, revive: .5, ph: [
  { at: 1, say: 'EZT MÁR A MÚLTKOR IS JELEZTÜK!', pat: [P.line('jegyzo', 3, 2.1, 15, 16), P.arc('gumi', 5, 12, 12), P.arc('korom', 4, 13, 12), P.dash(2.2)] },
  { at: .75, say: 'SZERETNÉM MEGKÉRDEZNI, MI ENNEK AZ OKA?', task: tk('beszam', 3, 'PÓTOLD A TÁBLÁZATOKAT'), pat: [P.wall('xls'), P.rain('xls', 8, 14, 15), P.fan('csekk2', 8, 2.2, 13, 13)] },
  { at: .5, say: 'A WI-FI HASZNÁLATA TOVÁBBRA IS TILOS!', task: tk('mobil', 3, 'SZEREZZ MOBILINTERNETET'), pat: [P.lag('slow', 'NINCS TÉRERŐ...'), P.aim('qr', 4, 2.2, 14, 14), P.rain('homer', 8, 13, 12), P.home('ora', 3)] },
  { at: .25, say: 'KÉREK EGY MÁSIK FOTÓT!', task: tk('foto', 2, 'FOTÓZD LE A KÁVÉGÉPET'), pat: [P.arc('csep', 6, 12, 9), P.line('jegyzo', 3, 2.4, 15, 16), P.fan('gumi', 9, 2.2, 12, 12)] },
  { at: 0, rv: 1, say: 'A PÓTLÁST SZERETNÉM VISSZAELLENŐRIZNI.', rush: 1, pat: [P.wall('jegyzo'), P.rain('xls', 9, 14, 15), P.aim('qr', 4, 2.4, 14, 14), P.fan('gumi', 10, 2.4, 12, 12), P.dash(3), P.bolt(4), P.home('ora', 3)] }] });
B('b_balint', 30, 58, 15000, 'BÁLINT', 'A HATÁRIDŐK URA', { final: 1, mul: 6.5, song: 'f2', scene: 'balint', rvs: 'balint2', wait: 46, revive: .5, ph: [
  { at: 1, say: 'CSAK ÖT PERC LESZ.', pat: [P.line('xls', 4, 2.2, 14, 15), P.rain('ora', 7, 14, 14), P.sum('telefons', 1, 3), P.arc('xls', 4, 14, 15)] },
  { at: .75, say: 'EZT MÉG MA MEG KELLENE CSINÁLNI.', rush: 1, task: tk('hivas', 4, 'VEDD FEL A HÍVÁSOKAT'), pat: [P.num('35 ÜZLET', 'msg', 10), P.home('msg', 4), P.sum('hatarido', 2, 4), P.aim('ora', 4, 2.3, 14, 14)] },
  { at: .5, say: 'MAXIMUM EGGYEL TÖBB ÜZLET.', num14: 1, task: tk('gep', 4, 'NYISD KI A BOLTOKAT'), pat: [P.num('14 ÜZLET!', 'csekk2', 12), P.wall('xls'), P.fan('msg', 9, 2.3, 13, 15), P.sum('nyomtato', 1, 3)] },
  { at: .25, say: 'UGYANEZT A FORGALMAT KELL HOZNI.', half: 1, pat: [P.dash(2.8), P.bolt(4), P.rain('xls', 9, 14, 15), P.sum('iratr', 2, 4), P.slam('xls')] },
  { at: 0, rv: 1, say: 'JA, MÉG VALAMI! CSAK EGY UTOLSÓ DOLOG.', rush: 1, pat: [P.bolt(5), P.num('MÉG EGY UTOLSÓ', 'ora', 12), P.wall('xls'), P.fan('ora', 10, 2.5, 13, 14), P.slam('msg'), P.home('msg', 5), P.dash(3.2)] }] });
B('b_los', 84, 72, 20000, 'LOS', 'LIVING OPERATIONS SYSTEM', { final: 1, mul: 8, song: 'f3', scene: 'los', mv: 'hover', nostomp: 0, wait: 48, ph: [
  { at: 1, say: 'A CSILLAGGAL JELÖLT MEZŐ KÖTELEZŐ!', task: tk('beszam', 3, 'TÖLTSD KI A MEZŐKET'), pat: [P.rain('mezo', 8, 14, 14), P.aim('mezo', 3, 2, 14, 14), P.wall('mezo')] },
  { at: .8, say: 'SIKERTELEN MENTÉS.', pat: [P.aim('hiba', 4, 2.1, 15, 16), P.heal(.03, 'MENTÉS VISSZAVONVA'), P.fan('hiba', 8, 2.1, 15, 16)] },
  { at: .6, say: 'A MUNKAMENET LEJÁRT.', task: tk('kartya', 3, 'JELENTKEZZ BE ÚJRA'), pat: [P.bolt(5), P.lag('slow', 'ÚJRACSATLAKOZÁS...'), P.rain('ora', 8, 14, 14), P.sum('uzenet', 2, 4)] },
  { at: .4, say: 'HIÁNYZÓ MELLÉKLET. NINCS INTERNET.', task: tk('halo', 3, 'KAPCSOLÓDJ A HÁLÓZATRA'), pat: [P.lag('nosp', 'KAPCSOLATI HIBA'), P.wall('hiba'), P.sum('hiv', 2, 4), P.fan('mezo', 9, 2.3, 14, 14)] },
  { at: .2, say: 'BIZTOSAN KILÉPSZ MENTÉS NÉLKÜL?', rush: 1, pat: [P.bolt(6), P.tele(), P.rain('hiba', 10, 15, 16), P.fan('hiba', 11, 2.4, 14, 16), P.wall('mezo'), P.lag('slow', 'VÉLETLEN OLDALFRISSÍTÉS')] }] });

function start(S, e, D) {
  const p = D.ph[e.pi]; e.st = 'walk'; e.w8 = 0; e.pn = Math.floor(rnd(S) * p.pat.length); e.hid = 0; e.cap = e.hp; S.ev.push(['bsay', e.k, p.say, e.pi]); S.half = p.half ? 1 : 0; e.rush = p.rush ? 1 : 0; if (p.num14) S.ev.push(['num14']);
  S.tasks.length = 0; e.shield = 0; if (p.task) { e.shield = 1; e.tl = p.task.l; C.newTasks(S, e, p.task.k, p.task.n); }
}
G.Core.bossAI = function (S, e, h, dx, cx) {
  const D = BO[e.k], a = S.arenas[S.ar]; e.w8++; e.f = 0;
  if (e.hp === undefined) { e.hp = e.mh = Math.round(D.hp * (S.mod.bhp || 1)); e.pi = 0; e.st = 'init'; e.d = -1; }
  if (e.st === 'init') { e.st = 'intro'; e.w8 = 0; e.hid = 0; S.tasks.length = 0; e.y0 = undefined; }
  const p = D.ph[e.pi], hov = D.mv === 'hover'; e.vx = 0;
  if (D.grow) { const q = 1 - e.hp / e.mh; e.gr = 1 + q * .5; }
  if (e.st === 'intro') { e.d = sg(dx) || 1; e.f = e.w8 > 40 ? 2 : 0; if (e.w8 > 130) start(S, e, D); }
  else if (e.st === 'roar') { e.f = 4; if (e.w8 > 64) start(S, e, D); }
  else if (e.st === 'fake') { e.f = 4; if (e.w8 === 1) { S.pr.length = S.hz.length = S.tasks.length = 0; for (const q of S.en) if (q.sum) q.dead = 1; S.ev.push(['fakewin', e.k]); } if (e.w8 > (D.fk || 300)) { e.hp = e.mh * (D.ph[e.pi + 1].at || D.revive); e.rv = 1; e.pi++; S.ev.push(['revive', e.k]); start(S, e, D); } }
  else {
    const nx = D.ph[e.pi + 1];
    if (e.hp <= 0 && (!nx || !nx.rv)) return void C.bossDead(S, e, cx);
    if (nx && nx.rv && e.hp <= nx.at * e.mh) { e.st = 'fake'; e.w8 = 0; e.hid = 0; return; }
    if (nx && e.hp <= nx.at * e.mh) { e.hp = Math.max(e.hp, nx.at * e.mh); if (nx.heal) { e.hp = nx.heal * e.mh; S.ev.push(['heal', cx, e.y]); } e.pi++; e.st = 'roar'; e.w8 = 0; e.hid = 0; S.pr.length = 0; S.sp = Math.min(200, S.sp + 40); S.it.push({ k: 'w_' + C.WP[C.RW[Math.floor(rnd(S) * C.RW.length)]].k, x: (a.x0 + a.x1) / 2 + (rnd(S) - .5) * 120, y: a.fy - 12 }); S.ev.push(['roar'], ['phase', cx, e.y]); return; }
    if (e.shield && S.tasks.length && S.tasks.every(q => q.done)) { e.shield = 0; e.st = 'shock'; e.w8 = 0; S.pr.length = 0; S.ev.push(['open', cx, e.y]); }
    if (e.st === 'shock') { e.f = 4; if (e.w8 > 110) { e.st = 'walk'; e.w8 = 0; } }
    else if (e.st === 'hit') { e.st = 'walk'; e.w8 = 0; }
    else if (e.st === 'walk') { if (Math.abs(dx) > 16) e.d = sg(dx); const v = D.spd * (e.rush ? 1.5 : 1); if (Math.abs(dx) > (D.t1 || 86)) e.vx = e.d * v; else if (Math.abs(dx) < (D.t0 || 46)) e.vx = -e.d * v * .7; if (D.mv === 'hop' && e.g && e.w8 % 40 === 20) e.vy = -2.6; if (e.w8 > D.wait * (e.rush ? .62 : 1)) { e.st = 'warn'; e.w8 = 0; e.pn = (e.pn + 1 + Math.floor(rnd(S) * Math.max(1, p.pat.length - 1))) % p.pat.length; S.ev.push(['warn', e.k, cx, e.y]); } }
    else if (e.st === 'warn') { e.f = 2; if (e.w8 > (e.wl16 || (e.rush ? 18 : 28))) { e.wl16 = 0; e.st = 'atk'; e.w8 = 0; } }
    else if (e.st === 'atk') { e.f = 3; const o = e.vy; if ((e.sp16 || p.pat[e.pn % p.pat.length])(S, e, h, dx, cx, a, e.w8)) { e.st = 'walk'; e.w8 = 0; } }
    if (S.t % 1500 === 0) S.it.push({ k: 'w_' + C.WP[C.RW[Math.floor(rnd(S) * C.RW.length)]].k, x: h.x + (h.x > (a.x0 + a.x1) / 2 ? -80 : 80), y: a.fy - 12 });
  }
  if (hov) { if (e.y0 === undefined) e.y0 = a.fy - e.h - 8; e.x += e.vx; e.y += (e.y0 - 10 + Math.sin(S.t / 32) * 12 - e.y) * .06; e.g = 1; } else phys(S, e);
};
G.Core.P = P;
})(typeof window !== 'undefined' ? window : globalThis);
