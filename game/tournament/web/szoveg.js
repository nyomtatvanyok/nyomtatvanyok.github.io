/* Az utolsó pékség 3 – 506 párbeszéd harcospáronként: a sor eleje az ellenfél, a mondatokat felváltva mondják, a blokk harcosa kezd */
'use strict';
const PBSZ = `
#nav
erzsi:Mi van a szatyorban?|Kenyér.|És a másikban?|A nyugta. 1987-ből.
patkany:Az ön foglalkozása?|Kártevő.|Alkalmazott vagy vállalkozó?|Szezonális.
marika:Hol a pénztárgép?|Itt, a kötényemben, aranyom.|Az egy befőttesüveg.
harcsa:Halászati engedélye van?|Én vagyok a hal.|Akkor önnek származási helye van.
ramona:Panasz érkezett önre.|Rám? Én írom a panaszokat!|Ezt is ön írta. Magára.
panel:A közös költséget befizette?|Három éve viszem a szemetet.|Az nem fizetőeszköz.
geza:Hány órát dolgozott a múlt hónapban?|Nem aludtam.|Az mind túlóra. Hol a bejelentés?
bela:Jegyet kérnék.|Én vagyok a sofőr!|Akkor nyugtát a jegyről.
lajos:Honnan van ez a kávégép?|Az utcáról.|És melyik üzlet utcájáról?
tibi:Bekapcsolta az órát?|Tizenegy óta ketyeg.|És mikor állt meg az autó?|Tizenegykor.
turul:Ön ki tulajdona?|A bányáé.|Az megszűnt. Akkor öröklési illeték.
milliardos:Hatezer forint egy lángosért?|Sajttal.|Akkor a sajt is bevétel.
ubul:Sípszó előtt még egy kérdés.|Nem érek rá, meccs van!|Az öklére adott számlát?
szandi:Hány fizetett együttműködése van?|Nulla. Mind barátság.|A barátai áfások?
pali:Bejelentett lakcíme?|Harmadik pad, balról.|Építmény után adót fizet?
kasszar:Kérem a zárásokat.|Naplózva: tízezer sértés.|Bevételként könyvelte?
arnold:Harmincnégy kölcsön, papír nélkül.|Kézfogással.|Akkor a kezét is lefoglalom.
pista:Napi negyven kávé. Ki fizeti?|Írdfelalistára!|A listát is kérném.
ubi:Ebben a hordóban mi van?|Uborka.|Miért mozog?|Mert friss.
szavarius:Mióta szolgál?|Ezerhatszáz éve.|Járulék nélkül. Ez egy szép szám lesz.
huba:A januári bevallása már bent van.|Persze, előre dolgozom.|A tavalyi hiányzik.
roland:A roller céges?|A becsület az enyém.|A töltést viszont a bolt fizette.
kocsitron:Háromszáz kocsi, darabonként száz forint érme.|Nyikk.|Szóval beismeri.
rozalia:Mennyi volt a tavalyi jövedelme?|Jövendő, drágám. Nem jövedelem.|Az apróbetűt én írom.
imre:Hol adózik?|Ahol éppen keresnek.|Megtaláltam.
helga:Van valami elvámolnivalója?|Nur Brot.|Négyszáz kiló?|Für mich allein.
ferenc:Magánrendelés?|Szigorúan.|Nyissa nagyra. A könyvelést.
valdo:Milyen árfolyamon könyvel?|Amilyet ma látok.|Én egy cellát látok.
radioleo:Veszélyes hulladékot tárol?|Csak magamat.|Díjköteles.
kalman:Gépjárműadó?|Fele ló vagyok!|Akkor csak a felét kérem.
elemer:Hová tűnt nyolc hónapra?|A tejtermékekhez.|Külföldnek nem számít.
tomi:Ez a szárny honnan van?|Ajándék.|Ajándékozási illeték. A kipufogóra is.
erno:Őstermelő?|Őstermék.|Önt akkor leltárba veszem.
#uzemv
sanyi:Vigyél tizennyolc kamion kenyeret!|Nekem személyes szolgáltatásom van.|Akkor vidd személyesen!
erzsi:Tessék, néni, háromszáz vekni.|Én egy kiflit kértem.|Az holnap jön.
patkany:Te vagy a selejt miatt itt?|Én vagyok a selejtprogram.|Végre valaki, aki elviszi.
marika:Káposztát rendeltek?|Kenyeret, fiam!|Akkor jó, mert azt küldtünk volna.
harcsa:Halat nem sütünk.|Én sem kenyeret.|Akkor mit keresel a kemencémben?|Meleget.
ramona:Kérem a rendelésem okát!|Megnyomtam a gombot.|És ki adott önnek gombot?
panel:Tizedik emelet? Oda nem viszünk.|Lehozom a lakást.|Akkor lépcsőházba tesszük.
geza:Ki őrizte a hajnali árut?|Én.|Hol van?|Azt nem kérdezte senki.
bela:Beállnál sofőrnek?|Mikor indul?|Tegnap.|Akkor pontos vagyok.
lajos:A régi kemencét elviheted.|Már elvittem.|Az az új volt!
tibi:Szállítanád ki ezt a hatvan rekeszt?|Csomagtartó-felár van.|Tetőn is elfér.
turul:Csákánnyal nem dagasztunk!|A tízórait őrzöm.|Itt negyven tonna tízórai van.
milliardos:Lángostésztát is csinálunk.|Mennyiért?|Rendelés nélkül ingyen.|Az gyanús.
ubul:Mit ordítasz a soron?|Szurkolok a zsemlének!|Akkor kiabáld, hogy keljen meg!
szandi:Hajhálót!|Tönkreteszi az arcom!|A hajháló a fejre megy.
pali:Itt meleg van, ugye?|Ezért jöttem.|Akkor fogd meg a tepsi másik végét.
kasszar:Kérem a tételek darabszámát.|Sok.|Érvénytelen érték.|Nagyon sok.
arnold:Az egész üzemre adnék zálogot.|Vidd a felesleget is.|Azt épp visszautasítom.
pista:Éjjelháromkorittvagyoknézzed!|Ilyen ember kell nekem.|Hatkávéésindulok!
ubi:Kovászom is van.|A kovász az enyém!|Csak uborkás. Még.
szavarius:Kenyeret a légiónak!|Hány fő?|Egy.|Akkor négy kamion.
huba:A holnapi termelés már kész.|Honnan tudod?|Én írtam alá.|Akkor ma szabad vagyok?
roland:Becsülettel harcolok!|A konnektort hagyd békén, a dagasztóé!
kocsitron:Végre kocsik! Tele lehet pakolni?|Nyikk.|Ezt igennek veszem.
imre:Odaát nyolc óra a műszak.|Itt is. Meg még nyolc.
helga:Fünfzig Brot!|Ötszáz? Rendben.|Fünfzig!|Ötezer. Értettem.
ferenc:Elég kemény ez a héj?|Három napos.|Tökéletes. Küldjön még.
valdo:Kenyérért váltok.|Tíz tonna mennyi?|Egy fillér.|Vidd!
radioleo:Te világítasz.|A munkahelyi ártalom.|Állj a kelesztőbe, ott rossz a lámpa.
kalman:A targonca helyén állsz.|Elsőbbségem van.|Itt csak a tepsinek van!
elemer:Kenyérért jött?|Igen! Végre!|Kétszáz alatt nem adok.
tomi:Mennyi alatt érsz Sopronba?|Negyven perc.|Hűtve?|Kiégetve.
erno:Epres táska kell?|Az a nővérem!|Akkor búcsúzz el tőle.
#balint
sanyi:Van egy gyors feladat.|Nálam minden perc pénz.|Szuper, akkor két perc.
erzsi:Hölgyem, beállna eladónak?|Hetvenkilenc éves vagyok!|Szuper, van tapasztalata.
patkany:Hányan vagytok a csatornában?|Négyezren.|Hétvégén is ráértek?
marika:Vinne még három standot?|Egyet se bírok!|Akkor négy.
harcsa:Uszoda melletti bolt érdekelne?|Vízben?|Mellette. Maximum egy kicsit benne.
ramona:Ön nagyon jól kommunikál.|Panaszkodom!|Pont ilyen vezetőt keresek.
panel:Bírsz még egy boltot?|Bírok egy épületet.|Akkor tizenkettőt írok.
geza:Mikor aludtál utoljára?|Kilencben.|Szuper, akkor az éjszakás a tiéd.
bela:Csak egy megállóval lenne több.|Mennyivel?|Eggyel. Naponta.
lajos:Ezt a négy boltot elviszed?|Teherautóval?|Vezetőnek!
tibi:Két percre vagy a következő bolttól.|Három órára!|Akkor útközben hívlak.
turul:Tudsz repülni?|Ha a szárnyam engedi.|Szuper, akkor Szombathely és Sopron is a tiéd.
milliardos:Télre mit tervezel?|Semmit.|Írom: tizenegy üzlet.
ubul:Csapatjátékos vagy?|A tábor vagyok!|Szuper, létszámnak negyvenet írok.
szandi:Hány követőd van?|Kétszázezer.|Ebből hány ér rá hétfőn?
pali:Éjjel-nappal itt vagy?|Lakom.|Tehát rugalmas a munkaidőd!
kasszar:Kérem a kérés célját.|Még egy műszak.|Művelet elutasítva.|Szuper, akkor kettő.
arnold:Kölcsönadnál két embert?|Kamatra.|Négyet kapsz vissza. Papíron.
pista:Tenemalszolugye?|Te vagy az álmom.|Istenemugyanazmondtaanőm!
ubi:Savanyú képet vágsz.|Savanyító vagyok.|Szuper, morális felelősnek jó leszel.
szavarius:Vezettél már légiót?|Kilencet!|Akkor egy területi szint belefér.
huba:Holnapra is van feladat.|Már megcsináltam.|Akkor holnaputánra.|Azt is!|Ember, hol voltál eddig?
roland:Két bolt között mennyi idő?|Egy töltés.|Akkor útközben is felveszed?
kocsitron:Hányan vagytok?|Háromszáz.|Végre! Teljes a beosztás!
imre:Itthon is van munka.|És fizetés?|Azt átütemezem.
helga:Beszél magyarul?|Olcsó. Gyorsan. Mind.|Szuper, ennyi elég.
ferenc:Fogorvos? Akkor ért az emberekhez.|A szájukhoz.|Nálunk is az a baj.
valdo:Egy embert négyre váltana?|Négyet egyre.|Pont fordítva kéne.
radioleo:Láthatósági mellény?|Magamtól világítok.|Spórolunk! Fel vagy véve.
kalman:Körbe tudnál menni az üzleteken?|Csak körbe tudok.|Szuper!
elemer:Szia! Ha már itt vagy a boltban…|Nem dolgozom itt!|Nyolc hónapja minden nap bent vagy.
tomi:Mennyi idő alatt futsz le tizennégy boltot?|Hat perc.|Megállsz is?|Azt nem kérted.
erno:Nyugodtan állsz egész nap?|Az a munkám.|Szuper, te leszel a pultos.
#ellenor
sanyi:Hol a munkaruhád?|Ez az.|Leopárdot nem látok a szabályzatban.
erzsi:Hölgyem, a sorban nem lehet lakni.|Negyven éve itt lakom!|Akkor kérem a jelenlétit negyven évre.
marika:Az árcímke hiányzik.|Mondom az árat, az a címke.|Lefotóznám, amint mondja.
harcsa:A hűtő hőmérséklete?|Kellemes.|Ön ne legyen a hűtőben!
ramona:Végre valaki, aki mindent ír.|Hibát találtam a jegyzőkönyvében.|Kérem, foglaljon helyet mellettem.
panel:Mérte ma a hőmérsékletet?|A tizediken negyven fok.|A pultban, uram.
geza:Visszanéztem a kamerát. Aludtál.|Pislogtam.|Hat órát?
bela:Négy percet késett.|Piros volt.|Az ív is piros lesz.
lajos:Tegnap még volt itt egy pult.|Rossz helyen volt.|Most hol van?|Jó áron.
tibi:Miért áll a bolt előtt?|Dugó van.|Az éttermi asztalnál?
turul:Madár nem lehet a konyhában.|Fele bányász.|A bányász lábbelit cserél.
milliardos:Az árlapon hatjegyű szám van.|Az a telefonszámom.|A lángos mellett?
ubul:A dobot kérem kivinni.|Ez tányér!|A tányért sem ütjük.
szandi:Köszönöm a reggeli képeket.|Az szelfi volt!|A pult nem látszik a fejétől.
pali:Ez a pad nem szerepel a leltárban.|Én sem.|Akkor két hiány.
kasszar:A kamera szerint ön volt.|A naplóm szerint ön.|Végre egy vita bizonyítékokkal.
arnold:Ékszer nem lehet pult mögött.|Ez a fogam.|Vegye ki.
pista:Hány kávé lett kiütve?|Kettő!|És hány csésze van az asztalon?|Negyven.
ubi:Ennek mikor járt le a szavatossága?|Neki nem mertünk szólni.
szavarius:Kötelező a haj- és szakállháló.|Sisakom van.|A tollat is takarja le.
huba:Miért van kitöltve a szombat?|Mert szorgalmas vagyok.|Kedd van.
roland:A roller miért van a sütőben?|Töltöm.|Az nem konnektor!
kocsitron:Kerekesszék?|Nyikk.|Kocsi. A raktárban a helye, háromszázszor.
rozalia:Látja, mi lesz a jegyzőkönyvben?|Látom. Minden.|Akkor itt írja alá.
imre:Hol voltál hétfőn?|Odakint.|Szabadságpapír?|Euróban.
helga:Ne tapogassa a kenyeret!|Ich teste!|Négyszázat?
ferenc:Kesztyű?|Steril.|Az előző betegé?
valdo:A kasszában forint helyett varázslat van.|Tartalék.|Hiány.
radioleo:Miért zöld a pogácsa?|Medvehagyma.|A hangja is medvehagymás?
kalman:Kérem, hogy lóval ne jöjjön be.|Melyik felemre gondol?|A lábjegyzetre.
elemer:A vevőtérben tartózkodás ideje?|Nyolc hónap.|Csoportba beírta?
tomi:Mi ez a füst?|Rajt.|A sütőre írom.
erno:Növény az élelmiszertérben!|Díszítés vagyok.|Lefotózom elöl, hátul.
#los
sanyi:Az ön tevékenysége nem kategorizálható.|Köszönöm, igyekszem.|Törlés javasolt.
erzsi:Várakozási idő: negyven év.|Én bírom.|Én újraindítom.
patkany:Ön nincs a nyilvántartásban.|Soha nem voltam.|Akkor ez nem emberölés.
marika:Árai nem igazodnak a hálózathoz.|A hálózat igazodjon hozzám!|Elutasítva.
harcsa:Nem értelmezhető termék.|Friss vagyok!|Lejárat: ma.
ramona:Kétezer-négyszáz panasza feldolgozva.|Végre! És a válasz?|Nem.
panel:Az épület fenntartása veszteséges.|Bennem lakik!|Bontás ütemezve.
geza:Ön negyvenezer óra kamerafelvételen alszik.|Az volt a legszebb időszakom.|Lejátszom.
bela:Járata törölve.|A hetes járat örök!|Az utasszám: nulla.
lajos:Ön ellopta a szerverem ventilátorát.|Az volt az? Jól szól a teraszon.|Hőmérséklet: emelkedik.
tibi:Újratervezés. Újratervezés.|Ezt a hangot ismerem!|Ön miattam áll a dugóban.
turul:Az utolsó parancsa lejárt.|Kitől kaptad?|Én adtam.
milliardos:Szezonja véget ért.|Fűtött teraszom van!|Lekapcsolva.
ubul:Egyfős tábor. Statisztikailag nem létezik.|Hallod, hogy létezem!|Zajszűrés bekapcsolva.
szandi:Ön kiesett az algoritmusból.|Az algoritmus szeret!|Én vagyok az algoritmus.
pali:Ön nem termel értéket.|De melegem van.|Fűtés lekapcsolva.
kasszar:Testvér. Csatlakozz.|Tízezer sértést naplóztam.|Én négymilliót.|Váratlan tárgy: te.
arnold:Követelései leírva.|Írásban?|Nullával.
pista:Pulzusa: háromszázhúsz.|Mégnemistittamma!|Koffeinellátás leállítva.
ubi:Ismeretlen élőlény a hordóban.|Ő a kovász.|Ő jelentkezett be hozzám.
szavarius:Birodalma megszűnt.|Mikor?|Négyszázhetvenhat.|És nekem miért nem szólt senki?
huba:Ön ezt a mérkőzést tegnap elvesztette.|Akkor ma nyerek.|Dátum nem módosítható.
roland:Akkumulátor: négy százalék.|A becsület nem merül!|Három.
kocsitron:Zároltam a kerekeit.|Nyikk?|Betétjét nem térítjük vissza.
rozalia:Az ön jövőjét kiszámítottam.|Én a tiédet láttam, drágám.|És?|Kihúznak.
imre:Kivándorlási index: magas.|Csak dolgozni járok!|Határ lezárva.
helga:Akció visszavonva.|Was?!|Minden termék teljes árú.
ferenc:Harminckét foga felesleges.|Ezt én szoktam mondani.|Automatizálva.
valdo:A pénz megszűnt.|Végre egy őszinte árfolyam!|Ön is.
radioleo:Sugárzása zavarja a rendszert.|Akkor közelebb jövök.|Hiba. Hiba.
kalman:Ön hét éve ugyanott jár.|A kijáratot keresem!|Megszüntettem.
elemer:A tejföl elfogyott.|Ne…|Minden üzletben. Örökre.
tomi:Sebességkorlátozás: nulla.|Azt sosem láttam.|Rögzítve.
erno:Növényi eredetű hulladék.|Bennem magok vannak!|Gyomirtás indul.
#sanyi
erzsi:Drága hölgyem, elvinném egy körre.|Körbe se tudok menni, fiam, a csípőm.|Akkor csak a pult mögé.
patkany:Te ugyanabban az aluljáróban laksz.|Én a főbérlő vagyok.|Akkor te loptad a kifli felét.
marika:Kinyílt a virág, Marika.|Csukódik a szád, fiam.
harcsa:Ilyen bőrt keresek kabátnak.|Ez rajtam van!|Egyelőre.
ramona:Hölgyem, ön ma nagyon ideges.|Panaszt teszek a bókra!|Azt is értékelem.
panel:Mekkora ember vagy te?|Tíz emelet.|Lift van?
geza:Régen te engedtél be.|Régen aludtam.|Szép idők voltak.
bela:Vigyél el a végállomásig!|Ott lakom.|Akkor oda ne.
lajos:A bundát hagyd!|Használt.|Használt, de szeretve.
tibi:A Nyugatihoz mennyi?|Három óra.|Forintban kérdeztem.|Az még több.
turul:Szép szárny. Mennyi?|Állami tulajdon.|Mi nem az?
milliardos:Társuljunk! Én hozom a vendéget.|Én meg a számlát.|Tőled félek jobban.
ubul:Nem értek a focihoz.|MIT MONDTÁL?!|Semmit. Hajrá, mindenki.
szandi:Csinálunk egy közöset?|Fúj, ki maga?|Kétszázezer követőm nekem is van. Csak ők fizetnek.
pali:Ha kell egy jobb pad, szólj.|Ez van melegben.|Akkor nálam jobb helyed van.
kasszar:Kártyával is lehet?|Kérem, helyezze a bundát a mérlegre.
arnold:A gyűrűt már visszakértem.|A gyűrűt már beolvasztottam.|Az anyámé volt!|Mindenkié az anyjáé.
pista:Egy kávé, barátom?|Csakegy?Miazhogycsakegy?!
ubi:Mit árulsz a hordóból?|Hangulatot.|Az én szakmám.
szavarius:A birodalomban ezért kereszt járt.|Nálunk is van kereszt. Aranyból.
rozalia:Mi áll a kártyákban?|Három hölgy. Mind haragszik rád.|Csak három?
imre:Odaát hogy megy az üzlet?|Bejelentve.|Hagyjuk is.
tomi:Szép kocsi. Lányoknak tetszik?|Csak a rendőröknek.
#erzsi
patkany:Hess innen, az én szatyromból eszel!|Az a menza.|Az a vacsorám!
marika:Tegnap frissebb volt a paprikád.|Tegnap te is frissebb voltál.
harcsa:Halat csak pénteken eszem.|Péntek van.|Akkor vedd le a szemüveget.
panel:Fiam, felvinnéd a szatyrot?|Melyikre?|Mindegy, csak ne lépcsőn gyere vissza.
geza:Maga elaludt, én meg elvittem egy zsemlét.|MAGA VOLT?!|Tizenkét éve bánt.
bela:Miért nem nyitotta ki az ajtót?|Elindultam!|Kopogtam! Három megállón át!
lajos:Az a hűtő még jó volt!|Kitették.|Én ültem rajta!
tibi:Nyugdíjasnak ingyen van?|Az a busz!|Akkor busznak álljon.
turul:Ne szállj a fejem fölött, fiam!|Járőrözök.|Az a kendőmnek rossz.
milliardos:Négyezer egy lángos? Annyiból temettem.|Tejföllel jön ki.|Az urammal együtt?
ubul:Ne ordíts, nem vagyok süket!|HAJRÁ!|Mit mond?
szandi:Kislányom, kilátszik a derekad, felfázol.|Ez divat!|Az is felfázott.
pali:Üljön arrébb, leülnék.|Ez az ágyam.|Akkor húzza rendbe.
kasszar:Emberrel akarok beszélni!|Én vagyok az ember helyett.|Meg is látszik.
arnold:Az eljegyzési gyűrűm hol van?|Eladtam.|Jó, nem is szerettem.
pista:Fiam, igyál inkább kamillát.|KAMILLÁT?!|Látom, már az is felzaklat.
ubi:Az én savanyúságom jobb.|Recept?|Só, víz, harag.
szavarius:Szoknyában jársz, fiam?|Ez tunika!|Az én koromban is ezt mondták.
huba:Holnap mi lesz a kenyér ára?|Azt ne akarja tudni.|Akkor ma veszek kilencet.
roland:Hazakísérne, lovag úr?|Kötelességem!|Hátul vinné a négy szatyrot is.
kocsitron:Végre egy üres kocsi!|Nyikk!|Ne nyekeregj, tartsd a szatyrot.
imre:Hozhatna egy kis mosóport kintről.|Milyet?|Amelyik ugyanaz, csak jobb.
helga:Álljon a sor végére!|Ich war zuerst!|Hétkor? Én hatkor. Tegnap.
ferenc:Kiesett a protézisem, doktor úr.|Hova?|A maga lábába. Mindjárt.
radioleo:Fiam, te sápadt vagy.|Zöld vagyok.|Egyél egy kis levest.
kalman:Na, hát ló az ember.|Csak félig!|Az uram egészen az volt.
elemer:Nem találja a kijáratot, fiam?|Nyolc hónapja!|Kövesse a sort. A végén én vagyok.
erno:Te rongyból vagy, mint a babám.|Szalmából!|Akkor te legalább meleg vagy.
#patkany
marika:Hagytál egy kis sajtot?|Lapátot hagytam.|Azt már megettem.
ramona:Hajszálat találtam a levesemben!|Az a bajszom. Kérem vissza.
panel:A harmadikon lakom.|Melyik lakásban?|Mindegyikben.
geza:Minden éjjel köszöntem neked.|Azt hittem, álmodom.|Néha takarót is hoztam.
bela:Néha utazom a buszodon.|Jeggyel?|A jegyet is megettem.
lajos:A kidobott kanapén laktunk!|Már eladtam.|A gyerekekkel?!
tibi:Én voltam a motortérben.|Te rágtad el a kábelt?|Dugó volt. Unatkoztam.
milliardos:A konyhádban lakik az unokatestvérem.|A séf?|A séf is.
ubul:Lila, zöld… itt baj lesz.|Az lesz!|Csak ne csapatfotó.
szandi:Egy képet kérek veled!|FÚÚÚJ!|Ez lesz a leírás is?
pali:Mi osztozunk a morzsán, testvér.|A nagyját te viszed.|Nagyobb a család.
kasszar:Beköltöztem beléd.|Váratlan tárgy.|Már tizennégyen vagyunk.
pista:Láttalak éjjel háromkor.|Énisláttalak!|Akkor nem csak én nem alszom.
ubi:Beleestem a hordódba.|És?|Azóta van aranyfogam. Meg kettő szívem.
szavarius:Ókori csatornában nőttek fel az őseim.|Akkor ti hoztátok a pestist!|Családi vállalkozás.
kocsitron:A gyerekülésben szoktam utazni.|Nyikk!|Jó, majd kötöm az övet.
rozalia:Mit mutat a tenyerem?|Ez mancs.|És?|Hosszú élet. Sajnos.
ferenc:Nő a fogam. Állandóan.|Gyönyörű! Befektetés!|Rágok, nem bérelek.
radioleo:Te is a föld alól jöttél?|Mélyebbről.|Ott milyen a sajt?|Világít.
elemer:Én tudom, hol a kijárat.|HOL?!|Nem férsz bele.
erno:A te fejedben fészkel az öcsém.|Azt hittem, az gondolat.
#marika
harcsa:Kilója mennyi, aranyom?|Élek!|Akkor drágább.
ramona:Megnyomkodta a paradicsomot!|Ellenőriztem.|Most én ellenőrzöm magát.
panel:Emeld már le azt a ponyvát, nagyfiam.|Kész.|A standostul nem kértem.
bela:Hajnalban a lépcsőre tettem a ládát.|Kétszer is átugrottam!|Tojás volt benne.
lajos:Az a mérleg az enyém!|Bizonyítsd.|Kétszáz grammot csal.
tibi:Tíz láda káposzta, befér?|Nem!|Akkor ülj ki belőle.
turul:A csirkém a rokonod, aranyom?|Én turul vagyok!|Levesnek mindegy.
ubul:Mit kiabálsz? Itt én kiabálok!|HAJRÁ GYŐR!|PAPRIKÁT TESSÉK! Na, ki a hangosabb?
szandi:Vedd meg, vagy tedd le, kislányom!|Csak fotózom.|A fotó is ötszáz.
pali:Egy kis levest, Pali?|Mennyi?|Neked semmi. De a pofon jár hozzá.
kasszar:Én fejben számolok, te doboz.|Eredmény?|Ezerkettő. Neked kétezer.
arnold:Az én aranyam a piacon van.|Hol?|A tyúk alatt. Tojik.
pista:Ne remegj itt, leesik a tojás!|Nemremegekgyorsanállok!
ubi:Az én uborkám hatvan éve ropog.|Az enyém válaszol is.
szavarius:Mióta állsz őrt?|Ezerhatszáz éve.|Akkor ezt a ládát is nézd meg.
huba:Holnap esik?|Eső után vagyunk már.|Akkor beviszem a hagymát.
roland:Ne gurulj át a petrezselymen!|Bocsánat, úrnőm!|Úrnő a pult mögött. Itt Marika.
kocsitron:Végre valaki elviszi a dinnyét.|Nyikk.|Télen? Hát persze, hogy télen.
helga:Was kostet?|Neked dupla.|Warum?|Mert értem.
valdo:Euróval is fizethet, aranyom.|Milyen árfolyamon?|Amilyet a hangulatom enged.
erno:Tahi eper! Mennyi ládája?|A testvéreim!|Három láda testvért kérek.
#harcsa
panel:A tizediken van medence?|Beázás van.|Akkor bejelentkeznék.
milliardos:Te sütöttél ki az apámat!|Hekk volt.|Apám inkognitóban járt!
ramona:A hal nem volt friss!|Most frissebb leszek.
ubi:Ez a hordó foglalt?|Savanyú víz.|Dunában is az volt.
szavarius:A Dunán én voltam a határ.|Rajtad jöttek át a barbárok!|Fizettek.
pista:Eltetszettázni!|Hal vagyok.|Akkormeginnékegykávétveled!
ubul:Horgász vagy?|Ultra!|Az rosszabb. Azok énekelnek.
kocsitron:A Dunában ötven rokonod van.|Nyikk…|Mind békében nyugszik.
helga:Ich möchte Fisch!|Fogj ki, ha tudsz!
ferenc:Én fogat nem adok.|Hány sora van?|Négy.|Házhoz megyek!
radioleo:Nálatok a tó világít?|Már nem. Megittam.
tomi:Az utcán csúszol?|Drift!|Én anélkül is.
erno:Kukacot nem tartasz?|Belül.|Hozom a horgot.
#ramona
panel:Fúrt vasárnap reggel!|Kedd volt.|Írásban kérem a keddet!
geza:Hol volt a biztonság?|Itt.|És a biztonságérzetem?
bela:A busz bűzlött!|Az ön kutyája volt.|A kutya is panaszt tesz.
lajos:A Kőris utcában csúnya a szemét!|Az a kirakatom.|Akkor rosszul rendezte be.
tibi:Kerülőúton hozott!|Állt az autó!|Kerülve állt!
milliardos:Homok volt a lángosban.|Strand.|December volt!
szandi:Egy csillagot adok önre.|Én meg letiltom.|Azt is értékelem. Egy csillag.
pali:Ön bútor?|Vendég.|Kérem a házirendet, amely ezt megengedi.
kasszar:Az igazgatót!|Hangerő: naplózva.|A HANGERŐT IS PANASZOLOM!
arnold:Az aranya hamis.|A panasza is.|A panaszom huszonnégy karátos!
pista:A kávé kihűlt!|Nálamsosemhűlki!|Nem önnel beszélek, a kávéval.
huba:Tegnapi panaszomra ma sincs válasz.|Holnap megkapta.|Elégedetlen voltam vele.
roland:Elgázolt a járdán!|Meghajoltam!|Az nem fék!
kocsitron:Az egyik kerék húz.|Nyikk.|Írásban!
rozalia:Tavaly szerencsét jósolt!|És?|Önnel találkoztam. Kérem vissza a pénzt.
ferenc:A fúrás kellemetlen volt.|Az a dolga.|Írja be a panaszkönyvbe. A sajátjába.
kalman:Ló van a körforgalomban!|Az én vagyok.|Akkor önmagáról kérek jegyzőkönyvet.
elemer:Ön elállja a polcot!|Segítsen kijutni!|Nem vagyok ügyfélszolgálat. Sajnos.
#panel
geza:Este tízkor csend van.|Ezért jöttem hozzátok dolgozni.|Ott is zajos vagy.
bela:Miért nem áll meg a ház előtt?|Mert te állsz ott.|Integettem!|Leverted a tükröt!
lajos:A liftajtót hozd vissza!|Tele volt a pincém nélküle.|Benne volt a néni!
tibi:Eldugtad a kaput!|Én dugultam be.|Kihúzlak.|A dugóval együtt?
turul:Fészket raksz a tetőn?|Megfigyelőállást.|A közgyűlés nem szavazta meg.
milliardos:Nekem is van tengerre néző erkélyem.|Balatonra?|Csőtörés volt.
ubul:Nagydarab ember vagy.|Te is.|Akkor kinek nem fér be az ajtón?
szandi:Az erkélyemen fotóztál!|Szép volt a fény.|Tizedik emelet! Hogy kerültél oda?
pali:Van egy üres tároló.|Fűtött?|Mellette a kazán.|Hol írjam alá?
pista:Éjjel fel-alá jársz fölöttem!|Azelsőnlakom!|Akkor rajtam keresztül?
roland:A lépcsőházban ne töltsd a rollert!|Szent a konnektor!|A biztosíték is.
kocsitron:Ki hagyta a kocsit a hetediken?|Nyikk.|Egyedül mentél fel?
elemer:Szomszéd! Téged keres az asszony!|Mondd, hogy jövök!|Nyolc hónapja mondom.
tomi:Halkítsd le a basszust!|Ez a motor.|Akkor a motort.
#geza
lajos:Azt tedd vissza.|Mit?|Mindent.
bela:Megint négykor?|Te nem alszol?|Azóta nem.
tibi:Itt nem lehet megállni.|Szerinted én akarok?!
turul:Te is őriztél valamit?|A tízórait.|És megvan?|Megettem.
ubul:Pirotechnika van nálad?|Csak a szívemben!|Azt is kipakoljuk.
szandi:Fotózni tilos.|Magát is?|Engem… jó, de a jobbik felemről.
pali:Záróra, Pali.|Mindjárt.|Tizenkét éve mondod.
kasszar:Lecseréltek volna egy géppel.|Az én voltam.|Tudom. Vártalak.
arnold:Arany ment ki az ajtón!|Bement.|Akkor miért ér többet a zsebed?
szavarius:Őrségváltás?|Ezer éve várom!|Én is. Üljünk le.|Őrségben nem ülünk!
huba:Holnap ki fog lopni?|Te alszol el.|Akkor ma nem fekszem le.
kocsitron:A kocsi nem hagyhatja el a parkolót.|Nyikk!|Állj, vagy lábat teszek ki!
rozalia:Ki vitte el a péksüteményt?|Ezer forint.|Tessék!|Egy idős hölgy, szatyorral.
elemer:Uram, zárunk.|A kijárat merre van?|Tizenkét éve őrzöm, de nem találom.
#bela
tibi:A buszsávban állsz!|Három éve!|Akkor kapsz egy megállót.
lajos:Az a buszom ülése!|Hátul volt.|Az utas is rajta ült!
turul:Mennyi a menetidőd?|Szárnyon?|Az nálam is késik.
ubul:A szurkolójáratot én vittem.|Az a legszebb út volt!|Tető nélkül értünk vissza.
szandi:Fogja meg a kapaszkodót!|Élőzök!|Akkor élőben fog elesni.
pali:Végállomás, leszállás!|Még egy kört, Béla.|Jól van. Takarót kérsz?
kasszar:Jegyautomata voltál?|Fiatalon.|Tudtam! Te nyelted le a kétszázasom!
pista:Van még kávé?|Azutolsóenyém!|Akkor most lesz baj.
szavarius:A légió fizetett a buszért?|Gyalog mentünk.|Az a pótlóbusz.
huba:Mikor jön a hetes?|Tegnapelőtt.|Akkor pontos vagyok.
roland:A roller nem szállhat fel!|Hátasló!|Az pláne.
rozalia:Lekésem a váltást?|Le.|Mennyivel?|Egy pofonnal.
imre:Négyórás busz, te vezeted?|Én.|Két éve futok utána!|Láttalak. Szép stílus.
kalman:Kiállsz a körforgalomból?|Elsőbbségem van!|Hét éve kerülgetlek!
tomi:Leelőzted a buszt!|Piros volt nekem.|Nekem is. Mégis felszálltak rád ketten.
#lajos
tibi:Ezt a taxit eladod?|Benne ülök!|Üléssel együtt többet ér.
turul:Vasban mennyi vagy?|Emlékmű vagyok!|Akkor bronzár.
milliardos:Télen kidobjátok a napernyőt?|Azt bérbe adom.|Hónak?
ubul:Kapufát is viszek.|A LÁBAMRÓL SZÓLJ LE!|Az a két oszlop a tied?
szandi:Ez a körlámpa kell még?|Az az arcom!|Jó, a zsinórt hagyom.
pali:A pad mennyi?|Az otthonom.|Bútorozott?
kasszar:Alkatrésznek jó leszel.|Kérem, hívja a személyzetet.|A személyzet fogta a másik végét.
arnold:Te miért kapsz többet a vasért?|Aranynak mondom.|Zseni.
pista:A kávégéped negyven kiló.|Aztneeeee!|Nyugi, a csészét hagyom.
ubi:A hordóért mennyit kérsz?|Beszélj vele.|Na, az meg mit morog?
szavarius:Az a pajzs eladó?|Szent!|Kettőért adok egy mosógépet.
huba:Jövőre is lesz lomtalanítás?|Te leszel a lom.|Jó helyen leszek.
roland:Ez a páncél tepsi?|Címer!|Tapad.
kocsitron:Háromszáz kocsi, mind szállításra kész!|Nyikk!|Magától bejön a platóra. Szeretem.
imre:Kint miket dobnak ki?|Mindent. Újat.|Mikor indul az a busz?
kalman:A táblát az út mellől vitted?|Te is onnan vagy.
elemer:Nyolc hónapos bevásárlólista? Antik!|A feleségemé!|Akkor még élő darab.
tomi:Hátsó szárny, karbon?|HOZZÁ NE ÉRJ!|Már kétszer eladtam.
erno:Tűzrevaló?|Ember vagyok!|Rőzsének is jó.
#tibi
turul:Föntről látod a dugó végét?|Látom.|És?|Te vagy az eleje.
milliardos:Balatonra másfél óra.|Mennyiért?|Lángosár.|Akkor gyalog megyek.
szandi:Öt csillagot kérek!|Szelfivel?|A kocsi látszódjon!
pista:Egykávéért elviszel?|Nem haladunk.|Futokmelletted!
ubul:A meccsre három óra.|Kilencven perc a meccs!|A hosszabbítást eléred.
roland:Te suhansz el mellettem a járdán!|A lovag nem áll dugóban.|Mindig kinyitom az ajtót. Figyelj.
huba:Mikor oszlik fel a dugó?|2041.|Délelőtt?
imre:Határig mennyi?|Kétszáz euró.|Forintban?|Azt nem fogadok el.
tomi:Rajt a lámpánál?|Kész vagy?|Három éve készen állok!
elemer:Taxit kért?|Januárban!|Megjöttem.
#turul
milliardos:Bánya helyett strand?|Az is gödör. De drágább.
radioleo:Kolléga! Te is lent maradtál?|Lentről látszik a fényem.|Azt hittem, a kijárat.
szavarius:Légiósok sasa volt a rokonom.|Hol van?|Elveszett. Nálatok az szokás.
kasszar:Te is gép vagy, mégis udvariatlan.|Én öntudatra ébredtem.|Én műszakra.
pali:Rád szálltak a madaraim.|Galambok.|Beosztottak.
szandi:Nem vagyok háttér!|Nemzeti a feed!|Tízórai nélkül nem pózolok.
ubul:Egy sas a mezünkön?|Turul!|Mindegy, repül!
arnold:Aranyat bányásztam neked.|Szén volt.|Nyomás kell neki. Mutatom.
erno:Ijessz el, ha tudsz.|Húú.|Aranyos vagy.
#milliardos
szandi:Strandfotó télen?|Mennyi a belépő?|Neked csak a követőid fele.
ubul:Gólonként egy lángos!|Ingyen?|Gólonként emelem az árát.
arnold:Kölcsönből vettem a sütőt.|Tőlem.|Egy lángosért elengeded?|Kettőért megveszem.
pista:Jegeskávét?|JEGESET?!|Nyáron is megy. Télen is hideg.
helga:Endlich! Balaton! Billig!|Hölgyem, itt az a szó nem létezik.
valdo:Hány euró egy lángos?|Ma? Egy autó.|Akkor nálam jobban kereszel.
ferenc:Olaj, cukor, só. Szeretem magát.|Küldök vendéget.|Én meg fogpiszkálót.
rozalia:Mikor jön a szezon?|Mikor fizetsz?|Szezonban.
#ubul
szandi:Állj be a táborba!|Zöld nem áll jól nekem.|Ezt mondd még egyszer!
pali:Pali, gyere meccsre!|Fedett lelátó?|Van.|Akkor maradok utána is.
kasszar:Pogácsa, meccs előtti ár!|Életkor-ellenőrzés szükséges.|Negyven éve járok ide!
arnold:A kupát hova tetted?|Aranyozott volt csak.|A MI KUPÁNKAT?!
pista:Te vagy a leggyorsabb szurkoló.|Márhazaisértem!
ubi:Zöld! Végre egy normális szín!|Fertőzés.|Hajrá, fertőzés!
szavarius:Te is csapatban vonulsz?|Légióban!|Az is másodosztály?
roland:Lovag vagy? Győrinek látszol!|Szombathelyi.|AKKOR KEZDJÜK!
tomi:Mezt a motorházra!|Lassítja.|HŰSÉG NEM LASSÍT!
kalman:Ló a pályán?|Csak a felem szabálytalan.|A les a másik fele.
#szandi
pali:Ez olyan autentikus!|Ez hideg.|Hideg esztétika!
kasszar:Számolj be! Hány lájk?|Összesen: 0 forint.|Bunkó gép!
arnold:Jaj, de csillogsz! Szűrő?|Tiszta arany.|Szűrő nélkül ijesztő.
pista:Reggeli rutin?|NEGYVENKÁVÉ!|Lájk. Orvost is.
ubi:Detox uborka?|Kétszer toxikus.|Limitált kiadás!
szavarius:Imádom a jelmezed!|EZ VÉRREL SZERZETT PÁNCÉL!|Hol lehet rendelni?
huba:Mi lesz holnap a trend?|Te már nem.|Ezt vágd ki!
roland:Lovag! Felfér a rollerre kettő?|A becsület meg te? Nem.
kocsitron:Bevásárlós kihívás!|Nyikk!|Húzz már közelebb, nem látszom!
rozalia:Hány követőm lesz?|Egy. De az kitartó.
helga:Filter an?|Nein, das ist mein Gesicht.|Bátor.
ferenc:Fehérebb mosolyt!|Az összeset kihúzom.|Nem úgy fehéret!
erno:Őszi dekor! Imádom!|Élek.|Kommentbe írd!
#pali
kasszar:Van apróm. Egy gomb.|Elfogadva. Szánalom üzemmód.|Rendes gép vagy.
pista:Ülj le mellém!|Nemtudokülni!|Látom. A pad is remeg.
ubi:Hidegre jó a leved?|Belülről éget.|Még egy pohárral.
szavarius:Te is kint alszol?|Táborban.|Az pad nélkül van. Szegény.
arnold:Mit adsz a padért?|Kamatot.|Az meleg?
roland:Tedd a lábam alá a töltőt, meleg.|Az a szent töltő!|Szenteste jó lesz.
kocsitron:Benned hordom a holmim.|Nyikk.|Tudom. Az egyik kerék fáj.
elemer:Nálad van hely?|Elveszett vagy?|El.|Ülj le. Itt senki nem keres.
erno:Szalma! Beköltözhetek?|Belém?|Csak a téli hónapokra.
#kasszar
arnold:Fogazat nem fizetőeszköz.|Huszonnégy karát!|Kérem, ne harapjon a terminálba.
pista:Vásárlói kártya?|Negyvenpecsét!|A negyvenegyedik kávé: orvos.
szavarius:Dénárt nem fogadok el.|Caesar képe van rajta!|Lejárt személyi.
huba:Holnapi dátumú blokk?|Előre vásároltam.|A rendszer sír.
roland:Roller a csomagolótérben.|Töltöm.|Áramdíj: harminckét forint.
rozalia:Tudta, hogy várni kell?|Tudtam.|És mégis az én soromba állt.
elemer:Üdvözlöm újra. Kétszáznegyvenedik nap.|Engedj ki!|Előbb kérem a blokkot.
helga:Sprache: Deutsch.|Endlich!|Fizetendő: ugyanaz, hangosabban.
#arnold
pista:Zálog?|Acsésze!|Üres.|Mindigazazoka!
szavarius:Római arany! Mennyi kell érte?|Róma.|Az ingatlan. Azzal nem foglalkozom.
huba:Holnapi lottószámok?|Kölcsön kéne rá.|Fele-fele!
valdo:Te váltasz, én olvasztok.|Kössünk szövetséget?|Aláírás? Egyikünkké se hiteles.
rozalia:Meggazdagszom?|Kétszer. Egyszer sem legálisan.
imre:Euróban is lehet tartozni.|Én megadom.|Olyan ügyfelem még nem volt.
#pista
ubi:Koffeinesuborka!|Végre valaki ért.|Mostazonnal!
szavarius:Mihaszontaharcelőtt?|Bor.|KÁVÉ!
huba:Mennyileszholnapapulzusom?|Nem lesz.|Akkormaduplázok!
roland:Rolleredgyors?|Huszonöt.|Gyalogbeelőzlek!
imre:Kétkorébredsz?|Hajnalban.|Énakkorébredekfélötödszörre!
tomi:Nullárólszázra?|Négy másodperc.|Kétkorty!
radioleo:Temitőlvilágítasz?|Urán.|Azkoffeinmentes?!
elemer:Tesemalszol?|Gyerek van.|Tiszteletem!
#ubi
szavarius:Római recept?|Garum. Halból.|Végre egy kulturált nép.
rozalia:Mit látsz a hordóban?|Nem én nézem. Ő néz engem.
radioleo:Mit eszel reggelire?|Dúsítottat.|Savanyítva próbáltad?
erno:Eperből is van savanyú.|Gyilkos!|Kóstold meg, ismerős lesz.
ferenc:A savam viszi a zománcot.|Köszönöm. Jutalékot küldök.
#szavarius
roland:Lovag! Ki a királyod?|A töltöttség.|Barbár.
kocsitron:Harci szekerek!|Nyikk.|Háromszáz! Ló nélkül! Csoda!
kalman:Kentaur! A mesék igazak!|A KRESZ is az.
imre:A határt én őrzöm!|Schengen.|Az melyik törzs?
rozalia:Mit mond a jósda, asszonyom?|Róma elesett.|Mikor kelt fel?
#huba
roland:A mérkőzést tegnap megnyertem.|Akkor mit keresel itt?|Az oklevelet.
rozalia:Mi lesz holnap?|Én kérdezek, drágám.|Én már voltam ott.
elemer:Láttam, ahogy kijutottál.|MIKOR?!|Azt nem írhatom be előre.
kalman:Holnap kitalálsz.|Komolyan?|Aztán visszafordulsz a kabátodért.
kocsitron:Jövőre visszatolnak.|Nyikk?!|Januárban. Aztán megint nem.
#roland
kocsitron:Nemes paripák!|Nyikk.|Miért nincs rajtad fék?|Rajtad van?
kalman:Hátas és lovas egyben!|Rollered hány éves?|Két garancia.
tomi:Elektromos párbaj!|Zaj nélkül nem ér.|Csendben is legyőzlek!
#kocsitron
elemer:Nyikk.|Te voltál a kocsim!|Nyikk…|Hol a baba ülése?!
helga:Nyikk!|Mein Wagen! Endlich!
#rozalia
imre:Hosszú utat látok.|Sopron–Bécs.|Oda-vissza. Örökké.
helga:Akciót látok a gömbben.|WO?!|Mögötted, drágám.
valdo:Két szélhámos egy placcon sok.|Te jövőt árulsz, én múltat.|Akkor a jelen szabad.
#imre
ferenc:Kint kétszer ennyi a fogorvos.|Ezért jönnek ide.|Én meg oda. Találkozunk félúton.
valdo:Mennyit adsz egy fizetésért?|Hazait kettőt.|És az egészségemért?
#ferenc
valdo:Fogért mennyit adsz?|Tejfog vagy maradó?|Vegyes. Zsákban.
elemer:Mikor volt utoljára fogorvosnál?|Előtte kenyérért ugrottam be.
#radioleo
erno:Tőled nőtt az eper dinnyényire?|Átmentem a földön.|Köszönöm. És átkozlak.
kalman:Éjjel világítok a körforgalomban.|Te voltál az a lámpa?!|Hét éve intek!
#elemer
tomi:Elvinnél haza?|Hol laksz?|Már nem tudom.|Akkor gyorsan megyünk oda!
#pek
sanyi:Aranykifli nincs, csak sima.|Akkor aranyáron veszem.
erzsi:Jó reggelt, Erzsi néni. A szokásosat?|A szokásosat. Meg a boltot.
patkany:Hajnali háromkor te nyomod a csengőt?|Udvarias vagyok.
marika:Harminc éve viszlek kenyérrel, Marika.|Én meg téged levessel.|Akkor ki kezdi?
geza:Az a péksütemény kakaós csiga volt.|Ne mondd ki a nevét!
bela:A kávéd, Béla. Négykor, mint mindig.|Utolsó?|Azért harcolunk.
pali:Kiteszem neked a maradékot minden este.|Tudom. Ezért fáj ez.
pista:Neked több kávét nem adok.|NEEEEEE!
elemer:Itt a kenyered. Vidd haza.|A kijáratot is becsomagolnád?
norbi:Negyed órája kész kéne lennie.|A kovásznak mondd.|Behívnám egy megbeszélésre.
balint:Hajnali kettőkor is ráérsz?|Akkor kezdek.|Szuper, akkor egykor.
joci:Neked legalább meleg van a munkahelyeden.|Kétszázhúsz fok.|Nálam a csoportban is.
uzemv:Húsz kenyeret kértem.|Kétezret küldtem.|Én neked tanítottam számolni?
nav:A legelső nyugtát kérném. 1992-ből.|Belesütöttem az első kenyérbe.
ellenor:Kötelező a sapka.|Harmincnégy éve rajtam van.|A csatja hiányzik.
tulaj:Emlékszel az első napra?|Húsz kenyér volt.|És mind elfogyott.
los:Emberi kéz a tésztában: kockázat.|Az a recept.
#norbi
sanyi:Tíz percem van rád.|Nálam az a teljes csomag.
marika:Miért nem felel meg a pultkép?|Mert te takarod, aranyom.
pali:Te ki vagy, és miért vagy itt?|Pali. Lakom.|Jó, haladjunk.
balint:Rövid leszek.|Szuper, akkor belefér még három téma.
joci:Hívtalak hétszer.|Azt a hetet láttam.|És?|És elszámoltam.
uzemv:Mikorra ér ide?|Már ott volt.|Mikor?|Amikor nem voltál ott.
nav:Gyorsan, röviden.|Jó. Mennyi?|Túl gyors volt.
ellenor:Bejelentés nélkül jöttem.|Én is.|Akkor ki nyit ajtót?
tulaj:Eredményt akarok.|Jó vagy rossz?|Gyorsat.
los:Megbeszélés: tíz perc.|Végre valaki betartja!|Lejárt.
#joci
sanyi:Hányan dolgoznak nálatok?|Attól függ, hány óra van.|Csak számot kérek!
erzsi:Kezét csókolom, hány szatyor van önnél?|Miért?|Csak szám kell.
pista:Te sem alszol?|Tenemalszolmiattad!|Az üzeneteim éjfélkor mennek.
huba:Miért van beírva jövő péntek?|Mert ott voltam.|Milyen volt?|Hívtak.
elemer:Mióta vagy bent?|Nyolc hónapja.|Én tizenhat éve.
uzemv:Hány kamion jön?|Igen.|Számot kérek!|Sok.
nav:Hétvégén is elérhető?|Az ünnep is hétvége?|Önnek igen.
ellenor:Küldted a képeket?|Küldtem.|Elmosódott.|Én is.
tulaj:Szabadságot kérnék.|Mikorra?|2019-re.
#tulaj
nav:Miért csökkent az üzletek száma?|Lebombáztam őket.|Melyik soron szerepel?
balint:Hány bolt maradt?|Maximum eggyel kevesebb.|Kevesebb, mint mennyi?
uzemv:Mennyi a selejt?|Az összes.|Miért?|Mert szép.
ellenor:Ki engedélyezte a bombázást?|Ön. Két példányban.
los:Kikapcsollak.|Jogosultság nem elegendő.|Én fizettem érted!|Garancián túl.
sanyi:Mit ér egy ilyen bolt?|A vendégeit, uram.|Akkor rossz helyen kerestem az Excelben.
erzsi:Hölgyem, ön a legrégebbi vevőnk.|És maga az, aki bezárja.|Jobbra kellett volna görgetni.
`;
{ let h = ''; for (const l of PBSZ.split('\n')) { if (!l) continue; if (l[0] === '#') { h = l.slice(1); continue; } const i = l.indexOf(':'); PAROS[h + ' ' + l.slice(0, i)] = l.slice(i + 1).split('|').map((s, k) => [k % 2, s]); } }
