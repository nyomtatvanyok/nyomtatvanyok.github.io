/* Párbeszédek és feliratok. Itt szabadon átírhatók.
   Egy párbeszéd sorai | jellel vannak elválasztva; a sor elején 0 = a párbeszéd gazdája (vagy az elsőként írt karakter), 1 = a másik. */
(function (G) {
'use strict';
const X = G.SZOV = {}, PAR = {}, p = (a, b, ...l) => { (PAR[a + '|' + b] = PAR[a + '|' + b] || []).push(...l); };
/* ---- két meghatározott karakter ---- */
p('nav', 'bekas', '0Kérem az előző hat nap dokumentációját.|1Hat napra visszamenőleg?|0Igen.|1Akkor adj egy tollat.');
p('munkaugy', 'kiraly', '0A holnapi jelenléti ív miért van kitöltve?|1Hogy holnap ne maradjon el.|0És ha holnap nem jön be?|1Már bent van. Oda van írva.');
p('ellenor', 'nagynyug', '0Miért nincs reggeli kép?|1Ellopták a telefont.|0És amiről most írsz?');
p('ellenor', 'kisnyug', '0Miért nem látszik a képen az egész üzlet?|1De, az látszik.|0Ez egy pult.|1Mondom.');
p('balint', 'joci', '0Joci, lenne egy gyors feladat.|1Hány üzlet?|0Mind.|1Határidő?|0Igazából már kellett volna.');
p('joci', 'info', '0A NAV szerint van egy forint többlet.|1És?|0Az r_keeper szerint nincs.|1Akkor az r_keeperben minden rendben.');
p('joci', 'konyvelo', '0Megvan az egy forint.|1Hol volt?|0A kerekítésben.|1Akkor most kettő hiányzik.');
p('tulaj', 'joci', '0A táblázat szerint nyereségesek vagyunk.|1Az a tavalyi.|0Akkor miért van megnyitva?|1Hogy valaki örüljön is.');
p('sofor', 'liget', '1Hány rekeszt viszel el?|0Amennyi felfér.|1És mennyi fér fel?|0Egy se. Tele van az üres rekesszel.');
p('sofor', 'uzemv', '0Ezt hova vigyem?|1Ahova rendelték.|0Nem rendelte senki.|1Akkor mindenhova.');
p('uzemv', 'pek', '0Neked is küldtem kenyeret.|1Én sütöttem.|0Akkor tudod, hogy friss.');
p('haccp', 'csarnok', '0Ez mikor lett kibontva?|1Reggel.|0Melyik reggel?|1Amelyik szép volt.');
p('haccp', 'nagynyug', '0Hány fok van a hűtőben?|1Kint vagy bent?|0Bent.|1Az attól függ, bent van-e még a hűtő.');
p('tuzved', 'liget', '0Hol van a menekülési útvonal?|1A rekeszek mögött.|0És hogy lehet kimenni?|1Időben kell elindulni.');
p('tuzved', 'gabor', '0Ez a készülék 1998-ban járt le.|1Tudom, én vettem át.|0És nem szólt?|1Nem égett semmi.');
p('munkaugy', 'szurcsapo', '0Ön egyszerre két helyen volt bejelentve.|1Az a holnapi énem.|0Neki van szerződése?|1Neki van. Nekem nincs.');
p('munkaugy', 'becsi', '0Ez a dátum tegnapi.|1Mert tegnap írtam alá.|0De ma hozták a papírt.|1Előre dolgozom, visszafelé.');
p('terulet', 'bnorbi', '0Hol vagy?|1Úton.|0Hova?|1Attól függ, honnan kérdezed.');
p('nnorbi', 'bnorbi', '0Át tudnád venni a fél hálózatot?|1Melyik felét?|0Azt, amelyikben gond van.|1Akkor az egészet.');
p('gabor', 'nnorbi', '0Mit csinálsz?|1Kiadtam feladatnak.|0Kinek?|1Neked. Most nyitottad ki az üzenetet.');
p('gabor', 'joci', '1Csináltam rá egy rendszert.|0Nekem füzetem van.|1Az nem szinkronizál.|0Nem is szokott leállni.');
p('gabor', 'info', '1Kérek egy hibajegyet.|0Nem működik a gép.|1Azt a gépen kell beadni.|0Látod, ezért harcolunk.');
p('sheriff', 'nagynyug', '0Ez a város túl kicsi kettőnknek.|1Ez egy aluljáró.|0Akkor meg pláne.');
p('sheriff', 'uzemv', '0A papíron háromszáz kifli van.|1Annyit küldtünk.|0A rekeszben kétszáznyolcvanhét.|1Akkor tizenhárom megszökött.|0Már üldözöm őket.');
p('pek', 'tulaj', '0Kettőkor keltem.|1Délután?|0Hajnalban.|1Akkor ma már végeztél is. Beugranál estére?');
p('pek', 'ellenor', '0Kész a kenyér.|1Fotó van róla?|0Ott van a polcon.|1Azt nem kérdeztem.');
p('proba', 'plaza', '0Jó napot, egy kiflit kérek.|1Ön próbavásárló?|0Miből gondolja?|1Köszönt.');
p('proba', 'csarnok', '0Nem kaptam mosolyt.|1Nem is kért.|0Az alap.|1A kifli az alap. A mosoly felár.');
p('konyvelo', 'arany', '0Ez a számla nincs aláírva.|1Az ott arannyal van.|0Nem látszik.|1Mert drágult.');
p('balint', 'terulet', '0Mennyi ember hiányzik holnap?|1Kettő.|0Az kezelhető.|1Boltonként.');
p('balint', 'nnorbi', '0Ez csak egy ötperces feladat.|1Akkor megcsinálod?|0Nem, most nincs öt percem.');
p('tulaj', 'gabor', '0Hány éve van nálunk?|1Harminc.|0És mit tanult?|1Hogy ezt ne kérdezzem vissza.');
p('nav', 'arany', '0Nem szeretnék vásárolni. Már vásároltam.|1Remélem, ízlett.|0A nyugtát kerestem benne.');
p('nav', 'sopront', '0Ez euró volt vagy forint?|1Attól függ, ki kérdezi.|0A NAV.|1Akkor ajándék.');
p('nav', 'konyvelo', '0A 149 forintból hogyan lett 150? Van időm.|1Nekem is. Hó vége van, úgysem alszom.');
p('nav', 'olad', '0Miért van nyitva a fiók?|1Beragadt.|0Mikor?|1Amikor meglátta önt.');
p('info', 'szurcsapo', '1Összeomlott az idő.|0Újraindítottad?|1Igen. Tegnap.|0Akkor holnapra jó lesz.');
p('oroszlany', 'csarnok', '0Az én üvöltésem elkábít.|1Az enyém elad.|0Mit?|1Két kiló krumplit. Magának is.');
p('tatabanya', 'romai', '0Én fentről látok mindent.|1És a vizet?|0Azt is.|1Akkor szóltál volna, hogy jön.');
p('budakalasz', 'thokoly', '0Két órája állok a dugóban.|1Itt van buszsáv.|0Azon jöttem.|1Akkor már értem a dugót.');
p('budakalasz', 'dkfout', '0Te hogy értél ide előbb?|1Motorral.|0Szabályosan?|1Ideértem.');
p('tahi', 'romai', '0Nálam egy híd van.|1Nálam egy se.|0Akkor te hogy jársz át?|1Nem járok. Megárad, és átvisz.');
p('fured', 'magyar', '0Nálam most van a szezon.|1Nálam mindig.|0Télen is?|1Fogorvoshoz télen is jönnek.');
p('auchan', 'inter', '0Nálam akkora a bolt, hogy eltévednek benne.|1Nálam is keresnek valakit.|0Kit?|1Az eladót.');
p('olad', 'sopront', '0Te is Tesco vagy?|1Igen.|0Akkor testvérek vagyunk.|1Nem, átcsoportosítás. Tőled kértek embert.');
p('foter', 'kiraly', '0Hozzám közelebb van a parkoló.|1Hozzám közelebb van a vevő.|0Honnan tudod?|1Nálam áll, és azt kérdezi, hol a parkoló.');
p('eto', 'plaza', '0Meccsnap van!|1Leárazás van!|0Akkor ma ki dolgozik?|1Aki a tegnapi sorból itt ragadt.');
p('eto', 'inter', '0Negyvenezren fognak szurkolni!|1Az a stadion.|0Na jó, a boltban négyen.|1Abból kettő a szomszéd bolt.');
p('ronay', 'pek', '0Háromnegyed négykor kelek.|1Én akkor ebédelek.');
p('ronay', 'becsi', '0Korán jöttem.|1Én tegnap.|0Az nem korán, az késés.|1Attól függ, melyik lapra írjuk.');
p('rozsa', 'koris', '0Van ez az étel mentesen is?|1Mitől?|0Mindentől.|1Az a zacskó.');
p('rozsa', 'gazdag', '0Nálam a vevő mindig prémium.|1Nálam a vevő mindig ismer.|0És az jó?|1Hitelre nem.');
p('gazdag', 'ujpest', '0Tizedik emelet, lift nincs.|1Végállomás, metró van.|0Fel is megy?|1Nem. De legalább nem is ígéri.');
p('csillag', 'plaza', '0Én egész bevásárlóközpont vagyok.|1Én is.|0Nálam van parkoló.|1Nálam van vásárló is benne.');
p('kossuth', 'magyar', '0Egy városban két bolt?|1Egyik a helyieknek.|0És a másik?|1Annak, aki eltévesztette az elsőt.');
p('agfalvi', 'gabor', '0Nálam még minden új!|1Nálam is az volt.|0És mi lett vele?|1Elsején kinyitottunk.');
p('buszp', 'bnorbi', '0Az utolsó busz most ment el.|1Azzal jöttem volna.|0És mivel jött?|1Késéssel.');
p('nagynyug', 'kisnyug', '0Te is a Nyugati vagy?|1Igen.|0Akkor hol a többi része?|1Nálad van. Mindenki oda megy be, és nálam kér elnézést.');
p('los', 'joci', '0Önnek 347 olvasatlan feladata van.|1Tegnap még 346 volt.|0A 347. az, hogy kérdezzen rá a többire.');
p('los', 'pek', '0A kenyér mentése sikertelen.|1Hol tartod?|0A felhőben.|1Ott sosem lesz ropogós.');
p('los', 'balint', '0A rendszer önnel azonosul.|1Örülök.|0Egyik sem fogad el nemleges választ.');
p('tulaj', 'ellenor', '0Minden rendben van?|1Nem.|0Remek. Akkor van munkája.');
/* ---- minden harcos saját párbeszédei bárkivel szemben; {b} az ellenfél üzlete ---- */
const S = {
 bekas: ['0Kóstolja meg!|1Harcolni jöttem.|0Éhgyomorra?|1...na jó, egyet.', '0Nálam a piacon van rend.|1Kiabálnak.|0Ez a rend. Ha csend van, akkor van baj.', '0Kedden zárva vagyunk.|1Ma szerda van.|0Akkor magának ma nincs szerencséje.'],
 csillag: ['0Láttad a kirakatomat?|1Üres.|0Minimalista.|1A rendelés nem jött meg?|0Az a minimalista.', '0Én sztár vagyok.|1Miből gondolod?|0Reggel hatkor már vártak.|1A nyitóst várták.', '0Hullani fognak a csillagok!|1Az értékelésen?|0Ott már lehullottak.'],
 romai: ['0Nálam a pince is medencés.|1Ez jó?|0A fürdőzőknek igen. A raktárnak kevésbé.', '0Nyugodt víz.|1Tényleg?|0A pult tetejéről nézve igen.', '0Van gumicsizmád?|1Minek?|0Majd meglátod. Illetve már nem fogod látni.'],
 thokoly: ['0Kérem a jegyeket!|1Ez pékség.|0Nálam akkor is mindenki csak átszáll.', '0Tíz perc múlva jön a következő.|1Busz?|0Panasz.', '0Nálam a vevő három megállón át gondolkodik.|1És aztán?|0Leszáll.'],
 nagynyug: ['0Nálam este tízkor kezdődik a nap.|1És mikor van vége?|0Amikor a takarító felébreszti a biztonsági őrt.', '0Mindent láttam már.|1Mindent?|0Egyszer valaki visszahozta a visszajárót.|1Ezt nem hiszem el.', '0Vigyázz a telefonodra!|1Megfenyegetsz?|0Nem. Mögötted áll.'],
 kisnyug: ['0Nálam ketten már tömeg.|1És ha hárman jönnek?|0Akkor a harmadik én vagyok, és kint állok.', '0Kis bolt, nagy szív.|1És a raktár?|0Az a szívem alatt van. A pult alatt.', '0Fordulj meg!|1Minek?|0Nálam előre be kell jelenteni.'],
 ujpest: ['0Végállomás. Kérem, szálljanak ki!|1Én most jöttem.|0Nálam mindenki ezt mondja, aztán itt felejtik.', '0Kék metró, lila szív.|1És a pékség?|0Barna héj. Ne vágjunk közbe.', '0Az ajtók záródnak.|1Nem is nyíltak ki.|0Akkor nyitós lesz a baj.'],
 gazdag: ['0Nálam mindenkit névről ismerek.|1Ez kedves.|0Tartoznak.', '0Felkiabáltak a tizedikről, hogy két kifli.|1És felvitted?|0Kosárral húzták. A kosár azóta is fent van.', '0A lakógyűlés megszavazott.|1Mire?|0Arra, hogy te hangos vagy.'],
 rozsa: ['0Ez a kovász honnan származik?|1Lipótról.|0Melyik oldaláról?', '0Beszélhetnék a vezetővel?|1Én vagyok a vezető.|0Akkor az övével.|1Azt én sem érem el.', '0Nálam a visszajáró is diszkrét.|1Hogyhogy?|0Nem említjük.'],
 koris: ['0Nyolcker. Kérdés?|1Nincs.|0Helyes. A kérdést itt már ellopták.', '0Gyors leszek.|1Mint a kiszolgálás?|0Mint aki fizetés nélkül távozik.', '0Nálam a kifli is edzett.|1Kemény?|0Tegnapi.'],
 becsi: ['0Ezt a meccset már megnyertem.|1Mikor?|0Tegnap. Csak ma írom be.', '0Szombaton jártál itt.|1Nem jártam.|0Az ív szerint aláírtad.|1Szép az aláírásom?|0Javult.', '0Várj, visszatekerem.|1Mit?|0Azt a részt, ahol még volt esélyed.'],
 eto: ['0Hazai pálya!|1Ez az én boltom.|0Szurkolónak minden pálya hazai.', '0Kettő-nulla lesz.|1Oda?|0Kifli. Kettő van, nulla marad.', '0A bíró is nálam reggelizik.|1Ez vesztegetés.|0Nem, pogácsa. Kifizette.'],
 plaza: ['0Ma minden féláron!|1A verés is?|0Az kettőt fizet, hármat kap.', '0Ezt vissza szeretném hozni.|1Mit?|0Az előző ellenfelemet. Hibás volt.', '0Van hűségkártyád?|1Nincs.|0Akkor teljes áron ütlek.'],
 liget: ['0Ezeket a rekeszeket mikor viszik el?|1Nem én vagyok a sofőr.|0Ezt a sofőr is így szokta mondani.', '0Épp várat építek.|1Miből?|0Türelemből. De kívülről rekesznek látszik.', '0Mögöttem kétszáz rekesz áll.|1Félsz tőlük?|0Már számon tartanak.'],
 inter: ['0Az akció készlet erejéig tart.|1Mennyi a készlet?|0Volt.', '0A kocsi kereke mindig balra húz.|1Azért támadsz balról?|0Azért támadok egyáltalán.', '0Hangosbemondó: kérjük a pékség vezetőjét!|1Te vagy a pékség vezetője.|0Tudom. Nem megyek.'],
 arany: ['0Tudod, mennyi most a vaj?|1Sok?|0Nálam trezorban van.', '0Ez nem drága.|1Hanem?|0Időben szóltunk, hogy drágul.', '0Ami fénylik, az arany.|1Vagy tojással kenték.|0Az is arany. Láttad a tojás árát?'],
 ronay: ['0Ne kiabálj, még alszik a kezem.|1Fél hét van.|0Nekem ez már a második műszak vége.', '0Előbb legyőzlek, aztán kinyitok.|1Fáradt vagy?|0Nem, csak csukva van a szemem.', '0Te hánykor kelsz?|1Hatkor.|0Délután? Irigyellek.'],
 csarnok: ['0Mit tapogatja?!|1Nem is értem hozzá.|0De gondolt rá!', '0Harminc éve itt állok.|1Le is ülhetnél.|0Akkor ki kiabálna?', '0Friss, ropogós, helyben sült!|1A kenyér?|0A válaszaim.'],
 foter: ['0Az én boltom előtt mindenki elmegy.|1Ez jó?|0Az volna a jó, ha be is jönne.', '0Rendezvény miatt zárva.|1Milyen rendezvény?|0Te. Mindjárt vége.', '0Szép az idő a téren.|1Vihar lesz.|0Az én vagyok.'],
 kiraly: ['0Térdelj le!|1Miért?|0Alul van a jelenléti ív. Ott kell aláírni.', '0A holnapi győzelmem már be van írva.|1És ha kikapsz?|0Akkor javítom. Kék tollal.', '0Koronám is van.|1Papírból.|0A jelenléti is papír, mégis elhiszik.'],
 szurcsapo: ['0Holnap ezt meg fogod bánni.|1Honnan tudod?|0Onnan jövök.', '0Ma dolgozom, tegnap szabin vagyok.|1Ez így nem helyes.|0A rendszer elfogadta.', '0Már találkoztunk.|1Mikor?|0Jövő kedden. Rosszul néztél ki.'],
 olad: ['0Kérem vissza a százasomat!|1Milyen százast?|0Amit a kocsiba dobtam.|1Az húsz éve volt.|0Kamattal.', '0Nálam éjjel is nyitva.|1Ki vásárol éjjel háromkor?|0Aki reggel hatkor panaszkodik.', '0Önkiszolgáló?|1Mi?|0A vereséged. Magadtól jöttél.'],
 agfalvi: ['0Minden működik!|1Mióta vagytok nyitva?|0Hétfő óta.|1Ma hétfő van.|0Mondom, minden működik!', '0Még a fólia is rajta van a kasszán!|1Vedd le.|0Nem lehet. Akkor lejár a garancia.', '0Lelkes a csapatom!|1Hányan vagytok?|0Én.'],
 buszp: ['0Csatlakozás hiányában elmarad.|1Mi?|0A nyitós.', '0Hova utazol?|1Sehova.|0Akkor te vagy a törzsvásárlóm.', '0A tizenkettes állásról indulsz.|1Hova?|0Lefelé.'],
 sopront: ['0Euróval is fizethetsz.|1Mennyi az árfolyam?|0Milyen a kedved?', '0Kérném a visszajárót osztrákul.|1Hogy van az?|0Sehogy. Azért kérem úgy.', '0Innen gyalog tíz perc a határ.|1És?|0Az eladóim is tudják.'],
 magyar: ['0Szép város, szép fogak!|1Turista vagy?|0Csak a kocsim. Három hete keresem.', '0Lefényképezhetlek?|1Minek?|0Előtte-utána kép. Ez az előtte.', '0Hol van itt a főtér?|1Ott.|0Akkor mégsem vagyok eltévedve. Csak te.'],
 kossuth: ['0Szabadságot!|1Tele a beosztás.|0Akkor harcot!', '0Tizenkét pontban leírtam, mit követelek.|1És?|0Az első: jöjjön meg a nyitós.', '0Nem hátrálok!|1Mögötted a sütő van.|0Azért sem hátrálok.'],
 oroszlany: ['0Grrr.|1Ez fenyegetés?|0Ez a hűtő. Reggel óta csinálja.', '0Az állatok királya vagyok!|1Pékségben?|0A morzsákra mindenki lejön.', '0Hallod ezt az üvöltést?|1Igen.|0Most jött meg a szállítólevél.'],
 tatabanya: ['0Fentről minden kisebb.|1A probléma is?|0Az nem. Az utánunk repül.', '0Itt fészkelek harminc méter magasan.|1És a rendelést ki veszi át?|0Ezért fészkelek harminc méter magasan.', '0Elejtettem egy kiflit.|1Hova?|0A sofőr megtalálta. A szélvédőn.'],
 budakalasz: ['0Elnézést a késésért.|1Honnan jössz?|0A szomszéd utcából. Két órája.', '0Mindjárt ott vagyok.|1Itt állsz előttem.|0Megszokásból mondtam.', '0Türelmes ember vagyok.|1Tényleg?|0Három éve bal oldali indexszel élek.'],
 auchan: ['0Nálam a sor végén már másik megye van.|1És a pékség?|0Azt még keressük.', '0Kilencezer négyzetméter!|1És hányan vagytok?|0Összesen? Szerintem ketten. Tavaly láttam.', '0Hármas csomag kedvezménnyel.|1Mi van benne?|0Bal, jobb, könyök.'],
 dkfout: ['0Zöld volt.|1Piros volt.|0Akkor gyorsan mentem.', '0Félre az útból!|1Itt zebra van.|0Láttam. Megijedt.', '0Két perc alatt ideértem.|1Az negyven perc.|0Nem álltam meg megkérdezni.'],
 tahi: ['0Lezártam a hidat.|1És hogy megyek haza?|0Sehogy. Van holnapra beosztásod?', '0Az eper most a legszebb.|1December van.|0Mondom. Alig látszik.', '0Innen csak egy út vezet ki.|1Melyik?|0Amelyiken a sofőr nem jött be.'],
 fured: ['0Szezonban naponta ötszáz lángos.|1Ez pékség.|0Mondd ezt a sornak.', '0Vegyél fel papucsot!|1Minek?|0Forró a homok, meg én is.', '0Október óta nem láttam vevőt.|1És most?|0Most te. Kérsz matracot?'],
 nav: ['0Jó napot! Csak körülnézek.|1Miben segíthetek?|0A fiókban.', '0Egy pogácsát kértem.|1És odaadtuk.|0Igen. Azóta hárman írjuk a jegyzőkönyvet.', '0Nyugodjon meg, ez rutin.|1Nyugodt vagyok.|0Azt is felírom.'],
 ellenor: ['0Nem az a kérdés, hogy megcsináltad-e.|1Hanem?|0Hogy miért nincs róla kép.', '0A kamerán egyébként látszik.|1Mi látszik?|0Hogy most ezt kérdezed.', '0Szép az üzlet.|1Köszönöm!|0Reggelre is ilyen legyen. Hatkor nézem.', '0Miért áll itt ez a rekesz?|1Tegnap óta itt áll.|0Tudom. Tegnap óta nézem.'],
 uzemv: ['0Értem, hogy nem rendelted.|1Akkor vigyék vissza.|0De már ott van.', '0A rendszer szerint megkaptátok.|1De nincs itt.|0Akkor kettő hiányzik: az áru és a bizalom.', '1Húsz kenyeret rendeltem.|0Tudom.|1Nyolcvanat kaptam.|0Akkor holnap már nem kell rendelned.'],
 haccp: ['0Mikor lett ez kibontva?|1Nem tudjuk.|0Akkor azt is írjuk bele, hogy nem tudjuk.', '0Hány fokos a hűtő?|1Négy.|0És a papíron?|1Mióta kérdezi? Mert az változik.', '0Címke?|1Leesett.|0Hova?|1A címke szerint a hűtőbe.'],
 munkaugy: ['0Érdekes. A kolléga holnap már nyolc órát dolgozott.|1Szorgalmas.|0És ma beteg.|1Azért kellett előre.', '0Ki ez az ember a pult mögött?|1Vevő.|0Kötényben?|1Nagyon elkötelezett vevő.', '0Kérem a munkaidőkeretet.|1Az mi?|0Köszönöm, ennyi elég is volt.'],
 tuzved: ['0Hol a tűzoltó készülék?|1Az ajtót támasztja.|0Az tűzgátló ajtó.|1Akkor duplán véd.', '0Kérem, hagyja el az épületet!|1Ég valami?|0Még nem. Csak a rekeszektől nem fog menni.', '0Gyakorlat lesz.|1Mikor?|0Most kezdődött. Már el is késett.'],
 gabor: ['0Láttam én már ilyet.|1Olyat, mint én?|0Rosszabbat is. Most területi vezető.', '0Ne kapkodj!|1Verekszünk.|0Azt is lehet rendesen.', '0Megoldjuk okosba.|1Hogyan?|0Te lefekszel, én bezárok.'],
 bnorbi: ['0Egy perc, csak ezt felveszem.|1Harcolunk!|0Igen, itt vagyok, mondjad... nem, nem zavarsz.', '0Honnan jöttél?|1Itt vagyok reggel óta.|0Irigyellek. Én ma még sehol nem voltam reggel óta.', '0Ezt útközben elintézem.|1Itt állsz.|0Mindjárt indulok.'],
 nnorbi: ['0Ezt ki kellene osztani.|1Mit?|0Téged. Négyen fogunk legyőzni.', '0Van egy javaslatom.|1Mi az?|0Üsd meg magad, és küldj róla képet.', '0Én csak koordinálok.|1Akkor ki ver meg?|0Azt is most koordinálom.'],
 joci: ['0Írok erre egy programot.|1Mire?|0Arra, hogy veszíts. Automatikusan, minden reggel hatkor.', '0Van rád egy táblázatom.|1Mi van benne?|0Egy sor. Pirossal.', '0Ezt a hibát ismerem.|1Melyiket?|0Amelyik a képernyő és a szék között van.'],
 pek: ['0Ezeket a kezeket hajnali kettőkor gyúrták.|1Fáradt vagy.|0Megkeltem.', '0A tésztát pihentetni kell.|1Na és?|0Téged mindjárt utána.', '0Ropogni fog.|1A kenyér?|0Az is.'],
 sheriff: ['0Kettőnk közül az egyik beosztása ma véget ér.|1Négykor végzek.|0Akkor siessünk.', '0Túl sok a selejt ebben a városban.|1Rám célzol?|0Rád. A kifli meg van töltve.', '0Köpj rá a tenyeredre.|1Az HACCP-hiba.|0Ezért élek egyedül.'],
 balint: ['0Lenne egy gyors dolog.|1Harcolunk.|0Tökéletes, közben megbeszéljük.', '0Tudsz holnap korábban jönni?|1Mennyivel?|0Mától.', '0Ez nem sürgős.|1Akkor ráér?|0Nem, csak nem akartam nyomást helyezni rád. Hatra kész?'],
 sofor: ['1Mikor viszed el a rekeszeket?|0Holnap.|1Tegnap is ezt mondtad.|0Akkor látod, hogy következetes vagyok.', '0Húsz perc, és ott vagyok.|1Itt vagy.|0Akkor húsz perc, és kiszállok.', '1Rossz helyre hoztad az árut.|0Nem rossz az, csak nem a tiéd.'],
 info: ['0Nálam működik.|1Nálam nem.|0Akkor költözz hozzám.', '0Próbáltad ki- és bekapcsolni?|1Magamat?|0Kezdetnek jó lesz.', '0Ez nem hiba.|1Hanem?|0Tervezett viselkedés. Nem mondtuk, hogy jól van tervezve.'],
 konyvelo: ['0Hiányzik egy forint.|1Odaadom!|0Nem fogadhatom el. Akkor meg többlet lesz.', '0Ez reprezentáció volt?|1Kávé volt.|0Kivel?|1Egyedül.|0Akkor magány. Azt nem lehet elszámolni.', '0Mikor adtad le a papírokat?|1Tegnap.|0Harmadikán kellett volna.|1Melyik hónapban?|0Látom, értjük egymást.'],
 terulet: ['1Nem tudok bemenni, beteg vagyok.|0De hát már aláírtad a holnapi jelenlétit.|1Akkor ezek szerint jobban leszek.', '0Csak egy rövid értekezlet.|1Mennyi?|0Ameddig valaki rá nem kérdez, hogy mennyi.', '0Nagyon jól csinálod.|1Köszönöm!|0Ezért kapsz még egy üzletet.'],
 proba: ['0Átlagos vevő vagyok.|1Jegyzetelsz.|0Átlagosan szoktam.', '0Ajánlott nekem kávét?|1Most ütött meg!|0Azt kérdeztem, ajánlott-e kávét. Nulla pont.', '0Nem voltam itt.|1Itt állsz.|0Ezt is beírom: túl figyelmes.'],
 tulaj: ['0Átnéztük a számokat.|1És?|0Maga nem szerepelt bennük.', '1Akkor most már biztonságban vagyok?|0Igen. Viszont a többi üzlet forgalmát is neked kell hoznod.|1És kapok még embert?|0Ne viccelődjünk.', '0Ez egy család.|1Akkor miért bombázol?|0Volt már karácsonyod nagy családban?'],
 los: ['0A vereséged sikeresen rögzítésre került.|1Még el sem kezdtük.|0A rendszer előre dolgozik.', '0Biztosan kilép?|1Igen!|0A nem mentett túlélés elveszik.|1Akkor mentsd el!|0A funkció fejlesztés alatt áll.', '0Hiányzó napi vezetői beszámoló.|1Most nyertem meg a bajnokságot!|0Melyik oszlopba írjam?'] };
X.sajat = S; X.par = PAR;
/* ---- típus szerinti párbeszédek ---- */
X.uzletek = { region: ['0Hiszen szomszédok vagyunk!|1Pont ezért. Tőled kértek mindig embert.', '0Ugyanaz a területi vezetőnk.|1Akkor legalább lesz közös témánk a kórházban.', '0Emlékszel, amikor kölcsönadtam száz zacskót?|1Kétszáz volt.|0Akkor most verem vissza a felét.', '0Ha én nyerek, ki viszi a boltodat?|1Te. Ezért nem sietek nyerni.'], barmi: ['0Nálatok megjött a rendelés?|1A tiétek jött meg hozzánk.|0És a miénk?|1Azt már megettük leltárhiánynak.', '0Mennyi a selejted?|1Attól függ. Te is beleszámítasz?', '0Te hány kiflit rendeltél?|1Ötvenet.|0És mennyi jött?|1Az üzem szerint a kérdés értelmezhetetlen.', '0Nálam ma mindenki bejött dolgozni.|1Hazudsz.|0Tudom. De jó volt kimondani.', '0Aki veszít, azt lebombázzák.|1És aki nyer?|0Az nyit holnap hatkor.|1...üss meg!', '0Lezártad a főműszakot?|1Le.|0És kiléptél az r_keeperből?|1Várj egy percet.', '0Mikor voltál utoljára szabadságon?|1Az én beosztásomban vagy a valóságban?'] };
/* ---- győzelmi beszólások ---- */
X.gyoz = { bekas: 'Elvitelre lesz, vagy itt marad fekve?', csillag: 'Öt csillag. Mind a fejed körül.', romai: 'Elvitt az ár. Akciós volt.', thokoly: 'Végállomás. Erre a menetre nem jár visszatérítés.', nagynyug: 'Feküdj nyugodtan. Itt nem fogsz feltűnni.', kisnyug: 'Arrébb feküdnél? Nem férek ki.', ujpest: 'Az ajtók záródtak.', gazdag: 'A lakógyűlés egyhangúlag elfogadta.', rozsa: 'Ezt az élményt nem ajánlanám másoknak.', koris: 'Nyolcker egy, te nulla.', becsi: 'Mondtam, hogy ezt már tegnap megnyertem.', eto: 'Kiesés! Jövőre a megyeiben.', plaza: 'Nincs visszaváltás.', liget: 'Állj fel a rekeszeim közül. Majd elvisznek.', inter: 'Takarítást kérek a hármas pulthoz!', arany: 'Drágán adtad. Ma már drágább lenne.', ronay: 'Ennyi volt. Megyek nyitni.', csarnok: 'Na, most már szabad tapogatni.', foter: 'A tér az enyém. A takarítása is, sajnos.', kiraly: 'Írd alá, hogy veszítettél. Holnapra is.', szurcsapo: 'Jövő kedden is pont így néztél ki.', olad: 'Kérjük, helyezze az ellenfelet a csomagolótérbe.', agfalvi: 'Az első győzelmem! Befóliázom.', buszp: 'Lekésted.', sopront: 'Négyszázas árfolyamon is olcsó voltál.', magyar: 'Mosolyogj! Ez az utána kép.', kossuth: 'Tizenkét pont, egy ellenfél.', oroszlany: 'Grrr. Ez most nem a hűtő volt.', tatabanya: 'Fentről nézve szépen fekszel.', budakalasz: 'Végre valami haladt ma.', auchan: 'Leértékelve.', dkfout: 'Fel sem írtam a rendszámodat.', tahi: 'A híd zárva. A meccs is.', fured: 'Vége a szezonodnak.', nav: 'A jegyzőkönyv egy példánya önt illeti. A többi a kórházat.', ellenor: 'Erről kérnék egy képet. Másik szögből is.', uzemv: 'Értem, hogy nem ezt rendelted.', haccp: 'Jelöletlen termék a padlón.', munkaugy: 'A vereségét visszamenőleg is bejegyeztem.', tuzved: 'Kérem, a menekülési útvonalon ne feküdjön.', gabor: 'Mondtam, hogy ne kapkodj.', bnorbi: 'Bocs, mennem kell. Hívnak.', nnorbi: 'Szép csapatmunka volt. Főleg a részemről.', joci: 'Lefutott. Hiba nélkül.', pek: 'Kisült.', sheriff: 'Napnyugtáig hagyd el a várost. Vagy a főműszakot.', balint: 'Szuper! Akkor ezt holnapra ki is bővíthetnénk.', sofor: 'Ezt se viszem el.', info: 'Újraindítás szükséges.', konyvelo: 'Lezárva. Egy forint eltéréssel.', terulet: 'Holnap azért bejössz, ugye?', proba: 'Kettes. A köszönés miatt.', tulaj: 'Köszönjük az egész éves munkáját.', los: 'A vereséged sikeresen rögzítésre került.' };
/* ---- a lebombázott üzlet utáni üzenetek ---- */
X.romok = ['A banki befizetés ettől függetlenül kötelező.', 'A megmaradt rekeszeket a sofőr holnap elviszi.', 'A selejtet azért még rögzítsétek.', 'A bombázás nem szerepel a selejtezési indokok között.', 'A beosztást a következő hétre még kérem.', 'A biztosító kérne egy nyitási képet.', 'A romokról legyen egy kép másik szögből is.', 'Az ONIR szerint az üzlet továbbra is nyitva van.', 'A főműszakot lezártátok?', 'A tűzoltó készülék felülvizsgálata jövő héten esedékes.', 'A hűtők hány fokosak?', 'A kráterre kérnénk egy „Vigyázat, csúszós” táblát.', 'A robbanás idejére kérjük a jelenléti ívet.', 'A holnapi rendelést már nem tudjuk lemondani.'];
X.los = ['A vereséged sikeresen rögzítésre került.', 'A győzelem mentése sikertelen. Próbálja újra.', 'Önnek 347 olvasatlan feladata van.', 'A funkció fejlesztés alatt áll.', 'Biztosan kilép? A nem mentett túlélés elveszik.'];
X.nyito = ['Kedves Kollégák!', 'Köszönöm az egész éves munkátokat.', 'A számokat átnéztük.', 'Sajnos mindegyikőtöket be kell zárnom.', 'Egy üzlet maradhat.', 'A többit lebombázzuk.', 'Aki túléli, az holnap természetesen nyit.', 'A beosztásokat még ma kérem.'];
X.hirek = ['MINIMÁLBÉR: EMELKEDIK', 'REZSI: EMELKEDIK', 'SELEJT: EMELKEDIK', 'KEDV: STAGNÁL', 'LELTÁRHIÁNY: MEGMAGYARÁZHATATLAN', 'R_KEEPER: FEJLESZTÉS ALATT'];
X.uzenet = ['Jött nyitós?', 'Ki tud beugrani?', 'Rossz a kávégép.', 'Nincs reggeli kép.', 'Hol a rendelés?', 'Ez mindenkinek szól!', 'Kérem a selejtet!', 'Miért nincs lezárva?', 'NAV van az üzletben!!!', 'Valaki válaszoljon.'];
/* melyik párbeszéd jöjjön: előbb a párosé, aztán a sajátja; amit nemrég láttál, azt kerüli */
X.valaszt = (a, b, lat, r) => { r = r || Math.random; const l = []; for (const [i, j, f] of [[a, b, 0], [b, a, 1]]) (PAR[i.id + '|' + j.id] || []).forEach((s, n) => l.push([i.id + '|' + j.id + n, s, f, 9])); (S[b.id] || []).forEach((s, n) => l.push([b.id + n, s, 1, b.bolt ? 2 : 4])); (S[a.id] || []).forEach((s, n) => l.push([a.id + n, s, 0, a.bolt ? 2 : 1])); if (a.bolt && b.bolt) { (a.r === b.r ? X.uzletek.region : X.uzletek.barmi).forEach((s, n) => l.push(['u' + (a.r === b.r) + n, s, r() < .5 ? 0 : 1, 1])); } const u = l.filter(q => !lat.includes(q[0])), m = u.length ? u : l, s = m.reduce((x, q) => x + q[3], 0); let v = r() * s; const q = m.find(q => (v -= q[3]) <= 0) || m[0]; lat.push(q[0]); if (lat.length > 90) lat.splice(0, lat.length - 90); return q[1].split('|').map(t => ({ k: (+t[0]) ^ q[2], s: t.slice(1) })); };
X.db = () => Object.values(PAR).reduce((a, q) => a + q.length, 0) + Object.values(S).reduce((a, q) => a + q.length, 0) + X.uzletek.region.length + X.uzletek.barmi.length;
})(typeof window !== 'undefined' ? window : globalThis);
