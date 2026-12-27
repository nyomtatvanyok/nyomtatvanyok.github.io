/* Lipóti Bakery Adventure – játékmag (fizika, ütközés, ellenfelek). Nincs benne DOM, ezért önállóan is tesztelhető. */
(function (G) {
'use strict';
const T = 16, H = 17;
const EN = {}, BO = {}; /* ellenfelek (enemies.js) és főellenségek (bosses.js) */
const HPS = { mouse: 20, flour: 30, dough: 20, evil: 20, muffin: 40 };
/* fegyverek: név, sebzés, két lövés közti idő, lőszer dobozonként */
const WP = [{ k: 'kifli', n: 'KIFLIKILÖVŐ', d: 12, cd: 14, am: 0 }, { k: 'ropi', n: 'PÉKROPI GÉPPUSKA', d: 6, cd: 5, am: 90 }, { k: 'zsemle', n: 'ZSEMLEÁGYÚ', d: 42, cd: 36, am: 16 }, { k: 'kovasz', n: 'KOVÁSZBOMBA', d: 45, cd: 44, am: 8 }, { k: 'liszt', n: 'LISZTÁGYÚ', d: 5, cd: 28, am: 22 }, { k: 'kave', n: 'FORRÓ KÁVÉ', d: 5, cd: 8, am: 60 }, { k: 'bagett', n: 'BAGETTBUMERÁNG', d: 24, cd: 24, am: 14 }, { k: 'arany', n: 'ARANYKIFLI', d: 150, cd: 50, am: 3 }, { k: 'bejgli', n: 'BEJGLIVETŐ', d: 34, cd: 40, am: 12 }, { k: 'excel', n: 'EXCEL-TÁBLÁZAT', d: 9, cd: 24, am: 18 }];
let TEAM = 880; /* a hálózati értekezlet hossza képkockában */
const LEG = {}; /* legendás karakterek képességei (legenda.js) */
const NW = WP.length, wps = a => { a = (a || []).slice(); while (a.length < NW) a.push(0); return a; };
const RW = [1, 2, 3, 4, 5, 6, 8, 9]; /* véletlenül eső fegyverek (az Aranykifli külön, ritkán) */
/* választható karakterek: életerő, sebesség, támadás, védelem (sebzésszorzó) */
const CHR = { pek: { hp: 130, v: 2.05, at: 1.05, df: .9 }, gabor: { hp: 150, v: 1.95, at: 1.05, df: .78 }, bnorbi: { hp: 120, v: 2.05, at: 1.05, df: 1 }, nnorbi: { hp: 140, v: 1.95, at: 1.2, df: .9 }, joci: { hp: 110, v: 2.2, at: 1.05, df: 1 }, alap: { hp: 100, v: 1.95, at: 1, df: 1 } };
/* műszaki (gép, hálózat) és Excel jellegű dolgok: Gábor, illetve Joci passzív képességéhez */
const TECH = new Set('kavegep kabel router nyomtato suto hangos telefons kasszas csep ip hiba hangsz mezo'.split(' ')), XL = new Set('ertek nulla hiv fkeres korkor xls cella'.split(' ')), ITQ = new Set('gep terminal halo homero hutol kassza olto akku mobil kartya artabla qrj'.split(' '));
const PTS = { kifli: 50, kenyer: 100, bagett: 100, csiga: 150, pogacsa: 50, arany: 1000, nyr: 150, gkifli: 250 };
const ES = { mouse: [18, 14], flour: [16, 22], dough: [16, 16], evil: [22, 16], muffin: [16, 20], bm: [48, 42], bd: [46, 42], bb: [48, 46], ia: [18, 32], in: [18, 32], it: [18, 32], im: [18, 32] };
/* véletlen üzleti események: [felirat, legkisebb, legnagyobb hatás] */
const BAD = [['MINIMÁLBÉR-EMELÉS!', 30, 30], ['GARANTÁLT BÉRMINIMUM EMELÉSE!', 25, 25], ['ÁRAMÁR-EMELKEDÉS!', 20, 20, 't'], ['ALAPANYAGÁR-EMELKEDÉS!', 10, 20], ['BÉRLETI DÍJ EMELÉSE!', 10, 20], ['VÁRATLAN NAV-BÍRSÁG!', 20, 30], ['DOLGOZÓ FELMONDÁSA!', 10, 20], ['REGGELI MŰSZAK NEM JELENT MEG!', 15, 25], ['ELROMLOTT SÜTŐ!', 15, 25, 't'], ['BANKTERMINÁL-KIESÉS!', 10, 15, 't'], ['R_KEEPER RENDSZERHIBA!', 25, 25, 't'], ['OTP-TERMINÁL KOMMUNIKÁCIÓS HIBA!', 20, 20, 't'], ['NEM JÖTT BE A NYITÓS!', 30, 30], ['A SÜTŐ MÁR TEGNAP SEM MŰKÖDÖTT!', 20, 20, 't'], ['ELMARADT ONIR-KITÖLTÉS!', 5, 15], ['LELTÁRHIÁNY!', 10, 20], ['TERVEZETTNÉL MAGASABB SELEJT!', 5, 15], ['VÁRATLAN ÜZLETVEZETŐI TELEFONHÍVÁS!', 5, 10]];
const GOOD = [['REKORDFORGALOM!', 30, 50], ['SIKERES ELLENŐRZÉS!', 25, 40], ['HIBÁTLAN LELTÁR!', 30, 30], ['MA NEM KELL NAPI BESZÁMOLÓT ÍRNI!', 50, 50], ['MINDENKI BEÉRT DOLGOZNI!', 40, 40], ['100%-OS ONIR!', 50, 50], ['JÓVÁHAGYOTT SZABADSÁG!', 0, 0, 'elet'], ['A FŐNÖK SZABADSÁGON VAN!', 0, 0, 'god'], ['ELÉGEDETT TÖRZSVÁSÁRLÓK!', 20, 30]];

/* ---------- pályaépítő ---------- */
/* a felugorható ládák fejmagasság fölé kerülnek: egy sor láda együtt emelkedik, amíg hat szabad sor lesz alatta (a harmadik szintű alakok 88 képpont magasak). A fölötte lebegő áru vele mozog */
/* két fal közti rés, ahová a nagy alakok nem férnek be, betömődik az alacsonyabb fal magasságáig: lépcső lesz belőle */
const SZUK = 5;
function resek(b, w, g) {
  const mag = x => { let h = 0; while (h < H - 1 && g[(H - 1 - h) * w + x] === 1) h++; return h; }, M = Array.from({ length: w }, (_, x) => mag(x));
  for (let kor = 0; kor < 3; kor++) for (let x = 1; x < w; x++) {
    if (!(M[x] > 0 && M[x - 1] - M[x] >= 2)) continue; const al = M[x]; let n = 0; while (x + n < w && n <= SZUK && M[x + n] >= al && M[x + n] < al + 2) n++; if (n > SZUK || x + n >= w || M[x + n] < al + 2) continue;
    const cel = Math.min(M[x - 1], M[x + n]), y0 = H - cel, X0 = x * T, X1 = (x + n) * T; let ok = 1;
    for (let i = x; i < x + n; i++) for (let y = y0; y < H - M[i]; y++) if (g[y * w + i]) ok = 0; /* tüske, palló, kamra: marad */
    for (const L of [b.springs, b.jets, b.cps, b.np, b.minis, b.needs]) for (const q of L) if (q.x > X0 - 8 && q.x < X1 + 8) ok = 0;
    for (const q of [...b.plats, ...b.pins]) if (q.bx < X1 && q.bx + (q.w || 16) > X0) ok = 0; if (b.goal && b.goal.x > X0 && b.goal.x < X1) ok = 0; for (const a of b.arenas) if (a.x0 < X1 && a.x1 > X0) ok = 0; for (const o of b.o.h5 || []) if (o.x < X1 && o.x + (o.w || 16) > X0 && !['vihar', 'omlas'].includes(o.k)) ok = 0; if (!ok) continue;
    for (let i = x; i < x + n; i++) { for (let y = y0; y < H - M[i]; y++) g[y * w + i] = 1; const d = (cel - M[i]) * T; for (const q of b.it) if (F16(q.x) === i && q.y > y0 * T - 4) q.y -= d; for (const e of b.en) if (e.ai === undefined && F16(e.x + e.w / 2) === i && e.y + e.h > y0 * T) e.y = y0 * T - e.h; for (const q of b.deco) if (F16(q.x) === i && q.y > y0 * T) q.y = y0 * T; M[i] = cel; }
  }
}
const F16 = v => Math.floor(v / T), SZABAD = 6;
function ladak(b, w, g) {
  const lad = v => v === 4 || v === 6, ures = (x, y) => y > (b.indoor ? 2 : 1) && (g[y * w + x] === 0);
  for (let y = 2; y < H; y++) for (let x = 0; x < w; x++) {
    if (!lad(g[y * w + x]) || x && lad(g[y * w + x - 1])) continue; let n = 1; while (x + n < w && lad(g[y * w + x + n])) n++;
    let kell = 0; for (let i = x; i < x + n; i++) { let q = 0; while (y + q + 1 < H && g[(y + q + 1) * w + i] === 0) q++; if (y + q + 1 >= H || g[(y + q + 1) * w + i] === 8) continue; if (q > 0 && q < SZABAD) kell = Math.max(kell, SZABAD - q); }
    let d = 0; while (d < kell) { let ok = 1; for (let i = x; i < x + n; i++) if (!ures(i, y - d - 1)) ok = 0; if (!ok) break; d++; } if (!d) continue;
    for (let i = x; i < x + n; i++) { const v = g[y * w + i], a = i + ',' + y, c = b.cont[a]; g[y * w + i] = 0; g[(y - d) * w + i] = v; delete b.cont[a]; b.cont[i + ',' + (y - d)] = c; }
    const X0 = x * T, X1 = (x + n) * T, Y = y * T; for (const i of b.it) if (i.x > X0 && i.x < X1 && i.y < Y && i.y > Y - 3 * T) i.y -= d * T;
    for (const e of b.en) if (e.ai === undefined && e.x + e.w / 2 > X0 && e.x + e.w / 2 < X1 && Math.abs(e.y + e.h - Y) < 3) e.y -= d * T;
  }
}
function Builder(theme, indoor) {
  const b = { theme, indoor: !!indoor, cols: [], tiles: [], en: [], it: [], plats: [], springs: [], jets: [], pins: [], deco: [], cps: [], goal: 0, arenas: [], np: [], needs: [], minis: [], shades: [], o: {}, cont: {}, x: 0, sx: 0, h: 3, start: null };
  const abs = (dx, up) => [b.sx + dx, H - b.h - up];
  const put = (x, y, v) => b.tiles.push([x, y, v]);
  Object.assign(b, {
    g(n, h) { b.sx = b.x; b.h = h; for (let i = 0; i < n; i++) b.cols.push(h); b.x += n; return b; },
    gap(n, k) { for (let i = 0; i < n; i++) b.cols.push(k === 0 ? 0 : -1); b.x += n; b.sx = b.x; return b; },
    p(dx, up, w) { const [x, y] = abs(dx, up); for (let i = 0; i < w; i++) put(x + i, y, 2); return b; },
    s(dx, up, w, h) { const [x, y] = abs(dx, up); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) put(x + i, y + j, 1); return b; },
    fake(dx, up, w, h) { const [x, y] = abs(dx, up); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) put(x + i, y + j, 7); return b; },
    spk(dx, n, up) { const [x, y] = abs(dx, up || 1); for (let i = 0; i < n; i++) put(x + i, y, 3); return b; },
    c(dx, up, n, k, st) { const [x, y] = abs(dx, up); for (let i = 0; i < n; i++) b.it.push({ k: k || 'kifli', x: (x + i * (st || 1)) * T + 8, y: y * T + 8 }); return b; },
    arc(dx, up, n, k) { const [x, y] = abs(dx, up); for (let i = 0; i < n; i++) b.it.push({ k: k || 'kifli', x: (x + i) * T + 8, y: y * T + 8 - Math.sin((i + .5) / n * Math.PI) * 30 }); return b; },
    gold(dx, up) { return b.c(dx, up, 1, 'arany'); },
    heart(dx, up) { return b.c(dx, up, 1, 'heart'); },
    q(dx, up, c) { const [x, y] = abs(dx, up); put(x, y, 4); b.cont[x + ',' + y] = c || 'kifli'; return b; },
    hid(dx, up, c) { const [x, y] = abs(dx, up); put(x, y, 6); b.cont[x + ',' + y] = c || 'kifli'; return b; },
    e(k, dx, up, o) { const [x, y] = abs(dx, up || 1); const [w, h] = ES[k] || [(EN[k] || BO[k]).w, (EN[k] || BO[k]).h]; b.en.push(Object.assign({ k, x: x * T + 8 - w / 2, y: (y + 1) * T - h, w, h, vx: 0, vy: 0, d: -1, t: 0 }, o || {})); return b; },
    ride(k, dx, up, r, per) { const [x, y] = abs(dx, up), w = { j_hajo: 6, j_villamos: 5, j_hev: 5, j_vonat: 6 }[k] || 4; b.plats.push({ k: 'm', sk: k, bx: x * T, by: y * T, w: w * T, ax: 'x', r: r * T, per: per || 420, ph: 0 }); return b; },
    mp(dx, up, w, ax, r, per, ph) { const [x, y] = abs(dx, up); b.plats.push({ k: 'm', bx: x * T, by: y * T, w: w * T, ax, r: r * T, per: per || 240, ph: ph || 0 }); return b; },
    cr(dx, up, w) { const [x, y] = abs(dx, up); for (let i = 0; i < w; i++) b.plats.push({ k: 'c', bx: (x + i) * T, by: y * T, w: T }); return b; },
    spr(dx, up) { const [x, y] = abs(dx, up || 1); b.springs.push({ x: x * T, y: (y + 1) * T, a: 0 }); return b; },
    jet(dx, per, ph, up) { const [x, y] = abs(dx, up || 1); b.jets.push({ x: x * T, y: (y + 1) * T, per: per || 180, on: 70, ph: ph || 0 }); return b; },
    pin(dx, up, r, per, ph) { const [x, y] = abs(dx, up); b.pins.push({ bx: x * T, y: y * T + 3, r: r * T, per: per || 200, ph: ph || 0 }); return b; },
    d(k, dx, up) { const [x, y] = abs(dx, up || 1); b.deco.push({ k, x: x * T, y: (y + 1) * T }); return b; },
    cp(dx) { const [x, y] = abs(dx, 1); b.cps.push({ x: x * T + 8, y: (y + 1) * T }); return b; },
    boss(k, n, lv) { b.arenas.push({ x0: b.sx * T, x1: (b.sx + n) * T, k, fy: (H - b.h) * T, n, on: 0, done: 0 }); b.e(k, n - 5, 1, { ai: b.arenas.length - 1, lv: lv || 1 }); return b; },
    conv(dx, n, dir) { const [x, y] = abs(dx, 0); for (let i = 0; i < n; i++) put(x + i, y, dir < 0 ? 11 : 10); return b; },
    ice(dx, n) { const [x, y] = abs(dx, 0); for (let i = 0; i < n; i++) put(x + i, y, 12); return b; },
    esc(dx, up, n, rise, dir) { for (let i = 0; i < Math.max(3, n >> 1); i++) { const [x, y] = abs(dx, up), m = Math.max(3, n >> 1); b.plats.push({ k: 'e', bx: x * T, by: y * T, w: 32, rx: n * T, ry: rise * T, per: n * 26, ph: i / m, dir: dir || 1 }); } return b; },
    wep(k, dx, up) { return b.c(dx, up || 1, 1, 'w_' + k); },
    npc(k, dx, up) { const [x, y] = abs(dx, up || 1); b.np.push({ k: 'n_' + k, x: x * T + 8, y: (y + 1) * T, d: dx % 2 ? 1 : -1, r: 26 + (dx * 7 % 20) }); return b; },
    need(k, dx, up) { const [x, y] = abs(dx, up || 1); b.needs.push({ k, x: x * T + 8, y: y * T + 6 }); return b; },
    mini(k, dx) { const [x] = abs(dx, 1); b.minis.push({ k, x: x * T + 8 }); return b; },
    shade(dx) { const [x, y] = abs(dx, 1); b.deco.push({ k: 'napernyo', x: x * T, y: (y + 1) * T }); b.shades.push([x * T - 14, x * T + 44]); return b; },
    bar(dx, up) { const [x, y] = abs(dx, up); b.cont[x + ',' + y] = 'x'; return b; },
    insp(k, lv) { b.g(20, b.h).boss(k, 20, lv).p(4, 3, 3).p(13, 3, 3); return b; },
    end(dx) { const [x, y] = abs(dx, 1); b.goal = { x: x * T + 8, y: (y + 1) * T }; return b; },
    build() {
      const w = b.cols.length, grid = new Uint8Array(w * H);
      for (let x = 0; x < w; x++) { const c = b.cols[x]; for (let y = 0; y < H; y++) { if (c > 0 && y >= H - c) grid[y * w + x] = 1; if (c === -1 && y >= H - 1) grid[y * w + x] = 8; if (b.indoor && y < 2) grid[y * w + x] = 1; } }
      for (const [x, y, v] of b.tiles) if (x >= 0 && x < w && y >= 0 && y < H) grid[y * w + x] = v;
      resek(b, w, grid); ladak(b, w, grid);
      return { theme: b.theme, indoor: b.indoor, w, grid, en: b.en, it: b.it, plats: b.plats, springs: b.springs, jets: b.jets, pins: b.pins, deco: b.deco, cps: b.cps, np: b.np, needs: b.needs, minis: b.minis, shades: b.shades, o: b.o, goal: b.goal, arenas: b.arenas, cont: b.cont, start: { x: 88, y: (H - b.cols[2]) * T } };
    }
  });
  return b;
}

