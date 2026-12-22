/* 5.0: a két legendás karakter – A Lipóti Mágus és Szent Lipót.
   1. rész: képességek (játékmag)  2. rész: szövegek  3. rész: látvány */
(function (G) {
'use strict';
const C = G.Core, { T, dmg, spawn, solid, tile, rnd } = C, L = C.LEG;
const near = (S, x, r) => Math.abs(x - S.h.x) < r, el = S => S.en.filter(e => !e.dead && !e.hid && (e.ai === undefined ? near(S, e.x, 300) : e.ai === S.ar));
const lov = (S, o) => S.bl.push(Object.assign({ i: 0, vx: 0, vy: 0, g: 0, s: 12, w: 12, h: 12, l: 90, d: 12, ht: [], mg: 1 }, o));
/* a szabad légtér teteje x fölött */
const eg = (S, x, y) => { let r = Math.floor(y / T); const c = Math.max(0, Math.min(S.w - 1, Math.floor(x / T))), m = Math.max(0, r - 9); while (r > m && !solid(tile(S, c, r - 1))) r--; return r * T + 2; };
/* ---- A LIPÓTI MÁGUS ---- */
C.CHR.magus = { hp: 125, v: 2.05, at: 1.2, df: 1 };
C.PROJ = ['KEMENCECSERE', 'TERMÉKBEVEZETÉS', 'INFORMÁCIÓHIÁNY', 'HATÁRIDŐ TÖRÖLVE', 'KEMENCE 2.0'];
function zavar(S, e, n) { if (e.dead) return; if (e.ai !== undefined) { if (e.ai !== S.ar) return; e.zav = n; } else if (near(S, e.x, 460)) e.zav = n; }
L.magus = {
  lo(S, b) { b.ex = 1; b.r = 28; b.tk = S.st.shots % 5; b.lg = 1; },
  spec(S, h) { S.spc = { l: 600, m: 600 }; const y = eg(S, h.x + 6, h.y); S.pl = C.PROJ.map((n, i) => ({ i, n, x: h.x + 6 + (i - 2) * 58, y: Math.max(y + 16, h.y - 76 - (i & 1) * 22), t: -i * 34 })); for (const e of S.en) zavar(S, e, 600); },
  tick(S, h, l) {
    const t = 600 - l; for (const p of S.pl || []) p.t++; if (t % 34 === 1 && t < 170) S.ev.push(['portal', S.pl[t / 34 | 0]]);
    for (const e of S.en) if (!e.zav && (e.ai === undefined || e.ai === S.ar)) zavar(S, e, l);
    if (t === 90 || t === 230 || t === 370 || t === 510) { const q = el(S), e = q.find(z => z.ai !== undefined) || q[0], x = e ? e.x + e.w / 2 : h.x + 6 + h.d * 70, y = eg(S, x, e ? e.y : h.y); lov(S, { x: x - 17, y, vy: 1, g: .22, s: 34, w: 34, h: 34, l: 200, d: 60, ex: 1, r: 62, kem: 1 }); S.ev.push(['kemence', x, y]); }
    if (t > 70 && t % 12 === 0) { const q = el(S), e = q.length && rnd(S) < .55 ? q[Math.floor(rnd(S) * q.length)] : null, x = e ? e.x + e.w / 2 + (rnd(S) - .5) * 20 : h.x + (rnd(S) - .5) * 300; lov(S, { x: x - 6, y: eg(S, x, h.y), vy: 1.6, vx: (rnd(S) - .5) * .8, g: .1, l: 120, d: 14, ex: 1, r: 26, tk: t / 12 % 5, lg: 1 }); }
  }
};
/* ---- SZENT LIPÓT ---- */
C.CHR.lipot = { hp: 180, v: 1.88, at: 1.05, df: .78 };
const SEL = new Set('kovasz zsemle dough evil muffin flour bejglis'.split(' ')), PEK = ['kifli', 'kenyer', 'bagett', 'csiga', 'pogacsa'];
L.lipot = {
  lo(S, b) { b.pc = 1; b.gk = 1; b.s = b.w = b.h = 12; },
  spec(S, h) {
    S.spc = { l: 600, m: 600 }; S.god = Math.max(S.god, 600); S.hp = Math.min(S.mhp, S.hp + 80); S.hz.length = 0; S.pr.length = 0;
    /* minden selejt friss pékáruvá változik */
    for (const e of S.en) if (!e.dead && e.ai === undefined && SEL.has(e.k) && near(S, e.x, 460)) { e.dead = 1; S.score += 200; for (let i = 0; i < 2; i++) S.it.push({ k: PEK[(e.id + i) % 5], x: e.x + e.w / 2 + i * 12 - 6, y: e.y + e.h - 12, dup: 1 }); S.ev.push(['atvalt', e.x + e.w / 2, e.y + e.h / 2]); }
    /* a pálya kiflijei megduplázódnak; minden darab csak egyszer */
    let n = 0; for (const i of S.it.slice()) if (!i.got && !i.dup && i.k === 'kifli') { i.dup = 1; S.it.push({ k: 'kifli', x: i.x + 8, y: i.y - 9, dup: 1 }); n++; } S.ev.push(['dupla', n]);
  },
  tick(S, h, l) { const t = 600 - l; if (t > 60 && t % 9 === 0) { const q = el(S), e = q.length && rnd(S) < .5 ? q[Math.floor(rnd(S) * q.length)] : null, x = e ? e.x + e.w / 2 + (rnd(S) - .5) * 16 : h.x + (rnd(S) - .5) * 320; lov(S, { x: x - 8, y: h.y - 150, vy: 3.4, vx: (rnd(S) - .5) * .5, s: 16, w: 16, h: 16, l: 62, d: 20, pc: 1, gh: 1, ar: 1 }); } },
  /* isteni gondviselés: pályánként egyszer feltámad */
  fel(S, es) { if (S.fel) return 0; S.fel = 1; if (es) { S.fh = 1; return 1; } S.hp = Math.round(S.mhp * .5); S.god = Math.max(S.god, 150); S.h.inv = 150; S.h.stun = 0; S.pr.length = 0; S.ev.push(['feltam']); return 1; }
};
})(typeof window !== 'undefined' ? window : globalThis);

