/* Lipóti Bakery Adventure – játékmag (fizika, ütközés, ellenfelek). Nincs benne DOM, ezért önállóan is tesztelhető. */
(function (G) {
'use strict';
const T = 16, H = 17;
const PTS = { kifli: 50, kenyer: 100, bagett: 100, csiga: 150, pogacsa: 50, arany: 1000 };
const ES = { mouse: [18, 14], flour: [16, 22], dough: [16, 16], evil: [22, 16], muffin: [16, 20], bm: [48, 42], bd: [46, 42], bb: [48, 46], ia: [18, 32], in: [18, 32], it: [18, 32], im: [18, 32] };
/* véletlen üzleti események: [felirat, legkisebb, legnagyobb hatás] */
const BAD = [['MINIMÁLBÉR-EMELÉS!', 15, 25], ['GARANTÁLT BÉRMINIMUM EMELÉSE!', 15, 25], ['ÁRAMÁR-EMELKEDÉS!', 10, 25], ['ALAPANYAGÁR-EMELKEDÉS!', 10, 20], ['BÉRLETI DÍJ EMELÉSE!', 10, 20], ['VÁRATLAN NAV-BÍRSÁG!', 20, 30], ['DOLGOZÓ FELMONDÁSA!', 10, 20], ['REGGELI MŰSZAK NEM JELENT MEG!', 15, 25], ['ELROMLOTT SÜTŐ!', 15, 25], ['BANKTERMINÁL-KIESÉS!', 10, 15], ['R_KEEPER RENDSZERHIBA!', 10, 20], ['ELMARADT ONIR-KITÖLTÉS!', 5, 15], ['LELTÁRHIÁNY!', 10, 20], ['TERVEZETTNÉL MAGASABB SELEJT!', 5, 15], ['VÁRATLAN ÜZLETVEZETŐI TELEFONHÍVÁS!', 5, 10]];
const GOOD = [['REKORDFORGALOM!', 30, 50], ['SIKERES ELLENŐRZÉS!', 25, 40], ['HIBÁTLAN LELTÁR!', 30, 50], ['ELÉGEDETT TÖRZSVÁSÁRLÓK!', 20, 30]];

/* ---------- pályaépítő ---------- */
function Builder(theme, indoor) {
  const b = { theme, indoor: !!indoor, cols: [], tiles: [], en: [], it: [], plats: [], springs: [], jets: [], pins: [], deco: [], cps: [], goal: 0, arenas: [], cont: {}, x: 0, sx: 0, h: 3, start: null };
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
    e(k, dx, up, o) { const [x, y] = abs(dx, up || 1); const [w, h] = ES[k]; b.en.push(Object.assign({ k, x: x * T + 8 - w / 2, y: (y + 1) * T - h, w, h, vx: 0, vy: 0, d: -1, t: 0 }, o || {})); return b; },
    mp(dx, up, w, ax, r, per, ph) { const [x, y] = abs(dx, up); b.plats.push({ k: 'm', bx: x * T, by: y * T, w: w * T, ax, r: r * T, per: per || 240, ph: ph || 0 }); return b; },
    cr(dx, up, w) { const [x, y] = abs(dx, up); for (let i = 0; i < w; i++) b.plats.push({ k: 'c', bx: (x + i) * T, by: y * T, w: T }); return b; },
    spr(dx, up) { const [x, y] = abs(dx, up || 1); b.springs.push({ x: x * T, y: (y + 1) * T, a: 0 }); return b; },
    jet(dx, per, ph, up) { const [x, y] = abs(dx, up || 1); b.jets.push({ x: x * T, y: (y + 1) * T, per: per || 180, on: 70, ph: ph || 0 }); return b; },
    pin(dx, up, r, per, ph) { const [x, y] = abs(dx, up); b.pins.push({ bx: x * T, y: y * T + 3, r: r * T, per: per || 200, ph: ph || 0 }); return b; },
    d(k, dx, up) { const [x, y] = abs(dx, up || 1); b.deco.push({ k, x: x * T, y: (y + 1) * T }); return b; },
    cp(dx) { const [x, y] = abs(dx, 1); b.cps.push({ x: x * T + 8, y: (y + 1) * T }); return b; },
    boss(k, n, lv) { b.arenas.push({ x0: b.sx * T, x1: (b.sx + n) * T, k, fy: (H - b.h) * T, n, on: 0, done: 0 }); b.e(k, n - 5, 1, { ai: b.arenas.length - 1, lv: lv || 1 }); return b; },
    insp(k, lv) { b.g(20, b.h).boss(k, 20, lv).p(4, 3, 3).p(13, 3, 3); return b; },
    end(dx) { const [x, y] = abs(dx, 1); b.goal = { x: x * T + 8, y: (y + 1) * T }; return b; },
    build() {
      const w = b.cols.length, grid = new Uint8Array(w * H);
      for (let x = 0; x < w; x++) { const c = b.cols[x]; for (let y = 0; y < H; y++) { if (c > 0 && y >= H - c) grid[y * w + x] = 1; if (c === -1 && y >= H - 1) grid[y * w + x] = 8; if (b.indoor && y < 2) grid[y * w + x] = 1; } }
      for (const [x, y, v] of b.tiles) if (x >= 0 && x < w && y >= 0 && y < H) grid[y * w + x] = v;
      return { theme: b.theme, indoor: b.indoor, w, grid, en: b.en, it: b.it, plats: b.plats, springs: b.springs, jets: b.jets, pins: b.pins, deco: b.deco, cps: b.cps, goal: b.goal, arenas: b.arenas, cont: b.cont, start: { x: 88, y: (H - b.cols[2]) * T } };
    }
  });
  return b;
}

