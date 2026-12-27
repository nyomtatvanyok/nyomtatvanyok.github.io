/* 15.0 – SÓURON, a 43. szereplő: adatok, kilenc támadás, három végső mozdulat. Csak Középkovász végén szerezhető meg. */
(function (G) {
'use strict';
const C = G.Core, D = G.DATA, c = 'souron';
const q = D.ELSOK[c] = { hp: 250, v: 1.7, at: 1.3, df: .78, leg: 5, r10: 'SÓURON', c: '#7a1410', bs: 'MITIKUS', n: 'SÓURON', t: 'A SÓS KARIKA URA',
  q: '"EGY KARIKA MIND FÖLÖTT. A TÖBBIT ÍRJÁTOK SELEJTBE."', st: [['SEBESSÉG', 1.5, '3/10'], ['TÁMADÁS', 5, '10/10'], ['VÉDELEM', 4.5, '9/10'], ['ÉLETERŐ PONTBAN', -1, '250 HP'], ['KÖZPONTOSÍTÁS', -1, '100%'], ['DOLGOZÓI ÖNÁLLÓSÁG', -1, '0%'], ['EGYÜTTMŰKÖDÉS', -1, 'NEM TÁMOGATOTT']],
  say: 'MINDEN RENDELÉS HOZZÁM TARTOZIK.', rel: 'AZ EGYETLEN SÓS KARIKA', win: 'JÓVÁHAGYVA. ÁLTALAM.', lose: 'EZT NEM HAGYTAM JÓVÁ.', be: ['A KEMENCESZEM LÁTTA, HOGY LEÜLTÉL.', 'KI RENDELT SÓT NÉLKÜLEM?', 'EGY KARIKA. EGY BESZÁLLÍTÓ.', 'MORZSDORBAN NINCS SZÜNET.', 'A JAVASLATOT ELUTASÍTOM. AZ ÖVÉT IS.'],
  l2: ['MORZSDOR HADURA', ['#ff6a1c', '#ffd84a', '#240806']], l3: ['A VÉGZET KEMENCÉJE', ['#ff8a2a', '#fff0b0', '#2a0804']], ev: ['A KARIKA FELIZZOTT. A TÚLÓRA KÖTELEZŐ.', 'ÉN VAGYOK A KEMENCE. AZ AJTÓ NYITVA.', 'por', ['i_kenyer']],
  sp: ['A KARIKA HÍVÁSA', 'ELDOBJA AZ IZZÓ KARIKÁT. MINDENKIT MEGÉGET AZ ÚTJÁN, AZTÁN VISSZATÉR A KEZÉBE'], s2: ['KÖTELEZŐ TÚLÓRA', 'A KARIKA MÁGNESE MAGA ELÉ HÚZZA AZ ELLENFELEKET, A VÉGÉN LESÚJT RÁJUK'], s3: ['TELJES HÁLÓZATI ZÁRLAT', 'A MELLKARIKÁBÓL HÁROM TÁGULÓ HŐHULLÁM INDUL A FÖLDÖN'],
  a: 'Először a karikát csak őrzi. Aztán a karika feltölti a páncélját. A végén a kemence már ő maga, és a karika a mellkasában izzik.',
  ut: [['Héjtörő', 'Mindkét lábával megveti magát, hátraviszi a péklapátot, és teljes súllyal lesújt. A földön végigfutó repedés a mögötte állót is eléri.'], ['Héjőrlő', 'Két kézzel oldalra söpör a péklapáttal, közben a lapát karikája forog. A második ütés alulról a levegőbe dobja a célt.'], ['Végső bevetés', 'A gépi péklapát megragadja az ellenfelet, a feje fölé emeli, és a földhöz csapja.']],
  vg: ['Központi rendelés', 'Az első szinten a karika energiája csapdába zárja az ellenfeleket. A másodikon három egymást követő csapás rengeti meg a földet. A harmadikon kinyitja a kemencetestét, feltölti, és kiengedi a teljes hőt.', 'A maradékot írjátok selejtbe.'], vn: ['Központi rendelés', 'A központ döntött', 'Mindent selejtbe!'],
  m: ['A LOS CSAK EGY SZEM. NEKEM KARIKÁM VAN.', 'KÉT KÖZPONT NEM FÉR EL EGY HÁLÓZATBAN. AZ EGYIK MÁR NINCS IS.'], m12: [['MINDENKIT EGY KARIKÁBA', 'GYŐZZ LE 43 KÉTKEDŐT.', 'kill', 43], 'A VULKÁNT ÉN KAPCSOLTAM BE. ELŐMELEGÍTÉS.', ['MORZSDOR, NYITÁS ELŐTT.', 'EGY HATALMAS ALAK ALÁÍR EGY RENDELÉST.', '"ENGEDÉLYEZŐ: ÉN. MEGRENDELŐ: ÉN."'], 'KÖZPONTI UTASÍTÁS, 1. PONT: A KARIKA DÖNT. 2. PONT: LÁSD 1. PONT. FELLEBBEZÉS: A KEMENCÉBE.'],
  re: ['VÉGLEGES BEZÁRÁS? AZT IS ÉN HAGYOM JÓVÁ.', 'ÁLLJANAK SORBA. EGY KARIKÁBAN.'], harc: ['SELEJT!', 'JÓVÁHAGYVA!', 'A KÖZPONT DÖNTÖTT!', 'TÚLÓRA!'] };
q.par = { hely: 'KÖZÉPKOVÁSZ, A VÉGZET KEMENCÉJE', tm: ['uz', 21], hp: 1500, spd: .7, be: 'EGY KARIKA MIND FÖLÖTT.', say: ['ALÁÍRÁS HELYETT KARIKA.', 'TÚLÓRA!', 'MINDENT SELEJTBE!'], pat: [[C.P.slam('puff')], [C.P.dash(2.6), C.P.slam('puff')], [C.P.dash(3), C.P.rain('ember', 7)]], vege: 'NYITNI VAGY ZÁRNI?' };
D.HOSFEL(c, q, 11); D.T12E[c].vn = q.vn;
Object.assign(D.PAR[c], { kk: 1, l: 11 }); D.KATEG.push(['A SÖTÉT MŰSZAK', [c], '#ff5a1c', 'A KÖZPONTI KEMENCESZEM MINDENT LÁT. A SZABADSÁGKÉRELMET IS.', 'A SÖTÉT MŰSZAK']);
C.LEG[c] = { tick() {}, spec() {} };
})(typeof window !== 'undefined' ? window : globalThis);
