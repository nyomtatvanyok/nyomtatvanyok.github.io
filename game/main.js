/* Lipóti Bakery Adventure – megjelenítés, menük, irányítás, mentés */
(function () {
'use strict';
const VERSION = '1.0.0', ZIP = 'lipoti-bakery-adventure.zip';
const { T, H, tile, solid } = Core, A = ATLAS, KEY = 'lipoti-bakery-adventure';
const cv = document.getElementById('c'), X = cv.getContext('2d'), pad = document.getElementById('pad');
const kl = document.getElementById('kl'), kr = document.getElementById('kr'), kj = document.getElementById('kj');
const img = new Image();
const COL = { dk: '#2b140a', bx: '#3a1a0a', cr: '#f7e3b6', wh: '#fcf8e8', br: '#943902', go: '#ffd84a', re: '#ff5a3c', gr: '#9ad84a', ou: '#1a0c03', mu: '#c79a6a' };
const NAMES = { bm: 'EGÉRKIRÁLY', bd: 'ÓRIÁSGOMBÓC', bb: 'KIÉGETT KENYÉRKIRÁLY', ia: 'ÁNTSZ-ELLENŐR', in: 'NAV-ELLENŐR', it: 'TŰZVÉDELMI ELLENŐR', im: 'MUNKAÜGYI ELLENŐR' };
const SUB = { ia: 'HIGIÉNIAI ELLENŐRZÉS!', in: 'NYUGTÁT KÉREK!', it: 'HOL A MENEKÜLŐÚT?', im: 'JELENLÉTI ÍVEKET!', bm: 'FŐELLENSÉG', bd: 'FŐELLENSÉG', bb: 'VÉGSŐ FŐELLENSÉG' };
const TASK = { ia: 'TAKARÍTSD FEL A FOLTOKAT', in: 'UGORJ A KASSZÁKRA: ZÁRÁS', it: 'KÉSZÜLÉKEK SORRENDBEN', im: 'GYŰJTSD BE AZ IRATOKAT' };
const HOW = { bm: 'UGORJ A FEJÉRE!', bd: 'UGORJ RÁ, HA PIHEN!', bb: 'CSAK HA NEM LÁNGOL!' };

/* ---------- mentés ---------- */
const save = Object.assign({ unl: 1, best: [], gold: [], hs: [], music: true, sfx: true, flash: !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), name: 'PÉK', run: null, won: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
Snd.set(save.music, save.sfx);

/* ---------- méretezés: egész számú nagyítás, hogy a pixelek élesek maradjanak ---------- */
let VW = 234, VH = 400, SC = 3, dpr = 1, port = true, touch = !!(window.matchMedia && matchMedia('(any-pointer:coarse)').matches), ins = { t: 0, r: 0, b: 0, l: 0 }, bg = null, bgKey = '', padH = 0;
const playing = () => scr === 'play' || scr === 'intro' || scr === 'pause';
function layout() {
  const w = innerWidth, h = innerHeight; dpr = window.devicePixelRatio || 1; port = h > w * 1.05;
  const cs = getComputedStyle(document.getElementById('sa')); const px = k => parseFloat(cs[k]) || 0;
  const s = { t: px('paddingTop'), r: px('paddingRight'), b: px('paddingBottom'), l: px('paddingLeft') };
  const pads = touch && playing(); padH = pads && port ? Math.min(250, Math.max(168, h * .27)) + s.b : 0;
  const dw = Math.round(w * dpr), dh = Math.round((h - padH) * dpr);
  SC = Math.max(1, port ? Math.floor(dw / 226) : Math.floor(Math.min(dh / 212, dw / 360)));
  VW = Math.ceil(dw / SC); VH = Math.ceil(dh / SC);
  if (cv.width !== VW || cv.height !== VH) { cv.width = VW; cv.height = VH; }
  cv.style.width = VW * SC / dpr + 'px'; cv.style.height = VH * SC / dpr + 'px'; X.imageSmoothingEnabled = false;
  const q = dpr / SC; ins = { t: Math.ceil(s.t * q), r: Math.ceil(s.r * q), b: Math.ceil((port && pads ? 0 : s.b) * q), l: Math.ceil(s.l * q) };
  pad.className = pads ? 'on ' + (port ? 'port' : 'land') : ''; pad.style.setProperty('--ph', padH + 'px');
  if (pads) {
    const ph = port ? padH - s.b : h, bw = port ? Math.min((w - 48) * .29, 128) : Math.min(92, h * .24), bh = port ? Math.min(ph - 34, 150) : bw, jw = port ? Math.min((w - 48) * .38, 170) : bw * 1.25;
    const set = (e, l, t, a, b) => { e.style.left = l + 'px'; e.style.top = t + 'px'; e.style.width = a + 'px'; e.style.height = b + 'px'; e._r = [l, t, a, b]; };
    if (port) { const y = (ph - bh) / 2 + 3; set(kl, 14, y, bw, bh); set(kr, 24 + bw, y, bw, bh); set(kj, w - jw - 14, y, jw, bh); pad.style.height = padH + 'px'; }
    else { pad.style.height = h + 'px'; const y = h - bh - 16 - s.b * .5, L = Math.max(14, s.l + 4), r = Math.max(16, s.r + 4); set(kl, L, y, bw, bh); set(kr, L + bw + 12, y, bw, bh); set(kj, w - r - jw, h - jw - 16 - s.b * .5, jw, jw); }
  }
  bgKey = '';
}
const getBg = th => { const k = th + VW + 'x' + VH; if (bgKey !== k) { bg = Bg.build(th, VW, VH); bgKey = k; } return bg; };

/* ---------- rajz-segédek ---------- */
function sp(n, x, y, fl, a) { const r = A[n]; if (!r) return; x = Math.round(x); y = Math.round(y); if (x > VW || y > VH || x + r[2] < 0 || y + r[3] < 0) return; if (a !== undefined) X.globalAlpha = a; if (fl) { X.save(); X.translate(x + r[2], y); X.scale(-1, 1); X.drawImage(img, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); X.restore(); } else X.drawImage(img, r[0], r[1], r[2], r[3], x, y, r[2], r[3]); if (a !== undefined) X.globalAlpha = 1; }
const spc = (n, cx, by, fl, a) => { const r = A[n]; sp(n, cx - r[2] / 2, by - r[3], fl, a); };
const fonts = {};
function font(col) { if (!fonts[col]) { const r = A.font, c = document.createElement('canvas'); c.width = r[2]; c.height = r[3]; const k = c.getContext('2d'); k.drawImage(img, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); k.globalCompositeOperation = 'source-in'; k.fillStyle = col; k.fillRect(0, 0, r[2], r[3]); fonts[col] = c; } return fonts[col]; }
function txt(s, x, y, col, z, al, ol) { /* al: 0 bal, 1 közép, 2 jobb */
  z = z || 1; s = String(s); const w = s.length * 6 * z - z; x = Math.round(al === 1 ? x - w / 2 : al === 2 ? x - w : x); y = Math.round(y);
  const go = (c, dx, dy) => { const f = font(c); for (let i = 0; i < s.length; i++) { const k = FONTCH.indexOf(s[i]); if (k >= 0) X.drawImage(f, k * 6, 0, 5, 10, x + i * 6 * z + dx, y + dy, 5 * z, 10 * z); } };
  if (ol) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1], [0, 2], [1, 2], [-1, 2]]) go(ol, a * (z > 1 ? z * .5 | 0 || 1 : 1), b * (z > 1 ? z * .5 | 0 || 1 : 1)); go(col || COL.wh, 0, 0); return w;
}
function wrap(s, z, mw) { const n = Math.floor((mw || VW - 12) / (6 * z)), o = []; let l = ''; for (const w of s.split(' ')) { if ((l + ' ' + w).trim().length > n && l) { o.push(l); l = w; } else l = (l + ' ' + w).trim(); } if (l) o.push(l); return o; }
function box(x, y, w, h, f, b) { x |= 0; y |= 0; w |= 0; h |= 0; X.fillStyle = COL.ou; X.fillRect(x + 1, y, w - 2, h); X.fillRect(x, y + 1, w, h - 2); X.fillStyle = b || COL.cr; X.fillRect(x + 2, y + 1, w - 4, h - 2); X.fillRect(x + 1, y + 2, w - 2, h - 4); X.fillStyle = f || COL.bx; X.fillRect(x + 2, y + 2, w - 4, h - 4); }
const pad6 = n => String(Math.max(0, n | 0)).padStart(6, '0');

