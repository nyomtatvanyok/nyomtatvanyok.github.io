/* 6.0: Lipóti Teknősmester, Lipóti Sheriff, Elek Felügy, A Mintadolgozó, a Nagy Testvér és az új események.
   1. rész: játékmag  2. rész: szövegek  3. rész: látvány */
(function (G) {
'use strict';
const C = G.Core, { T, H, BO, P, dmg, hurt, shoot, solid, tile, rnd, hit, moveX, doTask, spawn } = C, L = C.LEG, sg = Math.sign;
const near = (S, x, r) => Math.abs(x - S.h.x) < r, el = (S, r) => S.en.filter(e => !e.dead && (e.ai === undefined ? near(S, e.x, r || 300) : e.ai === S.ar)), put = (S, o) => Object.assign(S.pr[S.pr.length - 1], o);
/* ---- LIPÓTI TEKNŐSMESTER ---- */
C.CHR.teknos = { hp: 200, v: 1.6, at: 1.05, df: .7 };
L.teknos = {
  lo(S, b) { b.orb = 1; b.vp = 3; b.s = b.w = b.h = 12; b.l = 70; },
  /* az energiagömb lepattan, és a következő ellenfél felé indul */
  pat(S, b, e) { b.vp--; let q = null, bd = 190; for (const o of S.en) { if (o === e || o.dead || o.hid || (o.ai !== undefined && o.ai !== S.ar)) continue; const d = Math.hypot(o.x + o.w / 2 - b.x, o.y + o.h / 2 - b.y); if (d < bd) { bd = d; q = o; } } b.ht = [e.id]; b.l = 56; if (q) { b.vx = (q.x + q.w / 2 - b.x) / (bd || 1) * 5.4; b.vy = (q.y + q.h / 2 - b.y) / (bd || 1) * 5.4; b.g = 0; } else { b.vx = -b.vx * .8; b.vy = -2.6; b.g = .12; b.ht = []; } S.ev.push(['patt', b.x + 6, b.y + 6]); },
  seb: (S, h) => S.mb > 0 ? 5 : h.g ? 1 : 1.2, dmg: S => S.mb > 0 ? 3 : 1, ved: S => S.pan ? .25 : 1,
  spec(S, h) { S.mb = 900; S.god = Math.max(S.god, 900); S.pan = 0; h.ny = 0; let n = 0; while (doTask(S) && n++ < 40); S.missed = Math.max(0, S.missed - 1); },
  tick() {}, allando(S, h, I) { if (S.mb > 0) S.mb--; if (I.l || I.r || I.j || I.f || I.s || !h.g || S.mb > 0) h.ny = 0; else h.ny = (h.ny || 0) + 1; const p = h.ny >= 180 ? 1 : 0; if (p && !S.pan) S.ev.push(['pancel']); S.pan = p; }
};
/* ---- LIPÓTI SHERIFF ---- */
C.CHR.sheriff = { hp: 160, v: 2.05, at: 1.2, df: .85 };
L.sheriff = {
  cd: .5, lo(S, b) { b.ak = 1; b.d *= .62; S.kz = !S.kz; b.y += S.kz ? 3 : -3; },
  spec(S) { S.spc = { l: 250, m: 250 }; S.las = 240; S.fed = 900; for (const e of S.en) if (e.hid && e.ai === undefined) e.hid = 0; S.jel = el(S, 330).map(e => e.id); S.jn = 0; },
  tick(S, h, l) { const t = 250 - l; if (t < 70 || (t - 70) % 26 || S.jn >= 6) return; const q = el(S, 420); if (!q.length) return; let e = null; for (let k = 0; k < S.jel.length && !e; k++) e = q.find(z => z.id === S.jel[(S.jn + k) % S.jel.length]); e = e || q[S.jn % q.length]; S.jn++; if (e.ai !== undefined && e.hid) e.hid = 0; const x = e.x + e.w / 2, y = e.y + e.h * .35; S.cel = { x, y, t: 24 }; h.d = sg(x - h.x - 6) || 1; h.sh = 16; S.ev.push(['pisztoly', x, y, h.d]); dmg(S, e, 64, x, y, { krit: 1 }); },
  allando(S) { if (S.las > 0) S.las--; if (S.ar >= 0 && S.arenas[S.ar].k === 'm_tolvaj') S.nosp = 0; }
};
/* ---- ELEK FELÜGY ---- */
C.CHR.elek = { hp: 145, v: 1.95, at: 1.05, df: .85 };
C.takarit = (S, n) => { S.pr.length = 0; for (const e of S.en) if (!e.dead && (e.ai === undefined ? near(S, e.x, 460) : e.ai === S.ar)) { e.zav = n; e.tak = 1; } };
L.elek = {
  lo(S, b) { b.jk = 1; b.s = b.w = b.h = 12; },
  spec(S) { S.spc = { l: 480, m: 480 }; S.fed = 900; S.iga = 150; C.takarit(S, 480); const e = S.ar >= 0 && S.en.find(q => q.ai === S.ar); if (e && e.hp !== undefined && BO[e.k] && (BO[e.k].mini || /^k\d/.test(e.k))) { const d = Math.round(e.hp * .25); e.hp = Math.max(1, e.hp - d); S.ev.push(['dmg', e.x + e.w / 2, e.y, d, 1]); } },
  tick(S, h, l) { if (l % 40 === 0) C.takarit(S, l); }, allando(S) { if (S.iga > 0) S.iga--; },
  ol(S, e) { if (e.bx !== undefined && rnd(S) < .1) { S.kf += 10; S.score += 500; S.ev.push(['jutalom', e.x + e.w / 2, e.y]); } }
};
/* ---- A MINTADOLGOZÓ ---- */
C.CHR.hos = { hp: 220, v: 1.95, at: 1.05, df: .78 };
L.hos = {
  /* sütőlapát: széles, közeli csapás; falon nem üt át */
  sw(S, h, d) { const w = 76, B = { x: h.d > 0 ? h.x + 2 : h.x + 10 - w, y: h.y - 44, w, h: h.h + 50 }, y0 = h.y + 13; S.cd = Math.round(24 / (S.dup > 0 ? 3 : 1)); h.sh = 14; S.lap = 14; S.ev.push(['lapat', h.x + 6, h.y + 12, h.d]); const szabad = x => { for (let q = h.x + 6; h.d > 0 ? q < x : q > x; q += h.d * 8) { const v = tile(S, Math.floor(q / T), Math.floor(y0 / T)); if (solid(v) || v === 7 && !S.kil) return 0; } return 1; };
    for (const e of S.en) { if (e.dead || e.hid > 1 || (e.ai !== undefined && e.ai !== S.ar) || !hit(B, e) || !szabad(h.d > 0 ? Math.max(h.x + 6, e.x) : Math.min(h.x + 6, e.x + e.w))) continue; dmg(S, e, d * 2.1, e.x + e.w / 2, e.y + 4, {}); if (!e.dead && e.ai === undefined && !e.inv) { moveX(S, e, h.d * 14); moveX(S, e, h.d * 12); e.vy = -2; } }
    for (const p of S.pr) if (!p.gh && hit(B, { x: p.x, y: p.y, w: p.s, h: p.s })) { p.l = 0; S.ev.push(['puff', p.x + p.s / 2, p.y + p.s / 2, p.k]); } },
  spec(S) { S.spc = { l: 1200, m: 1200 }; S.dup = 1200; S.plk = 150; }, tick() {}, allando(S) { if (S.plk > 0) S.plk--; if (S.dup > 0) S.dup--; if (S.lap > 0) S.lap--; },
  dmg: S => 1 + (1 - Math.max(0, S.hp) / S.mhp) * 1.2, ol(S, e) { if (S.dup > 0) { S.hp = Math.min(S.mhp, S.hp + 5); S.ev.push(['plusz5', S.h.x + 6, S.h.y]); } }
};
/* ---- új véletlen események: [felirat, életerő, különleges hatás] ---- */
C.UE = [['KI VAN ADVA FELADATNAK!', 0, 'gyf', '+100% SEBESSÉG', 1], ['A SHERIFF VISSZANÉZTE A KAMERÁT.', -20], ['ELEK FELÜGY MEGÉRKEZETT.', 0, 'elek', 'RENDKÍVÜLI ELLENŐRZÉS'], ['EZ NEM VOLT BENNE A KERETBEN.', 0, 'keret', '-100 KIFLI'], ['KÉT PERCCEL KORÁBBAN HAZAMENTÉL.', -15], ['A NAGY TESTVÉR FIGYEL.', 0, 'kam', 'KAMERÁK BEKAPCSOLVA'], ['A TÚLÓRA NINCS JÓVÁHAGYVA.', -25], ['NEM JÖN A DÉLUTÁNOS.', 0, 'hossz', 'HOSSZABB MŰSZAK'], ['A SZABADSÁGKÉRELMED BEÉRKEZETT.', 10], ['A SZABADSÁGKÉRELMED ELUTASÍTVA.', -30], ['NINCS RÁ KERET.', 0, 'bolt', 'A BOLT ZÁRVA'], ['A KAMERA PONT NEM MŰKÖDÖTT.', 0, 'lth', '15 MP LÁTHATATLANSÁG', 1], ['A VEZETŐSÉG SZABADSÁGON VAN.', 0, 'god', '30 MP SÉRTHETETLENSÉG', 1]];
C.ujEv = (S, u) => {
  const h = S.h, [n, v, f, s, jo] = u; if (v < 0) S.hp = Math.max(Math.min(S.hp, 5), S.hp + v); else S.hp = Math.min(S.mhp, S.hp + v);
  if (f === 'gyf') S.gyf = 600; else if (f === 'elek') { C.takarit(S, 420); S.fed = 600; C.quest(S, 'RENDKÍVÜLI ELLENŐRZÉS', ['haccp', 'homero'], 2400); } else if (f === 'kam') S.kam = 660; else if (f === 'lth') S.lth = 900; else if (f === 'god') S.god = Math.max(S.god, 1800); else if (f === 'hossz') { if (!hossz(S)) { S.hp = Math.max(Math.min(S.hp, 5), S.hp - 10); S.ev.push(['event', n, -10]); return; } }
  S.ev.push(['event', n, v || (jo ? 1 : -1), s || 0]); if (f) S.ev.push(['ujev', f]);
};
/* „Nem jön a délutános”: a pálya vége 28 mezővel arrébb kerül */
function hossz(S) { if (S.hsz || S.o.endless || S.ar >= 0 || S.goal.x - S.h.x < 260) return 0; const c = Math.floor(S.goal.x / T) - 3, n = 28, W = S.w + n, g = new Uint8Array(W * H); if (tile(S, c, Math.floor(S.goal.y / T)) !== 1) return 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y * W + x] = S.grid[y * S.w + (x < c ? x : x < c + n ? c : x - n)]; S.grid = g; S.w = W; S.hsz = 1; const X = c * T, d = n * T; for (const a of [S.it, S.en, S.np, S.needs, S.minis]) for (const i of a) if (i.x > X) { i.x += d; if (i.bx !== undefined) i.bx += d; } S.goal = { x: S.goal.x + d, y: S.goal.y }; const y = S.goal.y; for (let i = 0; i < 8; i++) S.it.push({ k: ['kifli', 'pogacsa', 'kenyer'][i % 3], x: X + 60 + i * 44, y: y - 16 }); S.total += 8; for (let i = 0; i < 3; i++) spawn(S, 'vasarlo', X + 140 + i * 110, y, {}); S.ev.push(['hossz', X, d]); return 1; }
/* kamerák: egy helyre jelölt, majd lecsapó lézeroszlop; a titkos helyiségbe nem lát be */
C.kamera = (S, h) => {
  if (S.kam > 0) { S.kam--; if (S.kam % 96 === 0 && S.ar < 0) S.kl.push({ x: h.x + 6 + h.vx * 24, t: 0 }); }
  for (const k of S.kl) { k.t++; if (k.t === 1) S.ev.push(['kjel', k.x]); if (k.t === 46) S.ev.push(['lezer', k.x]); if (k.t > 46 && k.t < 60 && !S.inFake && !(S.lth > 0) && Math.abs(h.x + 6 - k.x) < 12) hurt(S, k.x, 15, 'kam'); } if (S.kl.length) S.kl = S.kl.filter(k => k.t < 66);
};
/* ---- A NAGY TESTVÉR ---- */
const lez = n => (S, e, h, dx, cx, a, t) => { const g = 36; if (t === 1) e.ld = h.x + 6 > (a.x0 + a.x1) / 2 ? -1 : 1; if (t % 13 === 1 && t < 13 * n) { const i = (t - 1) / 13; S.kl.push({ x: (e.ld > 0 ? a.x0 + 20 : a.x1 - 20) + e.ld * i * g, t: 0 }); } return t > 13 * n + 40; };
const vissza = () => (S, e, h, dx, cx, a, t) => { if (t === 1) S.ev.push(['nagy', '<< 2 MP']); if (t === 52) { const q = (S.hi || [])[0]; if (q) { h.x = Math.max(a.x0, Math.min(a.x1 - h.w, q[0])); h.y = q[1]; h.vx = h.vy = 0; h.on = -1; } e.ido -= 120; const m = Math.min(e.mh * .02, e.cap === undefined ? e.mh - e.hp : e.cap - e.hp); if (m > 0) e.hp += m; S.ev.push(['vissza', h.x + 6, h.y + 14]); } return t > 86; };
const zar = () => (S, e, h, dx, cx, a, t) => { if (t === 1) { const c = Math.max(a.x0 + 104, Math.min(a.x1 - 104, h.x + 6)); S.zar = { x: c, l: 330, m: 330 }; S.ev.push(['say', cx, e.y, 'A KIJÁRAT LEZÁRVA.'], ['zar', c]); } return t > 40; };
const tul = () => (S, e, h, dx, cx, a, t) => { if (t === 1) S.ev.push(['nagy', 'TÚLÓRA!']); if (t === 30) { S.slow = 260; e.ido += 3600; } return P.sum('hatarido', 1, 3)(S, e, h, dx, cx, a, t) && t > 50; };
const ora = () => (S, e, h, dx, cx, a, t) => { if (t === 1) S.ev.push(['say', cx, e.y, 'ÓRAÁLLÍTÁS...'], ['glitch', cx, e.y]); if (t < 70) e.ido += (t & 8 ? -1 : 1) * 97; return P.rain('ora', 7, 14, 14)(S, e, h, dx, cx, a, t); };
BO.m_nagyt = { w: 96, h: 66, hp: 6000, n: 'A NAGY TESTVÉR', sub: 'HAZAMENTÉL 9:58-KOR?', mini: 1, mul: 5, mv: 'hover', spd: .55, wait: 56, song: 'nagyt', scene: 'nagyt', ph: [
  { at: 1, say: 'A NAGY TESTVÉR LÁTTA.', pat: [lez(8), P.rain('iv', 6, 13, 12), lez(10), P.fan('iv', 7, 2, 13, 12)] },
  { at: .66, say: 'A JELENLÉTI ÍV NEM HAZUDIK.', task: { k: 'irat', n: 3, l: 'ÍRD ALÁ A JELENLÉTI ÍVET' }, pat: [vissza(), lez(10), zar(), P.home('iv', 3, 13, 12)] },
  { at: .33, say: 'A TÚLÓRA KÖTELEZŐ.', pat: [tul(), ora(), lez(11), vissza(), zar(), P.rain('iv', 9, 13, 12)] },
  { at: .08, rv: 1, heal: 1 / 3, say: 'A 10 ÓRA MUNKAIDŐ NEM JAVASLAT, HANEM ÉLETFORMA.', pat: [lez(11), ora(), P.fan('iv', 10, 2.3, 13, 12), vissza(), zar()] }] };
const old = C.bossAI;
C.bossAI = function (S, e, h, dx, cx) {
  if (e.k !== 'm_nagyt') return old(S, e, h, dx, cx); const a = S.arenas[S.ar]; if (e.hp === undefined || e.st === 'init') { e.ido = 35880; S.kl.length = 0; S.zar = null; S.hi = []; }
  old(S, e, h, dx, cx); if (e.dead) { S.kl.length = 0; S.zar = null; return; } e.y0 = a.fy - 105 + Math.sin(S.t / 90) * 8; if (S.t % 60 === 0) e.ido++; (S.hi = S.hi || []).push([h.x, h.y]); if (S.hi.length > 120) S.hi.shift(); { const q = h.x + 6 - e.x - e.w / 2; if (Math.abs(q) > 96 && /walk|warn|intro|atk/.test(e.st)) e.x += sg(q) * 1.5; } e.x = Math.max(a.x0 + 2, Math.min(a.x1 - e.w - 2, e.x));
  if (e.st === 'roar' || e.st === 'shock') { S.kl.length = 0; S.zar = null; } if (S.zar) { if (--S.zar.l <= 0) S.zar = null; else if (S.zar.m - S.zar.l > 36) { const z = S.zar; if (h.x < z.x - 98) { h.x = z.x - 98; h.vx = Math.max(0, h.vx); } if (h.x + h.w > z.x + 98) { h.x = z.x + 98 - h.w; h.vx = Math.min(0, h.vx); } } }
};
/* a Nagy Testvér saját pályája (Kihívások) */
if (C.Builder && G.LKIT) G.L6 = [{ n: 'A KAMERASZOBA', s: 'HAZAMENTÉL 9:58-KOR?', sub: 'KIEMELT MINIBOSS', boss: 'm_nagyt', f: () => { const b = C.Builder('ellk', 1); b.h = 3; b.o = { ts: 'ellk', dal: 'l_ellk' }; const K = G.LKIT(b, 958, { e: ['hatarido', 'iratr', 'biztonsagi', 'nyomtato'], f: ['uzenet'], d: ['shelf', 'automata', 'kavauto'] }); b.g(16, 3).c(8, 1, 4); K.flat(13, 2).conv(10, 1).crates('w_excel').plats(1).cp('ropi').jets(2).tunnel(1).stairs(2, 1).mpx(2).down(9).boss('m_nagyt', { w: 'ropi', w2: 'zsemle', n: 26, top: 1 }).end({ nod: 1 }); return b.build(); } }];
})(typeof window !== 'undefined' ? window : globalThis);

