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
  /* óriási tárgy zuhan az égből a legerősebb ellenfélre */
  oriasi(S, h, t, q) { if (t % (q.n || 130) !== 20) return; const L = el(S, 270).sort((a, b) => (b.hp || b.hh || 0) - (a.hp || a.hh || 0)), x = L.length ? kx(L[0]) : h.x + 6 + h.d * 80; lov(S, { x: x - 28, y: Math.max(2, h.y - 170), vy: 2, g: .2, s: 56, w: 56, h: 56, d: q.e || 95, ex: 1, r: 86, nagy: 1, gh: 0, l: 130 }); ev(S, 'l2hull', x, h.y); },
  /* spirál: körbeforduló lövések minden irányba */
  spiral(S, h, t, q) { if (t % (q.n || 6)) return; for (const k of [0, 3.1416]) { const a = t * .11 + k; lov(S, { x: h.x - 1, y: h.y, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5, gh: 1, pc: 1, l: 46, d: q.e || 13 }); } },
  /* cikázó gömbök: falról falra pattannak */
  cikaz(S, h, t, q) { if (t % (q.n || 40) !== 1) return; for (const a of [-.9, -.3, .3]) lov(S, { x: h.x, y: h.y - 4, vx: h.d * Math.cos(a) * 5.4, vy: Math.sin(a) * 5.4, pt9: 6, pc: 1, l: 150, d: q.e || 16 }); },
  /* fal: ember magas sor indul mindkét irányba */
  fal(S, h, t, q) { if (t % (q.n || 80) !== 1) return; for (const d of [-1, 1]) for (let i = 0; i < 4; i++) lov(S, { x: h.x + d * 12, y: h.y + 12 - i * 16, vx: d * 3.6, gh: 1, pc: 1, l: 78, d: q.e || 17 }); },
  /* fagy: megdermed, aki közel van */
  fagy(S, h, t, q) { if (t % (q.n || 110) !== 1) return; ev(S, 'l2gyuru', h.x + 6, h.y + 14, 190); for (const e of el(S, 190)) { ut(S, e, q.e || 20); if (!e.dead && e.ai === undefined) e.frz = Math.max(e.frz || 0, 75); } },
  /* roham: gyorsul, és mindent legázol, amihez hozzáér */
  roham(S, h, t, q) { S.fast = Math.max(S.fast, 3); h.inv = Math.max(h.inv, 2); if (t % 10) return; const B = { x: h.x - 34, y: h.y - 34, w: 80, h: 66 }; for (const e of el(S, 120)) if (hit(B, e)) { ut(S, e, q.e || 26); if (!e.dead && e.ai === undefined) { C.moveX(S, e, sg(kx(e) - h.x - 6) * 18); e.vy = -3; e.g = 0; } } },
  gyogy(S, h, t, q) { if (t % 20 === 0) S.hp = Math.min(S.mhp, S.hp + 2); }, pajzs(S, h, t) { if (t === 1) { S.shd += 3; ev(S, 'shield', h.x + 6, h.y); } }
};
C.L2E = E;
function targyak(S, h) {
  for (const o of S.l2o) { o.t++; o.l--; if (o.k === 'orv') { for (const e of el(S, 330)) { const dx = o.x - kx(e), dy = o.y - ky(e); if (e.ai === undefined && Math.abs(dx) < 190) { C.moveX(S, e, sg(dx) * Math.min(3, Math.abs(dx) * .05)); if (Math.abs(dy) > 12 && Math.abs(dx) < 70) e.y += sg(dy) * 1.4; } if (o.t % 24 === 0 && Math.hypot(dx, dy) < 74) ut(S, e, 20); } if (o.l === 1) { ev(S, 'boom', o.x, o.y, 90, 1); for (const e of el(S, 330)) if (Math.hypot(kx(e) - o.x, ky(e) - o.y) < 110) ut(S, e, 60); } }
    else { const nx = o.x + o.d * 2.7; if (solid(tile(S, F((nx + o.d * 8) / T), F((o.y - 20) / T)))) o.d = -o.d; else o.x = nx; const g = groundY(S, o.x, Math.max(32, o.y - 60)); if (g) o.y += Math.max(-5, Math.min(5, g - o.y)); if (o.t % 14 === 0) for (const e of el(S, 420)) if (hit({ x: o.x - 24, y: o.y - 78, w: 48, h: 80 }, e)) { ut(S, e, o.e); if (!e.dead && e.ai === undefined) { e.vy = -4; e.g = 0; } } } }
  S.l2o = S.l2o.filter(o => o.l > 0);
}
/* ---- fejlődés és visszaesés ---- */
C.fejlodj = (S, csend) => { S.l2 = 1; S.l2t = 50; if (csend) return; S.h.inv = Math.max(S.h.inv, 110); S.hp = S.mhp; S.sp = Math.max(S.sp, 35); S.spc = null; S.pr.length = 0; ev(S, 'fejlod', S.h.x + 6, S.h.y); for (const e of el(S, 210)) if (e.ai === undefined) { ut(S, e, 60); e.bl = Math.max(e.bl || 0, 120); } };
C.essvissza = (S, csend) => { S.l2 = 0; S.l2o.length = 0; S.l2k = S.l2z = 0; if (csend) return; S.cip = Math.max(0, S.cip - 2); ev(S, 'visszaes', S.h.x + 6, S.h.y); };
C.cipo = S => { S.cip = Math.min(3, (S.cip || 0) + 1); ev(S, 'cipo', S.cip); }; /* fejlődni a FEJLŐDÉS gombbal lehet */
/* az életerő elfogyott: szív helyett két aranycipó vész el */
C.cipoVed = (S, es) => { if (!S.l2) return 0; C.essvissza(S); if (es) return 1; S.hp = Math.round(S.mhp * .6); S.h.inv = 150; S.h.stun = 0; S.h.vy = -3; S.pr.length = 0; return 1; };
C.l2spec = (S, h) => { const q = C.L2[S.ch]; if (!q) return; S.l2s = 1; S.l2st = 0; ev(S, 'l2spec', h.x + 6, h.y); };
{ const uz = C.uz, re = C.uzRe, be = C.uzInit;
  C.uz = (S, h, I) => { uz(S, h, I); if (S.l2t > 0) S.l2t--; if (S.l2 && S.l2s) { const q = C.L2[S.ch]; S.l2st++; if (S.spc && S.l2 && !S.inFake) for (const [k, o] of q.e) E[k](S, h, S.l2st, o || {}); if (!S.spc || S.l2st > 600) { if (S.l2 && !S.inFake) { /* záró robbanás */ ev(S, 'boom', h.x + 6, h.y + 6, 150, 1); ev(S, 'l2gyuru', h.x + 6, h.y + 14, 230); for (const e of el(S, 230)) ut(S, e, 70); } S.l2s = 0; S.l2k = S.l2z = 0; } } else if (S.l2s) S.l2s = S.l2k = S.l2z = 0; if (S.l2o.length) targyak(S, h);
    /* minden hatodik alaptámadás lökéshullámot is indít */
    if (S.l2 && !S.l3 && !S.wp && S.st.shots !== S.l2n) { S.l2n = S.st.shots; if (S.st.shots % 6 === 0 && !S.inFake && !(S.lyk > 0)) { lov(S, { gl: 0, hl: 1, x: h.x + 6 + h.d * 14 - 11, y: h.y - 2, vx: h.d * 6.4, s: 22, w: 22, h: 30, l: 40, d: 9, pc: 1 }); ev(S, 'l2hull', h.x + 6, h.y + 10); } } };
  /* a 2. szint alaplövése: saját kinézet (l9) és egy apró sajátosság; az ereje +15% */
  { const u0 = C.uz; C.uz = (S, h, I) => { u0(S, h, I); if (!S.l2 || S.l3 || S.lyk > 0) return; const q = C.L2[S.ch], f = q.f;
    if (!S.wp && S.st.shots !== S.l2m) { if (S.l2m !== undefined && !S.bl.some(b => !b.q9 && !b.gl && !b.hl && b.i === 0) && !S.inFake) lov(S, { gl: 0, q9: 1, l9: 1, x: h.x + 6 + h.d * 12 - 7, y: h.y + 2, vx: h.d * 5.6, l: 30, d: 5, pc: 1 }); S.l2m = S.st.shots; }
    let uj = 0; for (const b of S.bl) { if (!b.q9) { b.q9 = 1; if (b.i !== 0 || b.gl || b.hl || S.spc && S.ch !== 'sheriff' && b.mg && b.vy > 2) continue; b.l9 = 1; if (f[1] === 'at') b.pc = 1; else if (f[1] === 'patt') b.pt9 = Math.max(b.pt9 || 0, 2); else if (f[1] === 'kov') b.kov = 1; else if (f[1] === 'rob' && !b.vp) { b.ex = 1; b.r = Math.max(b.r || 0, 24); } else if (f[1] === 'lok') b.kb = Math.max(b.kb || 0, 14); else if (f[1] === 'fagy') b.fz = Math.max(b.fz || 0, 30); else if (f[1] === 'hul') b.hul = 1; else if (f[1] === 'nagy') { b.x -= 3; b.y -= 3; b.s += 6; b.w += 6; b.h += 6; } else if (f[1] === 'ket' && !b.mg) { b.d *= .62; uj = b; } }
      if (b.kov && b.l9) { const L = el(S, 210).filter(e => sg(kx(e) - b.x) === sg(b.vx)); if (L.length) { const e = L.sort((a, c) => Math.abs(kx(a) - b.x) - Math.abs(kx(c) - b.x))[0]; b.vy += Math.max(-.32, Math.min(.32, (ky(e) - b.y - 5) * .02)); b.vy *= .93; } } if (b.hul) b.y += Math.sin(b.l * .45) * 2.2; }
    if (uj) S.bl.push(Object.assign({}, uj, { y: uj.y - 9, vy: uj.vy - .5, ht: [], mg: 1 })); }; }
  C.uzRe = S => { re(S); S.l2o.length = 0; S.l2s = S.l2k = S.l2z = 0; };
  C.uzInit = (S, d, o) => { S.l2o = []; S.l2s = S.l2k = S.l2z = S.l2t = 0; S.l2n = -1; S.cip = o.cip || 0; S.l2 = (o.l2 === undefined ? S.cip >= 2 : o.l2) ? 1 : 0; be(S, d, o); if (o.cipok) szor(S); }; }