/* ---------- állapotok ---------- */
let scr = 'title', S = null, lv = 0, fr = 0, st = 0, btns = [], focus = 0, kbd = false, parts = [], pops = [], bumps = {}, shake = 0, flash = 0, flashC = '#e01818', banner = null, camX = 0, camY = 0, fakeA = 1, bossCard = 0, bossBar = 0, demo = 0, entry = null, lastRes = null, prevScr = 'title', runScore = 0;
const inp = { l: 0, r: 0, j: 0 }, keys = {}, ptr = new Map();
function go(s) { scr = s; st = 0; focus = 0; ptr.clear(); inp.l = inp.r = inp.j = 0; Object.keys(keys).forEach(k => delete keys[k]); layout(); if (s === 'title' || s === 'select' || s === 'scores' || s === 'opts' || s === 'info' || s === 'final') Snd.song('menu'); }
function startLevel(n, score, o) {
  o = o || {}; lv = n; S = Core.create(LEVELS[n].f(), { score: score || 0, lives: Math.max(3, o.lives || 3), seed: 1 + Math.floor(Math.random() * 2e9), cpi: o.cpi, gold: o.gold });
  parts = []; pops = []; bumps = {}; banner = null; bossCard = 0; shake = flash = 0; fakeA = 1; runScore = score || 0;
  save.run = { lv: n, score: score || 0, cpi: o.cpi === undefined ? -1 : o.cpi, gold: S.gold.slice() }; store();
  go('intro'); camX = Math.max(0, S.h.x - VW * .4); camSnap(); Snd.song(S.theme);
}
function camSnap() { camY = S.h.y - VH * .55; clampCam(); }
function clampCam() { const W = S.w * T; let a = 0, b = W; if (S.ar >= 0 && S.arenas[S.ar].x1 - S.arenas[S.ar].x0 >= VW) { a = S.arenas[S.ar].x0; b = S.arenas[S.ar].x1; } camX = Math.max(a, Math.min(b - VW, camX)); const lo = Math.min(0, H * T - VH); const B = H * T + (touch && !port ? 36 : 0); camY = B <= VH ? B - VH : Math.max(lo, Math.min(B - VH, camY)); }
function qualifies(s) { return s > 0 && (save.hs.length < 10 || s > save.hs[save.hs.length - 1].s); }
function finishRun(next) { const s = S.score; save.run = next.run || null; store(); if (qualifies(s)) { entry = { s, lv: lv + 1, n: (save.name + '   ').slice(0, 3).split(''), i: 0, next: next.scr }; go('entry'); } else go(next.scr); }

/* ---------- események → hang, részecske, felirat ---------- */
function P(x, y, vx, vy, c, l, g, s, k) { if (parts.length < 260) parts.push({ x, y, vx, vy, c, l, m: l, g: g === undefined ? .12 : g, s: s || 2, k }); }
const burst = (x, y, n, cs, v, l) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = (.4 + Math.random()) * v; P(x, y, Math.cos(a) * q, Math.sin(a) * q - 1, cs[i % cs.length], (l || 30) + Math.random() * 12, .1, 1 + (Math.random() * 3 | 0)); } };
const pop = (x, y, s, c) => pops.push({ x, y, s, c: c || COL.wh, t: 0 });
const DUST = { mouse: ['#a9a29a', '#6f6660'], flour: ['#fff', '#ecd3a0'], dough: ['#fff1cf', '#e6bf80'], evil: ['#c4752c', '#7a2a10'], muffin: ['#a45a1c', '#b03a2a'] };
function events() {
  for (const e of S.ev) {
    const [k, a, b, c, d, f] = e;
    switch (k) {
      case 'jump': Snd.play('jump'); for (let i = 0; i < 4; i++) P(a - 5 + i * 3, b, (i - 1.5) * .3, -.2, '#fff1cf', 14, 0); break;
      case 'land': Snd.play('land'); for (let i = 0; i < 6; i++) P(a, b, (i - 2.5) * .5, -.3, '#fff1cf', 14, 0); break;
      case 'item': Snd.play('item'); pop(b, c - 8, d, COL.go); burst(b, c, 6, ['#ffe88a', '#f0a93a'], 1, 16); break;
      case 'gold': Snd.play('gold'); pop(a, b - 10, 'ARANYKENYÉR! +1000', COL.go); burst(a, b, 26, ['#ffd84a', '#fff7e0', '#f0a93a'], 2, 40); break;
      case 'heart': Snd.play('heart'); pop(a, b - 8, '+1 ÉLET', '#ff8a8a'); burst(a, b, 14, ['#d9382c', '#f0a0a0'], 1.4); break;
      case 'bonus': Snd.play('bonus'); pop(a, b - 22, '50 PÉKÁRU: BÓNUSZ!', '#ff8a8a'); break;
      case 'kill': Snd.play('kill'); burst(b, c, 14, DUST[a] || DUST.flour, 1.8); if (f) pop(b, c - 12, '+' + f); parts.push({ x: b, y: c, vx: 0, vy: -2.4, g: .25, l: 46, m: 46, k: a + '0', d }); break;
      case 'bump': Snd.play('bump'); bumps[a + ',' + b] = 8; if (c) { Snd.play('secret'); burst(a * T + 8, b * T + 8, 12, ['#ffe88a', '#fff'], 1.4); } break;
      case 'secret': Snd.play('secret'); pop(S.h.x, S.h.y - 14, 'TITKOS JÁRAT!', COL.go); break;
      case 'hurt': Snd.play('hurt'); shake = 9; burst(a, b, 10, ['#d9382c', '#fcf8e8'], 1.6); pop(a, b - 24, '-' + c + ' HP', '#ff7a5a'); break;
      case 'die': Snd.play('die'); Snd.song(''); break;
      case 'fall': Snd.play(c ? 'splash' : 'fall'); if (c) burst(a, b, 24, S.theme === 'kemence' ? ['#ff7a1c', '#ffe88a'] : ['#8fd0e0', '#fff'], 2.2, 30); break;
      case 'respawn': Snd.play('respawn'); Snd.song(S.theme); camX = S.h.x - VW * .4; camSnap(); break;
      case 'spring': Snd.play('spring'); break;
      case 'crack': Snd.play('crack'); break;
      case 'crumble': Snd.play('crumble'); burst(a, b, 10, ['#e6bf80', '#a8743a'], 1.2); break;
      case 'squeak': Snd.play('squeak'); pop(a, b - 8, '!', '#ff7a5a'); break;
      case 'shoot': Snd.play(Snd.FX['s_' + a] ? 's_' + a : 'shoot'); break;
      case 'puff': Snd.play(c === 'kgep' ? 'kgep' : 'puff'); burst(a, b, c === 'kgep' ? 14 : 6, c === 'ember' ? ['#ff7a1c', '#ffe88a'] : c === 'csepp' ? ['#8ef0dc', '#2f9a86'] : c === 'kgep' ? ['#4a5664', '#9af07a', '#ffd84a'] : ['#fcf8e8', '#a9a29a'], 1.3, 18); if (c === 'kgep') shake = 5; break;
      case 'cp': Snd.play('cp'); pop(a, b - 46, 'MENTVE', COL.gr); burst(a, b - 30, 14, ['#9ad84a', '#fff'], 1.4); save.run = { lv, score: S.score, cpi: S.cpi, gold: S.gold.slice() }; store(); break;
      case 'boss': Snd.song(NAMES[a] && SUB[a] !== 'FŐELLENSÉG' && a[0] === 'i' ? 'inspector' : 'boss'); Snd.play(Snd.FX['boss_' + a] ? 'boss_' + a : 'boss'); bossCard = 130; bossBar = 0; shake = 12; banner = null; break;
      case 'roar': case 'quake': case 'bossjump': Snd.play(k); if (k === 'quake') shake = 8; break;
      case 'bosshit': Snd.play('bosshit'); shake = 10; burst(a, b, 20, ['#ffd84a', '#fff', '#ff7a1c'], 2.4); pop(a, b - 14, '+500', COL.go); break;
      case 'bosskill': Snd.play('bosskill'); Snd.song(S.theme); shake = 20; for (let i = 0; i < 4; i++) burst(b + (i - 1.5) * 14, c, 18, ['#ffd84a', '#fff', '#ff7a1c', '#943902'], 2.8, 50); banner = { l: wrap(a[0] === 'i' ? 'ELLENŐRZÉS TELJESÍTVE!' : 'LEGYŐZTED!', 2), v: '+5000 PONT', c: COL.gr, t: 0, g: 1 }; break;
      case 'warn': Snd.play('warn'); pop(b, c - 8, '!', '#ff7a5a'); break;
      case 'foam': Snd.play('foam'); for (let i = 0; i < 4; i++) P(a, b, c * (1.6 + Math.random() * 1.4), (Math.random() - .5) * .7, i % 2 ? '#fff' : '#c8e4ee', 24, 0, 3); break;
      case 'cough': Snd.play('cough'); pop(a, b - 6, '-4 HP', '#d8d4d0'); break;
      case 'clank': Snd.play('clank'); pop(a, b - 14, 'ELŐBB A FELADAT!', COL.wh); break;
      case 'scrub': Snd.play('scrub'); for (let i = 0; i < 3; i++) P(a + Math.random() * 14 - 7, b, Math.random() - .5, -.8, '#e8fffa', 18, .02, 2); break;
      case 'taskok': Snd.play('taskok'); pop(b, c - 10, { folt: 'TISZTA!', kassza: 'KASSZA ZÁRVA!', olto: 'RENDBEN!', irat: 'IRAT MEGVAN!' }[a], COL.gr); burst(b, c, 12, ['#9ad84a', '#fff'], 1.4); break;
      case 'task': Snd.play('task'); break;
      case 'open': Snd.play('open'); pop(a, b - 16, 'MINDEN RENDBEN?!', COL.go); break;
      case 'event': { const g = b > 0; Snd.play(g ? 'good' : 'bad'); banner = { l: wrap(a, 2), v: (g ? '+' : '-') + Math.abs(b) + ' HP', c: g ? COL.gr : COL.re, t: 0, g }; flash = 26; flashC = g ? '#ffd84a' : '#e01010'; if (!g) shake = 8; break; }
      case 'win': Snd.song(''); Snd.play('win'); for (let i = 0; i < 40; i++) P(S.goal.x + (Math.random() - .5) * 120, S.goal.y - 130 - Math.random() * 60, (Math.random() - .5) * .6, .4, ['#ffd84a', '#d9382c', '#9ad84a', '#fcf8e8'][i & 3], 130, .012, 3); break;
    }
  }
}

