/* Párbeszéd-adatbázis: karakter → főellenség → sorok.
   Egy sor: [ki beszél: 0 a játékos, 1 a főellenség, 2 leírás; szöveg; a beszélő arca; a hallgató arca; 1 = hatásszünet előtte]
   Leírásnál a harmadik adat a hozzá tartozó effekt. Arcok: nn semleges, sz szigorú, ke kérdő, me meglepett, gu gúnyos, so szemforgatás, ki kiabál, iz izzad */
(function (G) {
'use strict';
const D = G.DATA; if (!D) return;
D.PARB = {
  gabor: {
    b_la: [[1, "GÁBOR, EZ A SÜTŐ MIKOR VOLT UTOLJÁRA KITAKARÍTVA?", "ke", "nn", 0], [0, "AMIKOR MÉG MŰKÖDÖTT.", "nn", "nn", 0], [1, "ÉS MIKOR MŰKÖDÖTT?", "ke", "nn", 0], [0, "AMIKOR MÉG NEM KELLETT FOTÓZNI.", "gu", "iz", 1]],
    b_balint: [[1, "GÁBOR, EZT SZERINTED MEG LEHETNE OLDANI KÖLTSÉGEK NÉLKÜL?", "ke", "nn", 0], [0, "PERSZE.", "nn", "nn", 0], [1, "HOGYAN?", "me", "nn", 0], [0, "NEM CSINÁLJUK MEG.", "gu", "iz", 1]],
    b_los: [[1, "A MUNKAMENETED LEJÁRT.", "sz", "nn", 0], [0, "AZ ENYÉM MÁR HÁROM ÓRÁJA.", "nn", "nn", 0], [1, "JELENTKEZZ BE ÚJRA.", "sz", "iz", 0], [0, "JELENTKEZZEN BE AZ, AKI KITALÁLTA.", "gu", "iz", 1]],
    m_nagyt: [[1, "A KAMERA SZERINT 16:02-KOR ELHAGYTAD AZ ÜZLETET.", "sz", "nn", 0], [0, "IGEN, ÁTMENTEM A MÁSIKBA.", "nn", "nn", 0], [1, "OTT NINCS KAMERA.", "sz", "iz", 0], [0, "TUDOM.", "gu", "iz", 1]]
  },
  bnorbi: {
    b_la: [[1, "NORBI, HÁROM NAPJA HIÁNYZIK A PÉNZÜGYI TÁBLÁZAT.", "sz", "nn", 0], [0, "MÁR BESZÉLTEM VELÜK.", "nn", "nn", 0], [1, "ÉS?", "me", "nn", 0], [0, "NAGYON JÓ VOLT A BESZÉLGETÉS.", "gu", "iz", 1]],
    b_balint: [[1, "NORBI, MEGOLDÓDOTT MÁR?", "ke", "nn", 0], [0, "IGEN, SZÓLTAM NEKIK.", "nn", "nn", 0], [1, "DE MEGOLDÓDOTT?", "ke", "nn", 0], [0, "AKKOR MÉG EGYSZER FELHÍVOM ŐKET.", "gu", "iz", 1]],
    b_los: [[1, "KÉRJÜK, VÁLASSZA KI A FELADAT FELELŐSÉT.", "sz", "nn", 0], [0, "EGY PILLANAT, FELHÍVOM JOCIT.", "nn", "nn", 0], [1, "A FELADAT FELELŐSE B NORBI.", "sz", "iz", 0], [0, "AKKOR VÉGKÉPP FELHÍVOM JOCIT.", "gu", "iz", 1]],
    m_nagyt: [[1, "A MAI NAPON 87 TELEFONHÍVÁST INDÍTOTTÁL.", "sz", "nn", 0], [0, "ÉS?", "me", "nn", 0], [1, "EGYETLEN FELADAT SEM LETT LEZÁRVA.", "sz", "iz", 0], [0, "NEM VETTÉK FEL.", "gu", "iz", 1]]
  },
  nnorbi: {
    b_la: [[1, "NORBI, ELKÜLDTEM A HIÁNYOSSÁGOKAT.", "sz", "nn", 0], [0, "TOVÁBBÍTOTTAM A TERÜLETI VEZETŐKNEK.", "nn", "nn", 0], [1, "ÉS MIKOR LESZNEK KIJAVÍTVA?", "ke", "nn", 0], [0, "VÁRJÁL, EZT IS TOVÁBBÍTOM.", "gu", "iz", 1]],
    b_balint: [[1, "NORBI, HOGY ÁLLUNK A HÉTVÉGÉVEL?", "ke", "nn", 0], [0, "MINDEN ÜZLETBEN MEGVAN A LÉTSZÁM.", "nn", "nn", 0], [2, "MEGSZÓLAL HÁROM TELEFON.", "csorog"], [0, "MELYIK HÉTVÉGÉRE GONDOLTÁL?", "ke", "iz", 1]],
    b_los: [[1, "47 LEZÁRATLAN FELADATOD VAN.", "sz", "nn", 0], [0, "ÖSSZES KIJELÖLÉSE.", "nn", "nn", 0], [1, "KIVÁLASZTVA.", "sz", "iz", 0], [0, "DELEGÁLÁS.", "nn", "nn", 0], [1, "NINCS TÖBB ELÉRHETŐ MUNKATÁRS.", "sz", "iz", 0], [0, "JOCI MÉG ONLINE VAN.", "gu", "iz", 1]],
    m_nagyt: [[1, "NORBI, MA EGYIK ÜZLETBEN SEM LÁTTUNK.", "sz", "nn", 0], [0, "HÁLÓZATI VEZETŐ VAGYOK.", "nn", "nn", 0], [1, "ÉS?", "me", "nn", 0], [0, "A HÁLÓZATON FENT VOLTAM.", "gu", "iz", 1]]
  },
  joci: {
    b_la: [[1, "JOCI, A BÉCSI ÚTON TÍZ NAPJA NINCS KITÖLTVE A JELENLÉTI ÍV.", "sz", "nn", 0], [0, "TUDOM.", "nn", "nn", 0], [1, "AKKOR MIÉRT NINCS KIKÜLDVE A FELSZÓLÍTÁS?", "ke", "nn", 0], [0, "MERT MÉG A SAJÁT ÜZENETEMRE SEM VÁLASZOLTAK.", "gu", "so", 0], [1, "MILYEN SAJÁT ÜZENETEDRE?", "ke", "iz", 1], [2, "JOCI LASSAN ELŐVESZI A MÁSODIK TELEFONJÁT.", "telefon"]],
    b_balint: [[1, "JOCI, KELLENE EGY NAGYON EGYSZERŰ TÁBLÁZAT.", "sz", "nn", 0], [0, "JÓ.", "nn", "nn", 0], [1, "MIND A 34 ÜZLETRE, AUTOMATIKUS FRISSÍTÉSSEL, JOGOSULTSÁGKEZELÉSSEL, NAPI RIPORTTAL, MOBILNÉZETTEL ÉS ÉRTESÍTÉSEKKEL.", "sz", "iz", 0], [0, "MIKORRA?", "me", "nn", 0], [1, "NEM SÜRGŐS.", "sz", "iz", 0], [0, "...", "so", "so", 0], [1, "DÉLUTÁN AZÉRT MÁR RÁNÉZNÉK.", "sz", "iz", 1]],
    b_los: [[1, "A NAPI VEZETŐI BESZÁMOLÓD MÉG NINCS RÖGZÍTVE.", "sz", "nn", 0], [0, "ÉN CSINÁLTALAK.", "nn", "nn", 0], [1, "A SZABÁLYZAT MINDENKIRE VONATKOZIK.", "sz", "iz", 0], [0, "VAN EGY ROSSZ HÍREM.", "gu", "so", 0], [1, "MI AZ?", "me", "nn", 0], [0, "NÁLAM VAN A FORRÁSKÓD.", "gu", "iz", 1], [2, "A LOS ÉLETEREJE AZONNAL 10%-KAL CSÖKKEN.", "los10"]],
    m_nagyt: [[1, "JOCI, 9:58-KOR HAZAMENTÉL.", "sz", "nn", 0], [0, "IGEN.", "nn", "nn", 0], [1, "A TÍZ ÓRA NEM VOLT MEG.", "sz", "iz", 0], [0, "NÉZD MEG, MIKOR KÜLDTEM AZ UTOLSÓ E-MAILT.", "gu", "so", 0], [1, "23:47.", "sz", "iz", 0], [0, "NA, AKKOR A KURVA ANYÁDAT.", "ki", "iz", 1]],
    b_info: [[1, "EZ BIZTOSAN HÁLÓZATI PROBLÉMA.", "sz", "nn", 0], [0, "MOBILINTERNETRŐL SEM MŰKÖDIK.", "nn", "nn", 0], [1, "AKKOR R_KEEPER-PROBLÉMA.", "sz", "iz", 0], [0, "ŐK KÜLDTEK HOZZÁD.", "gu", "so", 0], [1, "AKKOR NYISS EGY HIBAJEGYET.", "sz", "iz", 0], [0, "MÁR TE VAGY A HIBAJEGY.", "gu", "iz", 1]]
  },
  pek: {
    b_la: [[1, "MIÉRT NINCS KÜLÖN RONGY A TEJHABOSÍTÓHOZ?", "ke", "nn", 0], [0, "VAN.", "nn", "nn", 0], [1, "AKKOR MIÉRT UGYANAZZAL TÖRÖLTED LE A PULTOT?", "ke", "nn", 0], [0, "MERT A PULTOS RONGGYAL MÁR FELMOSTUNK.", "gu", "iz", 1], [2, "A LIPÓTI ELLENŐR AZONNAL ÁTLÉP A MÁSODIK HARCI FÁZISBA.", "fazis2"]],
    b_balint: [[1, "MIÉRT MARADT ENNYI KENYÉR?", "ke", "nn", 0], [0, "TEGNAP AZT MONDTÁTOK, HOGY NE FOGYJON EL.", "nn", "nn", 0], [1, "DE SELEJT SE LEGYEN.", "sz", "iz", 0], [0, "AKKOR SZÓLJATOK A VEVŐKNEK IS.", "gu", "iz", 1]],
    b_los: [[1, "ISMERTESD A MAI MUNKAVÉGZÉSEDET.", "sz", "nn", 0], [0, "SÜTÖTTEM.", "nn", "nn", 0], [1, "MINIMUM 100 KARAKTER SZÜKSÉGES.", "sz", "iz", 0], [0, "SÜTÖTTEM, SÜTÖTTEM, SÜTÖTTEM, SÜTÖTTEM, SÜTÖTTEM...", "gu", "iz", 1]],
    m_nagyt: [[1, "MIÉRT ÜLTÉL LE HÁROM PERCRE?", "ke", "nn", 0], [0, "MERT REGGEL NÉGY ÓTA ÁLLOK.", "nn", "nn", 0], [1, "ÉS KÖZBEN KI SZOLGÁLT KI?", "ke", "nn", 0], [0, "AKI MIATT NEM TUDTAM BEFEJEZNI AZ EBÉDEMET.", "gu", "iz", 1]]
  },
  magus: {
    b_la: [[1, "HOL VAN AZ ÚJ TERMÉK ÁRTÁBLÁJA?", "ke", "nn", 0], [0, "KÉSZÜL.", "nn", "nn", 0], [1, "AZ ALLERGÉNTÁJÉKOZTATÓ?", "ke", "nn", 0], [0, "FOLYAMATBAN.", "gu", "so", 0], [1, "A DOLGOZÓK OKTATÁSA?", "ke", "nn", 0], [0, "SZERVEZÉS ALATT.", "gu", "so", 0], [1, "ÉS MAGA A TERMÉK?", "ke", "nn", 0], [0, "TEGNAP ÓTA ÁRULJÁK.", "gu", "iz", 1]],
    b_balint: [[1, "ELINDULT MÁR A KEMENCECSERE?", "ke", "nn", 0], [0, "TERMÉSZETESEN.", "nn", "nn", 0], [1, "MIKOR ÉRKEZIK AZ ÚJ KEMENCE?", "ke", "nn", 0], [0, "MILYEN ÚJ KEMENCE?", "ke", "iz", 1]],
    b_los: [[1, "A PROJEKT KÉSZÜLTSÉGI ÁLLAPOTA 0%.", "sz", "nn", 0], [0, "LEHETETLEN.", "nn", "nn", 0], [1, "NINCS FELELŐS, HATÁRIDŐ VAGY DOKUMENTÁCIÓ.", "sz", "iz", 0], [0, "DE MÁR BESZÉLTEM RÓLA.", "gu", "so", 0], [1, "...", "so", "so", 0], [0, "AKKOR ÁLLÍTSD 90%-RA.", "gu", "iz", 1]],
    m_nagyt: [[1, "A KAMERÁK SZERINT MA NEM JELENTÉL MEG A MUNKAHELYEDEN.", "sz", "nn", 0], [0, "GONDOLATBAN BENT VOLTAM.", "nn", "nn", 0], [1, "ÉS DOLGOZTÁL IS?", "ke", "nn", 0], [0, "HÁROM PROJEKTET ELINDÍTOTTAM.", "gu", "iz", 1]]
  },
  lipot: {
    b_la: [[1, "A HAJGUMI HASZNÁLATA KÖTELEZŐ.", "sz", "nn", 0], [0, "GYERMEKEM, GLÓRIÁT VISELEK.", "nn", "nn", 0], [1, "AZT HOL LEHET MEGRENDELNI?", "ke", "nn", 0], [0, "AZ ATYÁTÓL.", "nn", "nn", 0], [1, "AKKOR EZ NEM KÖZPONTI MUNKARUHA.", "sz", "iz", 1]],
    b_balint: [[1, "ÚGY HALLOTTAM, TUDSZ KENYERET SZAPORÍTANI.", "sz", "nn", 0], [0, "VALÓBAN, FIAM.", "nn", "nn", 0], [1, "AKKOR HOLNAPTÓL FELEZZÜK A RENDELÉST.", "sz", "iz", 0], [0, "...", "so", "so", 0], [1, "A FORGALMI TERV MARAD.", "sz", "iz", 1]],
    b_los: [[0, "ATYÁNK, KI VAGY A MENNYEKBEN...", "nn", "nn", 0], [1, "SIKERTELEN BEJELENTKEZÉS.", "sz", "nn", 0], [0, "SZENTELTESSÉK MEG A TE NEVED...", "gu", "so", 0], [1, "A JELSZÓNAK SPECIÁLIS KARAKTERT KELL TARTALMAZNIA.", "sz", "iz", 0], [0, "HÁT AKKOR BASSZA MEG.", "ki", "iz", 1]],
    m_nagyt: [[0, "AZ ÚR MINDENT LÁT.", "nn", "nn", 0], [1, "HÁNY KAMERÁVAL?", "ke", "nn", 0], [0, "AZ ÚRNAK NINCS SZÜKSÉGE KAMERÁRA.", "gu", "so", 0], [1, "JOCI, EZT MENNYIÉRT LEHETNE MEGOLDANI?", "ke", "iz", 1]]
  },
  teknos: {
    b_la: [[1, "A SÜTŐTAKARÍTÁS HÁROM HETE ESEDÉKES.", "sz", "nn", 0], [0, "A SIETSÉG A PONTATLANSÁG ATYJA.", "nn", "nn", 0], [1, "MA DÉLUTÁN VISSZAJÖVÖK.", "sz", "iz", 0], [0, "HOL A ZSÍROLDÓ?", "ke", "iz", 1]],
    b_balint: [[0, "EZT EGY EMBER FIZIKAILAG KÉPTELEN ELVÉGEZNI.", "nn", "nn", 0], [1, "RENDBEN, AKKOR KIADOM NEKED FELADATNAK.", "sz", "nn", 0], [0, "MIKORRA LEGYEN KÉSZ?", "ke", "so", 0], [1, "LÁTOD, TUDSZ TE, HA AKARSZ.", "sz", "iz", 1]],
    b_los: [[1, "A FELADATOT 67 NAPJA NEM ZÁRTAD LE.", "sz", "nn", 0], [0, "MÉG DOLGOZOM RAJTA.", "nn", "nn", 0], [1, "A FELADAT MEGNEVEZÉSE \"RENDBEN, KÖSZÖNÖM\".", "sz", "iz", 0], [0, "NEM AKAROM ELKAPKODNI.", "gu", "iz", 1]],
    m_nagyt: [[1, "NYOLC ÓRÁJA UGYANAZON A HELYEN ÁLLSZ.", "sz", "nn", 0], [0, "IGEN.", "nn", "nn", 0], [1, "MIT CSINÁLSZ?", "me", "nn", 0], [0, "MEGVÁROM, HÁTHA VISSZAVONJÁK A FELADATOT.", "gu", "iz", 1]]
  },
  sheriff: {
    b_la: [[1, "A MAI LELTÁR ALAPJÁN HIÁNYZIK KÉT KAKAÓS CSIGA.", "sz", "nn", 0], [0, "06:43, MÁSODIK KAMERA, BAL FELSŐ SAROK.", "nn", "nn", 0], [1, "MÉG MEG SEM MONDTAM, MELYIK ÜZLET.", "sz", "iz", 0], [0, "ÉN MEG MÉG NEM FEJEZTEM BE.", "gu", "iz", 1]],
    b_balint: [[2, "A KÉT KARAKTER HOSSZASAN NÉZI EGYMÁST. WESTERNZENE INDUL.", "western"], [1, "ISMERŐS VAGY VALAHONNAN.", "sz", "nn", 0], [0, "ÉN VAGYOK TE, AMIKOR MÉG CSAK 13 ÉVNYI KAMERAFELVÉTELT NÉZTÉL VÉGIG.", "gu", "so", 0], [1, "ÉS MIRE JUTOTTÁL?", "ke", "nn", 0], [0, "A KAKAÓS CSIGÁT MEGTALÁLTAM.", "gu", "so", 0], [1, "AKKOR MOST NÉZZÜK MEG A MUNKAÓRÁKAT.", "sz", "iz", 1]],
    b_los: [[1, "18:02-KOR KILÉPTÉL A RENDSZERBŐL.", "sz", "nn", 0], [0, "TE PEDIG 17:58-KOR LEFAGYTÁL.", "nn", "nn", 0], [1, "EZ NEM BIZONYÍTHATÓ.", "sz", "iz", 0], [2, "SHERIFF LASSAN ELŐVESZ EGY PENDRIVE-OT.", "pendrive"], [0, "RAJTA KAPLAK MÉG!", "ki", "iz", 1]],
    m_nagyt: [[1, "ÉN MINDENKIT FIGYELEK.", "sz", "nn", 0], [0, "TUDOM.", "nn", "nn", 0], [1, "HONNAN?", "me", "nn", 0], [0, "ÉN MEG TÉGED FIGYELLEK.", "gu", "iz", 1], [2, "A HÁTTÉRBEN MEGJELENIK EGY KAMERA, AMELY A MÁSIK KAMERÁT FIGYELI.", "kamera"]]
  },
  elek: {
    b_la: [[0, "JÓ NAPOT KÍVÁNOK, ELLENŐRZÉS!", "ki", "nn", 0], [1, "DE ÉN VAGYOK A LIPÓTI ELLENŐR.", "sz", "nn", 0], [0, "ÉS KI ELLENŐRZI AZ ELLENŐRT?", "ke", "so", 0], [1, "...", "so", "so", 0], [0, "NA, AKKOR KEZDJÜK A JELENLÉTI ÍVEDDEL.", "gu", "iz", 1]],
    b_balint: [[1, "TALÁLTÁL VALAMI PROBLÉMÁT?", "ke", "nn", 0], [0, "EGYELŐRE SEMMIT.", "nn", "nn", 0], [1, "AKKOR MINDEN RENDBEN?", "ke", "nn", 0], [0, "NEM. AKKOR VALAMIT NEM VETTEM ÉSZRE.", "gu", "iz", 1]],
    b_los: [[1, "A MAI ELLENŐRZÉSEDRŐL HIÁNYZIK A JEGYZŐKÖNYV.", "sz", "nn", 0], [0, "ÉPPEN TÉGED ELLENŐRIZLEK.", "nn", "nn", 0], [1, "EZ NEM LEHETSÉGES.", "sz", "iz", 0], [0, "AZ ELSŐ ÉSZREVÉTEL MÁR MEG IS VAN.", "gu", "iz", 1]],
    m_nagyt: [[1, "A KAMERAFELVÉTELEKEN MINDENT LÁTNI.", "sz", "nn", 0], [0, "A 13:00-S KÁVÉGÉP-FOTÓT IS?", "ke", "so", 0], [1, "IGEN.", "sz", "iz", 0], [0, "AKKOR MIÉRT 13:01-KOR KÉSZÜLT?", "ke", "iz", 1]],
    b_nav: [[1, "KÉREM A PÉNZTÁRGÉPNAPLÓT.", "sz", "nn", 0], [0, "KÉREM AZ IGAZOLVÁNYÁT.", "nn", "nn", 0], [1, "TESSÉK.", "sz", "iz", 0], [0, "MIKOR VOLT UTOLJÁRA HITELESÍTVE A MÉRLEGÜK?", "ke", "so", 0], [1, "MILYEN MÉRLEGÜNK?", "ke", "nn", 0], [0, "ÉN IS TUDOK KELLEMETLENKEDNI.", "gu", "iz", 1]]
  },
  hos: {
    b_la: [[1, "MIÉRT NINCS RAJTAD LIPÓTIS PULÓVER?", "ke", "nn", 0], [0, "MOSÁSBAN VAN.", "nn", "nn", 0], [1, "ÉS A MÁSIK?", "me", "nn", 0], [0, "ABBAN ALUDTAM ITT TEGNAP.", "gu", "iz", 1]],
    b_balint: [[1, "BE TUDNÁL UGRANI HOLNAP?", "ke", "nn", 0], [0, "MÁR BE VAGYOK OSZTVA.", "nn", "nn", 0], [1, "ÉS DÉLUTÁN?", "me", "nn", 0], [0, "AKKOR IS.", "nn", "nn", 0], [1, "JÓ, AKKOR LEGALÁBB NEM KELL KÜLÖN BEJÖNNÖD.", "sz", "iz", 1]],
    b_los: [[1, "NEM RÖGZÍTETTED A TEGNAPI TÁVOZÁSODAT.", "sz", "nn", 0], [0, "NEM MENTEM HAZA.", "nn", "nn", 0], [1, "A RENDSZER MAXIMUM 24 ÓRÁT KEZEL.", "sz", "iz", 0], [0, "AKKOR A RENDSZER NEM ISMERI A DECEMBERT.", "gu", "iz", 1]],
    m_nagyt: [[1, "A MAI MUNKAIDŐD 14 ÓRA 37 PERC.", "sz", "nn", 0], [0, "AKKOR HAZAMEHETEK?", "ke", "so", 0], [1, "A HOLNAPI NYITÁSIG MÁR CSAK HAT ÓRA VAN.", "sz", "iz", 0], [0, "IGAZAD VAN, ENNYIÉRT MÁR MINEK.", "gu", "iz", 1]]
  }
};
/* titkos párbeszédek: 5% eséllyel a rendes helyett */
D.TITOK = {
  joci: {
    b_balint: [[1, "A CLAUDE MENNYIBE KERÜL HAVONTA?", "ke", "nn", 0], [0, "HÚSZ DOLLÁR.", "nn", "nn", 0], [1, "ÉS A DRÁGÁBB?", "me", "nn", 0], [0, "SZÁZ.", "nn", "nn", 0], [1, "AKKOR EGYELŐRE MARADJUNK NÁLAD.", "sz", "iz", 1]],
    b_la: [[0, "CSAK EGY SZÁMOT KÉREK. HÁNY ASZTAL VAN?", "ke", "so", 0], [1, "BENT VAGY KINT?", "ke", "nn", 0], [0, "ÖSSZESEN.", "nn", "nn", 0], [1, "A KÖNYÖKLŐ IS?", "ke", "nn", 0], [0, "...", "so", "so", 0], [1, "KÜLDJEK KÉPET?", "ke", "nn", 1], [0, "INKÁBB ODATELEPORTÁLOK.", "ki", "iz", 1]],
    b_los: [[1, "HOZZÁFÉRÉS MEGTAGADVA.", "sz", "nn", 0], [0, "TESSÉK?", "me", "nn", 0], [1, "NINCS MEGFELELŐ JOGOSULTSÁGOD.", "sz", "iz", 0], [0, "TE EGY HTML-FÁJL VOLTÁL, AMIKOR MEGTALÁLTALAK.", "gu", "iz", 1]]
  },
  nnorbi: {
    b_balint: [[1, "GYERE VISSZA, NÉGY BOLTOD LESZ. MAXIMUM EGGYEL TÖBB.", "sz", "nn", 0], [0, "ÖT?", "me", "nn", 0], [2, "BÁLINT ELŐVESZ EGY 4-ES SZÁMOT, MAJD ELÉ HELYEZ EGY 1-EST.", "negy"], [1, "NEM MONDTAM, HOGY MELYIK OLDALÁRA.", "sz", "iz", 1]]
  },
  pek: {
    b_balint: [[1, "MIÉRT NEM AJÁNLOTTÁL TÖBB NOSZTALGIAKIFLIT?", "ke", "nn", 0], [0, "MERT ELFOGYOTT.", "nn", "nn", 0], [1, "ÉS MIÉRT NEM SÜTÖTTÉL?", "ke", "nn", 0], [0, "MERT TEGNAP AZT MONDTÁTOK, SOK A SELEJT.", "gu", "so", 0], [1, "JÓ, AKKOR HOLNAP ERRŐL TARTUNK EGY MEGBESZÉLÉST.", "sz", "iz", 1]]
  },
  lipot: {
    b_los: [[0, "MINDENNAPI KENYERÜNKET ADD MEG NEKÜNK MA.", "nn", "nn", 0], [1, "A RENDELÉSI HATÁRIDŐ 11:00-KOR LEJÁRT.", "sz", "nn", 0], [0, "ÉS BOCSÁSD MEG VÉTKEINKET.", "gu", "so", 0], [1, "A SELEJTEZÉSI INDOK MEGADÁSA KÖTELEZŐ.", "sz", "iz", 1]]
  }
};
/* a többi főellenség és miniboss: helyszínenként egy téma, amire minden karakter a maga módján reagál */
D.TEMA = {
  u01: 'KÁPOSZTA', u02: 'HARMINCHÉT KUPON', u03: 'MEGINT REKLAMÁCIÓ', u04: 'METRÓPÓTLÓ', u05: 'HÉTÓRÁS ROHAM', u06: 'TIZENKÉT NÉGYZETMÉTER', u07: 'HÁROM HETES BUSZ', u08: 'LAKÓGYŰLÉS', u09: 'PRÉMIUM PANASZ', u10: 'ÚTLEZÁRÁS', u11: 'ÉJSZAKAI FANTOM', u12: 'MECCSNAP', u13: 'MOZIS TÖMEG', u14: 'NEGYED ÖTÖS TÖRZSVENDÉG', u15: 'SÁRGA AKCIÓS CÍMKE', u16: 'NEGYVENKÉT TURISTA', u17: 'VIZSGAIDŐSZAK', u18: 'ALKUDOZÁS', u19: 'NÉGYSZÁZ GALAMB', u20: 'KIRÁLYI REKLAMÁCIÓ', u21: 'ELŐRE ALÁÍRT JELENLÉTI ÍV', u22: 'VASÁRNAPI MŰSZAK', u23: 'MAJDNEM KÉSZ ÜZLET', u24: 'LEKÉSETT BUSZ', u25: 'SZÁZEURÓS BANKJEGY', u26: 'ÁRFOLYAM', u27: 'NEGYVEN KENYÉR', u28: 'MŰSZAKVÁLTÁS', u29: 'TURUL A TETŐN', u30: 'TATABÁNYAI DUGÓ', u31: 'NYIKORGÓ BEVÁSÁRLÓKOCSI', u32: 'ÖT TIZENKETTES VONAT', u33: 'FÉLIG NYITOTT HÍD', u34: 'KÉTEZER-KILENCSZÁZAS LÁNGOS',
  b_oskov: 'MEGSZÖKÖTT KOVÁSZ', b_turelm: 'EGYETLEN KIFLI', b_torzs: 'HARMINC ÉVE TÖRZSVÁSÁRLÓ', b_ia: 'KÜLÖN RONGY', b_kiraly: 'FOGLALT KÖNYÖKLŐ', b_fokoz: 'KÖZTERÜLETI ENGEDÉLY', b_proba: 'PRÓBAVÁSÁRLÁS', b_munka: 'JELENLÉTI ÍV', b_terulet: 'VÁRATLAN LÁTOGATÁS', b_info: 'R_KEEPER-HIBA', b_nyar: 'NYÁRI SZEZON', b_nav: 'NYUGTA', b_konyv: 'KÉT FORINT ELTÉRÉS', b_sanyi: 'TIZENKÉT DIÓS, NYOLC MÁKOS', b_tuz: 'LEJÁRT POROLTÓ', b_hads: 'DECEMBER 23.', b_norbi: 'GYORS KÉRDÉS', b_norbix: 'HÉTFŐ REGGELI ÉRTEKEZLET',
  m_atka: 'LISZTATKA', m_dagaszto: 'ELSZABADULT DAGASZTÓ', m_tulkelt: 'TÚLKELT TÉSZTA', m_cipo: 'KÉTKILÓS CIPÓ', m_parfum: 'EREDETI PARFÜM', m_tolvaj: 'ELTŰNT CÉGES TELEFON', m_zenesz: 'HANGFAL', m_galamb: 'GALAMB A PULTON', m_strici: 'ALULJÁRÓS ÜGYLET', m_kork: 'KÖRKÖRÖS HIVATKOZÁS', m_serult: 'SÉRÜLT MUNKAFÜZET', m_ossze: 'ÖSSZEVONT CELLA', m_torolt: 'TÖRÖLT KÉPLET', m_fker: 'HIBÁS FKERES', m_mentes: 'NEM MENTETT TÁBLÁZAT', m_bejgli: 'BEJGLI', m_vissza: 'VISSZAMONDOTT ELŐRENDELÉS', m_24: 'DECEMBER 24. DÉLUTÁN', m_patron: 'KIFOGYOTT BÍBOR', m_masolo: 'PAPÍRELAKADÁS', m_ertek: 'VÉGTELEN ÉRTEKEZLET', m_valasz: 'VÁLASZ MINDENKINEK', m_level: 'NÉGYEZER OLVASATLAN LEVÉL', m_surgos: 'HATÁRIDŐ NÉLKÜLI SÜRGŐS FELADAT',
  k01: 'KISKOCSI', k02: 'HANGOSBEMONDÓ', k03: 'FÉKTELEN BICIKLI', k04: 'JEGYELLENŐRZÉS', k05: 'KÁVÉGÉP-FOTÓZÁS', k06: 'NYOLC REKESZ ÁRU', k07: 'ZSEBES A BUSZON', k08: 'HATVANKÉT HOZZÁSZÓLÁS', k09: 'PLÁZA-BIZTONSÁGI', k10: 'ÚJRATERVEZÉS', k11: 'TEGNAPI KIFLI', k12: 'REKEDT HANGADÓ', k13: 'MÍNUSZ HETVEN SZÁZALÉK', k14: 'SZÚNYOG', k15: 'ÖNKISZOLGÁLÓ KASSZA', k16: 'VÖDÖRDOB', k17: 'KILENCVENKILENC OLVASATLAN ÜZENET', k18: 'KOVÁSZOS UBORKA', k19: 'MORZSA', k20: 'TESTŐR A PULTNÁL', k21: 'TEGNAPI HATÁRIDŐ', k22: 'NÉGYES KASSZA', k23: 'BEKÖTETLEN KÁBEL', k24: 'BŐRÖND AZ AJTÓBAN', k25: 'SÓGOR', k26: 'FAGYI ÉS FOGORVOS', k27: 'MEGPAKOLT KOMBI', k28: 'HÁROMMŰSZAKOS KEMENCE', k29: 'ELTÉVEDT SIRÁLY', k30: 'KIHŰLT RENDELÉS', k31: 'ELGURULT KOCSI', k32: 'NÉGY TÍZES ÉBRESZTŐ', k33: 'SIRÁLY A KORLÁTON', k34: 'GUMIMATRAC'
};
/* {t}: a helyszín témája */
D.BESZ = {
  gabor: ["{t}? RÉGEN IS VOLT. CSAK AKKOR NEM KELLETT LEFOTÓZNI.", "{t}? EGY VILLÁSKULCS, KÉT CSÚNYA SZÓ, ÉS KÉSZ.", "{t}. ENNÉL A '98-AS LELTÁR IS KELLEMESEBB VOLT.", "MEGCSINÁLOM. DE NAPI BESZÁMOLÓT NEM ÍROK RÓLA.", "{t}? ERRE MÉG AZ ONIR-BAN SINCS GOMB.", "ÉN MÁR AKKOR IS ITT VOLTAM, AMIKOR EZ MÉG NEM VOLT PROBLÉMA.", "{t}? KÖTÖZD ÖSSZE DRÓTTAL, ÉS NE NÉZZ RÁ."],
  bnorbi: ["{t}? VÁRJÁL, FELHÍVOK VALAKIT.", "{t}? ERRŐL TEGNAP MÁR HÁROM EMBERREL BESZÉLTEM.", "NEM FOGOD ELHINNI: FOGLALT. MINDENHOL FOGLALT.", "{t}? MONDTÁK, HOGY INTÉZIK. HOGY KIK, AZT NEM.", "KIHANGOSÍTALAK. MONDD EL NEKIK IS, MI A BAJOD.", "{t}? MEG VAN OLDVA. SZÓLTAM, HOGY OLDJÁK MEG.", "MINDJÁRT VISSZAHÍVLAK. NE MENJ SEHOVÁ."],
  nnorbi: ["{t}? TOVÁBBÍTOM. TÁRGY: SÜRGŐS.", "{t}? KI ENNEK A FELELŐSE? MOSTANTÓL TE.", "ERRE KIADOK EGY FELADATOT. TIÉD.", "{t}? DOBJ RÓLA EGY LEVELET, ÉS TEDD BE JOCIT MÁSOLATBA.", "ERRŐL HÉTFŐN LESZ EGY ÉRTEKEZLET. HÁROM ÓRA. KÁVÉ NINCS.", "{t}? MIND A HARMINCNÉGY ÜZLETBEN? AKKOR KÖRLEVÉL.", "NAGYON RÖVID LESZEK. KÉT ÓRA MÚLVA VÉGZÜNK."],
  joci: ["{t}? CSINÁLOK RÁ EGY TÁBLÁZATOT. MÁR VAN IS.", "{t}? ÉJFÉLKOR ERRŐL ÍRTAK. MEG FÉL EGYKOR IS.", "KIKAPCSOLTAD ÉS VISSZAKAPCSOLTAD? AKKOR MOST ÉN FOGLAK.", "{t}? NEM AZ ÉN MUNKAKÖRÖM. TEHÁT ÉN FOGOM MEGCSINÁLNI.", "PILLANAT, CSÖRÖG A MÁSIK TELEFONOM. MEG A HARMADIK IS.", "{t}? BEÍRTAM AZ ONIR-BA. TE VAGY A HIBA OKA.", "EGY EGYSZERŰ KÉRDÉSEM VAN: IGEN VAGY NEM? ... KÉPET KÜLDTÉL."],
  pek: ["{t}? ÉN CSAK KENYERET SZERETTEM VOLNA SÜTNI.", "{t}? NÉGYKOR KELTEM. NE MOST.", "VÁRJ EGY PERCET, ODAÉG A KIFLI. VAGY TE.", "{t}? SZEDD ÖSSZE MAGAD, KÜLÖNBEN SELEJT LESZEL.", "EGYEDÜL VAGYOK A PULTBAN. BEÁLLSZ A SORBA, VAGY HARCOLUNK?", "{t}? EZT IS A PÉK OLDJA MEG. MINT MINDENT.", "MA MÉG NEM ETTEM. PEDIG PÉKSÉGBEN DOLGOZOM."],
  magus: ["{t}? GONDOLATBAN EZT MÁR MEGOLDOTTAM.", "{t}? ERRE ELINDÍTOTTAM EGY PROJEKTET. MOST.", "NEM KAPTÁL RÓLA E-MAILT? ÉN SEM KÜLDTEM.", "{t}? KIFUT. HAMAROSAN JÖN HELYETTE VALAMI. ÉRZÉSRE JÓ.", "TE IS EGY TERMÉKBEVEZETÉS VAGY. TÁJÉKOZTATÓ NÉLKÜL.", "{t}? NYOLCVAN SZÁZALÉKON ÁLL. A MARADÉK KÉT ÉV.", "ÁRTÁBLÁD SINCS. KEDVELLEK."],
  lipot: ["{t}? BOCSÁSS MEG NEKIK, ATYÁM, MERT EZT RENDELTÉK.", "{t}? TÉRJ MEG, FIAM, AMÍG NYITVA VAGYUNK.", "MÉG A SELEJTNEK IS JÁR A MEGVÁLTÁS. NEKED TALÁN.", "{t}? EZT AZ ÓSZÖVETSÉGBEN SÁSKÁKKAL OLDOTTÁK MEG.", "TARTSD ODA A MÁSIK ORCÁDAT IS. MEG A BLOKKOT.", "{t}? IMÁDKOZTAM ÉRTE. HETVENKÉT HIBAJEGYET NYITOTT AZ ÚR.", "BÉKE VELED. DE A SORBA ÁLLJ BE."],
  teknos: ["{t}? LÁTTAM MÁR. TÚLÉLTEM. KIÉGTEM.", "{t}? ADD BE ÍRÁSBAN. ADDIG IS PIHENEK.", "NE SIESS. ÚGYIS HOLNAPRA MÓDOSÍTJÁK.", "{t}? HA NEM NÉZÜNK ODA, ELMÚLIK. VAGY MÁSÉ LESZ.", "KI VAN EZ ADVA FELADATNAK? NINCS? AKKOR JÓ ÉJSZAKÁT.", "KÉTSZÁZ ÉVES VAGYOK. EBBŐL SZÁZKILENCVEN LELTÁR.", "{t}? A BÖLCS KIVÁRJA, AMÍG VALAKI MÁS MEGUNJA."],
  sheriff: ["{t}? NÉZZÜK VISSZA A FELVÉTELT.", "{t}? 07:12, HÁTSÓ KAMERA. NEM VOLT SZÉP.", "KICSI EZ AZ ÜZLET KETTŐNKNEK.", "{t}? ÉRDEKES. A KÉSZLET SZERINT EZ NINCS IS.", "TIZENHÁROM ÉVE KERESEK EGY KAKAÓS CSIGÁT. NE HÚZZ FEL.", "{t}? MINDENKINEK VAN ALIBIJE. A CSIGÁNAK SINCS.", "NYÚLJ LASSAN A BLOKKÉRT."],
  elek: ["{t}? EZ MIÓTA VAN ÍGY?", "{t}? BELEÍROM. KÉT PÉLDÁNYBAN.", "NEM AKAROK KÖTÖZKÖDNI, DE HÁROM HIÁNYOSSÁGOD VAN.", "{t}? FÉNYKÉPET KÉREK RÓLA. SZEMBŐL IS.", "ÜDVÖZLETTEL: ELEK FELÜGY. A TÖBBIT A JEGYZŐKÖNYVBEN.", "{t}? A KÁVÉGÉP LEGALÁBB LE VOLT FOTÓZVA?", "EZ ÍGY SZABÁLYTALAN. A MÁSIK ÚGY IS."],
  hos: ["{t}? BEVÁLLALOM. A SZÜNETEM ÚGYIS CSAK LEGENDA.", "{t}? KEDD ÓTA ITT VAGYOK. JÖHET.", "EGYIK MŰSZAK, MÁSIK MŰSZAK, HARMADIK TE.", "{t}? MEGOLDOM KÉT KEMENCE KÖZÖTT.", "NEM VAGYOK FÁRADT. CSAK MÁR LÁTOM A HANGOKAT.", "{t}? A HELYETTESEM INTÉZNÉ, DE AZ IS ÉN VAGYOK.", "SIESS, HATKOR NYITOK. MEG ZÁROK."]
};
/* harc közbeni rövid beszólások */
D.HARC = {
  gabor: ["EZT IS ÉN SZEREKLEM MAJD ÖSSZE.", "NYIKOROGSZ. MEGOLAJOZLAK.", "A RÉGI KEMENCE TÖBBET BÍRT.", "NA, ADD IDE A KALAPÁCSOT.", "GARANCIÁD VAN MÉG?"],
  bnorbi: ["TARTSD, MINDJÁRT FELVESZI!", "MÉG CSÖRÖG!", "MONDTÁK, HOGY JÖN VALAKI.", "HANGPOSTA. MEGINT.", "VÁRJ, BEJÖN EGY MÁSIK HÍVÁS."],
  nnorbi: ["EZT IS KIADTAM VALAKINEK.", "KÉREK RÓLA EGY ÖSSZEFOGLALÓT.", "HATÁRIDŐ: TEGNAP.", "KI VISZI EZT TOVÁBB?", "NÉGYSZEMKÖZT MÉG BESZÉLÜNK."],
  joci: ["FUT A SZKRIPT.", "MENTETTED? ÉN IGEN.", "HÁROM TELEFONOM CSÖRÖG.", "NÁLAM VAN A JOGOSULTSÁG.", "EZT KÉRTÉK TEGNAP ÉJFÉLRE."],
  pek: ["FORRÓ, VIGYÁZZ!", "ODAÉG VALAMI!", "KÖVETKEZŐ!", "EZ MÉG TEGNAPI KIFLI. FÁJNI FOG.", "MA IS EGYEDÜL VAGYOK."],
  magus: ["EZ IS EGY PROJEKT.", "MAJD KIDERÜL, MI EZ.", "OKTATÁS KÉSŐBB.", "MÉG NINCS NEVE, DE ROBBAN.", "A FEJEMBEN MÁR NYERTEM."],
  lipot: ["EGO TE ABSOLVO.", "SZENTELT KIFLI, EGYENESEN AZ ÉGBŐL.", "BÁNOD MÁR?", "KÖSZÖNJÜK AZ ÚRNAK A MÁSODIK SÜTÉST.", "IMÁDKOZZ, ÉS DOLGOZZ."],
  teknos: ["LASSABBAN, ÚGYIS ODAÉRÜNK.", "ELFÁRADTAM HELYETTED IS.", "EZ BENNE VAN A MUNKAKÖRBEN?", "MAJD MEGOLDÓDIK.", "ÁSÍTOK, NE VEDD MAGADRA."],
  sheriff: ["KETTŐT LŐTTEM, VAGY HATOT?", "A KAMERA MINDENT LÁTOTT.", "NE MOZDULJ, KIFLI!", "ÚJRASZÁMOLLAK.", "MÉG EGY KOCKA. MÉG EGY."],
  elek: ["EZT IS FELÍROM.", "ALÁÍRÁS ITT. MEG ITT.", "HIÁNYPÓTLÁS!", "HOL A KÖTELEZŐ POLÓ?", "HÁROM NAPOD VAN JAVÍTANI."],
  hos: ["MÉG BÍROM!", "MILYEN EBÉDSZÜNET?", "EGY KÉZZEL SÜTÖK KÖZBEN.", "JÖHET A KÖVETKEZŐ MŰSZAK!", "NEM FÁJ. MÁR NEM.", "NE JELENTS BETEGET!"]
};
/* győzelmi és vereségi mondatok */
D.NYER = {
  gabor: 'NA UGYE. RÉGEN IS ÍGY VOLT.', bnorbi: 'MEGOLDÓDOTT. HÁROM HÍVÁS VOLT.', nnorbi: 'SZÉP CSAPATMUNKA. KÖSZÖNÖM, HOGY MEGCSINÁLTÁTOK.', joci: 'KÉSZ. JÖVŐ HÉTEN MÁR MAGÁTÓL FUT.', pek: 'FRISS, ROPOGÓS GYŐZELEM!', magus: 'EZ MÁR A FEJEMBEN IS KÉSZ VOLT.', lipot: 'MINDENKINEK JUTOTT. ÉS MÉG MARADT IS.', teknos: 'KÉSZ. MOST NE ADJATOK MÁSIKAT.', sheriff: 'AZ ÜGY LEZÁRVA. A CSIGA MÉG NINCS MEG.', elek: 'MEGFELELT. HÁROM ÉSZREVÉTELLEL.', hos: 'KÉSZ. KI JÖN DÉLUTÁN? ... ÉN.'
};
D.VESZT = { gabor: 'MONDTAM, HOGY EZT MÁR NEM GYÁRTJÁK.', bnorbi: 'HÍVJATOK FEL, HA MEGOLDÓDOTT.', nnorbi: 'EZT A VERESÉGET TOVÁBBÍTOTTAM.', joci: 'NÁLAM MÉG MŰKÖDÖTT.', pek: 'SELEJTEZZETEK LE, KÉREM.' };
for (const c in D.VESZT) if (D.CHAR[c]) D.CHAR[c].lose = D.VESZT[c]; for (const c in D.NYER) if (D.CHAR[c]) D.CHAR[c].win = D.NYER[c];
D.reag = (b, c) => { const T = D.TEMA[b], L = D.BESZ[c]; if (!L) return ''; const i = Object.keys(D.TEMA).indexOf(b); return L[(i * 3 + (i / 7 | 0)) % L.length].replace('{t}', T || 'EZ'); };
})(typeof window !== 'undefined' ? window : globalThis);
