/* 14.0 – KOREOGRÁFIA: mind a 126 alaknak saját mozdulatsora. Ugyanebből a leírásból dolgozik a rajz (bab.js) és a találat (fegyp14.js).
   Egy támadás három fő tartása: felkészülés, találat, utómozgás; közte lendület, a végén visszatérés alapállásba.
   Oszlopok: test előre, test le (a térd hajlik), dőlés, fej, hátsó láb, elülső láb, elülső láb emelése, váll, könyök, csukló, kar nyújtása, másik kar, összenyomódás
   Az utómozgás öt száma: test előre, test le, dőlés, váll, könyök. */
(function (G) {
'use strict';
const { min, max, sin, cos, abs, PI } = Math;
G.KOR = {
  /* feszítővas: mélyre guggolva a kampót alá akasztja, aztán testsúllyal felfeszíti */
  gabor0: [[7, 8, .22, .12, -4, 7, 0, .8, .2, .1, 4, .35, 0], [-3, -1, -.15, -.14, -5, 7, 0, -.75, -.4, -.2, 2, -.35, 0], [-5, 1, -.1, -.5, -.15]],
  /* csavarkulcs: ráharap, majd két kézzel visszaránt, a sarkába ül */
  gabor1: [[9, 3, .14, .06, -5, 9, 0, .36, .12, .3, 8, 0, 0], [-8, 5, -.18, -.1, -9, 5, 0, -.6, -.25, .55, -4, 0, 0], [-4, 3, -.08, -.3, -.1]],
  /* szerszámoskocsi: a kalapácskar hátralendül, a satu előbb rászorít */
  gabor2: [[-6, 0, -.08, -.1, 0, 0, 0, -1, -.35, -.2, 0, .55, .02], [10, 1, .09, .14, 0, 0, 0, .66, .4, .35, 3, -.5, -.02], [-3, 0, -.03, .3, .2]],
  /* telefon: magához húzza, gombot nyom, aztán az ellenfél arcába tolja */
  bnorbi0: [[-6, 3, -.12, .16, -3, -1, 0, -.45, -.5, 0, -5, -1.1, 0], [11, 2, .14, -.08, -7, 10, 0, .35, .25, -.3, 9, .6, 0], [6, 1, .06, -.1, -.2]],
  /* futtában vonalat vált: ugró kargörbe előre, a másik kar hátravág */
  bnorbi1: [[-7, 4, -.16, .1, -8, 2, 6, .8, .9, .2, -6, -.6, 0], [12, -3, .2, -.12, -12, 12, 5, -.02, -.08, 0, 8, .8, 0], [5, 2, .08, -.1, 0]],
  /* négy vonal: terpeszben rázkódik, a karok sorban csapnak ki */
  bnorbi2: [[-5, 4, -.1, .12, -6, 4, 0, -.75, -.6, -.3, -3, .3, .04], [9, 1, .1, -.12, -6, 9, 0, .45, .5, .35, 5, -.25, -.02], [3, 2, .04, .15, .2]],
  /* kávé: hátrahúzott csésze, csuklóból-vállból meglöki, a csípője is előrelendül */
  nnorbi0: [[-5, 1, -.12, -.08, -4, 1, 0, .55, .7, -.25, -5, .3, 0], [9, 3, .15, .1, -7, 9, 0, -.2, -.5, .55, 6, -.4, 0], [4, 1, .05, -.05, -.1]],
  /* utasítás: magasra tartott ujj, aztán lesújtó mutatás, dobbantással */
  nnorbi1: [[-4, -1, -.14, -.12, -3, 2, 8, -1.1, -.5, -.1, -3, .2, 0], [7, 3, .16, .12, -6, 9, 0, .22, .15, .05, 6, -.2, 0], [3, 1, .06, .05, 0]],
  /* trón: a hordozók megtorpannak, a trón előrebillen, a lábtartó kicsap */
  nnorbi2: [[-9, 0, -.05, -.1, 0, 0, 0, -.3, 0, 0, -4, .4, .02], [13, 1, .05, .16, 0, 0, 0, .16, 0, 0, 9, -.6, -.03], [-4, 0, -.05, 0, 0]],
  /* laptop: pötyög, aztán két kézzel rácsapja a fedelet, térdre ereszkedve */
  joci0: [[-2, 1, .06, .22, -2, 1, 0, -.35, -.4, -.35, -2, -.3, 0], [6, 8, .2, .2, -5, 8, 0, .42, .35, .5, 4, .4, 0], [2, 4, .08, .15, .1]],
  /* futó gépelés: a laptopot tálcaként tolja, mintha ablakot húzna össze */
  joci1: [[-8, 3, -.12, .15, -7, 0, 5, .25, .5, -.2, -7, 0, 0], [12, 4, .22, -.06, -13, 11, 0, -.14, -.35, .25, 9, 0, 0], [5, 2, .1, -.05, 0]],
  /* a kijelzők egymás után lehajolnak a két cél közé, ő guggolva gépel */
  joci2: [[-3, 6, -.05, .2, -5, 4, 0, -.45, -.3, -.2, -2, .2, .03], [6, 7, .1, .1, -5, 6, 0, .5, .45, .3, 5, -.3, 0], [2, 4, .03, .2, .1]],
  /* péklapát: mélyről, a csípőből meríti alá és felhajítja, sarokra dőlve */
  pek0: [[5, 9, .2, .14, -7, 6, 0, .6, .1, .15, -5, 0, 0], [-1, -2, -.16, -.16, -5, 7, 0, -.8, -.25, -.45, 5, 0, 0], [-3, 1, -.08, -.4, -.1]],
  /* kétkezes sütőlapát: hátraviszi a válla fölé, teljes testtel lecsap */
  pek1: [[-6, 2, -.08, -.1, -3, 0, 1, -1.1, -.25, -.3, -4, 0, 0], [8, 4, .18, .16, -4, 5, 0, .4, .2, .2, 6, 0, 0], [4, 4, .12, .3, .1]],
  /* kemence: két karral kitárja magát, aztán hasból előrelöki az izzót */
  pek2: [[-5, -1, -.13, -.12, -5, 4, 0, -.9, -.7, -.3, -3, .5, -.05], [11, 5, .18, .14, -5, 7, 0, .7, .6, .3, 7, -.35, .07], [4, 3, .06, .3, .2]],
  /* lapátél: baseballütés, a hátsó láb nyújtva marad */
  hos0: [[-9, 3, -.2, .1, -9, 2, 4, -1.1, -.3, -.25, -5, .4, 0], [12, 5, .24, -.08, -13, 12, 0, .7, .2, .2, 6, -.6, 0], [5, 3, .1, .4, .1]],
  /* két lapát: alulról keresztben fel, aztán a másikkal fentről le */
  hos1: [[4, 8, .18, .1, -8, 7, 0, .8, 0, 0, 0, -.5, 0], [6, -2, -.1, -.12, -9, 9, 0, -.9, 0, 0, 6, .5, 0], [3, 3, .05, -.3, 0]],
  /* négy kar: gépütem, minden ütésnél más váll kerül előre */
  hos2: [[-6, 4, -.12, -.08, -7, 5, 0, -.95, -.7, -.4, -4, .35, .03], [11, 3, .14, .1, -7, 9, 0, .7, .6, .4, 7, -.3, -.02], [4, 3, .05, .3, .2]],
  /* terminál: könnyed kitörés, odaérinti, és már húzza is vissza */
  akcio0: [[-4, 0, -.08, -.1, -3, 0, 7, .55, .45, .25, -4, .5, 0], [15, 6, .16, .06, -15, 14, 0, -.12, -.2, -.1, 9, -.7, 0], [2, 1, 0, .1, .1]],
  /* sprint közbeni kétszeres érintés, csípőfordulattal */
  akcio1: [[-6, 2, -.2, .06, -10, 3, 6, .7, .3, .3, -5, 0, 0], [14, 1, .24, -.12, -15, 13, 3, -.18, -.25, .2, 9, 0, 0], [8, 2, .1, .05, 0]],
  /* pénztárkocsi: farol, fékez, a kasszafiók kivágódik */
  akcio2: [[-8, 0, -.12, -.12, 0, 0, 0, 0, 0, 0, -6, -.6, .02], [15, 1, .1, .16, 0, 0, 0, 0, 0, 0, 12, .5, -.03], [-5, 0, -.06, 0, 0]],
  /* vezérlőkar: megmarkolja, és teljes karral átrántja */
  uzemv0: [[-3, 2, -.06, .14, -3, 2, 0, .4, .25, .4, -2, -.8, 0], [4, 6, .13, -.1, -5, 6, 0, -.35, -.2, -.6, 3, .7, 0], [2, 3, .05, -.2, -.1]],
  /* irányváltás: maga felé húzza a kart, közben hátrafelé lépdel */
  uzemv1: [[7, 2, .13, .08, -2, 9, 0, -.3, -.1, -.5, 6, 0, 0], [-7, 5, -.17, -.08, -10, 3, 5, .35, .15, .2, 3, 0, 0], [-3, 2, -.06, .25, .1]],
  /* gyártósor: a kazán hátrahőköl, majd kilöki a veknit */
  uzemv2: [[7, 1, .05, .05, 0, 0, 0, .3, 0, 0, 0, .2, .04], [-9, 0, -.08, -.14, 0, 0, 0, -.55, 0, 0, 0, -.3, -.05], [-4, 0, -.03, -.2, 0]],
  /* kiflipárbaj: oldalra fordul, cső az égnek, aztán vízszintbe csapja és visszarúg */
  sheriff0: [[3, 4, .06, .1, -5, 5, 0, -.9, -.5, -.3, 0, .15, 0], [-7, 1, -.12, -.1, -8, 6, 0, .04, .1, -.22, 5, -.2, 0], [-4, 1, -.06, -.35, -.3]],
  /* kereszttűz: féltérdről két külön szögben */
  sheriff1: [[-2, 9, .08, .06, -8, 6, 0, .5, .4, .2, -3, -.4, 0], [-6, 8, -.1, -.08, -9, 7, 0, -.3, -.2, -.3, 6, .35, 0], [-3, 6, -.05, -.1, 0]],
  /* hat kifli: a poncsó kilebben, csípőből tüzel, törzsből kapja a visszarúgást */
  sheriff2: [[4, 5, .08, .14, -6, 6, 0, .55, .7, .3, -4, .1, .02], [-9, 2, -.14, -.14, -8, 7, 0, -.06, -.15, -.3, 7, -.15, -.02], [-5, 3, -.07, -.1, -.1]],
  /* hüvelykujj: zsebre vágott nyugalom, aztán vállal bedönti a szomszédot */
  helyettes0: [[-7, 1, -.14, .1, -6, 0, 5, .3, .4, .1, -4, .3, 0], [14, 4, .3, -.2, -13, 13, 0, -.15, -.2, .1, 3, .5, 0], [6, 2, .1, -.05, 0]],
  /* tálca: szemből felfogja, talpát megveti, és kitolja */
  helyettes1: [[-6, 6, -.08, .06, -9, 2, 0, .2, 0, 0, 6, .4, .04], [13, 3, .16, -.06, -14, 12, 0, -.2, 0, 0, 30, -.3, -.03], [5, 3, .06, 0, 0]],
  /* pult: a tálcák harmonikaként nyílnak, a kocsi nekirugaszkodik */
  helyettes2: [[-9, 0, -.07, -.06, 0, 0, 0, -.32, 0, 0, -5, .1, .03], [13, 1, .07, .08, 0, 0, 0, .3, 0, 0, 12, -.15, -.03], [4, 0, .02, .1, 0]],
  /* igazolvány: tollal rábök, a tokot csukló felett csattintja */
  elek0: [[-4, 0, -.1, .18, -4, 1, 0, -.55, -.6, -.5, -3, -.4, 0], [10, 4, .18, .06, -8, 11, 0, .38, .4, .6, 7, .6, 0], [4, 2, .07, .2, .1]],
  /* nagyító: megkeresi, aztán a táskát alulról lendíti utána */
  elek1: [[6, 7, .2, .16, -7, 8, 0, .4, .3, .1, 5, -.9, 0], [9, 0, .06, -.12, -11, 10, 0, -.5, -.4, -.2, 1, 1.1, 0], [3, 2, .04, -.2, 0]],
  /* irattár: a teherautó nekifut, két fiók egymás után csap ki */
  elek2: [[-10, 0, -.08, -.14, 0, 0, 0, 0, 0, 0, -10, -.5, .03], [12, 1, .07, .12, 0, 0, 0, 0, 0, 0, 14, .4, -.03], [-5, 0, -.03, 0, 0]],
  /* pecsét: feltekint, magasra emeli, ráejti a testét */
  nav0: [[-3, -2, -.14, -.16, -4, 1, 7, -1, -.35, -.2, -2, .3, 0], [8, 8, .22, .2, -6, 9, 0, .55, .4, .1, 4, -.4, .03], [3, 4, .08, .3, .1]],
  /* számológép és bélyegző: vádlón mutat, majd ledöfi */
  nav1: [[-5, 2, -.16, -.1, -7, -1, 9, -1.1, -.4, .5, -3, .4, 0], [9, 5, .2, .14, -8, 11, 0, .7, .3, -.3, 6, -.35, 0], [4, 3, .08, .4, .1]],
  /* óriásbélyegző: a talp felbillen, és egész súlyával rátoccsan */
  nav2: [[-6, -9, -.18, -.12, 0, 0, 0, -.6, 0, 0, 0, .2, -.09], [8, 3, .1, .16, 0, 0, 0, .45, 0, 0, 2, -.2, .12], [3, 0, .03, .2, 0]],
  /* kasza: hátrahúzza a föld mentén, széles, lassú ívben arat */
  szabi0: [[-6, 3, -.16, .12, 0, 0, 0, -1.2, -.2, -.3, -3, .5, 0], [8, 5, .2, -.08, 0, 0, 0, 1, .1, .25, 5, -.5, 0], [4, 3, .1, .7, .1]],
  /* visszavonás: túlnyúl a célon, és kampóval maga felé rántja */
  szabi1: [[10, 0, .2, .06, 0, 0, 0, .5, .1, .2, 4, 0, 0], [-10, 3, -.2, -.1, 0, 0, 0, -.5, -.2, -.3, -7, 0, 0], [-4, 2, -.08, -.3, 0]],
  /* négy kasza: a palást összezárul, aztán minden penge kinyílik */
  szabi2: [[0, 7, .06, .18, 0, 0, 0, .55, .3, .3, -5, .5, .07], [4, -6, -.06, -.16, 0, 0, 0, -.7, -.3, -.4, 7, -.6, -.07], [2, -2, 0, -.3, -.1]],
  /* rövid fekete: elegáns félfordulat, a kehelyből csuklóval kilöttyint */
  exec0: [[-4, 0, -.08, -.14, -2, 0, 0, -.6, -.5, -.5, -3, .15, 0], [7, 2, .1, .12, -4, 8, 0, .4, .45, .9, 6, -.3, 0], [3, 1, .04, .2, .1]],
  /* dupla felár: a bot kihúzza a talajt, a serleg felülről borít */
  exec1: [[-6, 6, .12, .1, -6, 4, 0, .5, .3, -.2, -4, -.7, .03], [8, -1, -.12, -.14, -7, 10, 0, -.7, -.3, .8, 5, .8, 0], [3, 2, -.03, -.3, 0]],
  /* kehely: jobbra-balra megdől, és a perem fölött kiborul */
  exec2: [[-9, 0, -.24, .1, 0, 0, 0, .4, .2, 0, 0, 0, .02], [10, 1, .28, -.14, 0, 0, 0, -.4, -.2, .4, 3, 0, -.02], [-5, 0, -.12, -.1, 0]],
  /* pergamen: zsebből előkapja, egyetlen rántással kigöngyöli */
  foldes0: [[-5, 2, -.1, -.16, -4, 0, 0, -.6, -.5, -.3, -4, .4, 0], [8, 0, .1, -.1, -6, 9, 0, 1, .5, .3, 6, -.5, 0], [3, 1, .04, .5, .2]],
  /* bot: kétszer a földre koppint, a harmadikra kihajt a búza */
  foldes1: [[-2, -2, -.08, -.16, -3, 2, 5, -.75, -.3, 0, -1, -.5, 0], [4, 7, .14, .14, -5, 6, 0, .3, .1, 0, 4, .6, .03], [2, 3, .05, .1, 0]],
  /* aratás: szoknyás pördülés, a két kar összezárja a kalászokat */
  foldes2: [[-5, 0, -.09, -.1, 0, 0, 0, -.6, -.3, -.2, -5, -.7, -.05], [8, 1, .08, .12, 0, 0, 0, .55, .3, .2, 7, .75, .06], [3, 0, .03, .2, .1]],
  /* ostor: a lovas hátradől, a ló felkapja a fejét, a kar teljes ívben csap */
  hajdu0: [[-4, 0, -.12, -.16, 0, 0, 0, -1.4, -.6, -.3, -3, .2, 0], [5, 1, .08, .1, 0, 0, 0, 1.05, .5, .3, 4, -.2, 0], [1, 0, .02, .5, .1]],
  /* vasalt hurok: a ló hátralép, a lovas két kézzel húz */
  hajdu1: [[7, 1, .1, .12, 0, 0, 0, -1.2, -.4, -.4, 4, .3, 0], [-10, 0, -.2, -.14, 0, 0, 0, .95, .3, -.4, -5, -.3, 0], [-5, 0, -.08, .4, 0]],
  /* zárlatos behajtás: a ló felágaskodik, az ostor fentről sújt */
  hajdu2: [[-7, 0, -.34, -.12, 0, 0, 0, -1.5, -.5, -.3, -2, .3, 0], [9, 1, .12, .14, 0, 0, 0, 1.1, .5, .4, 5, -.3, 0], [3, 0, .04, .5, .2]],
  /* pálca: nagy köröt ír, majd odabök, és hátralép az érkező árutól */
  magus0: [[-3, -1, -.1, -.14, 0, 0, 0, -.75, -.35, -.3, -2, .2, 0], [6, 3, .14, .1, 0, 0, 0, .55, .45, .4, 6, -.25, 0], [-4, 1, -.07, -.2, -.1]],
  /* helycsere: lebegő kitörés, a pálcát átfordítja a feje fölött */
  magus1: [[-7, 4, -.16, .12, -6, 0, 6, -.75, -.3, -.4, -5, 0, 0], [11, -3, .2, -.1, -12, 11, 4, .75, .3, .5, 8, 0, 0], [4, 0, .06, .3, .1]],
  /* örvény: a tölcsér felpörög, aztán a karja kaput szakít */
  magus2: [[-4, 6, -.09, .14, 0, 0, 0, -1.25, -.4, -.4, -4, .2, .08], [7, -7, .12, -.12, 0, 0, 0, .8, .4, .5, 8, -.2, -.08], [3, -2, .04, .3, .1]],
  /* vajsortűz: vállhoz szorítja a kockát, három rövid rúgás a vállban */
  croass0: [[3, 3, .08, .1, -5, 5, 0, .16, .3, .1, -4, 0, .03], [-6, 1, -.12, -.08, -8, 6, 0, -.08, -.2, -.2, 6, 0, -.02], [-3, 1, -.05, 0, 0]],
  /* visszahajtás: behúzza a nyakát, megvárja, aztán ágyúval felel */
  croass1: [[-5, 8, .1, .24, 0, 0, 0, .28, 0, 0, -8, .3, .09], [-9, -1, -.16, -.12, 0, 0, 0, -.12, 0, 0, 9, -.3, -.05], [-5, 0, -.07, 0, 0]],
  /* erőd: hátsó lábaira ül, két löveg felváltva dördül */
  croass2: [[5, 2, .06, .08, 0, 0, 0, .14, 0, 0, -6, .08, .05], [-11, 0, -.1, -.1, 0, 0, 0, -.1, 0, 0, 8, -.05, -.05], [-5, 0, -.04, 0, 0]],
  /* guruló ajánlat: tekézik, egészen a földig hajol */
  kim0: [[-7, 2, -.14, .1, -4, -2, 6, -1.3, -.2, 0, -2, -.4, 0], [10, 10, .3, .1, -13, 12, 0, -3.9, -.2, 0, 8, .4, 0], [5, 5, .14, -2.2, 0]],
  /* két tekercs: egyik ököllel lent, másikkal fent */
  kim1: [[-6, 3, -.12, .1, 0, 0, 0, -.75, -.6, -.3, -5, .5, .03], [11, 3, .18, -.08, 0, 0, 0, .55, .5, .3, 8, -.45, -.02], [4, 2, .06, .2, .1]],
  /* tekercsjármű: helyben kipörög, aztán nekiront */
  kim2: [[-10, 0, -.12, .14, 0, 0, 0, 0, 0, 0, 0, 0, .05], [13, 1, .12, -.12, 0, 0, 0, 0, 0, 0, 0, 0, -.05], [-5, 0, -.05, 0, 0]],
  /* linzerél: frizbimozdulat a mellkas előtt */
  sztal0: [[-6, 3, -.16, .14, -5, 1, 0, .9, .5, .2, -5, .3, 0], [9, 2, .16, -.12, -8, 10, 0, -.8, -.4, -.3, 6, -.4, 0], [4, 1, .07, -.5, -.1]],
  /* pajzs: teljes testtel nekidől, a felső lap elpattan */
  sztal1: [[-7, 5, -.12, .08, 0, 0, 0, -.35, 0, .2, -7, .5, .05], [12, 2, .14, -.08, 0, 0, 0, .28, 0, -.2, 2, -.6, -.04], [5, 2, .07, .1, 0]],
  /* linzerkerék: hátragurul, összelapul, ráhengeredik */
  sztal2: [[-9, 0, -.2, 0, 0, 0, 0, 0, 0, 0, 0, .3, .1], [11, 0, .24, 0, 0, 0, 0, 0, 0, 0, 0, -.3, -.06], [4, 0, .08, 0, 0]],
  /* könyv: becsapja, és porfelhőt ver ki belőle */
  mao0: [[-3, 2, -.09, -.12, -3, 1, 0, -1.15, -.5, -.4, -2, .7, 0], [6, 5, .16, .14, -6, 8, 0, .75, .5, .5, 7, -.8, .03], [2, 3, .05, .3, .1]],
  /* túlkelés: mélyen felhúzza az öklöt, ami útközben megnő */
  mao1: [[-10, 6, -.22, .1, 0, 0, 0, -.9, 0, .2, -8, .5, .04], [13, 1, .22, -.1, 0, 0, 0, .3, 0, 0, 14, -.4, -.03], [4, 2, .07, .1, 0]],
  /* dézsa: a massza leül, aztán kibuggyan és ráborul */
  mao2: [[-4, 5, -.06, .1, 0, 0, 0, -1, -.4, -.3, -3, .4, .13], [7, -4, .1, -.1, 0, 0, 0, .75, .5, .5, 4, -.4, -.13], [2, 0, .03, .3, .1]],
  /* kiflicsel: letérdel, leteszi a csalit, és macskaként hátrál */
  sun0: [[7, 10, .24, .1, -9, 9, 0, .9, .5, .4, 3, .3, 0], [-9, 4, -.14, -.1, -11, 1, 6, -.7, -.5, -.2, -4, -.5, 0], [-5, 2, -.07, -.3, 0]],
  /* lisztcsapda: karjelzés az égre, aztán leint */
  sun1: [[-4, 2, -.1, -.18, 0, 0, 0, -.8, -.35, -.3, -3, .3, 0], [6, 8, .18, .16, 0, 0, 0, .65, .5, .5, 5, -.3, .02], [2, 4, .06, .3, .1]],
  /* legyező: egy lábon perdül, elöl széttárja, majd összecsapja */
  sun2: [[-6, -3, -.18, .16, 0, 0, 0, -.4, 0, -.3, 0, -.5, -.03], [10, -5, .14, -.14, 0, 0, 0, .18, 0, .15, 3, .3, .03], [4, -1, .06, .2, 0]],
  /* füstszünet: mélyre szívja, aztán előrehajolva az arcába fújja */
  ragcsi0: [[-6, -2, -.16, -.26, 0, 0, 0, -.9, -.9, .1, -4, .2, -.05], [8, 4, .2, .16, 0, 0, 0, .3, .3, .1, 3, -.3, .05], [3, 1, .06, .1, 0]],
  /* csészealj: szörfdeszkaként billenti az élére */
  ragcsi1: [[-8, -2, -.34, .12, 0, 0, 0, -.7, -.3, 0, -3, .4, 0], [11, 3, .42, -.2, 0, 0, 0, .8, .3, 0, 3, -.4, 0], [4, 1, .12, .3, 0]],
  /* kávégép: reszket a nyomástól, két csésze egymás után ömlik */
  ragcsi2: [[-4, 3, -.05, .16, 0, 0, 0, -.6, 0, .3, -4, .2, .08], [9, -2, .09, -.14, 0, 0, 0, .6, 0, .5, 7, -.2, -.07], [3, 0, .03, .2, 0]],
  /* harapás: négykézlábra hasal, fejjel előre ugrik */
  eger0: [[-9, 9, .1, -.12, -6, -2, 0, -.6, -.5, 0, -4, -.4, .06], [20, 3, .36, .2, -16, 15, 0, .7, .5, 0, 5, .5, -.04], [6, 5, .1, .2, .1]],
  /* sajtvért: kivédi, aztán a pajzs mögül kiszúr */
  eger1: [[-5, 7, -.06, .14, 0, 0, 0, -.45, 0, .1, -8, .5, .04], [13, 1, .18, -.1, 0, 0, 0, .22, 0, -.1, 6, .9, -.02], [5, 2, .06, .05, 0]],
  /* lándzsa: díszlépés, magasra emelt sajthegy, vezényszóra lesújt */
  eger2: [[-5, -1, -.1, -.14, 0, 0, 0, -.55, 0, 0, -4, .3, 0], [9, 2, .12, .1, 0, 0, 0, 1.05, 0, 0, 8, -.4, 0], [3, 1, .04, .5, 0]],
  /* a bagett: a váll mögül, két kézzel, a hátsó láb elfordul */
  kope0: [[-7, 2, -.22, .14, -6, 1, 5, -.6, 0, -.15, -2, 0, 0], [10, 6, .24, -.1, -11, 11, 0, 2.55, 0, .25, 4, 0, 0], [6, 4, .12, 2, 0]],
  /* gurítás: féltérdre ereszkedik, és két tenyérrel ellöki a gömböt */
  kope1: [[-8, 9, -.06, .14, -5, 5, 0, .35, .5, .2, -7, -.3, 0], [12, 7, .22, -.1, -14, 10, 0, -.12, -.35, -.1, 9, .25, 0], [5, 4, .1, 0, 0]],
  kope1b: [[-6, 4, -.2, .12, -6, 2, 4, -.5, 0, 0, 0, 0, 0], [11, 5, .22, -.1, -12, 11, 0, 2.5, 0, 0, 3, 0, 0], [5, 3, .1, 1.7, 0]],
  /* rekeszjárat: Tüsi lehúzza a fejét és felöklel, Kópé a nyeregben utánalendít */
  kope2: [[-10, 0, -.14, -.1, 0, 0, 0, .9, 0, 0, -5, -.9, .02], [14, 0, .12, .12, 0, 0, 0, -1.4, 0, 0, 9, 1.2, -.02], [5, 0, .04, -.6, .5]],
  /* olvasólecke: a szemüvege fölött kinéz, és a könyv gerincével koppint */
  suni0: [[-3, 1, -.07, .2, -3, 1, 0, -.7, -.35, -.2, -2, 0, 0], [7, 4, .16, .14, -6, 9, 0, .6, .35, .5, 6, 0, 0], [3, 2, .05, .2, .1]],
  /* vonalzó: íves aláhúzás a földön, aztán felfelé pattint */
  suni1: [[5, 6, .16, .14, 0, 0, 0, .8, .2, .2, 2, .2, 0], [7, -1, -.06, -.12, 0, 0, 0, -.75, -.25, -.5, 7, -.2, 0], [3, 1, 0, -.3, -.1]],
  /* könyvtrón: lapoz, felemelkedik és pálcával kört rajzol */
  suni2: [[-6, 1, -.12, -.14, 0, 0, 0, -.9, -.3, -.5, -4, .2, .03], [9, 0, .14, .14, 0, 0, 0, .75, .35, .7, 7, -.2, -.02], [3, 0, .04, .3, .1]],
  /* mérleg: békésen megemeli, aztán a serpenyőt ingaként kilendíti */
  lipot0: [[-2, 0, -.07, .14, 0, 0, 0, .75, .3, .6, -3, 0, 0], [7, 2, .13, -.1, 0, 0, 0, -.4, -.3, -.7, 6, 0, 0], [3, 1, .05, -.1, .1]],
  /* túlsúly: a botot leszúrja, a cipó súlyára a másik serpenyő felrepül */
  lipot1: [[-3, -2, -.1, -.16, 0, 0, 0, -.6, 0, 0, -1, .2, -.03], [4, 6, .1, .16, 0, 0, 0, .3, 0, 0, 3, -.2, .05], [1, 2, .03, .1, 0]],
  /* szárnycsapás: felhúzza magát, és két szárnnyal a földre ver */
  lipot2: [[0, -10, 0, -.14, 0, 0, 0, -.4, -.2, -.3, 0, -.4, -.07], [0, 8, 0, .16, 0, 0, 0, .4, .2, .3, 2, .4, .08], [0, 2, 0, .3, 0]],
  /* botlás: lassan leereszti a botot, aztán meglepően gyorsan kirántja a bokát */
  teknos0: [[4, -3, .12, -.2, 0, 0, 0, .05, 0, .05, 3, .2, 0], [-6, 2, -.12, .1, 0, 0, 0, -.7, -.2, -.35, 5, -.3, 0], [-3, 1, -.05, -.2, 0]],
  /* hátralék: behúzott fejjel, vállból nekiindul a páncél */
  teknos1: [[-9, 0, -.08, .3, 0, 0, 0, -.35, 0, 0, -4, 0, .05], [16, -1, .15, .3, 0, 0, 0, .1, 0, 0, 4, 0, -.03], [6, 2, .1, .1, 0]],
  /* aktalavina: négy lábbal nekifeszül, a fiókok kivágódnak */
  teknos2: [[-9, 3, -.07, -.18, 0, 0, 0, 0, 0, 0, -8, 0, .06], [12, -1, .09, .2, 0, 0, 0, 0, 0, 0, 11, 0, -.05], [-4, 1, -.02, 0, 0]],
  /* gyöngyfüzér: ültében csípőből köröz, a lánc végigfut */
  lama0: [[-4, 0, -.12, .12, 0, 0, 0, -.9, -.5, -.6, -3, .3, .04], [7, -5, .16, -.1, 0, 0, 0, .7, .5, .8, 7, -.3, -.04], [2, -1, .05, .3, .2]],
  /* lebegő pótlék: négy tenyér körbeadja az érmét, aztán eltol */
  lama1: [[-3, 3, -.06, .1, 0, 0, 0, -.7, -.6, -.4, -5, .35, .03], [8, -2, .09, -.08, 0, 0, 0, .5, .6, .5, 9, -.3, -.03], [2, 0, .02, .2, .1]],
  /* aprót kérek: a négy tenyér egymás után pöccint, a feje hintázik */
  lama2: [[-3, 1, -.05, -.14, 0, 0, 0, .5, .5, .5, -5, -.2, .02], [6, -1, .06, .14, 0, 0, 0, -.55, -.5, -.7, 7, .2, -.02], [2, 0, .02, -.2, -.1]],
  /* mákszórás: a rúdon hátradől, csizmával nekirúg, szór */
  lisan0: [[-8, 0, -.16, .1, 0, 0, 0, -.8, -.5, -.3, -3, 0, .02], [10, 0, .18, -.1, 0, 0, 0, .55, .4, .4, 6, 0, -.02], [4, 0, .06, .2, .1]],
  /* három szelet: gerincen végigfutó hullám */
  lisan1: [[-11, 0, -.18, .16, 0, 0, 0, 0, 0, 0, 0, 0, .04], [14, 0, .2, -.16, 0, 0, 0, 0, 0, 0, 0, 0, -.04], [-4, 0, -.06, 0, 0]],
  /* a rúd felágaskodik, a lovas a nyakára hajol, becsapódnak */
  lisan2: [[-7, -5, -.1, .14, 0, 0, 0, -.8, -.4, 0, -2, 0, -.13], [15, 2, .07, -.14, 0, 0, 0, .75, .4, 0, 4, 0, .13], [4, 0, .08, .3, 0]],
  /* nyomtató: hasból köhög egyet, és kilövi a blokkot */
  rkeeper0: [[-6, 4, -.1, .1, -4, 2, 0, -.9, -.7, 0, -4, -.7, .07], [8, 0, .14, -.12, -6, 8, 0, .5, .4, 0, 5, .6, -.05], [3, 1, .05, .2, .1]],
  /* tekercsek: ököllel ráver a saját tetejére, a szalag visszahúz */
  rkeeper1: [[6, 0, .08, 0, 0, 0, 0, -1.1, -.8, 0, 2, -.8, -.04], [-8, 1, -.1, 0, 0, 0, 0, .6, .6, 0, 3, .6, .06], [-4, 0, -.03, .2, .1]],
  /* szalaglábak: két láb kitámaszt, a karja ostorként csavarodik */
  rkeeper2: [[-8, 5, -.12, 0, 0, 0, 0, -1, -.6, -.4, -5, .6, .05], [12, -2, .14, 0, 0, 0, 0, .7, .6, .5, 9, -.6, -.04], [4, 1, .04, .3, .1]],
  /* kattintás: kinyújtott mutatóujj, kétszer rácsap a levegőre */
  los0: [[-4, 0, -.1, -.1, -2, 0, 0, .75, .5, .3, -3, -.6, 0], [9, 5, .15, .12, -6, 8, 0, -.45, -.3, -.4, 7, .5, .04], [3, 2, .05, 0, 0]],
  /* két ablak: robotkarral szétfog és összetol */
  los1: [[0, 5, 0, .1, 0, 0, 0, -.9, -.7, -.4, -5, -.5, .04], [6, 1, .08, -.1, 0, 0, 0, .75, .7, .4, 9, .45, -.03], [2, 1, .02, .3, .2]],
  /* póklábak: a test magasra emelkedik, a karmok egyenként ledöfnek */
  los2: [[-4, -5, -.08, -.12, 0, 0, 0, -.95, -.4, -.3, 0, .15, -.05], [8, 4, .1, .14, 0, 0, 0, .55, .3, .2, 7, -.1, .05], [2, 1, .03, .2, 0]],
  /* fejelés: a test hátrabillen, a homlok előrevágódik */
  keny0: [[-10, 2, -.36, .14, -8, 0, 5, -.4, -.3, 0, -3, -.5, .03], [16, 6, .56, -.12, -13, 13, 0, .2, .1, 0, 3, .5, -.02], [5, 3, .14, .1, 0]],
  /* gorilla: két ököllel a földre ver, a morzsa felpattan */
  keny1: [[-4, -6, -.22, -.1, 0, 0, 0, -.5, 0, 0, 0, -.45, -.07], [7, 2, .16, .12, 0, 0, 0, .15, 0, 0, 3, .15, .08], [2, 0, .04, .1, 0]],
  /* kéregrepedés: feje fölött összekulcsolt ököl, terpeszből sújt */
  keny2: [[-4, 0, -.12, -.14, 0, 0, 0, -.4, -.2, 0, 0, .3, -.05], [7, 5, .16, .14, 0, 0, 0, 1.2, .5, 0, 5, -.4, .07], [2, 2, .05, .5, .1]],
  /* meghajlás: kalapot emel, pukedlizik, és nekigurul a hasa */
  gomboc0: [[-7, 5, -.14, .2, -5, 1, 0, .8, .6, .2, -4, .6, .06], [13, 3, .42, -.1, -10, 12, 0, -.6, -.4, 0, 4, -.6, -.04], [4, 2, .12, -.1, 0]],
  /* bokafogás: a botot megpörgeti és kampóval körbeseper */
  gomboc1: [[4, 2, .14, .1, -6, 5, 0, .3, 0, .1, 5, 0, .03], [-7, 2, -.16, -.12, -9, 6, 0, -1.1, 0, -.5, 6, 0, 0], [-3, 1, -.05, -.4, 0]],
  /* kanál: rátámaszkodik, felugrik, a hasára érkezik */
  gomboc2: [[-2, -8, -.12, -.1, 0, 0, 0, .8, 0, 0, 2, -.6, -.09], [4, 5, .1, .14, 0, 0, 0, -.5, 0, 0, 3, .7, .13], [1, 0, .02, -.1, 0]],
  /* savanyú csepp: felfújja magát, a kupak kipattan */
  oskov0: [[-3, 6, -.08, .1, -4, 2, 0, -.7, -.5, 0, -3, -.7, .12], [6, -4, .2, 0, -6, 8, 0, .6, .5, 0, 5, .8, -.1], [2, 1, .06, .2, .1]],
  /* kifutott: karizmát mutat, aztán nyúlós szálat dob és behúz */
  oskov1: [[8, 1, .14, 0, 0, 0, 0, .8, .4, 0, 9, -.4, -.04], [-8, 5, -.16, 0, 0, 0, 0, -.6, -.5, 0, -5, .4, .06], [-3, 2, -.05, -.2, 0]],
  /* kultúrafölény: két tésztakar hullámként körbezár */
  oskov2: [[-6, 4, -.08, .08, 0, 0, 0, -.8, -.5, -.3, -5, .5, .1], [10, -4, .1, -.08, 0, 0, 0, .8, .6, .5, 9, -.55, -.09], [3, 0, .03, .3, .1]],
  /* teli szatyor: teljes kör a váll fölött, a súly elviszi a testét */
  sanyi0: [[-9, 4, -.2, .1, -9, 1, 5, 1.5, .1, .3, -4, -.5, 0], [12, 3, .22, -.1, -12, 13, 0, -1.7, -.1, -.4, 6, .5, 0], [6, 2, .1, -.8, 0]],
  /* két szatyor: szétdobja, és tapsként összecsapja */
  sanyi1: [[-3, 1, -.09, -.12, 0, 0, 0, -1.2, 0, -.3, -3, .9, -.02], [9, 5, .15, .1, 0, 0, 0, .8, 0, .3, 6, -1, .02], [3, 2, .05, .3, 0]],
  /* kocsi: fékez, a rakomány előreborul, Sanyi felpattan */
  sanyi2: [[-8, 0, -.12, -.12, 0, 0, 0, -.7, -.3, 0, -3, -.6, .02], [11, 0, .16, .2, 0, 0, 0, .5, .3, 0, 4, .6, -.02], [-5, 0, -.06, .1, 0]],
  /* íj: oldalra áll, állig húzza a fánkot, elengedi, a karja hátrapattan */
  dzsingisz0: [[-4, 3, -.08, .1, -6, 6, 0, .5, 1, .3, -9, -.35, 0], [6, 1, .08, -.1, -7, 7, 0, -.15, -.3, -.2, 7, .3, 0], [-2, 1, -.04, .3, .5]],
  /* görkorcsolya: mélyen dőlve gurul, alulról pattintva lő */
  dzsingisz1: [[-8, 0, -.14, .1, 0, 0, 0, .12, 0, 0, -3, 0, .03], [9, 0, .1, -.12, 0, 0, 0, -.12, 0, 0, 2, 0, -.02], [-4, 0, -.05, 0, 0]],
  /* fánkkerék: a karika hátratekeredik, fellök, belőle lő */
  dzsingisz2: [[-10, 0, 0, .1, 0, 0, 0, .16, 0, 0, -3, 0, .05], [14, 0, 0, -.1, 0, 0, 0, -.1, 0, 0, 3, 0, -.04], [-4, 0, 0, 0, 0]],
  /* blokkolóóra: maga elé emeli, kivárja, aztán óraként rákong */
  attila0: [[-6, 5, -.1, .14, -6, 2, 0, -.3, 0, -.2, -6, .4, .03], [12, 3, .18, -.1, -10, 12, 0, .25, 0, .3, 10, -.6, -.02], [4, 2, .07, .1, 0]],
  /* mutatócsere: alul suhintó rövid, felül kaszáló hosszú penge */
  attila1: [[-8, 6, -.18, .1, -8, 2, 4, -1.1, -.4, -.3, -4, .8, 0], [11, 3, .24, -.1, -13, 12, 0, .95, .4, .3, 7, -.9, 0], [4, 3, .08, .5, .1]],
  /* nappal és éjszaka: tengely körül fordul, két irányba vág */
  attila2: [[-6, 2, -.1, .16, 0, 0, 0, -1, -.4, -.3, -4, .4, 0], [9, 1, .1, -.16, 0, 0, 0, .9, .4, .3, 7, -.4, 0], [0, 0, 0, .3, .1]],
  /* sodrójog: a sodrófát megpörgeti a tenyerében, vállról lesújt */
  hengerik0: [[-6, -1, -.16, -.12, -5, 0, 7, -.8, -.2, -.3, -3, .5, 0], [9, 7, .24, .14, -9, 11, 0, 1.15, .4, .5, 5, -.6, .02], [4, 4, .1, .7, .1]],
  /* hatlapos: térden csúszva kinyújtja maga előtt */
  hengerik1: [[-11, 1, -.05, .1, 0, 0, 0, -.12, 0, 0, -2, 0, .04], [15, 0, .05, -.1, 0, 0, 0, .06, 0, 0, 1, 0, -.04], [-3, 0, -.02, 0, 0]],
  /* végkielapítás: hordólovas, hátrahőköl és ráhajt */
  hengerik2: [[-9, 0, -.05, -.14, 0, 0, 0, -.1, 0, 0, -3, -.1, .03], [12, 0, .05, .14, 0, 0, 0, .1, 0, 0, 5, .1, -.03], [-4, 0, -.03, .1, 0]],
  /* egy tekerés: két gyors fordulat a hajtókaron, a fiókot lökéssel üríti */
  makus0: [[-3, 1, -.06, .12, 0, 0, 0, -.35, -.3, 0, -1, 0, .02], [6, 6, .16, .1, 0, 0, 0, .5, .4, 0, 4, 0, .04], [2, 3, .05, .2, .1]],
  /* malomfogás: nekifeszül a hajtórúdnak, megforgatja, visszalöki */
  makus1: [[-9, 2, -.1, .12, 0, 0, 0, .15, 0, 0, -4, 0, .02], [11, 2, .1, -.12, 0, 0, 0, -.14, 0, 0, 5, 0, -.02], [4, 1, .05, 0, 0]],
  /* önuralom: mozdulatlan felsőtest, csak a máköklök dolgoznak */
  makus2: [[0, 2, 0, -.06, 0, 0, 0, .65, 0, 0, -11, -.25, .03], [3, 0, .03, .04, 0, 0, 0, -.45, 0, 0, 14, .2, -.02], [0, 0, 0, -.1, 0]],
  /* háromszögelés: a pajzs mögé bújik, majd a nyárssal kiszúr */
  sandwich0: [[-7, 6, -.12, .12, -7, 2, 0, -.55, -.5, -.2, -6, .9, .02], [13, 3, .2, -.1, -13, 14, 0, .85, .3, .3, 9, -.4, 0], [4, 2, .06, .4, .1]],
  /* bagettroham: hóna alá szorított lándzsa, hosszú kitörés */
  sandwich1: [[-14, 3, -.05, .08, -6, -2, 6, -.07, 0, 0, -8, 0, 0], [19, 6, .08, -.08, -19, 17, 0, .05, 0, 0, 12, 0, 0], [7, 3, .03, 0, 0]],
  /* bucifalosz: a ló felágaskodik, a paták után a lovas döf */
  sandwich2: [[-9, 0, -.26, -.1, 0, 0, 0, -.6, -.2, 0, -4, 0, 0], [12, 1, .14, .12, 0, 0, 0, .75, .3, .2, 8, 0, 0], [3, 0, .03, .3, 0]],
  /* bevágás: párbajállás, egyetlen gyors kitörés, precíz penge */
  julius0: [[-7, 2, -.08, -.1, 0, 0, 0, -.7, -.35, -.2, -5, .5, 0], [13, 5, .14, .08, 0, 0, 0, .95, .5, .4, 9, -.6, 0], [3, 2, .04, .4, .1]],
  /* pajzsütés: karja mögé rejtett perem, vállból kivágja */
  julius1: [[-8, 6, -.16, .14, -9, 1, 0, -.4, 0, .2, -8, .4, .03], [15, 2, .22, -.1, -15, 14, 0, .28, 0, -.2, 6, -1.1, -.02], [5, 2, .07, .1, 0]],
  /* zsemlefal: három légiós egyszerre lép, a vezér karddal int */
  julius2: [[-10, 0, -.06, -.12, 0, 0, 0, -.2, 0, 0, -4, -.8, .02], [14, 1, .06, .12, 0, 0, 0, .12, 0, 0, 7, 1, -.02], [4, 0, .02, 0, 0]]
};
/* ahol nem a fegyver végét jelölő rész, hanem egy másik üt */
G.KFO = { helyettes1: 'tal' };
/* ---- a két fogóízület helye a karon: vállból mérve, a szerszám végéig (könyök, csukló) ---- */
G.KIZ = { x: [.27, .52], pek0: [.3, .5], pek1: [.3, .45], hos0: [.25, .42], szabi0: [.3, .5], szabi1: [.28, .45], hengerik0: [.25, .45], kope0: [.2, .34], sandwich0: [.3, .5], julius0: [.3, .52], attila1: [.25, .4], gabor0: [.28, .5], gabor1: [.25, .45], suni1: [.28, .42], suni2: [.3, .5], exec0: [.35, .65], exec1: [.35, .65], nnorbi0: [.35, .65], bnorbi0: [.35, .65], akcio0: [.35, .62], akcio1: [.35, .62], magus0: [.32, .6], magus1: [.32, .55], foldes0: [.32, .6], lama0: [.32, .6] };
const sm = u => { u = max(0, min(1, u)); return u * u * (3 - 2 * u); }, gy = u => { u = max(0, min(1, u)); return 1 - (1 - u) * (1 - u) * (1 - u); }, NUL = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], DU = {};
const teljes = id => { if (DU[id]) return DU[id]; const q = G.KOR[id]; if (!q) return 0; const [A, C, d] = q, D = C.map(v => v * .4); D[0] = d[0]; D[1] = d[1]; D[2] = d[2]; D[7] = d[3]; D[8] = d[4]; return DU[id] = { A, C, D }; };
/* a tartás a t időpontban (0..1; 0,33-nál indul a csapás); k: hányadik ütés a sorozatban. A könyök és a csukló késve követi a vállat. */
G.koreo = (id, t, k) => {
  const q = teljes(id); if (!q || t === null || t === undefined) return 0; const { A, C, D } = q, o = [], pa = k & 1;
  for (let i = 0; i < 13; i++) {
    const keso = i === 8 ? .025 : i === 9 ? .045 : i === 3 ? .03 : 0; let a = A[i], c = C[i];
    if (k > 0) { /* folytatás: a kar visszakézből jön, a láb továbblép */ if (pa) { if (i > 6 && i < 12) { a = C[i]; c = A[i] * .8; } else if (i === 0) { a = C[0] * .4; c = C[0] + 4; } else if (i === 2) { a = C[2] * .6; c = -C[2] * .4; } else if (i === 5) c = C[5] + 3; } else { if (i > 6 && i < 12) a = A[i] * .8; else a = C[i] * .5; } }
    let v; const u = t - keso;
    if (t < .33) { const w = u / .3; v = w < .22 ? -a * .16 * sm(w / .22) : -a * .16 + a * 1.16 * sm((w - .22) / .78); if (k > 0) v = a; }
    else if (u < .43) v = a + (c * (i === 7 || i === 0 ? 1.08 : 1) - a) * gy((u - .33) / .1);
    else if (t < .5) v = c * (i === 7 || i === 0 ? 1.08 - .08 * sm((u - .43) / .07) : 1);
    else { const d = k > 0 && pa ? c * .4 : D[i]; v = u < .66 ? c + (d - c) * sm((u - .5) / .16) : d * (1 - sm((u - .66) / .34)); }
    o.push(v);
  }
  return o; };
/* a kar és a szerszám sosem kerül a talaj alá: ha leérne, az egész kar annyival kevesebbet fordul. Vissza: [váll, könyök, csukló] */
G.karTalaj = (f, K, P, V, iz, fut, orr, dx) => { if (orr) return [K[7] * .1, 0, 0]; const px = f.cx, g = f.m === 'leb' || f.m === 'siklik' ? f.h * .6 : f.h, cb = cos(K[2] * fut), sb = sin(K[2] * fut), sx = 1 + K[12] * .6, sy = 1 - K[12], y = q => ((q[0] - px) * sx) * sb + ((q[1] - g) * sy) * cb + g - f.h + K[1] * fut; if (V[1] - f.h > -12) return [K[7], K[8], K[9]]; for (let m = 1; m > -.35; m -= .07) { const a = [K[7] * m, K[8] * m, K[9] * m], [L] = G.karPont(P, V, a[0], a[1], a[2], iz, dx); if (max(y(L[3]) + 9, y(L[2]) + 2) < 0) return a; } return [0, 0, 0]; };
/* ezek a nagy tárgyak (pajzs, fiók, ágyú, henger) elcsúsznak a test előtt; a többi kar a vállnál marad, és nyúlik vagy behajlik */
G.KCS = new Set(['sztal1', 'julius1', 'julius2', 'eger1', 'helyettes1', 'helyettes2', 'elek2', 'akcio2', 'teknos2', 'hengerik1', 'hengerik2', 'makus1', 'makus2', 'mao1', 'nnorbi2', 'sandwich1', 'dzsingisz1', 'dzsingisz2', 'croass1', 'croass2', 'croass0', 'attila0', 'kope2', 'joci0', 'joci1']);
/* a karrész három csontja: [forgáspont, könyök, csukló, vég] helyi pontokból a hajlított pontok */
G.karPont = (P, V, r, ko, cs, iz, ny) => { const dx = V[0] - P[0], dy = V[1] - P[1], e = ny ? max(.7, min(1.5, 1 + ny / (iz[1] * Math.hypot(dx, dy) + 1))) : 1, S = [iz[0] * e, (iz[1] - iz[0]) * e, 1 - iz[1]], L = [[P[0], P[1]]], W = [r, r + ko, r + ko + cs]; let x = P[0], y = P[1]; for (let i = 0; i < 3; i++) { const c = cos(W[i]), s = sin(W[i]), a = dx * S[i], b = dy * S[i]; x += a * c - b * s; y += a * s + b * c; L.push([x, y]); } return [L, W, e]; };
})(typeof window !== 'undefined' ? window : globalThis);
