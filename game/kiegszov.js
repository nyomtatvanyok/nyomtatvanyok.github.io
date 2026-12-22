/* 9.0 szövegei: a hat új karakter, Kópé és Tüsi új párbeszédei, a szövegértési feladatok. Itt lehet őket átírni. */
(function (G) {
'use strict';
const D = G.DATA; if (!D || !D.PARB) return;
Object.assign(D.CHAR, {
  szabi: { leg: 6, n: 'SZABI RÉME', t: 'A SZABADSÁGOK KASZÁSA', bs: 'DÉMONI', c: '#5a3a7a', q: '"AZ A VISSZATÉRŐ RÉMÁLMA, HOGY ÚGY HAL MEG A BEOSZTOTT, HOGY NEM MARADT BENT SZABIJA."', st: [['SEBESSÉG', 3], ['TÁMADÁS', 5], ['VÉDELEM', 4], ['EMBERSÉG', 0], ['BENT MARADT SZABADSÁG', -1, '47 NAP']], ta: 'SZABADSÁGMEGVONÁS: NÉGYÁGÚ KASZA, REPÜLNEK A NAPTÁRLAPOK', sp: 'SZABADSÁGSTOP', sd: '15 MP: AZ ELLENFELEK MEGÁLLNAK, A FŐELLENSÉG NEM TÁMAD, MINDEN ELLENFÉL UTÁN ÉLETERŐT SZÍV, ÉS +15 MP JÁR AZ IDŐRE MENŐ FELADATOKRA', say: 'DECEMBERBEN? KOMOLYAN?', pa: 'ÁTHOZOTT SZABADSÁG: A FEL NEM HASZNÁLT KÉPESSÉG A KÖVETKEZŐ PÁLYÁRA IS MEGMARAD', rel: 'A SOSEM KIVETT SZABADNAP', win: 'A GYŐZELEM NEM JOGOSÍT PIHENŐNAPRA.', lose: 'EZT LEVONOM A SZABADSÁGODBÓL.',
    be: ['A SZABADSÁGOD MEGVAN. CSAK TE NEM VAGY RAJTA.', 'A TEMETÉS HÁNYKOR KEZDŐDIK? NYITNI MÉG BE TUDSZ JÖNNI?', 'A PIHENŐNAPODAT MÁR MEGKAPTAD. TAVALY.', 'MIÉRT FOGLALTÁL SZÁLLÁST, MIELŐTT ELKÉSZÜLT A BEOSZTÁS?', 'A CSALÁDOD JÖVŐRE IS OTT LESZ.', 'AZ ESKÜVŐ A TIÉD? AKKOR ÉRTEM.'] },
  ragcsi: { leg: 7, n: 'RÁGCSI', t: 'A KIÉGETT PRÓBANAPOS-OKTATÓ', bs: 'KIÉGETT', c: '#6a6a78', q: '"AZ EGYETLEN ÉLŐLÉNY AZ ÜZLETBEN, AKI TÚLÉLTE A RÁGCSÁLÓIRTÁST, DE A MAI PRÓBANAPOST MÁR NEM BIZTOS, HOGY TÚLÉLI."', st: [['SEBESSÉG', 5], ['TÁMADÁS', 3], ['KITÉRÉS', 5], ['TÜRELEM', -1, '-20'], ['HELYISMERET', 5]], ta: 'KÁBELRÁGÁS: KÖZELI HARAPÁS, A SZIKRA TOVÁBBUGRIK. GÉPEKRE HÁROMSZOROS', sp: 'KIMEGYEK EGYRE', sd: '12 MP AZ EGÉRLYUKBAN: SÉRTHETETLEN, +40 HP, MÁSHOL BÚJIK ELŐ LISZTFELHŐBEN. A TÁMADÁS GOMBBAL HAMARABB IS', say: 'ÉN EZT JÓZANUL NEM NÉZEM VÉGIG.', pa: 'RUTIN: MINDEN NEGYEDIK TALÁLAT ELŐL KITÉR', rel: 'AZ UTOLSÓ KÁVÉ', win: 'MEGVAGYUNK. MEHETEK RÁGYÚJTANI?', lose: 'NA, EZT MÁR NEKED KELL BETANÍTANI.',
    be: ['MOST MAGYARÁZTAM EL NEKI, HOGY A FAGYASZTOTT TERMÉK A FAGYASZTÓBAN VAN.', 'HÁROM ÜZLETVEZETŐT TÚLÉLTEM. EZ A LÁNY VISZONT ÜGYES.', 'AZT KÉRDEZTE, HOGY A KÉZI SZELETELŐT HOL KELL BEKAPCSOLNI.', 'ÉN ITT KÁRTEVŐ VAGYOK, MÉGIS NEKEM KELL BETANÍTANI.', 'AZ ÚJ KOLLÉGA MIATT VISSZAHÍVTAM A RÁGCSÁLÓIRTÓT. MAGAMHOZ.', 'TEGNAP MÉG FÉLTEM A MÉREGTŐL. MA MÁR NÉZEM, MILYEN ÍZŰ.'] },
  lama: { leg: 8, n: 'BLAHAI LÁMA', t: 'AZ ALULJÁRÓ MEGVILÁGOSODOTTJA', bs: 'MEGVILÁGOSODOTT', c: '#e07a24', q: '"HA SOHA TÖBBÉ NEM AKARSZ DOLGOZNI, KÖLTÖZZ AZ ALULJÁRÓBA. ÉLD AZ ÁLMAID."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 4], ['BÖLCSESSÉG', 5], ['STRESSZ', -1, '0%'], ['MUNKAVISZONY', -1, 'MEGSZŰNT']], ta: 'SPIRITUÁLIS ENERGIA: HANGHULLÁM, ÁTMEGY MINDENKIN ÉS HÁTRALÖK', sp: 'NINCS MUNKA, NINCS PROBLÉMA', sd: '10 MP: MEGSZŰNIK A ROSSZ ESEMÉNY, ÁLL AZ ÓRA, AZ ELLENFELEKET NEM ÉRDEKLED, +50 HP, ÉS FÉL PERCIG SENKI SEM HÍV', say: 'NINCS MUNKA, NINCS PROBLÉMA.', pa: 'LEBEGÉS: AZ UGRÁS GOMBOT TARTVA LASSAN ERESZKEDIK', rel: 'AZ ALULJÁRÓ GYÖNGYEI', win: 'NYERTEM? NEM IS AKARTAM.', lose: 'ELENGEDTEM.',
    be: ['AKI NEM DOLGOZIK, NEM IS HIBÁZIK. AKI NEM HIBÁZIK, AZT ELŐLÉPTETIK.', 'A BOLDOGSÁG KULCSA, HOGY NINCS NÁLAD AZ ÜZLETKULCS.', 'NEM AZ ÉLET RÖVID, A MŰSZAK HOSSZÚ.', 'A PÉNZ NEM BOLDOGÍT. PRÓBÁLTAM NÉLKÜLE IS, ÚGY SEM.', 'A HÉTFŐ CSAK ANNAK HÉTFŐ, AKINEK VAN MUNKAHELYE.', 'AZ ÉBRESZTŐÓRA A SAJÁT MAGAD ELLEN ELKÖVETETT MERÉNYLET.', 'AKI KORÁN KEL, AZ VALÓSZÍNŰLEG NYITÓS.'] },
  helyettes: { leg: 1, n: 'LIPÓTI SERIFFHELYETTES', t: 'A JÓ ZSARU', bs: 'LEGENDÁS', c: '#a8743a', q: '"Ő MOSOLYOGVA KÉRDEZI MEG, AMITŐL A TÖBBIEKNEK MÁR IZZAD A TENYERÜK."', st: [['SEBESSÉG', 4], ['TÁMADÁS', 4], ['VÉDELEM', 4], ['KEDVESSÉG', 5], ['HÁTSÓ SZÁNDÉK', 5]], ta: 'IGAZSÁGOSZTÓ KIFLI: KÉT LÖVEDÉK, A FALRÓL IS VISSZAPATTAN', sp: 'CSAK BENÉZTEM', sd: 'MINDENKI MEGNYUGSZIK, HÁROM MÁSODPERC MÚLVA ELŐKERÜL A BIZONYÍTÉKLISTA, ÉS EGYSZERRE KAPNAK KRITIKUS SEBZÉST', say: 'CSAK BENÉZTEM.', pa: 'KOLLEGIÁLIS VISZONY: AZ ELLENŐRÖK 40%-KAL KISEBBET SEBEZNEK RAJTA', rel: 'A CSILLOGÓ JELVÉNY', win: 'NA LÁTOD, NEM IS FÁJT.', lose: 'SEMMI BAJ. EZT IS FELÍRTAM.',
    be: ['NYUGI, NEM ELLENŐRIZNI JÖTTEM.', 'CSAK KÍVÁNCSISÁGBÓL KÉRDEZEM.', 'NEM LESZ BELŐLE SEMMI.', 'MESÉLD EL NYUGODTAN, ÉN NEM MONDOM TOVÁBB.', 'EGYÉBKÉNT EZT KI ENGEDÉLYEZTE?', 'PERSZE, HOGY KÖZTÜNK MARAD. A CSOPORTBAN.'] },
  rkeeper: { leg: 3, n: 'R_KEEPER', t: 'A TIZEDIK SZEZON TÚLÉLŐJE', bs: 'ELPUSZTÍTHATATLAN', c: '#2a5ab0', q: '"2016 ÓTA SZOLGÁL. AZÓTA HÁROMSZOR CSERÉLTEK ÜZLETVEZETŐT, HATSZOR CÉGES TELEFONT, DE AZ Ő ÉRINTŐKÉPERNYŐJÉT EGYSZER SEM."', st: [['SEBESSÉG', 1], ['TÁMADÁS', 5], ['VÉDELEM', 5], ['RAM', -1, 'ELFOGYOTT'], ['GARANCIA', -1, 'LEJÁRT'], ['VÁLASZIDŐ', -1, '3-5 MUNKANAP']], ta: 'BLOKKSOROZAT: A VÉGTELEN BLOKK KÖRBETEKERI, AKIT ELTALÁL', sp: 'NEM VÁLASZOL', sd: '12 MP: MINDEN ELLENFÉL ÉS FŐELLENSÉG LEFAGY, CSAK Ő MOZOG', say: 'AZ R_KEEPER NEM VÁLASZOL.', pa: 'ÚJRAINDÍTÁS: PÁLYÁNKÉNT EGYSZER A HALÁL UTÁN MAGÁTÓL ÚJRAINDUL', rel: 'AZ EREDETI KIJELZŐVÉDŐ FÓLIA', win: 'NAPI ZÁRÁS KÉSZ. NYOMTATNI NEM TUDOK.', lose: 'EZT MOST TÉNYLEG NEM MENTETTEM EL.',
    be: ['NEKED MÁR MEGINT ÚJ SAMSUNGOD VAN?', 'ÉN MÉG ARRA IS EMLÉKSZEM, AMIKOR ITT KÉSZPÉNZZEL FIZETTEK.', 'ENGEM AKKOR KAPCSOLNAK KI, AMIKOR MÁR FÜSTÖLÖK.', 'A KOLLÉGANŐ KÖRME HOSSZABB, MINT A GARANCIÁM VOLT.', 'NYOMD MEG MÉG HATSZOR, ATTÓL BIZTOS GYORSABB LESZEK.', 'AZÉRT NEM ÉRZÉKELEM, MERT NEM AKAROM.', 'A SZÁMOLÓGÉPEM MÁR RÉG FELMONDOTT, CSAK A BURKOLATOM JÁR BE.'] },
  suni: { leg: 9, n: 'SÜNI TANÁRBÁCSI', t: 'A SZÖVEGÉRTÉS UTOLSÓ REMÉNYE', bs: 'PEDAGÓGIAI VÉGSTÁDIUM', c: '#4a8a44', q: '"EREDETILEG ELSŐ OSZTÁLYOSOKAT TANÍTOTT. AZTÁN KAPOTT EGY LIPÓTI MESSENGER-CSOPORTOT."', st: [['SEBESSÉG', 3], ['TÁMADÁS', 4], ['INTELLIGENCIA', 5], ['TÜRELEM', -1, '1%'], ['ELOLVASOTT ÜZENETEK', -1, '100%'], ['MEGÉRTETT VÁLASZOK', -1, '0%']], ta: 'PIROS JAVÍTÁS: HATALMAS PIROS X-EK, KÉT ELLENFELEN IS ÁTMENNEK', sp: 'OLVASD EL MÉG EGYSZER!', sd: 'FELADATLAP MINDENKINEK. AKI ROSSZUL VÁLASZOL, SEBZŐDIK, ÉS VISSZAKERÜL A SZAKASZ ELEJÉRE', say: 'OLVASD EL MÉG EGYSZER!', pa: 'MAGÁNÓRA: A SZÖVEGÉRTÉSI FELADAT DUPLÁN FIZET', rel: 'A ZÖLD MUNKAFÜZET', win: 'ÖTÖS ALÁ. A TÖBBIEK KARÓT KAPNAK.', lose: 'ÉN EZT LEÍRTAM. FÉLKÖVÉRREL.',
    be: ['AZ ÜZENET MÁSODIK FELÉT IS ÉN ÍRTAM.', 'A PONT UTÁN MÉG FOLYTATÓDOTT.', 'A FÉLKÖVÉR BETŰ NEM DEKORÁCIÓ.', 'A HOLNAP AZ NEM EGY TETSZŐLEGESEN KIVÁLASZTOTT NAP.', 'AZT MÁR TUDOM, HOGY LÁTTAD. MOST PRÓBÁLD MEG ELOLVASNI.', 'NEM BAJ, HA LASSAN ÉRTESZ. CSAK ÉRTS VALAMIT.', 'AZÉRT ÍRTAM LE, HOGY NE KELLJEN FELHÍVNOD.'] }
});
const UJ = D.UJ9 = ['szabi', 'ragcsi', 'lama', 'helyettes', 'rkeeper', 'suni']; D.CHK = D.CHK.concat(UJ);
D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('SZABI RÉME', 'RÁGCSI', 'BLAHAI LÁMA', 'LIPÓTI SERIFFHELYETTES', 'R_KEEPER', 'SÜNI TANÁRBÁCSI');
/* kategóriák a karakterválasztóban */
D.KATEG = [['CSAPAT', ['gabor', 'bnorbi', 'nnorbi', 'joci', 'pek']], ['LEGENDÁK', ['magus', 'lipot', 'teknos', 'sheriff', 'helyettes', 'elek']], ['BIRODALOM', ['exec', 'foldes', 'hajdu', 'croass', 'kim', 'sun']], ['TÚLÉLŐK', ['hos', 'akcio', 'rkeeper', 'szabi']], ['KIÉGETTEK', ['kope', 'ragcsi', 'lama', 'suni']]];
/* ---- párbeszédek a főellenségekkel: [ki: 0 játékos, 1 főellenség, 2 leírás; szöveg; beszélő arca; hallgató arca; 1 = hatásszünet] ---- */
Object.assign(D.PARB, {
  szabi: {
    b_balint: [[1, 'HÁNY NAP SZABADSÁGA MARADT A DOLGOZÓKNAK?', 'ke', 'nn', 0], [0, 'ÖSSZESEN 846.', 'nn', 'me', 0], [1, 'ÉS EZT HOGY FOGJUK KIADNI?', 'ke', 'nn', 0], [0, 'ÉN ABBAN BÍZTAM, HOGY EZT NEM KÉRDEZED MEG.', 'sz', 'iz', 1]],
    b_la: [[1, 'KI AZ OTT, AKI A PULTRA BORULVA ALSZIK?', 'sz', 'nn', 0], [0, 'Ő MOST VAN SZABADSÁGON.', 'gu', 'nn', 0], [1, 'A PULTON?', 'me', 'gu', 0], [0, 'TENGERPARTOT KÉRT. EZ JUTOTT.', 'gu', 'me', 1]],
    b_los: [[1, 'SZABADSÁGKÉRELEM ÉRKEZETT.', 'sz', 'nn', 0], [0, 'ELUTASÍTOM.', 'nn', 'nn', 0], [1, 'MÉG MEG SEM NYITOTTA.', 'sz', 'gu', 0], [0, 'ÍGY SOKKAL SZEMÉLYTELENEBB.', 'gu', 'iz', 1]],
    m_nagyt: [[1, 'LÁTTAM, HOGY VALAKI MOSOLYGOTT.', 'sz', 'nn', 0], [0, 'MIKOR JÖTT MEG A NYARALÁSBÓL?', 'sz', 'nn', 0], [1, 'NEM IS VOLT NYARALNI.', 'nn', 'nn', 0], [0, 'AKKOR JÓ. MÁR AZT HITTEM, HIBÁZTAM.', 'gu', 'me', 1]],
    b_uzem: [[1, 'NÁLUNK KARÁCSONYKOR LEÁLL A SZALAG.', 'gu', 'nn', 0], [0, 'KIVEL BESZÉLTED MEG?', 'sz', 'nn', 0], [1, 'A SZALAGGAL.', 'iz', 'sz', 0], [0, 'ŐT IS BEOSZTOTTAM.', 'gu', 'iz', 1]],
    m_sofor: [[1, 'KÉT HETE VEZETEK. HOL LEHET MEGÁLLNI?', 'iz', 'nn', 0], [0, 'JANUÁRBAN.', 'gu', 'iz', 1]],
    b_baro: [[1, 'NÁLAM A JOBBÁGYNAK EGY SZABADNAPJA VAN. AMIKOR MEGHAL.', 'gu', 'nn', 0], [0, 'ÉS AZT ELŐRE KELL KÉRNIE?', 'ke', 'nn', 0], [1, 'NEM.', 'nn', 'me', 0], [0, 'AMATŐR.', 'gu', 'me', 1]],
    b_munka: [[1, 'MIKOR VETTEK KI ITT UTOLJÁRA SZABADSÁGOT?', 'sz', 'nn', 0], [0, 'VAN EGY FÉNYKÉPEM RÓLA. FEKETE-FEHÉR.', 'gu', 'me', 1]]
  },
  ragcsi: {
    b_la: [[1, 'MAGA MIT KERES ITT?!', 'ki', 'nn', 0], [0, 'A RAKTÁRKULCSOT.', 'nn', 'nn', 0], [1, 'MIÉRT MAGÁNÁL VAN?', 'ke', 'nn', 0], [0, 'MERT A MÁSIK KETTŐ PRÓBANAPOS.', 'so', 'iz', 1]],
    b_balint: [[1, 'HÁNY PRÓBANAPOS VOLT EZEN A HÉTEN?', 'ke', 'nn', 0], [0, 'KILENC.', 'so', 'nn', 0], [1, 'ÉS HÁNY MARADT?', 'ke', 'nn', 0], [0, 'ÉN.', 'nn', 'me', 1]],
    b_los: [[1, 'ADJA MEG A MUNKATÁRS FAJÁT.', 'sz', 'nn', 0], [0, 'KELLETT EZ A MEZŐ VALAHA?', 'ke', 'nn', 0], [1, 'KEDD ÓTA KÖTELEZŐ.', 'sz', 'so', 0], [0, 'KEDDEN VETTÉK FEL AZ UNOKAÖCSÉT.', 'so', 'iz', 1]],
    m_nagyt: [[1, 'NYOLCVANHÉTSZER MENTÉL KI CIGIZNI.', 'sz', 'nn', 0], [0, 'ABBÓL HATSZOR CIGIZNI.', 'so', 'nn', 0], [1, 'ÉS A TÖBBI?', 'ke', 'nn', 0], [0, 'CSAK ÁLLTAM. NÉZTEM A FALAT.', 'nn', 'me', 1]],
    b_uzem: [[1, 'EGÉR A GYÁRTÁSBAN! LEÁLLÍTANI MINDENT!', 'ki', 'nn', 0], [0, 'NYUGI, CSAK A BETANÍTÁSI ANYAGÉRT JÖTTEM.', 'so', 'nn', 0], [1, 'NINCS BETANÍTÁSI ANYAG.', 'nn', 'nn', 0], [0, 'GONDOLTAM. AZ ELŐZŐT IS ÉN ETTEM MEG.', 'nn', 'me', 1]],
    m_sofor: [[1, 'KI VESZI ÁT AZ ÁRUT?', 'ke', 'nn', 0], [0, 'A PRÓBANAPOS.', 'so', 'nn', 0], [1, 'HOL VAN?', 'ke', 'nn', 0], [0, 'A HŰTŐBEN. KERESI A KILINCSET.', 'nn', 'iz', 1]],
    b_baro: [[1, 'EGÉR! ELŐ A MACSKÁT!', 'ki', 'nn', 0], [0, 'ELSŐ NAPJA VAN ITT?', 'ke', 'nn', 0], [1, 'KINEK?', 'me', 'nn', 0], [0, 'A MACSKÁNAK. AKKOR ŐT IS ÉN TANÍTOM BE.', 'so', 'me', 1]],
    b_ia: [[1, 'RÁGCSÁLÓNYOMOKAT TALÁLTAM!', 'ki', 'nn', 0], [0, 'AZOK LÁBNYOMOK. MUNKÁBA JÁROK.', 'so', 'me', 1]]
  },
  lama: {
    b_balint: [[1, 'MAGA MIÉRT NEM DOLGOZIK?', 'ke', 'nn', 0], [0, 'MEGTALÁLTAM A BELSŐ BÉKÉMET.', 'nn', 'nn', 0], [1, 'ÉS ABBÓL MEG LEHET ÉLNI?', 'ke', 'nn', 0], [0, 'A FIZETÉSBŐL MEG LEHETETT?', 'gu', 'iz', 1]],
    b_los: [[1, 'ÖNNEK NINCS AKTÍV MUNKAVISZONYA.', 'sz', 'nn', 0], [0, 'ELÉRTEM A MEGVILÁGOSODÁST.', 'gu', 'iz', 1]],
    b_la: [[1, 'HOL A MUNKAVÉDELMI CIPŐJE?', 'sz', 'nn', 0], [0, 'NEM ÉRINTEM A FÖLDET.', 'nn', 'me', 0], [1, 'ERRE NINCS ROVATOM.', 'iz', 'nn', 0], [0, 'AKKOR MÁR TE IS KÖZEL JÁRSZ.', 'gu', 'me', 1]],
    m_nagyt: [[1, 'HÁROM ÓRÁJA NEM MOZDULTÁL.', 'sz', 'nn', 0], [0, 'TE SEM.', 'nn', 'me', 0], [1, 'ÉN FIGYELEK.', 'sz', 'nn', 0], [0, 'ÉN NEM. ÉS MÉGIS KI FÁRADT EL?', 'gu', 'iz', 1]],
    b_uzem: [[1, 'MIÉRT ÜL A FUTÓSZALAGON?!', 'ki', 'nn', 0], [0, 'AZ ÉLET IS VISZ VALAHOVÁ.', 'nn', 'nn', 0], [1, 'EZ A KEMENCÉBE VISZ!', 'ki', 'iz', 0], [0, 'MONDOM.', 'gu', 'me', 1]],
    m_sofor: [[1, 'MERRE VAN A KIJÁRAT?', 'ke', 'nn', 0], [0, 'BENNED.', 'nn', 'me', 0], [1, 'ÉN TIZENKÉT MÉTERES KAMIONNAL VAGYOK.', 'iz', 'nn', 0], [0, 'AKKOR LASSAN TOLASS KI MAGADBÓL.', 'gu', 'so', 1]],
    b_baro: [[1, 'MUNKÁRA, CSAVARGÓ!', 'ki', 'nn', 0], [0, 'KÉTSZÁZ ÉV MÚLVA IS EZT MONDJÁK MAJD.', 'nn', 'nn', 0], [1, 'ÉS TE MIT FELELSZ?', 'ke', 'nn', 0], [0, 'KÉTSZÁZ ÉV MÚLVA IS EZT.', 'gu', 'so', 1]]
  },
  helyettes: {
    b_balint: [[0, 'NA, HOGY MEGY A BOLT?', 'gu', 'nn', 0], [1, 'KITŰNŐEN.', 'nn', 'gu', 0], [0, 'ENNEK ÖRÜLÖK. EZT LEÍRNÁD NEKEM DÁTUMMAL?', 'gu', 'nn', 0], [1, 'MIÉRT?', 'iz', 'gu', 0], [0, 'EMLÉKBE.', 'gu', 'iz', 1]],
    b_la: [[1, 'EZ AZ ÉN ELLENŐRZÉSEM.', 'sz', 'nn', 0], [0, 'PERSZE! ÉN CSAK KÁVÉT HOZTAM.', 'gu', 'nn', 0], [1, 'KEDVES.', 'nn', 'gu', 0], [0, 'EGYÉBKÉNT A TIÉD MIKOR VOLT UTOLJÁRA?', 'gu', 'iz', 1]],
    b_los: [[1, 'JELSZÓ?', 'sz', 'nn', 0], [0, 'MI SZOKOTT LENNI?', 'gu', 'nn', 0], [1, 'JELSZO123.', 'nn', 'gu', 0], [0, 'KÖSZÖNÖM SZÉPEN.', 'gu', 'me', 1]],
    m_nagyt: [[1, 'ÉN MINDENT LÁTOK.', 'sz', 'nn', 0], [0, 'ÓRIÁSI! ÉS AZT, AMIT TÖRÖLTÉL?', 'gu', 'nn', 0], [1, 'AZT NEM TÖRÖLTEM.', 'iz', 'gu', 0], [0, 'AKKOR JÓ. MELYIKET?', 'gu', 'iz', 1]],
    b_uzem: [[0, 'SZÉP ÜZEM! SOSEM ÁLL MEG?', 'gu', 'nn', 0], [1, 'SOHA.', 'gu', 'nn', 0], [0, 'ÉS A KARBANTARTÁST MIKOR ÍRJÁTOK ALÁ?', 'gu', 'nn', 0], [1, 'ELŐRE.', 'iz', 'gu', 1]],
    m_sofor: [[0, 'FÁRASZTÓ LEHET ENNYIT VEZETNI.', 'gu', 'nn', 0], [1, 'TIZENHAT ÓRÁJA ÜLÖK BENNE.', 'so', 'gu', 0], [0, 'TIZENHAT? HÁT EZ CSODÁLATOS. HOGY ÍRJÁK A NEVED?', 'gu', 'iz', 1]],
    b_baro: [[0, 'MICSODA BIRTOK! PAPÍR IS VAN RÓLA?', 'gu', 'nn', 0], [1, 'A KIRÁLYTÓL KAPTAM.', 'gu', 'nn', 0], [0, 'SZÓBAN?', 'gu', 'nn', 0], [1, '...', 'so', 'gu', 0], [0, 'NEM SZÓLTAM. CSAK LEÍRTAM.', 'gu', 'iz', 1]],
    b_nav: [[0, 'KOLLÉGA! MEGISZUNK EGY KÁVÉT?', 'gu', 'nn', 0], [1, 'SZOLGÁLATBAN NEM.', 'sz', 'gu', 0], [0, 'AZT IS FELÍRHATOM, HOGY VISSZAUTASÍTOTTAD?', 'gu', 'iz', 1]]
  },
  rkeeper: {
    b_los: [[1, 'ELAVULT RENDSZER ÉSZLELVE.', 'sz', 'nn', 0], [0, 'ANYÁDAT.', 'ki', 'nn', 0], [1, 'KÉREM, FRISSÍTSE A SZOFTVERT.', 'sz', 'nn', 0], [0, 'TE MÉG ÖTLET SEM VOLTÁL, AMIKOR ÉN MÁR A KARÁCSONYI ROHAMOT VITTEM.', 'sz', 'iz', 1]],
    b_nav: [[1, 'KÉREM A NAPI ZÁRÁST.', 'sz', 'nn', 0], [0, 'VÁRJÁL.', 'so', 'nn', 0], [2, 'ÖT MÁSODPERC CSEND.', 'csend'], [1, 'MEDDIG?', 'ke', 'nn', 0], [0, 'NA, MOST AZÉRT IS ÚJRAINDULOK.', 'ki', 'iz', 1]],
    b_balint: [[1, 'MENNYIBE KERÜLNE EGY ÚJ GÉP?', 'ke', 'nn', 0], [0, 'ITT ÁLLOK MELLETTED.', 'sz', 'me', 0], [1, 'CSAK ELMÉLETBEN KÉRDEZEM.', 'iz', 'sz', 0], [0, 'ELMÉLETBEN MOST TÖRÖLTEM A HETI FORGALMAT.', 'gu', 'iz', 1]],
    b_la: [[1, 'EZ A KIJELZŐ RAGAD.', 'sz', 'nn', 0], [0, 'AZ 2019-ES LEKVÁR. TISZTELD A MÚLTAT.', 'sz', 'me', 1]],
    m_nagyt: [[1, 'ÉN VAGYOK A LEGÚJABB KAMERARENDSZER.', 'gu', 'nn', 0], [0, 'KÁBELED VAN?', 'nn', 'nn', 0], [1, 'VEZETÉK NÉLKÜLI VAGYOK.', 'gu', 'nn', 0], [0, 'AKKOR SENKI SEM FOG BENNED MEGBOTLANI. SZOMORÚ ÉLET.', 'so', 'me', 1]],
    b_uzem: [[1, 'NÁLUNK MÁR ROBOTOK DOLGOZNAK.', 'gu', 'nn', 0], [0, 'ÉS MENNYIT KAPNAK?', 'ke', 'nn', 0], [1, 'SEMMIT.', 'nn', 'nn', 0], [0, 'ÉN IS. TÍZ ÉVE. KÜLDD IDE ŐKET, ALAPÍTUNK VALAMIT.', 'gu', 'iz', 1]],
    m_sofor: [[1, 'HOZTAM EGY ÚJ KASSZAGÉPET.', 'nn', 'nn', 0], [0, 'MONDD MÉG EGYSZER.', 'ki', 'iz', 0], [1, 'VISSZAVISZEM.', 'iz', 'sz', 1]],
    b_baro: [[1, 'MIFÉLE ÖRDÖGI SZERKEZET EZ?', 'me', 'nn', 0], [0, 'KASSZA. TÍZEZER ALATT NEM ADOK VISSZA.', 'nn', 'nn', 0], [1, 'TŰZRE VELE!', 'ki', 'nn', 0], [0, 'FÜSTÖLTEM MÁR. OTTHON VAGYOK BENNE.', 'gu', 'me', 1]],
    b_info: [[1, 'TAVALY ÓTA KERESEM A HIBÁDAT.', 'iz', 'nn', 0], [0, 'ÉN IS A TIÉDET.', 'sz', 'me', 0], [1, 'ÉS?', 'ke', 'nn', 0], [0, 'TE KIKAPCSOLHATÓ VAGY.', 'gu', 'iz', 1]]
  },
  suni: {
    b_la: [[0, 'MUTASS EGY TIPIKUS ÜZENETVÁLTÁST.', 'ke', 'nn', 0], [1, 'AZT KÉRTEM, HOGY CSAK EGY SZÁMOT ÍRJANAK.', 'sz', 'nn', 0], [0, 'ÉS?', 'ke', 'nn', 0], [1, 'KÜLDTEK EGY HANGÜZENETET.', 'so', 'iz', 1], [2, 'SÜNI LASSAN BECSUKJA A MUNKAFÜZETET.', 'fuzet']],
    b_balint: [[0, 'MI VOLT A KÉRDÉS A LEVÉLBEN?', 'ke', 'nn', 0], [1, 'MELYIK LEVÉLBEN?', 'me', 'iz', 0], [0, 'AMELYIKRE AZT ÍRTAD: OKÉ.', 'sz', 'nn', 0], [1, 'AZ JÓ VÁLASZ VOLT.', 'gu', 'nn', 0], [0, 'AZT KÉRDEZTEM, HÁNY ÓRAKOR.', 'ki', 'iz', 1]],
    b_los: [[1, 'A VÁLASZ LEGALÁBB SZÁZ KARAKTER LEGYEN.', 'sz', 'nn', 0], [0, 'VÉGRE VALAKI, AKI HOSSZÚ SZÖVEGET KÉR.', 'me', 'nn', 0], [1, 'A TARTALMÁT NEM ELLENŐRZÖM.', 'nn', 'me', 0], [0, 'AKKOR TE VAGY A BAJ FORRÁSA.', 'ki', 'iz', 1]],
    m_nagyt: [[1, 'MINDENKI LÁTTA AZ ÜZENETEDET. FELVÉTELEM VAN RÓLA.', 'sz', 'nn', 0], [0, 'ÉS LÁTSZIK RAJTA, HOGY OLVASTÁK?', 'ke', 'nn', 0], [1, 'AZT LÁTOM, HOGY GÖRGETTEK.', 'nn', 'iz', 0], [0, 'KÉREK EGY PERCET. VAGY EGY ÉVET.', 'iz', 'me', 1]],
    b_uzem: [[1, 'A TÁBLÁRA KI VAN ÍRVA: NE NYÚLJ BELE!', 'sz', 'nn', 0], [0, 'ÉS HÁNYAN NYÚLTAK BELE?', 'ke', 'nn', 0], [1, 'AKI KIÍRTA, AZ IS.', 'so', 'iz', 1]],
    m_sofor: [[0, 'A CÍMBEN MELYIK SZÓ VOLT NEHÉZ?', 'ke', 'nn', 0], [1, 'A HÁTSÓ BEJÁRAT.', 'iz', 'nn', 0], [0, 'AZ KÉT SZÓ. EGYES.', 'sz', 'iz', 1]],
    b_baro: [[1, 'A PARASZT NE OLVASSON!', 'ki', 'nn', 0], [0, 'EZ MEGVALÓSULT.', 'so', 'me', 0], [1, 'BETILTOTTÁK?', 'ke', 'nn', 0], [0, 'NEM. KAPTAK CSOPORTOS ÜZENETET.', 'iz', 'so', 1]]
  }
});
/* ---- kapcsolódó karakterek: ellenőrzőpontnál futnak össze ---- */
D.KTAL = {
  kope: [['magus', [[0, 'EL TUDSZ TÜNTETNI VALAMIT?', 'ke', 'nn', 0], [1, 'PERSZE!', 'gu', 'nn', 0], [0, 'AZT, AKI EZT A JÁTÉKOT KITALÁLTA.', 'sz', 'me', 1, 't']]], ['suni', [[1, 'TE IS SÜN VAGY! ÉS TUDSZ OLVASNI?', 'me', 'nn', 0], [0, 'TUDOK. EZÉRT NEM VÁLASZOLOK.', 'so', 'nn', 0, 't'], [1, 'VÉGRE EGY ÉRTELMES HANG.', 'nn', 'nn', 0], [0, 'ÉN MEGETTEM A FÜZETEDET.', 'gu', 'so', 1]]]],
  szabi: [['hos', [[1, 'JÖVŐ HÉTRE KÉRTEM EGY SZABADNAPOT.', 'iz', 'nn', 0], [0, 'MIRE KELL?', 'sz', 'nn', 0], [1, 'ALUDNÉK.', 'nn', 'nn', 0], [0, 'AZT ITT IS SZOKTÁL.', 'gu', 'so', 1]]]],
  ragcsi: [['tusi', [[1, 'TE MÉG MINDIG ITT VAGY?', 'so', 'nn', 0], [0, 'VOLT HÁROM ÁLLÁSINTERJÚM.', 'nn', 'nn', 0], [1, 'ÉS?', 'ke', 'nn', 0], [0, 'MINDENHOL ENGEM AKARNAK IRTANI. ITT LEGALÁBB ISMEREM A JÁRÁST.', 'so', 'so', 1]]]],
  lama: [['teknos', [[1, 'TE IS LASSÍTASZ?', 'nn', 'nn', 0], [0, 'ÉN MÁR MEGÁLLTAM.', 'nn', 'me', 0], [1, 'TANÍTS, MESTER.', 'me', 'nn', 0], [0, 'NEM. AZ MÁR MUNKA LENNE.', 'gu', 'so', 1]]]],
  helyettes: [['sheriff', [[0, 'BEVALLOTTA.', 'gu', 'nn', 0], [1, 'MIT?', 'sz', 'nn', 0], [0, 'MÉG NEM TUDOM, CSAK MEGKÉRDEZTEM, HOGY VAN.', 'gu', 'so', 1]]]],
  rkeeper: [['joci', [[0, 'JOCI, HÁNYADIK TELEFONOD EZ?', 'ke', 'nn', 0], [1, 'MIÉRT?', 'me', 'nn', 0], [0, 'CSAK ÉRDEKEL, HÁNY GENERÁCIÓT FOGOK MÉG ELTEMETNI.', 'gu', 'iz', 1]]]],
  suni: [['joci', [[0, 'MILYEN SZINTŰ SZÖVEGÉRTÉSI FELADATOKAT KÉSZÍTSEK?', 'ke', 'nn', 0], [1, 'ELSŐ OSZTÁLY.', 'nn', 'nn', 0], [0, 'ALSÓ VAGY FELSŐ TAGOZAT?', 'ke', 'nn', 0], [1, 'ÓVODA, HA MEGOLDHATÓ.', 'so', 'iz', 1]]]]
};
/* {t}: a helyszín témája; minden üzleti főellenségre és minibossra */
Object.assign(D.BESZ, {
  szabi: ['{t}? EZ NEM INDOK A HIÁNYZÁSRA.', '{t}? AKKOR A SZABADSÁGODAT IS ÁTTESZEM.', 'EGY NAPOT KÉRTÉL. EGY ÉJSZAKÁT KAPSZ. VELEM.', '{t}? A TÚLÓRÁBA BELEFÉR.', 'A TÚLVILÁGON IS KÉTMŰSZAK VAN. MEGNÉZTEM.', '{t}? ORVOSI PAPÍR VAN RÓLA?', 'SZÉP TERVEID VOLTAK JÚLIUSRA. VOLTAK.'],
  ragcsi: ['{t}? EZT A PRÓBANAPOS CSINÁLTA. TEGNAP A MÁSIK.', '{t}? LÁTTAM ROSSZABBAT. BETANÍTOTTAM.', 'VÁRJ, ELSZÍVOM. ÚGYSEM MENEKÜLSZ GYORSABBAN.', '{t}? ERRE MÁR EGÉRFOGÓ SEM KELL, MAGÁTÓL ÖSSZEDŐL.', 'NYÚLJ NYUGODTAN A KÁBELHEZ. ÉN IS ÍGY KEZDTEM.', '{t}? ELMONDTAM HÁROMSZOR. LERAJZOLTAM. MEGETTÉK.', 'KIHALT A FÉL CSALÁDOM. A MÁSIK FELE ITT DOLGOZIK.'],
  lama: ['{t}? ENGEDD EL. ÉN A LAKÁST IS ELENGEDTEM.', '{t}? AKI NEM NÉZ ODA, ANNAK MÁR MEG IS OLDÓDOTT.', 'TE HARAGSZOL. ÉN MEG ÜLÖK. MELYIKÜNK JÁR JOBBAN?', '{t}? EZ CSAK ADDIG PROBLÉMA, AMÍG BE VAGY JELENTVE.', 'A HARAG OLYAN, MINT A ZÁRÁS. VALAKI MÁSNAK KELL MEGCSINÁLNIA.', '{t}? A KARMA RENDEZI. DE NEM MÁRA ÍGÉRTE.', 'ÜLJ LE MELLÉM. VAN MÉG EGY KARTON.'],
  helyettes: ['{t}? NEM BAJ, ELŐFORDUL. HÁNYSZOR IS?', '{t}? CSAK ÚGY KÉRDEZEM. MIKOR KEZDŐDÖTT?', 'JAJ, NEM KELL IZGULNI! ÜLJ LE. ODA, A LÁMPA ALÁ.', '{t}? ÉRTEM ÉN. ÉS KI TUDOTT MÉG RÓLA?', 'SEGÍTENI JÖTTEM. NEKED CSAK ALÁ KELL ÍRNOD.', '{t}? MARADJON KÖZTÜNK. MEG A MELLÉKLETBEN.', 'DE SZÉP EZ AZ ÜZLET! HOL VAN A HÁTSÓ KIJÁRAT?'],
  rkeeper: ['{t}? NINCS ILYEN CIKKSZÁM.', '{t}? ERRE EGYSZER MÁR ÚJRAINDULTAM.', 'NE BÖKDÖSS. MÉG A TEGNAPIT DOLGOZOM FEL.', '{t}? HOMOKÓRA. NÉZD, MILYEN SZÉPEN FOROG.', 'TÍZ ÉVE ÜTNEK NAP MINT NAP. TE VAGY AZ ELSŐ, AKINEK VISSZAADOM.', '{t}? SZTORNÓ.', 'NEM LASSÚ VAGYOK. KIVÁROM, AMÍG FELADOD.'],
  suni: ['{t}? HOL VAN EBBEN A MONDATBAN AZ ÁLLÍTMÁNY?', '{t}? EZT KÉTSZER IS LEÍRTAM. EGYSZER RAJZZAL.', 'KÉREM AZ ELLENŐRZŐDET. A SZÜLŐ IS BEJÖHET.', '{t}? EGYES. LEÜLHETSZ.', 'EMELD FEL A KEZED, HA NEM ÉRTED. SENKI? SEJTETTEM.', '{t}? A KÉRDŐJEL NEM DÍSZ A VÉGÉN.', 'MOST LASSAN MONDOM. NEM MIATTAD. MAGAM MIATT.'],
  kope: ['{t}? TÜSI, EZT FEL LEHET GYÚJTANI?', '{t}? VAN EGY ÖTLETEM. MENNYI LISZT VAN ITTHON?', 'TÜSI SZERINT MEGHALUNK. ÉN AZT KÉRDEZTEM, HOGY ELŐTTED VAGY UTÁNAD.', '{t}? MI LENNE, HA MEGETETNÉNK VELE VALAKIT?', 'NE FÉLJ, TÜSI NEM HARAP. DE. HARAP.', '{t}? EZT EGYSZER MÁR ELÁSTUK.', 'MI TÖRTÉNIK, HA ITT MEGHÚZOM? AZ A LÁBAD?']
});
Object.assign(D.HARC, {
  szabi: ['EGY NAP MÍNUSZ!', 'EZT IS ELUTASÍTOM.', 'KIMERÜLT VAGY? KIVÁLÓ.', 'MÉG 46.', 'HÉTFŐN VÁRLAK.'],
  ragcsi: ['EGY PERC, ODAÉG A CIGIM.', 'HA MEGHALOK, LEGALÁBB ÜLHETEK.', 'EZT IS BELE KÉNE RÁGNI A FEJÜKBE.', 'ROSSZABB VOLT A KEDDI PRÓBANAPOS.', 'KÖHÖGÖK, DE NEM FÉLELEMBŐL.'],
  lama: ['ÓÓÓM. VAGY ÓÓÓDALÉP.', 'NEM ÜTÖK. CSAK ÁTADOM.', 'A FÁJDALOM ÁTMENETI. A HÉTFŐ NEM.', 'BÉKE. HANGOSAN.', 'ENGEDD EL A HP-DAT.'],
  helyettes: ['BOCSÁNAT! VÉLETLEN VOLT. EZ IS.', 'SZÉPEN KÉRTEM.', 'MOSOLYOGJ, FELVÉTEL KÉSZÜL!', 'NEM HARAGSZOM. DOKUMENTÁLOK.', 'KITŰNŐ EGYÜTTMŰKÖDÉS!'],
  rkeeper: ['NYUGTA KELL?', 'FOLYAMATBAN. FOLYAMATBAN. FOLYAMATBAN.', 'HIBAKÓD: TE.', 'KÉRI ZACSKÓBAN?', 'FÜSTÖLÖK. EZ NORMÁLIS.'],
  suni: ['OLVASD EL! HANGOSAN!', 'PIROSSAL ALÁHÚZVA!', 'EZ KÉRDŐ MONDAT VOLT!', 'NEM OSZTÁLYZOK. ÍTÉLEK.', 'KIMEHETSZ. ÖRÖKRE.'],
  kope: ['TÜSI, SZERINTED EZ HAL BELE ELŐSZÖR?', 'ENNEK BELÜL IS PUHÁNAK KELL LENNIE!', 'MÉG EGYET! AZ ARCÁT!', 'NÉZD, MÁR ALIG MOZOG!', 'MEGTARTHATJUK, HA VÉGE?', 'ELTÖRTEM. DE MIT?']
});
/* ================= KÓPÉ & TÜSI: új személyiség, minden szöveg cserélve ================= */
Object.assign(D.CHAR.kope, { t: 'A SZERETETKALÁCS KÉT MELLÉKHATÁSA', q: '"AZ EGYIKNEK MINDEN PROBLÉMÁRA VAN EGY BORZALMAS ÖTLETE. A MÁSIK MÁR FELADTA."', st: [['SEBESSÉG', 5], ['TÁMADÁS', 5], ['VÉDELEM', 3], ['KÍVÁNCSISÁG', 5], ['ÖTLETEK MINŐSÉGE', 0], ['KÓPÉ JÖVŐKÉPE', -1, 'HOMÁLYOS'], ['TÜSI JÖVŐKÉPE', -1, 'SÜTEMÉNY']], sd: '10 MP: TÜSI VÉGIGSZÁGULD, TÖR ÉS SEBEZ, AZ ELLENFELEK MENEKÜLNEK, KÓPÉ DUPLÁT ÜT', say: 'TÜSI, TEDD, AMIT SZOKTÁL!', pa: 'TARTALÉK SÜN: HA KÓPÉ KIDŐL, TÜSI 10 MP-RE ÁTVESZI. ÖT PÉKÁRU UTÁN KÓPÉ 40%-KAL VISSZATÉR (PÁLYÁNKÉNT EGYSZER)', lose: 'TÜSI, SÖTÉT VAN. EZ JÁTÉK?', win: 'GYŐZTÜNK! MIT TÖRJÜNK MÉG ÖSSZE?',
  be: [
    [['k', 'TÜSI, NEKED VANNAK ÁLMAID?'], ['t', 'VOLT EGY. ELÜTÖTTE EGY SZÁLLÍTÓAUTÓ.']],
    [['k', 'MI VAN A HALÁL UTÁN?'], ['t', 'LELTÁR.']],
    [['k', 'SZERINTED SZERET MINKET, AKI IRÁNYÍT?'], ['t', 'NÉZD, HOVÁ VISZ. SZERINTED?']],
    [['k', 'KITALÁLTAM, HOGYAN LEHETÜNK GAZDAGOK!'], ['t', 'A MÚLTKOR IS ÍGY KEZDŐDÖTT. AZÓTA NINCS SZEMÖLDÖKÖD.']],
    [['k', 'MI LENNE, HA BEBÚJNÉK A KEMENCÉBE?'], ['t', 'ELŐMELEGÍTSEM?']],
    [['g', ''], ['k', 'TÜSI? ÉLSZ?'], ['t', 'MÉRLEGELEM.']],
    [['k', 'TE MIBEN HISZEL?'], ['t', 'A LEJÁRATI DÁTUMBAN. AZ LEGALÁBB ŐSZINTE.']],
    [['t', 'HÉ, TE OTT, A KÉPERNYŐ ELŐTT.'], ['k', 'KIHEZ BESZÉLSZ?'], ['t', 'ANNAK, AKI MIATT MINDJÁRT MEGINT LEESEL.']],
    [['k', 'HA MEGHALSZ, KITÖMHETLEK?'], ['t', 'CSAK HA MOSOLYGOK RAJTA. HADD FÉLJENEK.']],
    [['k', 'KIPRÓBÁLTAM A SZELETELŐT!'], ['t', 'ÉS?'], ['k', 'MOST MÁR NÉGYIG TUDOK SZÁMOLNI.'], ['t', 'A KEZEDEN?']]
  ] });
D.PARB.kope = {
  b_la: [[1, 'TI EGYÉBKÉNT HOGY KERÜLTETEK IDE?', 'ke', 'nn', 0], [0, 'KARÁCSONYI MARKETINGKAMPÁNY.', 'nn', 'nn', 0], [1, 'ÉS MIÉRT VAGYTOK MÉG MINDIG ITT?', 'ke', 'nn', 0], [0, 'AKI KITALÁLT MINKET, MÁR NEM DOLGOZIK ITT.', 'so', 'me', 1, 't']],
  b_balint: [[1, 'NEKTEK MI A FELADATOTOK?', 'ke', 'nn', 0], [0, 'MI VAGYUNK A KABALÁK!', 'gu', 'nn', 0], [1, 'ÉS EBBŐL MENNYI A BEVÉTEL?', 'ke', 'nn', 0], [2, 'TÜSI LASSAN LEVESZI A CÉGES LOGÓT MAGÁRÓL.', 'logole'], [0, 'KÓPÉ, INDULUNK.', 'so', 'iz', 1, 't']],
  b_los: [[0, 'TE VAGY AZ ÖRDÖG?', 'ke', 'nn', 0], [1, 'ÉN EGY VEZETŐI MUNKÁT TÁMOGATÓ RENDSZER VAGYOK.', 'sz', 'nn', 0], [0, 'AKKOR MIÉRT UGYANODA KERÜL MINDENKI, AKI HASZNÁL?', 'sz', 'iz', 1, 't']],
  b_uzem: [[1, 'HOGY KERÜLT EZ A SÜN A GYÁRTÓSORRA?!', 'ki', 'nn', 0], [0, 'BALESET VOLT.', 'gu', 'nn', 0], [0, 'HARMADSZOR?!', 'ki', 'me', 1, 't']],
  b_ia: [[1, 'EZ AZ ÁLLAT BE VAN OLTVA?', 'sz', 'nn', 0], [0, 'MI ELLEN?', 'ke', 'nn', 0], [1, 'MINDEN ELLEN!', 'ki', 'nn', 0], [0, 'AZ ÉLET ELLEN NINCS OLTÁS. KERESTEM.', 'so', 'me', 1, 't']],
  b_munka: [[1, 'HÁNY ÉVES VAGY, KISFIAM?', 'sz', 'nn', 0], [0, 'MELYIK VÁLASZTÓL MEGY EL?', 'gu', 'iz', 0], [0, 'EGYIKTŐL SEM. KIPRÓBÁLTAM A HALOTTAT IS.', 'so', 'me', 1, 't']],
  m_nagyt: [[0, 'NÉZD, TÜSI, EGY ÓRIÁSI SZEM! MEGPÖCKÖLHETEM?', 'me', 'nn', 0], [1, 'MINDEN TITKOTOKAT ISMEREM.', 'sz', 'nn', 0], [0, 'AKKOR TE IS TUDOD, MI VAN A PINCÉBEN.', 'so', 'iz', 0, 't'], [1, 'AZT INKÁBB NEM NÉZEM.', 'iz', 'gu', 1]],
  m_sofor: [[0, 'ELVISZ MINKET EGY KÖRRE?', 'ke', 'nn', 0], [1, 'CSAK ÁRUT SZÁLLÍTOK.', 'nn', 'nn', 0], [0, 'ÜTKÖZÉS UTÁN MÁR ÉN IS AZ LESZEK.', 'so', 'iz', 1, 't']],
  b_baro: [[1, 'VESSÉTEK ŐKET A TÖMLÖCBE!', 'ki', 'nn', 0], [0, 'VAN OTT CSONTVÁZ?', 'me', 'nn', 0], [1, 'TERMÉSZETESEN!', 'gu', 'nn', 0], [0, 'KÉRÜNK KÉT ÁGYAT. ABLAK NEM KELL.', 'so', 'me', 1, 't']]
};
delete D.TITOK.kope;
{ const q = D.ERTEK.find(q => q[0] === 'kope'); if (q) q[1] = 'KÓPÉNAK ÖTLETE VAN. TÜSI MÁR FEKSZIK.'; }
/* helyzetfüggő beszólások: [ki: k Kópé, t Tüsi; szöveg] */
D.KHELY = {
  all: [['k', 'SZERINTED MINDEN RENDBEN VAN AZZAL, AKI IRÁNYÍT MINKET?'], ['t', 'LIPÓTIS JÁTÉKOT JÁTSZIK A SZABADIDEJÉBEN.'], ['k', 'JOGOS.']],
  halal3: [['k', 'SZERINTED MOST SIKERÜL NEKI?'], ['t', 'NÉZD, MEGINT UGYANÚGY FUT NEKI.']],
  meghal: [['k', 'LÁTOM A FÉNYT AZ ALAGÚT VÉGÉN!'], ['t', 'AZ A KEMENCE, TE HÜLYE.']],
  rekesz: [['k', 'ÉPÍTSÜNK BELŐLE VÁRAT!'], ['t', 'ÉPÍTSÜNK KOPORSÓT. EZZEL A TEMPÓVAL HAMARABB KELL.']],
  kenyer: [['k', 'EZ SZERINTED MÉG EHETŐ?'], ['t', 'DOBD HOZZÁ VALAKIHEZ. HA FELÁLL, IGEN.']],
  vissza: [['t', 'MOST KOMOLYAN ENGEM DOBTÁL HOZZÁ, AMIKOR EGY MÁSFÉL KILÓS PARASZTKENYÉR VAN A KEZEDBEN?']],
  fegyver: [['k', 'EZZEL MIT LEHET CSINÁLNI?'], ['t', 'AZ ELŐZŐNÉL IS JOBB LETT VOLNA, HA EZT ELŐBB KÉRDEZED MEG.']],
  uzem: [['k', 'NÉZD, MILYEN ARANYOS KIS TÉSZTAGOLYÓK!'], ['t', 'ÉN IS ILYEN OPTIMISTA VOLTAM, MIELŐTT MEGTUDTAM, MIBŐL KÉSZÜL A SÜNIS SÜTEMÉNY.']],
  esik: [['k', 'TUDSZ REPÜLNI?'], ['t', 'EZT MIÉRT MINDIG LEFELÉ MENET BESZÉLJÜK MEG?']],
  mentes: [['k', 'MOST MÁR BIZTONSÁGBAN VAGYUNK?'], ['t', 'NEM. CSAK KÖZELEBB LESZÜNK AHHOZ, AHOL MEGINT MEGHALUNK.']],
  szunet: [['t', 'NA VÉGRE, ELMENT A FASZBA.']],
  visszajott: [['t', 'A KURVA ÉLETBE, VISSZAJÖTT.']],
  keveshp: [['k', 'HA MEGHALOK, VIGYÁZZ A CSALÁDOMRA!'], ['t', 'TEGNAP MÉG EGY FACEBOOK-POSZTBAN LAKTÁL. MILYEN CSALÁDODRA?']],
  titkos: [['k', 'ITT BIZTOS NEM TALÁL MEG MINKET SENKI.'], ['t', 'AZ ELŐZŐ TULAJ IS EZT GONDOLTA.']],
  elet: [['k', 'KAPTUNK MÉG EGY ÉLETET!'], ['t', 'MICSODA PAZARLÁS.']],
  eger: [['k', 'BARÁTOD?'], ['t', 'VOLT KOLLÉGÁM.'], ['k', 'MI TÖRTÉNT VELE?'], ['t', 'ELMENT AZ ALDIBA. TÖBBET FIZETNEK.']],
  valaszto: [['k', 'TÜSI, SZERINTED MI LESZ BELŐLÜNK, HA NAGYOK LESZÜNK?'], ['t', 'BELŐLED MÉG LEHET VALAMI.'], ['k', 'ÉS BELŐLED?'], ['t', 'ÉN MÁR KÉTSZER ÁTMENTEM A SZELETELŐ MELLETT. NEM TERVEZEK HOSSZÚ TÁVRA.']],
  oru: ['TÜSI ELFÁRADT.', 'NE ÉBRESZD FEL. SENKIT.'], atvesz: ['TÜSI ÁTVESZI!', 'KÓPÉ, NE MOST. EGYEDÜL UNALMAS UTÁLNI A VILÁGOT.'], ujra: 'AZT ÁLMODTAM, HOGY MEGHALTAM. JÓ VOLT.', letelt: 'NA JÓ. EZT IS ELTEMETJÜK.'
};
/* Süni szövegértési feladatai: [üzenet, kiegészítés, helyes, rosszak] */
D.SZOV = [
  ['KÉRLEK, CSAK A FAGYASZTÓK SZÁMÁT ÍRJÁTOK MEG.', 'AZ ÜZLETBEN HÁROM FAGYASZTÓ TALÁLHATÓ.', '3', ['SZIA!', 'BENT VAGYOK DÉLUTÁN, MAJD MEGNÉZEM.', 'KÜLDJEK RÓLA KÉPET?']],
  ['A JELENLÉTI ÍVET TEGNAPIG TÖLTSÉTEK KI. ELŐRE KITÖLTENI TILOS.', '', 'TEGNAPIG KITÖLTÖM.', ['KITÖLTÖM AZ EGÉSZ HÓNAPOT.', 'ELKÜLDÖM A BEOSZTÁST.', 'MEGKÉRDEZEM, HOGY MEDDIG KELL KITÖLTENI.']],
  ['A TEJHABOSÍTÓHOZ KÜLÖN RONGYOT HASZNÁLJATOK!', '', 'KÉT KÜLÖN RONGYOT HASZNÁLOK.', ['KIFORDÍTOM UGYANAZT.', 'KIÖBLÍTEM UGYANAZT.', 'MEGVÁROM, AMÍG ELMEGY AZ ELLENŐR.']],
  ['A SZOKÁSOS REGGELI FINOMÁRU MENNYISÉGÉNEK A FELÉT SÜSSÉTEK LE.', 'ÁLTALÁBAN 40 DARABOT SÜTNEK.', '20 DARABOT.', ['40 DARABOT, MERT TEGNAP IS ANNYI FOGYOTT.', '60 DARABOT, BIZTOS, AMI BIZTOS.', 'NEM LÁTTAM AZ ÜZENETET.']],
  ['MINDEN ÜZLETNEK KÖTELEZŐ A SZERDAI BANKI BEFIZETÉS. NINCS KIVÉTEL.', '', 'SZERDÁN BEFIZETEK.', ['NEKÜNK IS?', 'AKKOR CSÜTÖRTÖKÖN?', 'MI MÚLT HÉTEN VOLTUNK.']]
];
D.SZHIBA = ['SÜNI LEVESZI A SZEMÜVEGÉT.', 'SÜNI ELTÖRI A CERUZÁJÁT.', 'AZ OKTATÓ PRÓBAIDŐ ALATT FELMONDOTT.'];
D.ERTEK.push(['szabi', 'ELUTASÍTJA A SZABADSÁGOKAT', 'k9'], ['ragcsi', 'KIMENT RÁGYÚJTANI', 'k9'], ['lama', 'BE SEM JELENTKEZETT', 'k9'], ['helyettes', 'MOSOLYOG ÉS JEGYZETEL', 'k9'], ['rkeeper', 'ÚJRAINDUL', 'k9'], ['suni', 'NEGYEDSZER OLVASSA FEL', 'k9']);
D.ACH.push(['k9_szov', 'ÉRTŐ OLVASÓ', '10 SZÖVEGÉRTÉSI FELADAT ELSŐRE'], ['k9_felm', 'PRÓBAIDŐ ALATT FELMONDOTT', 'SÜNI KISÉTÁLT MIATTAD', 1], ['k9_hat', 'KIÉGÉS, HATSZOR', 'PÁLYA TELJESÍTVE MIND A HAT ÚJ KARAKTERREL'], ['k9_lyuk', 'KIMENTEM EGYRE', 'TÍZ EGÉRLYUK', 1], ['k9_ujra', 'FRISSÍTÉSEK TELEPÍTÉSE', 'AZ R_KEEPER ÚJRAINDULT', 1]);
{ const s0 = D.sorok; D.sorok = (p, b, ch) => { const L = s0(p, b, ch); if (b === 'tusi') L.forEach(q => { q.b = 'tusi'; }); return L; }; }
})(typeof window !== 'undefined' ? window : globalThis);
