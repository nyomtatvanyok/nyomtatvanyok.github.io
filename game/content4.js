/* 4.0: karakterek, üzletenkénti párbeszédek és üzenetek, új események, átvezetők, stáblista */
(function (G) {
'use strict';
const D = G.DATA, m = (t, v, e, w) => ({ t, v, e, w });
/* st: [felirat, érték 0-5] */
D.CHAR = {
  gabor: { n: 'GY GÁBOR', t: 'A VETERÁN', q: 'Ő MÁR AKKOR IS ITT DOLGOZOTT, AMIKOR A KOVÁSZT MÉG FEL KELLETT TALÁLNI.', st: [['SEBESSÉG', 3], ['TÁMADÁS', 4], ['VÉDELEM', 5], ['TECHNOLÓGIA', 2]], sp: 'MEGOLDJUK OKOSBA', sd: '15 MP: MEGJAVÍT MINDENT, A MŰSZAKI HIBA NEM SEBZI', say: 'HAGYD MÁR, MAJD ÉN MEGCSINÁLOM!', pa: 'A MŰSZAKI HIBÁK FELEANNYIT SEBEZNEK', rel: 'GÁBOR ŐSI VILLÁSKULCSA', win: 'NA UGYE. RÉGEN IS ÍGY VOLT.', c: '#c4573a' },
  bnorbi: { n: 'B NORBI', t: 'A PROBLÉMAMEGOLDÓ', q: 'AHOL MÁS PROBLÉMÁT LÁT, OTT Ő MÁR HÁROM EMBERT FELHÍVOTT, HOGY OLDJÁK MEG.', st: [['SEBESSÉG', 4], ['TÁMADÁS', 4], ['VÉDELEM', 3], ['TELEFONÁLÁS', 5]], sp: 'TELEFONOS SEGÍTSÉG', sd: '15 MP: KÉT SEGÍTŐ HARCOL, GYŰJT ÉS FELADATOT VÉGEZ', say: 'VÁRJÁL, FELHÍVOK VALAKIT!', pa: 'A KÉPESSÉGE 30%-KAL GYORSABBAN TÖLT', rel: 'A VÉGTELEN TELEFONKÖNYV', win: 'MEGOLDÓDOTT. HÁROM HÍVÁS VOLT.', c: '#4a90a8' },
  nnorbi: { n: 'N NORBI', t: 'A HÁLÓZATI VEZETŐ', q: 'EGYETLEN TELEFONHÍVÁSSAL KÉPES EGY PROBLÉMÁBÓL NÉGY MÁSIKAT CSINÁLNI.', st: [['SEBESSÉG', 3], ['TÁMADÁS', 5], ['VÉDELEM', 4], ['DELEGÁLÁS', 5]], sp: 'DELEGÁLÁS', sd: '10 MP: AZ ELLENFELEK DOLGOZNAK, NEM TÁMADNAK', say: 'EZT AKKOR RÁD BÍZNÁM!', pa: 'A HATÁRIDŐKRE 30%-KAL TÖBB IDŐT KAP', rel: 'AZ ARANY AKTATÁSKA', win: 'SZÉP CSAPATMUNKA. KÖSZÖNÖM, HOGY MEGCSINÁLTÁTOK.', c: '#5a6ab0' },
  joci: { n: 'J JOCI', t: 'A HÁLÓZATTÁMOGATÁSI MENEDZSER', q: 'SENKI NEM TUDJA PONTOSAN, MI A MUNKAKÖRE. HA VALAMI NEM MŰKÖDIK, AZÉRT ŐT HÍVJÁK.', st: [['SEBESSÉG', 5], ['TÁMADÁS', 4], ['VÉDELEM', 3], ['TECHNOLÓGIA', 5], ['MAGÁNÉLET', 0]], sp: 'AUTOMATIZÁLÁS', sd: '15 MP: KITÖLTI A TÁBLÁZATOKAT, LEFAGYASZT, SOROZATLÖVÉS', say: 'ERRE INKÁBB ÍROK EGY PROGRAMOT.', pa: 'IMMUNIS AZ EXCELRE, DUPLA PONT AZ IT-FELADATÉRT. DE KÉTSZER ANNYIT CSÖRÖG A TELEFONJA', rel: 'A SZENT PENDRIVE', win: 'KÉSZ. JÖVŐ HÉTEN MÁR MAGÁTÓL FUT.', c: '#3f9a6a' },
  pek: { n: 'A PÉK', t: 'AZ EREDETI HŐS', q: 'Ő CSAK KENYERET SZERETETT VOLNA SÜTNI. MOST A NAV ELŐL MENEKÜL EGY KIFLIVEL A KEZÉBEN.', st: [['SEBESSÉG', 4], ['TÁMADÁS', 4], ['VÉDELEM', 4], ['SÜTÉS', 5]], sp: 'KEMENCEŐRÜLET', sd: '15 MP: LÁNGOLÓ KENYEREK, ROBBANÓ ZSEMLÉK, FORRÓ KIFLIK', say: 'MOST SÜLT KI!', pa: 'A PÉKÁRU KÉTSZER ANNYIT GYÓGYÍT', rel: 'AZ ELSŐ PÉKSAPKA', win: 'FRISS, ROPOGÓS GYŐZELEM!', c: '#d98a2b' }
};
D.CHK = ['pek', 'gabor', 'bnorbi', 'nnorbi', 'joci'];
/* karakterszintek: a megszerzett pont alapján; szintenként +5 életerő és +4% sebzés */
D.CXP = [0, 20000, 60000, 130000, 240000, 400000, 650000, 1000000];
D.MSG.push(m('MOST LÁTTAM AZ ÜZENETET.', -10, 0, 'GYŐR'), m('NEM VAGYOK BENT, KÉRDEZD A MÁSIKAT.', -15, 0, 'ÚJPEST'), m('A SÜTŐ MÁR TEGNAP SEM MŰKÖDÖTT.', -20, 0, 'OROSZLÁNY'), m('MA NEM KELL NAPI BESZÁMOLÓT ÍRNI.', 50, 0, 'KÖZPONT'), m('100%-OS LETT AZ ONIR.', 50, 0, 'ONIR'), m('JÓVÁHAGYTÁK A SZABADSÁGODAT.', 0, 'elet', 'HR'), m('A FŐNÖK SZABADSÁGON VAN.', 0, 'god', 'SUTTOGÁS'), m('OTP-TERMINÁL: KOMMUNIKÁCIÓS HIBA.', -20, 0, 'TERMINÁL'));
for (const x of D.MSG) { if (x.t === 'WIFIRŐL TÖLTÖTTEM KI.') x.t = 'WIFIRŐL TÖLTÖTTEM KI AZ ONIR-T.'; if (x.t === 'ELFELEJTETTEM KILÉPNI AZ R_KEEPERBŐL.') x.t = 'ELFELEJTETTEM KILÉPNI.'; if (x.t === 'NEM MŰKÖDIK AZ R_KEEPER.') x.t = 'R_KEEPER RENDSZERHIBA. MEGINT.'; }
/* a különleges pályák üzenetei: a két új zárópálya beszúrva */
D.LM[10] = [m('A 14-ES KAMERÁN LÁTTAM EGY MORZSÁT.', -10, ['higi', 1], 'LIPÓTI ELLENŐR'), m('A HACCP-LAPON KÉTFÉLE TOLL SZEREPEL.', -10, 0, 'LIPÓTI ELLENŐR'), m('KÉREK FOTÓT A KÁVÉGÉPRŐL!', 0, 'photo', 'LIPÓTI ELLENŐR')];
D.LM[11] = [m('VAN EGY PERCED?', -5, 'tri', 'BÁLINT'), m('ELŐBBRE HOZTUK A HATÁRIDŐT.', -15, ['hatarido', 1], 'BÁLINT'), m('EZT MÉG MA MEG KELLENE CSINÁLNI.', -15, 0, 'BÁLINT')];
/* üzletenként: [[kérdés, válasz]…], [[üzenet, életerő, hatás]…] */
const U = {
  u01: [[['MENNYI A KÁPOSZTA?', 'EZ PÉKSÉG, NÉNI.'], ['A HÉV ELMENT?', 'A SOR NEM.']], [['MOST ÉRKEZETT A HÉV. MINDENKI ÉHES.', -10, ['vasarlo', 2]], ['A KOFA ELVITTE AZ ÁRTÁBLÁT.', -10, ['kofa', 1]]]],
  u02: [[['EZ A KUPON MÉG JÓ?', '2019-BEN JÓ VOLT.'], ['MERRE VAN A MOSDÓ?', 'MINDENKI EZT KÉRDEZI.']], [['MEGÁLLT A MOZGÓLÉPCSŐ.', -5, 'halt'], ['HÁROM KUPON EGY KIFLIRE. ENGEDJEM?', -10, ['akcios', 1]]]],
  u03: [[['ITT MÁR A RÓMAIAK IS SÜTÖTTEK.', 'ÉS MÁR AKKOR IS SZÁRAZ VOLT.'], ['VISSZAHOZTAM.', 'EGY HARAPÁS HIÁNYZIK.']], [['UGYANAZ A VEVŐ. HARMADSZOR.', -15, ['vasarlo', 1]], ['KIÖNTÖTT A DUNA. A SOR MARADT.', -10, 'slow']]],
  u04: [[['EZ A PÓTLÓBUSZ?', 'EZ A PÓTLÓ PÓTLÓJA.'], ['JEGYEKET, BÉRLETEKET!', 'KIFLIT VEGYEN, NE JEGYET.']], [['LEÁLLT A METRÓ. MINDENKI NÁLUNK VÁR.', -15, ['vasarlo', 2]], ['ELLENŐR ÁLL A SORBAN.', -5, ['jegy', 1]]]],
  u05: [[['SIETEK, SIETEK!', 'A VILLAMOS IS.'], ['NÉGYES VAGY HATOS?', 'KAKAÓS VAGY TÚRÓS?']], [['HÉT ÓRA. MINDEN VILLAMOS EGYSZERRE JÖTT.', -20, ['vasarlo', 3]], ['ELFOGYOTT A POHÁR.', -10, 0], ['KIÜTÖTT A KÁVÉGÉP.', -10, ['kavegep', 1]]]],
  u06: [[['BEFÉREK?', 'HA KIFÚJJA A LEVEGŐT.'], ['HOL A RAKTÁR?', 'RAJTA ÁLL.']], [['MEGJÖTT AZ ÁRU. HOVÁ TEGYEM?', -15, ['dobozs', 1]], ['KETTEN VAGYUNK A PULT MÖGÖTT. BESZORULTUNK.', -10, 'slow']]],
  u07: [[['MIKOR JÖN A HETES?', 'EGYSZERRE HÁROM.'], ['EZ A SOR A BUSZÉ?', 'MÁR NEM TUDJUK.']], [['JÖTT HÁROM HETES. TELE.', -15, ['vasarlo', 3]], ['VALAKI A BUSZON HAGYTA A KASSZAKULCSOT.', -15, 0]]],
  u08: [[['NEM MŰKÖDIK A LIFT.', 'ITT NINCS IS LIFT.'], ['KÖZÖS KÖLTSÉG?', 'KÖZÖS KENYÉR.']], [['A HARMADIK EMELET SZERINT TÚL JÓ AZ ILLAT.', -10, ['iratr', 1]], ['LAKÓGYŰLÉS VAN AZ ÜZLETBEN.', -10, 'slow']]],
  u09: [[['EZ KÉZMŰVES?', 'KÉZZEL ADOM ODA.'], ['VAN ZABTEJES KIFLI?', 'VAN KIFLI. ÉS VAN ZABTEJ.']], [['AZ EGYIK CROISSANT FERDÉN NÉZ.', -10, 0], ['BEÍRTAK MINKET A KERÜLETI CSOPORTBA.', -15, ['uzenet', 2]]]],
  u10: [[['MIKOR NYITJÁK MEG AZ UTAT?', 'MELYIKET?'], ['ERRE VAN A KERÜLŐ?', 'A KERÜLŐ IS KERÜL.']], [['AZ ÁRUSZÁLLÍTÓ MOST KERÜL. ESZTERGOM FELÉ.', -20, 0], ['LEZÁRTÁK A BEJÁRATOT IS.', -10, 'halt']]],
  u11: [[['NYITVA VANNAK?', 'AZ ÉJSZAKA IGEN.'], ['LÁTTA A FANTOMOT?', 'FIZETETT IS. APRÓVAL.']], [['KIMENT AZ UTCAI VILÁGÍTÁS.', -5, 'dark'], ['VALAKI KOPOG A RAKTÁRBÓL. BELÜLRŐL.', -10, ['patkany', 2]]]],
  u12: [[['HÁNY-HÁNY?', 'NEGYVEN POGÁCSA NULLA.'], ['HAJRÁ GYŐR!', 'HAJRÁ PULT!']], [['HOSSZABBÍTÁS LESZ. A POGÁCSÁNAK IS KELLENE.', -15, ['reszeg', 1]], ['A LELÁTÓ EGYSZERRE ÉHEZETT MEG.', -15, ['vasarlo', 2]]]],
  u13: [[['VÉGE A FILMNEK.', 'KEZDŐDIK A SOR.'], ['HOL PARKOLTAM?', 'MÍNUSZ KETTŐN. TALÁN.']], [['MOST LETT VÉGE A HAROMÓRÁS FILMNEK.', -15, ['vasarlo', 3]], ['ELAKADT A LIFT. A KENYÉRREL.', -10, 'halt']]],
  u14: [[['JÓ REGGELT!', 'MÉG ÉJSZAKA VAN.'], ['A SZOKÁSOSAT.', 'AZ KI KICSODA?']], [['NEGYED ÖT VAN, ÉS MÁR ÁLL A SOR. EGY FŐ.', -10, 0], ['ELALUDT A NYITÓS A PADON.', -20, 0]]],
  u15: [[['EZ MÁR AKCIÓS?', 'MAJD HOLNAP NEM LESZ.'], ['HOL A SÁRGA CÍMKE?', 'ELVITTÉK. AKCIÓS VOLT.']], [['RÁLÉPTEK A 25%-OS MATRICÁRA.', -10, ['akcios', 2]], ['ELFOGYOTT AZ AKCIÓ AZ AKCIÓ ELŐTT.', -10, 0]]],
  u16: [[['ONE KIFLI, PLEASE!', 'EGY KIFLI, KÉREM.'], ['IS THIS VIENNA?', 'MAJDNEM.']], [['MEGÉRKEZETT EGY CSOPORT. NEGYVENKETTEN.', -15, ['vasarlo', 2]], ['LEFOTÓZTÁK A KENYERET. VAKUVAL.', -5, 'slow']]],
  u17: [[['MIKOR VAN A VIZSGA?', 'TEGNAP VOLT.'], ['DUPLA PRESSZÓT.', 'MÁSIK DUPLÁBA?']], [['VIZSGAIDŐSZAK. ELFOGYOTT A KÁVÉ.', -20, ['kavegep', 1]], ['LEHET DIÁKIGAZOLVÁNNYAL FIZETNI?', -10, 0]]],
  u18: [[['EZ HÁZI?', 'ENNÉL HÁZIBB CSAK A HÁZ.'], ['ENGED BELŐLE?', 'A KENYÉR NEM ENGED.']], [['AZ ŐSTERMELŐ CSERÉLNE: KENYÉR A TÖKÉRT.', -10, ['kofa', 1]], ['EGY TYÚK VAN A PULTON.', -10, ['galamb', 2]]]],
  u19: [[['NE ETESSE A GALAMBOT!', 'Ő ETET ENGEM.'], ['SZÉP TÉR.', 'HÁROMSZÖG. MÉRTÉK.']], [['GALAMB FÉSZKEL A CÉGTÁBLÁN.', -10, ['galamb', 3]], ['A SZÖKŐKÚT ELÉRTE A TERASZT.', -5, 'slow']]],
  u20: [[['FELSÉGES EZ A POGÁCSA.', 'KÉRI A SZÁMLÁT IS?'], ['UTAT!', 'A SOR VÉGE OTT VAN, FELSÉG.']], [['A FELSÉG VISSZAKÜLDTE A LEVEST. NEM IS ÁRULUNK.', -15, 0], ['TESTŐRÖK ÁLLNAK A PULTNÁL.', -10, ['kozter', 1]]]],
  u21: [[['KI DOLGOZOTT KEDDEN?', 'AZ ÍV SZERINT MINDENKI.'], ['HOL ÍRJAM ALÁ?', 'MÁR ALÁÍRTAD.']], [['AZ ÍVEN MÁR A JÖVŐ HÉT IS KÉSZ.', -15, ['iratr', 1]], ['VALAKI HATVANÓRÁS NAPOT ÍRT BE.', -15, 0]]],
  u22: [[['MA IS NYITVA?', 'SAJNOS.'], ['MIÉRT ÉG FÉL VILÁGÍTÁS?', 'A MÁSIK FELE SZABIN VAN.']], [['MA NEM TUDOK BEMENNI, BOCSI.', -20, 'tri'], ['KÉREM A VEZETŐT A NÉGYES KASSZÁHOZ!', -10, ['hangos', 1]]]],
  u23: [[['MIKOR LESZ KÉSZ?', 'HOLNAP. EZ A HOLNAP NEM.'], ['EZ A FAL FERDE.', 'A TÖBBI IS, AKKOR EGYENES.']], [['ELTŰNT A SZERELŐ. A LÉTRA IS.', -15, 0], ['MOST DERÜLT KI, HOGY NINCS ÁRAM.', -10, 'dark'], ['HIÁNYZIK EGY KÁBEL.', -10, ['kabel', 2]]]],
  u24: [[['ELMENT?', 'MOST FORDULT KI.'], ['HATOS KOCSIÁLLÁS?', 'AZ A PÉKSÉG.']], [['MINDENKI EGYSZERRE SZÁLLT LE.', -15, ['csomagos', 2]], ['A SOFŐR KIFLIT KÉR. DUDÁVAL.', -10, ['vasarlo', 1]]]],
  u25: [[['WAS KOSTET DAS?', 'OLCSÓ. JÖHET.'], ['SCHÖN!', 'ROPOGÓS IS.']], [['SZÁZEURÓSSAL FIZET EGY ZSEMLÉT.', -20, 0], ['BUSZ JÖTT KISMARTONBÓL.', -15, ['strando', 2]]]],
  u26: [[['FÁJ A FOGA?', 'MIÓTA HÁROM RENDELŐ VAN ITT.'], ['MENNYI AZ EURÓ?', 'MOST? VAGY MOST?']], [['ELSZÁLLT AZ ÁRFOLYAM. A BLOKK IS.', -15, 0], ['KIFLIVEL PRÓBÁLTÁK KI AZ ÚJ FOGÁT.', -10, ['fagyi', 1]]]],
  u27: [[['MENNYI FÉR BELE?', 'MÉG KETTŐ. MÉG KETTŐ.'], ['ÁTVISZI A HATÁRON?', 'KENYÉRBEN UTAZOM.']], [['EGY VEVŐ ELVITTE A MAI ÖSSZES KENYERET.', -25, 0], ['BEÁLLTAK A RAKODÓRA NÉGY KOMBIVAL.', -10, ['csomagos', 2]]]],
  u28: [[['JÓ REGGELT!', 'NEKEM MOST ESTE VAN.'], ['KI TAKARÍTOTT?', 'A MÁSIK MŰSZAK. SZERINTÜK MI.']], [['AZT HITTEM, A MÁSIK MŰSZAK MEGCSINÁLTA.', -15, 0], ['TÚLMELEGEDETT A SÜTŐ.', -15, ['suto', 1]]]],
  u29: [[['EZ MI EGY NAGY ÁRNYÉK?', 'NE NÉZZEN FEL.'], ['FÚJ A SZÉL.', 'VISZI A TÁBLÁT IS.']], [['A SZÉL ELVITTE A NAPERNYŐT. KETTŐT.', -10, 'wind'], ['VALAMI NAGY LANDOLT A TETŐN.', -10, ['siraly', 2]]]],
  u30: [[['MIÓTA ÁLL A SOR?', 'AZ AUTÓKÉ VAGY A MIÉNK?'], ['GYALOG GYORSABB.', 'ÚSZVA IS.']], [['AZ ÁRU KÉT KILOMÉTERRE VAN. KÉT ÓRÁJA.', -20, 0], ['BEÁLLT A TIZENEGYES IS.', -10, ['auto', 1]]]],
  u31: [[['VAN EGY SZÁZASA?', 'A KOCSIBAN HAGYTAM.'], ['MIÉRT NYIKOROG?', 'MERT ÉN VÁLASZTOTTAM.']], [['ELGURULT TIZENHAT KOCSI. EGYÜTT.', -15, ['kosarg', 3]], ['BESZORULT EGY KOCSI A PULTBA.', -10, 'halt']]],
  u32: [[['KÉSIK A VONAT?', 'AKKOR MÉG EGY KÁVÉT!'], ['GYORSAN!', 'ENNÉL CSAK A VONAT LASSABB.']], [['5:12. MINDENKI EGYSZERRE KÉR KÁVÉT.', -20, ['vasarlo', 3]], ['PÓTLÓBUSZ JÖN VONAT HELYETT.', -10, 0]]],
  u33: [[['NYITVA A HÍD?', 'A FELE.'], ['HONNAN JÖTT?', 'A SZIGETRŐL. TEGNAP.']], [['A KOMP ELVITTE A KENYÉRSZÁLLÍTÓT.', -20, 0], ['SIRÁLYOK SZÁLLTÁK MEG A TERASZT.', -10, ['siraly', 3]]]],
  u34: [[['VAN LÁNGOS?', 'VAN POGÁCSA.'], ['HOL A STRAND?', 'A TÖRÖLKÖZŐK ALATT.']], [['MEGOLVADT A KRÉMES. A DOBOZA IS.', -10, ['fagyi', 1]], ['A LÁNGOSOS ÁTÜZENT. KÉT ÜZENET. OLAJOS.', -15, ['strando', 1]], ['NEGYVENKÉT FOK VAN A KONYHÁBAN.', -15, 'slow']]]
};
D.LU = {}; const L4 = G.L4 || []; for (const k in U) { D.TALK[k] = U[k][0]; const l = L4[+k.slice(1) - 1]; D.LU[k] = U[k][1].map(a => m(a[0], a[1], a[2] || 0, l ? l.n.slice(0, 22) : '')); }
D.TALK.nyugati.push(['JEGYEKET, BÉRLETEKET!', 'CSAK KIFLIM VAN.']);
D.TALK.dec.push(['TAVALY ILYENKOR MÉG VOLT!', 'TAVALY MÉG ÉN IS VOLTAM.'], ['NEM BAJ, HA MÉG MELEG!', 'A SOR IS FORRÓ.']);
D.TALK.ellk = [['LÁTOD MAGAD A KAMERÁN?', 'MIND A HARMINCNÉGYEN.'], ['MI EZ A PIROS PONT?', 'TE VAGY.']]; D.TALK.targy = [['EZ MÉG A HÉTFŐI?', 'EZ MÁR A KÖVETKEZŐ HÉTFŐI.'], ['VAN EGY PERCED?', 'AZ ELŐZŐ IS NEGYVEN VOLT.']];
/* átvezetők */
const S = D.SC;
S.balint.splice(1, 1, { k: 'gepel', w: 'BÁLINT', t: 120, bolt: 1 }, { k: 'chat', w: 'BÁLINT', s: ['VAN EGY PERCED?'], t: 120, bolt: 1 });
S.la3 = S.la3.slice(0, 2).concat([{ k: 'sotet', t: 180 }, { k: 'gepel', w: 'LIPÓTI ELLENŐR', t: 130 }, { k: 'terd', t: 140 }]);
S.balint3[0].s = ['TELJESÍTETTED', 'AZ ÖSSZES FELADATOT!'];
S.haza = [{ k: 'felirat', s: ['VÉGRE HAZAÉRSZ.', 'LEVESZED A MUNKARUHÁDAT.'], t: 150 }, { k: 'alvas', t: 200 }, { k: 'sotet', t: 70 }, { k: 'csorog', w: 'LOS', t: 120 }, { k: 'chat', w: 'LOS', s: ['A NAPI VEZETŐI BESZÁMOLÓD MÉG NINCS RÖGZÍTVE.'], t: 180 }, { k: 'portal', t: 170 }];
S.vege = [{ k: 'sotet', t: 180 }, { k: 'ora', s: 'HÉTFŐ - 04:32', t: 140 }, { k: 'chat', w: 'ISMERETLEN SZÁM', s: ['SZIA, BOCSI, HOGY ILYEN KORÁN ÍROK,', 'DE NEM TUDOM KINYITNI A BOLTOT.'], t: 220 }, { k: 'chat', w: 'ISMERETLEN SZÁM', s: ['SZIA, BOCSI, HOGY ILYEN KORÁN ÍROK,', 'DE NEM TUDOM KINYITNI A BOLTOT.', 'AMÚGY A MÁSIK LÁNY SEM JÖN.'], t: 200 }, { k: 'nagy', a: 'NEW GAME+', s: ['ÚJ NEHÉZSÉG FELOLDVA: PRÓBAIDŐ UTÁN', 'A KÉPESSÉGEID ÉS A FEGYVEREID MEGMARADNAK.'], t: 260 }];
D.UT[9] = 'A HÉTFŐI ÉRTEKEZLET TÚLÉLVE. VALAKI GÉPEL...'; D.UT[10] = 'ELLENŐRZÉS: 100%. BÁLINT VÁR A TÁRGYALÓBAN.'; D.UT[11] = '';
D.UZ = ['IRÁNY A KÖVETKEZŐ ÜZLET!', 'KIFLI ÁTADVA, KULCS LEADVA. TOVÁBB!', 'CSÖRÖG A TELEFON. A KÖVETKEZŐ BOLT AZ.', 'EZ RENDBEN. MÁR CSAK A TÖBBI VAN HÁTRA.', 'KÁVÉ, KORMÁNY, KÖVETKEZŐ.', 'A NAVIGÁCIÓ SZERINT 40 PERC. A FŐNÖK SZERINT 10.'];
D.STAB = [['RENDEZTE', ['A HÉTFŐ REGGEL']], ['FŐSZEREPBEN', ['A PÉK', 'GY GÁBOR', 'B NORBI', 'N NORBI', 'J JOCI']], ['A HÁLÓZAT RÉMÁLMA', ['LIPÓTI ELLENŐR']], ['A HATÁRIDŐK URA', ['BÁLINT']], ['KÜLÖNLEGES HIBAÜZENETEK', ['LOS']], ['HELYSZÍNEK', ['34 ÜZLET', '6 KLASSZIKUS PÁLYA', '13 KÜLÖNLEGES PÁLYA']], ['LÁTVÁNYPÉK', ['A KOVÁSZ']], ['ZENE', ['EGY 8 BITES SÜTŐ']], ['HANGOK', ['37 MEGVÁLASZOLATLAN HÍVÁS']], ['SZABADSÁGOLÁS', ['ELUTASÍTVA']], ['A FORGATÁS SORÁN', ['EGYETLEN GALAMB SEM', 'KAPOTT ELÉG MORZSÁT.']], ['KÖSZÖNJÜK', ['MINDENKINEK,', 'AKI MA IS BEJÖTT.']]];
D.VEG = ['MINDEN ÜZLET RENDBEN.', 'MINDEN TÁBLÁZAT NAPRAKÉSZ.', 'MINDEN FELADAT TELJESÍTVE.', 'ONIR: 100%', 'LELTÁRHIÁNY: 0 FT'];
/* fegyverek: ritkaság és leírás */
D.WS.push('ROBBAN, SZELETEKRE HULLIK', 'LEFAGYASZTJA AZ ELLENFELET'); D.WR = [['ALAP', '#c79a6a'], ['GYAKORI', '#9ad84a'], ['RITKA', '#6ab0ff'], ['EPIKUS', '#c86aff'], ['RITKA', '#6ab0ff'], ['GYAKORI', '#9ad84a'], ['EPIKUS', '#c86aff'], ['LEGENDÁS', '#ffd84a'], ['EPIKUS', '#c86aff'], ['EPIKUS', '#c86aff']];
D.ACH.push(['bolt1', 'ELSŐ NYITÁS', 'EGY ÜZLET TELJESÍTVE'], ['bolt17', 'FÉL HÁLÓZAT', '17 ÜZLET TELJESÍTVE'], ['bolt34', 'A TELJES HÁLÓZAT', 'MIND A 34 ÜZLET RENDBEN'], ['ertek', 'TOVÁBBÍTVA', 'MIND AZ ÖT EREKLYE MEGVAN'], ['kombi', 'KOMBÓTÁMADÁS', 'KÉT FEGYVERHATÁS EGYSZERRE'], ['norbix', 'TÜKÖR A TÁRGYALÓBAN', 'N NORBIVAL LEGYŐZTED N NORBIT']);
/* térkép: különleges helyszínek és régiók */
D.CITY = [['LIPÓT', 92, 60], ['GYŐR', 118, 78], ['BÉKÁSMEGYER', 214, 74], ['ALULJÁRÓ', 226, 96], ['SZOMBATHELY', 44, 116], ['SOPRON', 50, 78], ['BALATONFÜRED', 142, 128], ['KÖNYVELÉS', 186, 128], ['DECEMBER 23.', 240, 62], ['KÖZPONT', 262, 110], ['ELLENŐRZÉS', 284, 84], ['TÁRGYALÓ', 290, 124], ['OTTHON', 252, 150]];
D.REGC = { 'BUDAPEST': [214, 82], 'GYŐR': [118, 72], 'SZOMBATHELY': [50, 116], 'SOPRON': [44, 72], 'MOSONMAGYARÓVÁR': [84, 48], 'TOVÁBBI ÜZLETEK': [160, 92], 'KÜLÖNLEGES': [176, 96] };
D.PIN = { 28: [150, 84], 29: [164, 74], 30: [206, 62], 31: [232, 70], 32: [226, 54], 33: [204, 46], 34: [142, 128] };
})(typeof window !== 'undefined' ? window : globalThis);