/* ---------- állapot ---------- */
const cl = o => JSON.parse(JSON.stringify(o));
function create(def, opt) {
  opt = opt || {};
  const S = {
    w: def.w, grid: def.grid.slice(), theme: def.theme, indoor: def.indoor, cont: cl(def.cont),
    en: cl(def.en), it: cl(def.it), plats: cl(def.plats), springs: cl(def.springs), jets: cl(def.jets), pins: cl(def.pins), cps: cl(def.cps),
    goal: def.goal, arenas: cl(def.arenas), ar: -1, tasks: [], hz: [], hp: 100, events: opt.events !== 0, evT: 0, pr: [], t: 0, score: opt.score || 0, lives: opt.lives || 3, maxLives: 3,
    gold: [0, 0, 0], items: 0, total: 0, combo: 0, mode: 'play', mt: 0, cp: { x: def.start.x, y: def.start.y }, cpi: -1, over: 0, won: 0, ev: [], seed: opt.seed || 7,
    h: { x: def.start.x - 6, y: def.start.y - 28, w: 12, h: 28, vx: 0, vy: 0, d: 1, g: 1, coy: 0, buf: 0, on: -1, inv: 0, stun: 0, spr: 0, pj: 0, run: 0 }
  };
  let gi = 0; for (const i of S.it) { if (i.k === 'arany') i.g = gi++; else if (i.k !== 'heart') S.total++; }
  for (const k in S.cont) if (S.cont[k] === 'arany') S.cont[k] = 'arany' + gi++; else if (S.cont[k] !== 'heart') S.total++;
  S.goldN = gi;
  S.en.forEach((e, i) => { e.bx = e.x; e.by = e.y; e.id = i; });
  S.evT = 540 + Math.floor(rnd(S) * 420);
  for (const p of S.plats) { p.x = p.bx; p.y = p.by; p.dx = p.dy = 0; p.st = 0; }
  for (const p of S.pins) p.x = p.bx;
  if (opt.cpi >= 0 && S.cps[opt.cpi]) { /* folytatás mentett ellenőrzőponttól */
    const c = S.cps[opt.cpi]; S.cpi = opt.cpi; S.cp = { x: c.x, y: c.y }; S.h.x = c.x - 6; S.h.y = c.y - 28;
    S.arenas.forEach((a, i) => { if (a.x1 <= c.x) { a.done = 1; S.en = S.en.filter(e => e.ai !== i); } });
  }
  if (opt.gold) { S.gold = opt.gold.slice(); S.it = S.it.filter(i => i.k !== 'arany' || !S.gold[i.g]); }
  return S;
}
const rnd = S => (S.seed = (S.seed * 16807) % 2147483647) / 2147483647;
function tile(S, x, y) { if (x < 0 || x >= S.w) return 1; if (y < 0) return S.indoor ? 1 : 0; if (y >= H) return 0; return S.grid[y * S.w + x]; }
const solid = v => v === 1 || v === 4 || v === 5;
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

