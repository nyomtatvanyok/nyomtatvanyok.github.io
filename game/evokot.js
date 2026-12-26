/* 12.0 – a 2. és 3. alakok bekötése a jelenetekbe, menükbe és a pályára. Az 1. szintet és az arcképeket az eredeti rajzoló adja. */
(function (G) {
'use strict';
G.EvoKot = o => { /* o: {E4, Kz, L2K, L3K, Ki, fr()} */
  const { E4, Kz, L2K, L3K, Ki } = o;
  { const r0 = Kz.rajz; Kz.rajz = q => { const m = /^x[N]?([a-z].*)$/.exec(q.c), c = m && G.BAB[m[1] + 1] ? m[1] : 0; if (!c || !E4.kesz(c, 1)) return r0(q); const t = q.bgl > 0 && q.bgm ? 1 - q.bgl / q.bgm : q.ksz > 0 ? .4 : q.sh > 0 ? 1 - q.sh / 16 : null; return E4.alak(c, 1, q.po, q.x, q.y - 2 * (q.z || 1), q.d || 1, q.z || 1, q.fr || 0, { tam: t }); }; }
  { const a0 = L2K.alak; L2K.alak = (c, po, x, y, d, z, fr, q) => E4.alak(c, 1, po, x, y - 2 * z, d, z, fr, { tam: q && q.sh > 0 ? 1 - q.sh / 16 : null }) || a0(c, po, x, y, d, z, fr, q); }
  { const a0 = L3K.alak, l0 = L3K.lap, k0 = L3K.kesz, PZ = { i: 'i0', r0: 'r0', r1: 'r1', r2: 'r3', r3: 'r4', j: 'j', s: 's', a: 'a1' };
    L3K.kesz = c => E4.kesz(c, 2) || k0(c);
    L3K.alak = (c, po, x, y, d, z, fr, tam) => E4.alak(c, 2, po, x, y - 2 * z, d, z, fr, { tam: tam ? Math.min(.99, tam / 18) : null }) || a0(c, po, x, y, d, z, fr, tam);
    L3K.lap = (n, x, y, d, z, szin, forg) => { const i = n.lastIndexOf('_'), c = n.slice(0, i), p = n[0] === 'k' && n[1] === '_' ? 0 : PZ[n.slice(i + 1)]; return p && E4.kesz(c, 2) ? E4.kocka(c, '2' + p, x, y - 2 * z, d, z, szin, forg, 0, .8) : l0(n, x, y, d, z, szin, forg); }; }
  /* a régi, alakra rajzolt kiegészítők a 2. szinten elmaradnak: az új testek részei */
  if (Ki) for (const f of ['l2hatul', 'l2elol']) { const g = Ki[f]; if (g) Ki[f] = (c, ...q) => E4.kesz(c, 1) ? 0 : g(c, ...q); }
};
})(typeof window !== 'undefined' ? window : globalThis);
