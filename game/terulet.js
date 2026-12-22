/* 9.0 – TERÜLETEK: egyetlen út, sorban minden pálya. Egy terület végén a területi vezető áll; csak őt legyőzve nyílik meg a következő.
   Itt lehet a pályák sorrendjét átrendezni: ['gy',0] üzem, ['c3',n] fő pálya, ['uz',n] üzlet, ['tv',n] területi vezető, ['ft',0] Lipót 1792. */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, { BO, P } = C, tk = (k, n, l) => ({ k, n, l }), p = (at, say, pat, task, x) => Object.assign({ at, say, pat, task }, x);
const B = (k, hp, n, sub, o, ph) => { BO[k] = Object.assign({ w: 28, h: 58, hp, n, sub, spd: .8, wait: 50, mul: 1, tv: 1, song: 'b4', ph }, o); };
B('tv0', 1100, 'A GYŐRI TERÜLETI VEZETŐ', 'NYOLC BOLT, EGY CÉGES AUTÓ, NULLA PARKOLÓHELY', { song: 'b2' }, [p(1, 'CSAK ERRE JÁRTAM. NYOLCADSZORRA.', [P.dash(2.8), P.aim('msg', 3, 2)]), p(.66, 'GYŐRBEN EZT GYORSABBAN CSINÁLJÁK!', [P.roll('gumi', 3, 2.3), P.line('csekk2', 3, 2.3), P.dash(3.2)], tk('artabla', 4, 'IGAZÍTSD MEG A TÁBLÁKAT')), p(.33, 'KÖRFORGALOM! KÖRBE! MEGINT!', [P.dash(3.7), P.roll('gumi', 4, 2.6), P.fan('msg', 9, 2.4), P.slam('gumi')])]);
B('tv1', 1400, 'A BUDAPESTI TERÜLETI VEZETŐ', 'TIZENKÉT BOLT. TIZENHÁROM HÍVÁS PERCENKÉNT.', { song: 'b6' }, [p(1, 'DUGÓBAN ÜLÖK, DE MÁR LÁTLAK.', [P.home('msg', 3), P.line('msg', 3, 2.3)]), p(.7, 'A HÁROM METRÓVONAL KÖZÜL EGYIK SEM JÁR!', [P.rain('ora', 9), P.sum('vasarlo', 2, 4), P.dash(3)], tk('hivas', 4, 'VEDD FEL MINDEN HÍVÁST')), p(.4, 'BENT VAGYOK A CSOPORTBAN! MINDBEN!', [P.num('99+ ÜZENET', 'msg', 11), P.tele(), P.fan('msg', 10, 2.5), P.home('msg', 4)])]);
B('tv2', 1500, 'A SZOMBATHELYI TERÜLETI VEZETŐ', 'A RÓMAIAK ÓTA NEM VETT KI SZABADSÁGOT', { song: 'b7' }, [p(1, 'AVE! HOL A LELTÁR?', [P.arc('lanc', 5), P.slam('lanc')]), p(.66, 'SAVARIÁBAN MÁR KÉSZ LENNE!', [P.wall('jegyzo'), P.sum('galamb', 2, 4), P.roll('gumi', 3, 2.3)], tk('ft', 4, 'KERESD MEG A HIÁNYZÓ FORINTOKAT')), p(.33, 'OROSZLÁNOK ELÉ A MŰSZAKKAL!', [P.bolt(4), P.dash(3.2), P.fan('lanc', 10, 2.5), P.slam('lanc')])]);
B('tv3', 1600, 'A SOPRONI TERÜLETI VEZETŐ', 'FÉL LÁBBAL MÁR AUSZTRIÁBAN', { song: 'b9' }, [p(1, 'GRÜSS GOTT! WO IST DER ONIR?', [P.arc('erme', 6, 13, 9), P.dash(2.8)]), p(.66, 'ODAÁT HÁROMSZOR ENNYIT KERESNEK!', [P.rain('erme', 11, 13, 9), P.wall('csekk2'), P.hide()], tk('terminal', 3, 'INDÍTSD ÚJRA A TERMINÁLOKAT')), p(.33, 'FELMONDOK! NEM, MÉGSEM! DE!', [P.tele(), P.aim('csekk2', 5, 2.6), P.fan('erme', 12, 2.6, 13, 9), P.dash(3.5)])]);
B('tv4', 1700, 'A MOSONMAGYARÓVÁRI TERÜLETI VEZETŐ', 'MINDENNAP FOGORVOSHOZ MEGY. NINCS IS FOGFÁJÁSA.', { song: 'b2' }, [p(1, 'NYISD NAGYRA! A KASSZÁT!', [P.aim('erme', 5, 2.4, 13, 9), P.line('csekk2', 3, 2.4)]), p(.66, 'EZ KICSIT CSÍPNI FOG. A SELEJT.', [P.sum('fagyi', 1, 3), P.rain('csekk2', 9), P.dash(3.1)], tk('kassza', 4, 'ZÁRD LE A KASSZÁKAT')), p(.33, 'KIHÚZOM! AZ ÖSSZESET!', [P.slam('dobozka'), P.dash(3.6), P.roll('dobozka', 4, 2.6), P.fan('erme', 12, 2.6, 13, 9)])]);
B('tv5', 2100, 'A VIDÉKI TERÜLETI VEZETŐ', 'NÉGYSZÁZ KILOMÉTER NAPONTA. EGY POGÁCSÁVAL.', { song: 'b6' }, [p(1, 'OROSZLÁNYBÓL JÖVÖK. FÜREDRE TARTOK. ÁLLJ FÉLRE.', [P.dash(3), P.roll('gumi', 3, 2.4)]), p(.7, 'ELFOGYOTT A TANKBÓL. A TÜRELMEM IS.', [P.cloud('fust'), P.sum('siraly', 2, 4), P.rain('langos', 8), P.dash(3.3)], tk('mobil', 4, 'TÖLTSD FEL A TELEFONOKAT')), p(.45, 'ITT TÉRERŐ SINCS, DE ÉN VAGYOK!', [P.lag('dark', 'NINCS TÉRERŐ'), P.home('msg', 4), P.bolt(4), P.slam('gumi')]), p(.2, 'MÉG NÉGY BOLT MA! MÉG NÉGY!', [P.dash(3.9), P.roll('gumi', 5, 2.8), P.fan('langos', 12, 2.6), P.dash(3.7)], 0, { rush: 1 })]);
/* a küzdőterek: rövid felvezetés, ellenőrzőpont, nagy aréna; a hangulat a terület egyik üzletéé */
const HELY = [13, 4, 20, 22, 25, 30];
G.L9 = HELY.map((h, i) => ({ n: BO['tv' + i].n.replace(/^A /, ''), s: 'HA LEGYŐZÖD, TIÉD A KÖVETKEZŐ TERÜLET', sub: 'TERÜLETI FŐELLENSÉG', boss: 'tv' + i, th: G.L4[h].th, f: () => { const o = G.L4[h].f().o, b = C.Builder(G.L4[h].th, o.be); b.h = 3; b.o = { ts: o.ts, dal: o.dal, be: o.be, nomsg: 1 }; b.g(24, 3).c(7, 1, 4).p(9, 3, 4).c(9, 4, 4, 'csiga').wep(['ropi', 'zsemle', 'bagett', 'kave', 'bejgli', 'ropi'][i], 14).wep(['zsemle', 'liszt', 'ropi', 'zsemle', 'kovasz', 'zsemle'][i], 17).cp(20); b.g(26, 3).boss('tv' + i, 26).p(4, 3, 4).p(18, 3, 4).p(11, 5, 4); b.g(18, 3).c(3, 1, 8, 'kenyer').heart(6, 3).end(13); return b.build(); } }));
const sor = (m, a, b) => { const o = []; for (let i = a; i <= b; i++) o.push([m, i]); return o; };
/* [terület neve, színe, pályái] */
G.TERUL = [
  ['LIPÓT', '#c8703a', [['gy', 0], ['c3', 0]]],
  ['GYŐR', '#4a8a4a', [['c3', 1], ...sor('uz', 11, 17), ['tv', 0]]],
  ['BUDAPEST', '#4a6ab0', [['c3', 2], ...sor('uz', 0, 3), ['c3', 3], ...sor('uz', 4, 10), ['tv', 1]]],
  ['SZOMBATHELY', '#9a6a2a', [['c3', 4], ...sor('uz', 18, 21), ['tv', 2]]],
  ['SOPRON', '#8a3a5a', [['c3', 5], ...sor('uz', 22, 24), ['tv', 3]]],
  ['MOSONMAGYARÓVÁR', '#3a8a8a', [...sor('uz', 25, 26), ['tv', 4]]],
  ['VIDÉK', '#7a8a2a', [...sor('uz', 27, 33), ['c3', 6], ['tv', 5]]],
  ['KÖZPONT', '#8a2a2a', [['ft', 0], ...sor('c3', 7, 9), ['nt', 0], ...sor('c3', 10, 12)]]
];
G.KAMP = G.TERUL.reduce((a, t, i) => a.concat(t[2].map(q => { const r = q.slice(); r.t = i; return r; })), []);
Object.assign(D.TEMA, { tv0: 'GYŐRI KÖRFORGALOM', tv1: 'BUDAPESTI DUGÓ', tv2: 'SAVARIAI LELTÁR', tv3: 'OSZTRÁK FIZETÉS', tv4: 'FOGORVOSI IDŐPONT', tv5: 'NÉGYSZÁZ KILOMÉTER' });
D.LEGY = D.LEGY || {}; G.TERUL.forEach((t, i) => { if (i > 0 && i < 7) D.LEGY['tv' + (i - 1)] = t[0] + ' FELSZABADULT!'; });
D.TVV = [['GYŐR KÉSZ!', ['A TERÜLETI VEZETŐ HAZAMENT.', 'VÉGRE Ő IS.', 'KÖVETKEZŐ TERÜLET: BUDAPEST']], ['BUDAPEST KÉSZ!', ['TIZENHÁROM NEM FOGADOTT HÍVÁS.', 'EGYIK SEM FONTOS.', 'KÖVETKEZŐ TERÜLET: SZOMBATHELY']], ['SZOMBATHELY KÉSZ!', ['A BIRODALOM ELESETT. MEGINT.', 'KÖVETKEZŐ TERÜLET: SOPRON']], ['SOPRON KÉSZ!', ['ÁTLÉPTE A HATÁRT. MINDEGYIKET.', 'KÖVETKEZŐ: MOSONMAGYARÓVÁR']], ['MOSONMAGYARÓVÁR KÉSZ!', ['A FOG MARADT. A VEZETŐ NEM.', 'KÖVETKEZŐ TERÜLET: VIDÉK']], ['A VIDÉK KÉSZ!', ['MEGTANKOLT. ÉS ELHAJTOTT.', 'MÁR CSAK A KÖZPONT VAN HÁTRA.']]];
D.ACH.push(['tv1', 'TERÜLETFOGLALÁS', 'AZ ELSŐ TERÜLETI VEZETŐ LEGYŐZVE'], ['tv6', 'HÁLÓZATFOGLALÁS', 'MIND A HAT TERÜLETI VEZETŐ LEGYŐZVE']);
/* a gyári minibossokkal az új karakterek is szót váltanak */
for (const c of D.UJ9) ['m_liszt', 'm_teszta', 'm_sodro', 'm_orzo', 'm_pokol'].forEach((b, i) => { if (BO[b] && !D.PARB[c][b]) D.PARB[c][b] = [[1, BO[b].sub, 'sz', 'nn', 0], [0, D.HARC[c][i], 'gu', 'iz', 1]]; });
})(typeof window !== 'undefined' ? window : globalThis);
