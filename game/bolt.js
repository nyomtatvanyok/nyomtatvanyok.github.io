/* 9.0 – BŐVÍTETT BOLT: új végleges fejlesztések és egyszer használható áruk, hatásukkal együtt */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA;
D.SHOP.push(
  { k: 'sisak', n: 'PÉKSISAK', s: '+12 LEGNAGYOBB ÉLETERŐ SZINTENKÉNT', p: [120, 240, 400, 650], max: 4 },
  { k: 'csizma', n: 'CSÚSZÁSMENTES CIPŐ', s: '+4% FUTÁS SZINTENKÉNT', p: [110, 220, 380], max: 3 },
  { k: 'magnes', n: 'KIFLIMÁGNES', s: 'A PÉKÁRU MAGÁTÓL ODAREPÜL', p: [180, 360], max: 2 },
  { k: 'tolto', n: 'GYORSTÖLTŐ', s: 'A KÉPESSÉG +20%-KAL GYORSABBAN TÖLT', p: [140, 280, 460], max: 3 },
  { k: 'tarisznya', n: 'BÉLELT TARISZNYA', s: '+15% KIFLI A PÁLYA VÉGÉN SZINTENKÉNT', p: [160, 320, 520], max: 3 },
  { k: 'kovaszt', n: 'NAGYMAMA KOVÁSZA', s: 'MINDEN PÁLYA EGY ARANYCIPÓVAL INDUL', p: [900], max: 1 },
  { k: 'aranyc', n: 'ARANYCIPÓ', s: '+1 ARANYCIPÓ: 2 KELL A 2., 3 ÚJ A 3. SZINTHEZ', p: [120], max: 0 },
  { k: 'pogi', n: 'HÁZI POGÁCSA', s: '+80 ÉLETERŐ AZONNAL', p: [45], max: 0 },
  { k: 'energiai', n: 'ENERGIAITAL', s: 'A KÉPESSÉG AZONNAL FELTÖLT', p: [55], max: 0 },
  { k: 'lisztb', n: 'LISZTBOMBA', s: 'MINDENKIT MEGSEBEZ A KÉPERNYŐN', p: [70], max: 0 },
  { k: 'loszer', n: 'LŐSZERES LÁDA', s: 'MINDEN FEGYVERHEZ LŐSZER', p: [65], max: 0 }
);
{ const uz = C.uz, be = C.uzInit;
  C.uzInit = (S, d, o) => { be(S, d, o); const n = S.own.sisak || 0; if (n) { S.mhp += 12 * n; S.hp = S.mhp; } if (S.own.kovaszt && !o.cip && o.cipok && !S.cip) S.cip = 1; };
  C.uz = (S, h, I) => { uz(S, h, I); const m = S.own.magnes || 0; if (m && !S.inFake) { const r = 34 + m * 26; for (const i of S.it) if (!i.got && !/^(arany|cipo|heart)$/.test(i.k)) { const dx = h.x + 6 - i.x, dy = h.y + 14 - i.y, q = Math.hypot(dx, dy); if (q < r && q > 4) { i.x += dx / q * 3.2; i.y += dy / q * 3.2; } } } }; }
/* a táskából elővett áru hatása; hamis, ha most nem használható */
C.aru = (S, k) => {
  if (k === 'aranyc') { if (S.l2 ? S.l3 || (S.cip3 || 0) >= 3 : (S.cip || 0) >= 3) return 0; C.cipo(S); } else if (k === 'pogi') S.hp = Math.min(S.mhp, S.hp + 80); else if (k === 'energiai') { if (S.sp >= 200) return 0; S.sp = Math.min(200, S.sp + 100); }
  else if (k === 'lisztb') { S.ev.push(['boom', S.h.x + 6, S.h.y + 10, 150]); for (const e of S.en) if (!e.dead && !(e.hid > 1) && (e.ai === undefined || e.ai === S.ar) && Math.abs(e.x - S.h.x) < 290) C.dmg(S, e, 90, e.x + e.w / 2, e.y + 4, { nocrit: 1 }); }
  else if (k === 'loszer') { for (let i = 1; i < C.NW; i++) S.am[i] += C.WP[i].am || C.WP[i].a || 15; } return 1;
};
})(typeof window !== 'undefined' ? window : globalThis);
