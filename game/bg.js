/* Hátterek: naplemente, búzamező, malom, pince, háztetők, tűzkemence – mind futás közben rajzolt pixelgrafika. */
(function (G) {
'use strict';
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return [c, c.getContext('2d')]; };
let sd = 1; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const TH = {
  falu: { sky: ['#dd8f7c', '#e8a07c', '#f2b272', '#f9c878', '#ffdf94'], sun: '#ffe47a', far: '#b0736e', mid: '#8a5058', near: '#5f6a34', cl: ['#fff1cf', '#f7cfa0'], st: 'church' },
  mezo: { sky: ['#86bccb', '#a9cfc6', '#d3dfb8', '#f3e2a6', '#ffe9a4'], sun: '#fff3b8', far: '#b7a56a', mid: '#a8842e', near: '#d9a63a', cl: ['#ffffff', '#e9e6cf'], st: 'mill' },
  malom: { sky: ['#4a4670', '#7d5c82', '#b9758a', '#e79a86', '#f9c48a'], sun: '#ffd48a', far: '#6b5478', mid: '#4b3d5e', near: '#355043', cl: ['#f3c6b0', '#b9858e'], st: 'mill' },
  teto: { sky: ['#14163a', '#221f4d', '#39305f', '#5a4270', '#8a5a74'], sun: 0, far: '#3a2f58', mid: '#2a2145', near: '#1d1733', cl: ['#5d4c78', '#43365f'], st: 'roofs' },
  pince: { wall: ['#4a3020', '#3c2618', '#2b1a10'], in: '#1d110a' },
  kemence: { wall: ['#4a2a26', '#38201e', '#281616'], in: '#140a0a', hot: 1 }
};
function hills(c, w, h, base, amp, col, s, k) { sd = s; const p = [R() * 6, R() * 6, R() * 6]; c.fillStyle = col; const ys = []; for (let x = 0; x < w; x++) { const a = x / w * Math.PI * 2; const y = Math.round(base - amp * (.5 * Math.sin(a * k + p[0]) + .3 * Math.sin(a * (k * 2 + 1) + p[1]) + .12 * Math.sin(a * 7 + p[2]))); ys.push(y); c.fillRect(x, y, 1, h - y); } return ys; }
function church(c, x, y, col, lit) { c.fillStyle = col; const r = (a, b, w, h) => c.fillRect(x + a, y + b, w, h); r(0, -26, 6, 30); r(1, -31, 4, 5); r(2, -36, 2, 5); r(-14, -12, 14, 16); r(-12, -15, 10, 3); r(6, -9, 12, 13); r(20, -7, 9, 10); r(22, -10, 5, 3); r(-26, -6, 10, 10); r(-24, -9, 6, 3); if (lit) { c.fillStyle = lit; r(2, -20, 2, 3); r(-10, -7, 2, 2); r(-5, -7, 2, 2); r(10, -4, 2, 2); r(-22, -2, 2, 2); } }
function mill(c, x, y, col) { c.fillStyle = col; for (let i = 0; i < 26; i++) c.fillRect(x - 5 - (i >> 2), y - 26 + i, 10 + (i >> 1), 1); c.fillRect(x - 4, y - 31, 8, 5); c.strokeStyle = col; c.lineWidth = 2; for (let k = 0; k < 4; k++) { const a = .5 + k * Math.PI / 2; for (let r = 0; r < 20; r++) { c.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y - 27 + Math.sin(a) * r), 2, 2); if (r > 6 && r % 3) c.fillRect(Math.round(x + Math.cos(a) * r - Math.sin(a) * 3), Math.round(y - 27 + Math.sin(a) * r + Math.cos(a) * 3), 2, 1); } } }
function build(theme, VW, VH) {
  const t = TH[theme], o = { t, theme };
  if (t.wall) {
    const [w, c] = mk(256, 272); c.fillStyle = t.wall[1]; c.fillRect(0, 0, 256, 272); sd = 11;
    for (let y = 0; y < 272; y += 8) for (let x = -8; x < 256; x += 16) { const X = x + (y / 8 % 2) * 8; c.fillStyle = t.wall[Math.floor(R() * 3)]; c.fillRect(X, y, 15, 7); if (X < 0) c.fillRect(X + 256, y, 15, 7); }
    for (const ax of [30, 158]) {
      c.fillStyle = t.in; for (let i = 0; i < 80; i++) { const q = i < 32 ? Math.sqrt(1024 - (32 - i) * (32 - i)) : 32; c.fillRect(ax + 34 - q, 120 + i, q * 2, 1); } c.fillRect(ax + 2, 200, 64, 72);
      c.fillStyle = t.wall[0]; for (let a = 0; a <= 16; a++) { const g = Math.PI * (1 + a / 16); c.fillRect(Math.round(ax + 34 + Math.cos(g) * 36) - 3, Math.round(152 + Math.sin(g) * 36) - 3, 6, 6); }
      if (t.hot) { for (let k = 0; k < 26; k++) { c.fillStyle = ['#5a1a0c', '#8c2c10', '#c4501a', '#ff9a34'][k >> 3] || '#ff9a34'; const h2 = 60 - k * 2; for (let x = 0; x < 60 - k * 2; x += 2) { const hh = h2 * (.6 + .4 * Math.sin(x * .7 + k)); c.fillRect(ax + 4 + k + x, 268 - hh, 2, hh); } } }
      else for (let q = 0; q < 2; q++) { const bx = ax + 8 + q * 28, by = 196; c.fillStyle = '#5a3418'; c.fillRect(bx, by, 24, 30); c.fillStyle = '#74441f'; c.fillRect(bx + 4, by, 6, 30); c.fillRect(bx + 14, by, 5, 30); c.fillStyle = '#1a0c03'; c.fillRect(bx, by + 6, 24, 2); c.fillRect(bx, by + 22, 24, 2); }
    }
    o.wall = w; return o;
  }
  const [s, c] = mk(VW, VH), n = t.sky.length, hz = VH * .78;
  for (let y = 0; y < VH; y++) { const f = Math.min(.999, y / hz) * n, i = Math.floor(f), fr = f - i; c.fillStyle = t.sky[i]; c.fillRect(0, y, VW, 1); if (i < n - 1 && fr > .5) { c.fillStyle = t.sky[i + 1]; const st = fr > .85 ? 2 : fr > .68 ? 4 : 8; if (y % 2 === 0 || st === 2) for (let x = (y & 2) ? st / 2 : 0; x < VW; x += st) c.fillRect(x, y, st === 2 ? 1 : 2, 1); } }
  if (theme === 'teto') { sd = 5; for (let i = 0; i < 70; i++) { c.fillStyle = ['#fff7e0', '#c9b8e0', '#8a7ab0'][Math.floor(R() * 3)]; c.fillRect(R() * VW | 0, R() * VH * .6 | 0, 1, 1); } disc(c, VW * .74 | 0, VH * .24 | 0, 17, '#fff1cf'); disc(c, (VW * .74 | 0) - 5, (VH * .24 | 0) - 3, 4, '#e6d3a8'); disc(c, (VW * .74 | 0) + 6, (VH * .24 | 0) + 5, 3, '#e6d3a8'); }
  else { const x = VW * .45 | 0, y = VH * .56 | 0; disc(c, x, y, 25, t.sky[4]); disc(c, x, y, 20, t.sun); }
  o.sky = s;
  const W = 512, H = 150; const f = mk(W, H); let ys = hills(f[1], W, H, 74, 26, t.far, 21, 2);
  if (t.st === 'church') church(f[1], 170, ys[170] + 3, '#94585c'); if (t.st === 'mill') { mill(f[1], 120, ys[120] + 3, t.mid); mill(f[1], 360, ys[360] + 3, t.mid); } if (t.st === 'roofs') { sd = 8; for (let x = 0; x < W; x += 34) { const h = 40 + R() * 40 | 0; f[1].fillStyle = t.far; f[1].fillRect(x, H - h - 20, 30, h + 20); for (let i = 0; i < 12; i++) f[1].fillRect(x + i, H - h - 20 - i, 30 - i * 2, 1); f[1].fillStyle = '#f0b45a'; if (R() < .7) f[1].fillRect(x + 7, H - h - 10, 3, 4); if (R() < .5) f[1].fillRect(x + 19, H - h - 2, 3, 4); } church(f[1], 250, 60, '#332950', '#f0b45a'); }
  o.far = f[0];
  const m = mk(W, H); ys = hills(m[1], W, H, 96, 20, t.mid, 77, 3); sd = 9;
  if (theme === 'mezo') { for (let x = 0; x < W; x += 3) { m[1].fillStyle = R() < .5 ? '#c99a34' : '#8f6c22'; m[1].fillRect(x, ys[x] + 2 + R() * 6 | 0, 1, 40); m[1].fillStyle = '#e3bb58'; m[1].fillRect(x, ys[x] - 1, 1, 4); } }
  else if (theme === 'teto') for (let x = 6; x < W; x += 46) { const y = ys[x] - 20; m[1].fillStyle = t.mid; m[1].fillRect(x, y, 38, H); for (let i = 0; i < 14; i++) m[1].fillRect(x - 3 + i, y - i, 44 - i * 2, 1); m[1].fillRect(x + 28, y - 18, 5, 14); m[1].fillStyle = '#ffd070'; for (let q = 0; q < 6; q++) if (R() < .45) m[1].fillRect(x + 5 + (q % 3) * 11, y + 6 + (q / 3 | 0) * 14, 4, 6); }
  else for (let x = 0; x < W; x += 13) { const r = 5 + R() * 8 | 0; const col = theme === 'falu' ? ['#6b4a4a', '#75504c', '#5f5a3a'] : ['#3d3654', '#463c5c', '#3a4a4a']; m[1].fillStyle = col[Math.floor(R() * 3)]; discf(m[1], x + 6, ys[x] - 2, r); if (x + 6 + r > W) discf(m[1], x + 6 - W, ys[x] - 2, r); }
  o.mid = m[0];
  o.cl = [0, 1, 2].map(i => { sd = 30 + i * 7; const [q, k] = mk(64, 26); const p = []; for (let j = 0; j < 6; j++) p.push([12 + j * 8, 17 - (j > 1 && j < 4 ? 4 : 0) - R() * 4, 5 + R() * 5]); k.fillStyle = t.cl[1]; p.forEach(a => discf(k, a[0], a[1] + 2, a[2])); k.fillStyle = t.cl[0]; p.forEach(a => discf(k, a[0], a[1], a[2] - 1)); k.clearRect(0, 21, 64, 5); return q; });
  return o;
}
function discf(c, x, y, r) { x = Math.round(x); y = Math.round(y); r = Math.round(r); for (let i = -r; i <= r; i++) { const w = Math.floor(Math.sqrt(r * r - i * i)); c.fillRect(x - w, y + i, w * 2 + 1, 1); } }
function disc(c, x, y, r, col) { c.fillStyle = col; discf(c, x, y, r); }
function draw(c, b, cx, cy, VW, VH, t) {
  const til = (im, sx, y) => { const w = im.width; let x = -((Math.floor(sx) % w) + w) % w; for (; x < VW; x += w) c.drawImage(im, x, y); };
  if (b.wall) { const y0 = -((Math.floor(cy * .5) % 272) + 272) % 272; for (let y = y0; y < VH; y += 272) til(b.wall, cx * .5, y); if (b.t.hot) { c.globalAlpha = .1 + .05 * Math.sin(t / 17); c.fillStyle = '#ff7a1c'; c.fillRect(0, VH * .55 | 0, VW, VH); c.globalAlpha = 1; } return; }
  c.drawImage(b.sky, 0, 0);
  for (let i = 0; i < 6; i++) { const w = VW + 90; const x = ((i * 97 + t * (.05 + i % 3 * .025) - cx * (.06 + i % 3 * .03)) % w + w) % w - 70; c.drawImage(b.cl[i % 3], Math.round(x), Math.round(VH * (.1 + (i * .37 % 1) * .36))); }
  const by = 272 - VH - cy; /* a talajhoz igazítva */
  til(b.far, cx * .18, Math.round(VH - 176 + by * .18)); til(b.mid, cx * .38, Math.round(VH - 150 + by * .38));
}
G.Bg = { build, draw, TH };
})(window);