(function (G) {
'use strict';
const D = G.DATA; if (!D || !D.CHAR) return;
Object.assign(D.CHAR, {
  teknos: { leg: 2, n: 'TEKNŐSMESTER', t: 'A LIPÓTI TEKNŐSMESTER', q: '"MINDENRE CSAK ADDIG NEM VAGY KÉPES, MÍG KI NEM ADJÁK FELADATNAK."', st: [['SEBESSÉG', 1], ['TÁMADÁS', 4], ['VÉDELEM', 5], ['BÖLCSESSÉG', 5], ['MOTIVÁCIÓ', 0], ['TERHELHETŐSÉG', 9]], sp: 'KI VAN ADVA FELADATNAK!', sd: '15 MP: 500% SEBESSÉG, 3X TÁMADÁS, SÉRTHETETLENSÉG, A HATÁRIDŐS FELADATOK KÉSZEN VANNAK', say: 'JA, HOGY EZ KÖTELEZŐ?', pa: 'MAJD MEGOLDÓDIK: 3 MP MOZDULATLANSÁG UTÁN BEHÚZÓDIK A PÁNCÉLJÁBA, NEGYED SEBZÉS', rel: 'A 2009-ES KITŰZŐ', lose: 'A FELTÁMADÁS NEM SZEREPELT A FELADATLISTÁN.', c: '#8a7a3a', be: ['A SÜRGŐS AZ TEGNAP VOLT.', 'AKI RÁÉR, ANNAK MÉG NEM ADTAK FELADATOT.', 'ÉN MÁR AKKOR KIÉGTEM, AMIKOR TE MÉG BETANULTÁL.', 'A LEHETETLENRE IS VAN HATÁRIDŐ.', 'NEM VAGYOK LASSÚ, ÓRABÉRBEN VAGYOK.', 'AMIT MA MEGTEHETSZ, AZT HOLNAPRA ÚGYIS MÓDOSÍTJÁK.'] },
  sheriff: { leg: 2, n: 'LIPÓTI SHERIFF', t: 'A LIPÓTI CLINT EASTWOOD', q: '"13 ÉVE ÜLDÖZI AZ ELTŰNT KAKAÓS CSIGÁKAT. NÁLA MÉG A KASSZAHIÁNYNAK IS ALIBIRE VAN SZÜKSÉGE."', st: [['SEBESSÉG', 4], ['TÁMADÁS', 5], ['VÉDELEM', 4], ['SASLÁTÁS', 5], ['MEGFIGYELÉS', 5], ['BIZALOM', 0]], sp: 'RAJTA KAPLAK MÉG!', sd: 'AZ IDŐ LELASSUL, HAT PONTOS, KRITIKUS LÖVÉS, FELFEDI A REJTETT DOLGOKAT', say: 'AZT HITTED, NEM LÁTOM?', pa: '13 ÉV SZOLGÁLAT: NEM LEHET MEGLOPNI, ÉSZLELI A KASSZAHIÁNYT, ELŐRE JELZI A BAJT', rel: 'A 13 ÉVES JELVÉNY', lose: 'KÉREM VISSZANÉZNI A FELVÉTELT!', c: '#b0763c', be: ['A KAMERA MÁST MUTAT.', 'ÉRDEKES. A KÉSZLET SZERINT MÉG VAN.', 'NÉZZÜK MEG MÉG EGYSZER AZT A FELVÉTELT.', 'A KAKAÓS CSIGA NEM TUD JÁRNI.', 'A KASSZÁBÓL MAGÁTÓL RITKÁN TŰNIK EL PÉNZ.', 'ÉN A HELYEDBEN ÚJRASZÁMOLNÁM.'] },
  elek: { leg: 1, n: 'ELEK FELÜGY', t: 'KIEMELT REVIZOR', q: '"Ő AZ EGYETLEN EMBER, AKI EGY HIBÁTLAN ELLENŐRZÉSBEN IS TALÁL HÁROM HIÁNYOSSÁGOT."', st: [['SEBESSÉG', 3], ['TÁMADÁS', 4], ['VÉDELEM', 4], ['ELLENŐRZÉS', 5], ['DOKUMENTÁCIÓ', 5], ['RUGALMASSÁG', 0]], sp: 'RENDKÍVÜLI ELLENŐRZÉS', sd: '8 MP: MINDENKI ABBAHAGYJA ÉS TAKARÍT, A MINIBOSS 25% ÉLETERŐT VESZÍT, FELFEDI A REJTETT JUTALMAKAT', say: 'JÓ NAPOT KÍVÁNOK, ELLENŐRZÉS!', pa: 'EGY APRÓ ÉSZREVÉTEL: 10% ESÉLLYEL EXTRA JUTALOM JÁR', rel: 'A KIEMELT IGAZOLVÁNY', lose: 'AZ ESET KIVIZSGÁLÁSA FOLYAMATBAN VAN.', c: '#3a5a9a', be: ['EZ MIÓTA VAN ÍGY?', 'ERRŐL SZERETNÉK EGY FÉNYKÉPET.', 'KI VOLT TEGNAP ZÁRÓS?', 'AZT MONDTÁK, HOGY RENDBEN VAN.', 'NEM AKAROK KÖTÖZKÖDNI, DE...', 'EGYELŐRE CSAK SZÓBAN JELZEM.', 'EZT AZÉRT BELEÍROM.'] },
  hos: { leg: 3, n: 'MINTADOLGOZÓ', t: 'A MUNKA HŐSE', q: '"TÁPPÉNZEN MÉG NEM VOLT. A SZABADSÁGOT VÁROSI LEGENDÁNAK TARTJA."', st: [['SEBESSÉG', 3], ['TÁMADÁS', 4], ['VÉDELEM', 5], ['MUNKABÍRÁS', 5], ['TÚLÓRA', 9], ['MAGÁNÉLET', 0]], sp: 'DUPLA MŰSZAK', sd: '20 MP: 3X TÁMADÁSI SEBESSÉG, KORLÁTLAN LŐSZER, DUPLA PONT, +5 HP MINDEN LEGYŐZÖTT ELLENFÉLÉRT', say: 'A DÉLUTÁNOS SEM JÖN? AKKOR MARADOK.', pa: 'NINCS VÁLTÓTÁRS: MINÉL KEVESEBB AZ ÉLETEREJE, ANNÁL NAGYOBBAT ÜT', rel: 'A VÖRÖS SISAK', lose: 'A HELYETTESÍTÉSE MÉG NINCS MEGOLDVA.', c: '#c4381e', be: ['ÉN TEGNAP ÓTA NYITÓS VAGYOK.', 'MILYEN EBÉDSZÜNET?', 'A HÉTVÉGE AZ MELYIK MŰSZAK?', 'TÚLÓRA? AZT HITTEM, EZ AZ ALAP.', 'A CSALÁDOM MÁR FÉNYKÉPRŐL ISMER.', 'HALJ MEG A MUNKAHELYEDEN, MINT EGY IGAZI FÉRFI!', 'NE JELENTS BETEGET!', 'LÉGY FÉRFI!'], say2: 'HALJ MEG A MUNKAHELYEDEN, MINT EGY IGAZI FÉRFI!' }
});
const BS = { gabor: 'VETERÁN', bnorbi: 'PROBLÉMAMEGOLDÓ', nnorbi: 'HÁLÓZATI VEZETŐ', joci: 'HÁLÓZATTÁMOGATÁS', pek: 'EREDETI HŐS', magus: 'LEGENDÁS', lipot: 'LEGENDÁS', teknos: 'MITIKUS', sheriff: 'MITIKUS', elek: 'LEGENDÁS', hos: 'ELPUSZTÍTHATATLAN' };
D.CHK = Object.keys(BS); for (const c in BS) D.CHAR[c].bs = BS[c]; D.CHAR.lipot.t = 'A PÉKSÉGEK VÉDŐSZENTJE'; D.CHAR.magus.t = 'TERMÉKBEVEZETÉS INFORMÁCIÓ NÉLKÜL';
D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('TEKNŐSMESTER', 'LIPÓTI SHERIFF', 'ELEK FELÜGY', 'A MINTADOLGOZÓ');
D.SC.nagyt = [{ k: 'nagyt', t: 430 }];
D.ACH.push(['nagyt', 'TÁVOZÁS RÖGZÍTVE', 'A NAGY TESTVÉR LEGYŐZVE'], ['fukar', 'LIPÓTI ÉRDEMKERESZT', 'A LEGNAGYOBB FUKAR']);
/* a jelenet végére kerülő párbeszéd: saját szöveg, 5% eséllyel a titkos; üzleti főellenségnél helyszínhez illő szóváltás */
D.jel = (sc, b, ch) => { const T = D.TITOK && D.TITOK[ch] && D.TITOK[ch][b], p = T && Math.random() < .05 ? T : D.PARB && D.PARB[ch] && D.PARB[ch][b], S = sc ? D.SC[sc] || [] : []; return S.concat(D.sorok(p || (sc ? 0 : D.rov(b, ch)), b, ch)); };
D.rov = (b, ch) => { const r = D.reag && D.TEMA[b] && D.reag(b, ch), B = G.Core.BO[b]; return r && B ? [[1, B.sub, 'sz', 'nn', 0], [0, r, 'gu', 'iz', 1]] : 0; };
D.sorok = (p, b, ch) => p ? p.map((q, i) => ({ k: 'parb', b, ch, ki: q[0], s: q[1], a: q[0] === 2 ? 'nn' : q[2], r: q[0] === 2 ? 'nn' : q[3], fx: q[0] === 2 ? q[2] : 0, sz: q[0] === 2 ? 0 : q[4], i, n: p.length, t: (q[0] !== 2 && q[4] ? 44 : 0) + 110 + q[1].length * 2.4 | 0 })) : [];
})(typeof window !== 'undefined' ? window : globalThis);
