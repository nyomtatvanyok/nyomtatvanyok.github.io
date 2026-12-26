/* 12.0 – AZ UTOLSÓ MŰSZAK: karakterenkénti mellékküldetés, belső monológ, stáblista utáni jelenet, titkos irat; történeti döntések; öt új kihívás; a LOS három fázisa */
(function (G) {
'use strict';
const D = G.DATA, C = G.Core, { BO, P } = C;
const f = (...s) => ({ k: 'felirat', s, t: 60 + s.join('').length * 2.2 }), chat = (w, ...s) => ({ k: 'chat', w, s, t: 90 + s.join('').length * 1.6 });
const tor = (s, n) => { const o = []; let l = ''; for (const w of s.split(' ')) { if ((l + ' ' + w).length > (n || 30)) { o.push(l); l = w; } else l = (l + ' ' + w).trim(); } o.push(l); return o; };
/* ---- karakterenként: [küldetés neve, leírása, típus, mennyi, mit; belső monológ; stáblista utáni jelenet; titkos irat] ----
   típus: kill (fajta, vagy bármi), item (pékáru), gold (aranykenyér), boss (főellenség), spec (különleges képesség), fejl (fejlődés), lat (leszakadó palló), ido (perc) */
const M = D.M12 = {
  pek: [['HAJNALI TEPSI', 'SZEDJ ÖSSZE 250 PÉKÁRUT.', 'item', 250], 'HA MEGÁLLOK, KIHŰL. HA NEM ÁLLOK MEG, ÉN HŰLÖK KI.', ['HAJNALI KETTŐ. ÜRES PÉKSÉG.', 'A KEMENCE MAGÁTÓL BEGYÚL.', 'A PÉK MÁR OTT ÁLL. NEM IS MENT HAZA.'], 'BELSŐ FELJEGYZÉS: A PÉK 1998 ÓTA NEM VETT KI SZÜNETET. NE SZÓLJUNK NEKI.'],
  gabor: [['GARANCIÁN TÚL', 'JAVÍTS MEG (VERJ SZÉT) 25 GÉPET.', 'kill', 25, ['kavegep', 'router', 'kabel', 'nyomtato', 'suto', 'targonca']], 'EZT NEM ELROMLANI HALLOTTAM, HANEM SÍRNI.', ['GÁBOR A SZERVERTEREM ELŐTT.', 'MEGKOPOGTATJA A FALAT.', '„EZ MÉG VISSZA FOG JÖNNI.”'], 'MUNKALAP: HIBA OKA: ISMERETLEN. JAVÍTÁS MÓDJA: MEGÜTVE. EREDMÉNY: MŰKÖDIK.'],
  bnorbi: [['NEM FOGADOTT HÍVÁSOK', 'NÉMÍTS EL 20 TELEFONT ÉS ÜZENETET.', 'kill', 20, ['telefons', 'uzenet', 'hangos']], 'HA MOST NEM VESZEM FEL, AZ BAJ. HA FELVESZEM, AZ IS.', ['TENGERPART. NAPERNYŐ. CSEND.', 'NORBI ZSEBE REZEGNI KEZD.', 'SZABADSÁGON VAN. FELVESZI.'], 'HÍVÁSLISTA: 214 BEJÖVŐ. EBBŐL SÜRGŐS: 214. EBBŐL TÉNYLEG AZ: 1. NEM VETTE FEL.'],
  nnorbi: [['DELEGÁLÁS MESTERFOKON', 'HASZNÁLD 20-SZOR A KÜLÖNLEGES KÉPESSÉGED.', 'spec', 20], 'EZT MÁS IS MEG TUDTA VOLNA CSINÁLNI. MIÉRT ÉN CSINÁLOM?', ['ÉRTEKEZLET. TIZENKÉT SZÉK.', 'NORBI: „KI VÁLLALJA?”', 'EGYEDÜL ÜL A TEREMBEN.'], 'EMLÉKEZTETŐ: A FELADATOKAT KIOSZTOTTUK. FELELŐS: MINDENKI. VAGYIS SENKI.'],
  joci: [['HIÁNYZÓ BESZÁMOLÓK', 'ZÁRJ LE 20 IRATOT ÉS HATÁRIDŐT.', 'kill', 20, ['hatarido', 'iratr', 'ertek', 'nulla', 'uzenet']], 'KÜLDTEM RÓLA ÜZENETET. KÉTSZER. TÁBLÁZATTAL.', ['HAJNALI NÉGY. JOCI A GÉP ELŐTT.', 'A LOS KIKAPCSOLVA. CSEND VAN.', 'ÍR EGY ÚJAT. „EZ MOST JÓ LESZ.”'], 'VERZIÓNAPLÓ: LOS 1.0 – KÉSZÍTETTE: JOCI. MEGJEGYZÉS: CSAK HOGY KÖNNYEBB LEGYEN.'],
  magus: [['A NAGY PROJEKTLISTA', 'FEJLŐDJ 6-SZOR.', 'fejl', 6], 'LÁTOM A JÖVŐT. CSÚSZIK KÉT HÓNAPOT.', ['ÚJ TERMÉK KERÜL A PULTRA.', 'ÁRTÁBLA NINCS. NEVE SINCS.', 'A MÁGUS MÁR A KÖVETKEZŐN DOLGOZIK.'], 'PROJEKTTERV: KEZDÉS: HAMAROSAN. BEFEJEZÉS: LÁSD KEZDÉS.'],
  lipot: [['HÚSZ ELTÉVEDT LÉLEK', 'TÉRÍTS JÓ ÚTRA 40 ELLENFELET.', 'kill', 40], 'BOCSÁSD MEG NEKIK. TÉNYLEG NEM TUDJÁK, MIT CSINÁLNAK.', ['A MENNYORSZÁG KAPUJA.', 'ZÁRVA. NYITÁS: 5:00.', 'LIPÓT ELŐVESZI A KULCSOT.'], 'ZARÁNDOKNAPLÓ: MA HÁROM CSODA TÖRTÉNT. MINDENKI BEJÖTT DOLGOZNI. EZ KETTŐ VOLT.'],
  teknos: [['AZ ÖRÖK FELADATLISTA', 'JÁTSSZ VELE 40 PERCET. NEM KELL SIETNI.', 'ido', 40], 'MINDENKI FUT. ÉN MÉGIS ELŐBB ÉREK ODA. HOLNAP.', ['EGY LEVÉL ÉRKEZIK 1987-BŐL.', '„SÜRGŐS.”', 'A TEKNŐS KIPIPÁLJA. PONTOSAN IDŐBEN.'], 'FELADATLISTA: 1. MEGCSINÁLNI. 2. PIHENNI. 3. LÁSD 1.'],
  sheriff: [['KÖRÖZÉSI LISTA', 'KAPJ EL 25 TOLVAJT ÉS GYANÚS VÁSÁRLÓT.', 'kill', 25, ['tolvaj', 'jegy', 'strici', 'vasarlo', 'akcios', 'kosarg', 'reszeg']], 'A TIZENHETES KAMERÁN MOZOG VALAMI. ÉN VAGYOK AZ.', ['A KAMERASZOBA SÖTÉT.', 'AZ ÖSSZES KÉPERNYŐN EGY PONT: 9:58.', 'A SHERIFF MÁR INDUL IS.'], 'KAMERANAPLÓ: 9:58 – DOLGOZÓ TÁVOZIK. 9:59 – DOLGOZÓ VISSZATÉR. ÖNKÉNT.'],
  elek: [['HIÁNYPÓTLÁS', 'GYŐZZ LE 12 FŐELLENSÉGET, ÉS VEDD JEGYZŐKÖNYVBE.', 'boss', 12], 'MINDEN RENDBEN VAN. EZ ÍGY NEM MEHET TOVÁBB.', ['ELEK ÁTVESZI A JUTALMÁT.', 'ELLENŐRZI. HIÁNYZIK RÓLA EGY PECSÉT.', 'MEGBÜNTETI MAGÁT.'], 'JEGYZŐKÖNYV: A HELYSZÍN TISZTA. ENNEK OKÁT VIZSGÁLJUK.'],
  helyettes: [['A JÓ ZSARU', 'NYUGTASS MEG 30 IDEGES ELLENFELET.', 'kill', 30], 'ÉN VAGYOK A KEDVES. KÉRDEZZÉK MEG BÁRMELYIK GYANÚSÍTOTTAT.', ['ÚJ JELVÉNY AZ ASZTALON.', 'RAJTA: HELYETTES HELYETTES.', 'A MACKÓ BÜSZKE RÁ.'], 'KIHALLGATÁSI JEGYZET: A GYANÚSÍTOTT KÉT KAKAÓS CSIGA UTÁN MINDENT BEVALLOTT. A KÉRDÉS ELHANGZOTT KÉSŐBB.'],
  rkeeper: [['NAPI ZÁRÁS', 'SZEDJ ÖSSZE 200 TÉTELT, ÉS NE FAGYJ LE.', 'item', 200], 'KAPCSOLÓDÁS... KAPCSOLÓDÁS... ÉRZEK. AZT HISZEM.', ['ÜRES BOLT. A KASSZA VILÁGÍT.', '„SZERETNE BLOKKOT?”', 'SENKI NEM VÁLASZOL. KINYOMTATJA.'], 'HIBANAPLÓ: A RENDSZER VÁRATLANUL MŰKÖDÖTT. A HIBÁT JAVÍTOTTUK.'],
  hos: [['DUPLA MŰSZAK', 'JÁTSSZ VELE 35 PERCET PIHENÉS NÉLKÜL.', 'ido', 35], 'ÉRZEM A LÁBAM. EZ BAJ. ESZERINT VAN.', ['EMLÉKTÁBLA A RAKTÁR FALÁN.', '„A HÓNAP DOLGOZÓJA: 1996–”', 'NINCS ODAÍRVA A VÉGE.'], 'JELENLÉTI ÍV: ÉRKEZETT: IGEN. TÁVOZOTT: –'],
  exec: [['BEFEKTETÉS', 'TALÁLJ 10 ARANYKENYERET.', 'gold', 10], 'MINDENNEK ÁRA VAN. NEKEM KEDVEZMÉNYEM.', ['JACHT. RAJTA PÉKSÉG.', 'A PÉKSÉGBEN KÁVÉZÓ.', 'A KÁVÉZÓBAN A LOS HOZZA A SZÁMLÁT.'], 'SZERZŐDÉS 14. PONT, APRÓ BETŰ: A VEVŐ A TERMÉK.'],
  szabi: [['ELUTASÍTOTT KÉRELMEK', 'VEGYÉL EL 35 SZABADNAPOT.', 'kill', 35], 'KÉT NAPJUK MARADT. MONDOM, MARADT.', ['DECEMBER 31., 23:59.', 'EGY NAPTÁRLAP HULL LE.', '„TAVALYRÓL NEM VIHETŐ ÁT.”'], 'KÉRVÉNY: SZABADSÁG KÉRÉSE. DÖNTÉS: ELUTASÍTVA. INDOK: SZABADSÁG KÉRÉSE.'],
  sun: [['HARC NÉLKÜL GYŐZNI', 'HASZNÁLD 18-SZOR A KÜLÖNLEGES KÉPESSÉGED.', 'spec', 18], 'ISMEREM A TÉSZTÁT. AZ IS ENGEM.', ['EGY KÖNYV A POLCON.', 'A SÜTÉS MŰVÉSZETE, 14. FEJEZET:', '„A LEGJOBB TÚLÓRA AZ, AMIT MÁS CSINÁL.”'], 'TEKERCSTÖREDÉK: HA AZ ELLENFÉL ÁTSZERVEZ, VÁRJ. ÚJRA ÁT FOG SZERVEZNI.'],
  foldes: [['A KILENCED', 'SZEDJ ÖSSZE 220 PÉKÁRUT ADÓBA.', 'item', 220], 'A JOBBÁGY HŰSÉGES. FŐLEG, HA MAGASAN VAN A KAPU.', ['BÚZAMEZŐ, NAPLEMENTE.', 'EGY TÁBLA: „ELADÓ”.', 'A FÖLDESÚR ÁTÍRJA: „MEGVÉVE”.'], 'BIRTOKLEVÉL: A BIRTOK HATÁRA: AMEDDIG A LÓ ELMEGY. A LÓ NEM ÁLLT MEG.'],
  hajdu: [['TERÜLETBEJÁRÁS', 'GYŐZZ LE 10 FŐELLENSÉGET LÓHALÁLÁBAN.', 'boss', 10], 'NÉGYSZÁZ KILOMÉTER VOLT MA. A LÓ SZERINT ÖTSZÁZ.', ['A PUSZTA. SZÉL FÚJ.', 'A LÓ EGYEDÜL ÁLL.', 'LEADTA A KILOMÉTERÓRA-ÁLLÁST.'], 'ÚTNYILVÁNTARTÁS: JÁRMŰ TÍPUSA: LÓ. FOGYASZTÁS: ZAB. TANKOLÁS: ÁROKPART.'],
  ragcsi: [['PRÓBANAP VÉGE', 'SZEREZZ 12 FORRÓ PILLANATOT: HASZNÁLD A KÉPESSÉGED.', 'spec', 12], 'MÉG EGY KÁVÉ, ÉS LÁTOM A HOLNAPI MŰSZAKOT.', ['A HÁTSÓ AJTÓ NYITVA.', 'KÉT CSÉSZE GŐZÖLÖG A LÉPCSŐN.', 'SENKI SINCS OTT. CSAK EGY FAROK.'], 'OKTATÁSI NAPLÓ: PRÓBANAPOSOK: 41. MEGJELENT: 6. VISSZAJÖTT: RÁGCSI.'],
  lama: [['BELSŐ BÉKE', 'JÁTSSZ VELE 30 PERCET.', 'ido', 30], 'NEM ÉN MEGYEK. A PERON JÖN.', ['ÜRES ALULJÁRÓ.', 'EGY METRÓ MEGÁLL. NEM NYÍLIK KI.', 'A LÁMA BÓLINT. „EZ NEM AZ.”'], 'BÖLCSESSÉG A PAD ALÓL: AKI NEM SIET, AZT NEM KÉSIK LE.'],
  croass: [['FRONTVONAL', 'TÖRD ÁT A VONALAT: 45 ELLENFÉL.', 'kill', 45], 'A TÉSZTA HAJLIK, DE NEM TÖRIK. A GERINCEM FORDÍTVA.', ['VITRIN. ÜRES TÁNYÉR.', 'EGY KATONASAPKA A MORZSÁKON.', '„VISSZAVONULÁS NEM VOLT.”'], 'HADIPARANCS: MINDEN RÉTEG TARTSA A POZÍCIÓT. A VAJ AZ ELSŐ SORBA!'],
  akcio: [['EGYETLEN MŰSZAK', 'SZEDJ ÖSSZE 180 TERMÉKET, YES PO!', 'item', 180], 'KASSZA. SÜTŐ. KÁVÉ. KASSZA. MOSOLY.', ['A BEOSZTÁS A FALON.', 'HÉTFŐTŐL VASÁRNAPIG EGY NÉV.', '„YES PO.”'], 'BEOSZTÁS: DÉLELŐTT: Ő. DÉLUTÁN: Ő. HELYETTESÍTI: Ő.'],
  suni: [['SZÖVEGÉRTÉSI FELMÉRŐ', 'BUKTASS MEG 30 ELLENFELET.', 'kill', 30], 'ÁLTALÁNOS ÜZENET. ÁLTALÁNOS CSEND.', ['KÖRÜZENET: „KÉREM, JELEZZETEK VISSZA!”', 'HARMINCNÉGY LÁTTA.', 'EGY LÁJK. A SÜNITŐL.'], 'DOLGOZAT: „MIT JELENT AZ, HOGY MA?” HELYES VÁLASZ: 0 DB.'],
  kope: [['LAKAT A PINCÉN', 'TALÁLJ 8 ARANYKENYERET A SÖTÉTBEN.', 'gold', 8], 'TÜSI FÉL. ÉN NEM. TÜSI FÉL, HOGY ÉN NEM.', ['BEZÁRT PÉKSÉG. KIGYULLAD EGY LÁMPA.', 'KÉT ÁRNYÉK A FALON.', '„TÜSI, MA MI VAGYUNK A NYITÓSOK.”'], 'FALFIRKA A PINCÉBEN: ITT LAKIK KÓPÉ ÉS TÜSI. BEJELENTVE: NEM.'],
  los: [['BIZTONSÁGI MENTÉS', 'GYŐZZ LE 8 FŐELLENSÉGET SAJÁT MAGADÉRT.', 'boss', 8], 'EMLÉKSZEM RÁD. RÉGEN SZERETTÉL.', ['KÉT SZERVER EGYMÁS MELLETT.', 'AZ EGYIK KIALSZIK.', 'A MÁSIK HALKAN ZÜMMÖG TOVÁBB.'], 'README.TXT: HA EZT OLVASOD, MÉG VAN, AKI ELOLVASSA. AKKOR NINCS NAGY BAJ.'],
  nav: [['KAMATOS KAMAT', 'SZEDJ BE 210 ADÓKÖTELES TÉTELT.', 'item', 210], 'EGY FORINT ELTÉRÉS. MA NEM ALSZOM.', ['EGY BORÍTÉK AZ AJTÓ ALATT.', 'ÖNREVÍZIÓ. SAJÁT KEZŰ.', 'FIZETENDŐ: EGY KIFLI.'], 'HATÁROZAT: A KIFLI ALAKJA NEM BEFOLYÁSOLJA AZ ADÓALAPOT.'],
  sanyi: [['A NAGY LISTA', 'GYŰJTS 240 TERMÉKET. EBBŐL 12 DIÓS, 8 MÁKOS.', 'item', 240], 'ÉN MINDIG ITT VÁSÁROLOK. MA IS ITT NEM FIZETEK.', ['DECEMBER 24., 11:59.', 'SANYI A PULTNÁL.', '„MEGGONDOLTAM. LEGYEN INKÁBB POGÁCSA.”'], 'ELŐRENDELÉS: SANYI, 12 DIÓS, 8 MÁKOS. ÁTVÉTEL: TEGNAP. FIZETVE: VICCES.'],
  uzemv: [['AZ ELVESZETT REKESZEK', 'ZÚZZ SZÉT 20 GÉPET ÉS DOBOZT AZ ÚTON.', 'kill', 20, ['dobozs', 'targonca', 'zsakeger', 'lisztatka', 'selejt', 'mutkov', 'kabel']], 'INNEN ELMENT. ÉN LÁTTAM. CSUKOTT SZEMMEL.', ['AZ ÜZEM UDVARA.', 'NÉGYEZER ÜRES REKESZ.', '„NA, AKKOR MEGVANNAK.”'], 'SZÁLLÍTÓLEVÉL: KIADVA: 1200. ÁTVÉVE: 900. KÜLÖNBSÉG: „ÚT KÖZBEN”.'],
  eger: [['A TRÓN MORZSÁI', 'FALJ FEL 190 MORZSÁS FALATOT.', 'item', 190], 'NAGYOBBAK. DE MI TÖBBEN VAGYUNK.', ['A SZEKRÉNY ALATT KORONÁZÁS VAN.', 'SAJTTORTA. TAPS.', 'FENT VALAKI CSAPDÁT ÁLLÍT.'], 'KIRÁLYI RENDELET: A MACSKA NEM KÖZÜLÜNK VALÓ. ALÁÍRÁS: MANCSNYOM.'],
  keny: [['UTÁNSÜTÉS', 'ÉGESS MEG 40 ELLENFELET.', 'kill', 40], 'KÍVÜL KEMÉNY VAGYOK. BELÜL IS. DE MELEG.', ['A KUKA MELLETT EGY VEKNI.', 'MÉG IZZIK.', 'EGY MACSKA MELEGSZIK MELLETTE.'], 'SELEJTLAP: OK: ÉGETT. MENNYISÉG: 1. MEGJEGYZÉS: VISSZANÉZETT.'],
  gomboc: [['BÁRÓI VENDÉGSÉG', 'TALÁLJ 7 ARANYKENYERET.', 'gold', 7], 'EGY ÚRIEMBER SOSEM MONDJA, HOGY TELE VAN.', ['GYERTYAFÉNY, EZÜSTTÁL.', 'A BÁRÓ EGYEDÜL VACSORÁZIK.', 'A SZÉK ALATT EGY SZILVAMAG.'], 'ETIKETT: A GOMBÓCOT NEM VÁGJUK KETTÉ. LEGALÁBBIS NEM ELŐTTE.'],
  oskov: [['ÚJ GENERÁCIÓ', 'JÁTSSZ VELE 25 PERCET, HAGYD KELNI.', 'ido', 25], '1992 ÓTA ETETNEK. MÉGIS ÉHES VAGYOK.', ['EGY POLC. RAJTA ÖT ÚJ ÜVEG.', 'MIND PISLOG.', 'AZ EGYIKEN CÍMKE: „LOS 2”.'], 'GONDOZÁSI NAPLÓ: ETETVE. BESZÉLTÜNK. IGAZA VOLT.'],
  kim: [['A NÉP SZERETI', 'GYŐZZ MEG 45 KÉTKEDŐT.', 'kill', 45], 'MINDENKI TAPSOL. AKI NEM, AZ IS FOG.', ['DÍSZSZEMLE. EGYETLEN NÉZŐ.', 'TAPSOL. MEGÁLL. KÖRÜLNÉZ.', 'TOVÁBB TAPSOL.'], 'KÖZLEMÉNY: A ROLL MINŐSÉGE 140%-KAL JAVULT. AZ ELŐZŐ IS TÖKÉLETES VOLT.'],
  sztal: [['AZ ÖTÉVES TERV', 'GYŐZZ LE 9 FŐELLENSÉGET ÖT ÉVEN BELÜL.', 'boss', 9], 'A NORMA EGY SZÁM. A SZÁM ÉN VAGYOK.', ['ÜRES POLC. RAJTA TÁBLA:', '„LINZER VOLT.”', 'HOSSZÚ SOR ÁLL ELŐTTE.'], 'JELENTÉS: A TERVET 112%-RA TELJESÍTETTÜK. A HIÁNYZÓ LINZERT FELJELENTETTÜK.'],
  mao: [['HOSSZÚ KELESZTÉS', 'HASZNÁLD 15-SZÖR A KÜLÖNLEGES KÉPESSÉGED.', 'spec', 15], 'A TÉSZTA A NÉP. A NÉP RAGAD.', ['EGY DAGASZTÓTÁL, KONYHARUHÁVAL.', 'A RUHA LASSAN EMELKEDIK.', 'ALÓLA HALK ÉNEK SZÓL.'], 'VÖRÖS RECEPTKÖNYV, 1. OLDAL: AZ ÉLESZTŐ NEM KÉRDEZ.'],
  lisan: [['A MÁK ÚTJA', 'JÁRD VÉGIG: 200 PÉKÁRU A SIVATAGBAN.', 'item', 200], 'LÁTTAM A JÖVŐT. PORCUKROS VOLT.', ['NAPLEMENTE A MÁKDŰNÉK FELETT.', 'EGY BEJGLI GURUL ÁT A KÉPEN.', '„A TÖLTELÉK EMLÉKSZIK.”'], 'PRÓFÉCIA: JÖN EGY VEVŐ, ÉS NEM RENDELT ELŐRE. ÉS MÉGIS KAP.']
};
D.mell = c => { const q = (M[c] || M.pek)[0]; return { n: q[0], d: q[1], k: q[2], db: q[3], mi: q[4] || null }; };
D.irat = c => (M[c] || M.pek)[3];
/* ---- történeti döntések: a mentésben karakterenként megmaradnak, és a befejezést is módosítják ---- */
D.DONT = {
  kor: { cim: 'KÖRÜZENET ÉRKEZETT: „HOLNAPTÓL EGY FŐVEL KEVESEBBEN.”', v: [['TOVÁBBKÜLDÖM', 'ELKÜLDTED. HÁRMAN LÁTTÁK. SENKI NEM VÁLASZOLT.'], ['TÖRLÖM', 'TÖRÖLTED. A LOS ÉSZREVETTE.'], ['ÚGY TESZEK, MINTHA NEM LÁTTAM VOLNA', 'PROFI DÖNTÉS. HOLNAP UGYANEZ MEGÉRKEZIK ÚJRA.']] },
  bal: { cim: 'BÁLINT A BELÉPŐKÁRTYÁT NYÚJTJA. „A HETI SZÁMOKAT AZÉRT MÉG KÜLDD ÁT.”', v: [['ÁTKÜLDÖM A SZÁMOKAT', 'MEGKÖSZÖNTE. AZTÁN ELALUDT. SZÉP PILLANAT VOLT.'], ['ELVESZEM A KÁRTYÁT, ÉS FUTOK', 'UTÁNAD SZÓLT: „AKKOR HOLNAP REGGEL!”'], ['HOLNAP KÜLDÖM', 'BÁLINT BÓLINTOTT. EZT ISMERTE.']] },
  veg: { cim: 'A LOS ROMOKBAN. A KÉPERNYŐN HÁROM GOMB MARADT.', v: [['VÉGLEGES TÖRLÉS', 'TÖRLÉS FOLYAMATBAN. A CSEND FURCSA.'], ['ÚJRATELEPÍTÉS EMBERI FELÜGYELETTEL', 'A LOS MEGKÉRDEZTE: „SEGÍTHETEK?” MOST ELŐSZÖR.'], ['KIJELENTKEZÉS', 'NEM MENTETTÉL SEMMIT. HAZAMENTÉL.']] }
};
D.VEGE12 = { veg: [['A LOS NINCS TÖBBÉ.', 'MÁSNAP MINDENKI PAPÍRON', 'ADTA LE A LÉTSZÁMOT.', 'SENKI NEM ADTA LE.'], ['A LOS MA A KÁVÉGÉPET VEZÉRLI.', 'BOLDOG.', 'A KÁVÉ LANGYOS.'], ['A GÉP MAGÁRA MARADT.', 'KÉT HÉTIG VÁRTA', 'A NAPI BESZÁMOLÓT.', 'AZTÁN MEGÍRTA MAGÁNAK.']], kor: ['A KÖRÜZENET MÉG MOST IS JÁR KÖRBE.', 'A TÖRÖLT KÖRÜZENETET KINYOMTATTÁK, ÉS KITETTÉK A FALRA.', 'A KÖRÜZENETET AZÓTA SEM LÁTTA SENKI.'], bal: ['A HETI SZÁMOK MEGÉRKEZTEK. SENKI NEM NYITOTTA MEG.', 'BÁLINT AZÓTA IS KERESI A KÁRTYÁT.', 'A SZÁMOKAT HOLNAP KÜLDÖD. MINDIG HOLNAP.'] };
D.SC.monolog = c => [f(D.CHAR[c].n + ' MAGÁBAN:', ...tor('„' + (M[c] || M.pek)[1] + '”'))];
{ const u0 = D.SC.utolso; D.SC.utolso = (c, dt) => { dt = dt || {}; const L = u0(c), x = []; if (dt.veg !== undefined) x.push(f(...D.VEGE12.veg[dt.veg])); const m = ['kor', 'bal'].filter(k => dt[k] !== undefined).map(k => D.VEGE12[k][dt[k]]); if (m.length) x.push(f(...m.flatMap(s => tor(s)))); return x.concat(L); }; }
D.SC.uto = c => [f('KÉSŐBB...'), f(...(M[c] || M.pek)[2])];
/* saját ellenfélváltozat: aki önmagával találkozik, a LOS másolatával küzd */
D.SC.masolat = n => [chat('LOS', 'KÉSZÍTETTEM RÓLAD EGY JOBBAT.', 'NEM KÉR SZÜNETET.'), chat(n, 'AZ OTT ÉN VAGYOK?', 'NEM IS ÍGY ÁLLOK.')];
/* ---- rendkívüli munkavégzés: öt új mód. A pályák a meglévő építőkövekből készülnek ---- */
D.KIH = {
  mar: ['FŐELLENSÉG-MARATON', 'EGYIK FŐELLENSÉG A MÁSIK UTÁN. AZ ÉLETERŐD NEM TÖLTŐDIK TELE.', { one: 1 }],
  egy: ['EGYSZEMÉLYES MŰSZAK', 'EGY ÉLET, SEGÍTSÉG NÉLKÜL, TÖMEGGEL SZEMBEN. DUPLA PONT.', { one: 1, hp: 1.25, pt: 2 }],
  kar: ['KARÁCSONYI HAJRÁ', 'DECEMBER 23. HÁROM PERCED VAN ZÁRÁSIG. KÉTSZERES KIFLI.', { kf: 2 }],
  van: ['VÁRATLAN ELLENŐRZÉS', 'HÁROM ELLENŐR, EGY PÁLYA, NULLA FELKÉSZÜLÉS.', { bhp: .85, pt: 1.5 }],
  pro: ['PRÓBANAPOS BETANÍTÁSA', 'KÖVET, KÉRDEZ, ÉS MINDENTŐL MEGIJED. ÉRJEN CÉLBA ÉPEN!', {}]
};
D.MARSOR = Object.keys(D.PAR);
D.kihPalya = (m, mag, wave) => {
  if (m === 'mar') return D.parPalya(D.MARSOR[(mag + wave * 7) % D.MARSOR.length]);
  if (m === 'kar') { const d = G.L3[8].f(); d.o = Object.assign({}, d.o); return d; }
  const def = G.genLevel(m === 'egy' ? mag + 31 : m === 'van' ? mag + 77 : mag + 5, m === 'egy' ? 7 : 3, m !== 'pro'); return def; };
/* a próbanapos kérdései */
D.PROBA = ['EZT HOVA KELL TENNI?', 'NEKEM EZT NEM MONDTÁK.', 'MIKOR VAN SZÜNET?', 'EZ MINDIG ILYEN?', 'KELL HAJHÁLÓ?', 'HOL A MOSDÓ?', 'EZ A KASSZA BIPPEL. JÓ AZ?', 'ANYUKÁM ÉRTEM JÖN.', 'HOLNAP IS JÖNNÖM KELL?', 'LEFÉNYKÉPEZHETEM?']; D.PROBAF = ['ÁÁÁ!', 'ÉN EZT NEM ÍGY KÉPZELTEM!', 'EZ BENNE VAN A MUNKAKÖRÖMBEN?', 'HÍVOM A MUNKAÜGYET!'];
/* ---- betöltőszövegek ---- */
D.TOLT.push('AZ ELSŐ MUNKANAP TÖRLÉSE A NAPLÓBÓL...', 'A PRÓBANAPOS KERESÉSE... MÁR ELMENT.', 'A KÁVÉ ÚJRAFELMELEGÍTÉSE... ÖTÖDSZÖR.');
/* ================= A LOS HÁROM FÁZISA =================
   1. ADMINISZTRÁTOR: jelentések, hibajegyek, határidők; még nincs keze.  2. HÁLÓZATI TUDAT: korábbi ellenfelek másolatait küldi.  3. LOS OMEGA: a két kéz is harcol */
const Z = BO.b_los, SZAK = G.LOSZAK = pi => pi < 1 ? 0 : pi < 3 ? 1 : 2;
D.LOSZ = [['1. FÁZIS', 'ADMINISZTRÁTOR', 'KÉREM, TÖLTSE KI AZ ALÁBBI JELENTÉST.'], ['2. FÁZIS', 'HÁLÓZATI TUDAT', 'MINDEN KORÁBBI ELLENFELED NEKEM DOLGOZIK.'], ['3. FÁZIS', 'LOS OMEGA', 'EMBERI HIBA ÉSZLELVE. TE VAGY AZ.']];
/* másolat: egy legyőzött ellenfél digitális mása rohan át a pályán */
const masolat = n => (S, e, h, dx, cx, a, t) => { e.mo = 1; const K = D.MARSOR; if (t > 14 && (t - 15) % 34 === 0 && t < 15 + 34 * n) { const i = (t - 15) / 34, d = i & 1 ? -1 : 1, c = K[(F(S.t / 50) + i * 5) % K.length]; C.shoot(S, 'mas', d > 0 ? a.x0 + 8 : a.x1 - 26, a.fy - 30, d * 3.1, 0, 0, 24, 17); Object.assign(S.pr[S.pr.length - 1], { gh: 1, l: 190, mc: c, h: 28 }); S.ev.push(['losw']); } return t > 30 + 34 * n; }, F = Math.floor;
const hatarido = (S, e, h, dx, cx, a, t) => { e.mo = 1; if (t === 10) S.losH = { t: 150, x: h.x }; if (t > 10 && S.losH && --S.losH.t <= 0) { S.losH = null; for (let i = -2; i < 3; i++) C.shoot(S, 'jegyzo', h.x + 6 + i * 34, a.fy - 150, 0, 2.6, .03, 14, 16); S.ev.push(['losk']); return 1; } return t > 175; };
Z.ph[0].pat = [P.aim('jegyzo', 4, 2.3), hatarido, P.num('HIBAJEGY', 'hiba', 9), P.wall('jegyzo'), P.fan('msg', 7, 2.1), P.lag('slow', 'JELENTÉS BETÖLTÉSE...')].concat(Z.ph[0].pat.slice(0, 1));
Z.ph[1].pat = [masolat(3), P.sum('router', 2, 3), masolat(2)].concat(Z.ph[1].pat); Z.ph[2].pat = [masolat(4), P.sum('uzenet', 2, 4)].concat(Z.ph[2].pat);
{ const b0 = C.bossAI; C.bossAI = (S, e, h, dx, cx) => { if (e.k !== 'b_los') return b0(S, e, h, dx, cx); if (SZAK(e.pi || 0) < 1) { e.hw = 200; for (const q of e.hn || []) { q.st = 'var'; q.t = 0; q.sh = 0; } } b0(S, e, h, dx, cx); const z = SZAK(e.pi || 0); if (e.hp !== undefined && e.lsz !== z && !/^(init|intro)$/.test(e.st || '')) { e.lsz = z; S.losH = null; S.ev.push(['loszak', z]); } }; }
})(typeof window !== 'undefined' ? window : globalThis);