(function (G) {
'use strict';
const D = G.DATA; if (!D || !D.CHAR) return;
Object.assign(D.CHAR, {
  magus: { leg: 1, n: 'A LIPÓTI MÁGUS', t: 'LEGENDÁS KARAKTER', q: '"HA ELINDULT A FEJEMBEN, AKKOR ELINDULT."', q2: 'TERMÉKBEVEZETÉS INFORMÁCIÓ NÉLKÜL. PROJEKTINDÍTÁS GONDOLATBÓL. KEMENCECSERE KEMENCE NÉLKÜL.', st: [['SEBESSÉG', 4], ['TÁMADÁS', 5], ['VÉDELEM', 3], ['MÁGIA', 5], ['KOMMUNIKÁCIÓ', 0], ['PROJEKTINDÍTÁS', 5], ['PROJEKTBEFEJEZÉS', 0]], sp: 'GONDOLATBÓL PROJEKT', sd: '10 MP: ÖT PROJEKT INDUL. KEMENCE HULL, TERMÉK ZÁPOROZIK, A BOSS NEM TÁMAD', say: 'ÉN ÚGY TUDTAM, EZ MÁR ELINDULT!', pa: 'FOLYAMATBAN: A NEGATÍV ESEMÉNYEK 30%-A ELHALASZTÓDIK', rel: 'A SOSEM LÁTOTT ÁRTÁBLA', win: 'EZ MÁR A FEJEMBEN IS KÉSZ VOLT.', lose: 'A FELTÁMADÁS MÁR EL LETT INDÍTVA.', c: '#7a3ab0',
    be: ['ÁRTÁBLA? MAJD LESZ.', 'OKTATÁS? FOLYAMATBAN.', 'INFORMÁCIÓ? ÚTON VAN.', 'TERMÉK? ÉRZÉSRE JÓ.', 'ERRŐL NEM KAPTATOK E-MAILT?', 'AZT HITTEM, EZT MÁR MEGBESZÉLTÜK.', 'A KEMENCE MÁR MEG VAN RENDELVE. SZERINTEM.'],
    pb: { b_la: [[1, 'HOL VANNAK AZ ÚJ TERMÉKEK ÁRTÁBLÁI?'], [0, 'MILYEN ÚJ TERMÉKEK?'], [1, 'AMIKET TEGNAP BEVEZETTÉL.'], [0, 'JA, AZOK MÁR KINT VANNAK?']], b_balint: [[1, 'HOL TART A PROJEKT?'], [0, 'ELINDULT.'], [1, 'MIKOR?'], [0, 'MOST, HOGY KÉRDEZTED.']], b_los: [[1, 'KÖTELEZŐ MEZŐ NINCS KITÖLTVE.'], [0, 'GONDOLATBAN KITÖLTÖTTEM.']] } },
  lipot: { leg: 1, n: 'SZENT LIPÓT', t: 'A PÉKSÉGEK VÉDŐSZENTJE - LEGENDÁS KARAKTER', q: '"PATRÓNUSA AZOKNAK, AKIK ZÁRÁS ELŐTT MÉG ÚJ KENYERET SÜTNEK."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 4], ['VÉDELEM', 5], ['ISTENI ERŐ', 5], ['SELEJTTŰRÉS', 0], ['KENYÉRSZAPORÍTÁS', 5]], sp: 'A KENYÉRSZAPORÍTÁS CSODÁJA', sd: '10 MP SÉRTHETETLEN, +80 HP, KENYÉRZÁPOR, DUPLA KIFLI, A SELEJT MEGFRISSÜL', say: 'LEGYEN KENYÉR!', pa: 'ISTENI GONDVISELÉS: PÁLYÁNKÉNT EGYSZER FELTÁMAD', rel: 'AZ ELSŐ MEGSZENTELT KIFLI', win: 'MINDENKINEK JUTOTT. ÉS MÉG MARADT IS.', lose: 'AZ ÚR ADTA, A LELTÁR ELVETTE.', c: '#e0a83a',
    be: ['AKI NEM SÜT, NE IS EGYÉK.', 'A SELEJT BŰN, FIAM.', 'BOCSÁSD MEG NEKIK, MERT NEM TUDJÁK, MIT RENDELNEK.', 'MINDENNAPI KENYERÜNKET IDŐBEN RENDELD MEG.', 'NE VÍGY MINKET LELTÁRHIÁNYBA.', 'SZABADÍTS MEG A SELEJTTŐL.', 'AZ ÚR MINDENT LÁT. A KAMERA IS.', 'HÉTKOR ZÁRUNK, FÉL HÉTKOR MÉG BELEFÉR EGY SÜTÉS.'],
    pb: { b_la: [[1, 'A HAJHÁLÓ HOL VAN?'], [0, 'GLÓRIÁM VAN, GYERMEKEM.'], [1, 'AZ NEM ELFOGADOTT MUNKARUHÁZAT.']], b_balint: [[1, 'MEG TUDNÁD DUPLÁZNI A FORGALMAT?'], [0, 'CSODÁKRA KÉPES VAGYOK, DE AZÉRT MINDENNEK VAN HATÁRA.']], b_los: [[0, 'TÁVOZZ TŐLEM, SÁTÁN!'], [1, 'A NAPI VEZETŐI BESZÁMOLÓD MÉG NINCS RÖGZÍTVE.'], [0, 'AKKOR AZ ATYA SEGÍTSEN RAJTUNK.']] } }
});
D.CHK = ['gabor', 'bnorbi', 'nnorbi', 'joci', 'pek', 'magus', 'lipot'];
D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('A LIPÓTI MÁGUS', 'SZENT LIPÓT');
/* a főellenség átvezetője végén az adott karakter titkos párbeszéde; koppintásra soronként halad */
D.jel = (sc, b, ch) => { const p = D.CHAR[ch] && D.CHAR[ch].pb && D.CHAR[ch].pb[b]; return p ? D.SC[sc].concat(p.map((q, i) => ({ k: 'parb', b, ch, ki: q[0], s: q[1], i, t: 100 + q[1].length * 2 }))) : D.SC[sc]; };
})(typeof window !== 'undefined' ? window : globalThis);