function moveX(S, o, dx) {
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
    for (let r = Math.floor(pb / T); r <= ty; r++) for (let x = x0; x <= x1; x++) { const v = tile(S, x, r); if ((solid(v) || (v === 2 && pb <= r * T + .01)) && pb <= r * T + 8) { o.y = r * T - o.h; return 1; } }
  } else {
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
function gain(S, k, x, y) {
  if (k === 'heart') { if (S.lives < S.maxLives) S.lives++; else S.score += 500; S.hp = 100; S.ev.push(['heart', x, y]); return; }
  if (k.slice(0, 5) === 'arany') { S.score += PTS.arany; S.ev.push(['gold', x, y]); return; }
  S.score += PTS[k]; S.items++; S.hp = Math.min(100, S.hp + 1); S.ev.push(['item', k, x, y, PTS[k]]);
  if (S.items % 50 === 0) { S.ev.push(['bonus', x, y]); if (S.lives < S.maxLives) S.lives++; else S.score += 1000; }
}
function bump(S, x, y) {
  const i = y * S.w + x, v = S.grid[i]; if (v !== 4 && v !== 6) return;
  S.grid[i] = 5; const c = S.cont[x + ',' + y], X = x * T + 8, Y = y * T - 8;
  S.ev.push(['bump', x, y, v === 6 ? 1 : 0]);
  if (c === 'heart') S.it.push({ k: 'heart', x: X, y: Y }); else if (c.slice(0, 5) === 'arany') S.it.push({ k: 'arany', x: X, y: Y, g: +c.slice(5) }); else gain(S, c, X, Y);
  for (const e of S.en) if (e.k.length > 2 && e.x + e.w > x * T && e.x < x * T + T && Math.abs(e.y + e.h - y * T) < 3) kill(S, e);
}
function kill(S, e) { e.dead = 1; const p = 200 * Math.min(8, 1 << S.combo); S.combo++; S.score += p; S.ev.push(['kill', e.k, e.x + e.w / 2, e.y + e.h / 2, e.d, p]); }
function die(S) { S.mode = 'dying'; S.mt = 0; S.h.vy = -5; S.h.vx = 0; S.ev.push(['die']); }
function hurt(S, sx, dm) {
  const h = S.h; if (h.inv > 0 || S.mode !== 'play') return;
  dm = dm || 25; S.hp -= dm; S.ev.push(['hurt', h.x + 6, h.y + 12, dm]);
  if (S.hp <= 0) { S.hp = 0; S.lives--; return die(S); }
  h.inv = 100; h.stun = 14; h.vy = -2.8; h.vx = h.x + 6 < sx ? -1.7 : 1.7; h.on = -1;
}
function fall(S, wet) { if (S.mode !== 'play') return; S.lives--; S.mode = 'fell'; S.mt = 0; S.ev.push(['fall', S.h.x + 6, S.h.y + 20, wet ? 1 : 0]); }
function respawn(S) {
  const h = S.h; Object.assign(h, { x: S.cp.x - 6, y: S.cp.y - 28, vx: 0, vy: 0, d: 1, inv: 120, stun: 0, on: -1, buf: 0 }); S.mode = 'play'; S.combo = 0; S.hp = 100; S.pr.length = 0; S.hz.length = 0; S.tasks.length = 0;
  if (S.ar >= 0) { const a = S.arenas[S.ar]; a.on = 0; S.en = S.en.filter(e => e.ai === S.ar || e.x < a.x0 - 8 || e.x > a.x1); for (const e of S.en) if (e.ai === S.ar) { e.x = e.bx; e.y = e.by; e.vx = e.vy = 0; e.w8 = 0; e.hot = 0; e.inv = 0; e.st = 'init'; } S.ar = -1; }
  S.evT = Math.max(S.evT, 420); S.ev.push(['respawn']);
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
    if (p.k === 'm') { const q = Math.sin((t / p.per + p.ph) * Math.PI * 2) * p.r / 2; if (p.ax === 'x') p.x = p.bx + q; else p.y = p.by + q; }
    else if (p.st > 0) { p.st++; if (p.st === 34) { p.x = -999; if (h.on === i) h.on = -1; S.ev.push(['crumble', p.bx + 8, p.by + 4]); } if (p.st > 190) { p.st = 0; p.x = p.bx; } }
    p.dx = p.x - ox; p.dy = p.y - oy;
  }
  for (const p of S.pins) p.x = p.bx + p.r * (.5 - .5 * Math.cos((t / p.per + p.ph) * Math.PI * 2));
  for (const s of S.springs) if (s.a > 0) s.a--;
  /* hős */
  if (h.on >= 0) { const p = S.plats[h.on]; if (p.k === 'm') { moveX(S, h, p.dx); h.y = p.y - h.h; } }
  if (h.inv > 0) h.inv--;
  const J = I.j && !h.pj; h.pj = I.j;
  if (J) h.buf = 8; else if (h.buf > 0) h.buf--;
  if (h.stun > 0) h.stun--; else {
    const dir = (I.r ? 1 : 0) - (I.l ? 1 : 0);
    if (dir) { h.d = dir; h.vx += dir * (h.g ? (h.vx * dir < 0 ? .3 : .13) : .12); if (Math.abs(h.vx) > 1.95) h.vx = 1.95 * Math.sign(h.vx); }
    else h.vx = Math.abs(h.vx) < .16 ? 0 : h.vx - Math.sign(h.vx) * (h.g ? .16 : .07);
    if (h.buf > 0 && (h.g || h.coy > 0)) { h.vy = -5.2; h.g = 0; h.coy = 0; h.buf = 0; h.on = -1; h.spr = 0; S.ev.push(['jump', h.x + 6, h.y + 28]); }
  }
  h.vy = Math.min(5.6, h.vy + (h.vy < 0 ? ((I.j || h.spr) ? .2 : .5) : .34)); if (h.vy >= 0) h.spr = 0;
  const wall = moveX(S, h, h.vx); if (wall) h.vx = 0;
  if (S.ar >= 0) { const a = S.arenas[S.ar]; if (h.x < a.x0) { h.x = a.x0; h.vx = Math.max(0, h.vx); } if (h.x + h.w > a.x1) { h.x = a.x1 - h.w; h.vx = Math.min(0, h.vx); } }
  if (h.x < 0) h.x = 0;
  const wasG = h.g, pb = h.y + h.h, fv = h.vy; let r = moveY(S, h, h.vy, 1); h.on = -1;
  if (r !== 1 && fv >= 0) for (let i = 0; i < S.plats.length; i++) { const p = S.plats[i]; if (h.x + h.w > p.x && h.x < p.x + p.w && pb <= p.y + 5 + Math.max(0, -p.dy) && h.y + h.h >= p.y - (wasG ? 3 : 0)) { h.y = p.y - h.h; h.on = i; r = 1; if (p.k === 'c' && !p.st) { p.st = 1; S.ev.push(['crack', p.x + 8, p.y]); } } }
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
  for (const s of S.springs) if (h.vy >= 0 && fv > 0 && h.x + h.w > s.x - 1 && h.x < s.x + 17 && h.y + h.h > s.y - 11 && pb <= s.y - 3) { h.y = s.y - 11 - h.h; h.vy = -7.3; h.spr = 1; h.g = 0; h.coy = 0; s.a = 16; S.ev.push(['spring', s.x + 8, s.y]); }
  for (const j of S.jets) { const q = (t + j.ph) % j.per; j.f = q < j.on ? 2 : q > j.per - 30 ? 1 : 0; if (j.f === 2 && hit(h, { x: j.x + 3, y: j.y - 50, w: 10, h: 44 })) hurt(S, j.x + 8); }
  for (const p of S.pins) if (hit(h, { x: p.x + 3, y: p.y + 2, w: 20, h: 9 })) hurt(S, p.x + 13);
  if (S.mode !== 'play') return;
  /* gyűjtés */
  for (const i of S.it) if (!i.got && Math.abs(i.x - h.x - 6) < 15 && i.y > h.y - 9 && i.y < h.y + h.h + 7) { i.got = 1; if (i.k === 'arany') S.gold[i.g] = 1; gain(S, i.k, i.x, i.y); }
  for (let i = 0; i < S.cps.length; i++) { const c = S.cps[i]; if (i > S.cpi && h.x > c.x - 8 && h.g) { S.cpi = i; S.cp = { x: c.x, y: c.y }; S.ev.push(['cp', c.x, c.y]); } }
  /* főellenség kapu */
  if (S.ar < 0) for (let i = 0; i < S.arenas.length; i++) { const a = S.arenas[i]; if (!a.done && h.x > a.x0 + 24 && h.x < a.x1) { a.on = 1; S.ar = i; S.en = S.en.filter(e => e.ai !== undefined || e.x > a.x1 || e.x < a.x0); S.ev.push(['boss', a.k]); break; } }
  tasks(S, h, fv);
  /* véletlen üzleti események – főellenség-harc közben szünetelnek; önmagukban nem visznek el életet */
  if (S.events && S.ar < 0 && --S.evT <= 0) {
    S.evT = 840 + Math.floor(rnd(S) * 720); const good = rnd(S) < .16, L = good ? GOOD : BAD; let i; do i = Math.floor(rnd(S) * L.length); while (i === S.lastEv && L.length > 1); S.lastEv = i;
    const e = L[i], v = e[1] + 5 * Math.floor(rnd(S) * ((e[2] - e[1]) / 5 + 1)); S.hp = good ? Math.min(100, S.hp + v) : Math.max(Math.min(S.hp, 5), S.hp - v); S.ev.push(['event', e[0], good ? v : -v]);
  }
  for (const e of S.en) if (!e.dead) enemy(S, e, h, t);
  if (S.en.some(e => e.dead)) S.en = S.en.filter(e => !e.dead);
  /* lövedékek */
  for (const p of S.pr) { p.vy += p.g; if (p.k === 'iv') { p.vy = Math.min(p.vy, .85); p.x += Math.sin(p.l / 11) * 1.1; } p.x += p.vx; p.y += p.vy; p.l--; if (solid(tile(S, Math.floor((p.x + p.s / 2) / T), Math.floor((p.y + p.s / 2 + 2) / T)))) { p.l = 0; S.ev.push(['puff', p.x + p.s / 2, p.y + p.s / 2, p.k]); if (p.k === 'csepp') S.hz.push({ k: 'tocsa', x: p.x - 6, y: Math.floor((p.y + 4) / T) * T - 5, w: 20, h: 5, l: 170, dm: 15 }); } if (hit(h, { x: p.x + 1, y: p.y + 1, w: p.s - 2, h: p.s - 2 })) { hurt(S, p.x + 4, p.dm); p.l = 0; } }
  if (S.pr.length) S.pr = S.pr.filter(p => p.l > 0);
  if (S.mode === 'play' && S.ar < 0 && h.g && Math.abs(h.x + 6 - S.goal.x) < 9) {
    S.mode = 'win'; S.mt = 0; h.x = S.goal.x - 6; h.vx = 0; S.lifeBonus = S.lives * 500; S.timeBonus = Math.max(0, 180 - Math.floor(S.t / 60)) * 20; S.score += S.lifeBonus + S.timeBonus; S.ev.push(['win']);
  }
}
function phys(S, e) { e.vy = Math.min(5, e.vy + .28); const w = moveX(S, e, e.vx); const r = moveY(S, e, e.vy); if (r) e.vy = 0; e.g = r === 1; if (e.y > H * T || tile(S, Math.floor((e.x + e.w / 2) / T), Math.floor((e.y + e.h - 2) / T)) === 8) e.dead = 1; return w; }
function foot(S, x, y) { const v = tile(S, Math.floor(x / T), Math.floor(y / T)); return solid(v) || v === 2; }
function edge(S, e, d) { const x = d > 0 ? e.x + e.w + 2 : e.x - 2; return !foot(S, x, e.y + e.h + 4) || tile(S, Math.floor(x / T), Math.floor((e.y + e.h - 4) / T)) === 3; }
function shoot(S, k, x, y, vx, vy, g, s, dm) { S.pr.push({ k, x: x - s / 2, y: y - s / 2, vx, vy, g, s, l: 260, dm: dm || 20 }); S.ev.push(['shoot', k, x, y]); }
function enemy(S, e, h, t) {
  const cx = e.x + e.w / 2, hx = h.x + 6, dx = hx - cx, boss = e.k.length === 2;
  if (boss) { if (e.ai !== S.ar) return; } else if (!e.on) { if (Math.abs(dx) > 330) return; e.on = 1; }
  e.t++;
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
    case 'ia': case 'in': case 'it': case 'im': inspector(S, e, h, dx, cx); break;
  }
  if (boss && S.ar >= 0) { if (e.x < S.arenas[S.ar].x0) { e.x = S.arenas[S.ar].x0; e.wall = 1; } if (e.x + e.w > S.arenas[S.ar].x1) { e.x = S.arenas[S.ar].x1 - e.w; e.wall = 1; } if (e.inv > 0) e.inv--; }
  if (e.dead || S.mode !== 'play' || !hit(h, e)) return;
  if (h.vy > 0 && h.y + h.h - h.vy <= e.y + Math.max(9, e.h * .4) && !(boss && e.hot)) {
    h.vy = -4.4; h.g = 0; h.on = -1; h.spr = 0; h.coy = 0; h.y = Math.min(h.y, e.y - h.h);
    if (!boss) return kill(S, e);
    if (e.inv > 0) return;
    if (e.shield) { h.vx = (dx < 0 ? -1 : 1) * 1.6; e.inv = 30; S.ev.push(['clank', cx, e.y]); return; }
    e.hp--; e.inv = 80; h.vx = (dx < 0 ? -1 : 1) * 1.8; S.score += 500; S.ev.push(['bosshit', cx, e.y + 8, e.hp]);
    if (e.k === 'bd' && e.hp > 0) for (const d of [-1, 1]) S.en.push({ k: 'dough', x: cx - 8 + d * 20, y: e.y, w: 16, h: 16, vx: 0, vy: -2, d, t: 0, on: 1, bx: 0, by: 0 });
    e.st = 'hit'; e.w8 = 0; e.hot = 0;
    if (e.hp <= 0) { e.dead = 1; const A = S.arenas[S.ar]; A.done = 1; A.on = 0; S.ar = -1; S.score += 5000; S.hp = 100; S.pr.length = 0; S.hz.length = 0; S.tasks.length = 0; S.evT = Math.max(S.evT, 500); for (const q of S.en) if (q !== e && q.x > A.x0 - 20 && q.x < A.x1) { q.dead = 1; S.ev.push(['kill', q.k, q.x + 8, q.y + 8, 1, 0]); } S.ev.push(['bosskill', e.k, cx, e.y + e.h / 2]); }
  } else if (!(boss && (e.inv > 10 || e.st === 'shock'))  && h.inv <= 0 && !(boss && !hit(h, { x: e.x + 5, y: e.y + 8, w: e.w - 10, h: e.h - 8 }))) hurt(S, cx, boss ? 30 : 25);
}
function bossMouse(S, e, h, dx, cx) {
  if (e.hp === undefined) { e.hp = e.mh = 3; e.st = 'walk'; e.w8 = 0; } if (e.st === 'init') e.st = 'walk';
  e.w8++; e.wall = 0; const a = S.arenas[S.ar];
  if (e.st === 'walk') { e.d = Math.sign(dx) || 1; e.vx = e.d * .6; if (e.w8 > 90) { e.st = 'warn'; e.w8 = 0; S.ev.push(['roar']); } }
  else if (e.st === 'warn') { e.vx = 0; e.d = Math.sign(dx) || 1; if (e.w8 > 40) { e.st = 'dash'; e.w8 = 0; } }
  else if (e.st === 'dash') { e.vx = e.d * (2.2 + (3 - e.hp) * .35); if (e.x <= a.x0 + 2 && e.d < 0 || e.x + e.w >= a.x1 - 2 && e.d > 0 || e.w8 > 150) { e.st = 'dizzy'; e.w8 = 0; e.vy = -2; S.ev.push(['quake']); } }
  else if (e.st === 'dizzy') { e.vx = 0; if (e.w8 > 85) { e.st = 'walk'; e.w8 = 20; if (e.hp < 3 && S.en.length < 4) S.en.push({ k: 'mouse', x: e.d > 0 ? a.x0 + 20 : a.x1 - 40, y: e.y, w: 18, h: 14, vx: 0, vy: 0, d: e.d, t: 0, on: 1 }); } }
  else { e.vx = 0; if (e.w8 > 45) { e.st = 'walk'; e.w8 = 30; } }
  phys(S, e);
}
function bossDough(S, e, h, dx, cx) {
  if (e.hp === undefined) { e.hp = e.mh = 4; e.st = 'rest'; e.w8 = 0; } if (e.st === 'init') e.st = 'rest';
  e.w8++;
  if (e.st === 'rest') { e.vx = 0; if (e.w8 > 38 + e.hp * 9) { e.st = 'air'; e.w8 = 0; e.d = Math.sign(dx) || 1; e.vy = -6; e.g = 0; e.vx = e.d * Math.min(1.9, Math.abs(dx) / 42 + .3); S.ev.push(['bossjump']); } }
  else if (e.st === 'air') { if (e.g && e.w8 > 4) { e.st = 'rest'; e.w8 = 0; e.vx = 0; S.ev.push(['quake']); if (e.hp <= 2) for (const d of [-1, 1]) shoot(S, 'puff', cx + d * 24, e.y + e.h - 6, d * 1.7, 0, 0, 10); } }
  else { e.vx = 0; if (e.w8 > 40) { e.st = 'rest'; e.w8 = 0; } }
  phys(S, e);
}
function bossBread(S, e, h, dx, cx) {
  if (e.hp === undefined) { e.hp = e.mh = 5; e.st = 'walk'; e.w8 = 0; e.n = 0; } if (e.st === 'init') e.st = 'walk';
  e.w8++; const f = 5 - e.hp;
  if (e.st === 'walk') { e.d = Math.sign(dx) || 1; e.vx = e.d * (.55 + f * .08); if (e.w8 > 80) { e.w8 = 0; e.vx = 0; e.n++; e.st = e.n % 3 === 0 ? 'blaze' : 'throw'; if (e.st === 'blaze') S.ev.push(['roar']); } }
  else if (e.st === 'throw') { e.vx = 0; const n = e.hp <= 2 ? 4 : 3; if (e.w8 % 22 === 10 && e.w8 < 22 * n) shoot(S, 'ember', cx, e.y + 6, (Math.sign(dx) || 1) * (.7 + (e.w8 / 22 | 0) * .55), -3.4, .1, 12); if (e.w8 > 22 * n + 30) { e.st = 'walk'; e.w8 = 0; } }
  else if (e.st === 'blaze') { e.hot = 1; if (e.w8 < 45) { e.vx = 0; e.d = Math.sign(dx) || 1; } else { e.vx = e.d * 2.1; if (e.w8 > 150 || e.x <= S.arenas[S.ar].x0 + 2 && e.d < 0 || e.x + e.w >= S.arenas[S.ar].x1 - 2 && e.d > 0) { e.hot = 0; e.st = 'tired'; e.w8 = 0; S.ev.push(['quake']); } } }
  else if (e.st === 'tired') { e.vx = 0; if (e.w8 > 90) { e.st = 'walk'; e.w8 = 0; } }
  else { e.vx = 0; if (e.w8 > 45) { e.st = 'walk'; e.w8 = 10; } }
  phys(S, e);
}
/* ---------- ellenőrök: előbb a szakmai feladat, utána lehet ráugrani ---------- */
const TK = { ia: 'folt', in: 'kassza', it: 'olto', im: 'irat' };
function newTasks(S, e) {
  const a = S.arenas[S.ar], n = e.lv > 1 ? 4 : 3, k = TK[e.k], sl = [[2, 0], [6, 0], [10, 0], [13, 0], [17, 0]];
  if (k !== 'folt') sl.push([5, 3], [14, 3]); if (k === 'irat') sl.push([9.5, 3.4], [2, 3], [17, 3]);
  for (let i = sl.length - 1; i > 0; i--) { const j = Math.floor(rnd(S) * (i + 1)), q = sl[i]; sl[i] = sl[j]; sl[j] = q; }
  S.tasks = sl.slice(0, n).map((q, i) => { const w = k === 'folt' ? 26 : 16, h = k === 'folt' ? 6 : 16; return { k, i, x: a.x0 + q[0] * T + 8 - w / 2, y: a.fy - q[1] * T - h - (k === 'irat' ? 6 : 0), w, h, p: 0, done: 0 }; });
  S.ev.push(['task', e.k, n]);
}
function tasks(S, h, fv) {
  for (const z of S.hz) { z.l--; if (z.vx) z.x += z.vx; if (z.k === 'arnyek' && z.l === 0) S.pr.push({ k: 'kgep', x: z.x + 1, y: z.y - 170, vx: 0, vy: 1, g: .14, s: 16, l: 200, dm: 25 }); if (z.dm && z.l > 12 && !(z.w8 > 0 && z.w8--) && hit(h, z)) { if (z.k === 'fust') { if (S.t % 30 === 0 && S.mode === 'play') { S.hp = Math.max(1, S.hp - 4); S.ev.push(['cough', h.x + 6, h.y]); } } else hurt(S, z.x + z.w / 2, z.dm); } }
  if (S.hz.length) S.hz = S.hz.filter(z => z.l > 0);
  if (!S.tasks.length || S.mode !== 'play') return;
  let left = 0, next = 99; for (const q of S.tasks) if (!q.done) { left++; next = Math.min(next, q.i); }
  if (!left) return;
  for (const q of S.tasks) {
    if (q.done || !hit(h, { x: q.x, y: q.y - 1, w: q.w, h: q.h + 2 })) continue; let ok = 0;
    if (q.k === 'folt') { if (h.g) { q.p += Math.abs(h.vx) > .3 ? 2 : 1; if (q.p % 8 < 2) S.ev.push(['scrub', h.x + 6, h.y + 27]); ok = q.p >= 22; } }
    else if (q.k === 'kassza') { if (h.vy > 0 && fv > 0 && h.y + h.h < q.y + 11) { h.vy = -4.3; h.g = 0; h.coy = 0; h.spr = 0; ok = 1; } }
    else if (q.k === 'olto') ok = q.i === next; else ok = 1;
    if (ok) { q.done = 1; left--; S.score += 250; S.ev.push(['taskok', q.k, q.x + q.w / 2, q.y, left]); next = 99; for (const z of S.tasks) if (!z.done) next = Math.min(next, z.i); }
  }
}
function inspector(S, e, h, dx, cx) {
  const a = S.arenas[S.ar], hard = e.lv > 1;
  if (e.hp === undefined) { e.hp = e.mh = 3; e.st = 'init'; e.n = 0; }
  if (e.st === 'init') { e.st = 'intro'; e.w8 = 0; e.shield = 1; }
  e.w8++; e.f = 0;
  if (e.st === 'hit') { e.vx = 0; e.shield = 1; if (e.w8 > 50) { e.st = 'walk'; e.w8 = 0; newTasks(S, e); } return void phys(S, e); }
  if (e.st === 'intro') { e.vx = 0; e.d = Math.sign(dx) || 1; if (e.w8 > 100) { e.st = 'walk'; e.w8 = 0; newTasks(S, e); } return void phys(S, e); }
  if (e.shield && S.tasks.length && S.tasks.every(q => q.done)) { e.shield = 0; e.st = 'shock'; e.w8 = 0; S.pr.length = 0; S.hz = S.hz.filter(z => z.k === 'fust'); S.ev.push(['open', cx, e.y]); }
  if (e.st === 'shock') { e.vx = 0; if (e.w8 > 480) { e.st = 'walk'; e.w8 = 0; e.shield = 1; newTasks(S, e); } return void phys(S, e); }
  const wait = (hard ? 62 : 88) - (3 - e.hp) * 8;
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
    if (e.w8 > end) { e.st = 'walk'; e.w8 = 0; e.jet = 0; }
  }
  phys(S, e);
}
G.Core = { BAD, GOOD, T, H, PTS, Builder, create, step, tile, solid };
})(typeof window !== 'undefined' ? window : globalThis);
