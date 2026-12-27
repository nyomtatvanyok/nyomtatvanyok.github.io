/* 8.0 szövegei: karakterlapok, beszólások, párbeszédek, a feudális pálya jelenetei. Itt lehet őket átírni. */
(function (G) {
'use strict';
const D = G.DATA; if (!D || !D.PARB) return;
Object.assign(D.CHAR, {
  exec: { leg: 1, n: 'LIPÓTI EXECUTIVE', t: 'A KÁVÉKERESZTAPA', q: '"OLYAN AJÁNLATOT TESZ, AMIT NEM UTASÍTHATSZ VISSZA. MONDJUK NEM IS KÉRDEZTE, HOGY VÁLLALOD-E."', st: [['SEBESSÉG', 3], ['TÁMADÁS', 5], ['VÉDELEM', 4], ['BEFOLYÁS', 5], ['LUXUSIGÉNY', 5], ['SAJÁT KÖLTSÉG', 0]], ta: 'PRÉMIUM PRESSZÓ: FORRÓ KÁVÉ, FOLYAMATOSAN ÉGET', sp: 'VISSZAUTASÍTHATATLAN AJÁNLAT', sd: '15 MP: A KÖZELI ELLENFELEK ÁTÁLLNAK, A LEGYŐZÖTTEK ARANYKIFLIT DOBNAK, A MINIBOSS FELE AKKORÁT ÜT, ÉS JÁR EGY INGYEN FEJLESZTÉS', say: 'EZT AKKOR MEGBESZÉLTÜK.', pa: 'CÉGES KÖLTSÉG: MINDEN HARMADIK VÁSÁRLÁS ÁRÁT VISSZAKAPJA', rel: 'A KORONÁS SÉTAPÁLCA', lose: 'EZT MÁSIK KÖLTSÉGHELYRE KÖNYVELJÉTEK.', win: 'JÓ ÜZLET VOLT. NEKEM.', c: '#d8a83a', bs: 'LEGENDÁS',
    be: ['A KÖLTSÉGEKET CSÖKKENTENI KELL. A TIETEKET.', 'A KÁVÉ LEGYEN PRÉMIUM, A LÉTSZÁM MINIMUM.', 'EZ BELEFÉR. CSAK MÁSIK KÖLTSÉGHELYRE KELL KÖNYVELNI.', 'A KERET ELFOGYOTT. HOZZATOK MÉG EGY KÁVÉT.'] },
  sun: { leg: 2, n: 'SUN TZU', t: 'THE ART OF BAKERY', q: '"HA NEM TUDOD, HOGY MIT CSINÁLSZ, A FŐNÖKÖD SEM FOGJA TUDNI."', st: [['SEBESSÉG', 4], ['TÁMADÁS', 4], ['VÉDELEM', 3], ['STRATÉGIA', 5], ['MEGTÉVESZTÉS', 5], ['MUNKAVÉGZÉS', 0, 'ISMERETLEN']], ta: 'A MEGTÉVESZTÉS MŰVÉSZETE: HÁROM IRÁNY, TALÁLAT UTÁN IRÁNYT VÁLT', sp: 'STRATÉGIAI MUNKAVÉGZÉS', sd: '12 MP: ÖT MÁSOLAT DOLGOZIK HELYETTE, AZ ELLENFELEK ŐKET TÁMADJÁK, Ő LÁTHATATLAN', say: 'A LEGJOBB MUNKA AZ, AMIT MÁR MÁS ELVÉGZETT.', pa: 'STRATÉGIAI HELYEZKEDÉS: A KAMERÁK ÉS AZ ELLENŐRÖK 50%-KAL LASSABBAN ÉSZLELIK', rel: 'A HADVISELÉS KÖNYVE', lose: 'VISSZAVONULOK. EZ IS STRATÉGIA.', win: 'NYERTEM. SENKI SEM LÁTTA, HOGYAN.', c: '#8f935c', bs: 'MITIKUS',
    be: ['HA NEM NYITOD MEG AZ ÜZENETET, HIVATALOSAN NEM IS LÁTTAD.', 'AKI MAPPÁVAL JÁR, ATTÓL RITKÁN KÉRDEZIK MEG, MIT CSINÁL.', 'A SELEJT CSAK AKKOR SELEJT, HA MEGSZÁMOLJÁK.', 'ISMERD AZ ELLENSÉGED ÉS A TERÜLETI VEZETŐD AUTÓJÁT.', 'A LEGJOBB VÉDEKEZÉS, HA ÉPPEN SZABADNAPOS VAGY.', 'HA MINDENKI FELELŐS, SENKI SEM FELELŐS.'] },
  foldes: { leg: 4, n: 'A LIPÓTI FÖLDESÚR', t: 'A HÁLÓZAT NEMESE', q: '"A JOBBÁGYRENDSZER MEGSZŰNT. A BEOSZTÁS MEGMARADT."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 5], ['VÉDELEM', 5], ['TEKINTÉLY', 5], ['BIRTOK', 5, '34 ÜZLET'], ['ROBOTNAPOK', 9, 'KORLÁTLAN']], ta: 'FÖLDESÚRI RENDELET: ARANYPECSÉTES IRAT, HELYBEN TARTJA AZ ELLENFELET', sp: 'KÖTELEZŐ ROBOT', sd: '15 MP: HATFŐS MUNKABRIGÁD GYŰJT, BONT, FELADATOT VÉGEZ ÉS TÁMAD. Ő CSAK NÉZI', say: 'A BIRODALOM MAGÁTÓL NEM ÉPÜL FEL!', pa: 'TIZED: MINDEN TIZEDIK KIFLI UTÁN MÉG EGYET KAP', rel: 'AZ ARANYOZOTT PECSÉTGYŰRŰ', lose: 'EZÉRT ROBOTNAP JÁR. NEKTEK.', win: 'A BIRTOK NÖVEKSZIK, A LÉTSZÁM MARAD.', c: '#8a5230', bs: 'TÖRTÉNELMI',
    be: ['A VASÁRNAP AZ ÚRÉ. A SZOMBAT AZ ENYÉM.', 'SZABADSÁGOT? MELYIK VÁRMEGYÉBEN HALLOTTÁL ILYET?', 'A JOBBÁGYOK ELÉGEDETTEK. PANASZ NEM ÉRKEZETT ÍRÁSBAN.', 'A BIRTOK NÖVEKSZIK, A LÉTSZÁM MARAD.'] },
  hajdu: { leg: 4, n: 'A LIPÓTI HAJDÚ', t: 'A TERÜLETI ISPÁN', q: '"Ő VOLT AZ ELSŐ TERÜLETI VEZETŐ. CÉGES AUTÓ HELYETT LOVAT KAPOTT."', st: [['SEBESSÉG', 5], ['TÁMADÁS', 5], ['VÉDELEM', 3], ['TERÜLETBEJÁRÁS', 5], ['ÜZEMANYAG', 2, '2 ZSÁK ZAB']], ta: 'KARIKÁS OSTOR: MESSZIRE ÉR, EGYSZERRE TÖBBET IS ELTALÁL', sp: 'VÁRATLAN TERÜLETI LÁTOGATÁS', sd: '15 MP LÓHÁTON: ÁTTÖRI A REKESZEKET, NAGYOT UGRIK, A KICSIK SZÉTSZALADNAK, A TÖBBI TAKARÍT', say: 'JÖN A TERÜLETIS!', pa: 'MENETLEVÉL: A MEGTETT ÚT UTÁN BÓNUSZPONT JÁR', rel: 'A SZERENCSEPATKÓ', lose: 'A LÓ JÓL VAN. ÉN KEVÉSBÉ.', win: 'BEJÁRVA. JÖHET A KÖVETKEZŐ VÁRMEGYE.', c: '#a8281e', bs: 'TÖRTÉNELMI',
    be: ['A LÓ MÁR ISMERI AZ UTAT. ÉN MÉG NEM.', 'HOL VAN ITT ZAB? PRÉMIUM ZAB.', 'CSAK ERRE JÁRTAM. LÓHÁTON. VÁRATLANUL.', 'HARMINCNÉGY ÜZLET, EGY NYEREG.', 'A KANYART IS EL KELL SZÁMOLNI.'] },
  croass: { leg: 5, n: 'CROASS GENERÁLIS', t: 'A LEVELES TÉSZTA DIKTÁTORA', q: '"EGYETLEN ELFOGADHATÓ HAJTOGATÁSI IRÁNY LÉTEZIK. AZ ÖVÉ."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 5], ['VÉDELEM', 5], ['FEGYELEM', 5], ['RUGALMASSÁG', 0], ['VAJRÉTEGEK', 5, '81']], ta: 'VAJSORTŰZ: GYORS, FORRÓ VAJ, CSÚSZÓS LESZ TŐLE A PADLÓ', sp: 'TELJES MOZGÓSÍTÁS', sd: '14 MP: NÉGY HULLÁMBAN, HÁROM SORBAN MENETEL A CROISSANTHADSEREG, ÉS MORZSÁVÁ ROBBAN', say: 'AZ ÖSSZES FINOMÁRUT AZONNAL A PULTBA!', pa: 'RÉTEGES VÉDELEM: MINDEN ÖTÖDIK TALÁLATOT ELNYEL EGY TÉSZTARÉTEG', rel: 'A VAJAS KITÜNTETÉS', lose: 'SZÉTHULLOTTAM. NYOLCVANEGY RÉTEGBEN.', win: 'A PULT ELFOGLALVA. SORAKOZÓ!', c: '#5a6e48', bs: 'KÜLÖNLEGES',
    be: ['HÁROMSZOR HAJTJUK. NEM NÉGYSZER. HÁROMSZOR.', 'KI NYITOTTA KI A SÜTŐT? KI?!', 'A MORZSA ÁRULÁS.', 'A MARGARIN NEM VAJ. A MARGARIN HAZUGSÁG.', 'EGYENES SORBAN A TÁLCÁN! IGAZODJ!'] },
  akcio: { leg: 1, n: 'FÜLÖP-SZIGETEKI AKCIÓFIGURA', t: 'A KASSZA KIRÁLYNŐJE', q: '"MIRE A KÖZPONT ELDÖNTI, HOGYAN KELLENE MEGOLDANI, Ő MÁR BEZÁRT, ELSZÁMOLT ÉS KITAKARÍTOTT."', st: [['SEBESSÉG', 5], ['TÁMADÁS', 4], ['VÉDELEM', 3], ['KISZOLGÁLÁS', 5], ['MULTITASKING', 5], ['TÜRELEM', 9, '9999 HP']], ta: 'ÉRINTÉSES FIZETÉS: ENERGIAGYŰRŰ, HÁROM ELLENFELEN IS ÁTMEGY', sp: 'YES PO!', sd: '15 MP: KÉT KÉZZEL SZOLGÁL KI, ÖSSZEGYŰJTI A PÉKÁRUT, MEGJAVÍTJA A TERMINÁLT, ELTŰNIK A SOR, DUPLA PONT', say: 'YES PO!', pa: 'ALREADY DONE: 25% ESÉLLYEL AZ ÚJ FELADATTAL MÁR KORÁBBAN VÉGZETT', rel: 'A BONTATLAN CSOMAGOLÁS', lose: 'ONE MOMENT PO. BRB.', win: 'DONE PO. CLOSED PO. SENT PO.', c: '#f07a3a', bs: 'LEGENDÁS',
    be: ['ALREADY DONE, SIR.', 'PLEASE CHECK MESSENGER FIRST, PO.', 'KÁRTYA VAGY KÉSZPÉNZ? MÁR LE IS HÚZTAM.', 'NEXT CUSTOMER PO!', 'A ZÁRÁS KÉSZ. A HOLNAPI IS.'] },
  kim: { leg: 5, n: 'KIM JONG ROLL', t: 'A NEW YORK ROLL LEGFŐBB VEZÉRE', q: '"A VÁSÁRLÓ SZABADON DÖNTHET ARRÓL, HOGY HÁNY NEW YORK ROLLT VÁSÁROL."', st: [['SEBESSÉG', 2], ['TÁMADÁS', 5], ['VÉDELEM', 5], ['TERMÉKAJÁNLÁS', 5], ['VEVŐARÁNY', 5, '100%'], ['ELLENVÉLEMÉNY', 0, 'NEM ELÉRHETŐ']], ta: 'NEW YORK ROLL KILÖVŐ: BECSAPÓDÁSKOR SZÉTFRÖCCSEN A TÖLTELÉK', sp: 'KÖTELEZŐ TERMÉKAJÁNLÁS', sd: '12 MP: MINDEN ELLENFÉL VEVŐ LESZ, A FŐELLENSÉG NEM TÁMAD, MINDEN NEW YORK ROLL ELFOGY, BÓNUSZPONT', say: 'TE! NEW YORK ROLLT NEM AJÁNLÓ ÉRTÉKESÍTŐ! RESZKESS!', pa: 'KIEMELKEDŐ EREDMÉNY: A NEW YORK ROLL ÖTSZÖRÖS PONTOT ÉR', rel: 'A LEGELSŐ NEW YORK ROLL', lose: 'EZT A VERESÉGET NEM SZÁMOLJUK VERESÉGNEK.', win: 'SZÁZ SZÁZALÉK. MINT MINDIG.', c: '#74835c', bs: 'KÜLÖNLEGES',
    be: ['AZ AJÁNLÁS ÖNKÉNTES. A TELJESÍTÉS KÖTELEZŐ.', 'A VEVŐ NEM KÉRTE? AKKOR ROSSZUL AJÁNLOTTAD.', 'A TEGNAPI NULLA SZÁZALÉKOT SZERETNÉM MEGÉRTENI.', 'MINDEN VÁSÁRLÓ POTENCIÁLIS NEW YORK ROLL-VÁSÁRLÓ.', 'AKI CSAK KENYERET VESZ, MÉG NINCS MEGFELELŐEN TÁJÉKOZTATVA.'] }
});
D.CHAR.nnorbi.bs = 'HÁLÓZATI VEZETŐ'; D.CHAR.joci.bs = 'HÁLÓZATTÁMOGATÁSI MENEDZSER';
const UJ = ['exec', 'sun', 'foldes', 'hajdu', 'croass', 'akcio', 'kim']; D.UJ8 = UJ; D.CHK = D.CHK.concat(UJ);
D.STAB.find(q => q[0] === 'FŐSZEREPBEN')[1].push('LIPÓTI EXECUTIVE', 'SUN TZU', 'A LIPÓTI FÖLDESÚR', 'A LIPÓTI HAJDÚ ÉS A LOVA', 'CROASS GENERÁLIS', 'FÜLÖP-SZIGETEKI AKCIÓFIGURA', 'KIM JONG ROLL');
/* [ki beszél: 0 játékos, 1 főellenség, 2 leírás; szöveg; a beszélő arca; a hallgató arca; 1 = hatásszünet] */
const PB = {
  exec: {
    b_balint: [[1, 'MENNYI VOLT EZ AZ ARANYKEHELY?', 'ke', 'nn', 0], [0, 'MARKETINGKÖLTSÉG.', 'gu', 'nn', 1], [1, 'AKKOR RENDBEN.', 'nn', 'gu', 0]],
    b_los: [[1, 'A KIADÁS JÓVÁHAGYÁSRA VÁR.', 'sz', 'nn', 0], [0, 'JÓVÁHAGYOM.', 'nn', 'nn', 0], [1, 'SAJÁT MAGADNAK?', 'sz', 'nn', 0], [0, 'VAN MÉG KÉRDÉS?', 'gu', 'iz', 1]],
    b_la: [[1, 'A KÁVÉGÉP NINCS LETAKARÍTVA.', 'sz', 'nn', 0], [0, 'AZ AZ ENYÉM. AHHOZ NEM NYÚL SENKI.', 'gu', 'me', 0], [1, 'ÉS A TÖBBIEKÉ?', 'ke', 'nn', 0], [0, 'NEKIK INSTANT JUT.', 'nn', 'so', 1]],
    m_nagyt: [[1, 'MA MÉG NEM JELENTKEZTÉL BE.', 'sz', 'nn', 0], [0, 'ÉN MÉG SOHA.', 'gu', 'me', 1]],
    b_uzem: [[1, 'MEGMARADT 900 CROISSANT.', 'gu', 'nn', 0], [0, 'KI FIZETI?', 'ke', 'nn', 0], [1, 'A BOLTOK.', 'nn', 'gu', 0], [0, 'EZZEL TUDOK AZONOSULNI.', 'gu', 'nn', 1]],
    m_sofor: [[0, 'EZT A KANAPÉT IS VIDD FEL AZ IRODÁMBA.', 'nn', 'me', 0], [1, 'ÉN KENYERET HOZOK.', 'sz', 'nn', 0], [0, 'MOST MÁR KANAPÉT IS.', 'gu', 'iz', 1]],
    b_baro: [[1, 'NEKEM NÉGYSZÁZ JOBBÁGYOM VAN.', 'gu', 'nn', 0], [0, 'NEKEM IS. CSAK ALVÁLLALKOZÓK.', 'gu', 'me', 1]]
  },
  sun: {
    b_la: [[1, 'MIÉRT NINCS KITÖLTVE AZ ONIR?', 'sz', 'nn', 0], [0, 'HA NINCS ADAT, NINCS HIBÁS ADAT.', 'gu', 'nn', 0], [1, 'AKKOR EZ MOST 0%.', 'sz', 'iz', 0], [0, 'ERRE NEM KÉSZÜLTEM.', 'iz', 'gu', 1]],
    b_los: [[1, '19 LEZÁRATLAN FELADATOD VAN.', 'sz', 'nn', 0], [0, 'AZ ELLENSÉGET ÖSSZE KELL ZAVARNI.', 'gu', 'nn', 0], [2, 'ÖSSZES FELADAT KIJELÖLÉSE.', 'kijelol'], [0, 'FOLYAMATBAN.', 'gu', 'iz', 1]],
    b_balint: [[1, 'MIT CSINÁLSZ MOST ÉPPEN?', 'ke', 'nn', 0], [0, 'MAPPÁVAL JÁROK.', 'nn', 'nn', 0], [1, 'MI VAN BENNE?', 'ke', 'iz', 0], [0, 'EGY MÁSIK MAPPA.', 'gu', 'so', 1]],
    m_nagyt: [[1, 'ÖT HELYEN LÁTTALAK EGYSZERRE.', 'sz', 'nn', 0], [0, 'ÉS HÁNY HELYEN DOLGOZTAM?', 'gu', 'nn', 0], [1, 'EGYIKEN SEM.', 'sz', 'gu', 1]],
    b_uzem: [[1, 'KI RENDELTE EZT A 400 BAGETTET?', 'ke', 'nn', 0], [0, 'AKI ELŐSZÖR MEGKÉRDEZI, ANNAK KELL ELADNIA.', 'gu', 'iz', 1]],
    m_sofor: [[1, 'SEGÍTENÉL LEPAKOLNI?', 'ke', 'nn', 0], [0, 'MÁR SEGÍTEK. LÉLEKBEN.', 'gu', 'so', 1]],
    b_baro: [[1, 'MIÉRT NEM KASZÁLSZ?', 'ki', 'nn', 0], [0, 'A BÚZA MAGÁTÓL IS ELDŐL. IDŐ KÉRDÉSE.', 'gu', 'so', 1]]
  },
  foldes: {
    b_balint: [[0, 'NEKEM EGY EGÉSZ VÁRMEGYÉM VOLT.', 'gu', 'nn', 0], [1, 'ÉS HÁNY ÜZLETET VITTÉL?', 'ke', 'nn', 0], [0, 'NÉGYET.', 'nn', 'gu', 0], [1, 'AKKOR KAPHATSZ MÉG EGGYEL TÖBBET.', 'gu', 'me', 1], [2, 'A FÖLDESÚR RÉMÜLTEN HÁTRÁL.', 'hatralh']],
    b_munka: [[1, 'HOL VANNAK A MUNKASZERZŐDÉSEK?', 'sz', 'nn', 0], [0, 'MILYEN SZERZŐDÉSEK?', 'me', 'nn', 0], [1, 'MILYEN JOGVISZONYBAN DOLGOZNAK?', 'sz', 'nn', 0], [0, 'ÖRÖKLETES.', 'gu', 'me', 1]],
    b_la: [[1, 'A HETI BEOSZTÁS HOL VAN?', 'ke', 'nn', 0], [0, 'ÜDVÖZLÖM. EZ A TEKERCS AZ.', 'gu', 'nn', 0], [1, 'ITT MINDENKI HÉTFŐTŐL HÉTFŐIG VAN.', 'me', 'nn', 0], [0, 'KÖRBEÉR. EZ A LÉNYEGE.', 'gu', 'iz', 1]],
    b_los: [[1, 'ADJA MEG A MUNKÁLTATÓI KÓDOT.', 'sz', 'nn', 0], [0, 'CÍMERPAJZS, KÉT OROSZLÁN, EGY KIFLI.', 'gu', 'nn', 0], [1, 'A KÓD LEGFELJEBB HAT SZÁMJEGY.', 'sz', 'so', 1]],
    m_nagyt: [[1, 'A JOBBÁGYAID 9:58-KOR HAZAMENTEK.', 'sz', 'me', 0], [0, 'HAZA? NEKIK VAN OLYAN?', 'me', 'nn', 1]],
    b_uzem: [[1, 'NÁLAM NAPI HÁROM MŰSZAK VAN.', 'gu', 'nn', 0], [0, 'NÁLAM EGY. ÁPRILISTÓL MÁRCIUSIG.', 'gu', 'me', 1]],
    m_sofor: [[0, 'HOL A HINTÓM?', 'sz', 'nn', 0], [1, 'ÉN CSAK REKESZT HOZTAM.', 'nn', 'nn', 0], [0, 'FOGD BE ELÉ A LOVAKAT.', 'gu', 'iz', 1]],
    b_baro: [[1, 'EZ AZ ÉN BIRTOKOM!', 'ki', 'nn', 0], [0, 'KÉREM A TULAJDONI LAPOT.', 'gu', 'me', 0], [1, 'AZT MÉG NEM TALÁLTÁK FEL!', 'ki', 'gu', 1]]
  },
  hajdu: {
    b_los: [[1, 'KÉRJÜK, RÖGZÍTSE A MAI KILOMÉTERÓRA-ÁLLÁST.', 'sz', 'nn', 0], [0, 'NINCS.', 'nn', 'nn', 0], [1, 'JÁRMŰ TÍPUSA?', 'sz', 'nn', 0], [0, 'KANCA.', 'nn', 'nn', 0], [1, 'ÜZEMANYAG?', 'sz', 'nn', 0], [0, 'LUCERNA.', 'gu', 'iz', 1]],
    m_sofor: [[0, 'ÉN LÓVAL HAMARABB IDEÉRTEM.', 'gu', 'nn', 0], [1, 'NEKEM TÖBB CÍMEM VAN.', 'sz', 'nn', 0], [0, 'NEKEM IS. CSAK NÁLAM MÉG A REKESZ IS ELFÉR.', 'gu', 'so', 1]],
    b_la: [[1, 'MIÉRT VAN EGY LÓ AZ ELADÓTÉRBEN?', 'me', 'nn', 0], [0, 'CÉGES.', 'nn', 'nn', 0], [1, 'ÉS A HAJHÁLÓJA?', 'sz', 'me', 0], [0, 'SÖRÉNYHÁLÓ. MEGRENDELVE.', 'gu', 'so', 1]],
    b_balint: [[1, 'TÚL SOKAT KÖLTÜNK ZABRA.', 'sz', 'nn', 0], [0, 'AZ AUTÓ TÖBBET ESZIK.', 'gu', 'nn', 0], [1, 'AKKOR A LÓ KAP MÉG EGY ÜZLETET.', 'gu', 'me', 1]],
    m_nagyt: [[1, 'A LÓ NEM JELENTKEZETT KI.', 'sz', 'nn', 0], [0, 'ALÁÍRTA. PATÁVAL.', 'gu', 'so', 1]],
    b_uzem: [[1, 'LOVAT NEM ENGEDÜNK BE A GYÁRTÁSBA.', 'sz', 'nn', 0], [0, 'Ő ENGEM HOZOTT BE.', 'gu', 'so', 1]],
    b_baro: [[1, 'HAJDÚ! MIÉRT NEM JELENTETTED MÉG A TERMÉST?', 'ki', 'nn', 0], [0, 'MA HARMINCNÉGY FALUBAN VOLTAM.', 'sz', 'nn', 0], [1, 'ÉS A HARMINCÖTÖDIKBEN?', 'gu', 'me', 1]]
  },
  croass: {
    b_la: [[1, 'A DOLGOZÓK PANASZKODNAK A VEZETÉSI STÍLUSODRA.', 'sz', 'nn', 0], [0, 'KIK?', 'ki', 'nn', 0], [1, 'NÉVTELENÜL JELEZTÉK.', 'nn', 'nn', 0], [0, 'AKKOR HOLNAPTÓL MINDENKI NÉVTÁBLÁT KAP.', 'gu', 'iz', 1]],
    b_uzem: [[1, 'MA 30%-KAL KEVESEBB CROISSANT KELL.', 'nn', 'nn', 0], [0, 'EZT SZEMÉLYES TÁMADÁSNAK VESZEM.', 'ki', 'iz', 1]],
    b_balint: [[1, 'LEHETNE KEVESEBB VAJJAL?', 'ke', 'nn', 0], [0, 'ISMÉTELD MEG.', 'sz', 'iz', 0], [1, 'CSAK KÉRDEZTEM.', 'iz', 'nn', 0], [0, 'NYOLCVANEGY RÉTEG. EGYIK SEM TÁRGYALÁSI ALAP.', 'ki', 'iz', 1]],
    b_los: [[1, 'A MEZŐ CSAK SZÖVEGET FOGAD EL. PARANCSOT NEM.', 'sz', 'nn', 0], [0, 'EZ NEM MEZŐ. EZ HADSZÍNTÉR.', 'ki', 'nn', 0], [1, 'MENTÉS SIKERTELEN.', 'sz', 'so', 1]],
    m_nagyt: [[1, 'MINDENKIT FIGYELEK.', 'sz', 'nn', 0], [0, 'ÉN IS. ÉS EGYENES SORBAN ÁLLNAK.', 'gu', 'me', 1]],
    m_sofor: [[0, 'KATONA! A REKESZ NEM EGYENES!', 'ki', 'so', 0], [1, 'ÉN CIVIL VAGYOK.', 'nn', 'nn', 0], [0, 'EDDIG.', 'gu', 'iz', 1]],
    b_baro: [[1, 'PARASZTPÉKSÜTEMÉNY!', 'gu', 'nn', 0], [0, 'EZ LEVELES. ÉS SÉRTŐDÉKENY.', 'ki', 'me', 1]]
  },
  akcio: {
    b_la: [[1, 'KÉRLEK, KÜLDD EL A MAI ZÁRÁSI BIZONYLATOKAT.', 'sz', 'nn', 0], [0, 'SENT PO.', 'nn', 'nn', 0], [1, 'A TERMINÁLZÁRÁST IS.', 'sz', 'nn', 0], [0, 'SECOND PICTURE PO.', 'nn', 'nn', 0], [1, 'A NAV-ZÁRÁST?', 'ke', 'nn', 0], [0, 'THIRD PICTURE PO.', 'nn', 'me', 0], [1, '...', 'so', 'nn', 0], [0, 'PLEASE SCROLL DOWN PO.', 'gu', 'iz', 1]],
    b_los: [[1, 'SIKERTELEN BEJELENTKEZÉS.', 'sz', 'nn', 0], [0, 'ENGLISH PLEASE.', 'ke', 'nn', 0], [1, 'LOGIN FAILED.', 'sz', 'nn', 0], [0, 'SAME PROBLEM.', 'so', 'nn', 1]],
    b_balint: [[1, 'EGYEDÜL VITTED A HÉTVÉGÉT?', 'me', 'nn', 0], [0, 'YES PO.', 'nn', 'nn', 0], [1, 'ÉS A LELTÁRT?', 'ke', 'nn', 0], [0, 'ALSO YES PO. A FIZETÉSEMELÉST IS KÜLDTEM.', 'gu', 'iz', 1]],
    m_nagyt: [[1, 'MÉG CSAK 9:58 VAN.', 'sz', 'nn', 0], [0, 'ÉS MÁR MINDEN KÉSZ.', 'gu', 'nn', 0], [1, 'EZT NEM TUDOM RÖGZÍTENI.', 'iz', 'gu', 1]],
    b_uzem: [[1, 'MEGY MÉG 300 KIFLI AZ ÜZLETBE.', 'gu', 'nn', 0], [0, 'ALREADY SOLD PO.', 'nn', 'me', 0], [1, 'DE MÉG EL SEM INDULT!', 'me', 'gu', 1]],
    m_sofor: [[1, 'ALÁ KELL ÍRNI A SZÁLLÍTÓT.', 'nn', 'nn', 0], [0, 'ALREADY SIGNED PO. A REKESZEKET IS FELRAKTAM.', 'gu', 'me', 1]],
    b_baro: [[1, 'ARATNI, SZÁNTANI, SÜTNI, NAPNYUGTÁIG!', 'ki', 'nn', 0], [0, 'DONE PO. MI LEGYEN DÉLUTÁN?', 'gu', 'me', 1]]
  },
  kim: {
    b_balint: [[1, 'HOGY SIKERÜLT 100%-OS VEVŐARÁNYT ELÉRNED?', 'ke', 'nn', 0], [0, 'EGYSZERŰ.', 'gu', 'nn', 0], [1, 'HALLGATLAK.', 'ke', 'nn', 0], [0, 'AKI NEM VETT, AZT NEM SZÁMOLTUK VÁSÁRLÓNAK.', 'gu', 'me', 1], [1, 'JOCI, EZT EXCELBEN MEG TUDJUK OLDANI?', 'ke', 'gu', 1]],
    b_la: [[1, 'A PRÓBAVÁSÁRLÓNAK NEM AJÁNLOTTAK NEW YORK ROLLT.', 'sz', 'nn', 0], [0, 'MELYIK ÜZLET?', 'sz', 'nn', 0], [1, 'MÁR INTÉZKEDTÜNK.', 'nn', 'nn', 0], [0, 'AZT KÉRDEZTEM, MELYIK ÜZLET.', 'ki', 'iz', 1]],
    b_los: [[1, 'A MEGADOTT ÉRTÉK 100% FELETT VAN.', 'sz', 'nn', 0], [0, 'A SZÁZALÉK TÉVED.', 'sz', 'nn', 1]],
    m_nagyt: [[1, 'ÉN MINDENT LÁTOK.', 'sz', 'nn', 0], [0, 'AKKOR LÁTTAD, HOGY VETTÉL EGY NEW YORK ROLLT.', 'gu', 'me', 0], [1, 'NEM VETTEM.', 'iz', 'sz', 0], [0, 'DE.', 'ki', 'iz', 1]],
    b_uzem: [[1, 'ELFOGYOTT A NEW YORK ROLL.', 'iz', 'nn', 0], [0, 'AKKOR AJÁNLD TOVÁBB, AMÍG LESZ.', 'sz', 'iz', 1]],
    m_sofor: [[0, 'MIT HOZTÁL?', 'sz', 'nn', 0], [1, 'KENYERET.', 'nn', 'nn', 0], [0, 'FORDULJ VISSZA.', 'ki', 'iz', 1]],
    b_baro: [[1, 'EZEREKNEK PARANCSOLOK!', 'gu', 'nn', 0], [0, 'ÉS HÁNYAN VETTEK KÖZÜLÜK NEW YORK ROLLT?', 'sz', 'nn', 0], [1, 'MI AZ A NEW YORK?', 'me', 'so', 1]]
  }
};
for (const c in PB) D.PARB[c] = PB[c];
const BR = {
  gabor: [[1, 'JAVÍTSD MEG A MALMOT!', 'ki', 'nn', 0], [0, 'MIKOR VOLT UTOLJÁRA KARBANTARTVA?', 'ke', 'nn', 0], [1, 'MOST ÉPÜLT.', 'nn', 'nn', 0], [0, 'MEG IS LÁTSZIK.', 'gu', 'iz', 1]],
  bnorbi: [[1, 'KÜLDJETEK GALAMBOT A VÁRMEGYÉNEK!', 'ki', 'nn', 0], [0, 'KÜLDTEM. FOGLALT.', 'nn', 'so', 1]],
  nnorbi: [[1, 'KI FELEL A TERMÉSÉRT?', 'ki', 'nn', 0], [0, 'KIADTAM A JOBBÁGYOKNAK.', 'gu', 'nn', 0], [1, 'ÉS KI FELEL A JOBBÁGYOKÉRT?', 'ke', 'nn', 0], [0, 'JOCI. MAJD MEGSZÜLETIK.', 'gu', 'so', 1]],
  joci: [[1, 'NEM MŰKÖDIK A SZÉLMALOM!', 'ki', 'nn', 0], [0, 'KIKAPCSOLTÁTOK ÉS VISSZAKAPCSOLTÁTOK?', 'ke', 'me', 0], [1, 'A SZELET?', 'me', 'nn', 0], [0, 'IGEN.', 'gu', 'iz', 1]],
  pek: [[1, 'KI SÜTÖTTE EZT A KENYERET?', 'ke', 'nn', 0], [0, 'ÉN. EGYEDÜL.', 'nn', 'nn', 0], [1, 'KÉTSZÁZ ÉV MÚLVA IS ÍGY LESZ?', 'gu', 'nn', 0], [0, 'SAJNOS.', 'so', 'gu', 1]],
  magus: [[1, 'MI EZ A SZERKEZET A FÖLDEN?', 'ke', 'nn', 0], [0, 'EGY KEMENCE. CSAK MÉG NINCS KÉSZ.', 'gu', 'nn', 0], [1, 'MIKOR LESZ?', 'ke', 'nn', 0], [0, 'KÉTSZÁZ ÉVEN BELÜL.', 'gu', 'so', 1]],
  lipot: [[1, 'SZENT EMBER! ÁLDD MEG A TERMÉST!', 'nn', 'nn', 0], [0, 'ÁLDOTT. DE ARATNI AZÉRT KELL.', 'nn', 'so', 0], [1, 'AZT MAJD A TÖBBIEK.', 'gu', 'so', 1]],
  teknos: [[1, 'TE MÉG MINDIG ITT VAGY?', 'me', 'nn', 0], [0, 'MÉG CSAK MOST KEZDTEM.', 'nn', 'me', 1]],
  sheriff: [[1, 'VALAKI ELLOPOTT HÁROM ZSÁK BÚZÁT!', 'ki', 'nn', 0], [0, 'NÉZZÜK VISSZA A FELVÉTELT.', 'sz', 'nn', 0], [1, 'A MIT?', 'me', 'sz', 0], [0, 'A FESTMÉNYT.', 'gu', 'iz', 1]],
  elek: [[0, 'KÉREM A HACCP-DOKUMENTÁCIÓT.', 'sz', 'nn', 0], [1, '1792-T ÍRUNK!', 'ki', 'nn', 0], [0, 'AKKOR KÉTSZÁZ ÉV KÉSÉSBEN VANNAK.', 'gu', 'iz', 1]],
  hos: [[1, 'HOLNAP IS ROBOT!', 'ki', 'nn', 0], [0, 'ÉS HOLNAPUTÁN?', 'nn', 'nn', 0], [1, 'AZ ÜNNEP.', 'nn', 'me', 0], [0, 'JÖVÖK AKKOR IS.', 'nn', 'me', 1]]
};
for (const c in BR) D.PARB[c].b_baro = BR[c];
/* Joci és az Akciófigura titkos párbeszéde: a hálózati értekezletkor és Joci–Bálint helyett ritkán */
D.TITOK.akcio = { b_balint: [[2, 'BEJÖVŐ ÜZENET: J JOCI', 'telefon'], [1, 'JOCI: CAN YOU PLEASE SEND ME A PICTURE OF THE COFFEE MACHINE?', 'ke', 'nn', 0], [0, 'ALREADY SENT, SIR.', 'nn', 'nn', 0], [1, 'JOCI: AND THE FREEZER?', 'ke', 'nn', 0], [0, 'ALREADY SENT.', 'nn', 'nn', 0], [1, 'JOCI: AND THE...', 'ke', 'nn', 0], [0, 'PLEASE CHECK MESSENGER FIRST, SIR.', 'gu', 'iz', 1]] };
Object.assign(D.TEMA, { m_ado: 'BEFIZETÉSI BIZONYLAT' }); D.LEGY = D.LEGY || {}; D.LEGY.m_ado = 'AZ ADÓ ELENGEDVE!'; D.LEGY.b_baro = 'A BIRTOK FELSZABADULT!';
Object.assign(D.BESZ, {
  exec: ['{t}? MENNYIBE KERÜL, HOGY NE LÁSSAM?', '{t}? EZT MÁSIK KÖLTSÉGHELYRE KÖNYVELEM.', 'ÜLJÜNK LE. ÉN ÜLÖK, TE ÁLLSZ.', '{t}? KIVÁLÓ. ADD EL, ÉS HOZZ EGY KÁVÉT.', 'AJÁNLATOT TESZEK. MÁR EL IS FOGADTAD.', '{t}? ERRE NINCS KERET. RÁM VAN.', 'A KÁVÉM MEG FOG HŰLNI. SIESS A VERESÉGGEL.'],
  sun: ['{t}? AKI NEM NÉZ ODA, ANNAK NINCS GONDJA VELE.', '{t}? ISMERD MEG AZ ELLENSÉGET. AZTÁN KERÜLD EL.', 'MÁR RÉG ITT SEM VAGYOK. EZ CSAK A KÖTÉNYEM.', '{t}? FOLYAMATBAN. MINT MINDEN.', 'A NAGY HADVEZÉR SZABADNAPOT KÉR A CSATA NAPJÁRA.', '{t}? SZÓLJ A MÁSIK MŰSZAKNAK.', 'NEM HÁTRÁLOK. STRATÉGIAILAG HELYEZKEDEM.'],
  foldes: ['{t}? EZT BOTOZÁSSAL OLDOTTUK MEG. MÁRMINT A TÉSZTÁT.', '{t}? RENDELETET ADOK KI ELLENE. PECSÉTTEL.', 'TÉRDRE! VAGY LEGALÁBB SORBA.', '{t}? A BIRTOKOMON ILYEN NINCS. MEGTILTOTTAM.', 'KETTŐ ROBOTNAP. HANGOSKODÁSÉRT HÁROM.', '{t}? HÍVJÁTOK A JOBBÁGYOKAT. JA, TI VAGYTOK AZOK.', 'A PARÓKÁM MÁRKÁSABB, MINT AZ EGÉSZ BOLTOD.'],
  hajdu: ['{t}? LÓHÁTRÓL NÉZVE EZ EGÉSZEN KICSI.', '{t}? BEÍROM A MENETLEVÉLBE.', 'FÉLRE! A FÉK CSAK NYEREGBŐL MŰKÖDIK.', '{t}? HÁROM FALUVAL ODÉBB IS EZ VOLT.', 'NE ÁLLJ A LÓ MÖGÉ. EZ JÓ TANÁCS.', '{t}? EGY OSTORCSATTANÁS, ÉS RENDBEN.', 'VÁRATLAN LÁTOGATÁS! NA, MOST MÁR VÁROD.'],
  croass: ['{t}? VONALBA! MOST!', '{t}? FEGYELMEZETLEN TÉSZTA VAGY.', 'HÁROMIG SZÁMOLOK. HÁROM.', '{t}? AZ ÉN PULTOMBAN ILYEN NEM FORDULHAT ELŐ.', 'LÁTOD EZT A RÉTEGET? EZ MÁR A TÜRELMEM VÉGE.', '{t}? HADIÁLLAPOT!', 'TE NEM VAGY ROPOGÓS. TE PUHA VAGY.'],
  akcio: ['{t}? ALREADY SOLVED PO.', '{t}? ONE MOMENT PO. KÉSZ.', 'KÁRTYÁVAL FIZETSZ, VAGY HP-VAL?', '{t}? I SENT A PICTURE PO.', 'NEXT PO! JA, TE MÉG ÁLLSZ.', '{t}? TEGNAP MEGCSINÁLTAM. SORRY PO.', 'SMILE PO. MOST JÖN A TERMINÁL.'],
  kim: ['{t}? ÉS A NEW YORK ROLLT AJÁNLOTTAD MELLÉ?', '{t}? EGY NEW YORK ROLL MEGOLDJA.', 'TE! IGEN, TE! VÁSÁROLJ!', '{t}? A STATISZTIKA SZERINT EZ SIKER.', 'KÉRDEZTEM VALAMIT? NEM. AJÁNLOTTAM.', '{t}? AKI EZT MONDTA, MÁR TÖBBET RENDEL.', 'RESZKESS! ÉS KÉRJ BLOKKOT!']
});
Object.assign(D.HARC, {
  exec: ['EZ BIZONY PRÉMIUM ÜTÉS.', 'KÜLDJÉTEK A SZÁMLÁT NEKI.', 'KÁVÉSZÜNET. CSAK NEKEM.', 'AJÁNLATOM VAN: ESS EL.', 'EZT LEÍROM. REPREZENTÁCIÓ.'],
  sun: ['ÉN NEM IS VAGYOK ITT.', 'ÜSD A MÁSIKAT!', 'EZ CSEL VOLT. EZ IS.', 'A TÜRELEM PÉKSÜTEMÉNYT TEREM.', 'STRATÉGIAI SZÜNET.'],
  foldes: ['RENDELET!', 'EZT IS LEÍRATOM.', 'HOL A JOBBÁGYOM?!', 'A PARÓKÁT NE!', 'ROBOTNAP!'],
  hajdu: ['HÓ, HÁ, HA!', 'CSATTAN!', 'EZT IS BEJÁRTAM.', 'HOL A LOVAM?', 'FÉLRE AZ ÚTBÓL!'],
  croass: ['TŰZ! VAJJAL!', 'IGAZODJ!', 'NINCS HÁTRÁLÁS, CSAK HAJTOGATÁS!', 'MORZSÁT CSINÁLOK BELŐLED!', 'EGYENES SOR!'],
  akcio: ['APPROVED PO!', 'BEEP! SIKERES FIZETÉS.', 'NEXT CUSTOMER!', 'YES PO!', 'KÉR BLOKKOT?'],
  kim: ['VEGYÉL MÉG EGYET!', 'EZ KÖTELEZŐ AJÁNLAT!', 'SZÁZ SZÁZALÉK!', 'RESZKESS!', 'KI NEM KÉR NEW YORK ROLLT?']
});
/* ---- átvezetők ---- */
Object.assign(D.SC, {
  feudkezd: [{ k: 'felirat', s: ['LIPÓT, 1792'], t: 100 }, { k: 'felirat', s: ['LIPÓT, 1792', 'KÉTSZÁZ ÉVVEL', 'A KEZDETEK ELŐTT'], t: 140 }, { k: 'feudbe', t: 330 }],
  baro: [{ k: 'barobe', t: 250 }],
  feudveg: [{ k: 'nagy', a: 'A BÁRÓ LEMONDOTT!', s: ['A BIRTOK FELLÉLEGZETT.', 'NÉGY PERCRE.'], t: 210 }, { k: 'pergamen', t: 620 }]
});
D.ACH.push(['feud', 'LIPÓTI FEUDALIZMUS', 'LIPÓT, 1792 TELJESÍTVE'], ['ajanl', 'SZÁZ SZÁZALÉK', '10 NEW YORK ROLL EGY PÁLYÁN'], ['ertk', '4 ÓRA 37 PERC', 'TELJES HÁLÓZATI ÉRTEKEZLET']);
/* a hálózati értekezlet: [karakter, mit csinál, mozdulat] */
D.ERTEK7 = [['dzsingisz', 'MÉG MINDIG A SARKON VAN', 'k9'], ['attila', 'Ő NYIT. Ő IS ZÁR.', 'k9'], ['hengerik', 'HATODIK PRÓBAIDŐT IS HIRDET', 'k9'], ['makus', 'ELFOGADJA. AZTÁN DARÁLJA.', 'k9'], ['sandwich', 'MAJDNEM KIÉR A SZÉLÉIG', 'k9'], ['julius', 'KERESI, KI NYIT VASÁRNAP', 'k9'], ['souron', 'MINDEN RENDELÉST JÓVÁHAGY', 'k9']];
D.ERTEK = [['gabor', 'MEGJAVÍT MINDENT', 'jav'], ['bnorbi', 'TELEFONÁL', 'tel'], ['nnorbi', 'DELEGÁL', 'del'], ['joci', 'AUTOMATIZÁL', 'kod'], ['magus', 'ELINDÍT EGY ÚJ PROJEKTET', 'proj'], ['lipot', 'IMÁDKOZIK', 'ima'], ['teknos', 'MEGVÁRJA, HOGY KIADJÁK FELADATNAK', 'var'], ['sheriff', 'VISSZANÉZI A KAMERÁKAT', 'kam'], ['elek', 'ELLENŐRZI A TÖBBIEKET', 'ell'], ['hos', 'ELVÁLLALJA A HÉTVÉGÉT', 'het'], ['exec', 'KÁVÉZIK', 'kav'], ['sun', 'ÚGY TESZ, MINTHA DOLGOZNA', 'sun'], ['foldes', 'MEGEMELI A KÖTELEZŐ ROBOTOT', 'rob'], ['hajdu', 'LÓHÁTON ELLENŐRZI A TERÜLETEKET', 'lo'], ['croass', 'FELSORAKOZTATJA A FINOMÁRUT', 'sor'], ['akcio', 'MÁR LEZÁRTA A KASSZÁT', 'zar'], ['kim', 'KÖTELEZŐVÉ TESZI A TERMÉKAJÁNLÁST', 'nyr'], ['pek', 'MÉG MINDIG EGYEDÜL SÜTI A KENYERET', 'sut']];
D.ERTV = [['AZ ÉRTEKEZLET IDŐTARTAMA:', '4 ÓRA 37 PERC'], ['MEGOLDOTT PROBLÉMÁK:', '0'], ['ÚJONNAN KIOSZTOTT FELADATOK:', '86'], ['FELELŐS:', 'J JOCI']];
})(typeof window !== 'undefined' ? window : globalThis);