/* ---------- állapot ---------- */
const cl = o => JSON.parse(JSON.stringify(o));
/* a pálya megmaradó nyoma: ami egyszer eltűnt (legyőzött ellenfél, felvett tárgy, összetört láda, kinyitott doboz), folytatáskor sem jön vissza */
const nyJel = S => [S.w0, S.enN, S.itN, S.obN].join();
function nyomok(S) {
  const el = (L, N) => { const v = new Set(L), k = []; for (let i = 0; i < N; i++) if (!v.has(i)) k.push(i); return k; }, ix = (L, f) => L.reduce((a, q, i) => (f(q) && a.push(i), a), []), kint = new Set(S.it.filter(i => i.ck && !i.got).map(i => i.ck));
  const fo = new Set(S.foE), J = S.jr;
  return { s: S.seed0, h: nyJel(S), e: el(S.en.filter(e => !e.dead && e.id < 1000).map(e => e.id), S.enN).filter(i => !fo.has(i)), i: el(S.it.filter(i => !i.got && i.n0 !== undefined).map(i => i.n0), S.itN), o: el(S.ob.filter(o => !o.dead && o.n0 !== undefined).map(o => o.n0), S.obN), c: S.nyit.filter(k => !kint.has(k)), n: ix(S.needs, q => q.got), m: ix(S.minis, q => q.done), p: ix(S.np, q => q.used), a: ix(S.arenas, q => q.done), j: J ? [J.kesz ? 1 : 0].concat(ix(J.db, q => q.ok)) : 0, db: S.items };
}
function nyomRak(S, P) {
  S.seed = 1 + Math.floor(Math.random() * 2e9); if (P.h !== nyJel(S)) return; const E = new Set(P.e), I = new Set(P.i), O = new Set(P.o), A = new Set(P.a);
  S.en = S.en.filter(e => !E.has(e.id) && !(e.ai !== undefined && A.has(e.ai))); for (const i of S.it) if (I.has(i.n0)) { i.got = 1; if (i.k === 'arany') S.gold[i.g] = 1; } S.ob = S.ob.filter(o => !O.has(o.n0));
  for (const k of P.c) if (S.cont[k] !== undefined) { const [x, y] = k.split(',').map(Number); S.grid[y * S.w + x] = 5; S.nyit.push(k); if (S.cont[k].slice(0, 5) === 'arany') S.gold[+S.cont[k].slice(5)] = 1; }
  for (const i of P.n) if (S.needs[i]) S.needs[i].got = 1; for (const i of P.m) if (S.minis[i]) S.minis[i].done = 1; for (const i of P.p) if (S.np[i]) S.np[i].used = 1; for (const i of P.a) if (S.arenas[i]) S.arenas[i].done = 1;
  if (P.j && S.jr) { S.jr.kesz = P.j[0]; for (const i of P.j.slice(1)) if (S.jr.db[i]) S.jr.db[i].ok = 1; } S.items = S.items0 = P.db || 0;
}
function create(def, opt) {
  opt = opt || {}; if (opt.ny && opt.ny.s) opt = Object.assign({}, opt, { seed: opt.ny.s });
  const S = {
    lvn: opt.lvn || 0, w: def.w, grid: def.grid.slice(), theme: def.theme, indoor: def.indoor, cont: cl(def.cont),
    en: cl(def.en), it: cl(def.it), plats: cl(def.plats), springs: cl(def.springs), jets: cl(def.jets), pins: cl(def.pins), cps: cl(def.cps),
    goal: def.goal, arenas: cl(def.arenas), ar: -1, tasks: [], hz: [], hp: CHR[opt.ch || 'alap'].hp, mhp: CHR[opt.ch || 'alap'].hp, ch: opt.ch || 'alap', cc: CHR[opt.ch || 'alap'], lvb: opt.lvb || 0, spc: null, hlp: [], frz: 0, dlg: 0, fix: 0, oven: 0, relic: opt.relic ? 1 : 0, tc: opt.relic ? 1 : 0, tm: 0, pv: 0, mbo: 0, events: opt.events !== 0, evT: 0, msgs: opt.msgs || null, np: cl(def.np || []), needs: cl(def.needs || []), minis: cl(def.minis || []), shades: def.shades || [], o: def.o || {}, nid: 1000,
    wp: opt.wp || 0, am: wps(opt.am), wl: wps(opt.wl), kl: [], kam: 0, las: 0, gyf: 0, lth: 0, fed: 0, dup: 0, mb: 0, pan: 0, cd: 0, pw: 0, ps: 0, pe: 0, bl: [], fz: [], sp: 40, own: opt.own || {}, arm: opt.arm || 0, shd: 0, god: 0, fast: 0, multi: 0, panik: 0, slow: 0, nosp: 0, halt: 0, dark: 0, wind: 0, mute: opt.mute || 0, half: 0, q: null, cmb: 0, cmbT: 0, best: 0, kf: 0, heat: 0, seen: 0, missed: 0, st: { shots: 0, kills: 0, crit: 0, q: 0 }, tow: [], hint: 0, mod: opt.mod || {}, wave: 0, pr: [], t: 0, score: opt.score || 0, lives: opt.lives || 3, maxLives: opt.maxLives || 3,
    gold: [0, 0, 0], items: 0, total: 0, combo: 0, mode: 'play', mt: 0, cp: { x: def.start.x, y: def.start.y }, cpi: -1, over: 0, won: 0, ev: [], seed: opt.seed || 7,
    h: { x: def.start.x - 6, y: def.start.y - 28, w: 12, h: 28, vx: 0, vy: 0, d: 1, g: 1, coy: 0, buf: 0, on: -1, inv: 0, stun: 0, spr: 0, pj: 0, run: 0 }
  };
  let gi = 0; for (const i of S.it) { if (i.k === 'arany') i.g = gi++; else if (i.k !== 'heart' && i.k[1] !== '_') S.total++; }
  for (const k in S.cont) if (S.cont[k] === 'arany') S.cont[k] = 'arany' + gi++; else if (S.cont[k] !== 'heart') S.total++;
  if (S.ch === 'nnorbi') { for (const e of S.en) if (e.k === 'b_norbi') e.k = 'b_norbix'; for (const r of S.arenas) if (r.k === 'b_norbi') r.k = 'b_norbix'; } /* önmaga ellen az értekezlet utáni változat jön */
  S.goldN = gi; S.mhp += S.lvb * 5; S.hp = S.mhp; if (S.o.timer && S.ch === 'nnorbi') S.o = Object.assign({}, S.o, { timer: S.o.timer * 1.3 });
  S.en.forEach((e, i) => { e.bx = e.x; e.by = e.y; e.id = i; }); S.seed0 = S.seed; S.w0 = S.w; S.enN = S.en.length; S.foE = S.en.filter(e => e.ai !== undefined).map(e => e.id); S.nyit = []; S.items0 = 0;
  S.evT = 540 + Math.floor(rnd(S) * 420);
  for (const p of S.plats) { if (p.k === 'm' && p.w === 2 * T && !p.sk && !p.us) { p.w = 3 * T; p.bx -= T / 2; } /* a kétkockás tutaj a nagy alakoknak keskeny volt */ p.x = p.bx; p.y = p.by; p.dx = p.dy = 0; p.st = 0; }
  for (const p of S.pins) p.x = p.bx;
  if (opt.cpi >= 0 && S.cps[opt.cpi]) { /* folytatás mentett ellenőrzőponttól */
    const c = S.cps[opt.cpi]; S.cpi = opt.cpi; S.cp = { x: c.x, y: c.y }; S.h.x = c.x - 6; S.h.y = c.y - 28;
    S.arenas.forEach((a, i) => { if (a.x1 <= c.x) { a.done = 1; S.en = S.en.filter(e => e.ai !== i); } });
  }
  S.ob = []; S.lf = []; S.gp = []; if (G.Core.uzInit) G.Core.uzInit(S, def, opt);
  S.it.forEach((i, n) => i.n0 = n); S.ob.forEach((o, n) => o.n0 = n); S.itN = S.it.length; S.obN = S.ob.length; if (opt.ny && opt.ny.s) nyomRak(S, opt.ny); if (S.cpi >= 0) S.ob = S.ob.filter(o => o.x > S.cp.x + 40 || o.x < S.cp.x - 60);
  if (opt.gold) { S.gold = opt.gold.slice(); S.it = S.it.filter(i => i.k !== 'arany' || !S.gold[i.g]); }
  return S;
}
const addSp = (S, n) => { const r0 = S.sp; S.sp = Math.min(200, S.sp + n * (G.Core.toltes ? G.Core.toltes(S) : 1) * (S.ch === 'bnorbi' ? 1.3 : 1) * (1 + .2 * (S.own.tolto || 0))); if (r0 < 100 && S.sp >= 100) S.ev.push(['sp1', S.h.x + 6, S.h.y]); if (r0 < 200 && S.sp >= 200) S.ev.push(['sp2', S.h.x + 6, S.h.y]); };
const rnd = S => (S.seed = (S.seed * 16807) % 2147483647) / 2147483647;
function tile(S, x, y) { if (x < 0 || x >= S.w) return 1; if (y < 0) return S.indoor ? 1 : 0; if (y >= H) return 0; return S.grid[y * S.w + x]; }
const solid = v => v === 1 || v === 4 || v === 5 || (v >= 10 && v <= 12) || v === 15 || v === 16, egyi = v => v === 2 || v === 13 || v === 14; /* egyi: csak felülről tartó palló, szalag */
/* titkos helyiség: a fala a lövedékeknek mindkét irányban tömör, akkor is, ha éppen áttetsző */
const titok = (S, x, y) => tile(S, Math.floor(x / T), Math.floor(y / T)) === 7, zart = v => v === 7 || solid(v);
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