/* ---------- a pálya rajza ---------- */
const like = v => v === 1 || v === 7;
function world() {
  const b = getBg(S.theme); const q = shake > 0 ? Math.round((Math.random() - .5) * Math.min(6, shake)) : 0; const cx = Math.round(camX) + q, cy = Math.round(camY) + (shake > 0 ? Math.round((Math.random() - .5) * Math.min(4, shake)) : 0);
  Bg.draw(X, b, cx, cy, VW, VH, fr);
  for (const d of defDeco) { const r = A[d.k]; if (!r) continue; if (d.k === 'lamp') sp('lamp', d.x - cx, d.y - cy - 24); else sp(d.k, d.x - cx, d.y - r[3] - cy + (d.k === 'bush' || d.k === 'tree' ? 1 : 0)); }
  const gx = S.goal.x - cx, gy = S.goal.y - cy; spc('shop', gx, gy + 1); if (S.ar < 0 && Math.abs(S.goal.x - S.h.x) < 260 && S.mode === 'play') { const by = Math.sin(fr / 10) * 3; X.fillStyle = COL.ou; for (let i = 0; i < 6; i++) X.fillRect(gx - 6 + i, gy - 60 + by + i, 13 - i * 2, 1); X.fillStyle = COL.go; for (let i = 0; i < 5; i++) X.fillRect(gx - 5 + i, gy - 60 + by + i, 11 - i * 2, 1); }
  S.cps.forEach((c, i) => sp('flag' + (i <= S.cpi ? 1 : 0), c.x - cx - 4, c.y - cy - 39));
  /* csempék */
  const x0 = Math.floor(cx / T), x1 = Math.ceil((cx + VW) / T), y0 = Math.floor(cy / T), y1 = Math.ceil((cy + VH) / T), th = 't_' + S.theme + '_'; const later = [];
  const liq = S.theme === 'kemence' ? ['#ff9a2c', '#e0501c', '#a82a10'] : S.theme === 'malom' ? ['#9adbe0', '#3f8fa8', '#2a6684'] : ['#4a2614', '#30160a', '#1f0d05'];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (x < 0 || x >= S.w) continue; const v = y >= H ? (tile(S, x, H - 1) === 8 ? 9 : tile(S, x, H - 1)) : tile(S, x, y); if (!v) continue; const px = x * T - cx, py = y * T - cy;
    if (like(v)) {
      const up = y >= H || like(tile(S, x, y - 1)) || (S.indoor && y < 2); const n = up ? th + 'b' + ((x * 7 + y * 13) % 3) : th + 'g' + ((x * 5 + y) % 3);
      const l = y < H && !like(tile(S, x - 1, y)), r = y < H && !like(tile(S, x + 1, y)), d = y < H - 1 && !like(tile(S, x, y + 1));
      const f = () => { sp(n, px, py); X.fillStyle = COL.ou; if (l && x > 0) X.fillRect(px, py, 1, T); if (r) X.fillRect(px + 15, py, 1, T); if (d) X.fillRect(px, py + 15, T, 1); };
      if (v === 7) later.push(f); else f();
    } else if (v === 2) { const l = tile(S, x - 1, y) !== 2, r = tile(S, x + 1, y) !== 2; sp(th + 'p' + (l ? 'l' : r ? 'r' : 'm'), px, py); if (l && r) { X.fillStyle = COL.ou; X.fillRect(px + 15, py + 1, 1, 7); } }
    else if (v === 3) { const r = A.spike; X.drawImage(img, r[0], r[1], r[2], r[3], px, py + 8, 16, 8); }
    else if (v === 4 || v === 5) { const k = bumps[x + ',' + y] || 0; sp(v === 4 ? 'crate' : 'crate0', px, py - (k > 4 ? 8 - k : k)); if (v === 4 && (fr + x * 9) % 90 < 8) { X.fillStyle = '#fff'; X.fillRect(px + 11, py + 3, 2, 2); } }
    else if (v === 6) { if ((fr + x * 31) % 150 < 16) { X.fillStyle = '#fff1b0'; const a = 7 + ((fr >> 2) & 1); X.fillRect(px + a, py + 5, 1, 5); X.fillRect(px + a - 2, py + 7, 5, 1); } }
    else if (v === 9) { X.fillStyle = liq[2]; X.fillRect(px, py, T, T); }
    else if (v === 8) { X.fillStyle = liq[2]; X.fillRect(px, py - 2, T, T + 2); X.fillStyle = liq[1]; X.fillRect(px, py - 4, T, 8); X.fillStyle = liq[0]; for (let i = 0; i < T; i += 2) X.fillRect(px + i, py - 5 + Math.round(Math.sin((x * T + i) / 9 + fr / 12) * 1.4), 2, 2); if (S.theme === 'kemence' && Math.random() < .01) P(x * T + 8, y * T - 6, (Math.random() - .5) * .5, -1.6 - Math.random(), '#ffb03a', 40, .03, 2); }
  }
  for (const p of S.plats) { const sh = p.k === 'c' && p.st > 0 && p.st < 34 ? (fr & 2) - 1 : 0; sp(p.k === 'm' ? 'mp' + p.w / T : 'cracker', p.x - cx + sh, p.y - cy - (p.k === 'm' ? 1 : 0)); }
  for (const s of S.springs) sp('spring' + (s.a > 11 ? 1 : s.a > 3 ? 2 : 0), s.x - cx - 2, s.y - cy - 16);
  for (const j of S.jets) { if (j.f === 2) sp('flame' + ((fr >> 2) % 3), j.x - cx - 1, j.y - cy - 52); else if (j.f === 1 && fr & 4) for (let i = 0; i < 3; i++) { X.fillStyle = '#ffb03a'; X.fillRect(j.x - cx + 4 + i * 3, j.y - cy - 14 - Math.random() * 8, 2, 2); } sp('jet', j.x - cx, j.y - cy - 10); }
  for (const p of S.pins) sp('pin' + ((fr >> 3) & 1), p.x - cx - 1, p.y - cy - 1);
  /* pékáru */
  for (const i of S.it) if (!i.got) { const by = Math.sin(fr / 14 + i.x / 20) * 2, n = i.k === 'heart' ? 'heart' : 'i_' + i.k, r = A[n]; sp(n, i.x - cx - r[2] / 2, i.y - cy - r[3] / 2 + by); if (i.k === 'arany' || (fr + i.x) % 120 < 10) { X.fillStyle = '#fff7d0'; for (let k = 0; k < (i.k === 'arany' ? 5 : 2); k++) { const a = -2.6 + k * .5 + (i.k === 'arany' ? 0 : .8); if (i.k !== 'arany' || (fr >> 4) & 1) X.fillRect(Math.round(i.x - cx + Math.cos(a) * 13), Math.round(i.y - cy + by + Math.sin(a) * 13), 2, 2); } } }
  /* szakmai feladatok */
  const nx = Math.min(...S.tasks.filter(q => !q.done).map(q => q.i), 99);
  for (const q of S.tasks) {
    const px = q.x - cx, py = q.y - cy; if (q.k === 'folt') { if (!q.done) sp('k_folt', px - 1, py - 2, 0, 1 - q.p / 30); }
    else if (q.k === 'kassza') sp(q.done ? 'k_kasszaz' : 'k_kassza', px - 2, py - 1); else if (!q.done) { const by = Math.sin(fr / 12 + q.i) * 2; if (q.k === 'olto') { sp('k_olto', px + 1, py - 4); const on = q.i === nx; box(px + 1, py - 20, 13, 14, on ? COL.br : '#5a4a40', on ? COL.go : '#8a7a70'); txt(q.i + 1, px + 5, py - 20, COL.wh); } else sp('k_irat', px, py + by); }
    if (!q.done && (q.k !== 'olto' || q.i === nx)) { const ax = q.x + q.w / 2 - cx, by = py - (q.k === 'olto' ? 28 : 14) + Math.sin(fr / 8) * 2; X.fillStyle = COL.gr; if (ax < 6 || ax > VW - 6) { const L = ax < 6, ex = L ? 5 : VW - 5, yy = Math.max(70, Math.min(VH - 20, py)); X.fillStyle = COL.ou; for (let i = 0; i < 8; i++) X.fillRect(L ? ex + i - 1 : ex - i, yy - i - 1, 2, i * 2 + 2); X.fillStyle = COL.gr; for (let i = 1; i < 7; i++) X.fillRect(L ? ex + i - 1 : ex - i + 1, yy - i + 1, 1, i * 2 - 2); } else for (let i = 0; i < 4; i++) X.fillRect(Math.round(ax) - 3 + i, Math.round(by) + i, 7 - i * 2, 1); }
  }
  for (const z of S.hz) if (z.k === 'tocsa') sp('h_tocsa', z.x - cx - 2, z.y - cy - 1, 0, z.l < 30 && z.l & 4 ? .35 : 1); else if (z.k === 'arnyek') { X.fillStyle = 'rgba(26,12,3,.55)'; const w = 20 - z.l / 4; X.fillRect(z.x - cx + 9 - w / 2 | 0, z.y - cy - 2, w | 0, 3); if (fr & 4) txt('!', z.x - cx + 7, z.y - cy - 16, COL.re, 1, 0, COL.ou); }
  for (const e of S.en) drawEnemy(e, cx, cy);
  for (const p of S.pr) { const n = { raisin: 'raisin', ember: 'ember', puff: 'puff', csepp: 'p_csepp', nyugta: 'p_nyugta', iv: 'p_iv', kgep: 'p_kgep' }[p.k], r = A[n]; sp(n, p.x + p.s / 2 - r[2] / 2 - cx, p.y + p.s / 2 - r[3] / 2 - cy, (fr >> 3) & 1 && p.k !== 'kgep'); if (p.k === 'ember' && fr & 1) P(p.x + 6, p.y + 6, 0, -.2, '#ff7a1c', 14, 0); }
  hero(cx, cy);
  for (const z of S.hz) if (z.k === 'fust') sp('h_fust', z.x - cx - 2 + Math.sin(fr / 20) * 2, z.y - cy - 2, (fr >> 5) & 1, Math.min(.86, z.l / 60));
  const near = S.inFake ? .25 : 1; fakeA += (near - fakeA) * .15; if (later.length) { X.globalAlpha = fakeA; later.forEach(f => f()); X.globalAlpha = 1; }
  for (const p of parts) { X.globalAlpha = Math.min(1, p.l / 12); if (p.k) { const r = A[p.k]; if (r) { X.save(); X.translate(Math.round(p.x - cx), Math.round(p.y - cy)); X.scale(1, -1); X.drawImage(img, r[0], r[1], r[2], r[3], -r[2] / 2 | 0, -r[3] / 2 | 0, r[2], r[3]); X.restore(); } } else { X.fillStyle = p.c; X.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), p.s, p.s); } } X.globalAlpha = 1;
  for (const p of pops) { const w = String(p.s).length * 3; txt(p.s, Math.max(w + 3, Math.min(VW - w - 3, p.x - cx)), p.y - cy - p.t * .5, p.c, 1, 1, COL.ou); }
}
let defDeco = [];
function drawEnemy(e, cx, cy) {
  const x = e.x + e.w / 2 - cx, y = e.y + e.h - cy; let n, fl = e.d > 0;
  switch (e.k) {
    case 'mouse': n = 'mouse' + ((fr >> (e.a ? 2 : 3)) & 1); break; case 'flour': n = 'flour' + (e.g && e.w8 > 40 ? 1 : 0); break;
    case 'dough': n = 'dough' + ((Math.floor(e.x / 10) % 4 + 4) % 4); fl = 0; break; case 'evil': n = 'evil' + ((fr >> 3) & 1); return spc(n, x, y + 3, fl);
    case 'muffin': n = 'muffin' + (e.t % 130 > 85 && e.t % 130 < 102 ? 1 : (fr >> 5) & 1); fl = 0; break;
    case 'bm': n = e.inv > 40 && fr & 4 ? 'bm0f' : e.st === 'dizzy' || e.st === 'hit' ? 'bm2' : 'bm' + ((fr >> (e.st === 'dash' ? 2 : 3)) & 1); if (e.st === 'dizzy') stars(x, y - 52); break;
    case 'bd': n = e.inv > 40 && fr & 4 ? 'bd0f' : e.st === 'air' ? (e.vy < 1 ? 'bd2' : 'bd0') : e.w8 < 10 || e.st === 'rest' && e.w8 > 60 ? 'bd1' : 'bd0'; fl = 0; break;
    case 'bb': n = e.inv > 40 && fr & 4 ? 'bb0f' : e.hot || (e.st === 'blaze' && fr & 4) ? 'bb2' : 'bb' + ((fr >> 3) & 1); fl = 0; if (e.st === 'tired') stars(x, y - 60); if (e.hot && fr % 3 === 0) P(e.x + Math.random() * e.w, e.y + 10, 0, -1, '#ff9a34', 26, -.02, 3); break;
    default: { fl = e.d < 0; n = e.inv > 40 && fr & 4 ? e.k + 'f' : e.k + (e.st === 'shock' || e.st === 'hit' ? 4 : e.st === 'warn' || e.st === 'intro' && e.w8 > 40 ? 2 : e.st === 'atk' ? (e.k === 'im' && !e.g ? 1 : 3) : e.vx ? (fr >> 3) & 1 : 0); const r = A[n]; const jy = e.st === 'shock' ? (fr >> 2) & 1 : 0; sp(n, fl ? x - (r[2] - 22) : x - 22, y - r[3] + 1 + jy, fl); if (e.st === 'shock') { stars(x, y - 48); const b = Math.sin(fr / 6) * 3; X.fillStyle = COL.gr; for (let i = 0; i < 6; i++) X.fillRect(Math.round(x) - 5 + i, Math.round(y - 64 + b) + i, 11 - i * 2, 1); } return; }
  }
  if (e.k.length === 2 && !e.on2) e.on2 = 1; spc(n, x, y + 1, fl);
}
function stars(x, y) { for (let i = 0; i < 3; i++) { const a = fr / 12 + i * 2.1; X.fillStyle = '#ffe88a'; const px = Math.round(x + Math.cos(a) * 15), py = Math.round(y + Math.sin(a) * 4); X.fillRect(px - 1, py, 3, 1); X.fillRect(px, py - 1, 1, 3); } }
function hero(cx, cy) {
  const h = S.h; if (S.mode === 'fell') return; if (h.inv > 0 && S.mode === 'play' && (fr >> 2) & 1 && h.stun <= 0) return;
  let n; const x = h.x + 6 - cx, y = h.y + h.h - cy;
  if (S.mode === 'dying') n = 'h_hurt'; else if (S.mode === 'win') { if (S.mt < 86) { spc('h_win', x + 4, y + 1); return; } if (S.mt > 118) return; n = 'h_idle0'; X.globalAlpha = Math.max(0, 1 - (S.mt - 90) / 28); }
  else if (h.stun > 0) n = 'h_hurt'; else if (!h.g) n = h.vy < 0 ? 'h_jump' : 'h_fall'; else if (Math.abs(h.vx) > .25) n = 'h_run' + (Math.floor(h.run / 9) & 3); else n = 'h_idle' + ((fr >> 5) & 1);
  const r = A[n]; sp(n, x - (h.d > 0 ? 14 : r[2] - 14), y - r[3] + 3, h.d < 0); X.globalAlpha = 1;
}
/* ---------- HUD ---------- */
let hudR = null;
function hud() {
  const w = Math.min(VW - 6 - ins.l - ins.r, 300), x = port ? (VW - w) / 2 | 0 : ins.l + 4, y = ins.t + 3; box(x, y, w, 31);
  txt('PONT', x + 6, y + 3, COL.mu); txt(pad6(S.score), x + 32, y + 3, COL.wh);
  for (let i = 0; i < 3; i++) sp(i < S.lives ? 'heart' : 'heart0', x + 77 + i * 11, y + 5); for (let i = 0; i < 3; i++) sp(S.gold[i] ? 'hud_arany' : 'hud_arany0', x + 116 + i * 16, y + 5);
  const bw = 100; txt('HP', x + 6, y + 15, S.hp <= 25 && fr & 16 ? COL.re : COL.mu); X.fillStyle = COL.ou; X.fillRect(x + 20, y + 18, bw + 2, 8); X.fillStyle = '#5a1a10'; X.fillRect(x + 21, y + 19, bw, 6); const f = Math.round(S.hp / 100 * bw); X.fillStyle = S.hp > 50 ? '#7fbf3a' : S.hp > 25 ? '#f0a93a' : '#e0341c'; X.fillRect(x + 21, y + 19, f, 6); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(x + 21, y + 19, f, 2); txt(S.hp | 0, x + 127, y + 15, COL.wh);
  sp('i_kifli', x + 148, y + 15); txt(S.items, x + 166, y + 15, COL.wh);
  hudR = { x: x + w - 25, y: y + 4, w: 21, h: 23 }; box(hudR.x, hudR.y, 21, 23, COL.br); X.fillStyle = COL.wh; X.fillRect(hudR.x + 6, hudR.y + 6, 3, 11); X.fillRect(hudR.x + 12, hudR.y + 6, 3, 11);
  const by = y + 34, mid = VW / 2;
  if (S.ar >= 0) {
    const k = S.arenas[S.ar].k, e = S.en.find(q => q.ai === S.ar); if (!e) return; const hp = e.hp === undefined ? 1 : e.hp / e.mh;
    if (bossCard > 0) { /* látványos belépő: a név berobban, alatta feltöltődik az életerőcsík */
      const t = 130 - bossCard, cy = Math.round(Math.max(by + 34, VH * .3)), off = t < 12 ? (12 - t) * 26 : bossCard < 10 ? -(10 - bossCard) * 30 : 0, L = wrap(NAMES[k], 2, VW - 16), hh = 48 + L.length * 22;
      X.fillStyle = 'rgba(26,12,3,.86)'; X.fillRect(0, cy - 20, VW, hh); X.fillStyle = COL.re; for (let i = -1; i < VW / 14; i++) { const a = i * 14 + (fr % 14); X.fillRect(a, cy - 20, 7, 4); X.fillRect(a, cy + hh - 24, 7, 4); }
      txt(k[0] === 'i' ? 'MINIBOSS' : SUB[k], mid + off, cy - 13, COL.go, 1, 1); L.forEach((s, i) => txt(s, mid - off, cy + i * 22, COL.wh, 2, 1, '#7a1a08')); const yy = cy + L.length * 22 + 2, W = Math.min(170, VW - 40), p = Math.min(1, Math.max(0, (t - 14) / 50)); X.fillStyle = COL.cr; X.fillRect(mid - W / 2 - 2, yy, W + 4, 10); X.fillStyle = COL.ou; X.fillRect(mid - W / 2 - 1, yy + 1, W + 2, 8); X.fillStyle = '#e0341c'; X.fillRect(mid - W / 2, yy + 2, W * p, 6); if (k[0] === 'i') txt(SUB[k], mid, yy + 10, COL.cr, 1, 1);
    } else {
      const W = Math.min(200, VW - 12), bx = Math.round(mid - W / 2), insp = k[0] === 'i', open = insp && !e.shield && e.st === 'shock'; bossBar += (hp - bossBar) * .15; box(bx, by, W, 36, COL.bx); txt(NAMES[k], mid, by + 1, COL.go, 1, 1);
      X.fillStyle = COL.ou; X.fillRect(bx + 6, by + 13, W - 12, 7); X.fillStyle = '#5a1a10'; X.fillRect(bx + 7, by + 14, W - 14, 5); X.fillStyle = open ? '#7fbf3a' : '#e0341c'; X.fillRect(bx + 7, by + 14, (W - 14) * bossBar, 5); X.fillStyle = COL.ou; for (let i = 1; i < (e.mh || 3); i++) X.fillRect(Math.round(bx + 7 + (W - 14) * i / e.mh), by + 14, 1, 5);
      const dn = S.tasks.filter(q => q.done).length; txt(insp ? open ? 'MOST UGORJ A FEJÉRE!' : S.tasks.length ? TASK[k] + ' ' + dn + '/' + S.tasks.length : '...' : HOW[k], mid, by + 21, open && fr & 8 ? COL.gr : COL.wh, 1, 1);
    }
  }
  if (banner) { const t = banner.t, z = 2, y0 = Math.round(Math.max(by + (S.ar >= 0 ? 44 : 14), VH * .24)), hh = banner.l.length * 21 + 42, k = t < 8 ? t / 8 : 1; X.fillStyle = banner.g ? 'rgba(38,60,14,.82)' : 'rgba(90,8,4,.82)'; X.fillRect(0, y0 - 6 + hh * (1 - k) / 2, VW, hh * k); if (k === 1) { X.fillStyle = banner.c; X.fillRect(0, y0 - 6, VW, 2); X.fillRect(0, y0 + hh - 8, VW, 2); banner.l.forEach((s, i) => txt(s, mid, y0 + i * 21, COL.wh, z, 1, COL.ou)); txt(banner.v, mid, y0 + banner.l.length * 21 + 1, banner.c, 3, 1, COL.ou); } }
}
/* ---------- menük ---------- */
function btn(s, x, y, w, h, f, o) { o = o || {}; const i = btns.length, on = kbd && focus === i, dn = o.dis; btns.push({ x, y, w, h, f, dis: dn }); box(x, y, w, h, dn ? '#4a3428' : on ? '#c4622a' : o.hot ? COL.br : '#5a2608', on ? COL.go : dn ? '#8a7058' : COL.cr); X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x + 2, y + 2, w - 4, 3); txt(s, x + w / 2, y + h / 2 - 6, dn ? '#a08a74' : COL.wh, 1, 1); }
function scene() { /* menü-dioráma a csatolt kép mintájára */
  const b = getBg('falu'); Bg.draw(X, b, demo * .25, 272 - VH, VW, VH, fr); const g = VH - 34 - ins.b, o = VW > 300 ? VW * .5 - 60 : VW * .5 - 105;
  sp('tree', o - 26, g - 53); sp('shop', o + 8, g - A.shop[3] + 1); sp('oven', o + 106, g - 32); sp('sacks', o + 142, g - 20); sp('bush', o - 4, g - 18); sp('tree', o + 172, g - 53); if (VW > 330) { sp('bush', o - 80, g - 18); sp('tree', o - 130, g - 53); sp('bush', o + 215, g - 18); }
  if (fr % 26 === 0) parts.push({ x: o + 28, y: g - 130, vx: .25, vy: -.35, g: 0, l: 90, m: 90, s: 5, c: '#fff1cf' });
  for (let x = -((demo | 0) % 1); x < VW; x += T) { sp('t_falu_g' + ((x / T | 0) * 5 % 3), x, g); for (let y = g + T; y < VH; y += T) sp('t_falu_b' + (((x / T | 0) * 7 + y) % 3), x, y); }
  for (const p of parts) { X.globalAlpha = Math.min(.8, p.l / 60); X.fillStyle = p.c; const s = 4 + (p.m - p.l) / 14 | 0; X.fillRect(p.x | 0, p.y | 0, s, s); X.fillRect((p.x | 0) + 1, (p.y | 0) - 1, s - 2, s + 2); } X.globalAlpha = 1;
  const W = VW + 180, x = (fr * .8) % W - 60; sp('mouse' + ((fr >> 2) & 1), x - 52, g - 18, 1); sp('h_tray' + ((fr >> 3) & 3), x, g - 35);
}
function logo(cx, y) { sp('logobg', cx - 75, y); sp('logo', cx - 64, y + 10); }
function panel(title, h) { X.fillStyle = 'rgba(43,20,10,.72)'; X.fillRect(0, 0, VW, VH); const w = Math.min(VW - 10 - ins.l - ins.r, 300); h = Math.min(h, VH - ins.t - ins.b - 8); const x = (VW - w) / 2 | 0, y = Math.max(ins.t + 4, (VH - h) / 2 | 0); box(x, y, w, h); txt(title, VW / 2, y + 5, COL.go, 2, 1, COL.ou); return { x, y, w, h, y2: y + h }; }
let deferred = null; const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; }); window.addEventListener('appinstalled', () => { deferred = null; });
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
function doInstall() { if (deferred) { const d = deferred; deferred = null; d.prompt(); } else go('install'); }
function dl() { const a = document.createElement('a'); a.href = ZIP; a.download = ZIP; document.body.appendChild(a); a.click(); a.remove(); }
const SCREENS = {
  title() {
    scene(); const land = !port, cx = land ? VW * .27 | 0 : VW / 2 | 0, ly = land ? Math.max(4, VH * .06 | 0) : ins.t + Math.max(6, VH * .035 | 0); logo(cx, ly); txt('BAKERY', cx, ly + 86, COL.wh, 2, 1, COL.ou); txt('ADVENTURE', cx, ly + 106, COL.go, 2, 1, COL.ou);
    const L = [], r = save.run; if (r && (r.lv > 0 || r.cpi >= 0)) L.push(['FOLYTATÁS: ' + (r.lv + 1) + '. PÁLYA', () => startLevel(r.lv, r.score, r), 1]); L.push(['ÚJ JÁTÉK', () => startLevel(0, 0), !L.length]); L.push(['PÁLYAVÁLASZTÓ', () => go('select')], ['REKORDLISTA', () => go('scores')], ['BEÁLLÍTÁSOK', () => go('opts')], ['SEGÍTSÉG', () => go('info')]); if (!standalone()) L.push(['TELEPÍTÉS TELEFONRA', doInstall]);
    const bh = land ? Math.min(28, (VH - 14) / L.length - 3 | 0) : Math.min(28, Math.max(22, (VH - ly - 134 - 96) / L.length - 3 | 0)), w = Math.min(172, VW - 40), x = land ? Math.min(VW - w - 12 - ins.r, VW * .56 | 0) : (VW - w) / 2 | 0; let y = land ? (VH - L.length * (bh + 3)) / 2 | 0 : ly + 132; for (const [s, f, h] of L) { btn(s, x, y, w, bh, f, { hot: h }); y += bh + 3; }
  },
  select() {
    scene(); const land = !port, p = panel('PÁLYÁK', land ? 210 : 330), n = LEVELS.length, c = land ? 2 : 1, bw = (p.w - 12 - (c - 1) * 4) / c | 0, rows = Math.ceil(n / c), top = p.y + 28, bh = Math.min(44, (p.h - 28 - 34) / rows - 3 | 0);
    LEVELS.forEach((l, i) => { const x = p.x + 6 + (i % c) * (bw + 4), y = top + (i / c | 0) * (bh + 3), un = i < save.unl; btn('', x, y, bw, bh, () => startLevel(i, 0), { dis: !un }); const g = save.gold[i] || [0, 0, 0]; txt((i + 1) + '. ' + (un ? l.n : 'ZÁRVA'), x + 6, y + 3, un ? COL.wh : '#a08a74'); if (un) { for (let k = 0; k < 3; k++) sp(g[k] ? 'hud_arany' : 'hud_arany0', x + 6 + k * 15, y + bh - 14); txt(save.best[i] ? pad6(save.best[i]) : '------', x + bw - 6, y + bh - 15, COL.go, 1, 2); } });
    btn('VISSZA', p.x + 6, p.y2 - 30, p.w - 12, 25, () => go('title'));
  },
  scores() {
    scene(); const p = panel('REKORDOK', 236), top = p.y + 28, rh = Math.min(16, (p.h - 28 - 36) / 10); if (!save.hs.length) { txt('MÉG NINCS REKORD.', VW / 2, top + 40, COL.wh, 1, 1); txt('LEGYÉL TE AZ ELSŐ!', VW / 2, top + 54, COL.go, 1, 1); }
    save.hs.forEach((h, i) => { const y = top + i * rh, c = i === 0 ? COL.go : COL.wh; txt((i + 1) + '.', p.x + 26, y, c, 1, 2); txt(h.n, p.x + 34, y, c); txt(h.l > LEVELS.length ? 'BAJNOK' : h.l + '. PÁLYA', VW / 2 + 6, y, COL.mu, 1, 1); txt(pad6(h.s), p.x + p.w - 10, y, c, 1, 2); }); btn('VISSZA', p.x + 6, p.y2 - 30, p.w - 12, 25, () => go('title'));
  },
  opts() {
    prevScr === 'pause' && S ? world() : scene(); const p = panel('BEÁLLÍTÁSOK', 178); let y = p.y + 32; const o = (s, k, f) => { btn(s + ': ' + (save[k] ? 'BE' : 'KI'), p.x + 8, y, p.w - 16, 27, () => { save[k] = !save[k]; store(); Snd.set(save.music, save.sfx); }, { hot: save[k] }); y += 31; }; o('ZENE', 'music'); o('HANGEFFEKTEK', 'sfx'); o('PIROS VILLANÁS', 'flash'); y += 6;
    btn('VISSZA', p.x + 8, Math.min(y, p.y2 - 32), p.w - 16, 27, back);
  },
  info() {
    scene(); const p = panel('SEGÍTSÉG', port ? 380 : 212), L = ['* MOZGÁS: BAL ÉS JOBB GOMB, UGRÁS: JOBB OLDALI NAGY GOMB. TARTSD NYOMVA A MAGASABB UGRÁSHOZ!', '* GÉPEN: NYILAK VAGY A/D, UGRÁS: SZÓKÖZ, SZÜNET: ESC.', '* AZ ELLENFELEKET UGORD ÁT, VAGY UGORJ A FEJÜKRE.', '* AZ ELLENŐRNÉL ELŐBB A FELADATOT TELJESÍTSD, UTÁNA UGORJ A FEJÉRE.', '* PÉKÁRU: +1 HP. SZÍV: +1 ÉLET. PÁLYÁNKÉNT 3 ARANYKENYÉR REJTŐZIK.']; if (port) L.push('* AZ ÜZLETI ESEMÉNYEK CSÖKKENTIK VAGY FELTÖLTIK A HP-T.', '* MINDEN AUTOMATIKUSAN MENTŐDIK.'); let y = p.y + 27; for (const s of L) for (const l of wrap(s, 1, p.w - 14)) { txt(l, p.x + 7, y, l[0] === '*' ? COL.wh : COL.cr); y += 11; }
    const w = (p.w - 16) / 2 | 0; btn('ZIP LETÖLTÉS', p.x + 6, p.y2 - 30, w, 25, dl); btn('VISSZA', p.x + 10 + w, p.y2 - 30, w, 25, () => go('title')); if (port) txt('V' + VERSION, VW / 2, p.y2 - 44, COL.mu, 1, 1);
  },
  install() {
    scene(); const p = panel('TELEPÍTÉS', port ? 250 : 200), L = isIOS ? ['1. NYISD MEG EZT AZ OLDALT A SAFARIBAN.', '2. KOPPINTS A MEGOSZTÁS GOMBRA (NÉGYZET, FELFELÉ NYÍLLAL).', '3. VÁLASZD: "FŐKÉPERNYŐHÖZ ADÁS", MAJD "HOZZÁADÁS".'] : ['1. NYISD MEG A BÖNGÉSZŐ MENÜJÉT (HÁROM PONT).', '2. VÁLASZD: "TELEPÍTÉS" VAGY "HOZZÁADÁS A KEZDŐKÉPERNYŐHÖZ".', '3. ERŐSÍTSD MEG.']; L.push('EZUTÁN INTERNET NÉLKÜL IS MŰKÖDIK!'); let y = p.y + 32; L.forEach((s, i) => { for (const l of wrap(s.replace(/"/g, "'"), 1, p.w - 16)) { txt(l, p.x + 8, y, i === 3 ? COL.go : COL.wh); y += 12; } y += 6; }); btn('VISSZA', p.x + 6, p.y2 - 30, p.w - 12, 25, () => go('title'));
  },
  intro() { world(); hud(); const y = VH * .36 | 0, L = wrap(LEVELS[lv].n, 2, VW - 16); X.fillStyle = 'rgba(26,12,3,.85)'; X.fillRect(0, y - 20, VW, 44 + L.length * 21); X.fillStyle = COL.cr; X.fillRect(0, y - 18, VW, 1); X.fillRect(0, y + 21 + L.length * 21, VW, 1); txt((lv + 1) + '. PÁLYA', VW / 2, y - 14, COL.go, 1, 1); L.forEach((s, i) => txt(s, VW / 2, y + i * 21, COL.wh, 2, 1, COL.br)); txt(LEVELS[lv].s, VW / 2, y + L.length * 21 + 4, COL.cr, 1, 1); if (st > 110) go('play'); },
  play() { world(); hud(); if (flash > 0 && save.flash) { X.globalAlpha = .5 * flash / 26; X.fillStyle = flashC; X.fillRect(0, 0, VW, VH); X.globalAlpha = 1; } if (lv === 0 && S.t < 420 && S.t > 20 && !banner && S.ar < 0 && S.cpi < 0) { const s = touch ? ['NYILAK: FUTÁS', 'NAGY GOMB: UGRÁS'] : ['NYILAK: FUTÁS', 'SZÓKÖZ: UGRÁS']; s.forEach((q, i) => txt(q, VW / 2, VH * .3 + i * 13, COL.wh, 1, 1, COL.ou)); } },
  pause() { world(); const p = panel('SZÜNET', 184); let y = p.y + 32; const b = (s, f, h) => { btn(s, p.x + 8, y, p.w - 16, 27, f, { hot: h }); y += 31; }; b('FOLYTATÁS', () => go('play'), 1); b('PÁLYA ÚJRAKEZDÉSE', () => startLevel(lv, runScore)); b('BEÁLLÍTÁSOK', () => { prevScr = 'pause'; go('opts'); }); b('FŐMENÜ', () => go('title')); },
  clear() {
    world(); const p = panel('PÁLYA KÉSZ!', 214), r = lastRes; let y = p.y + 30; const row = (a, b, c) => { txt(a, p.x + 10, y, COL.cr); txt(b, p.x + p.w - 10, y, c || COL.wh, 1, 2); y += 14; }; row('PÉKÁRU', r.items + '/' + r.total); row('ÉLET BÓNUSZ', '+' + r.lb); row('IDŐ BÓNUSZ', '+' + r.tb); row('ÖSSZPONT', pad6(r.score), COL.go); if (r.rec) { if (fr & 16) txt('ÚJ PÁLYAREKORD!', VW / 2, y, COL.gr, 1, 1); } y += 14; for (let i = 0; i < 3; i++) { const g = r.gold[i]; sp(g ? 'i_arany' : 'hud_arany0', VW / 2 - 40 + i * 28 + (g ? 0 : 4), y + (g ? Math.sin(fr / 10 + i) * 2 : 3)); }
    if (st > 25) btn(lv + 1 < LEVELS.length ? 'KÖVETKEZŐ PÁLYA' : 'TOVÁBB', p.x + 8, p.y2 - 62, p.w - 16, 27, () => { if (lv + 1 < LEVELS.length) startLevel(lv + 1, r.score); else { lv = LEVELS.length; finishRun({ scr: 'final' }); } }, { hot: 1 }), btn('FŐMENÜ', p.x + 8, p.y2 - 32, p.w - 16, 27, () => go('title'));
  },
  over() { X.fillStyle = COL.dk; X.fillRect(0, 0, VW, VH); const y = VH * .16 | 0; txt('JÁTÉK', VW / 2, y, COL.re, 4, 1, COL.ou); txt('VÉGE', VW / 2, y + 42, COL.re, 4, 1, COL.ou); spc('h_hurt', VW / 2, y + 128); spc('i_kenyer', VW / 2 + 30, y + 126); txt('PONTSZÁM: ' + pad6(S.score), VW / 2, y + 134, COL.go, 1, 1); const w = Math.min(180, VW - 30), x = (VW - w) / 2 | 0; let q = Math.min(y + 154, VH - 64 - ins.b); btn('ÚJRA EZT A PÁLYÁT', x, q, w, 27, () => startLevel(Math.min(lv, LEVELS.length - 1), 0), { hot: 1 }); btn('FŐMENÜ', x, q + 31, w, 27, () => go('title')); },
  entry() {
    X.fillStyle = COL.dk; X.fillRect(0, 0, VW, VH); const cx = VW / 2, y = port ? VH * .16 | 0 : 8; txt('ÚJ REKORD!', cx, y, COL.go, 2, 1, COL.ou); txt(pad6(entry.s) + ' PONT', cx, y + 24, COL.wh, 1, 1); txt('ÍRD BE A NEVED:', cx, y + 38, COL.cr, 1, 1); const ab = 'AÁBCDEÉFGHIÍJKLMNOÓÖŐPQRSTUÚÜŰVWXYZ0123456789 ', ch = (i, d) => { entry.n[i] = ab[(ab.indexOf(entry.n[i]) + d + ab.length) % ab.length]; Snd.play('ui'); };
    for (let i = 0; i < 3; i++) { const x = cx - 78 + i * 54; btn('+', x, y + 54, 48, 26, () => ch(i, 1)); box(x, y + 83, 48, 40, COL.bx, COL.go); txt(entry.n[i], x + 25, y + 87, COL.wh, 3, 1); btn('-', x, y + 126, 48, 26, () => ch(i, -1)); } btn('MENTÉS', cx - 78, y + 160, 156, 28, () => { const n = entry.n.join('').trim() || 'PÉK'; save.name = n; save.hs.push({ n, s: entry.s, l: entry.lv }); save.hs.sort((a, b) => b.s - a.s); save.hs.length = Math.min(10, save.hs.length); store(); go(entry.next); }, { hot: 1 });
  },
  final() { scene(); X.fillStyle = 'rgba(43,20,10,.45)'; X.fillRect(0, 0, VW, VH); const y = ins.t + (port ? VH * .08 : 8) | 0; logo(VW / 2, y); txt('GRATULÁLUNK!', VW / 2, y + 92, COL.go, 2, 1, COL.ou); ['MEGMENTETTED A PÉKSÉGET!', 'FRISS A KENYÉR, RENDBEN A PAPÍR,', 'ELÉGEDETT AZ ELLENŐR.'].forEach((s, i) => txt(s, VW / 2, y + 116 + i * 13, COL.wh, 1, 1, COL.ou)); if (fr % 8 === 0) parts.push({ x: Math.random() * VW, y: 0, vx: 0, vy: .8, g: 0, l: 200, m: 200, c: ['#ffd84a', '#d9382c', '#9ad84a'][fr / 8 % 3 | 0] }); btn('FŐMENÜ', (VW - 160) / 2 | 0, Math.min(VH - 34, y + 164), 160, 28, () => go('title'), { hot: 1 }); }
};
function back() { if (scr === 'opts' && prevScr === 'pause' && S) { prevScr = 'title'; go('pause'); } else go('title'); }

/* ---------- egy lépés ---------- */
function tick() {
  fr++; st++; demo += .5; if (shake > 0) shake--; if (flash > 0) flash--; for (const k in bumps) if (--bumps[k] <= 0) delete bumps[k];
  for (const p of parts) { p.l--; p.vy += p.g || 0; p.x += p.vx; p.y += p.vy; } parts = parts.filter(p => p.l > 0); for (const p of pops) p.t++; pops = pops.filter(p => p.t < 55);
  if (scr !== 'play') return;
  if (banner && ++banner.t > 125) banner = null; if (bossCard > 0) bossCard--;
  const I = { l: inp.l || keys.l, r: inp.r || keys.r, j: inp.j || keys.j }; Core.step(S, I); events();
  const h = S.h; const tx = h.x - VW * .5 + 6 + h.d * VW * .12 + h.vx * 8, ty = h.y - VH * .52; camX += (tx - camX) * .085; camY += (ty - camY) * .1; clampCam();
  if (S.over) { Snd.play('over'); const c = S.cpi; finishRun({ scr: 'over', run: null }); }
  else if (S.won) {
    const b = save.best[lv] || 0, got = S.score - runScore; lastRes = { items: S.items, total: S.total, lb: S.lifeBonus, tb: S.timeBonus, score: S.score, gold: S.gold.slice(), rec: got > b }; if (got > b) save.best[lv] = got; const g = save.gold[lv] || [0, 0, 0]; save.gold[lv] = g.map((v, i) => v || S.gold[i] ? 1 : 0); save.unl = Math.max(save.unl, Math.min(LEVELS.length, lv + 2)); save.run = lv + 1 < LEVELS.length ? { lv: lv + 1, score: S.score, cpi: -1 } : null; if (lv + 1 >= LEVELS.length) save.won = 1; store(); go('clear');
  }
}
let lt = 0, acc = 0; const STEP = 1000 / 60;
function draw() { btns = []; X.imageSmoothingEnabled = false; const s = scr; if (S && playing()) defDeco = decoOf(lv); SCREENS[s](); }
const dc = {}; function decoOf(n) { return dc[n] || (dc[n] = LEVELS[Math.min(n, 5)].f().deco); }
function loop(t) { requestAnimationFrame(loop); let d = t - lt; lt = t; if (d > 250) d = STEP; if (Math.abs(d - STEP) < 2.5) d = STEP; acc += d; let n = 0; while (acc >= STEP - .01 && n < 5) { tick(); acc -= STEP; n++; } if (n === 5) acc = 0; if (n) draw(); }

/* ---------- irányítás ---------- */
function pads() { let l = 0, r = 0, j = 0; for (const [, p] of ptr) { if (p.x > innerWidth * .56) j = 1; else { const a = kl._r, b = kr._r; if (!a) continue; if (p.x < (a[0] + a[2] + b[0]) / 2) l = 1; else r = 1; } } if (j && !inp.j && navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} inp.l = l; inp.r = r; inp.j = j; kl.classList.toggle('d', !!l); kr.classList.toggle('d', !!r); kj.classList.toggle('d', !!j); }
const logic = e => { const q = dpr / SC; return [e.clientX * q, e.clientY * q]; };
const inR = (r, x, y, m) => r && x >= r.x - m && x <= r.x + r.w + m && y >= r.y - m && y <= r.y + r.h + m;
function down(e) {
  Snd.unlock(); kbd = false; if (e.pointerType === 'touch' && !touch) { touch = true; layout(); }
  if (scr === 'play') { const [x, y] = logic(e); if (inR(hudR, x, y, 9)) { e.preventDefault(); Snd.play('ui'); go('pause'); eat = performance.now(); return; } if (touch) { const minY = port ? innerHeight - padH - 30 : innerHeight * .3; if (e.clientY > minY) { ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); pads(); } } }
}
let eat = 0;
addEventListener('pointerdown', down);
addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (p) { p.x = e.clientX; p.y = e.clientY; pads(); } });
const up = e => { Snd.unlock(); if (ptr.delete(e.pointerId)) pads(); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('touchend', () => Snd.unlock(), { passive: true });
document.addEventListener('touchstart', e => { if (scr === 'play') e.preventDefault(); }, { passive: false }); document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
for (const n of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart']) document.addEventListener(n, e => e.preventDefault());
addEventListener('click', e => { Snd.unlock(); if (performance.now() - eat < 350) return; if (scr === 'intro') { if (st > 15) go('play'); return; } if (scr === 'play') return; const [x, y] = logic(e); for (const b of btns) if (!b.dis && inR(b, x, y, 1)) { Snd.play('uiok'); eat = performance.now() - 200; b.f(); break; } });
const KM = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'j', KeyW: 'j', Space: 'j', KeyK: 'j', KeyZ: 'j' };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; Snd.unlock(); const k = e.code; if (KM[k] || k === 'ArrowDown' || k === 'Enter') e.preventDefault();
  if (scr === 'play') { if ((k === 'Escape' || k === 'KeyP') && !e.repeat) return go('pause'); if (KM[k]) keys[KM[k]] = 1; return; } if (e.repeat && k !== 'ArrowDown' && k !== 'ArrowUp') return;
  if (scr === 'intro') { if (st > 15) go('play'); return; }
  if (k === 'Escape') { if (scr === 'pause') go('play'); else if (scr !== 'title' && scr !== 'entry' && scr !== 'clear') back(); return; }
  const n = btns.length; if (!n) return; const mv = d => { if (!kbd) { kbd = true; } else do focus = (focus + d + n) % n; while (btns[focus].dis); Snd.play('ui'); };
  if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'Tab') { e.preventDefault(); mv(1); } else if (k === 'ArrowUp' || k === 'ArrowLeft') mv(-1); else if (k === 'Enter' || k === 'Space') { kbd = true; const b = btns[Math.min(focus, n - 1)]; if (b && !b.dis) { Snd.play('uiok'); const f = focus; const s = scr; b.f(); if (scr === s) focus = f; } }
});
addEventListener('keyup', e => { if (KM[e.code]) keys[KM[e.code]] = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (scr === 'play') go('pause'); Snd.hide(true); } else Snd.hide(false); });
addEventListener('blur', () => { ptr.clear(); inp.l = inp.r = inp.j = 0; delete keys.l; delete keys.r; delete keys.j; });
addEventListener('resize', () => { layout(); if (S && playing()) camSnap(); }); addEventListener('orientationchange', () => setTimeout(layout, 250));

/* ---------- offline működés ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => { navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => { if (navigator.onLine && r.active) r.active.postMessage('ellenoriz'); }).catch(() => {}); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

img.onload = () => { layout(); go('title'); requestAnimationFrame(t => { lt = t; loop(t); }); };
img.src = 'atlas.png';
window.__game = { get scr() { return scr; }, get S() { return S; }, get btns() { return btns; }, get size() { return { VW, VH, SC, dpr, port, padH, ins }; }, save, startLevel, go, tick, draw, inp, set lvl(v) { lv = v; }, get lvl() { return lv; }, get parts() { return parts.length; } };
})();
