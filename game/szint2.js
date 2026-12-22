/* 9.0 – 2. SZINT: két aranycipó után a karakter fejlődik. Erősebb támadás, minden negyedik ütés lökéshullám,
   és a különleges képesség karakterenként más, erősebb változatot kap. 1. rész: játékmag, 2. rész: a 25 fejlődés adatai */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, { T, H, BO, rnd, hit, tile, solid, groundY, dmg } = C, ev = (S, ...a) => S.ev.push(a), F = Math.floor, sg = Math.sign;
const el = (S, r) => S.inFake ? [] : S.en.filter(e => !e.dead && !(e.hid > 1) && !(e.tars > 0) && (e.ai === undefined ? Math.abs(e.x + e.w / 2 - S.h.x - 6) < (r || 300) : e.ai === S.ar)), kx = e => e.x + e.w / 2, ky = e => e.y + e.h / 2, ut = (S, e, d, o) => dmg(S, e, d, kx(e), e.y + 4, Object.assign({ nocrit: 1 }, o));
const lov = (S, o) => S.bl.push(Object.assign({ i: 0, vx: 0, vy: 0, g: 0, s: 14, w: 14, h: 14, l: 90, d: 14, ht: [], mg: 1, gl: 1 }, o));
const teto = (S, x, y) => { let r = F(y / T); const c = Math.max(0, Math.min(S.w - 1, F(x / T))), m = Math.max(0, r - 9); while (r > m && !solid(tile(S, c, r - 1))) r--; return r * T + 2; };
/* ---- a 2. szintű képességek elemei: t az indítás óta eltelt kocka ---- */
const E = {
  /* zápor: a jelzett tárgy hull az ellenfelekre és robban */
  zapor(S, h, t, q) { if (t % (q.n || 14)) return; const L = el(S, 260), e = L.length && rnd(S) < .7 ? L[F(rnd(S) * L.length)] : null, x = e ? kx(e) + (rnd(S) - .5) * 14 : h.x + (rnd(S) - .5) * 320; lov(S, { x: x - 9, y: teto(S, x, h.y), vy: 3.2, vx: (rnd(S) - .5) * .8, g: .12, s: 18, w: 18, h: 18, d: q.e || 26, ex: 1, r: 40 }); },
  /* gyűrű: körbefutó lökéshullám */
  gyuru(S, h, t, q) { if (t % (q.n || 60) !== 1) return; ev(S, 'l2gyuru', h.x + 6, h.y + 14, 150); for (const e of el(S, 150)) { ut(S, e, q.e || 34); if (!e.dead && e.ai === undefined) { C.moveX(S, e, sg(kx(e) - h.x - 6) * 14); e.bl = Math.max(e.bl || 0, 30); } } S.pr.length = 0; },
  /* villámlánc: ellenfélről ellenfélre ugrik */
  lanc(S, h, t, q) { if (t % (q.n || 34) !== 1) return; let x = h.x + 6 + h.d * 10, y = h.y + 12; const L = el(S, 250); for (let k = 0; k < 5 && L.length; k++) { L.sort((a, b) => Math.hypot(kx(a) - x, ky(a) - y) - Math.hypot(kx(b) - x, ky(b) - y)); const e = L.shift(); ev(S, 'l2vill', x, y, kx(e), ky(e)); x = kx(e); y = ky(e); ut(S, e, q.e || 26); } },
  /* örvény: magához húzza a kicsiket */
  orveny(S, h, t, q) { if (t === 1) S.l2o.push({ k: 'orv', x: h.x + 6 + h.d * 90, y: h.y - 10, l: 340, t: 0 }); },
  /* lézer: folyamatos sugár előre */
  lezer(S, h, t, q) { if (t % 90 >= 60) { S.l2z = 0; return; } S.l2z = 1; if (t % 8) return; let x = h.x + 6; const y = h.y + 8; while (Math.abs(x - h.x) < 300 && !solid(tile(S, F(x / T), F(y / T))) && tile(S, F(x / T), F(y / T)) !== 7) x += h.d * 8; S.l2x = x; for (const e of el(S, 320)) if (hit({ x: Math.min(h.x + 6, x), y: y - 14, w: Math.abs(x - h.x - 6), h: 30 }, e)) ut(S, e, q.e || 11); },
  /* gejzír: a talajból kitörő oszlopok mindkét irányba */
  gejzir(S, h, t, q) { const n = q.n || 80, u = t % n; if (u % 6 !== 1 || u > 42) return; const i = 1 + F(u / 6); for (const d of [-1, 1]) { const x = h.x + 6 + d * i * 30, y = groundY(S, x, Math.max(32, h.y - 40)); if (!y || Math.abs(y - h.y - 28) > 70) continue; ev(S, 'l2gej', x, y); for (const e of el(S, 300)) if (hit({ x: x - 13, y: y - 74, w: 26, h: 76 }, e)) { ut(S, e, q.e || 30); if (!e.dead && e.ai === undefined) { e.vy = -3.4; e.g = 0; } } } },
  /* segítők: körülötte keringenek és lőnek */
  klon(S, h, t, q) { S.l2k = q.db || 3; if (t % 16) return; const i = F(t / 16) % S.l2k, a = S.t / 26 + i / S.l2k * 6.283, x = h.x + 6 + Math.cos(a) * 34, y = h.y - 6 + Math.sin(a) * 20, L = el(S, 270).sort((a, b) => Math.abs(kx(a) - x) - Math.abs(kx(b) - x)); if (!L.length) return; const e = L[0], m = Math.hypot(kx(e) - x, ky(e) - y) || 1; lov(S, { x: x - 6, y: y - 6, vx: (kx(e) - x) / m * 6, vy: (ky(e) - y) / m * 6, s: 12, w: 12, h: 12, d: q.e || 18, gh: 1, l: 60 }); },
  /* forgószél: végigsöpör a pályán */
  tornado(S, h, t, q) { if (t % (q.n || 110) !== 1) return; for (const d of [-1, 1]) S.l2o.push({ k: 'tor', x: h.x + 6 + d * 20, y: h.y + 28, d, l: 130, t: 0, e: q.e || 15 }); },
  gyogy(S, h, t, q) { if (t % 20 === 0) S.hp = Math.min(S.mhp, S.hp + 2); }, pajzs(S, h, t) { if (t === 1) { S.shd += 3; ev(S, 'shield', h.x + 6, h.y); } }
};
C.L2E = E;
function targyak(S, h) {
  for (const o of S.l2o) { o.t++; o.l--; if (o.k === 'orv') { for (const e of el(S, 330)) { const dx = o.x - kx(e), dy = o.y - ky(e); if (e.ai === undefined && Math.abs(dx) < 190) { C.moveX(S, e, sg(dx) * Math.min(3, Math.abs(dx) * .05)); if (Math.abs(dy) > 12 && Math.abs(dx) < 70) e.y += sg(dy) * 1.4; } if (o.t % 24 === 0 && Math.hypot(dx, dy) < 74) ut(S, e, 20); } if (o.l === 1) { ev(S, 'boom', o.x, o.y, 90, 1); for (const e of el(S, 330)) if (Math.hypot(kx(e) - o.x, ky(e) - o.y) < 110) ut(S, e, 60); } }
    else { const nx = o.x + o.d * 2.7; if (solid(tile(S, F((nx + o.d * 8) / T), F((o.y - 20) / T)))) o.d = -o.d; else o.x = nx; const g = groundY(S, o.x, Math.max(32, o.y - 60)); if (g) o.y += Math.max(-5, Math.min(5, g - o.y)); if (o.t % 14 === 0) for (const e of el(S, 420)) if (hit({ x: o.x - 24, y: o.y - 78, w: 48, h: 80 }, e)) { ut(S, e, o.e); if (!e.dead && e.ai === undefined) { e.vy = -4; e.g = 0; } } } }
  S.l2o = S.l2o.filter(o => o.l > 0);
}
/* ---- fejlődés és visszaesés ---- */
C.fejlodj = (S, csend) => { S.l2 = 1; S.l2t = 50; if (csend) return; S.h.inv = Math.max(S.h.inv, 110); S.hp = S.mhp; S.sp = 100; S.pr.length = 0; ev(S, 'fejlod', S.h.x + 6, S.h.y); for (const e of el(S, 210)) if (e.ai === undefined) { ut(S, e, 60); e.bl = Math.max(e.bl || 0, 120); } };
C.essvissza = (S, csend) => { S.l2 = 0; S.l2o.length = 0; S.l2k = S.l2z = 0; if (csend) return; S.cip = Math.max(0, S.cip - 2); ev(S, 'visszaes', S.h.x + 6, S.h.y); };
C.cipo = S => { S.cip = Math.min(3, (S.cip || 0) + 1); ev(S, 'cipo', S.cip); if (S.cip >= 2 && !S.l2) C.fejlodj(S); };
/* az életerő elfogyott: szív helyett két aranycipó vész el */
C.cipoVed = (S, es) => { if (!S.l2) return 0; C.essvissza(S); if (es) return 1; S.hp = Math.round(S.mhp * .6); S.h.inv = 150; S.h.stun = 0; S.h.vy = -3; S.pr.length = 0; return 1; };
C.l2spec = (S, h) => { const q = C.L2[S.ch]; if (!q) return; S.l2s = 1; S.l2st = 0; ev(S, 'l2spec', h.x + 6, h.y); };
{ const uz = C.uz, re = C.uzRe, be = C.uzInit;
  C.uz = (S, h, I) => { uz(S, h, I); if (S.l2t > 0) S.l2t--; if (S.l2 && S.l2s) { const q = C.L2[S.ch]; S.l2st++; if (S.spc && S.l2 && !S.inFake) for (const [k, o] of q.e) E[k](S, h, S.l2st, o || {}); if (!S.spc || S.l2st > 600) { S.l2s = 0; S.l2k = S.l2z = 0; } } else if (S.l2s) S.l2s = S.l2k = S.l2z = 0; if (S.l2o.length) targyak(S, h);
    /* minden negyedik alaptámadás lökéshullámot is indít */
    if (S.l2 && !S.wp && S.st.shots !== S.l2n) { S.l2n = S.st.shots; if (S.st.shots % 4 === 0 && !S.inFake && !(S.lyk > 0)) { lov(S, { gl: 0, hl: 1, x: h.x + 6 + h.d * 14 - 11, y: h.y - 2, vx: h.d * 6.4, s: 22, w: 22, h: 30, l: 40, d: 20, pc: 1 }); ev(S, 'l2hull', h.x + 6, h.y + 10); } } };
  C.uzRe = S => { re(S); S.l2o.length = 0; S.l2s = S.l2k = S.l2z = 0; };
  C.uzInit = (S, d, o) => { S.l2o = []; S.l2s = S.l2k = S.l2z = S.l2t = 0; S.l2n = -1; S.cip = o.cip || 0; S.l2 = o.l2 || S.cip >= 2 ? 1 : 0; be(S, d, o); if (o.cipok) szor(S); }; }
