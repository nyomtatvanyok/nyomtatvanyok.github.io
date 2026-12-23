/* Az utolsó pékség 3 – betanulás a Pékkel: tizenegy rövid feladat */
'use strict';
const LECKE = [
  { c: 'JÁRÁS', s: 'Jó reggelt! Hajnali négy van, úgyhogy lassan kezdünk. Sétálj előre és hátra!', g: 'joy', n: 5, l: (J, o) => { o.db += abs(J.h[0].x - (o.x === undefined ? J.h[0].x : o.x)); o.x = J.h[0].x; } },
  { c: 'UGRÁS', s: 'Most ugorj kettőt! Told fel az irányítót.', g: 'joy', n: 2, l: (J, o) => { const u = J.h[0].st === 'ug'; if (u && !o.u) o.db++; o.u = u; } },
  { c: 'ÜTÉS', s: 'Gyere közel, és üss meg háromszor! Ne sajnálj, harmincnégy éve gyúrok.', g: 'K', n: 3, t: m => m[0] === 'K' },
  { c: 'SOROZAT', s: 'Nyomd az ÜTÉST gyorsan, egymás után! Négy találat kell egyben.', g: 'K', n: 4, l: (J, o) => { o.db = max(o.db > 3 ? 4 : 0, min(4, J.h[1].komb)); } },
  { c: 'ERŐS ÉS RÚGÁS', s: 'Egy ERŐS és egy RÚGÁS! Az erős lassabb, de nagyobbat üt.', g: 'N R', n: 2, t: (m, o) => { const k = m[0]; if ((k === 'N' || k === 'R') && o.v !== k) { o.v = k; return 1; } } },
  { c: 'VÉDÉS', s: 'Most én ütök. Tartsd nyomva a VÉDÉST, amikor jövök! Háromszor.', g: 'V', n: 3, ut: 1, l: (J, o) => { const b = J.h[0].st === 'blokk', h = J.h[0].hsz; if (b && h !== o.h) { o.h = h; o.db++; } } },
  { c: 'TÖKÉLETES HÁRÍTÁS', s: 'Ha pont az ütésem előtt nyomod meg a VÉDÉST, megszédülök. Próbáld meg egyszer! Ha nem megy, sebaj, átugorhatod.', g: 'V', n: 1, ut: 1, l: (J, o) => { if (J.h[1].st === 'toro') o.db = 1; } },
  { c: 'FOGÁS', s: 'Aki csak véd, azt meg kell fogni. Gyere közel, és nyomd meg a FOGÁST!', g: 'T', n: 1, l: (J, o) => { if (J.h[1].st === 'fogva') o.db = 1; } },
  { c: 'KÜLÖNLEGES', s: 'A KÜLÖN gomb minden irányban mást csinál. Próbálj ki két különbözőt!', g: 'S', n: 2, l: (J, o) => { const m = J.h[0].mid; if (J.h[0].st === 'tam' && m && m[0] === 'S' && o.v !== m) { o.v = m; o.db++; } } },
  { c: 'KOMBÓ', s: 'Jöhet a kombó: ÜTÉS, ÜTÉS, ÜTÉS, aztán KÜLÖN. Gyorsan egymás után!', g: 'K S', n: 1, t: (m, o, J) => m[0] === 'S' && J.h[1].komb >= 3 },
  { c: 'VÉGSŐ TÁMADÁS', s: 'Ha megtelt a lenti csík, jöhet a VÉGSŐ. Nyomd meg! Én már becsuktam a szemem.', g: 'U', n: 1, vegso: 1, l: (J, o) => { if (o.v && !J.film) o.db = 1; } }
];
class Oktat {
  constructor(F) { this.F = F; this.J = F.J; this.i = -1; this.kov(); }
  get L() { return LECKE[this.i]; }
  kov() { this.i++; const F = this.F, L = this.L; this.o = { db: 0 }; this.jo = 0; this.t = 0; this.gt = 60; document.querySelectorAll('.okg').forEach(e => e.classList.remove('okg')); if (!L) return this.vege(); for (const k of L.g.split(' ')) (k === 'joy' ? $('#joy') : F.gomb[k]).classList.add('okg'); const A = this.J.h[0]; if (L.vegso) A.en = 100; this.rajz(); F.hang.beszed('pek', L.s, 1); }
  rajz() { const L = this.L; $('#okt').innerHTML = `<i class="arc"></i><div><b>${this.i + 1}/${LECKE.length} · ${L.c}</b><p>${L.s}</p><div class="okp">${Array.from({ length: Math.min(5, L.n) }, () => '<i></i>').join('')}</div></div><button>ÁTUGROM</button>`; const c = document.createElement('div'); c.innerHTML = arc('pek'); $('#okt .arc').replaceWith(c.firstChild); $('#okt button').addEventListener('click', () => this.kov()); $('#okt').classList.remove('rejt'); this.pv = -1; }
  /* minden harci lépésnél */
  lep() { const J = this.J, L = this.L; if (!L || J.all_ !== 'harc') return; this.t++; if (this.jo) { if (++this.jo > 50) this.kov(); return; } if (L.l) L.l(J, this.o); const p = Math.floor(min(1, this.o.db / L.n) * min(5, L.n)); if (p !== this.pv) { this.pv = p; document.querySelectorAll('.okp i').forEach((e, i) => e.classList.toggle('k', i < p)); if (p) this.F.hang.fx('gomb'); } if (this.o.db >= L.n) { this.jo = 1; this.F.nagy(['SZÉP!', 'EZ AZ!', 'MEGKELTÉL!', 'JÓL SÜL!'][this.i % 4], '#8dff70'); this.F.hang.fx('gyogy'); } }
  utes(m) { const L = this.L; if (!L || this.jo || !L.t) return; if (L.t(m || '', this.o, this.J)) this.o.db++; }
  /* a Pék viselkedése */
  gepi(h) { const b = h.be, e = h.e, L = this.L; b.x = b.y = 0; b.h.V = 0; if (!L || !L.ut || this.jo) return; const tav = abs(e.x - h.x), D = h.dir; if (h.st !== 'all') return; if (tav > 1.15) { b.x = D * .9; return; } if (--this.gt <= 0) { this.gt = 88; b.p.N = 1; this.F.nagy('VIGYÁZZ!', '#ff7040'); } }
  vege() { const F = this.F; $('#okt').classList.add('rejt'); F.okt = null; const elso = !F.b.okt; F.b.okt = 1; F.ment(); F.eredLap(1, `<p>„Rendben, fel vagy véve. A hajnali műszak a tiéd.” (A pék)</p><p>A többi mozdulatot a HARCOSOK lapon találod. ${elso ? 'Az első betanulásért 150 kifli jár.' : ''}</p>`, [['valaszt:tort', 'TÖRTÉNET', 1], ['valaszt:gyors', 'GYORS KÜZDELEM'], ['menu', 'FŐMENÜ']], 'BETANULTÁL!'); if (elso) F.jutalom(150, 'Betanulás kész'); }
}
Felulet.prototype.oktatas = function () { const a = this.b.kar === 'pek' ? 'sanyi' : this.b.kar; this.harc({ a, b: 'pek', mod: 'gyak', okt: 1, hely: 'uzem' }); };