(function (G) {
'use strict';
G.LegKep = function (api) {
  const { X, A, txt, wrap, P, COL } = api, R = Math.random, K = {}, D = G.DATA, ARANY = ['#fff7c0', '#ffd84a', '#f0a93a', '#a8641c'];
  const rc = (x, y, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(x), Math.round(y), w, h); }, kep = (n, x, y, z, fl, al) => { const r = A[n]; if (!r) return; X.save(); X.globalAlpha *= al === undefined ? 1 : al; X.translate(Math.round(x), Math.round(y)); X.scale((fl ? -1 : 1) * (z || 1), z || 1); X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3] >> 1, r[2], r[3]); X.restore(); };
  K.is = c => c === 'magus' || c === 'lipot'; K.gun = (c, w) => !w && c === 'magus' ? 'g_palca' : !w && c === 'lipot' ? 'g_merleg' : 0;
  const csill = (x, y, s, c) => { rc(x - s, y, s * 2 + 1, 1, c); rc(x, y - s, 1, s * 2 + 1, c); };
  /* sugarak egy pontból */
  const sug = (x, y, n, len, c, al, fr, w) => { X.fillStyle = c; for (let i = 0; i < n; i++) { X.globalAlpha = al * (.6 + .4 * Math.sin(fr / 11 + i * 2)); const a = i / n * 6.283 + fr / 190; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); X.lineTo(x + Math.cos(a + (w || .16)) * len, y + Math.sin(a + (w || .16)) * len); X.fill(); } X.globalAlpha = 1; };
  /* lebegő részecskék, fényudvar a karakter mögött és előtt; z: nagyítás */
  K.hatul = (c, x, y, z, fr) => { if (c === 'lipot') { for (let i = 4; i > 0; i--) { X.globalAlpha = .07; X.fillStyle = '#ffe27a'; X.beginPath(); X.arc(x, y - 38 * z, (12 + i * 6 + Math.sin(fr / 18) * 2) * z, 0, 7); X.fill(); } X.globalAlpha = 1; sug(x, y - 38 * z, 10, 44 * z, '#ffe27a', .16, fr); K.kor(c, x, y, z, fr, 0); } else if (c === 'magus') K.kor(c, x, y, z, fr, 0); };
  K.kor = (c, x, y, z, fr, elol) => { const n = c === 'lipot' ? 4 : 7; for (let i = 0; i < n; i++) { const a = fr / (c === 'lipot' ? 46 : 32) + i / n * 6.283, s = Math.sin(a); if ((s > 0) !== !!elol) continue; const px = x + Math.cos(a) * (23 + (i % 3) * 3) * z, py = y - (24 - s * 6 + Math.sin(fr / 21 + i * 1.7) * 8) * z; if (c === 'lipot') kep('lg_buza', px, py, z, Math.cos(a) < 0, .95); else csill(px, py, (i + (fr >> 3)) % 3 === 0 ? 2 * z : z, ['#ffe88a', '#c89aff', '#8af0ff'][i % 3]); } };
  /* lövedék: true, ha ez rajzolta ki */
  K.lo = (b, x, y, fr) => {
    if (b.kem) { kep('lg_kemence', x, y, 1); if (fr & 1) P(b.x + R() * 34, b.y, 0, -1, ['#ff8a1c', '#ffe88a', '#5a4a44'][fr % 3], 20, 0, 3); return 1; }
    if (b.gk) { X.globalAlpha = .3; X.fillStyle = '#ffe88a'; X.beginPath(); X.arc(x, y, 11 + (fr & 2), 0, 7); X.fill(); X.globalAlpha = 1; X.save(); X.translate(Math.round(x), Math.round(y)); X.rotate(Math.floor(fr / 3) * Math.PI / 2 * (b.vx < 0 ? -1 : 1)); const r = A.lg_kifli; X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3] >> 1, r[2], r[3]); X.restore(); P(b.x + 6, b.y + 6, -b.vx * .1, (R() - .5) * .5, ARANY[fr & 1], 16, 0, 2); return 1; }
    if (b.ar) { X.globalAlpha = .28; rc(x - 5, y - 44, 10, 42, '#ffe88a'); X.globalAlpha = 1; kep('lg_cipo', x, y, 1); if (fr % 3 === 0) P(b.x + 8, b.y, (R() - .5) * .6, .4, '#ffe88a', 18, 0, 2); return 1; }
    if (b.tk !== undefined) { X.save(); X.translate(Math.round(x), Math.round(y)); X.rotate(Math.floor(fr / 4) * Math.PI / 2); const r = A['lg_t' + (b.tk | 0)]; X.drawImage(api.img, r[0], r[1], r[2], r[3], -r[2] >> 1, -r[3] >> 1, r[2], r[3]); X.restore(); if (fr & 1) P(b.x + 6, b.y + 6, (R() - .5) * .6, (R() - .5) * .6, ['#c89aff', '#ffe88a', '#8af0ff'][fr % 3], 18, 0, 2); return 1; }
    return 0;
  };
  const portal = (x, y, r, fr, i) => { for (let q = 4; q > 0; q--) { X.fillStyle = ['#140428', '#3a1070', '#7a3ab0', '#c89aff'][q - 1]; X.beginPath(); X.ellipse(x, y, r * (.45 + q * .14), r * (.5 + q * .2), 0, 0, 7); X.fill(); } X.fillStyle = '#0a0214'; X.beginPath(); X.ellipse(x, y, r * .5, r * .62, 0, 0, 7); X.fill(); for (let q = 0; q < 9; q++) { const a = q * .7 + fr / 9 + i, d = r * (.2 + ((q * 7 + fr) % 30) / 30 * .8); rc(x + Math.cos(a) * d * .9, y + Math.sin(a) * d * 1.2, 2, 2, ['#ffe88a', '#fff', '#c89aff'][q % 3]); } };
  /* a képesség látványa a világban, az ellenfelek után */
  K.vilag = (S, cx, cy, VW, VH, fr) => {
    const l = S.spc && K.is(S.ch) ? S.spc.l : -1, t = 600 - l;
    if (l >= 0 && S.ch === 'lipot') { const n = Math.min(1, t / 30) * Math.min(1, l / 40); X.globalAlpha = n * (t < 90 ? .62 : .3); X.fillStyle = '#140a24'; X.fillRect(0, 0, VW, VH); X.globalAlpha = 1; const q = Math.min(1, Math.max(0, (t - 34) / 50)) * n, mx = S.h.x + 6 - cx; if (q > 0) { for (let i = 0; i < 9; i++) { X.globalAlpha = q * (.10 + .05 * Math.sin(fr / 9 + i * 2)); X.fillStyle = i & 1 ? '#fff3b0' : '#ffd84a'; const a = (i - 4) * .17 + Math.sin(fr / 80) * .05, w = 16 + (i * 7) % 20; X.beginPath(); X.moveTo(mx + (i - 4) * 9, 0); X.lineTo(mx + (i - 4) * 9 + 8, 0); X.lineTo(mx + Math.tan(a) * VH + (i - 4) * 18 + w, VH); X.lineTo(mx + Math.tan(a) * VH + (i - 4) * 18 - w, VH); X.fill(); } X.globalAlpha = q * .8; X.fillStyle = '#fff7d0'; X.beginPath(); X.ellipse(mx, 0, 86 * q, 13 * q, 0, 0, 7); X.fill(); X.globalAlpha = q; for (let i = 0; i < 9; i++) { X.fillStyle = i & 1 ? '#fff' : '#e8dcff'; X.beginPath(); X.ellipse(mx + (i < 5 ? -1 : 1) * (52 + (i % 5) * 26) * (.6 + q * .4), 4 + (i * 5) % 9, 26, 11, 0, 0, 7); X.fill(); } X.globalAlpha = 1; } }
    if (l >= 0 && S.ch === 'magus') { X.globalAlpha = .2 * Math.min(1, t / 20) * Math.min(1, l / 30); X.fillStyle = '#2a0a50'; X.fillRect(0, 0, VW, VH); X.globalAlpha = 1; for (const p of S.pl || []) if (p.t > 0 && l > 30) { const q = Math.min(1, p.t / 16) * Math.min(1, (l - 30) / 20), x = p.x - cx, y = p.y - cy; portal(x, y, 15 * q, fr, p.i); const w = p.n.length * 3 + 3; if (p.t < 34) txt(p.n, Math.max(w, Math.min(VW - w, x)), y - 31 - (p.i & 1) * 2, ['#ffb03a', '#ffe88a', '#8af0ff', '#9ad84a', '#ffb03a'][p.i], 1, 1, COL.ou); } }
    /* megzavarodott ellenfelek */
    for (const e of S.en) if (e.zav > 0 && !e.dead && !e.hid) { const x = e.x + e.w / 2 - cx, y = (e.k === 'b_los' ? S.arenas[S.ar].fy - 150 : e.y - 9) - cy, n = e.ai === undefined ? 2 : 3; for (let i = 0; i < n; i++) { const a = fr / 14 + i / n * 6.283; txt('?', x + Math.cos(a) * (e.ai === undefined ? 9 : 17), y - 6 + Math.sin(a) * 3, i & 1 ? '#c89aff' : '#ffe88a', e.ai === undefined ? 1 : 2, 1, COL.ou); } if (e.ai !== undefined && e.k !== 'b_los' && fr % 100 < 60) txt(S.ch === 'kim' ? 'NEW YORK ROLLT VESZ' : S.ch === 'hajdu' ? 'TAKARÍT' : 'NINCS INFORMÁCIÓ', Math.max(52, Math.min(VW - 52, x)), y - 24, '#8af0ff', 1, 1, COL.ou); }
  };
  /* karakterválasztó: belépő animáció; vissza: [függőleges eltolás, átlátszóság] */
  K.belep = (c, x, y, st, fr, VH) => {
    if (c === 'lipot') { const q = Math.min(1, st / 70), e = (1 - q) * (1 - q); X.globalAlpha = .32 * Math.min(1, st / 20); X.fillStyle = '#ffe88a'; X.beginPath(); X.moveTo(x - 12, 0); X.lineTo(x + 12, 0); X.lineTo(x + 54, y + 10); X.lineTo(x - 54, y + 10); X.fill(); X.globalAlpha = 1; for (let i = 0; i < 7; i++) { const u = (st * 1.7 + i * 31) % (y + 20); kep(i & 1 ? 'lg_cipo' : 'lg_kifli', x + (i - 3) * 19, u, 1, 0, .85 * (1 - u / (y + 24))); } return [-e * (y + 30), Math.min(1, st / 24)]; }
    const q = Math.min(1, st / 34); if (st < 84) portal(x, y - 46, 58 * Math.sin(Math.min(1, st / 84) * Math.PI), fr, 0); if (st > 26 && st < 60) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, d = (st - 26) * 3.2; csill(x + Math.cos(a) * d, y - 46 + Math.sin(a) * d, 2, ['#ffe88a', '#c89aff', '#fff'][i % 3]); } return [st < 40 ? -14 * (1 - q) : 0, st < 26 ? 0 : Math.min(1, (st - 26) / 14)];
  };
  /* aranyszínű, mozgó fényű keret */
  K.keret = (x, y, w, h, fr) => { const n = 2 * (w + h); for (let i = 0; i < n; i += 2) { const q = ((i / n * 3 - fr / 70) % 1 + 1) % 1, c = ARANY[q < .1 ? 0 : q < .35 ? 1 : q < .75 ? 2 : 3]; let a, b; if (i < w) { a = x + i; b = y; } else if (i < w + h) { a = x + w - 2; b = y + i - w; } else if (i < 2 * w + h) { a = x + w - 2 - (i - w - h); b = y + h - 2; } else { a = x; b = y + h - 2 - (i - 2 * w - h); } rc(a, b, 2, 2, c); } for (const [a, b] of [[x, y], [x + w - 2, y], [x, y + h - 2], [x + w - 2, y + h - 2]]) { rc(a - 2, b - 2, 6, 6, '#5a3410'); rc(a - 1, b - 1, 4, 4, '#ffd84a'); rc(a, b, 1, 1, '#fff'); } const k = fr % 90; if (k < 16) csill(x + (fr * 37 / 90 | 0) * 23 % w, y + ((fr / 90 | 0) & 1 ? h - 1 : 1), k < 8 ? k >> 1 : 8 - (k >> 1), '#fff'); };
  /* titkos párbeszéd a főellenség előtt */
  K.parb = (c, t, VW, VH, fr, Los) => {
    const port = VH > VW, los = c.b === 'b_los', g = Math.round(VH * (port ? .66 : .8)), bx = VW * (port ? .72 : .76), hx = VW * .24; X.fillStyle = los ? '#0a0206' : c.b === 'b_balint' ? '#0c1230' : '#2a0808'; X.fillRect(0, 0, VW, VH);
    if (los) Los.bg(VW, VH, g, VW / 2, fr, 2); else sug(bx, g - 60, 14, 600, c.b === 'b_balint' ? '#2a3a80' : '#8a1414', .5, fr, .22); if (!los) sug(hx, g - 50, 12, 150, D.CHAR[c.ch].c, .3, fr); if (!los) { X.fillStyle = '#120808'; X.fillRect(0, g, VW, VH); rc(0, g, VW, 2, '#ffd84a'); }
    const be = c.i === 0 ? Math.max(0, 22 - t) * 9 : 0, z = 2; if (los) Los.arc(port ? VW / 2 : bx - 30, g, '', { n: c.ki ? (t >> 3 & 1 ? 'dtat' : 'duh') : 'duh', hx, hy: g, hot: 1 }, fr); else { const r = A[c.b + (c.ki && t >> 3 & 1 ? 2 : 0)]; X.globalAlpha = c.ki ? 1 : .6; X.drawImage(api.img, r[0], r[1], r[2], r[3], bx - r[2] * z / 2 + be | 0, g - r[3] * z + 4, r[2] * z, r[3] * z); X.globalAlpha = 1; }
    const hz = port && los ? 1 : z, r = A['c_' + c.ch + '_' + (c.ki ? 'idle' + (fr >> 5 & 1) : 'spec')], fy = c.ch === 'lipot' ? Math.sin(fr / 16) * 3 - 4 : 0; K.hatul(c.ch, hx - be, g + fy, hz, fr); X.globalAlpha = c.ki ? .75 : 1; X.drawImage(api.img, r[0], r[1], r[2], r[3], hx - r[2] * hz / 2 - be | 0, g - r[3] * hz + 4 * hz + fy | 0, r[2] * hz, r[3] * hz); X.globalAlpha = 1; K.kor(c.ch, hx - be, g + fy, hz, fr, 1);
    const nev = c.ki ? { b_la: 'LIPÓTI ELLENŐR', b_balint: 'BÁLINT', b_los: 'LOS' }[c.b] : D.CHAR[c.ch].n, s = c.s.slice(0, Math.floor(t * .9)), W = Math.min(VW - 12, 260), H = 24 + wrap(c.s, 1, W - 16).length * 11, x = c.ki ? VW - W - 6 : 6, y = port ? VH * .12 | 0 : 8; rc(x, y, W, H, '#1a0c03'); rc(x + 1, y + 1, W - 2, H - 2, c.ki ? '#ffd84a' : D.CHAR[c.ch].c); rc(x + 3, y + 3, W - 6, H - 6, '#fff6de'); txt(nev, x + 8, y + 4, c.ki ? '#a01818' : '#7a4a10'); wrap(c.s, 1, W - 16).reduce((n, l, i) => { txt(l.slice(0, Math.max(0, s.length - n)), x + 8, y + 16 + i * 11, COL.ou); return n + l.length + 1; }, 0); txt('KOPPINTS: TOVÁBB', VW - 6, VH - 13, '#a08a74', 1, 2);
  };
  return K;
};
})(typeof window !== 'undefined' ? window : globalThis);