/* szabad-e az út (x, y) és a doboz között: fal és zárt titkos kamra megállít minden támadást */
function lat12(S, x, y, e) {
  const X = e.x + e.w / 2; for (const Y of [e.y + Math.min(e.h / 2, 14), e.y + 4]) { const n = Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / 6)); let ok = 1; for (let i = 0; i <= n && ok; i++) if (zart(tile(S, Math.floor((x + (X - x) * i / n) / T), Math.floor((y + (Y - y) * i / n) / T)))) ok = 0; if (ok) return 1; }
  return 0;
}
function moveX(S, o, dx) {
  while (Math.abs(dx) > 9) { /* nagy lökés: lépésenként, hogy vékony falon se ugorjon át */ const s = dx > 0 ? 9 : -9, r = moveX(S, o, s); if (r) return r; dx -= s; }
  o.x += dx; const y0 = Math.floor(o.y / T), y1 = Math.floor((o.y + o.h - .01) / T);
  if (dx > 0) { const tx = Math.floor((o.x + o.w - .01) / T); for (let y = y0; y <= y1; y++) if (solid(tile(S, tx, y))) { o.x = tx * T - o.w; return 1; } }
  else if (dx < 0) { const tx = Math.floor(o.x / T); for (let y = y0; y <= y1; y++) if (solid(tile(S, tx, y))) { o.x = (tx + 1) * T; return -1; } }
  return 0;
}
function moveY(S, o, dy, hero) { /* vissza: 1 talaj, -1 plafon */
  const pb = o.y + o.h, pt = o.y; o.y += dy;
  const x0 = Math.floor(o.x / T), x1 = Math.floor((o.x + o.w - .01) / T);
  if (dy >= 0) {
    const ty = Math.floor((o.y + o.h) / T);
    for (let r = Math.floor(pb / T); r <= ty; r++) for (let x = x0; x <= x1; x++) { const v = tile(S, x, r); if ((solid(v) || (egyi(v) && pb <= r * T + .01)) && pb <= r * T + 8) { o.y = r * T - o.h; return 1; } }
    if (hero) { /* a perem szélén a kilógó láb még megtart: csak szabad tetejű talajon, felülről érkezve */ const k = Math.min(5, Math.max(0, (S.talp || 0) - 8)); if (k) for (const X of [o.x - k, o.x + o.w + k - .01]) { const c = Math.floor(X / T); if (c >= x0 && c <= x1) continue; for (let r = Math.floor(pb / T); r <= ty; r++) { const v = tile(S, c, r); if ((solid(v) || egyi(v)) && pb <= r * T + .01 && !zart(tile(S, c, r - 1)) && !zart(tile(S, c, r - 2))) { o.y = r * T - o.h; return 1; } } } }
  } else {
    if (hero) { /* a láda a látható fejhez ér, nem a hős derekához */ const f0 = pb - (S.fej || 66), f1 = f0 + dy, r = Math.floor(f1 / T), al = (r + 1) * T; if (f0 >= al - .01 && f1 < al && r >= 0) { const k = [o.x + o.w / 2, o.x + 2, o.x + o.w - 2].map(x => Math.floor(x / T)).find(x => { const v = tile(S, x, r); return v === 4 || v === 5 || v === 6; }); if (k !== undefined) { bump(S, k, r); o.y -= f1 - al; return -1; } } }
    const ty = Math.floor(o.y / T);
    let bx = -1, best = 99;
    for (let x = x0; x <= x1; x++) { const v = tile(S, x, ty); if (solid(v) || (hero && v === 6 && pt >= (ty + 1) * T - .01)) { const d = Math.abs(x * T + 8 - o.x - o.w / 2); if (d < best) { best = d; bx = x; } } }
    if (bx >= 0) {
      if (hero) { /* sarok-igazítás: pár pixelnyi súrolás nem állítja meg az ugrást */
        for (const n of [1, 2, 3, 4, 5]) for (const s of [1, -1]) { const a = Math.floor((o.x + n * s) / T), b = Math.floor((o.x + n * s + o.w - .01) / T); let ok = 1; for (let x = a; x <= b; x++) for (let y = ty; y <= Math.floor((o.y + o.h - .01) / T); y++) { const v = tile(S, x, y); if (solid(v) || v === 6) ok = 0; } if (ok) { o.x += n * s; return 0; } }
        bump(S, bx, ty);
      }
      o.y = (ty + 1) * T; return -1;
    }
  }
  return 0;
}
/* felvétel: az áru akkor is a hősé, ha a látható testéhez ér (fejtől talpig), nem csak a derekához. Falon, ládán és zárt kamrán át nem nyúl */
function eler(S, i) {
  const h = S.h, x = h.x + 6, al = h.y + h.h; if (Math.abs(i.x - x) >= 24 || i.y <= al - Math.max(37, S.fej || 66) - 6 || i.y >= al + 7) return 0;
  const zar = (a, b) => { const v = tile(S, Math.floor(a / T), Math.floor(b / T)); return solid(v) || v === 7 && !S.inFake; }, y0 = h.y + 14, n = Math.ceil(Math.max(Math.abs(i.y - y0), Math.abs(i.x - x)) / 8) || 1;
  for (let q = 1; q <= n; q++) if (zar(x, y0 + (i.y - y0) * q / n) || zar(x + (i.x - x) * q / n, i.y)) return 0; return 1;
}
function gain(S, k, x, y) {
  if (k[1] === '_') { const i = WP.findIndex(w => w.k === k.slice(2)); if (i > 0) { const isNew = !S.am[i]; S.am[i] = Math.min(i === 7 ? 9 : 999, S.am[i] + Math.ceil(WP[i].am * (1 + S.wl[i] * .25))); S.ev.push(['wep', i, x, y, isNew ? 1 : 0]); } else { addSp(S, 35); S.ev.push(['energia', x, y]); } return; }
  if (k === 'heart') { if (S.lives < S.maxLives) S.lives++; else S.score += 500; S.hp = S.mhp; S.ev.push(['heart', x, y]); return; }
  if (k.slice(0, 5) === 'arany' || k === 'cipo') { S.score += PTS.arany; S.ev.push(['gold', x, y]); if (G.Core.cipo) G.Core.cipo(S); return; }
  const nyx = k === 'nyr' && S.ch === 'kim' ? 5 : 1; S.score += PTS[k] * nyx * (S.dup > 0 ? 2 : 1); S.items++; if (k === 'gkifli') S.kf += 4; if (!(S.hy && S.hy.nom)) S.kf++; addSp(S, 1); S.hp = Math.min(S.mhp, S.hp + (S.ch === 'pek' ? 2 : 1)); S.ev.push(['item', k, x, y, PTS[k] * nyx]);
  if (S.items % 50 === 0) { S.ev.push(['bonus', x, y]); if (S.lives < S.maxLives) S.lives++; else S.score += 1000; }
}
function bump(S, x, y) {
  const i = y * S.w + x, v = S.grid[i]; if (v !== 4 && v !== 6) return;
  S.grid[i] = 5; S.nyit.push(x + ',' + y); const c = S.cont[x + ',' + y], X = x * T + 8, Y = S.h.y > y * T && S.h.y - y * T < 72 && Math.abs(S.h.x + 6 - X) < 22 ? S.h.y + 6 : y * T - 8; /* a ládából kiesik az áru, a hős elkapja */
  S.ev.push(['bump', x, y, v === 6 ? 1 : 0]);
  if (c === 'heart') S.it.push({ k: 'heart', x: X, y: Y, ck: x + ',' + y }); else if (c.slice(0, 5) === 'arany') S.it.push({ k: 'arany', x: X, y: Y, g: +c.slice(5), ck: x + ',' + y }); else gain(S, c, X, Y);
  for (const e of S.en) if (e.ai === undefined && e.x + e.w > x * T && e.x < x * T + T && Math.abs(e.y + e.h - y * T) < 3) kill(S, e);
}
function kill(S, e) {
  if (e.dead) return; e.dead = 1; S.cmb++; S.cmbT = 170; S.best = Math.max(S.best, S.cmb); S.st.kills++; const p = (S.dup > 0 ? 2 : 1) * Math.round(((EN[e.k] || {}).sc || 200) * (1 + Math.min(20, S.cmb - 1) * .15) / 10) * 10; S.combo++; S.score += p; addSp(S, 9);
  S.ev.push(['kill', e.k, e.x + e.w / 2, e.y + e.h / 2, e.d, p]); if (S.cmb > 1) S.ev.push(['combo', S.cmb]); if (S.cmb % 10 === 0) S.hp = Math.min(S.mhp, S.hp + 10);
  const D = EN[e.k]; if (D && D.die) D.die(S, e); if (LEG[S.ch] && LEG[S.ch].ol) LEG[S.ch].ol(S, e);
  if (e.loot) { S.kf += e.loot; S.ev.push(['say', e.x + 8, e.y, 'VISSZASZERZED: +' + e.loot + ' KIFLI']); }
  const r = rnd(S); if (e.bx !== undefined && !e.sum) { const it = r < .1 ? 'w_' + WP[RW[Math.floor(rnd(S) * RW.length)]].k : r < .115 ? 'w_arany' : r < .2 ? 'w_energia' : r < .55 ? 'kifli' : 0; if (it) S.it.push({ k: it, x: e.x + e.w / 2, y: Math.min(e.y + e.h - 9, H * T - 60) }); }
}
function dmg(S, e, d, x, y, o) { /* sebzés lövedéktől; o: {bl, bu, nocrit} */
  if (S.kl9 > 0 && S.h && !lat12(S, S.h.x + 6, S.h.y + 6, e) && !lat12(S, S.h.x + 6, S.h.y + 22, e)) return; /* a képesség sem üt át falon, zárt kamrán */
  if (e.dead || S.inFake && !S.kil) return 0; o = o || {}; /* a búvóhelyről semmi sem sebez */ const boss = e.ai !== undefined; if (boss && (e.ai !== S.ar || e.hp === undefined)) return 0;
  const lgd = LEG[S.ch]; if (lgd && lgd.dmg) d *= lgd.dmg(S); const crit = o.krit || !o.nocrit && rnd(S) < .1 + (S.own.gumi ? .06 : 0); if (crit) { d *= 2; S.st.crit++; } if (S.half) d *= .5; d *= S.cc.at * (S.l3 ? 1.4 : S.l2 ? 1.15 : 1) * (1 + S.lvb * .04) * (S.oven > 0 ? 1.5 : 1); if (S.kl9 > 0 && !S.tut && !S.u12 && G.Core.SPK) { const q = G.Core.SPK[S.ch]; if (q) d *= q[S.l3 ? 2 : S.l2 ? 1 : 0]; } /* a szintképességek kiegyenlítése */ const kb = !o.nocrit && ((e.bl > 0 && e.bu > 0) || e.frz > 0 && (o.bu || o.ex)); if (kb) { d *= 1.6; if (S.t - S.mbo > 20) { S.mbo = S.t; S.ev.push(['kombi', x, y]); } } if (boss && G.Core.dmg5) d = G.Core.dmg5(S, e, d); d = Math.max(1, Math.round(d));
  if (boss) {
    const cls = e.k.length === 2; if (e.shield || e.st === 'intro' || e.st === 'init' || e.st === 'roar' || e.st === 'fake' || (cls && (e.inv > 0 || e.hot))) { if (S.t - (e.ck || 0) > 24) { e.ck = S.t; S.ev.push([e.shield ? 'clank' : 'block', x, y]); } return 1; }
    if (G.Core.ved5 && BO[e.k] && G.Core.ved5(S, e, x, d, o)) { if (S.t - (e.ck || 0) > 18) { e.ck = S.t; S.ev.push(['block', x, y]); } return 1; }
    e.fl = 5; addSp(S, .5);
    if (cls) { e.sd = (e.sd || 0) + d; S.ev.push(['dmg', x, y, d, crit]); if (e.sd >= 170) { e.sd = 0; classicHit(S, e, e.x + e.w / 2); } return 1; }
    d = Math.round(d * (BO[e.k].mul || 1)); e.hp = Math.max(0, e.hp - d); S.ev.push(['dmg', x, y, d, crit]); if (o.fz && S.t > (e.fzc || 0)) { e.fzc = S.t + 420; e.frz = 50; S.ev.push(['fagy', x, y]); } return 1;
  }
  if (e.hh === undefined) e.hh = (HPS[e.k] || EN[e.k].hp) * (S.mod.hp || 1); if (EN[e.k] && EN[e.k].block && EN[e.k].block(S, e, x)) { S.ev.push(['block', x, y]); return 1; }
  e.hh -= d; e.fl = 6; e.on = 1; if (o.bl) e.bl = o.bl; if (o.bu) e.bu = o.bu; if (o.fz) { e.frz = o.fz; S.ev.push(['fagy', x, y]); } S.ev.push(['dmg', x, y, d, crit]); if (e.hh <= 0) kill(S, e); return 1;
}
function classicHit(S, e, cx) {
  e.hp--; e.inv = 80; S.score += 500; S.ev.push(['bosshit', cx, e.y + 8, e.hp]);
  if (e.k === 'bd' && e.hp > 0) for (const d of [-1, 1]) S.en.push({ k: 'dough', id: S.nid++, x: cx - 8 + d * 20, y: e.y, w: 16, h: 16, vx: 0, vy: -2, d, t: 0, on: 1, sum: 1 });
  e.st = 'hit'; e.w8 = 0; e.hot = 0; if (e.hp <= 0) bossDead(S, e, cx);
}
function bossDead(S, e, cx) {
  e.dead = 1; const A = S.arenas[S.ar]; A.done = 1; A.on = 0; S.ar = -1; S.score += e.k.length === 2 ? 5000 : 5000 + e.mh; S.kf += 25; S.hp = S.mhp; S.pr.length = S.hz.length = S.tasks.length = 0; S.evT = Math.max(S.evT, 500); S.half = 0; untow(S); S.halt = S.dark = S.slow = S.wind = S.panik = 0;
  for (const q of S.en) if (q !== e && q.x > A.x0 - 20 && q.x < A.x1) { q.dead = 1; S.ev.push(['kill', q.k, q.x + 8, q.y + 8, 1, 0]); }
  S.ev.push(['bosskill', e.k, cx, e.y + e.h / 2]);
}
/* megzavarodott ellenfél: tanácstalanul bolyong, nem támad. A főellenség fázisváltását és halálát nem tartja vissza */
function confused(S, e) {
  if (--e.zav <= 0) e.tak = 0; const fly = (EN[e.k] || {}).fly || e.k === 'evil';
  if (e.ai === undefined) { e.vx = Math.sin(e.zav / 24 + e.id) * .55; if (e.zav % 48 === 0) e.d = -e.d; if (fly) moveX(S, e, e.vx); else phys(S, e); return 1; }
  if (e.inv > 0) e.inv--; if (e.hp === undefined || /^(init|intro|roar|fake|shock)$/.test(e.st)) return 0;
  if (BO[e.k]) { const nx = BO[e.k].ph[e.pi + 1]; if (e.hp <= 0 || (nx && e.hp <= nx.at * e.mh) || (e.shield && S.tasks.length && S.tasks.every(q => q.done))) { e.st = 'walk'; return 0; } }
  if (e.st !== 'walk') { e.st = 'walk'; } e.w8 = 0; e.hid = 0; e.hot = 0; e.bm = null; e.mo = 0; e.f = 4; for (const q of e.hn || []) { q.st = 'var'; q.p = 'karom'; q.sh = 0; q.t = q.n = 0; } S.pr.length = 0; e.vx = 0; if (e.k !== 'b_los' && !(BO[e.k] && BO[e.k].mv === 'hover')) phys(S, e); if (S.t % 40 === 0) e.d = -e.d; return 1;
}
function untow(S) { for (const [i, v] of S.tow) S.grid[i] = v; S.tow.length = 0; }
function spawn(S, k, x, y, o) { const D = EN[k] || { w: ES[k][0], h: ES[k][1] }; const e = Object.assign({ k, id: S.nid++, x: x - D.w / 2, y: y - D.h, w: D.w, h: D.h, vx: 0, vy: 0, d: S.h.x < x ? -1 : 1, t: 0, on: 1, sum: 1 }, o || {}); e.bx = e.x; e.by = e.y; S.en.push(e); return e; }
function die(S) { S.mode = 'dying'; S.mt = 0; S.h.vy = -5; S.h.vx = 0; S.ev.push(['die']); }
function hurt(S, sx, dm, src) {
  const h = S.h; if (h.inv > 0 || S.mode !== 'play') return;
  if (S.god > 0 || S.lth > 0 && src && src !== 'gep') return; const lgh = LEG[S.ch]; if (lgh && lgh.ved) dm = (dm || 25) * lgh.ved(S); const te = src === 'gep' || TECH.has(src); if (te && S.fix > 0) return; if (S.ch === 'joci' && XL.has(src)) { if (S.t - S.pv > 40) { S.pv = S.t; S.ev.push(['say', h.x + 6, h.y - 8, 'EXCEL? IMMUNIS.']); } return; } if (lgh && lgh.nyel && lgh.nyel(S, sx, src)) { h.inv = 50; return; } if (S.shd > 0) { S.shd--; h.inv = 50; S.ev.push(['shield', h.x + 6, h.y + 10]); return; }
  dm = Math.max(1, Math.round((dm || 25) * S.cc.df * (te && S.ch === 'gabor' ? .5 : 1) * (1 - S.arm * .12) * (S.mod.dm || 1))); S.cmb = 0; S.hp -= dm; S.ev.push(['hurt', h.x + 6, h.y + 12, dm]);
  if (S.hp <= 0 && S.l2 && G.Core.cipoVed(S)) return;
  if (S.hp <= 0 && LEG[S.ch] && LEG[S.ch].fel && LEG[S.ch].fel(S)) return;
  if (S.hp <= 0) { S.hp = 0; S.lives--; return die(S); }
  h.inv = 100; h.stun = 14; h.vy = -2.8; h.vx = h.x + 6 < sx ? -1.7 : 1.7; h.on = -1;
}
function fall(S, wet) { if (S.mode !== 'play') return; if (S.mb > 0) { S.h.y = H * T - 34; S.h.vy = -9.6; S.h.spr = 1; S.ev.push(['spring', S.h.x + 6, S.h.y]); return; } if (!(S.l2 && G.Core.cipoVed(S, 1)) && !(LEG[S.ch] && LEG[S.ch].fel && LEG[S.ch].fel(S, 1))) S.lives--; S.mode = 'fell'; S.mt = 0; S.ev.push(['fall', S.h.x + 6, S.h.y + 20, wet ? 1 : 0]); }
function respawn(S) {
  const h = S.h; Object.assign(h, { x: S.cp.x - 6, y: S.cp.y - 28, vx: 0, vy: 0, d: 1, inv: 120, stun: 0, on: -1, buf: 0 }); S.mode = 'play'; S.combo = S.cmb = 0; S.hp = S.mhp; S.pl = null; S.mb = S.dup = S.las = S.kam = S.gyf = S.pan = 0; S.kl.length = 0; S.zar = null; S.jel = null; for (const e of S.en) e.zav = e.tak = 0; if (S.fh) { S.fh = 0; S.hp = Math.round(S.mhp * .5); S.ev.push(['feltam']); } S.bl.length = S.fz.length = 0; S.halt = S.dark = S.slow = S.wind = S.panik = S.half = S.heat = 0; untow(S); S.spc = null; S.hlp = []; S.fix = S.oven = S.dlg = S.tm = 0; S.pr.length = 0; S.hz.length = 0; S.tasks.length = 0;
  if (S.ar >= 0) { const a = S.arenas[S.ar]; a.on = 0; S.en = S.en.filter(e => e.ai === S.ar || e.x < a.x0 - 8 || e.x > a.x1); for (const e of S.en) if (e.ai === S.ar) { e.x = e.bx; e.y = e.by; e.vx = e.vy = 0; e.w8 = 0; e.hot = 0; e.inv = 0; e.st = 'init'; } S.ar = -1; }
  if (G.Core.uzRe) G.Core.uzRe(S); S.evT = Math.max(S.evT, 420); S.ev.push(['respawn']);
}
/* ---------- véletlen események: előbb kiválasztjuk, aztán megtörténik ---------- */
function valaszt(S) {
  if (S.log && !S.hy && !S.tr && rnd(S) < .5) { let k; const L = G.Core.HYK; do k = L[Math.floor(rnd(S) * L.length)]; while (k === S.lastH); S.lastH = k; return { h: k }; }
  const r = rnd(S), M = S.msgs, U = G.Core.UE; if (M && r < .52) { const F = M.filter(m => m !== S.lastM); const m = F[Math.floor(rnd(S) * F.length)]; S.lastM = m; return { m }; }
  if (U && r > .76) { let i; do i = Math.floor(rnd(S) * U.length); while (i === S.lastU); S.lastU = i; return { u: U[i] }; }
  const good = rnd(S) < .2, L = good ? GOOD : BAD; let i; do i = Math.floor(rnd(S) * L.length); while (i === S.lastEv && L.length > 1); S.lastEv = i; return { e: L[i], good };
}
const rosszE = m => (m.v || 0) < 0 || Array.isArray(m.e) || /^(panik|slow|nosp|halt|dark|wind|tri)$/.test(m.e || '');
const rossz = N => N.h ? 1 : N.m ? rosszE(N.m) : N.u ? N.u[1] < 0 || (N.u[2] && !N.u[4]) : !N.good;
function esemeny(S, N) {
  if (N.h) { if (S.ch === 'magus' && rnd(S) < .3) return void S.ev.push(['halaszt', G.Core.HY[N.h].n]); if (!G.Core.hyInd(S, N.h)) S.evT = 240; return; }
  if (N.m) return message(S, N.m); if (S.ch === 'magus' && rossz(N) && rnd(S) < .3) return void S.ev.push(['halaszt', N.u ? N.u[0] : N.e[0]]);
  if (N.u) return G.Core.ujEv(S, N.u); const e = N.e, good = N.good; if (S.ch === 'sheriff' && /LELTÁRHIÁNY/.test(e[0])) { S.kf += 10; S.ev.push(['eszlel', 'KASSZAHIÁNY ÉSZLELVE', '+10 KIFLI']); return; }
  const v = e[1] + 5 * Math.floor(rnd(S) * ((e[2] - e[1]) / 5 + 1)); let w = v; if (e[3] === 't') w = S.fix > 0 ? 0 : S.ch === 'gabor' ? Math.round(v / 2) : v; if (e[3] === 'elet') { S.lives = Math.min(S.maxLives, S.lives + 1); S.ev.push(['event', e[0], 1, '+1 ÉLET']); } else if (e[3] === 'god') { S.god = 1800; S.ev.push(['event', e[0], 1, '30 MP SÉRTHETETLENSÉG']); } else { S.hp = good ? Math.min(S.mhp, S.hp + w) : Math.max(Math.min(S.hp, 5), S.hp - w); S.ev.push(['event', e[0], good ? w : -w, w ? 0 : 'GÁBOR MEGJAVÍTOTTA']); }
}
/* ---------- egy képkocka (1/60 mp) ---------- */
function step(S, I) {
  S.ev.length = 0; S.t++; const h = S.h, t = S.t;
  if (S.mode === 'dying') { S.mt++; if (S.mt > 20) { h.vy = Math.min(6, h.vy + .25); h.y += h.vy; } if (S.mt > 110) { if (S.lives <= 0) S.over = 1; else respawn(S); } return; }
  if (S.mode === 'fell') { S.mt++; if (S.mt > 45) { if (S.lives <= 0) S.over = 1; else respawn(S); } return; }
  if (S.mode === 'win') { S.mt++; if (S.mt > 130) S.won = 1; return; }
  /* mozgó elemek */
  for (let i = 0; i < S.plats.length; i++) {
    const p = S.plats[i], ox = p.x, oy = p.y;
    if (p.k === 'e') { if (!(S.halt > 0)) p.tt = (p.tt || 0) + 1; const q = ((p.tt / p.per + p.ph) % 1 + 1) % 1; p.x = p.bx + q * p.rx * p.dir; p.y = p.by - q * p.ry; if (Math.abs(p.x - ox) > 20) { p.x0 = 1; if (h.on === i) h.on = -1; } }
    else if (p.k === 'm') { const q = Math.sin((t / p.per + p.ph) * Math.PI * 2) * p.r / 2; if (p.ax === 'x') p.x = p.bx + q; else p.y = p.by + q; }
    else if (p.st > 0) { p.st++; if (p.st === 34) { p.x = -999; if (h.on === i) h.on = -1; S.ev.push(['crumble', p.bx + 8, p.by + 4]); } if (p.st > 190) { p.st = 0; p.x = p.bx; } }
    p.dx = p.x - ox; p.dy = p.y - oy;
  }
  for (const p of S.pins) p.x = p.bx + p.r * (.5 - .5 * Math.cos((t / p.per + p.ph) * Math.PI * 2));
  for (const s of S.springs) if (s.a > 0) s.a--;
  /* hős */
  if (h.on >= 0) { const p = S.plats[h.on]; if (p.k !== 'c') { moveX(S, h, p.dx); h.y = p.y - h.h; } }
  if (h.inv > 0) h.inv--;
  for (const k of ['god', 'fast', 'multi', 'panik', 'slow', 'nosp', 'halt', 'dark', 'mute', 'cmbT', 'gyf', 'lth', 'fed']) if (S[k] > 0) S[k]--; if (!S.cmbT) S.cmb = 0;
  if (S.wind && --S.wind.l <= 0) S.wind = 0; const gt = h.g ? tile(S, Math.floor((h.x + 6) / T), Math.floor((h.y + h.h + 2) / T)) : 0, ice = gt === 12 || S.hy && S.hy.csu, VM = (S.hy || S.rag ? G.Core.lassu(S) : 1) * S.cc.v * (1 + .04 * (S.own.csizma || 0)) * (S.fast > 0 ? I.fut ? 1.4 : 1.25 : I.fut ? 1.3 : 1) * (S.slow > 0 ? .62 : 1) * (S.panik > 0 ? 1.15 : 1) * (S.gyf > 0 ? 2 : 1) * (LEG[S.ch] && LEG[S.ch].seb ? LEG[S.ch].seb(S, h) : 1);
  if (gt === 10 || gt === 11 || gt === 13 || gt === 14) moveX(S, h, S.be && S.be.length ? G.Core.szal(S, Math.floor((h.x + 6) / T), Math.floor((h.y + h.h + 2) / T), gt) : gt === 10 ? .75 : -.75);
  if (h.oid && S.ob.length) { const o = S.ob.find(q => q.id === h.oid); if (o && o.dx) moveX(S, h, o.dx); } if (S.wind) moveX(S, h, S.wind.v);
  if (S.ch === 'kope' && S.l2 && I.e) I = Object.assign({}, I, { e: 0, f: 1 }); /* a 2–3. szinten Tüsi maga az alaptámadás */
  if (G.Core.u12tilt && G.Core.u12tilt(S)) I = Object.assign({}, I, { l: 0, r: 0, j: 0, f: 0, s: 0, w: 0, fut: 0 }); weapons(S, I, h);
  const J = I.j && !h.pj; h.pj = I.j;
  if (J) h.buf = 8; else if (h.buf > 0) h.buf--;
  if (h.stun > 0) h.stun--; else {
    const dir = (I.r ? 1 : 0) - (I.l ? 1 : 0);
    if (dir) { h.d = dir; h.vx += dir * (S.mb > 0 ? 3.4 : 1) * (h.g ? (ice ? .05 : h.vx * dir < 0 ? .3 : .13) : .12); if (Math.abs(h.vx) > VM) h.vx = VM * Math.sign(h.vx); }
    else h.vx = Math.abs(h.vx) < .16 ? 0 : h.vx - Math.sign(h.vx) * (h.g ? (ice ? .025 : .16) : .07);
    if (h.buf > 0 && (h.g || h.coy > 0)) { h.vy = S.rag ? -4.1 : S.hy && S.hy.viz && G.Core.viz(S) ? -4.6 : -5.2; h.g = 0; h.coy = 0; h.buf = 0; h.on = -1; h.spr = 0; S.ev.push(['jump', h.x + 6, h.y + 28]); }
    /* dupla ugrás: a levegőben még egyszer */
    else if (J && !h.g && !h.dj && !(S.lyk > 0)) { h.dj = 1; h.vy = S.rag ? -3.7 : -4.75; h.buf = 0; h.on = -1; h.spr = 0; S.ev.push(['jump2', h.x + 6, h.y + 28]); }
  } if (h.g) h.dj = 0;
  h.vy = Math.min(5.6, h.vy + (h.vy < 0 ? ((I.j || h.spr) ? .2 : .5) : h.vy < .9 ? .24 : .34)); if (h.vy >= 0) h.spr = 0;
  const wall = moveX(S, h, h.vx); if (wall) h.vx = 0; if (S.ob.length) G.Core.obX(S, h, h.vx);
  if (S.ar >= 0) { const a = S.arenas[S.ar]; if (h.x < a.x0) { h.x = a.x0; h.vx = Math.max(0, h.vx); } if (h.x + h.w > a.x1) { h.x = a.x1 - h.w; h.vx = Math.min(0, h.vx); } }
  if (h.x < 0) h.x = 0;
  const wasG = h.g, pb = h.y + h.h, fv = h.vy; let r = moveY(S, h, h.vy, 1); h.on = -1; h.oid = 0; if (r !== 1 && S.ob.length) { const q = G.Core.obY(S, h, pb); if (q) r = q; }
  /* a mozgó elemen a látható láb tart meg: alakonként mért talpszélesség */ const tp = Math.max(6, (S.talp || 12) * .85);
  if (r !== 1 && fv >= 0) for (let i = 0; i < S.plats.length; i++) { const p = S.plats[i], t9 = p.k === 'c' ? Math.min(tp, 7) : tp; /* a ropogós csak attól törik, akinek a súlya rajta van */ if (h.x + 6 + t9 > p.x && h.x + 6 - t9 < p.x + p.w && pb <= p.y + 5 + Math.max(0, -p.dy) && h.y + h.h >= p.y - (wasG ? 3 : 0)) { if (h.on < 0 || Math.abs(p.x + p.w / 2 - h.x - 6) < Math.abs(S.plats[h.on].x + S.plats[h.on].w / 2 - h.x - 6)) { h.y = p.y - h.h; h.on = i; } r = 1; if (p.k === 'c' && !p.st) { p.st = 1; S.ev.push(['crack', p.x + 8, p.y]); } } }
  if (r === 1) { if (!wasG && fv > 2.5) S.ev.push(['land', h.x + 6, h.y + 28]); h.g = 1; h.vy = 0; h.coy = 7; S.combo = 0; } else { if (r === -1) { h.vy = .4; h.spr = 0; } h.g = 0; if (h.coy > 0) h.coy--; }
  h.run += Math.abs(h.vx);
  /* csempe-hatások */
  const cx = Math.floor((h.x + 6) / T), fy = Math.floor((h.y + h.h - 2) / T);
  S.inFake = 0;
  for (let y = Math.floor(h.y / T); y <= Math.floor((h.y + h.h) / T); y++) for (let x = Math.floor(h.x / T); x <= Math.floor((h.x + h.w - .01) / T); x++) {
    const v = tile(S, x, y);
    if (v === 3 && h.x + h.w > x * T + 3 && h.x < x * T + 13 && h.y + h.h > y * T + 9) hurt(S, x * T + 8 + (h.d > 0 ? 1 : -1));
    if (v === 7) { S.inFake = 1; if (!S.secret) { S.secret = 1; S.ev.push(['secret']); } }
  }
  if (S.mode !== 'play') return;
  if (tile(S, cx, fy) === 8) return fall(S, 1);
  if (h.y > H * T + 10) return fall(S, 0);
  for (const s of S.springs) if (h.vy >= 0 && !(s.a > 4) && !(S.lyk > 0) && (fv > 0 && h.x + h.w > s.x - 1 && h.x < s.x + 17 && h.y + h.h > s.y - 11 && pb <= s.y - 3 || h.g && h.x + h.w > s.x + 5 && h.x < s.x + 11 && h.y + h.h > s.y - 12 && h.y + h.h <= s.y + 4)) { /* ráugrás nélkül, rálépve is feldob */ h.y = s.y - 11 - h.h; h.vy = -7.3; h.spr = 1; h.g = 0; h.coy = 0; s.a = 16; S.ev.push(['spring', s.x + 8, s.y]); }
  for (const j of S.jets) { const q = (t + j.ph) % j.per; j.f = q < j.on ? 2 : q > j.per - 30 ? 1 : 0; if (j.f === 2 && hit(h, { x: j.x + 3, y: j.y - 50, w: 10, h: 44 })) hurt(S, j.x + 8, 25, 'gep'); }
  for (const p of S.pins) if (hit(h, { x: p.x + 3, y: p.y + 2, w: 20, h: 9 })) hurt(S, p.x + 13, 25, 'gep');
  if (S.mode !== 'play') return;
  /* gyűjtés */
  for (const i of S.it) if (!i.got && Math.abs(i.x - h.x - 6) < 15 && i.y > h.y - 9 && i.y < h.y + h.h + 7 || !i.got && eler(S, i)) { i.got = 1; if (i.k === 'arany') S.gold[i.g] = 1; gain(S, i.k, i.x, i.y); }
  for (let i = 0; i < S.cps.length; i++) { const c = S.cps[i]; if (i > S.cpi && h.x > c.x - 8 && h.g) { S.cpi = i; S.cp = { x: c.x, y: c.y }; S.ev.push(['cp', c.x, c.y]); } }
  /* főellenség kapu */
  if (S.ar < 0) for (let i = 0; i < S.arenas.length; i++) { const a = S.arenas[i]; if (!a.done && h.x > a.x0 + 24 && h.x < a.x1) { a.on = 1; S.ar = i; if (S.hy) S.hy = null; S.tr = null; if (S.ob.length) S.ob = S.ob.filter(o => !o.hy && (o.x > a.x1 || o.x + o.w < a.x0)); S.en = S.en.filter(e => e.ai !== undefined || e.x > a.x1 || e.x < a.x0); S.ev.push(['boss', a.k]); break; } }
  G.Core.uz && G.Core.uz(S, h, I); tasks(S, h, fv); extras(S, h, I); specials(S, h, I); bullets(S, h); if (S.mode !== 'play') return;
  /* véletlen üzleti események és üzenetek – bossharc közben szünetelnek; önmagukban nem visznek el életet */
  if (S.events && S.ar < 0 && !(S.mute > 0) && --S.evT <= 0) {
    S.evT = (1020 + Math.floor(rnd(S) * 840)) * (S.ch === 'joci' ? .5 : S.mod.msg ? .5 : 1); const N = S.evN || valaszt(S); S.evN = null; esemeny(S, N);
  } else if (S.ch === 'sheriff' && S.events && S.ar < 0 && S.evT === 150 && !S.evN) { S.evN = valaszt(S); if (rossz(S.evN)) S.ev.push(['eloj']); } /* a Sheriff előre látja a bajt */
  for (const e of S.en) if (!e.dead && !((S.multi > 0 || S.las > 0) && t & 1)) { if (e.fl > 0) e.fl--; if (e.bu > 0 && --e.bu % 18 === 0) dmg(S, e, 4 + S.wl[5], e.x + e.w / 2, e.y, { nocrit: 1 }); if (e.dead) continue; if (G.Core.birE && G.Core.birE(S, e, h, t)) continue; if (e.zav > 0 && confused(S, e)) continue; if (e.frz > 0) { e.frz--; if (e.ai === undefined ? !(EN[e.k] || {}).fly && e.k !== 'evil' : e.k !== 'b_los') { e.vx = 0; phys(S, e); } continue; } if (e.bl > 0 && e.ai === undefined) { e.bl--; if (!(EN[e.k] || {}).fly && e.k !== 'evil') { e.vx = 0; phys(S, e); } } else enemy(S, e, S.csali ? G.Core.csal(S, e, h) : h, t); }
  if (S.en.length > 60) S.en.splice(0, 0); if (S.en.some(e => e.dead)) S.en = S.en.filter(e => !e.dead);
  /* lövedékek */
  for (const p of S.pr) { if ((S.multi > 0 || S.las > 0) && t & 1) continue; p.vy += p.g; if (p.hm) { const a = Math.atan2(h.y + 12 - p.y, h.x - p.x); p.vx += Math.cos(a) * p.hm; p.vy += Math.sin(a) * p.hm; const q = Math.hypot(p.vx, p.vy); if (q > 2) { p.vx *= 2 / q; p.vy *= 2 / q; } } if (p.sn) p.y += Math.sin(p.l / 9) * p.sn; if (p.k === 'iv') { p.vy = Math.min(p.vy, .85); p.x += Math.sin(p.l / 11) * 1.1; } p.x += p.vx; p.y += p.vy; p.l--; if (titok(S, p.x + p.s / 2, p.y + p.s / 2)) { p.l = 0; S.ev.push(['puff', p.x + p.s / 2, p.y + p.s / 2, p.k]); continue; } if (p.ro) { if (moveY(S, { x: p.x, y: p.y, w: p.s, h: p.s }, .1) || solid(tile(S, Math.floor((p.x + p.s / 2) / T), Math.floor((p.y + p.s + 1) / T)))) { p.vy = -Math.abs(p.vy) * .55; if (Math.abs(p.vy) < .6) p.vy = 0; p.y = Math.floor((p.y + p.s + 1) / T) * T - p.s; } if (solid(tile(S, Math.floor((p.x + p.s / 2 + Math.sign(p.vx) * p.s / 2) / T), Math.floor((p.y + p.s / 2) / T)))) p.l = 0; } else if (!p.gh && solid(tile(S, Math.floor((p.x + p.s / 2) / T), Math.floor((p.y + p.s / 2 + 2) / T)))) { p.l = 0; S.ev.push(['puff', p.x + p.s / 2, p.y + p.s / 2, p.k]); if (p.k === 'csepp' || p.k === 'csep') S.hz.push({ k: 'tocsa', x: p.x - 6, y: Math.floor((p.y + 4) / T) * T - 5, w: 20, h: 5, l: 170, dm: 15 }); } if (!p.disz && hit(h, { x: p.x + 1, y: p.y + 1, w: p.s - 2, h: p.s - 2 })) { hurt(S, p.x + 4, p.dm, p.k); p.l = 0; } }
  if (S.pr.length) S.pr = S.pr.filter(p => p.l > 0);
  if (S.ob.length) for (const p of S.pr) if (p.l > 0 && !p.gh && !p.rk) { const o = G.Core.obE(S, { x: p.x + 2, y: p.y + 2, w: p.s - 4, h: p.s - 4 }); if (o) { p.l = 0; S.ev.push(['puff', p.x + p.s / 2, p.y + p.s / 2, p.k]); if (o.k !== 'kapu') { o.hp -= p.dm * .5; o.fl = 5; if (o.hp <= 0) G.Core.obDmg(S, o, 1); } } }
  if (S.mode === 'play' && S.ar < 0 && !S.o.endless && h.g && Math.abs(h.x + 6 - S.goal.x) < 9) {
    const left = S.needs.filter(q => !q.got).length; if (left) { if (S.t - S.hint > 150) { S.hint = S.t; S.ev.push(['locked', left]); } return; }
    S.mode = 'win'; S.mt = 0; h.x = S.goal.x - 6; h.vx = 0; S.lifeBonus = S.lives * 500; S.timeBonus = Math.max(0, 180 - Math.floor(S.t / 60)) * 20; S.score += S.lifeBonus + S.timeBonus; S.ev.push(['win']);
  }
}
function phys(S, e) { e.vy = Math.min(5, e.vy + .28); const x0 = e.x; let w = moveX(S, e, e.vx); if (S.ob.length && e.ai === undefined) { const o = G.Core.obE(S, e); if (o && !G.Core.obE(S, { x: x0, y: e.y, w: e.w, h: e.h })) { e.x = x0; w = 1; } } if (S.be && S.be.length && e.g && e.ai === undefined) { const x = Math.floor((e.x + e.w / 2) / T), y = Math.floor((e.y + e.h + 2) / T), v = tile(S, x, y); if (v === 13 || v === 14 || v === 10 || v === 11) moveX(S, e, G.Core.szal(S, x, y, v)); } const r = moveY(S, e, e.vy); if (r) e.vy = 0; e.g = r === 1; if (e.y > H * T || tile(S, Math.floor((e.x + e.w / 2) / T), Math.floor((e.y + e.h - 2) / T)) === 8) e.dead = 1; return w; }
function foot(S, x, y) { const v = tile(S, Math.floor(x / T), Math.floor(y / T)); return solid(v) || egyi(v); }
function groundY(S, x, y0) { const c = Math.floor(x / T); for (let r = Math.max(2, Math.floor((y0 || 0) / T)); r < H; r++) { const v = tile(S, c, r); if (v === 8 || v === 3) return 0; if (solid(v)) return !solid(tile(S, c, r - 1)) && !solid(tile(S, c, r - 2)) && tile(S, c, r - 1) !== 3 ? r * T : 0; } return 0; }
function edge(S, e, d) { const x = d > 0 ? e.x + e.w + 2 : e.x - 2; return !foot(S, x, e.y + e.h + 4) || tile(S, Math.floor(x / T), Math.floor((e.y + e.h - 4) / T)) === 3; }
function shoot(S, k, x, y, vx, vy, g, s, dm) { S.pr.push({ k, x: x - s / 2, y: y - s / 2, vx, vy, g, s, l: 260, dm: dm || 20 }); S.ev.push(['shoot', k, x, y]); }
function enemy(S, e, h, t) {
  const cx = e.x + e.w / 2, hx = h.x + 6, dx = hx - cx, boss = e.ai !== undefined;
  if (boss) { if (e.ai !== S.ar) return; } else if (!e.on) { if (Math.abs(dx) > 330) return; e.on = 1; }
  e.t++; if (e.id === undefined) e.id = S.nid++;
  switch (e.k) {
    case 'mouse': {
      const ang = Math.sign(dx) === e.d && Math.abs(dx) < 80 && Math.abs(h.y + h.h - e.y - e.h) < 24; if (ang && !e.a) S.ev.push(['squeak', cx, e.y]); e.a = ang ? 1 : 0;
      e.vx = e.d * (ang ? 1.15 : .55); if (e.g && edge(S, e, e.d)) { e.d = -e.d; e.vx = 0; } if (phys(S, e)) e.d = -e.d; break;
    }
    case 'flour':
      if (e.g) { e.vx = 0; e.w8 = (e.w8 || 0) + 1; if (e.w8 > 55) { e.w8 = 0; e.d = Math.sign(dx) || 1; e.vy = -4; e.g = 0; let ok = 1; for (const q of [12, 26, 38]) if (!foot(S, cx + e.d * q, e.y + e.h + 4)) ok = 0; e.vx = ok ? e.d * 1.05 : 0; } } phys(S, e); break;
    case 'dough': { const g = e.g, v = e.vy; e.vx = e.d * 1.05; if (phys(S, e)) e.d = -e.d; if (e.g && !g && v > 2) { e.vy = -v * .45; e.g = 0; } break; }
    case 'evil': { const px = e.x; e.x = e.bx + Math.sin(e.t / 62) * (e.r || 40); e.y = e.by + Math.sin(e.t / 26) * (e.ry || 12); e.d = e.x < px ? -1 : 1; break; }
    case 'muffin':
      if (Math.abs(dx) < 170) e.d = Math.sign(dx) || 1; e.vx = 0; phys(S, e);
      if (e.t % 130 === 100 && Math.abs(dx) < 170) shoot(S, 'raisin', cx, e.y + 4, e.d * Math.min(1.6, .6 + Math.abs(dx) / 110), -2.8, .1, 8); break;
    case 'bm': bossMouse(S, e, h, dx, cx); break;
    case 'bd': bossDough(S, e, h, dx, cx); break;
    case 'bb': bossBread(S, e, h, dx, cx); break;
    default: if (BO[e.k]) G.Core.bossAI(S, e, h, dx, cx); else EN[e.k].f(S, e, h, dx, cx); break;
    case 'ia': case 'in': case 'it': case 'im': inspector(S, e, h, dx, cx); break;
  }
  if (boss && S.ar >= 0) { if (e.x < S.arenas[S.ar].x0) { e.x = S.arenas[S.ar].x0; e.wall = 1; } if (e.x + e.w > S.arenas[S.ar].x1) { e.x = S.arenas[S.ar].x1 - e.w; e.wall = 1; } if (e.inv > 0) e.inv--; }
  if (e.dead || S.mode !== 'play' || e.hid || (BO[e.k] && BO[e.k].orias) || !hit(h, e)) return; const D = EN[e.k];
  if (h.vy > 0 && h.y + h.h - h.vy <= e.y + Math.max(9, e.h * .4) && !(boss && e.hot) && !(D && D.nostomp)) {
    h.vy = -4.4; h.g = 0; h.on = -1; h.spr = 0; h.coy = 0; h.y = Math.min(h.y, e.y - h.h);
    if (!boss) { if (D && D.stomp) D.stomp(S, e); if (e.hh === undefined) e.hh = HPS[e.k] || D.hp; if (e.hh <= 65) return kill(S, e); return void dmg(S, e, 60, cx, e.y, { nocrit: 1 }); }
    if (e.inv > 0 || e.hp === undefined) return;
    if (e.shield) { h.vx = (dx < 0 ? -1 : 1) * 1.6; e.inv = 30; S.ev.push(['clank', cx, e.y]); return; }
    h.vx = (dx < 0 ? -1 : 1) * 1.8; if (e.k.length === 2) return classicHit(S, e, cx);
    if (e.st === 'intro' || e.st === 'roar' || e.st === 'fake') return; e.inv = 40; const v5 = BO[e.k] && BO[e.k].v15; if (G.Core.ved5(S, e, cx, 1, { fej: 1 })) { S.ev.push(['block', cx, e.y]); return; } const d = Math.max(1, Math.round(G.Core.dmg5(S, e, v5 ? 24 : e.mh * .04 / (BO[e.k].mul || 1)) * (v5 ? 1 : BO[e.k].mul || 1))); e.hp = Math.max(0, e.hp - d); S.ev.push(['dmg', cx, e.y, d, 1], ['bosshit', cx, e.y + 8, e.hp]);
  } else if (!(boss && (e.inv > 10 || e.st === 'shock' || e.st === 'fake'))  && h.inv <= 0 && !(boss && !hit(h, { x: e.x + 5, y: e.y + 8, w: e.w - 10, h: e.h - 8 }))) hurt(S, cx, boss ? 28 : D ? D.dm || 20 : 25, e.k);
}
function bossMouse(S, e, h, dx, cx) {
  if (e.hp === undefined) { e.hp = e.mh = 4; e.st = 'walk'; e.w8 = 0; } if (e.st === 'init') e.st = 'walk'; const m2 = e.hp <= 2; /* második életerőcsík: oda-vissza roham, padlórengés */
  e.w8++; e.wall = 0; const a = S.arenas[S.ar];
  if (e.st === 'walk') { e.d = Math.sign(dx) || 1; e.vx = e.d * .6; if (e.w8 > 90) { e.st = 'warn'; e.w8 = 0; S.ev.push(['roar']); } }
  else if (e.st === 'warn') { e.vx = 0; e.d = Math.sign(dx) || 1; if (e.w8 > 40) { e.st = 'dash'; e.w8 = 0; } }
  else if (e.st === 'dash') { e.vx = e.d * (2.1 + (4 - e.hp) * .28); if (e.x <= a.x0 + 2 && e.d < 0 || e.x + e.w >= a.x1 - 2 && e.d > 0 || e.w8 > 150) { S.ev.push(['quake']); if (m2 && !e.vis) { e.vis = 1; e.d = -e.d; e.w8 = 0; e.vy = -3.2; } else { e.vis = 0; e.st = 'dizzy'; e.w8 = 0; e.vy = -2; if (m2) for (const d of [-1, 1]) shoot(S, 'puff', cx + d * 24, e.y + e.h - 6, d * 1.8, 0, 0, 10); } } }
  else if (e.st === 'dizzy') { e.vx = 0; if (e.w8 > 85) { e.st = 'walk'; e.w8 = 20; if (e.hp < 4 && S.en.length < 4) S.en.push({ k: 'mouse', x: e.d > 0 ? a.x0 + 20 : a.x1 - 40, y: e.y, w: 18, h: 14, vx: 0, vy: 0, d: e.d, t: 0, on: 1 }); } }
  else { e.vx = 0; if (e.w8 > 45) { e.st = 'walk'; e.w8 = 30; } }
  phys(S, e);
}
function bossDough(S, e, h, dx, cx) {
  if (e.hp === undefined) { e.hp = e.mh = 6; e.st = 'rest'; e.w8 = 0; } if (e.st === 'init') e.st = 'rest';
  e.w8++;
  if (e.st === 'rest') { e.vx = 0; if (e.w8 > (e.hp <= 3 && (e.sz3 = e.sz3 || 0) % 3 ? 16 : 32 + e.hp * 8)) { e.st = 'air'; e.w8 = 0; e.d = Math.sign(dx) || 1; e.vy = -6; e.g = 0; e.vx = e.d * Math.min(1.9, Math.abs(dx) / 42 + .3); S.ev.push(['bossjump']); } }
  else if (e.st === 'air') { if (e.g && e.w8 > 4) { e.st = 'rest'; e.w8 = 0; e.vx = 0; S.ev.push(['quake']); e.sz3 = (e.sz3 || 0) + 1; if (e.hp <= 3) { for (const d of [-1, 1]) shoot(S, 'puff', cx + d * 24, e.y + e.h - 6, d * 1.7, 0, 0, 10); if (e.sz3 % 3 === 0) for (const v of [-1.8, -.9, .9, 1.8]) shoot(S, 'tesz', cx, e.y + 8, v, -3.4, .1, 11, 12); } } }
  else { e.vx = 0; if (e.w8 > 40) { e.st = 'rest'; e.w8 = 0; } }
  phys(S, e);
}
function bossBread(S, e, h, dx, cx) {
  if (e.hp === undefined) { e.hp = e.mh = 6; e.st = 'walk'; e.w8 = 0; e.n = 0; } if (e.st === 'init') e.st = 'walk';
  e.w8++; const f = 6 - e.hp, m2 = e.hp <= 3;
  if (e.st === 'walk') { e.d = Math.sign(dx) || 1; e.vx = e.d * (.55 + f * .08); if (e.w8 > 80) { e.w8 = 0; e.vx = 0; e.n++; e.st = e.n % (m2 ? 2 : 3) === 0 ? 'blaze' : 'throw'; if (e.st === 'blaze') S.ev.push(['roar']); } }
  else if (e.st === 'throw') { e.vx = 0; const n = m2 ? 5 : 3; if (e.w8 % 22 === 10 && e.w8 < 22 * n) shoot(S, 'ember', cx, e.y + 6, (Math.sign(dx) || 1) * (.7 + (e.w8 / 22 | 0) * .55), -3.4, .1, 12); if (e.w8 > 22 * n + 30) { e.st = 'walk'; e.w8 = 0; } }
  else if (e.st === 'blaze') { e.hot = 1; if (e.w8 < 45) { e.vx = 0; e.d = Math.sign(dx) || 1; } else { e.vx = e.d * 2.1; if (e.w8 > 150 || e.x <= S.arenas[S.ar].x0 + 2 && e.d < 0 || e.x + e.w >= S.arenas[S.ar].x1 - 2 && e.d > 0) { S.ev.push(['quake']); if (m2 && !e.vis && e.w8 <= 150) { e.vis = 1; e.d = -e.d; e.w8 = 30; } else { e.vis = 0; e.hot = 0; e.st = 'tired'; e.w8 = 0; } } } }
  else if (e.st === 'tired') { e.vx = 0; if (e.w8 > 90) { e.st = 'walk'; e.w8 = 0; } }
  else { e.vx = 0; if (e.w8 > 45) { e.st = 'walk'; e.w8 = 10; } }
  phys(S, e);
}
/* ---------- ellenőrök: előbb a szakmai feladat, utána lehet ráugrani ---------- */
const TK = { ia: 'folt', in: 'kassza', it: 'olto', im: 'irat' };
function newTasks(S, e, kk, nn) {
  const a = S.arenas[S.ar], n = nn || (e.lv > 1 ? 4 : 3), k = kk || TK[e.k], sl = [[2, 0], [6, 0], [10, 0], [13, 0], [17, 0]];
  if (k !== 'folt') sl.push([5, 3], [14, 3]); if (k !== 'folt' && k !== 'kassza' && k !== 'olto' && k !== 'foto') sl.push([9.5, 3.4], [2, 3], [17, 3]);
  for (let i = sl.length - 1; i > 0; i--) { const j = Math.floor(rnd(S) * (i + 1)), q = sl[i]; sl[i] = sl[j]; sl[j] = q; }
  S.tasks = sl.slice(0, n).map((q, i) => { const w = k === 'folt' ? 26 : 16, h = k === 'folt' ? 6 : 16; return { k, i, x: a.x0 + q[0] * T + 8 - w / 2, y: a.fy - q[1] * T - h - (k === 'irat' || k.length > 6 ? 6 : 0), w, h, p: 0, done: 0 }; });
  S.ev.push(['task', e.k, n]);
}
function tasks(S, h, fv) {
  for (const z of S.hz) { z.l--; if (z.vx) z.x += z.vx; if (z.k === 'eso' && z.l === 0) S.pr.push({ k: z.p, x: z.x + 2, y: z.y - 200, vx: 0, vy: 1.4, g: .1, s: z.s, l: 200, dm: z.d2 }); if (z.k === 'arnyek' && z.l === 0) S.pr.push({ k: 'kgep', x: z.x + 1, y: z.y - 170, vx: 0, vy: 1, g: .14, s: 16, l: 200, dm: 25 }); if (z.dm && z.l > 12 && !(z.w0 && z.l > z.w0) && !(z.w8 > 0 && z.w8--) && hit(h, z)) { if (z.k === 'fust' || z.k === 'parf') { if (S.t % 30 === 0 && S.mode === 'play') { S.hp = Math.max(1, S.hp - 4); S.ev.push(['cough', h.x + 6, h.y]); } } else hurt(S, z.x + z.w / 2, z.dm); } }
  if (S.hz.length) S.hz = S.hz.filter(z => z.l > 0);
  if (!S.tasks.length || S.mode !== 'play') return;
  let left = 0, next = 99; for (const q of S.tasks) if (!q.done) { left++; next = Math.min(next, q.i); }
  if (!left) return;
  for (const q of S.tasks) {
    if (q.done || !hit(h, { x: q.x, y: q.y - 1, w: q.w, h: q.h + 2 })) continue; let ok = 0;
    if (q.k === 'folt') { if (h.g) { q.p += Math.abs(h.vx) > .3 ? 2 : 1; if (q.p % 8 < 2) S.ev.push(['scrub', h.x + 6, h.y + 27]); ok = q.p >= 22; } }
    else if (q.k === 'kassza') { if (h.vy > 0 && fv > 0 && h.y + h.h < q.y + 11) { h.vy = -4.3; h.g = 0; h.coy = 0; h.spr = 0; ok = 1; } }
    else if (q.k === 'foto') { q.p++; if (q.p % 12 === 1) S.ev.push(['fokusz', q.x + 8, q.y]); ok = q.p >= 45; }
    else if (q.k === 'olto') ok = q.i === next; else ok = 1;
    if (ok) { q.done = 1; left--; S.score += S.ch === 'joci' && ITQ.has(q.k) ? 500 : 250; S.ev.push(['taskok', q.k, q.x + q.w / 2, q.y, left]); next = 99; for (const z of S.tasks) if (!z.done) next = Math.min(next, z.i); }
  }
}
function inspector(S, e, h, dx, cx) {
  const a = S.arenas[S.ar], m2 = e.hp <= 2, hard = e.lv > 1 || m2; /* a második csíkon gyorsabb, és kettős támadása van */
  if (e.hp === undefined) { e.hp = e.mh = 4; e.st = 'init'; e.n = 0; }
  if (e.st === 'init') { e.st = 'intro'; e.w8 = 0; e.shield = 1; }
  e.w8++; e.f = 0;
  if (e.st === 'hit') { e.vx = 0; e.shield = 1; if (e.w8 > 50) { e.st = 'walk'; e.w8 = 0; newTasks(S, e); } return void phys(S, e); }
  if (e.st === 'intro') { e.vx = 0; e.d = Math.sign(dx) || 1; if (e.w8 > 100) { e.st = 'walk'; e.w8 = 0; newTasks(S, e); } return void phys(S, e); }
  if (e.shield && S.tasks.length && S.tasks.every(q => q.done)) { e.shield = 0; e.st = 'shock'; e.w8 = 0; S.pr.length = 0; S.hz = S.hz.filter(z => z.k === 'fust'); S.ev.push(['open', cx, e.y]); }
  if (e.st === 'shock') { e.vx = 0; if (e.w8 > 480) { e.st = 'walk'; e.w8 = 0; e.shield = 1; newTasks(S, e); } return void phys(S, e); }
  const wait = (hard ? 62 : 88) - (4 - e.hp) * 7;
  if (e.st === 'walk') { if (Math.abs(dx) > 20) e.d = Math.sign(dx); e.vx = Math.abs(dx) > 70 ? e.d * (hard ? .8 : .6) : e.k === 'im' ? 0 : e.d * .25; if (e.w8 > wait) { e.st = 'warn'; e.w8 = 0; e.n++; S.ev.push(['warn', e.k, cx, e.y]); } }
  else if (e.st === 'warn') { e.vx = 0; e.f = 1; if (e.w8 > 32) { e.st = 'atk'; e.w8 = 0; } }
  else if (e.st === 'atk') {
    e.vx = 0; e.f = 2; let end = 40; const y = e.y + 12;
    if (e.k === 'ia') { if (e.w8 % 9 === 1 && e.w8 < 9 * (hard ? 4 : 3)) shoot(S, 'csepp', cx + e.d * 14, y, e.d * (.7 + (e.w8 / 9 | 0) * .6), -2.4, .11, 8, 15); }
    else if (e.k === 'in') {
      if (e.n % 3 === 0) { if (e.w8 % 24 === 1 && e.w8 < 24 * (hard ? 4 : 3)) S.hz.push({ k: 'arnyek', x: Math.max(a.x0, Math.min(a.x1 - 18, h.x - 3 + (e.w8 > 2 ? (rnd(S) - .5) * 70 : 0))), y: a.fy, w: 18, h: 3, l: 42 }); end = 90; }
      else if (e.w8 === 2 || (hard && e.w8 === 26)) shoot(S, 'nyugta', cx + e.d * 12, a.fy - (e.n % 3 === 1 ? 9 : 40), e.d * (hard ? 2.3 : 1.9), 0, 0, 12, 20);
    }
    else if (e.k === 'it') { end = 75; e.jet = 1; if (e.w8 > 4 && e.w8 < 62 && hit(h, { x: e.d > 0 ? e.x + e.w + 2 : e.x - 62, y: y - 3, w: 60, h: 14 })) hurt(S, cx, 20); if (e.w8 % 4 === 1 && e.w8 < 62) S.ev.push(['foam', cx + e.d * 14, y + 3, e.d]); if (e.w8 === 58) { const N = hard ? 2 : 1; for (let i = 0; i < N; i++) S.hz.push({ k: 'fust', x: cx + e.d * (44 + i * 40) - 20, y: a.fy - 36, w: 40, h: 34, l: 300, vx: e.d * .18, dm: 4 }); } }
    else if (e.k === 'im') {
      if (e.n % 4 === 0) { if (e.w8 === 1) { e.vy = -5; e.g = 0; e.jx = e.d * Math.min(1.9, Math.abs(dx) / 36); S.ev.push(['bossjump']); } if (!e.g) e.vx = e.jx; end = 60; }
      else if (e.w8 % 10 === 1 && e.w8 < 10 * (hard ? 5 : 3)) shoot(S, 'iv', cx, e.y, e.d * (.5 + (e.w8 / 10 | 0) * .5), -2.6, .07, 12, 18);
    }
    if (e.w8 > end) { e.jet = 0; if (m2 && !e.vis) { e.vis = 1; e.st = 'warn'; e.w8 = 8; e.n++; S.ev.push(['warn', e.k, cx, e.y]); } else { e.vis = 0; e.st = 'walk'; e.w8 = 0; } }
  }
  phys(S, e);
}
/* ---------- automatikus célzás: egyenes, ferde vagy a perem fölött átívelő lövés ---------- */
function aim(S, h, x, y, v, o) {
  const V = S.view || 200, L = []; for (const e of S.en) { if (e.dead || e.hid || (e.ai !== undefined && e.ai !== S.ar)) continue; const dx = e.x + e.w / 2 - x, dy = e.y + e.h / 2 - y; if (dx * h.d < -16 || Math.abs(dx) > V || Math.abs(dy) > 150) continue; L.push([Math.abs(dx) + Math.abs(dy) * 1.2, e, dx, dy]); }
  L.sort((a, b) => a[0] - b[0]);
  const free = (vx, vy, g, n) => { let a = x, b = y; for (let i = 0; i < n; i++) { vy += g; a += vx; b += vy; if (zart(tile(S, Math.floor(a / T), Math.floor(b / T)))) return 0; } return 1; };
  for (const [, e, dx, dy] of L.slice(0, 5)) {
    if (!o.lob && Math.abs(dy) < e.h / 2 + 4) { const n = Math.max(1, Math.ceil((Math.abs(dx) - e.w / 2) / v)); if (o.gh || free(h.d * v, 0, 0, n)) return { e, vx: v, vy: 0, g: 0 }; }
    const m = Math.hypot(dx, dy) || 1, t = m / v, ex = dx + (e.vx || 0) * t, q = Math.hypot(ex, dy) || 1; if (!o.lob && (o.gh || free(ex / q * v, dy / q * v, 0, Math.max(1, Math.floor((q - Math.min(e.w, e.h) / 2) / v))))) return { e, vx: ex / q * v * h.d, vy: dy / q * v, g: 0 };
    if (o.dir) continue; for (const n of [18, 26, 34, 44, 56]) { const g = .24, vx = (dx + (e.vx || 0) * n) / n, vy = (dy - g * n * (n + 1) / 2) / n; if (Math.abs(vx) > v * 1.2 || vy < -10.5) continue; if (free(vx, vy, g, n - 2)) return { e, vx: vx * h.d, vy, g, l: n + 30 }; }
  }
  /* ha semmi sem fér oda, a közeli célpontot akkor is eléri */
  if (!o.lob && L.length && L[0][0] < 150) { const [, e, dx, dy] = L[0], m = Math.hypot(dx, dy) || 1; return { e, vx: dx / m * v * h.d, vy: dy / m * v, g: 0, gh: 1 }; }
  return null;
}
/* nincs ellenfél a közelben: a magasan tartott cső az elöl lévő alacsony tárgyra (láda, zsák) céloz, különben vízszintesen lő */
function talajra(S, h, x, y, v) { let b = null, bd = 190; for (const o of S.ob) { const dx = (o.x + o.w / 2 - x) * h.d; if (o.dead || o.hp > 1e8 || dx < 6 || dx > bd || y > o.y && y < o.y + o.h || Math.abs(o.y + o.h - h.y - 28) > 60) continue; bd = dx; b = o; } if (!b) return null; const dx = b.x + b.w / 2 - x, dy = b.y + b.h / 2 - y, m = Math.hypot(dx, dy) || 1; return { vx: Math.abs(dx) / m * v, vy: dy / m * v, g: 0 }; }
/* ---------- lövés, különleges képesség ---------- */
function weapons(S, I, h) {
  if (I.w && !S.pw) { let n = S.wp; do n = (n + 1) % NW; while (n && !S.am[n]); S.wp = n; S.ev.push(['switch', n]); } S.pw = I.w;
  if (S.cd > 0) S.cd--; h.sh = Math.max(0, (h.sh || 0) - 1);
  const bent = S.inFake; if (bent) I = Object.assign({}, I, { s: 0 }); /* búvóhelyről ki lehet lőni a nyílás felé, képesség viszont nincs */
  if (S.asp && !(S.nosp > 0)) { S.asp = 0; S.sp = Math.max(100, Math.min(199, S.sp)); I = Object.assign({}, I, { s: 1 }); S.ps = 0; } /* Bálint kiadta feladatnak */
  if (I.s && !S.ps) { if (S.nosp > 0) S.ev.push(['nospec', h.x, h.y]); else if (S.sp >= 100 && !(S.spc && S.sp < 200)) { /* első kör: a szint saját képessége; második kör: a végső mozdulat */ const veg = S.sp >= 200 && G.Core.VEG12 && G.Core.VEG12[S.ch]; if (S.spc) felbe(S); S.sp = veg ? 0 : S.sp - 100; if (S.own.ceges) { S.multi = 420; S.ev.push(['multi']); } if (!veg) S.ev.push(['roham', h.x + 6, h.y + 14]); S.pr.length = 0; if (veg) { G.Core.u12be(S, h); S.ps = I.s; return; } S.kl9 = 150; /* nincs közös körsebzés: csak a mozdulat saját, látható találatai sebeznek */ if (G.Core.van13 && G.Core.van13(S)) G.Core.s13be(S, h); else if (S.l2) G.Core.egyL2(S, h); else { special(S, h); if (G.Core.moz14) G.Core.moz14(S, 0); if (G.Core.nyito) G.Core.nyito(S, h); } } else S.ev.push(['nocharge', h.x, h.y]); } S.ps = I.s;
  if (!I.f || S.cd > 0 || h.stun > 0) return; let i = S.wp; if (i && S.am[i] <= 0) { i = S.wp = 0; S.ev.push(['switch', 0]); }
  const W = WP[i], l = S.wl[i], d = W.d * (1 + l * .35); let y = h.y + 13, x = h.x + 6 + h.d * 13, kz = i && G.Core.cso ? G.Core.cso(S, i) : 0; if (kz) { /* szabad-e az út a testtől a csőig: fal vagy mennyezet mögül nem lő ki */ const n = 6, X = kz.x + h.d * kz.l, x0 = h.x + 6, y0 = h.y + 13; for (let q = 1; q <= n; q++) if (zart(tile(S, Math.floor((x0 + (X - x0) * q / n) / T), Math.floor((y0 + (kz.y - y0) * q / n) / T))) && !bent) { kz = 0; break; } if (kz) { x = X; y = kz.y; } } if (solid(tile(S, Math.floor(x / T), Math.floor(y / T)))) x = h.x + 6; /* falhoz állva a cső ne a falban legyen */
  const spd = [5, 6.5, 4.4, 4, 3, 4, 4.6, 5.5, 4.6, 5][i], A = bent ? null : aim(S, h, x, y, spd, { lob: i === 3, gh: i === 6 || i === 7 || i === 4, dir: i === 4 || i === 6 || i === 7 }) || (kz && i !== 3 ? talajra(S, h, x, y, spd) : null); if (A && kz) { /* a cső a cél felé fordul: a lövedék a megdőlt cső végéről indul */ const w = Math.max(-1.35, Math.min(1.2, Math.atan2(A.vy, Math.max(.01, Math.abs(A.vx))))), X = kz.x + h.d * Math.cos(w) * kz.l, Y = kz.y + Math.sin(w) * kz.l; if (!zart(tile(S, Math.floor(X / T), Math.floor(Y / T))) || bent) { x = X; y = Y; } } S.tg = A && A.e ? { id: A.e.id, t: 26 } : null; S.aa = A ? Math.atan2(A.vy, Math.max(.01, Math.abs(A.vx))) : 0; const lg0 = !i && LEG[S.ch]; if (!i && !(S.tus > 0) && G.Core.t12alap && G.Core.t12alap(S, h, d, W, l)) return; if (!i && S.l3 && !bent) return G.Core.l3alap(S, h, d, W, l, lg0); if (!i && !bent && G.Core.egyAlap(S, h, d, W, l, lg0)) return; const n0 = S.bl.length; if (lg0 && lg0.sw) { S.st.shots++; S.aa = 0; S.kil = 0; lg0.sw(S, h, d); S.kil = 0; return; } S.cd = Math.max(2, Math.round(W.cd * (1 - l * .09) * (lg0 && lg0.cd || 1) / (S.dup > 0 ? 3 : 1))); h.sh = 16; if (i) S.st.fw = 1; if (i && !(S.dup > 0)) S.am[i] = Math.max(0, S.am[i] - (S.half ? 2 : 1)); S.st.shots++; S.ev.push(['shot', i, x, y, h.d]);
  const n = S.multi > 0 && i !== 6 ? 3 : 1;
  for (let k = 0; k < n; k++) { const a = n > 1 ? (k - 1) * .8 : 0, B = (vx, vy, g, s, L, o) => S.bl.push(Object.assign({ i, x: x - s / 2, y: y - s / 2 + a, vx: vx * h.d, vy: vy + a, g, s, w: s, h: s, l: L, d, ht: [] }, o || {})), lg = !i && LEG[S.ch];
    if (A && (A.vy || A.g) && i !== 4) { B(A.vx, A.vy, A.g, [10, 7, 14, 12, 0, 9, 16, 18, 13, 14][i], A.l || (i === 6 ? 150 : 70), i === 2 ? { kb: 5 } : i === 3 ? { ex: 1 } : i === 5 ? { bu: 110 + l * 25, pud: 1 } : i === 6 ? { pc: 1, bo: 1 } : i === 7 ? { pc: 1, gh: 1 } : i === 8 ? { ex: 1, sz: 1 } : i === 9 ? { fz: 130 + l * 30 } : {}); if (A.gh) S.bl[S.bl.length - 1].gh = 1; if (lg) lg.lo(S, S.bl[S.bl.length - 1]); continue; }
    if (i === 0) { B(5, 0, 0, 10, 60); if (lg) lg.lo(S, S.bl[S.bl.length - 1]); } else if (i === 1) B(6.5, (rnd(S) - .5) * .8, 0, 6, 46); else if (i === 2) { B(4.4, -1.1, .06, 14, 90, { kb: 5 }); h.vx -= h.d * .9; } else if (i === 3) B(3 + Math.abs(h.vx) * .4, -3, .16, 12, 120, { ex: 1 });
    else if (i === 4) for (let q = 0; q < 5; q++) B((2.2 + q * .5) * Math.cos(S.aa), (q - 2) * .42 + (2.2 + q * .5) * Math.sin(S.aa), 0, 16, 24, { pc: 1, gh: 1, bl: 170 + l * 30 }); else if (i === 5) B(3.6, -1 + (rnd(S) - .5) * .5, .12, 8, 60, { bu: 110 + l * 25, pud: 1 }); else if (i === 6) B(4.6, 0, 0, 16, 150, { pc: 1, bo: 1 }); else if (i === 8) B(4.4, -1.6, .09, 13, 100, { ex: 1, sz: 1 }); else if (i === 9) B(5, 0, 0, 14, 60, { fz: 130 + l * 30 }); else B(5.5, 0, 0, 18, 80, { pc: 1, gh: 1 }); }
  if (bent) for (let k = n0; k < S.bl.length; k++) S.bl[k].bent = 2;
}
function boom(S, b) { const x = b.x + b.s / 2, y = b.y + b.s / 2, r = b.r || 46 + S.wl[b.i === 8 ? 8 : 3] * 6; S.ev.push(['boom', x, y, r, b.lg]); if (S.ob.length) G.Core.obBoom(S, x, y, r, b.d); for (const e of S.en) if (!e.dead && !e.hid && Math.hypot(Math.max(e.x - x, 0, x - e.x - e.w), Math.max(e.y - y, 0, y - e.y - e.h)) < r) dmg(S, e, b.d, e.x + e.w / 2, e.y, { ex: 1 }); if (b.sz) for (let q = 0; q < 4; q++) S.bl.push({ i: 8, x: x - 5, y: y - 8, vx: (q - 1.5) * 1.5, vy: -3 - (q % 2), g: .16, s: 9, w: 9, h: 9, l: 70, d: b.d * .45, ht: [], mg: 1 }); if (b.i === 3) S.fz.push({ k: 'ragacs', x: x - 24, y: y - 6, w: 48, h: 14, l: 150, d: 4 }); }
function bullets(S, h) {
  for (const b of S.bl) {
    b.l--; b.vy += b.g; if (b.bo && b.l < 122) { const a = Math.atan2(h.y + 14 - b.y - 8, h.x + 6 - b.x - 8), v = 5.4; b.vx += (Math.cos(a) * v - b.vx) * .14; b.vy += (Math.sin(a) * v - b.vy) * .14; if (!b.rt) { b.rt = 1; b.ht.length = 0; } if (Math.hypot(h.x + 6 - b.x - 8, h.y + 14 - b.y - 8) < 16) { b.l = 0; S.am[6]++; S.ev.push(['catch', h.x, h.y]); continue; } }
    b.x += b.vx; b.y += b.vy; const tk = titok(S, b.x + b.s / 2, b.y + b.s / 2); if (b.bent === 2 && !tk) { b.l = 0; if (b.bo && !b.mg) S.am[6]++; S.ev.push(['splat', b.i, b.x + b.s / 2, b.y + b.s / 2]); continue; } S.kil = 0; if (tk && b.bent !== 2) { b.l = 0; if (b.bo && !b.mg) S.am[6]++; S.ev.push(['splat', b.i, b.x + b.s / 2, b.y + b.s / 2]); continue; } if (b.pt9 > 0 && solid(tile(S, Math.floor((b.x + b.s / 2) / T), Math.floor((b.y + b.s / 2) / T)))) { b.pt9--; b.ht.length = 0; const x0 = b.x - b.vx, fx = solid(tile(S, Math.floor((b.x + b.s / 2) / T), Math.floor((b.y - b.vy + b.s / 2) / T))), fy = solid(tile(S, Math.floor((x0 + b.s / 2) / T), Math.floor((b.y + b.s / 2) / T))); b.x = x0; b.y -= b.vy; if (fx || !fy) { b.vx = -b.vx; b.vy += (rnd(S) - .5) * 1.6; } if (fy) b.vy = -b.vy || -1.5; S.ev.push(['patt', b.x + 5, b.y + 5]); continue; }
    if (!b.gh && !b.bo && solid(tile(S, Math.floor((b.x + b.s / 2) / T), Math.floor((b.y + b.s / 2) / T)))) { b.l = 0; if (b.ex) boom(S, b); else { if (b.vj) { G.Core.vajt(S, b.x + 6 - Math.sign(b.vx) * 10, b.y); S.ev.push(['vaj', b.x + 6, b.y + 4]); } if (b.ny) G.Core.toltelek(S, { x: b.x - b.vx, y: b.y - b.vy }, 0); if (b.pud) S.fz.push({ k: 'kave', x: b.x - 8, y: Math.floor((b.y + 4) / T) * T - 5, w: 22, h: 6, l: 80, d: 3 }); S.ev.push(['splat', b.i, b.x + b.s / 2, b.y + b.s / 2]); } continue; }
    if (S.ob.length && b.l > 0) { const q = G.Core.obLo(S, b); if (q) { b.l = 0; if (q === 2) boom(S, b); else S.ev.push(['splat', b.i, b.x + b.s / 2, b.y + b.s / 2]); continue; } }
    for (const e of S.en) if (!e.dead && !(e.hid > 1) && !(e.tars > 0) && hit(b, { x: e.x - 2, y: e.y - 5, w: e.w + 4, h: e.h + 6 }) && !b.ht.includes(e.id)) { if (e.ai !== undefined && e.ai !== S.ar) continue; b.ht.push(e.id); if (b.ex) { b.l = 0; boom(S, b); break; } S.tut = S.wp > 0; dmg(S, e, b.d, b.x + b.s / 2, b.y, { bl: b.bl, bu: b.bu, fz: b.fz }); S.tut = 0; if (b.vp > 0) { LEG[S.ch].pat && LEG[S.ch].pat(S, b, e); break; } if (b.kb && !e.dead && e.ai === undefined) moveX(S, e, Math.sign(b.vx) * b.kb); if (!b.pc) { b.l = 0; S.ev.push(['splat', b.i, b.x + b.s / 2, b.y + b.s / 2, b.jk]); break; } }
    for (const p of S.pr) if (b.l > 0 && p.l > 0 && !p.gh && hit(b, { x: p.x, y: p.y, w: p.s, h: p.s })) { p.l = 0; if (!b.pc) b.l = 0; S.ev.push(['puff', p.x + p.s / 2, p.y + p.s / 2, p.k]); S.score += 20; break; }
  }
  S.kil = 0; if (S.bl.length) S.bl = S.bl.filter(b => b.l > 0);
  for (const f of S.fz) { f.l--; if (f.l % 20 === 0) for (const e of S.en) if (!e.dead && hit(f, e)) dmg(S, e, f.d, e.x + e.w / 2, e.y, { nocrit: 1 }); } if (S.fz.length) S.fz = S.fz.filter(f => f.l > 0);
}
/* ---------- karakterenkénti különleges képesség és a közös csapattámadás ---------- */
const near = (S, x, r) => Math.abs(x - S.h.x) < (r || 260);
/* egy aktuális feladat elvégzése a játékos helyett; f: melyik fajta tárgyak számítanak */
function doTask(S, f) {
  const h = S.h; for (const q of S.tasks) if (!q.done && (!f || f.has(q.k))) { const nx = Math.min(...S.tasks.filter(z => !z.done).map(z => z.i)); if (q.k === 'olto' && q.i !== nx) continue; q.done = 1; S.score += 250; S.ev.push(['taskok', q.k, q.x + q.w / 2, q.y, S.tasks.filter(z => !z.done).length]); return 1; }
  if (S.q) for (const i of S.q.it) if (!i.got && !i.mv && (!f || f.has(i.k))) { i.mv = 1; i.x = h.x + 6; i.y = h.y + 14; return 1; }
  for (const i of S.needs) if (!i.got && !i.mv && near(S, i.x) && (!f || f.has(i.k))) { i.mv = 1; i.x = h.x + 6; i.y = h.y + 14; return 1; }
  return 0;
}
const clearBad = S => { S.half = S.nosp = S.dark = S.slow = S.halt = S.panik = S.wind = 0; };
function freeze(S, n, nb) { for (const e of S.en) if (!e.dead) { if (e.ai === undefined) { if (near(S, e.x, 420)) e.frz = Math.max(e.frz || 0, n); } else if (e.ai === S.ar && e.hp !== undefined && !/^(init|intro|roar|fake)$/.test(e.st)) e.frz = Math.max(e.frz || 0, nb); } }
/* a futó szintképesség lezárása, ha közben a végső mozdulat indul */
function felbe(S) { S.pl = null; S.spc = null; S.hlp = []; S.ezt = 0; S.l3s = 0; S.oven = S.fix = S.dlg = 0; S.ev.push(['specend']); }
function special(S, h) {
  const c = S.ch; S.ev.push(['spec', c, h.x + 6, h.y]); if (c === 'alap') return; S.spc = { l: 900, m: 900 };
  if (c === 'gabor') { S.fix = 900; clearBad(S); }
  else if (c === 'bnorbi') S.hlp = [0, 1].map(i => ({ x: h.x + (i ? 40 : -34), y: h.y, i, d: h.d, t: i * 13 }));
  else if (c === 'nnorbi') { S.spc = { l: 600, m: 600 }; S.dlg = 600; clearBad(S); freeze(S, 600, 260); while (doTask(S)); if (S.pm && S.pm.v < 0) S.hp = Math.min(S.mhp, S.hp - S.pm.v); }
  else if (c === 'joci') { clearBad(S); while (doTask(S)); freeze(S, 900, 300); }
  else if (c === 'pek') S.oven = 900;
  else if (LEG[c]) LEG[c].spec(S, h);
}
function auto(S, h, i, o, sp, yy) { /* célzott lövés a képesség nevében */
  if (S.inFake) return;
  let b = null, bd = 260; for (const e of S.en) { if (e.dead || e.hid || (e.ai !== undefined && e.ai !== S.ar)) continue; const d = Math.hypot(e.x + e.w / 2 - h.x - 6, e.y + e.h / 2 - h.y - 10); if (d < bd) { bd = d; b = e; } }
  const kz = G.Core.cso && !yy ? G.Core.cso(S, 0) : 0, x = kz ? kz.x : h.x + 6, y = kz ? kz.y : h.y + (yy || 8), dx = b ? b.x + b.w / 2 - x : (h.d || 1) * 60, dy = b ? b.y + b.h / 2 - y : -10, m = Math.hypot(dx, dy) || 1; if (!b && !o.all) return;
  S.bl.push(Object.assign({ i, x: x - 5, y: y - 5, vx: dx / m * sp, vy: dy / m * sp, g: 0, s: 11, w: 11, h: 11, l: 70, d: 14, ht: [], gh: 1, mg: 1 }, o)); S.ev.push(['shot', i, x, y, Math.sign(dx) || 1]);
}
function specials(S, h, I) {
  if (S.spc && !S.u12 || S.ezt > 0 || S.l3s) S.kl9 = 150; else if (S.kl9 > 0) S.kl9--;
  if (S.spc && S.spc.egy) { if (--S.spc.l <= 0) S.spc = null; } else if (S.spc) { S.spc.l--; const l = S.spc.l; if (S.ch === 'gabor') { clearBad(S); if (l % 70 === 0) doTask(S, ITQ); if (l % 60 === 0 && !S.inFake) { S.ev.push(['kalapacs', h.x + 6, h.y + 26]); for (const e of S.en) if (Math.abs(e.x + e.w / 2 - h.x - 6) < 90 && Math.abs(e.y + e.h - h.y - 28) < 60) dmg(S, e, TECH.has(e.k) ? 60 : 24, e.x + e.w / 2, e.y, { nocrit: 1 }); } }
    if (S.ch === 'joci' && l % 11 === 0) auto(S, h, 0, { d: 13 }, 5.4);
    if (S.ch === 'nnorbi' && l % 45 === 0) for (const e of S.en) if (e.frz > 0) dmg(S, e, 9, e.x + e.w / 2, e.y, { nocrit: 1 });
    if (S.ch === 'pek') { if (l % 22 === 0) auto(S, h, 0, { d: 16, bu: 130, tuz: 1 }, 5); if (l % 66 === 0) auto(S, h, 2, { d: 30, ex: 1, tuz: 1, r: 44 }, 4.4); if (l % 44 === 10 && !S.inFake) for (const d of [-1, 1]) S.bl.push({ i: 6, x: h.x - 2, y: h.y + 8, vx: d * 3.4, vy: -.6, g: .02, s: 14, w: 14, h: 14, l: 60, d: 20, ht: [], bu: 130, tuz: 1, pc: 1, gh: 1, mg: 1 }); }
    if (LEG[S.ch] && !S.inFake) LEG[S.ch].tick(S, h, l);
    if (l <= 0) { S.pl = null; S.spc = null; S.hlp = []; S.ev.push(['specend']); } }
  if (LEG[S.ch] && LEG[S.ch].allando) LEG[S.ch].allando(S, h, I); if (G.Core.kamera && (S.kam > 0 || S.kl.length)) G.Core.kamera(S, h);
  for (const k of ['fix', 'dlg', 'oven']) if (S[k] > 0) S[k]--;
  for (const p of S.hlp) { p.t++; const tx = h.x + (p.i ? 44 : -40) + Math.sin(p.t / 40 + p.i * 2) * 26, gy = groundY(S, p.x + 6, Math.max(32, h.y - 40)), ty = gy ? gy - 28 : h.y; const vx = Math.max(-2.6, Math.min(2.6, (tx - p.x) * .06)); p.vx = vx; if (Math.abs(vx) > .2) p.d = Math.sign(vx); p.x += vx; p.y += (ty - p.y) * .2; if (p.t % 24 === 0) auto(S, { x: p.x, y: p.y, d: p.d }, p.i ? 2 : 0, { d: p.i ? 20 : 13 }, 5); if (p.t % 100 === 50) doTask(S); for (const i of S.it) if (!i.got && i.k !== 'arany' && Math.hypot(i.x - p.x, i.y - p.y) < 90) { i.x += (h.x + 6 - i.x) * .14; i.y += (h.y + 12 - i.y) * .14; } }
  /* csapattámadás: TERÜLETI VEZETŐI ÉRTEKEZLET */
  if (S.relic && S.tc < 1) S.tc = Math.min(1, S.tc + 1 / 7200);
  if (I.v && !S.inFake && S.relic && S.tc >= 1 && !S.tm) { S.tc = 0; S.tm = TEAM; S.pr.length = 0; clearBad(S); S.ev.push(['team', h.x + 6, h.y]); }
  if (S.tm > 0) { S.tm--; S.god = Math.max(S.god, 2); freeze(S, 12, 12); if (S.tm === TEAM - 40) while (doTask(S)); if (S.tm === 14) { S.ev.push(['teamhit', h.x + 6, h.y]); for (const e of S.en) if (!e.dead && near(S, e.x, 420)) { if (e.ai === undefined) dmg(S, e, 400, e.x + e.w / 2, e.y, { nocrit: 1 }); else if (e.ai === S.ar && e.hp !== undefined) { if (e.k.length === 2) classicHit(S, e, e.x + e.w / 2); else if (!e.shield && !/^(init|intro|roar|fake)$/.test(e.st)) { const d = Math.round(e.mh * .12); e.hp = Math.max(0, e.hp - d); S.ev.push(['dmg', e.x + e.w / 2, e.y, d, 1]); } } } } if (S.tm === 0) S.ev.push(['teamend']); }
}
/* ---------- üzenetek, küldetések, járókelők, napsütés ---------- */
function message(S, m) {
  if (S.ch === 'sheriff' && rosszE(m)) { const lop = /LOP|ELTŰNT|ELVITT|TOLVAJ/.test(m.t); if (lop || /KASSZ|LELTÁR|VÁLTÓPÉNZ|VISSZAJÁRÓ/.test(m.t)) { if (!lop) S.kf += 10; S.ev.push(['eszlel', lop ? 'LOPÁS MEGHIÚSÍTVA' : 'KASSZAHIÁNY ÉSZLELVE', lop ? 'RAJTAKAPTAD!' : '+10 KIFLI']); return; } }
  if (S.ch === 'magus' && rosszE(m) && rnd(S) < .3) { S.ev.push(['halaszt', m.t]); return; }
  S.seen++; let v = m.v || 0; if (v < 0 && /TERMINÁL|SÜTŐ|KÁVÉGÉP|R_KEEPER|AUTOMATA|DAGASZT/.test(m.t)) v = S.fix > 0 ? 0 : S.ch === 'gabor' ? Math.ceil(v / 2) : v; if (S.ch === 'joci' && (m.w === 'EXCEL' || /TÁBLÁZAT|EXCEL|FKERES/.test(m.t)) && v < 0) v = 0; if (v < 0) S.hp = Math.max(Math.min(S.hp, 5), S.hp + v); else S.hp = Math.min(S.mhp, S.hp + v); S.pm = { v, l: 200, a: 0 }; S.ev.push(['msg', m, v]); const E = m.e; if (!E) return; const h = S.h, d = 1;
  if (E === 'panik') S.panik = 540; else if (E === 'slow') S.slow = 330; else if (E === 'nosp') S.nosp = 900; else if (E === 'halt') S.halt = 420; else if (E === 'dark') S.dark = 540; else if (E === 'wind') S.wind = { v: -.9, l: 150 }; else if (E === 'fast') S.fast = 480; else if (E === 'god') S.god = 1800; else if (E === 'elet') S.lives = Math.min(S.maxLives, S.lives + 1);
  else if (E === 'tri') quest(S, 'CSAK EGY APRÓ MÓDOSÍTÁS', ['haccp', 'beszam', 'artabla'], 2700); else if (E === 'quest') { const Q = QS[Math.floor(rnd(S) * QS.length)]; quest(S, Q[0], Q[1], Q[2]); } else if (E === 'onir') quest(S, 'ONIR-KALAND', ['mobil', 'qrj', 'akku'], 2700);
  else if (Array.isArray(E)) for (let i = 0; i < E[1]; i++) { const x = h.x + d * (130 + i * 34), y = EN[E[0]] && EN[E[0]].fly ? h.y - 40 : groundY(S, x, 32); if (y) spawn(S, E[0], x, y, { ev: 1 }); } else S.ev.push(['mini', E]);
}
const QS = [['KASSZAZÁRÁS', ['gep', 'terminal'], 2400], ['GYORS LELTÁR', ['ft', 'haccp', 'beszam'], 2700], ['HŰTŐ-ELLENŐRZÉS', ['homero', 'hutol'], 2400], ['ONIR-KALAND', ['mobil', 'qrj', 'akku'], 2700], ['BEUGRÓ KERESÉSE', ['hivas', 'dolgozo'], 2400]];
function quest(S, n, ks, t) {
  if (S.q) return; const h = S.h, lim = Math.min(S.w * T - 60, ...S.arenas.filter(a => !a.done && a.x0 > h.x).map(a => a.x0 - 10)); const its = []; let x = h.x + 110; for (const k of ks) { let y = 0, g = 0; while (g++ < 60 && x < lim) { y = groundY(S, x, 40); if (y) break; x += 16; } if (!y || x >= lim) { x = Math.max(30, h.x - 60 - its.length * 60); for (g = 0; g < 40 && !(y = groundY(S, x, 40)); g++) x += 8; if (!y) y = h.y + 28; } its.push({ k, x, y: y - 12, got: 0 }); x += 95 + Math.floor(rnd(S) * 60); }
  if (S.ch === 'nnorbi') t = Math.round(t * 1.3); S.q = { n, it: its, t, m: t }; S.ev.push(['quest', n, ks.length]);
}
function extras(S, h, I) {
  if (S.pm) { if (I.e && !S.pe && !S.pm.a) { S.pm.a = 1; const v = Math.ceil(Math.abs(Math.min(0, S.pm.v)) / 2); S.hp = Math.min(S.mhp, S.hp + v); S.answered = (S.answered || 0) + 1; S.ev.push(['reply', v]); } if (--S.pm.l <= 0) { if (!S.pm.a) S.lat = (S.lat || 0) + 1; S.pm = null; } } S.pe = I.e;
  if (S.q) { const q = S.q; q.t--; for (const i of q.it) if (!i.got && (Math.abs(i.x - h.x - 6) < 16 && Math.abs(i.y - h.y - 14) < 24 || eler(S, i))) { i.got = 1; S.score += S.ch === 'joci' && ITQ.has(i.k) ? 400 : 200; S.ev.push(['qitem', i.k, i.x, i.y, q.it.filter(z => !z.got).length]); } if (q.it.every(i => i.got)) { S.q = null; S.st.q++; S.score += 1500; S.kf += 15; S.hp = Math.min(S.mhp, S.hp + 25); S.ev.push(['questok', q.n]); } else if (q.t <= 0) { S.q = null; S.missed++; S.hp = Math.max(Math.min(S.hp, 5), S.hp - 15); S.ev.push(['questbad', q.n]); } }
  for (const i of S.needs) if (!i.got && (Math.abs(i.x - h.x - 6) < 16 && Math.abs(i.y - h.y - 14) < 24 || eler(S, i))) { i.got = 1; S.score += S.ch === 'joci' && ITQ.has(i.k) ? 1000 : 500; S.kf += 5; S.ev.push(['need', i.k, i.x, i.y, S.needs.filter(z => !z.got).length]); }
  for (const m of S.minis) if (!m.done && S.ar < 0 && h.g && h.x > m.x) { m.done = 1; S.ev.push(['mini', m.k]); }
  if (S.o.timer) { if (S.cnt === undefined) S.cnt = S.o.timer * 60; if (S.ar < 0 && S.needs.some(q => !q.got) && --S.cnt <= 0) { S.cnt = 3600; S.missed++; S.hp = Math.max(Math.min(S.hp, 5), S.hp - 30); S.ev.push(['event', 'KÉSIK A NYITÁS!', -30]); } }
  if (S.o.fake && !S.fk && S.ar < 0 && h.x > S.goal.x - 74 && h.x < S.goal.x + 40 && S.arenas.every(a => a.done)) { S.fk = 1; let x = S.goal.x - 230, y = 0; while (!(y = groundY(S, x, 40))) x -= 8; S.needs.push({ k: 'beszam', x, y: y - 12 }); S.ev.push(['fake']); }
  if (S.o.szel && S.ar < 0) { const q = Math.sin(S.t / 150); S.wind = q > .35 ? { v: S.o.szel * q, l: 2 } : S.wind; if (q > .35 && S.t % 90 === 0) S.ev.push(['szel']); }
  if (S.o.sun) { const sh = S.shades.some(z => h.x + 6 > z[0] && h.x + 6 < z[1]) || S.ar >= 0; S.heat = Math.max(0, Math.min(600, S.heat + (sh ? -9 : 1))); if (S.heat > 420 && S.t % 45 === 0) { S.hp = Math.max(1, S.hp - 2); S.ev.push(['hot', h.x + 6, h.y]); } }
  for (const n of S.np) { n.t = (n.t || 0) + 1; if (n.x0 === undefined) n.x0 = n.x; if (n.stop > 0) n.stop--; else { n.x += n.d * .35; if (Math.abs(n.x - n.x0) > n.r) { n.d = n.x > n.x0 ? -1 : 1; n.stop = 60 + Math.floor(rnd(S) * 120); } }
    if (Math.abs(n.x - h.x - 6) > 16 || Math.abs(n.y - h.y - 28) > 20) continue; if (n.k === 'n_zenesz') { if (S.t % 24 === 0 && S.hp < S.mhp) { S.hp++; S.ev.push(['note', n.x, n.y - 44]); } continue; } if (n.used) continue;
    if (n.k === 'n_hajlek') { if (S.kf >= 5) { n.used = 1; S.kf -= 5; S.hp = Math.min(S.mhp, S.hp + 30); S.score += 500; S.given = (S.given || 0) + 1; S.ev.push(['npc', n, 'KÖSZÖNÖM, FŐNÖK! +30 HP']); } }
    else if (n.k === 'n_arus') { if (S.kf >= 8) { n.used = 1; S.kf -= 8; const w = RW[Math.floor(rnd(S) * RW.length)]; gain(S, 'w_' + WP[w].k, n.x, n.y - 30); S.ev.push(['npc', n, 'JÓ VÉTEL VOLT, FŐNÖK!']); } }
    else if (n.k === 'n_turista') { n.used = 1; S.kf += 8; S.ev.push(['npc', n, 'KÖSZI! +8 KIFLI']); } else if (n.k === 'n_mikulas') { n.used = 1; gain(S, 'w_arany', n.x, n.y - 30); S.ev.push(['npc', n, 'HO-HO! ARANYKIFLI!']); } else if (n.k.startsWith('n_dolgozo')) { n.used = 1; S.hp = Math.min(S.mhp, S.hp + 15); S.ev.push(['npc', n, 'HAJRÁ, FŐNÖK! +15 HP']); } }
}
G.Core = { nyomok, bump, lat12, get TEAM() { return TEAM; }, set TEAM(v) { TEAM = v; }, LEG, CHR, TECH, XL, ITQ, NW, RW, wps, EN, BO, WP, HPS, ES, doTask, freeze, clearBad, dmg, kill, hurt, spawn, shoot, phys, foot, edge, moveX, moveY, rnd, hit, newTasks, bossDead, quest, message, groundY, gain, untow, BAD, GOOD, T, H, PTS, Builder, create, step, tile, solid };
})(typeof window !== 'undefined' ? window : globalThis);
