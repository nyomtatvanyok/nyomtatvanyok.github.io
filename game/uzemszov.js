/* 7.0 szövegei: üzemi párbeszédek (szó szerint a kért sorokkal), jelenetek, kitüntetések. Itt lehet őket átírni. */
(function (G) {
'use strict';
const D = G.DATA; if (!D || !D.PARB) return;
/* [ki beszél: 0 játékos, 1 főellenség, 2 leírás; szöveg; a beszélő arca; a hallgató arca; 1 = hatásszünet] */
const U = {
  gabor: [[1, 'MEGÁLLT A GYÁRTÓSOR.', 'sz', 'nn', 0], [0, 'MIKOR VOLT KARBANTARTVA?', 'ke', 'iz', 0], [1, 'AMIKOR MEGÁLLT.', 'nn', 'so', 0], [0, 'AKKOR MOST VAN.', 'gu', 'iz', 1]],
  bnorbi: [[1, 'NEM TUDJUK, HOL VAN A SOFŐR.', 'iz', 'nn', 0], [0, 'HÍVTÁTOK?', 'ke', 'nn', 0], [1, 'NEM VESZI FEL.', 'sz', 'nn', 0], [0, 'AKKOR JÓ, NEKEM SEM.', 'gu', 'iz', 1]],
  nnorbi: [[1, 'VAN MÉG 800 PLUSZ KENYERÜNK.', 'gu', 'me', 0], [0, 'HÁNY ÜZLETRE?', 'ke', 'nn', 0], [1, 'AMENNYIRE AKAROD.', 'gu', 'so', 0], [0, 'JOCI, CSINÁLJ EGY ELOSZTÓ TÁBLÁZATOT.', 'gu', 'nn', 1]],
  joci: [[1, 'A RENDSZER SZERINT MINDEN ÜZLET MEGKAPTA A RENDELÉSÉT.', 'sz', 'nn', 0], [0, 'A BOLTOK SZERINT NEM.', 'nn', 'iz', 0], [1, 'AKKOR ROSSZ A RENDSZER?', 'ke', 'nn', 0], [0, 'VAGY KURVA JÓ A FANTÁZIÁTOK.', 'gu', 'iz', 1]],
  pek: [[0, 'MIÉRT KAPTAM SZÁZ KENYÉRREL TÖBBET?', 'ke', 'nn', 0], [1, 'MERT TEGNAP ELFOGYOTT.', 'nn', 'so', 0], [0, 'TEGNAP SZOMBAT VOLT.', 'sz', 'nn', 0], [1, 'ÉS?', 'me', 'so', 0], [0, 'MA ZÁRVA VAGYUNK.', 'sz', 'iz', 1]],
  magus: [[1, 'MIKOR VEZETJÜK BE AZ ÚJ TERMÉKET?', 'ke', 'nn', 0], [0, 'MÁR BEVEZETTÜK.', 'gu', 'me', 0], [1, 'DE MÉG LE SEM GYÁRTOTTUK.', 'me', 'nn', 0], [0, 'AKKOR TI VAGYTOK ELMARADVA.', 'gu', 'iz', 1]],
  lipot: [[1, 'ATYÁM, SIKERÜLT MEGSZAPORÍTANI A KENYERET!', 'gu', 'nn', 0], [0, 'LÁTOM.', 'so', 'nn', 0], [1, 'NEM ÖRÜLSZ?', 'ke', 'so', 0], [0, 'ÉN LEGALÁBB MEGVÁRTAM, HOGY ÉHESEK LEGYENEK.', 'sz', 'iz', 1]],
  teknos: [[1, 'EZT A 600 KENYERET MA EL KELL ADNI.', 'sz', 'nn', 0], [0, 'LEHETETLEN.', 'so', 'nn', 0], [1, 'AKKOR KIADOM FELADATNAK.', 'gu', 'me', 0], [0, 'MELYIK BOLTBA VIGYEM?', 'me', 'iz', 1]],
  sheriff: [[0, 'A SZÁLLÍTÓLEVÉLEN 300 KIFLI SZEREPEL.', 'sz', 'nn', 0], [1, 'IGEN.', 'nn', 'sz', 0], [0, 'A REKESZBEN 287 VAN.', 'sz', 'iz', 0], [1, 'MEGSZÁMOLTAD?', 'me', 'sz', 0], [0, 'A FELVÉTELEN IS.', 'gu', 'iz', 1]],
  elek: [[0, 'MIÉRT VAN ENNYI ÜRES REKESZ AZ ÜZLETEKBEN?', 'ke', 'nn', 0], [1, 'A SOFŐRÖK NEM HOZTÁK VISSZA.', 'nn', 'sz', 0], [0, 'ÉS EZT KI ELLENŐRZI?', 'sz', 'iz', 1], [2, 'AZ ÜZEMVEZETŐ LASSAN HÁTRÁLNI KEZD.', 'hatral']],
  hos: [[1, 'TUDNÁL MARADNI MÉG EGY MŰSZAKOT?', 'ke', 'nn', 0], [0, 'ÉN CSAK A RENDELÉSEMÉRT JÖTTEM.', 'nn', 'nn', 0], [1, 'AKKOR MÁR ÚGYIS ITT VAGY.', 'gu', 'so', 1]]
};
const S = [[0, 'A REKESZEKET ELVISZED?', 'ke', 'nn', 0], [1, 'NINCS HELY.', 'nn', 'me', 0], [0, 'DE MOST PAKOLTAD LE AZ ÖSSZES ÁRUT.', 'sz', 'so', 0], [1, 'AZ MÁS.', 'gu', 'so', 1]];
for (const c in U) { D.PARB[c].b_uzem = U[c]; D.PARB[c].m_sofor = S; }
/* a Kenyérplusz kis párbeszéde: [ki, szöveg] */
D.PLUSZ = [[0, 'DE ÉN EZT NEM RENDELTEM.'], [1, 'TUDJUK.'], [0, 'AKKOR MIÉRT KAPTAM?'], [1, 'MERT MARADT.']];
Object.assign(D.SC, {
  sofor: [{ k: 'sofbe', t: 170 }],
  sofor2: [{ k: 'sofvi', t: 220 }],
  uzembe: [{ k: 'uzemf', t: 260 }],
  uzemkezd: [{ k: 'felirat', s: ['A LIPÓTI ÜZEM'], t: 90 }, { k: 'felirat', s: ['A LIPÓTI ÜZEM', 'ITT KEZDŐDIK', 'MINDEN PROBLÉMA.'], t: 130 }],
  uzemveg: [{ k: 'nagy', a: 'GRATULÁLUNK!', s: ['SIKERÜLT HELYREÁLLÍTANI A GYÁRTÁS', 'ÉS A RENDELÉSEK KÖZÖTTI EGYENSÚLYT.'], t: 260 }, { k: 'csorog', w: 'ÜZEM', t: 120 }, { k: 'chat', w: 'KÖZPONT', s: ['SZIASZTOK! AZ ÜZEMBŐL JELEZTÉK, HOGY MARADT MÉG 1200 DB NOSZTALGIA KIFLI. KÉRLEK, OSSZÁTOK SZÉT AZ ÜZLETEK KÖZÖTT.'], t: 300 }, { k: 'chat', w: 'KÖZPONT', s: ['KÉRLEK, OSSZÁTOK SZÉT AZ ÜZLETEK KÖZÖTT.', 'A SELEJTRE AZÉRT FIGYELJETEK!'], t: 170 }, { k: 'fordul', t: 300 }]
});
/* kitüntetések */
D.UZACH = [['rekt', 'REKESZTERMINÁTOR', '500 REKESZ MEGSEMMISÍTÉSE'], ['logi', 'LOGISZTIKAI CSODA', 'EGY PÁLYÁN MINDEN RENDELÉS IDŐBEN'], ['sofj', 'A SOFŐR TÉNYLEG JÖTT', 'SZÁLLÍTMÁNY FOGADÁSA KÉSÉS NÉLKÜL'], ['kszap', 'KENYÉRSZAPORÍTÁS', '100 PLUSZKENYÉR BEGYŰJTÉSE'], ['selm', 'SELEJTMENTES CSODA', 'AZ ÜZEMI PLUSZ TELJES ELHELYEZÉSE'], ['nemr', 'NEM ÉN RENDELTEM', '10 TÉVES SZÁLLÍTMÁNY FOGADÁSA'], ['husz', 'HÚSZ PERC', 'A SOFŐR MEGVÁRÁSA KÉT ÓRÁN ÁT'], ['liszt', 'LISZTÉRZÉKETLEN', 'A LISZTRAKTÁR SÉRÜLÉS NÉLKÜL'], ['gyar', 'GYÁRTÓSORI TÚLÉLŐ', 'AZ ÜZEMI PÁLYA TELJESÍTÉSE'], ['ucsod', 'ÜZEMI CSODA', 'AZ ÜZEMVEZETŐ ELSŐ PRÓBÁRA']];
D.ACH.push(...D.UZACH);
D.SZNEV = ['LISZTRAKTÁR', 'DAGASZTÓÜZEM', 'A GYÁRTÓSOR', 'KELESZTŐKAMRA', 'A KEMENCÉK POKLA', 'CSOMAGOLÓ ÉS EXPEDÍCIÓ'];
if (D.STAB) { const i = D.STAB.findIndex(q => q[0] === 'HELYSZÍNEK'); D.STAB.splice(i, 0, ['LOGISZTIKA', ['A SOFŐR', '(HÚSZ PERC MÚLVA)']], ['TÚLGYÁRTÁS', ['AZ ÜZEMVEZETŐ']]); D.STAB.find(q => q[0] === 'HELYSZÍNEK')[1].push('1 ÜZEM'); }
/* bossölés utáni feliratok */
D.LEGY = { m_pokol: 'A KEMENCECSERE EL LETT INDÍTVA.', m_sofor: 'A REKESZEK ELSZÁLLÍTVA!', b_uzem: 'AZ ÜZEM LEÁLLT.', m_liszt: 'A LISZTKIRÁLY LEÜLEPEDETT.', m_teszta: 'ÁTGYÚRVA!', m_sodro: 'KIFLIVERSENY VÉGE.', m_orzo: 'A KOVÁSZ ELPIHENT.' };
})(typeof window !== 'undefined' ? window : globalThis);
