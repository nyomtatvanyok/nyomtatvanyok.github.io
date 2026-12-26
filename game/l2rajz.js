/* 9.0 – a 2. szintű alakok mozgatása: hátsó szerkezet (4 kocka), test (12 mozdulat), karok és fegyver, vállvért; és az átalakulás animációja */
(function (G) {
'use strict';
G.L2Kep = function (api) { /* api: {X, A, img2(), Kz, P} */
  const { X, A, Kz, P } = api, C = G.Core, M = {}, sin = Math.sin, F = Math.floor; Object.assign(Kz.KAR, G.L2KAR || {});
  const POS = /^(idle[01]|run[0-3]|jump|fall|hurt|win|lose|spec)$/;
  /* c: karakter, po: mozdulat (h_ előtag nélkül is jó), x: közép, y: talaj, d irány, z nagyítás */
  M.alak = (c, po, x, y, d, z, fr, o) => {
    o = o || {}; po = po.replace(/^h_/, ''); if (/hatra|ketkez/.test(po)) po = 'spec'; else if (po === 'pancel') po = 'lose'; else if (!POS.test(po)) po = 'idle0'; const id = (o.nagy ? 'xN' : 'x') + c, K = Kz.KAR[id]; if (!K) return 0; const run = po.startsWith('run'), f = F(fr / (run ? 5 : /jump|spec/.test(po) ? 4 : 9)) & 3, r = A['b_' + id + '_' + f], [ox, oy] = K.o[po];
    if (r) { X.save(); X.translate(Math.round(x), Math.round(y)); X.scale(d * z, z); X.drawImage(api.img2(), r[0], r[1], r[2], r[3], -K.bx + Math.round(ox * .8), -K.by + oy, r[2], r[3]); X.restore(); }
    const kez = { win: [[8, -15], [-7, -14]], spec: [[14, -5], [-13, -6]], hurt: [[9, 7], [-10, 4]], lose: [[7, 15], [-5, 15]] }[po]; let gun = o.gun; if (gun && A['g_' + id] && /^g_(kifli|igaz|dkif|vaj)$/.test(gun)) gun = 'g_' + id; if (kez && !(o.sh > 0)) gun = 0;
    Kz.rajz(Object.assign({}, o, { c: id, po, gun, x, y, z, d, fr, hv: kez && !(o.sh > 0) ? kez : 0 })); return 1;
  };
  /* ---- átalakulás: q 0..1; a régi és az új alak fehér árnyképe egyre gyorsabban váltakozik, közben megnő ---- */
  M.valt = (c, q, x, y, d, z, fr, regi, uj, szin, nf) => { /* nf: az új alak már eleve fehér árnykép, nem kell (lassú) szűrő */
    const T = Math.pow(q, 1.8) * 26, ujj = F(T) & 1, n = .72 + q * .34, s = ujj ? n : 1 + q * .22; X.save(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + fr / 22, L = (60 + q * 120) * z; X.globalAlpha = .1 + q * .22; X.fillStyle = i & 1 ? szin : '#fff'; X.beginPath(); X.moveTo(x, y - 34 * z); X.lineTo(x + Math.cos(a) * L, y - 34 * z + sin(a) * L); X.lineTo(x + Math.cos(a + .2) * L, y - 34 * z + sin(a + .2) * L); X.fill(); }
    for (let i = 0; i < 4; i++) { const u = ((fr / 26 + i / 4) % 1); X.globalAlpha = u; X.strokeStyle = i & 1 ? szin : '#fff'; X.lineWidth = 2; X.beginPath(); X.ellipse(x, y - 34 * z, (1 - u) * 84 * z, (1 - u) * 84 * z, 0, 0, 7); X.stroke(); }
    X.globalAlpha = .5 + q * .3; const g = X.createRadialGradient(x, y - 36 * z, 4, x, y - 36 * z, 58 * z); g.addColorStop(0, '#ffffff'); g.addColorStop(.45, szin); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(x - 60 * z, y - 96 * z, 120 * z, 120 * z); X.globalAlpha = 1;
    X.translate(x, y); X.scale(s, s); X.translate(-x, -y); if (nf); else if ('filter' in X) X.filter = 'brightness(0) invert(1)'; else X.globalAlpha = .75; (ujj ? uj : regi)(); X.filter = 'none'; X.restore(); if (P && fr % 2 === 0) { const a = fr * 2.4; P.f && P.f(a); }
  };
  return M;
};
})(typeof window !== 'undefined' ? window : globalThis);