/* három további aranycipó egymástól messze, nehezebb helyen, és egy a főellenség arénájában */
function szor(S) {
  const A = S.arenas, bent = x => A.some(a => x > a.x0 - 40 && x < a.x1 + 30), G0 = S.it.filter(i => i.k === 'arany').map(i => i.x), V = S.w * T; let n = 0;
  const jo = x => { if (bent(x) || x < 260 || x > S.goal.x - 60 || G0.some(g => Math.abs(g - x) < 150)) return 0; const c = F(x / T); let y = 0; for (let r = 3; r < H - 1; r++) { const v = tile(S, c, r); if (v === 3 || v === 8 || v === 7) return 0; if ((solid(v) || v === 2) && !solid(tile(S, c, r - 1)) && !solid(tile(S, c, r - 2)) && tile(S, c, r - 1) !== 7) { y = r * T; break; } } if (!y || S.ob.some(o => x > o.x - 14 && x < o.x + o.w + 14)) return 0; const f = y - 58; return f > 40 && !solid(tile(S, c, F(f / T))) && !solid(tile(S, c, F(f / T) + 1)) ? f : y - 14; };
  for (let k = 0; k < 3; k++) { const x0 = V * (.2 + k * .29); for (let d = 0; d < 320; d += 16) { let ok = 0; for (const s of [1, -1]) { const x = F((x0 + d * s) / T) * T + 8, y = jo(x); if (y) { S.it.push({ k: 'cipo', x, y, dup: 1 }); G0.push(x); ok = 1; n++; break; } } if (ok) break; } }
  const a = A[A.length - 1]; if (a) S.it.push({ k: 'cipo', x: (a.x0 + a.x1) / 2, y: a.fy - 62, dup: 1 }); return n;
}
/* ================= A 25 FEJLŐDÉS: név, a képesség új neve, leírása, elemei, színei, a hulló/lőtt tárgy képe ================= */
C.L2 = {
  gabor: { n: 'GÁBOR, A GÉPEMBER', s: 'TELJES NAGYGENERÁL', d: 'KITÖRŐ CSÖVEK ÉS ÁRAMÜTÉS MINDEN GÉPHIBÁRA', e: [['gejzir'], ['lanc', { n: 46 }]], c: ['#ff8a2a', '#8fa8c0', '#3a4654'], g: 'g_term', o: 'gep' },
  bnorbi: { n: 'B NORBI, A HÍVÁSKÖZPONT', s: 'VÉGTELEN KONFERENCIA', d: 'HÁROM ÖNJÁRÓ TELEFON KERING ÉS LŐ', e: [['klon', { db: 3 }], ['gyuru', { n: 90 }]], c: ['#4ad8ff', '#2a6ab8', '#10284a'], g: 'telefons0', o: 'szarny' },
  nnorbi: { n: 'N NORBI, AZ ELNÖK', s: 'TÖMEGES DELEGÁLÁS', d: 'FELADATLAPOK ZÁPORA. SENKI SEM ÚSSZA MEG', e: [['zapor', { n: 9, e: 22 }], ['pajzs']], c: ['#ffd84a', '#5a4ab0', '#1c1838'], g: 'q_beszam', o: 'palast' },
  joci: { n: 'JOCI, A RENDSZERGAZDA', s: 'ROOT JOGOSULTSÁG', d: 'ZÖLD LÉZER ÉS TÚLTERHELT ÁRAMKÖRÖK', e: [['lezer'], ['lanc', { n: 40 }]], c: ['#5affa0', '#1a7a4a', '#04261a'], g: 'w_excel', o: 'gep' },
  pek: { n: 'A TŰZPÉK', s: 'HÁROMEZER FOK', d: 'IZZÓ KENYEREK HULLANAK, TŰZGYŰRŰ KÖRÜLÖTTE', e: [['zapor', { n: 11, e: 30 }], ['gyuru', { n: 70 }]], c: ['#ff5a1a', '#ffd84a', '#7a1a08'], g: 'i_kenyer', o: 'lang' },
  magus: { n: 'A FŐMÁGUS', s: 'PROJEKTHEGY', d: 'FEKETE LYUK NYELI EL A HATÁRIDŐKET', e: [['orveny'], ['zapor', { n: 16 }]], c: ['#d08aff', '#7a2ad8', '#1a0838'], g: 'lg_t1', o: 'csillag' },
  lipot: { n: 'SZENT LIPÓT, A MENNYEI', s: 'AZ UTOLSÓ VACSORA', d: 'SZENT CIPÓK HULLANAK, ÉS FOLYAMATOSAN GYÓGYUL', e: [['zapor', { n: 12, e: 28 }], ['gyogy'], ['gyuru', { n: 100 }]], c: ['#fff3a0', '#ffffff', '#c89a2c'], g: 'lg_cipo', o: 'angyal' },
  teknos: { n: 'AZ ŐSTEKNŐS', s: 'FÖLDRENGETŐ ÁSÍTÁS', d: 'LÖKÉSHULLÁMOK ÉS HÁROM PAJZS', e: [['gyuru', { n: 44, e: 40 }], ['gejzir', { n: 100 }], ['pajzs']], c: ['#b8f06a', '#4a7a2a', '#1c3010'], g: 'lg_orb', o: 'tuske' },
  sheriff: { n: 'A MARSALL', s: 'DÉLI TIZENKÉT ÓRA', d: 'MINDENKIT ELTALÁL, AKI LÁTSZIK', e: [['lanc', { n: 24, e: 30 }], ['tornado']], c: ['#ffb03a', '#a8501c', '#2e1408'], g: 'lg_kifli', o: 'palast' },
  elek: { n: 'ELEK, A FŐREVIZOR', s: 'TELJES KÖRŰ REVÍZIÓ', d: 'JEGYZŐKÖNYVEK ZÁPORA ÉS LÉZERES LELTÁR', e: [['zapor', { n: 13 }], ['lezer']], c: ['#8fd0ff', '#2a5ab8', '#0c1c3c'], g: 'lg_jk', o: 'szarny' },
  hos: { n: 'AZ ACÉLHŐS', s: 'HARMADIK MŰSZAK', d: 'TŰZTORNÁDÓ ÉS KITÖRŐ KEMENCÉK', e: [['tornado', { n: 90, e: 20 }], ['gejzir', { n: 70 }]], c: ['#ff4a1a', '#8a8f9a', '#3a0c04'], g: 'i_bagett', o: 'lang' },
  exec: { n: 'A VEZÉRIGAZGATÓ', s: 'ELLENSÉGES FELVÁSÁRLÁS', d: 'ARANYESŐ, AMI FÁJ', e: [['zapor', { n: 8, e: 22 }], ['klon', { db: 2 }]], c: ['#ffd84a', '#1c1a24', '#7a5410'], g: 'i_arany', o: 'palast' },
  sun: { n: 'SUN TZU, A HALHATATLAN', s: 'TÍZEZER ÁRNYÉK', d: 'NÉGY ÁRNYÉK HARCOL HELYETTE. Ő PIHEN', e: [['klon', { db: 4 }], ['lanc', { n: 50 }]], c: ['#ff5a4a', '#2a2a34', '#0c0c14'], g: 'i_csiga', o: 'csillag' },
  foldes: { n: 'A NAGYFEJEDELEM', s: 'A NAGY ARATÁS', d: 'KASZÁLÓ FORGÓSZÉL SÖPÖR VÉGIG A BIRTOKON', e: [['tornado', { n: 80, e: 18 }], ['zapor', { n: 20 }]], c: ['#ffd070', '#8c1f3c', '#30081a'], g: 'b8_rend', o: 'palast' },
  hajdu: { n: 'A VILLÁMHAJDÚ', s: 'VILLÁMVÁGTA', d: 'VILLÁM CSAP MINDENBE, AMERRE JÁR', e: [['lanc', { n: 22, e: 24 }], ['gejzir', { n: 90 }]], c: ['#6ad8ff', '#c42a1a', '#2a0808'], g: 'lg_buza', o: 'szarny' },
  croass: { n: 'CROASS TÁBORNAGY', s: 'VAJHÁBORÚ', d: 'SZŐNYEGBOMBÁZÁS FORRÓ VAJJAL', e: [['zapor', { n: 7, e: 24 }], ['gejzir', { n: 110 }]], c: ['#ffe070', '#5a7a3a', '#141c0c'], g: 'b8_vaj', o: 'tuske' },
  akcio: { n: 'TURBÓ AKCIÓFIGURA', s: 'YES PO! TURBÓ', d: 'HÁROM TERMINÁL SEGÍT, ENERGIAGYŰRŰKKEL', e: [['klon', { db: 3, e: 20 }], ['gyuru', { n: 50, e: 26 }]], c: ['#8affd8', '#ff5a8a', '#3a0c30'], g: 'g_term', o: 'gep' },
  kim: { n: 'A LEGFŐBB ROLL', s: 'ROLLAKÉTA', d: 'NEW YORK ROLLOK A SZTRATOSZFÉRÁBÓL', e: [['zapor', { n: 10, e: 36 }], ['gyuru', { n: 80 }]], c: ['#ff4a3a', '#ffd84a', '#3a0806'], g: 'i_nyr', o: 'csillag' },
  kope: { n: 'KÓPÉ & TÜSI: ELSZABADULTAK', s: 'SÜNVIHAR', d: 'FORGÓ SÜNÖK KÉT IRÁNYBA. TÜSI TILTAKOZIK', e: [['tornado', { n: 60, e: 18 }], ['gejzir', { n: 80 }]], c: ['#ff8a3a', '#6a2a8a', '#180824'], g: 'tu_gomb', o: 'tuske' },
  szabi: { n: 'SZABI, AZ ÖRÖK DECEMBER', s: 'ÖRÖK DECEMBER', d: 'FEKETE LYUK NYELI EL A SZABADNAPOKAT', e: [['orveny'], ['zapor', { n: 12 }]], c: ['#b06aff', '#3a1a6a', '#08040f'], g: 'u9_nap', o: 'demon' },
  ragcsi: { n: 'RÁGCSI, A RÖVIDZÁRLAT', s: 'KIMEGYEK KETTŐRE', d: 'AZ EGÉSZ ÜZLET ÁRAMKÖRE KISÜL', e: [['lanc', { n: 18, e: 20 }]], c: ['#ffe83a', '#4a5a7a', '#10141e'], g: 'g_kabel', o: 'gep' },
  lama: { n: 'A NIRVÁNA LÁMÁJA', s: 'A KÖVETKEZŐ MEGÁLLÓ: NIRVÁNA', d: 'BÉKEHULLÁMOK ÉS FOLYAMATOS GYÓGYULÁS', e: [['gyuru', { n: 36, e: 30 }], ['gyogy']], c: ['#8af0ff', '#ff9a3a', '#3a1c60'], g: 'q_e_lama', o: 'angyal' },
  helyettes: { n: 'A LEGJOBB ZSARU', s: 'BEISMERŐ VALLOMÁS', d: 'BIZONYÍTÉKOK HULLANAK. MINDENKI VALL', e: [['zapor', { n: 11, e: 26 }], ['lanc', { n: 44 }]], c: ['#ffe070', '#c8782a', '#3a1c08'], g: 'q_e_helyettes', o: 'szarny' },
  rkeeper: { n: 'R_KEEPER 2.0', s: 'KÉK HALÁL', d: 'KÉK LÉZER TÖRLI, AMI ELÉ KERÜL', e: [['lezer', { e: 15 }], ['gyuru', { n: 90 }]], c: ['#4a9aff', '#1a2a5a', '#04081c'], g: 'u9_blokk', o: 'gep' },
  suni: { n: 'SÜNI PROFESSZOR', s: 'ÉRETTSÉGI TÉTEL', d: 'PIROS X-EK ZÁPORA. PÓTVIZSGA NINCS', e: [['zapor', { n: 9, e: 24 }], ['gyuru', { n: 100 }]], c: ['#ff4a3a', '#3a8a44', '#0c2410'], g: 'u9_x', o: 'tuske' }
};
})(typeof window !== 'undefined' ? window : globalThis);
