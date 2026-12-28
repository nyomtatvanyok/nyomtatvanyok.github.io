/* 20.0 – talajok, mennyezetek és szakadékok a látványterv kősorából (h20/csempe.py). Egy téma: 384×160 képpont, kétszeres sűrűséggel: 1 felső sor + 4 falsor, 12 csempénként ismétlődik. */
(function (G) {
'use strict';
const NEV = 'aszfalt auchan balaton banya csarnok dec ellk excel falu feud granit gy1 gy2 gy3 gy4 gy5 gy6 gyor halo hid interspar iroda kemence lipot macska mall2 malom mezo neon nyugati park piac pince sopron targy tesco teto fank hun tudor mak make roma'.split(' ');
const I = {}; NEV.forEach((n, i) => { I[n] = i; }); const FU = new Set(['falu', 'feud', 'lipot', 'malom', 'mezo', 'park', 'fank', 'hun']);
const L = new Image(); L.onload = () => { L.ok = 1; }; L.src = 'm17/talaj20.webp'; const m = (a, n) => ((a % n) + n) % n;
const kod = th => { const q = th.slice(0, 2) === 't_' ? th.slice(2) : th; return q.slice(-1) === '_' ? q.slice(0, -1) : q; };
const T = G.Talaj20 = {
  van: th => L.ok && I[kod(th)] !== undefined, fu: th => FU.has(kod(th)),
  /* mely: hányadik sor a felszín alatt (0 = a felszín) */
  rajz(X, th, mely, px, py, x, y, vilagos) { const i = I[kod(th)]; if (i === undefined || !L.ok) return 0; const sx = (i & 1) * 384 + m(x, 12) * 32, sy = (i >> 1) * 160 + (mely <= 0 ? 0 : FU.has(NEV[i]) ? mely < 3 ? mely * 32 : 96 + (mely - 3) % 2 * 32 : 32 + m(y, 4) * 32); X.drawImage(L, sx, sy, 32, 32, px, py, 16, 16); if (mely > 1 && !vilagos) { X.fillStyle = 'rgba(12,6,10,' + Math.min(.55, (mely - 1) * .11) + ')'; X.fillRect(px, py, 16, 16); } return 1; },
  /* a mennyezet alsó pereme: gerenda */
  perem(X, th, px, py, x) { const i = I[kod(th)]; if (i === undefined) return; X.drawImage(L, (i & 1) * 384 + m(x, 12) * 32, (i >> 1) * 160 + 20, 32, 12, px, py + 10, 16, 6); },
  pallo(X, th, v, px, py, x) { const i = I[kod(th)]; if (i === undefined || !L.ok) return 0; X.drawImage(L, (i & 1) * 384 + m(x, 12) * 32, (i >> 1) * 160, 32, 17, px, py, 16, 8.5); X.fillStyle = '#160e0c'; X.fillRect(px, py + 8, 16, 1); if (v === 'l') X.fillRect(px, py, 1, 9); if (v === 'r') X.fillRect(px + 15, py, 1, 9); return 1; },
  /* melyik oszlop szakadék és mekkora a pereme */
  terkep(S, tile, H) { const k = S.t20; if (k && k.g === S.grid && (S.t || 0) - k.t < 45) return k; const w = S.w, ures = v => !v || v === 2 || v === 3 || v === 6 || v === 8 || v === 9, godor = new Uint8Array(w), tomor = v => v === 1 || v === 7 || v >= 10 && v <= 12, felszin = x => { for (let y = 3; y < H; y++) if (tomor(tile(S, x, y)) && !tomor(tile(S, x, y - 1))) { let ok = 1; for (let j = y; j < H; j++) if (!tomor(tile(S, x, j))) { ok = 0; break; } if (ok) return y; } return H; };
    for (let x = 0; x < w; x++) { const v = tile(S, x, H - 1); if (!ures(v)) continue; let a = x; while (x < w && ures(tile(S, x, H - 1))) x++; const f = Math.min(H - 1, Math.max(a > 0 ? felszin(a - 1) : 0, x < w ? felszin(x) : 0) || H - 2); for (let j = a; j < x; j++) godor[j] = f; }
    return S.t20 = { g: S.grid, t: S.t || 0, godor }; },
  /* a gödör hátfala: ugyanaz a kő, lefelé sötétedve; a két szélén oldalfal és veszélyjelző sáv */
  godor(X, th, px, py, x, y, f, bal, jobb, sajat) { const d = y - f; if (sajat) sajat(); else if (!T.rajz(X, th, 1, px, py, x, y)) return 0; X.fillStyle = 'rgba(8,4,8,' + Math.min(.93, .5 + d * .15) + ')'; X.fillRect(px, py, 16, 16); if (d === 0) { X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(px, py, 16, 3); }
    for (const [van, s] of [[bal, 0], [jobb, 1]]) if (van) { X.fillStyle = 'rgba(0,0,0,.4)'; X.fillRect(s ? px + 10 : px, py, 6, 16); if (d === 0) for (let j = 0; j < 4; j++) { X.fillStyle = j & 1 ? '#1c1410' : '#ffc42e'; X.fillRect(s ? px + 13 : px, py + 1 + j * 3, 3, 3); } } return 1; } };
})(window);