/* három további aranycipó egymástól messze, nehezebb helyen, és egy a főellenség arénájában */
function szor(S) {
  const A = S.arenas, bent = x => A.some(a => x > a.x0 - 40 && x < a.x1 + 30), G0 = S.it.filter(i => i.k === 'arany').map(i => i.x), V = S.w * T; let n = 0;
  const jo = x => { if (bent(x) || x < 260 || x > S.goal.x - 60 || G0.some(g => Math.abs(g - x) < 150)) return 0; const c = F(x / T); let y = 0; for (let r = 3; r < H - 1; r++) { const v = tile(S, c, r); if (v === 3 || v === 8 || v === 7) return 0; if ((solid(v) || v === 2) && !solid(tile(S, c, r - 1)) && !solid(tile(S, c, r - 2)) && tile(S, c, r - 1) !== 7) { y = r * T; break; } } if (!y || S.ob.some(o => x > o.x - 14 && x < o.x + o.w + 14)) return 0; const f = y - 58; return f > 40 && !solid(tile(S, c, F(f / T))) && !solid(tile(S, c, F(f / T) + 1)) ? f : y - 14; };
  for (let k = 0; k < 3; k++) { const x0 = V * (.2 + k * .29); for (let d = 0; d < 320; d += 16) { let ok = 0; for (const s of [1, -1]) { const x = F((x0 + d * s) / T) * T + 8, y = jo(x); if (y) { S.it.push({ k: 'cipo', x, y, dup: 1 }); G0.push(x); ok = 1; n++; break; } } if (ok) break; } }
  const a = A[A.length - 1]; if (a) S.it.push({ k: 'cipo', x: (a.x0 + a.x1) / 2, y: a.fy - 62, dup: 1 }); return n;
}
/* ================= A 25 FEJLŐDÉS: név, a képesség új neve, leírása, elemei, színei, a hulló/lőtt tárgy képe ================= */
C.L2 = {
  gabor: { n: 'GÁBOR, A GÉPEMBER', s: 'TELJES NAGYGENERÁL', d: 'KITÖRŐ GŐZCSÖVEK, ÉS EGY KAZÁN ZUHAN AZ ÉGBŐL', e: [['gejzir'], ['oriasi']], f: ['GŐZSZEGECS', 'rob'], c: ['#ff8a2a', '#8fa8c0', '#3a4654'], g: 'g_term', o: 'gep' },
  bnorbi: { n: 'B NORBI, A HÍVÁSKÖZPONT', s: 'VÉGTELEN KONFERENCIA', d: 'HÁROM TELEFON KERING, ÉS HÍVÁSOK SZÓRÓDNAK SPIRÁLBAN', e: [['klon', { db: 3 }], ['spiral', { n: 9 }]], f: ['HÍVÓHULLÁM', 'hul'], c: ['#4ad8ff', '#2a6ab8', '#10284a'], g: 'telefons0', o: 'szarny' },
  nnorbi: { n: 'N NORBI, AZ ELNÖK', s: 'TÖMEGES DELEGÁLÁS', d: 'FELADATLAPOK FALA INDUL MINDKÉT IRÁNYBA', e: [['fal', { n: 60 }], ['pajzs'], ['zapor', { n: 24 }]], f: ['KITÜNTETÉS', 'ket'], c: ['#ffd84a', '#5a4ab0', '#1c1838'], g: 'q_beszam', o: 'palast' },
  joci: { n: 'JOCI, A RENDSZERGAZDA', s: 'ROOT JOGOSULTSÁG', d: 'ZÖLD LÉZER, ÉS MINDENKI LEFAGY', e: [['lezer'], ['fagy']], f: ['ADATCSOMAG', 'at'], c: ['#5affa0', '#1a7a4a', '#04261a'], g: 'w_excel', o: 'gep' },
  pek: { n: 'A TŰZPÉK', s: 'HÁROMEZER FOK', d: 'LÁNGOLVA ÁTGÁZOL MINDENKIN, IZZÓ KENYEREK HULLANAK', e: [['roham'], ['zapor', { n: 14, e: 28 }]], f: ['TŰZGOLYÓ', 'rob'], c: ['#ff5a1a', '#ffd84a', '#7a1a08'], g: 'i_kenyer', o: 'lang' },
  magus: { n: 'A FŐMÁGUS', s: 'PROJEKTHEGY', d: 'FEKETE LYUK ÉS KAVARGÓ TERMÉKSPIRÁL', e: [['orveny'], ['spiral']], f: ['VARÁZSGÖMB', 'kov'], c: ['#d08aff', '#7a2ad8', '#1a0838'], g: 'lg_t1', o: 'csillag' },
  lipot: { n: 'SZENT LIPÓT, A MENNYEI', s: 'AZ UTOLSÓ VACSORA', d: 'ÓRIÁSI SZENT CIPÓ ZUHAN, ÉS FOLYAMATOSAN GYÓGYUL', e: [['oriasi', { n: 100 }], ['gyogy'], ['gyuru', { n: 90 }]], f: ['FÉNYTOLL', 'at'], c: ['#fff3a0', '#ffffff', '#c89a2c'], g: 'lg_cipo', o: 'angyal' },
  teknos: { n: 'AZ ŐSTEKNŐS', s: 'FÖLDRENGETŐ ÁSÍTÁS', d: 'LASSÚ ROHAM, KITÖRŐ KRISTÁLYOK, HÁROM PAJZS', e: [['roham', { e: 22 }], ['gejzir', { n: 90 }], ['pajzs']], f: ['KRISTÁLYSZILÁNK', 'nagy'], c: ['#b8f06a', '#4a7a2a', '#1c3010'], g: 'lg_orb', o: 'tuske' },
  sheriff: { n: 'A MARSALL', s: 'DÉLI TIZENKÉT ÓRA', d: 'NÉGY KÉZZEL LŐ KÖRBE, SENKI NEM MENEKÜL', e: [['spiral', { n: 5, e: 12 }], ['lanc', { n: 50 }]], f: ['EZÜSTKIFLI', 'ket'], c: ['#ffb03a', '#a8501c', '#2e1408'], g: 'lg_kifli', o: 'palast' },
  elek: { n: 'ELEK, A FŐREVIZOR', s: 'TELJES KÖRŰ REVÍZIÓ', d: 'IRATFALAK ÉS LÉZERES LELTÁR', e: [['fal'], ['lezer']], f: ['REVÍZIÓS PECSÉT', 'fagy'], c: ['#8fd0ff', '#2a5ab8', '#0c1c3c'], g: 'lg_jk', o: 'szarny' },
  hos: { n: 'AZ ACÉLHŐS', s: 'HARMADIK MŰSZAK', d: 'TŰZTORNÁDÓ, ÉS EGY KOHÓ ZUHAN LE', e: [['tornado', { n: 90, e: 20 }], ['oriasi', { n: 150 }]], f: ['IZZÓ FOGASKERÉK', 'patt'], c: ['#ff4a1a', '#8a8f9a', '#3a0c04'], g: 'i_bagett', o: 'lang' },
  exec: { n: 'A VEZÉRIGAZGATÓ', s: 'ELLENSÉGES FELVÁSÁRLÁS', d: 'BIKAROHAM ARANYESŐBEN', e: [['roham', { e: 32 }], ['zapor', { n: 12, e: 20 }]], f: ['ARANYÉRME', 'patt'], c: ['#ffd84a', '#1c1a24', '#7a5410'], g: 'i_arany', o: 'palast' },
  sun: { n: 'SUN TZU, A HALHATATLAN', s: 'TÍZEZER ÁRNYÉK', d: 'NÉGY ÁRNYÉK HARCOL HELYETTE, KÖZBEN CIKÁZIK A SÁRKÁNYTŰZ', e: [['klon', { db: 4 }], ['cikaz', { n: 60 }]], f: ['SÁRKÁNYCSILLAG', 'kov'], c: ['#ff5a4a', '#2a2a34', '#0c0c14'], g: 'i_csiga', o: 'csillag' },
  foldes: { n: 'A NAGYFEJEDELEM', s: 'A NAGY ARATÁS', d: 'KASZÁLÓ FORGÓSZÉL ÉS BÚZAFAL', e: [['tornado', { n: 80, e: 18 }], ['fal', { n: 100 }]], f: ['BÚZADÁRDA', 'at'], c: ['#ffd070', '#8c1f3c', '#30081a'], g: 'b8_rend', o: 'palast' },
  hajdu: { n: 'A VILLÁMHAJDÚ', s: 'VILLÁMVÁGTA', d: 'VILLÁMVÁGTA: ÁTGÁZOL, ÉS VILLÁM CSAP MINDENBE', e: [['roham', { e: 28 }], ['lanc', { n: 26, e: 22 }]], f: ['VILLÁMNYÍL', 'kov'], c: ['#6ad8ff', '#c42a1a', '#2a0808'], g: 'lg_buza', o: 'szarny' },
  croass: { n: 'CROASS TÁBORNAGY', s: 'VAJHÁBORÚ', d: 'VAJBOMBÁZÁS, A VÉGÉN EGY ÓRIÁSI BÁLÁVAL', e: [['zapor', { n: 9, e: 22 }], ['oriasi', { n: 140 }]], f: ['TANKLÖVEDÉK', 'rob'], c: ['#ffe070', '#5a7a3a', '#141c0c'], g: 'b8_vaj', o: 'tuske' },
  akcio: { n: 'TURBÓ AKCIÓFIGURA', s: 'YES PO! TURBÓ', d: 'KÉT TERMINÁL REPÜL VELE, KÖZBEN LÉZEREZIK', e: [['klon', { db: 2, e: 18 }], ['lezer', { e: 9 }]], f: ['TURBÓGYŰRŰ', 'hul'], c: ['#8affd8', '#ff5a8a', '#3a0c30'], g: 'g_term', o: 'gep' },
  kim: { n: 'A LEGFŐBB ROLL', s: 'ROLLAKÉTA', d: 'ÓRIÁSI NEW YORK ROLL ZUHAN LE, UTÁNA LEGÁZOL MINDENKIT', e: [['oriasi', { n: 100, e: 110 }], ['roham', { e: 24 }]], f: ['MINI ROLL', 'patt'], c: ['#ff4a3a', '#ffd84a', '#3a0806'], g: 'i_nyr', o: 'csillag' },
  kope: { n: 'KÓPÉ & TÜSI: ELSZABADULTAK', s: 'SÜNVIHAR', d: 'AZ ÓRIÁS TÜSI ÁTGÁZOL MINDENKIN, SÜNÖK CIKÁZNAK', e: [['roham', { e: 30 }], ['cikaz']], f: ['TÜSKEGOLYÓ', 'patt'], c: ['#ff8a3a', '#6a2a8a', '#180824'], g: 'tu_gomb', o: 'tuske' },
  szabi: { n: 'SZABI, AZ ÖRÖK DECEMBER', s: 'ÖRÖK DECEMBER', d: 'FEKETE LYUK, ÉS ELUTASÍTOTT KÉRVÉNYEK FALA', e: [['orveny'], ['fal', { n: 70 }]], f: ['LÉLEKLÁNG', 'kov'], c: ['#b06aff', '#3a1a6a', '#08040f'], g: 'u9_nap', o: 'demon' },
  ragcsi: { n: 'RÁGCSI, A RÖVIDZÁRLAT', s: 'KIMEGYEK KETTŐRE', d: 'KISÜL AZ EGÉSZ ÜZLET, SZIKRÁK CIKÁZNAK', e: [['lanc', { n: 22, e: 18 }], ['cikaz', { n: 50, e: 14 }]], f: ['SZIKRACSOMÓ', 'fagy'], c: ['#ffe83a', '#4a5a7a', '#10141e'], g: 'g_kabel', o: 'gep' },
  lama: { n: 'A NIRVÁNA LÁMÁJA', s: 'A KÖVETKEZŐ MEGÁLLÓ: NIRVÁNA', d: 'BÉKEHULLÁM: MINDENKI MEGÁLL, ÉS Ő FOLYAMATOSAN GYÓGYUL', e: [['fagy', { n: 70 }], ['gyogy'], ['spiral', { n: 12 }]], f: ['LÓTUSZSZIROM', 'hul'], c: ['#8af0ff', '#ff9a3a', '#3a1c60'], g: 'q_e_lama', o: 'angyal' },
  helyettes: { n: 'A LEGJOBB ZSARU', s: 'BEISMERŐ VALLOMÁS', d: 'MEDVEROHAM, ÉS MINDENKI MEGDERMED IJEDTÉBEN', e: [['roham', { e: 34 }], ['fagy', { n: 90 }]], f: ['MEDVEKAROM', 'lok'], c: ['#ffe070', '#c8782a', '#3a1c08'], g: 'q_e_helyettes', o: 'szarny' },
  rkeeper: { n: 'R_KEEPER 2.0', s: 'KÉK HALÁL', d: 'KÉK LÉZER ÉS HIBAÜZENETEK SPIRÁLJA', e: [['lezer', { e: 13 }], ['spiral', { n: 10 }]], f: ['HIBAÜZENET', 'nagy'], c: ['#4a9aff', '#1a2a5a', '#04081c'], g: 'u9_blokk', o: 'gep' },
  sztal: { n: 'SZTÁLINZER EXPRESSZ', s: 'ÖTVENÉVES TERV', d: 'A PÁNCÉLMOZDONY ÁTGÁZOL MINDENKIN, KÖZBEN ÓRIÁSLINZEREK ZUHANNAK', e: [['roham', { e: 30 }], ['oriasi', { n: 120 }]], f: ['LEKVÁRBOMBA', 'rob'], c: ['#ff5a3a', '#ffd84a', '#3a0806'], g: 'u9_linz', o: 'lang' },
  mao: { n: 'A NAGY KELT VEZÉR', s: 'TÚLKELT FORRADALOM', d: 'TÉSZTAFAL INDUL MINDKÉT IRÁNYBA, A FÖLDBŐL KOVÁSZ TÖR FEL', e: [['fal', { n: 70, e: 20 }], ['gejzir']], f: ['KELT GOMBÓC', 'nagy'], c: ['#ffe0a0', '#ff5a3a', '#4a1c08'], g: 'u9_teszta', o: 'kovek' },
  lisan: { n: 'A MÁK URA', s: 'BETELJESEDIK A PRÓFÉCIA', d: 'AZ ÓRIÁSBEJGLI ÁTGÁZOL MINDENKIN, KÉK MÁKGOLYÓK CIKÁZNAK, ÉS KITÖR A HOMOK', e: [['roham', { e: 32 }], ['cikaz', { n: 45, e: 18 }], ['gejzir', { n: 100 }]], f: ['KÉK MÁKGOLYÓ', 'kov'], c: ['#4ab0ff', '#ffb04a', '#0a1430'], g: 'u9_bejg', o: 'palast' },
  suni: { n: 'SÜNI PROFESSZOR', s: 'ÉRETTSÉGI TÉTEL', d: 'ÓRIÁSI PIROS X ZUHAN LE, UTÁNA X-EK ZÁPORA', e: [['oriasi', { n: 110 }], ['zapor', { n: 12, e: 22 }]], f: ['CERUZADÁRDA', 'at'], c: ['#ff4a3a', '#3a8a44', '#0c2410'], g: 'u9_x', o: 'tuske' }
};
})(typeof window !== 'undefined' ? window : globalThis);
