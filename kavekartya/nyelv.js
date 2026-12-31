/* Kávékártya: nyelvválasztó és a vevői oldal szövegei */
var SZOVEG = {
  hu: {
    szintNev: ['Morzsavadász', 'Pogácsapajti', 'Kiflikapitány', 'Csigabajnok', 'Kalácsgróf', 'Kenyérkirály'],
    szintSzoveg: ['Minden nagy kenyér egy morzsával kezdődik.', 'Már melegen tartjuk Önnek a helyét.', 'Ön előtt a kiflik is vigyázzba állnak.', 'Lassan jár, mint a csiga, de a kávéról sosem késik el.', 'Nemesi rang, foszlós belsővel.', 'A korona ropogós, a kávé forró.'],
    aKepen: 'A képen: ', szintTermek: ['Vizes zsemle', 'Sajtos leveles pogácsa', 'Sima kifli', 'Kakaós csiga', 'Lipóti fonott kalács', 'Lipóti kovászos félbarna vekni'],
    mintaFej: 'Így telik meg a kártyája', mintaCim: '10 pecsét után 1\u00a0ajándék kávé jár', lepesCim: 'Így működik', rangCim: 'Hat szint a morzsától a koronáig', rangLead: 'Ahogy gyűlnek a kávéi, úgy lép egyre feljebb. Koppintson egy szintre, és nézze meg közelebbről!', rangGomb: 'Az összes szint', szintTart: '{n}–{m} kávé', szintElert: 'Ezt a szintet már elérte', szintHatra: 'Még {n} kávé eddig a szintig', szintJatek: 'A szintek játékos elismerések, külön kedvezmény nem jár velük.', bezar: 'Bezárás', elozo: 'Előző szint', kov: 'Következő szint', szintLeir: ['Az első kávéval elindul a morzsák nyomában. Egy ropogós zsemle, egy jó kávé, és máris megvan az első zsákmány.', 'Itt már nem egyszerű vendég, hanem cimbora. A pogácsa párban az igazi, a kávé pedig jó társaságban.', 'Átvette a parancsnokságot a reggelek felett. Sapka fel, kifli balra, kávé jobbra!', 'Körről körre haladt, és egyszer sem adta fel. Ez a kitartás bajnokhoz méltó.', 'Három szálból fonja a reggeleit: kávé, kalács és jókedv. Ez már igazi pékségi nemesség.', 'A pékség koronás fője. Ennél feljebb már csak a kovász jut.'],
    szintCim: 'Szintek', szintLead: 'Minden megvásárolt kávé közelebb viszi a következő szinthez. Az elért szintje beváltás után is megmarad.', szintMeg: 'Még {n} kávé: ', szintTop: 'Ön a csúcson van!', szintKezd: 'Innen indul mindenki', szintTol: '{n} kávétól', szintItt: 'Itt tart', lepett: 'Szintet lépett!', koszi: 'Köszönöm!',
    nevKell: 'Adja meg a keresztnevét.', cimKell: 'Adja meg az e-mail-címét.', kodKell: 'Írja be mind a 6 számjegyet.',
    cim: 'Kávékártya | Lipóti Pékség', nyelv: 'Nyelv',
    startCim: 'Regisztráljon, és kezdjen el pontokat gyűjteni az ajándék kávéhoz!', startSzoveg: 'Minden megvásárolt kávé egy pont, vagyis egy pecsét a kártyáján. Tíz pecsét után a 11. kávé a mi ajándékunk.',
    kerem: 'Regisztrálok', van: 'Már van kártyám',
    l1: 'Regisztráljon az e-mail-címével. Alkalmazás és jelszó nem kell.', l2: 'Fizetés előtt mutassa meg a kártyáját. Minden megvásárolt kávé egy pecsét.', l3: 'Tíz pecsét után kérje az ajándék kávéját a pultnál.',
    belCim: 'Jó újra látni!', belSzoveg: 'A következő kávéja már pecsétet ér.', regCim: 'Kérje a kártyáját!', regSzoveg: 'Két adat, és már gyűjtheti is a pecséteket.', nincs: 'Még nincs kártyám',
    nev: 'Keresztnév', email: 'E-mail-cím', emailMiert: 'Ide küldjük a belépőkódját. Jelszó nem kell.',
    elf: ['Elfogadom a részvételi feltételeket, és megismertem az adatkezelési tájékoztatót. ', 'Elolvasom', ''], elfKell: 'A folytatáshoz fogadja el a szabályzatot.',
    kuld: 'Kérem a kódot', vissza: 'Vissza',
    kodCim: 'Írja be a kódot', kodHova: 'A 6 jegyű kódot ide küldtük: ', kodSpam: 'Ha nem találja, nézze meg a levélszemét mappát is.', kod: 'Belépőkód', tovabb: 'Tovább', ujKod: 'Új kódot kérek', ujKodMp: 'Új kód kérhető {n} mp múlva', masik: 'Másik e-mail-cím',
    ujCim: 'Még egy lépés', ujSzoveg: 'Ehhez a címhez még nincs kártya. Adja meg a keresztnevét, és már készen is van.', letrehoz: 'Kérem a kártyámat',
    udv: 'Jó napot, {n}!', meg: 'Még {n} kávé az ajándékig', meg1: 'Még 1 kávé az ajándékig', jar: 'Ajándék kávé jár Önnek!', jar2: '{n} ajándék kávé jár Önnek!',
    kerje: 'Kérje a pultnál.', kerjePlusz: 'Kérje a pultnál. A következő kártyán már {n} pecsét van.', holnap: 'Ma már kapott ajándékot, a következőt holnaptól kérheti.',
    pecsetek: '{n} pecsét a 10-ből', mutassa: 'Fizetés előtt mutassa meg', megujul: 'A kód percenként megújul.', ujra: 'Kód megjelenítése', nincsNet: 'Nincs kapcsolat. A legutóbb ismert állást látja.',
    mKartya: 'Kártyám', mBoltok: 'Üzletek', mSzabaly: 'Szabályok', mFiok: 'Fiók',
    boltCim: 'Itt gyűjtheti a pecséteket', boltSzoveg: 'Az ajándék kávét is ezekben az üzletekben kérheti. Egy üzlet naponta legfeljebb {n} ajándék kávét ad ki.', boltNincs: 'A részt vevő üzletek listája hamarosan megjelenik.', terkep: 'Térkép', tolt: 'Egy pillanat…',
    szabCim: 'Röviden a szabályokról', szab: ['Minden megvásárolt kávé egy pecsét, bármelyik kávét választja.', 'Tíz pecsét után egy ajándék kávé jár. Bármelyik kávét kérheti.', 'Naponta egy ajándék kávé váltható be.', 'Naponta legfeljebb 10 pecsét gyűjthető, és két pecsételés között 15 percnek kell eltelnie.', 'A kártyát a telefonján, fizetés előtt mutassa meg. Képernyőkép nem fogadható el.'], teljes: 'Teljes szabályzat és adatkezelés',
    fiokCim: 'Fiók', kapott: 'Eddig kapott ajándék kávé', elozmeny: 'Legutóbbi pecsétek', elozmenyNincs: 'Itt jelennek majd meg a pecsétjei.', kilep: 'Kilépés', torol: 'Fiók törlése',
    torolKerdes: 'Biztosan törli a fiókját? A fel nem használt pecsétjei, az ajándékai és a szintje is elvesznek, és nem állíthatók vissza.', torolIgen: 'Igen, törlöm', torolNem: 'Mégsem',
    mi: { 'Pecsét': '+{n} pecsét', 'Ajándék kávé': 'Ajándék kávé' }, visszavont: 'visszavonva'
  },
  en: {
    szintNev: ['Crumb Hunter', 'Scone Buddy', 'Croissant Captain', 'Cocoa Snail Champion', 'Brioche Count', 'Bread Royalty'],
    szintSzoveg: ['Every great loaf starts with a crumb.', 'We are keeping a warm spot for you.', 'Even the croissants stand to attention for you.', 'Slow as a snail, but never late for coffee.', 'A noble title with a soft heart.', 'The crown is crusty, the coffee is hot.'],
    aKepen: 'In the picture: ', szintTermek: ['Crusty roll', 'Flaky cheese scone', 'Plain kifli', 'Cocoa snail', 'Lipóti braided brioche', 'Lipóti sourdough loaf'],
    mintaFej: 'How your card fills up', mintaCim: '10 stamps earn you 1\u00a0free coffee', lepesCim: 'How it works', rangCim: 'Six levels, from crumb to crown', rangLead: 'The more coffees you collect, the higher you climb. Tap a level to take a closer look.', rangGomb: 'See all levels', szintTart: '{n}–{m} coffees', szintElert: 'You have already reached this level', szintHatra: 'Coffees to go until this level: {n}', szintJatek: 'Levels are just for fun and carry no extra discount.', bezar: 'Close', elozo: 'Previous level', kov: 'Next level', szintLeir: ['Your first coffee puts you on the trail of the crumbs. A crusty roll, a good coffee, and the first catch is yours.', 'You are no longer just a guest, you are a buddy. Scones are best in pairs, and coffee is best in good company.', 'You have taken command of the mornings. Cap on, croissant to the left, coffee to the right!', 'Round after round, you never gave up. That is the stamina of a true champion.', 'Your mornings are braided from three strands: coffee, brioche and good cheer. True bakery nobility.', 'The crowned head of the bakery. Only the sourdough rises higher.'],
    szintCim: 'Levels', szintLead: 'Every coffee you buy takes you closer to the next level. You keep your level when you claim a free coffee.', szintMeg: '{n} coffee(s) to go: ', szintTop: 'You have reached the top!', szintKezd: 'Everyone starts here', szintTol: 'From {n} coffees', szintItt: 'You are here', lepett: 'Level up!', koszi: 'Thank you!',
    nevKell: 'Please enter your first name.', cimKell: 'Please enter your e-mail address.', kodKell: 'Please enter all 6 digits.',
    cim: 'Coffee card | Lipóti Pékség', nyelv: 'Language',
    startCim: 'Register and start collecting points towards your free coffee!', startSzoveg: 'Every coffee you buy is one point, which means one stamp on your card. After ten stamps, your 11th coffee is on us.',
    kerem: 'Register', van: 'I already have a card',
    l1: 'Register with your e-mail address. No app, no password.', l2: 'Show your card before you pay. Every coffee you buy earns a stamp.', l3: 'After ten stamps, ask for your free coffee at the counter.',
    belCim: 'Good to see you again!', belSzoveg: 'Your next coffee earns a stamp.', regCim: 'Get your card!', regSzoveg: 'Two details and you can start collecting stamps.', nincs: 'I do not have a card yet',
    nev: 'First name', email: 'E-mail address', emailMiert: 'We will send your sign-in code here. No password needed.',
    elf: ['I accept the terms of participation and have read the privacy notice. ', 'Read them here', ''], elfKell: 'Please accept the terms to continue.',
    kuld: 'Send me the code', vissza: 'Back',
    kodCim: 'Enter the code', kodHova: 'We sent a 6-digit code to: ', kodSpam: 'If you cannot find it, check your spam folder.', kod: 'Sign-in code', tovabb: 'Continue', ujKod: 'Send a new code', ujKodMp: 'New code available in {n} s', masik: 'Use another e-mail',
    ujCim: 'One more step', ujSzoveg: 'There is no card for this address yet. Enter your first name and you are done.', letrehoz: 'Get my card',
    udv: 'Hello, {n}!', meg: '{n} coffees to go until your free one', meg1: '1 coffee to go until your free one', jar: 'You have a free coffee!', jar2: 'You have {n} free coffees!',
    kerje: 'Ask for it at the counter.', kerjePlusz: 'Ask for it at the counter. Your next card already has {n} stamps.', holnap: 'You have had a free coffee today. You can ask for the next one from tomorrow.',
    pecsetek: '{n} of 10 stamps', mutassa: 'Show this before you pay', megujul: 'The code renews every minute.', ujra: 'Show the code', nincsNet: 'No connection. This is your last known balance.',
    mKartya: 'My card', mBoltok: 'Shops', mSzabaly: 'Rules', mFiok: 'Account',
    boltCim: 'Where to collect stamps', boltSzoveg: 'You can also claim your free coffee in these shops. Each shop gives out up to {n} free coffees a day.', boltNincs: 'The list of participating shops is coming soon.', terkep: 'Map', tolt: 'One moment…',
    szabCim: 'The rules in short', szab: ['Every coffee you buy earns a stamp, whichever coffee you choose.', 'Ten stamps earn you a free coffee. You can choose any coffee.', 'You can claim one free coffee a day.', 'You can collect up to 10 stamps a day, with at least 15 minutes between two visits.', 'Show the card on your phone before you pay. Screenshots are not accepted.'], teljes: 'Full terms and privacy notice',
    fiokCim: 'Account', kapott: 'Free coffees so far', elozmeny: 'Recent stamps', elozmenyNincs: 'Your stamps will appear here.', kilep: 'Sign out', torol: 'Delete account',
    torolKerdes: 'Are you sure you want to delete your account? You will lose your unused stamps, free coffees and level, and they cannot be restored.', torolIgen: 'Yes, delete it', torolNem: 'Cancel',
    mi: { 'Pecsét': '+{n} stamp(s)', 'Ajándék kávé': 'Free coffee' }, visszavont: 'cancelled'
  },
  de: {
    szintNev: ['Krümeljäger', 'Pogatschen-Kumpel', 'Kipferl-Kapitän', 'Schnecken-Champion', 'Zopfgraf', 'Brot-Majestät'],
    szintSzoveg: ['Jedes große Brot beginnt mit einem Krümel.', 'Ihr Platz ist schon vorgewärmt.', 'Vor Ihnen stehen selbst die Kipferl stramm.', 'Langsam wie eine Schnecke, aber nie zu spät zum Kaffee.', 'Ein edler Titel mit weichem Herzen.', 'Die Krone ist knusprig, der Kaffee heiß.'],
    aKepen: 'Im Bild: ', szintTermek: ['Knuspriges Brötchen', 'Blätterteig-Pogatsche mit Käse', 'Kipferl', 'Kakaoschnecke', 'Lipóti Hefezopf', 'Lipóti Sauerteigbrot'],
    mintaFej: 'So füllt sich Ihre Karte', mintaCim: 'Für 10 Stempel gibt es 1\u00a0Gratiskaffee', lepesCim: 'So funktioniert es', rangCim: 'Sechs Stufen vom Krümel zur Krone', rangLead: 'Je mehr Kaffees Sie sammeln, desto höher steigen Sie. Tippen Sie auf eine Stufe und sehen Sie genauer hin!', rangGomb: 'Alle Stufen ansehen', szintTart: '{n}–{m} Kaffees', szintElert: 'Diese Stufe haben Sie schon erreicht', szintHatra: 'Kaffees bis zu dieser Stufe: {n}', szintJatek: 'Die Stufen sind eine spielerische Anerkennung ohne zusätzlichen Rabatt.', bezar: 'Schließen', elozo: 'Vorherige Stufe', kov: 'Nächste Stufe', szintLeir: ['Mit dem ersten Kaffee folgen Sie der Spur der Krümel. Ein knuspriges Brötchen, ein guter Kaffee, und die erste Beute ist gemacht.', 'Hier sind Sie nicht mehr nur Gast, sondern Kumpel. Pogatschen schmecken zu zweit am besten, Kaffee in guter Gesellschaft.', 'Sie haben das Kommando über den Morgen übernommen. Mütze auf, Kipferl links, Kaffee rechts!', 'Runde um Runde und niemals aufgegeben. So viel Ausdauer hat nur ein echter Champion.', 'Ihr Morgen ist aus drei Strängen geflochten: Kaffee, Hefezopf und gute Laune. Das ist echter Bäckereiadel.', 'Das gekrönte Haupt der Bäckerei. Höher steigt nur noch der Sauerteig.'],
    szintCim: 'Stufen', szintLead: 'Jeder gekaufte Kaffee bringt Sie der nächsten Stufe näher. Ihre Stufe bleibt auch nach dem Einlösen erhalten.', szintMeg: 'Noch {n} Kaffee(s): ', szintTop: 'Sie sind ganz oben!', szintKezd: 'Hier starten alle', szintTol: 'Ab {n} Kaffees', szintItt: 'Ihre Stufe', lepett: 'Stufe geschafft!', koszi: 'Danke!',
    nevKell: 'Bitte geben Sie Ihren Vornamen ein.', cimKell: 'Bitte geben Sie Ihre E-Mail-Adresse ein.', kodKell: 'Bitte geben Sie alle 6 Ziffern ein.',
    cim: 'Kaffeekarte | Lipóti Pékség', nyelv: 'Sprache',
    startCim: 'Registrieren Sie sich und sammeln Sie Punkte für Ihren Gratiskaffee!', startSzoveg: 'Jeder gekaufte Kaffee ist ein Punkt, also ein Stempel auf Ihrer Karte. Nach zehn Stempeln ist der 11. Kaffee unser Geschenk.',
    kerem: 'Registrieren', van: 'Ich habe schon eine Karte',
    l1: 'Registrieren Sie sich mit Ihrer E-Mail-Adresse. Ohne App und ohne Passwort.', l2: 'Zeigen Sie Ihre Karte vor dem Bezahlen. Für jeden gekauften Kaffee gibt es einen Stempel.', l3: 'Nach zehn Stempeln erhalten Sie an der Theke Ihren Gratiskaffee.',
    belCim: 'Schön, dass Sie wieder da sind!', belSzoveg: 'Ihr nächster Kaffee bringt einen Stempel.', regCim: 'Holen Sie sich Ihre Karte!', regSzoveg: 'Zwei Angaben, und schon können Sie Stempel sammeln.', nincs: 'Ich habe noch keine Karte',
    nev: 'Vorname', email: 'E-Mail-Adresse', emailMiert: 'Hierhin senden wir Ihren Anmeldecode. Ein Passwort ist nicht nötig.',
    elf: ['Ich akzeptiere die Teilnahmebedingungen und habe die Datenschutzhinweise zur Kenntnis genommen. ', 'Hier lesen', ''], elfKell: 'Bitte akzeptieren Sie die Bedingungen, um fortzufahren.',
    kuld: 'Code anfordern', vissza: 'Zurück',
    kodCim: 'Code eingeben', kodHova: 'Wir haben einen 6-stelligen Code gesendet an: ', kodSpam: 'Falls Sie ihn nicht finden, sehen Sie bitte im Spam-Ordner nach.', kod: 'Anmeldecode', tovabb: 'Weiter', ujKod: 'Neuen Code anfordern', ujKodMp: 'Neuer Code in {n} s möglich', masik: 'Andere E-Mail-Adresse',
    ujCim: 'Nur noch ein Schritt', ujSzoveg: 'Zu dieser Adresse gibt es noch keine Karte. Geben Sie Ihren Vornamen ein, dann ist sie fertig.', letrehoz: 'Karte anfordern',
    udv: 'Guten Tag, {n}!', meg: 'Noch {n} Kaffees bis zum Geschenk', meg1: 'Noch 1 Kaffee bis zum Geschenk', jar: 'Ein Gratiskaffee wartet auf Sie!', jar2: '{n} Gratiskaffees warten auf Sie!',
    kerje: 'Fragen Sie an der Theke danach.', kerjePlusz: 'Fragen Sie an der Theke danach. Stempel auf der nächsten Karte: {n}.', holnap: 'Sie haben heute schon einen Gratiskaffee erhalten. Den nächsten gibt es ab morgen.',
    pecsetek: '{n} von 10 Stempeln', mutassa: 'Vor dem Bezahlen zeigen', megujul: 'Der Code wird jede Minute erneuert.', ujra: 'Code anzeigen', nincsNet: 'Keine Verbindung. Sie sehen den letzten bekannten Stand.',
    mKartya: 'Karte', mBoltok: 'Filialen', mSzabaly: 'Regeln', mFiok: 'Konto',
    boltCim: 'Hier sammeln Sie Stempel', boltSzoveg: 'Auch den Gratiskaffee erhalten Sie in diesen Filialen. Jede Filiale gibt höchstens {n} Gratiskaffees am Tag aus.', boltNincs: 'Die Liste der teilnehmenden Filialen folgt in Kürze.', terkep: 'Route', tolt: 'Einen Moment…',
    szabCim: 'Die Regeln in Kürze', szab: ['Für jeden gekauften Kaffee gibt es einen Stempel, egal welche Sorte.', 'Zehn Stempel ergeben einen Gratiskaffee. Die Sorte wählen Sie frei.', 'Pro Tag können Sie einen Gratiskaffee einlösen.', 'Pro Tag sind höchstens 10 Stempel möglich, mit mindestens 15 Minuten Abstand zwischen zwei Besuchen.', 'Zeigen Sie die Karte vor dem Bezahlen auf Ihrem Handy. Screenshots werden nicht akzeptiert.'], teljes: 'Alle Bedingungen und Datenschutz',
    fiokCim: 'Konto', kapott: 'Bisherige Gratiskaffees', elozmeny: 'Letzte Stempel', elozmenyNincs: 'Hier erscheinen Ihre Stempel.', kilep: 'Abmelden', torol: 'Konto löschen',
    torolKerdes: 'Möchten Sie Ihr Konto wirklich löschen? Ihre nicht eingelösten Stempel, Gratiskaffees und Ihre Stufe gehen verloren und können nicht wiederhergestellt werden.', torolIgen: 'Ja, löschen', torolNem: 'Abbrechen',
    mi: { 'Pecsét': '+{n} Stempel', 'Ajándék kávé': 'Gratiskaffee' }, visszavont: 'storniert'
  }
};
/* A nyelvválasztó egy <div id="nyelv"> elembe kerül; váltáskor a megadott függvény fut le. */
function nyelvvalaszto(valtaskor) {
  var NEV = { hu: 'Magyar', en: 'English', de: 'Deutsch' };
  var ZASZLO = {
    hu: '<path fill="#ce2939" d="M0 0h30v7H0z"/><path fill="#fff" d="M0 7h30v6H0z"/><path fill="#477050" d="M0 13h30v7H0z"/>',
    de: '<path d="M0 0h30v7H0z"/><path fill="#d00" d="M0 6.7h30v6.7H0z"/><path fill="#ffce00" d="M0 13.4h30V20H0z"/>',
    en: '<path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="m0 0 30 20M30 0 0 20"/><path stroke="#c8102e" stroke-width="1.6" d="m0 0 30 20M30 0 0 20"/><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>'
  };
  var zaszlo = function (n) { return '<svg class="zaszlo" viewBox="0 0 30 20" aria-hidden="true">' + ZASZLO[n] + '</svg>'; };
  var hely = document.getElementById('nyelv');
  hely.innerHTML = '<button type="button" id="nyelvGomb" aria-haspopup="true" aria-expanded="false"></button><div id="nyelvLista" hidden>' +
    Object.keys(NEV).map(function (n) { return '<button type="button" lang="' + n + '" data-ny="' + n + '">' + zaszlo(n) + NEV[n] + '</button>'; }).join('') + '</div>';
  var gomb = hely.querySelector('#nyelvGomb'), lista = hely.querySelector('#nyelvLista');
  function nyit(be) { lista.hidden = !be; gomb.setAttribute('aria-expanded', be); }
  function allit(n) {
    KK.nyelv = n; document.documentElement.lang = n;
    gomb.innerHTML = zaszlo(n) + '<span>' + NEV[n] + '</span><svg viewBox="0 0 12 8" width="12" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    gomb.setAttribute('aria-label', SZOVEG[n].nyelv + ': ' + NEV[n]);
    lista.querySelectorAll('button').forEach(function (g) { if (g.dataset.ny === n) g.setAttribute('aria-current', 'true'); else g.removeAttribute('aria-current'); });
    valtaskor(SZOVEG[n], n);
  }
  gomb.onclick = function () { nyit(lista.hidden); if (!lista.hidden) lista.querySelector('[aria-current]').focus(); };
  lista.onclick = function (e) { var g = e.target.closest('button'); if (!g) return; KK.ir('nyelv', g.dataset.ny); nyit(false); allit(g.dataset.ny); gomb.focus(); };
  document.addEventListener('click', function (e) { if (!hely.contains(e.target)) nyit(false); });
  hely.addEventListener('keydown', function (e) { if (e.key === 'Escape') { nyit(false); gomb.focus(); } });
  // Első megnyitáskor a telefon nyelve számít: ha a magyar szerepel a beállított nyelvek között, magyar.
  var kert = (navigator.languages || [navigator.language || 'hu']).map(function (x) { return x.slice(0, 2).toLowerCase(); });
  var n = KK.olvas('nyelv');
  allit(NEV[n] ? n : kert.indexOf('hu') >= 0 ? 'hu' : kert[0] === 'de' ? 'de' : 'en');
}
