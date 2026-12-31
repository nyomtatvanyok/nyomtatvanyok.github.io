/**
 * Lipóti – Zárós papír: súgók („Hol találod meg?”) és szerkesztői belépés
 * ----------------------------------------------------------------------
 * Ez a Google Apps Script egy Google Sheethez tartozik. A Sheetben:
 *   • „Súgók” fül: minden mezőhöz a magyarázat, a kép (a kép a Google Drive-on van), és hogy a dolgozók lássák-e az „i” gombot.
 *   • „Szerkesztők” fül: akik beléphetnek (E-mail, Név, Jelszó, Szerep: admin / szerkesztő).
 *     Az admin a felületen („Szerkesztők kezelése”) tud szerkesztőt felvenni, jelszót módosítani és törölni.
 *
 * Beállítás (egyszer):
 *   1. Hozz létre egy új Google Sheetet, pl. „Zárós papír – súgók”.
 *   2. Bővítmények → Apps Script. Töröld ki, ami ott van, és másold be ezt az egész fájlt. Mentés.
 *   3. Felül válaszd a „beallitas” függvényt, és kattints a Futtatás gombra. Engedélyezd a hozzáférést.
 *      Ez létrehozza a két fület és a képek mappáját a Drive-on.
 *   4. A „Szerkesztők” fülre írd be a szerkesztőket: E-mail | Név | Jelszó.
 *      A jelszót elég sima szövegként beírni: az első sikeres belépéskor a rendszer titkosítja.
 *   5. Telepítés → Új telepítés → Típus: Webalkalmazás.
 *      Végrehajtás mint: Én. Hozzáférés: Bárki. → Telepítés. Másold ki a „…/exec” végű címet.
 *   6. Ezt a címet kell beírni a zarospapir/index.html fájlba a SUGO_API = '' idézőjelei közé.
 *
 * Kód módosítása után: Telepítés → Telepítések kezelése → ceruza → Verzió: Új verzió → Telepítés.
 * (Így a cím ugyanaz marad.) *
 * Önálló telepítés másik Google fiókból (pl. a céges Workspace fiókból, hogy a riport e-mailek onnan menjenek):
 *   1. A „Zárós papír” mappát oszd meg ezzel a fiókkal szerkesztőként (a súgók táblázata és az archívum is benne van).
 *   2. Ezzel a fiókkal: script.google.com → Új projekt → másold be ezt az egész fájlt → Mentés.
 *   3. Felül válaszd a „riportBeallitas” függvényt → Futtatás → engedélyezd (Drive, táblázatok, e-mail küldés).
 *   4. Telepítés → Új telepítés → Webalkalmazás. Végrehajtás mint: Én. Hozzáférés: Bárki. → a „…/exec” címet a SUGO_API-ba.
 *   A levelek attól a fióktól mennek, amelyik telepítette. A szerkesztőknek egyszer újra be kell lépniük.
 */

var LAP_SUGOK = 'Súgók';
var LAP_SZERK = 'Szerkesztők';
var TOKEN_NAP = 30;            // ennyi napig marad bejelentkezve a szerkesztő
var MAX_HIBA = 5;              // ennyi rossz jelszó után 15 percre zár
var MAX_KEP_BAJT = 4 * 1024 * 1024;
var ARCHIV_MAPPA = '1WFVhxwyJulvW56b_wpZUspuMtuSIhTKa';   // „Zárási papírok archívuma” a Google Drive-on
var QR_MAPPA = '1o6mVFTy7PP7uqqzYu9-vT4rdeHtUH45Y';    // „Zárós papír – QR kódok” a Google Drive-on (boltonként egy QR-kód)
var MAX_ZARAS_BAJT = 12 * 1024 * 1024;
var MAX_ARCHIV_ORANKENT = 150;   // az összes bolt együtt, óránként
/* Csak ezekbe a boltmappákba lehet menteni (a Zárási melléklet füleinek nevei). */
var BOLTOK = ['Oroszlány', 'Tatabánya', 'Bp, Bécsi út', 'Bp, Kőris utca', 'Dunakeszi, Auchan', 'Dunakeszi, Fő út', 'Bp, Békásmegyeri Piac',
  'Tahitótfalu', 'Bp, Csillag Center', 'Bp, Római tér', 'Bp, Nyugati tér', 'Bp, Újpest központ', 'Bp, Thököly út', 'Budakalász', 'Szentendre',
  'Bp, Gazdagrét', 'Bp, Rózsakert', 'Szhely, Fő tér', 'Szhely, Király', 'Szhely, Szűrcsapó', 'Szhely, Tesco', 'Győr, Arany', 'Győr, Bercsényi Liget',
  'Győr, ETO Park', 'Győr, Pláza', 'Győr, Interspar', 'Győr, Rónay', 'Győr, Vásárcsarnok', 'Balatonfüred', 'Sopron, Ágfalvi út',
  'Sopron, Buszpályaudvar', 'Sopron, Tesco', 'Móvár, Magyar utca', 'Móvár, Kossuth utca'];
/* A súgók táblázata és a Drive mappák (így a program önállóan, másik Google fiókból telepítve is megtalálja őket). */
var SUGO_TABLA = '15Aqvcylrh7_Hlejs7kD1Zg8qp7pHIKqlUZ7SwofeEbg';   // „Zárós papír – súgók”
var ZAROS_MAPPA = '1qoL_alsEmVjpaTZABqjb0DGAphzqJplA';          // „Zárós papír” mappa
var KEP_MAPPA_ALAP = '15ONu9uiVdrWjbKcIa0-sOE4xxqF6tpGj';       // „Zárós papír – súgóképek”
function tabla() { return SpreadsheetApp.getActive() || SpreadsheetApp.openById(SUGO_TABLA); }

/* ===================== Belépési pont ===================== */

function doGet() {
  return valasz({ ok: true, data: { nev: 'Lipóti – Zárós papír súgók', verzio: '2026.12.31. – rossz napra került zárás áthelyezése a javításnál (admin és területi vezető)', ido: new Date().toISOString() } });
}

function doPost(e) {
  try {
    var keres = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var action = String(keres.action || '');
    var p = keres.payload || {};
    var kulcs = String(keres.key || '');
    try { egyszeriTorlesek(); } catch (e) { console.error(e && e.stack || e); }
    switch (action) {
      case 'sugok':   sugokepekRendezeseEgyszer(); return ok(sugokOlvas());
      case 'kep':     return ok(kepOlvas(p.id));
      case 'belepes': return ok(belepes(p.email, p.jelszo));
      case 'en':      var t = belepettKell(kulcs); belepesIdoIr(t.email); return ok({ email: t.email, nev: t.nev, admin: t.admin, szerep: t.szerep, boltok: t.boltok });
      case 'kilepes': tokenTorol(kulcs); return ok({});
      case 'mentes':  return ok(mentes(szerkesztoKell(kulcs), p));
      case 'atvetel': return ok(atvetel(szerkesztoKell(kulcs), p));
      case 'szerkesztok':      return ok(szerkesztokLista(adminKell(kulcs)));
      case 'szerkesztoMent':   return ok(szerkesztoMent(adminKell(kulcs), p));
      case 'szerkesztoTorol':  return ok(szerkesztoTorol(adminKell(kulcs), p));
      case 'sajatJelszo':      return ok(sajatJelszo(belepettKell(kulcs), p));
      case 'vezetoZarasok':    return ok(vezetoZarasok(belepettKell(kulcs), p));
      case 'vezetoKep':        return ok(vezetoKep(belepettKell(kulcs), p));
      case 'athelyezInfo':     return ok(athelyezInfo(belepettKell(kulcs), p));
      case 'zarasArchiv':      return ok(zarasArchiv(p));
      case 'elozoAllas':       return ok(elozoAllas(p));
      case 'qrMentes':         return ok(qrMentes(szerkesztoKell(kulcs), p));
      case 'riportBeall':      return ok(riportBeall(adminKell(kulcs)));
      case 'riportMent':       return ok(riportMent(adminKell(kulcs), p));
      case 'riportProba':      return ok(riportProba(adminKell(kulcs), p));
      case 'hajnaliMent':      return ok(hajnaliMent(adminKell(kulcs), p));
      case 'hajnaliKuld':      return ok(hajnaliKuld(adminKell(kulcs), p));
      case 'hianyzoMent':      return ok(hianyzoMent(adminKell(kulcs), p));
      case 'tegnapiZaras':     return ok(tegnapiZaras(p));
      case 'vanZaras':         return ok(vanZaras(p));
      case 'zarasMegvan':      return ok(zarasMegvan(p));
      case 'zarasLista':       return ok(zarasLista(belepettKell(kulcs), p));
      case 'zarasTorol':       return ok(zarasTorol(adminKell(kulcs), p));
      default:        return hiba('Ismeretlen kérés.', 'BAD');
    }
  } catch (err) {
    if (err && err.kod) return hiba(err.message, err.kod);
    console.error(err && err.stack || err);
    if (/^(hajnali|hianyzo|riport)/.test(action)) return hiba('Hiba történt a szerveren: ' + String(err && err.message || err).slice(0, 300), 'SERVER');   // admin funkcióknál a pontos ok is látszik
    return hiba('Hiba történt a szerveren. Próbáld újra pár perc múlva.', 'SERVER');
  }
}

function valasz(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function ok(data) { return valasz({ ok: true, data: data }); }
function hiba(szoveg, kod) { return valasz({ ok: false, error: szoveg, code: kod || 'ERR' }); }
function dob(szoveg, kod) { var e = new Error(szoveg); e.kod = kod; throw e; }

/* ===================== Súgók ===================== */

function sugokOlvas() {
  var cache = CacheService.getScriptCache();
  var c = cache.get('sugok');
  if (c) return JSON.parse(c);
  var lap = lapKell(LAP_SUGOK);
  var adat = lap.getDataRange().getValues();
  var ki = {};
  for (var i = 1; i < adat.length; i++) {
    var k = String(adat[i][0] || '').trim();
    if (!k) continue;
    var l = String(adat[i][6] || '').trim().toLowerCase();
    ki[k] = { szoveg: String(adat[i][2] || ''), kepId: String(adat[i][3] || '') || null, lathato: l === '' ? null : l === 'igen' };
  }
  cache.put('sugok', JSON.stringify(ki), 600);
  return ki;
}

function kepOlvas(id) {
  id = String(id || '');
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) dob('Hibás kép.', 'BAD');
  var sugok = sugokOlvas(), van = false;
  for (var k in sugok) if (sugok[k].kepId === id) { van = true; break; }
  if (!van) dob('Ez a kép már nincs meg.', 'NOTFOUND');
  var blob = DriveApp.getFileById(id).getBlob();
  return { mime: blob.getContentType() || 'image/jpeg', base64: Utilities.base64Encode(blob.getBytes()) };
}

function mentes(szerk, p) {
  var kulcs = String(p.kulcs || '').trim();
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(kulcs)) dob('Hibás mező.', 'BAD');
  var szoveg = String(p.szoveg || '').slice(0, 20000);
  var cim = String(p.cim || kulcs).slice(0, 200);

  var zar = LockService.getScriptLock();
  zar.waitLock(20000);
  try {
    var lap = lapKell(LAP_SUGOK);
    var adat = lap.getDataRange().getValues();
    var sor = -1;
    for (var i = 1; i < adat.length; i++) if (String(adat[i][0]).trim() === kulcs) { sor = i + 1; break; }
    var regiKep = sor > 0 ? String(adat[sor - 1][3] || '') : '';
    var kepId = p.kepMarad ? regiKep : '';

    if (p.kep && p.kep.base64) {
      var mime = String(p.kep.mime || 'image/jpeg');
      if (!/^image\/(jpeg|png|webp|gif)$/.test(mime)) dob('Csak JPG vagy PNG képet tölthetsz fel.', 'BAD');
      var bajtok = Utilities.base64Decode(p.kep.base64);
      if (bajtok.length > MAX_KEP_BAJT) dob('A kép túl nagy. Válassz kisebb képet.', 'BAD');
      var kepBolt = BOLTOK.indexOf(String(p.bolt || '')) >= 0 ? String(p.bolt) : '';
      var fajl = sugokepBoltMappa(kepBolt).createFile(Utilities.newBlob(bajtok, mime, sugokepNev(kepBolt, kulcs, cim, mime)));   // a bolt saját mappájába, beszédes névvel: bolt + melyik mező magyarázata
      kepId = fajl.getId();
    }
    if (regiKep && regiKep !== kepId) { try { DriveApp.getFileById(regiKep).setTrashed(true); } catch (e) {} }

    var most = Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm');
    var lathato = p.lathato === true ? 'igen' : (p.lathato === false ? 'nem' : '');
    var ertek = [[kulcs, cim, szoveg, kepId, most, szerk.nev || szerk.email, lathato]];
    if (sor > 0) lap.getRange(sor, 1, 1, 7).setValues(ertek);
    else { lap.appendRow(ertek[0]); formaz(lap); }
    CacheService.getScriptCache().remove('sugok');
    return { szoveg: szoveg, kepId: kepId || null, lathato: lathato === '' ? null : lathato === 'igen' };
  } finally {
    zar.releaseLock();
  }
}

/**
 * Beállítások átvétele másik boltból EGY kéréssel: a magyarázatok, képletek sorait átmásolja,
 * a képeket a Drive-on belül másolja (letöltés/feltöltés nélkül) a cél bolt mappájába, beszédes névvel.
 * p.cel: a cél bolt neve; p.parok: [{ honnan, hova, cim }]
 */
function atvetel(szerk, p) {
  var cel = String(p.cel || '');
  if (BOLTOK.indexOf(cel) < 0) dob('Ismeretlen bolt.', 'BAD');
  var parok = Array.isArray(p.parok) ? p.parok.slice(0, 200) : [];
  var jo = /^[A-Za-z0-9_-]{1,60}$/;
  // 1) olvasás és képmásolás zár nélkül, így több kérés párhuzamosan dolgozhat
  var adat = lapKell(LAP_SUGOK).getDataRange().getValues(), sorok = {};
  for (var i = 1; i < adat.length; i++) sorok[String(adat[i][0]).trim()] = i;
  var most = Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm'), ki = {}, irando = [], kukaba = [], mappa = null;
  parok.forEach(function (par) {
    var honnan = String(par.honnan || ''), hova = String(par.hova || '');
    if (!jo.test(honnan) || !jo.test(hova) || !(honnan in sorok)) return;
    var f = adat[sorok[honnan]], cim = String(par.cim || f[1] || hova).slice(0, 200), kepId = '';
    if (String(f[3] || '')) {
      try {
        var forras = DriveApp.getFileById(String(f[3]));
        if (!mappa) mappa = sugokepBoltMappa(cel);
        kepId = forras.makeCopy(sugokepNev(cel, hova, cim, forras.getMimeType()), mappa).getId();
      } catch (e) { kepId = ''; }
    }
    irando.push([hova, cim, String(f[2] || ''), kepId, most, szerk.nev || szerk.email, String(f[6] || '')]);
    ki[hova] = { szoveg: String(f[2] || ''), kepId: kepId || null, lathato: String(f[6] || '') === '' ? null : String(f[6]) === 'igen' };
  });
  // 2) a táblázat írása röviden, zárral
  var zar = LockService.getScriptLock();
  zar.waitLock(30000);
  try {
    var lap = lapKell(LAP_SUGOK), friss = lap.getDataRange().getValues(), hol = {}, uj = [];
    for (var j = 1; j < friss.length; j++) hol[String(friss[j][0]).trim()] = j;
    irando.forEach(function (ertek) {
      var k = ertek[0];
      if (k in hol) {
        var regi = String(friss[hol[k]][3] || '');
        if (regi && regi !== ertek[3]) kukaba.push(regi);
        lap.getRange(hol[k] + 1, 1, 1, 7).setValues([ertek]);
      } else uj.push(ertek);
    });
    if (uj.length) { lap.getRange(lap.getLastRow() + 1, 1, uj.length, 7).setValues(uj); formaz(lap); }
    CacheService.getScriptCache().remove('sugok');
  } finally {
    zar.releaseLock();
  }
  // 3) a lecserélt régi képek a kukába
  kukaba.forEach(function (id) { try { DriveApp.getFileById(id).setTrashed(true); } catch (e) {} });
  return ki;
}

/* ===================== Belépés ===================== */

function belepes(email, jelszo) {
  email = String(email || '').trim().toLowerCase();
  jelszo = String(jelszo || '');
  if (!email || !jelszo) dob('Írd be az e-mail-címedet és a jelszavadat.', 'BAD');

  var cache = CacheService.getScriptCache();
  var hibaKulcs = 'hiba_' + email;
  var hibak = Number(cache.get(hibaKulcs) || 0);
  if (hibak >= MAX_HIBA) dob('Túl sok rossz próbálkozás. Várj 15 percet, és próbáld újra.', 'LOCKED');

  var lap = lapKell(LAP_SZERK);
  var adat = lap.getDataRange().getValues();
  for (var i = 1; i < adat.length; i++) {
    if (String(adat[i][0] || '').trim().toLowerCase() !== email) continue;
    var tarolt = String(adat[i][2] || '');
    var jo = false;
    if (tarolt.indexOf('sha256:') === 0) {
      var r = tarolt.split(':');               // sha256:só:hash
      jo = r.length === 3 && hash(r[1], jelszo) === r[2];
    } else if (tarolt && tarolt === jelszo) {
      jo = true;                               // első belépés: sima jelszó → titkosítjuk
      var so = Utilities.getUuid();
      lap.getRange(i + 1, 3).setValue('sha256:' + so + ':' + hash(so, jelszo));
    }
    if (jo) {
      cache.remove(hibaKulcs);
      belepesIdoIr(email, lap, i + 1);
      tokenTakarit();
      var token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
      PropertiesService.getScriptProperties().setProperty('t_' + token,
        JSON.stringify({ email: email, nev: String(adat[i][1] || ''), lejar: Date.now() + TOKEN_NAP * 864e5 }));
      var szr = szerepOlvas(adat[i][3]);
      return { token: token, email: email, nev: String(adat[i][1] || ''), admin: szr === 'admin', szerep: szr, boltok: szr === 'vezető' ? boltokOlvas(adat[i][4]) : BOLTOK.slice() };
    }
    break;
  }
  cache.put(hibaKulcs, String(hibak + 1), 900);
  dob('Hibás e-mail-cím vagy jelszó. Ellenőrizd, és próbáld újra.', 'AUTH');
}

/** Az utolsó belépés ideje a Szerkesztők fül G oszlopába („Utolsó belépés”). Jelszóval és a megjegyzett belépéssel is. Hiba esetén sem akadályozza a belépést. */
function belepesIdoIr(email, lap, sor) {
  try {
    lap = lap || lapKell(LAP_SZERK);
    if (!sor) { var a = lap.getRange(1, 1, lap.getLastRow(), 1).getValues(); for (var i = 1; i < a.length; i++) if (String(a[i][0] || '').trim().toLowerCase() === String(email || '').toLowerCase()) { sor = i + 1; break; } }
    if (!sor) return;
    if (!lap.getRange(1, 7).getValue()) lap.getRange(1, 7).setValue('Utolsó belépés');
    lap.getRange(sor, 7).setValue(new Date()).setNumberFormat('yyyy.mm.dd. hh:mm');
  } catch (e) { console.error(e && e.stack || e); }
}

/** Bárki, aki be van lépve (admin, szerkesztő vagy vezető). A vezető csak a saját boltjait látja, és nem szerkeszthet. */
function belepettKell(token) {
  if (!token) dob('Ehhez be kell lépned.', 'AUTH');
  var p = PropertiesService.getScriptProperties();
  var adat = p.getProperty('t_' + token);
  if (!adat) dob('Lejárt a belépésed. Lépj be újra.', 'AUTH');
  var t = JSON.parse(adat);
  if (t.lejar < Date.now()) { p.deleteProperty('t_' + token); dob('Lejárt a belépésed. Lépj be újra.', 'AUTH'); }
  // aki már nincs a Szerkesztők fülön, az nem szerkeszthet
  var sorok = lapKell(LAP_SZERK).getDataRange().getValues().slice(1);
  var sor = null;
  for (var i = 0; i < sorok.length; i++) if (String(sorok[i][0] || '').trim().toLowerCase() === t.email) { sor = sorok[i]; break; }
  if (!sor) { p.deleteProperty('t_' + token); dob('Már nincs szerkesztői jogod.', 'AUTH'); }
  t.nev = String(sor[1] || t.nev || '');
  t.szerep = szerepOlvas(sor[3]);
  t.admin = t.szerep === 'admin';
  t.boltok = t.szerep === 'vezető' ? boltokOlvas(sor[4]) : BOLTOK.slice();
  return t;
}
/** Szerkesztő vagy admin (a vezető nem módosíthat semmit). */
function szerkesztoKell(token) {
  var t = belepettKell(token);
  if (t.szerep === 'vezető') dob('Vezetőként ezt nem módosíthatod.', 'FORBIDDEN');
  return t;
}

function adminKell(token) {
  var t = szerkesztoKell(token);
  if (!t.admin) dob('Ehhez admin jog kell.', 'FORBIDDEN');
  return t;
}

function szerepOlvas(v) { var s = String(v || '').trim().toLowerCase(); return s === 'admin' ? 'admin' : (s === 'vezető' || s === 'vezeto') ? 'vezető' : 'szerkesztő'; }
/** A Szerkesztők fül E oszlopa: a vezető boltjai, soronként vagy vesszővel (pontosvesszővel) elválasztva. */
function boltokOlvas(v) {
  var l = String(v || '').split(/[\n;]+/).map(function (x) { return x.trim(); }).filter(Boolean);
  var ki = []; l.forEach(function (b) { if (BOLTOK.indexOf(b) >= 0 && ki.indexOf(b) < 0) ki.push(b); });
  return ki;
}

/* ===================== Szerkesztők kezelése (csak admin) ===================== */

function szerkesztokLista(admin) {
  var adat = lapKell(LAP_SZERK).getDataRange().getValues();
  var ki = [];
  for (var i = 1; i < adat.length; i++) {
    var email = String(adat[i][0] || '').trim();
    if (!email) continue;
    var szr = szerepOlvas(adat[i][3]);
    ki.push({ email: email, nev: String(adat[i][1] || ''), szerep: szr, boltok: szr === 'vezető' ? boltokOlvas(adat[i][4]) : [], pozicio: String(adat[i][5] || '').trim(), vanJelszo: !!String(adat[i][2] || ''), utolsoBelepes: adat[i][6] instanceof Date ? adat[i][6].toISOString() : '', en: email.toLowerCase() === admin.email });
  }
  ki.sort(function (a, b) { return a.nev.localeCompare(b.nev, 'hu') || a.email.localeCompare(b.email); });
  return ki;
}

function jelszoEllenoriz(j) {
  j = String(j || '');
  if (j.length < 6) dob('A jelszó legalább 6 karakter legyen.', 'BAD');
  return j;
}
function jelszoHash(j) { var so = Utilities.getUuid(); return 'sha256:' + so + ':' + hash(so, j); }

function szerkesztoMent(admin, p) {
  var email = String(p.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) dob('Hibás e-mail-cím.', 'BAD');
  var nev = String(p.nev || '').trim().slice(0, 100);
  if (!nev) dob('Add meg a nevet.', 'BAD');
  var szerep = p.szerep === 'admin' ? 'admin' : p.szerep === 'vezető' ? 'vezető' : 'szerkesztő';
  var boltok = szerep === 'vezető' ? boltokOlvas((Array.isArray(p.boltok) ? p.boltok : []).join('\n')) : [];
  if (szerep === 'vezető' && !boltok.length) dob('Jelölj be legalább egy boltot, amit a vezető láthat.', 'BAD');
  /* pozíció / megnevezés, pl. „Területi vezető” (régi program nem küldi: ilyenkor nem változik) */
  var vanPoz = typeof p.pozicio === 'string', pozicio = String(p.pozicio || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  var zar = LockService.getScriptLock(); zar.waitLock(20000);
  try {
    var lap = lapKell(LAP_SZERK);
    if (!lap.getRange(1, 4).getValue()) lap.getRange(1, 4).setValue('Szerep');
    if (!lap.getRange(1, 5).getValue()) lap.getRange(1, 5).setValue('Boltok (vezető)');
    if (!lap.getRange(1, 6).getValue()) lap.getRange(1, 6).setValue('Pozíció');
    var adat = lap.getDataRange().getValues(), sor = -1;
    for (var i = 1; i < adat.length; i++) if (String(adat[i][0] || '').trim().toLowerCase() === email) { sor = i + 1; break; }
    if (sor < 0) {
      var j = jelszoEllenoriz(p.jelszo);
      lap.appendRow([email, nev, jelszoHash(j), szerep, boltok.join('\n'), pozicio]);
      formaz(lap);
    } else {
      if (email === admin.email && szerep !== 'admin') dob('Saját magadtól nem veheted el az admin jogot.', 'BAD');
      lap.getRange(sor, 2).setValue(nev);
      lap.getRange(sor, 4).setValue(szerep);
      lap.getRange(sor, 5).setValue(boltok.join('\n'));
      if (vanPoz) lap.getRange(sor, 6).setValue(pozicio);
      if (email !== admin.email) tokenekTorlese(email);   // a jogosultság változása azonnal érvényes: újra be kell lépnie
      if (p.jelszo) { lap.getRange(sor, 3).setValue(jelszoHash(jelszoEllenoriz(p.jelszo))); tokenekTorlese(email); }
    }
    return szerkesztokLista(admin);
  } finally { zar.releaseLock(); }
}

function szerkesztoTorol(admin, p) {
  var email = String(p.email || '').trim().toLowerCase();
  if (email === admin.email) dob('Saját magadat nem törölheted.', 'BAD');
  var zar = LockService.getScriptLock(); zar.waitLock(20000);
  try {
    var lap = lapKell(LAP_SZERK), adat = lap.getDataRange().getValues();
    for (var i = adat.length - 1; i >= 1; i--) if (String(adat[i][0] || '').trim().toLowerCase() === email) lap.deleteRow(i + 1);
    tokenekTorlese(email);
    return szerkesztokLista(admin);
  } finally { zar.releaseLock(); }
}

function sajatJelszo(t, p) {
  var regi = String(p.regi || ''), uj = jelszoEllenoriz(p.uj);
  var lap = lapKell(LAP_SZERK), adat = lap.getDataRange().getValues();
  for (var i = 1; i < adat.length; i++) {
    if (String(adat[i][0] || '').trim().toLowerCase() !== t.email) continue;
    var tarolt = String(adat[i][2] || ''), r = tarolt.split(':');
    var jo = tarolt.indexOf('sha256:') === 0 ? (r.length === 3 && hash(r[1], regi) === r[2]) : tarolt === regi;
    if (!jo) dob('A jelenlegi jelszó nem jó.', 'BAD');
    lap.getRange(i + 1, 3).setValue(jelszoHash(uj));
    return {};
  }
  dob('Már nincs belépési jogod.', 'AUTH');
}

/** Jelszócsere vagy törlés után az illető minden eszközön kijelentkezik. */
function tokenekTorlese(email) {
  var p = PropertiesService.getScriptProperties(), osszes = p.getProperties();
  Object.keys(osszes).forEach(function (k) {
    if (k.indexOf('t_') !== 0) return;
    try { if (JSON.parse(osszes[k]).email === email) p.deleteProperty(k); } catch (e) {}
  });
}

function tokenTorol(token) { if (token) PropertiesService.getScriptProperties().deleteProperty('t_' + token); }

function tokenTakarit() {
  var p = PropertiesService.getScriptProperties(), osszes = p.getProperties(), most = Date.now();
  Object.keys(osszes).forEach(function (k) {
    if (k.indexOf('t_') !== 0) return;
    try { if (JSON.parse(osszes[k]).lejar < most) p.deleteProperty(k); } catch (e) { p.deleteProperty(k); }
  });
}

function hash(so, jelszo) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, so + '|' + jelszo, Utilities.Charset.UTF_8);
  return b.map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join('');
}

/* ===================== Beállítás és formázás ===================== */

function beallitas() {
  var ss = tabla();
  var s = ss.getSheetByName(LAP_SUGOK) || ss.insertSheet(LAP_SUGOK);
  if (s.getLastRow() === 0) s.appendRow(['Kulcs', 'Mező', 'Magyarázat', 'Kép (Drive fájl)', 'Frissítve', 'Frissítette', 'Látható a dolgozóknak (igen/nem)']);
  else if (!s.getRange(1, 7).getValue()) s.getRange(1, 7).setValue('Látható a dolgozóknak (igen/nem)');
  var z = ss.getSheetByName(LAP_SZERK) || ss.insertSheet(LAP_SZERK);
  if (z.getLastRow() === 0) z.appendRow(['E-mail', 'Név', 'Jelszó', 'Szerep']);
  else if (!z.getRange(1, 4).getValue()) z.getRange(1, 4).setValue('Szerep');
  [s, z].forEach(formaz);
  s.setColumnWidth(1, 110); s.setColumnWidth(2, 260); s.setColumnWidth(3, 480); s.setColumnWidth(4, 200); s.setColumnWidth(5, 140); s.setColumnWidth(6, 160); s.setColumnWidth(7, 170);
  s.getRange('C:C').setWrap(true);
  z.setColumnWidth(1, 260); z.setColumnWidth(2, 200); z.setColumnWidth(3, 320); z.setColumnWidth(4, 120);
  var lap1 = ss.getSheetByName('Munkalap1') || ss.getSheetByName('Sheet1');
  if (lap1 && lap1.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(lap1);
  kepMappa();
  Logger.log('Kész. Töltsd ki a Szerkesztők fület, majd telepítsd webalkalmazásként.');
}

/** A szabálykönyv 6. pontja: barna fejléc, középre, rögzített első sor, vékony keretek a kitöltött részen. */
function formaz(lap) {
  var oszlop = Math.max(lap.getLastColumn(), 1), sor = Math.max(lap.getLastRow(), 1);
  lap.setFrozenRows(1);
  lap.setRowHeight(1, 36);
  lap.getRange(1, 1, 1, oszlop).setBackground('#823D02').setFontColor('#ffffff').setFontWeight('bold')
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  lap.getRange(1, 1, sor, oszlop).setBorder(true, true, true, true, true, true, '#C9B79C', SpreadsheetApp.BorderStyle.SOLID);
}

// Rövid, egységes kódok a súgóképek nevéhez: „Bolt_KÓD”, pl. „Bp, Békásmegyeri Piac_NAV5%.jpg”
var SUGO_KODOK = {
  bolt: 'ÁLT_Üzlet', datum: 'ÁLT_Dátum', kiadas: 'KIADÁS', letoltes: 'ÁLT_Letöltés', alairas: 'ZÁRÓ_Aláírás',
  f0: 'NAV0%', f5: 'NAV5%', f18: 'NAV18%', f27: 'NAV27%', hibas: 'NAV_Hibás bevitel', szamla: 'NAV_Számla',
  munch: 'NAV_MUNCH', navOssz: 'NAV_Összesen', navVevo: 'NAV_Vevőszám', navTeljes: 'NAV_Teljes forgalom',
  elteres: 'NAV_Eltérés', megszOssz: 'NAV_Nyugtamegszakítás összeg', megszDb: 'NAV_Nyugtamegszakítás db',
  szep: 'KÁRTYA_SZÉP', bank: 'KÁRTYA_Bank', kartya: 'KÁRTYA_Összesen', fizeto: 'KÁRTYA_Fizető',
  vevoDe: 'RK_Vevőszám DE', vevoDu: 'RK_Vevőszám DU', forgDe: 'RK_Forgalom DE', forgDu: 'RK_Forgalom DU',
  vevoOssz: 'RK_Vevőszám össz', forgOssz: 'RK_Forgalom össz', kosar: 'RK_Kosárérték',
  munkaora: 'ÓRA_Munkaóra', probaora: 'ÓRA_Próbanapos', eladora: 'ÓRA_Egy eladóra jutó',
  t1: 'TÖRLÉS_Maradék eltétel', t2: 'TÖRLÉS_Selejt lejárt', t3: 'TÖRLÉS_Selejt hibás', t4: 'TÖRLÉS_Előző napi maradék',
  t5: 'TÖRLÉS_Aznapi maradék', t6: 'TÖRLÉS_Átvitel', t7: 'TÖRLÉS_Maradék átvitel', t8: 'TÖRLÉS_Ajándék', t9: 'TÖRLÉS_Adomány',
  t10: 'TÖRLÉS_Próbavásárlás', t11: 'TÖRLÉS_Vásárló elállás', t12: 'TÖRLÉS_Leltár', t13: 'TÖRLÉS_Alapanyag', t14: 'TÖRLÉS_NAV nyugta nem jött',
  kifli: 'TERMÉK_Kifli', szendvics: 'TERMÉK_Szendvics', matcha: 'TERMÉK_Matcha', kave: 'TERMÉK_Kávé', kavegep: 'TERMÉK_Kávégép óra',
  fagyi: 'TERMÉK_Fagyi', fagyigep: 'TERMÉK_Fagyigép óra', boritek: 'ZÁRÓ_Boríték', borravalo: 'ZÁRÓ_Borravaló', nev: 'ZÁRÓ_Név'
};
function sugokepNev(bolt, kulcs, cim, mime) {
  var t = function (x) { return String(x || '').replace(/[\\/:*?"<>|]/g, '').trim(); };
  var m = /^s-.+-([A-Za-z0-9]+)$/.exec(String(kulcs || ''));   // boltonkénti magyarázat: „s-<bolt>-<mező>”
  var kod = SUGO_KODOK[m ? m[1] : kulcs] || t(cim) || t(kulcs) || 'Súgó';
  return (t(bolt) ? t(bolt) + '_' : '') + kod + (mime === 'image/png' ? '.png' : '.jpg');
}

function kepMappa() {
  var p = PropertiesService.getScriptProperties();
  var id = p.getProperty('kepMappa');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  try { var alap = DriveApp.getFolderById(KEP_MAPPA_ALAP); p.setProperty('kepMappa', alap.getId()); return alap; } catch (e) {}
  var m = DriveApp.createFolder('Zárós papír – súgóképek');
  p.setProperty('kepMappa', m.getId());
  return m;
}

// A súgóképek boltonként külön mappában vannak: Zárós papír – súgóképek / Budakalász / Budakalász_NAV0%.png
function sugokepBoltMappa(bolt) { return bolt ? almappa(kepMappa(), bolt) : kepMappa(); }

/**
 * A súgóképek mappájában ömlesztve lévő képeket a bolt saját mappájába rakja (a név eleje alapján: „Bolt_KÓD”).
 * Magától lefut egyszer, az új verzió első használatakor; kézzel is futtatható („sugokepekBoltMappakba”).
 */
function sugokepekBoltMappakba() {
  var gyoker = kepMappa(), it = gyoker.getFiles(), db = 0;
  while (it.hasNext()) {
    var f = it.next(), nev = f.getName(), i = nev.indexOf('_');
    var bolt = i > 0 ? nev.slice(0, i) : '';
    if (BOLTOK.indexOf(bolt) < 0) continue;
    try { f.moveTo(almappa(gyoker, bolt)); db++; } catch (e) {}
  }
  Logger.log(db + ' súgókép áthelyezve a bolt mappájába.');
  return db;
}
function sugokepekRendezeseEgyszer() {
  var p = PropertiesService.getScriptProperties();
  if (p.getProperty('sugokepBoltMappa_v1')) return;
  var zar = LockService.getScriptLock();
  if (!zar.tryLock(5000)) return;
  try { if (!p.getProperty('sugokepBoltMappa_v1')) { sugokepekBoltMappakba(); p.setProperty('sugokepBoltMappa_v1', new Date().toISOString()); } }
  catch (e) {} finally { zar.releaseLock(); }
}

/* ===================== Zárások archívuma ===================== */
/**
 * Minden letöltött zárós papír a bolt saját mappájába kerül (ha nincs, a program létrehozza):
 *   Zárási papírok archívuma / Oroszlány / 261125._Oroszlány_zárós papír.png
 * Ha ugyanarra a napra többször töltik le (javítás), a név végére „_javítás”, majd „_2. javítás”, „_3. javítás” kerül.
 */
function zarasArchiv(p) {
  var bolt = String(p.bolt || '').trim();
  if (BOLTOK.indexOf(bolt) < 0) dob('Ismeretlen üzlet.', 'BAD');
  var m = /^(\d{4})\.(\d{2})\.(\d{2})\.$/.exec(String(p.datum || ''));
  if (!m) dob('Hibás dátum.', 'BAD');
  var ev = +m[1], ho = +m[2], nap = +m[3];
  var d = new Date(Date.UTC(ev, ho - 1, nap));
  if (d.getUTCMonth() !== ho - 1 || d.getUTCDate() !== nap) dob('Hibás dátum.', 'BAD');
  var bajtok = Utilities.base64Decode(String(p.png || ''));
  if (bajtok.length < 1000 || bajtok.length > MAX_ZARAS_BAJT) dob('Hibás kép.', 'BAD');
  if ((bajtok[0] & 255) !== 0x89 || bajtok[1] !== 0x50 || bajtok[2] !== 0x4E || bajtok[3] !== 0x47) dob('A kép nem PNG.', 'BAD');

  // Ugyanaz a zárás kétszer: a telefon minden záráshoz egyedi azonosítót küld. Ha ez már fent van
  // (pl. a háttérfeltöltés és az alkalmazás egyszerre küldte, vagy elveszett a válasz), nem mentjük újra.
  var cache = CacheService.getScriptCache();
  var azon = /^[A-Za-z0-9-]{8,64}$/.test(String(p.azon || '')) ? 'az_' + p.azon : '';
  if (azon) {
    var mar = cache.get(azon);
    if (mar && mar !== 'folyamatban') return JSON.parse(mar);
    if (mar) dob('Ez a zárás épp most töltődik fel. Pár másodperc múlva újra próbálja.', 'BUSY');
  }

  // visszaélés ellen: üzletenként óránként legfeljebb 20, összesen óránként legfeljebb MAX_ARCHIV_ORANKENT mentés
  var ck = 'arch_' + Utilities.base64EncodeWebSafe(bolt);
  var db = Number(cache.get(ck) || 0), ossz = Number(cache.get('arch_osszes') || 0);
  if (db >= 20 || ossz >= MAX_ARCHIV_ORANKENT) dob('Túl sok mentés rövid idő alatt. Próbáld újra később.', 'LOCKED');
  cache.put(ck, String(db + 1), 3600);
  cache.put('arch_osszes', String(ossz + 1), 3600);

  // Sok egyidejű mentésnél se akadjon: a zár csak a fájlnév lefoglalásáig tart (pár tized mp),
  // maga a feltöltés (a lassú rész) már zár nélkül, párhuzamosan megy.
  var mappa = archivBoltMappa(bolt);   // minden boltnak saját mappája van az archívumban
  var datumSzoveg = ev + '.' + (ho < 10 ? '0' : '') + ho + '.' + (nap < 10 ? '0' : '') + nap + '.';
  // rövid név, pl. „261126._Bp, Békásmegyeri Piac_zárós papír.png”, javításnál „…_zárós papír_javítás.png”, „…_2. javítás.png”
  var alap = String(ev).slice(-2) + (ho < 10 ? '0' : '') + ho + (nap < 10 ? '0' : '') + nap + '._' + bolt + '_zárós papír';
  var nevE = function (k) { return k <= 1 ? alap + '.png' : k === 2 ? alap + '_javítás.png' : alap + '_' + (k - 1) + '. javítás.png'; };
  var zar = LockService.getScriptLock();
  if (!zar.tryLock(30000)) dob('Most sokan mentenek egyszerre. Próbáld újra pár másodperc múlva.', 'BUSY');
  var nev;
  try {
    if (azon) {   // a zár alatt még egyszer: két egyszerre érkező példányból csak az egyik megy tovább
      var most = cache.get(azon);
      if (most && most !== 'folyamatban') return JSON.parse(most);
      if (most) dob('Ez a zárás épp most töltődik fel. Pár másodperc múlva újra próbálja.', 'BUSY');
      cache.put(azon, 'folyamatban', 600);
    }
    // Tartós ellenőrzés (a gyorsítótár 6 óra után felejt): ha ennek a zárásnak az azonosítója már egy fájl leírásában van,
    // az csak egy késve megismételt küldés (pl. a telefon nem kapta meg a választ). Nem lesz belőle „2. változat”.
    // Az első küldésnél (elso: 1) ez kimarad: ilyenkor még nem lehet fent (a gyorsítótár a rövid távú ismétlést úgyis kiszűri).
    if (azon && p.elso !== 1) {
      for (var k = 1; k <= 30; k++) {
        var it = mappa.getFilesByName(nevE(k)); if (!it.hasNext()) break;
        var f0 = it.next();
        if (String(f0.getDescription() || '').indexOf('Azon: ' + p.azon) >= 0) {
          var regi = { nev: f0.getName(), url: f0.getUrl() };
          cache.put(azon, JSON.stringify(regi), 21600);
          return regi;
        }
      }
    }
    var nk = 'nev_' + Utilities.base64EncodeWebSafe(alap);
    var kov = Math.max(1, Number(cache.get(nk) || 1));
    while (mappa.getFilesByName(nevE(kov)).hasNext()) kov++;
    nev = nevE(kov);
    cache.put(nk, String(kov + 1), 1800);   // a következő mentés ugyanerre a napra már a következő számot kapja
  } finally { zar.releaseLock(); }
  var fajl;
  try { fajl = mappa.createFile(Utilities.newBlob(bajtok, 'image/png', nev)); }
  catch (e) { if (azon) cache.remove(azon); throw e; }   // nem sikerült: a telefon később újra küldheti
  var kitolto = String(p.nev || '').trim().slice(0, 100);
  // „Előző zárások részletes javítása”: belépett felhasználó javította (a saját üzletét). Ilyenkor a riport felülíródik, de e-mail nem megy ki.
  var javito = '', javSzerep = '';
  if (p.javito) { try { var jt = belepettKell(String(p.javito)); if (jt.boltok.indexOf(bolt) >= 0) { javito = String(jt.nev || jt.email || '').slice(0, 100); javSzerep = jt.szerep; } } catch (e) {} }
  // „Rossz napra került a zárás?”: az admin vagy a területi vezető a javításnál másik napra tette át (a régi napról a téves változatok kikerülnek)
  var ath = null;
  if (javito && (javSzerep === 'admin' || javSzerep === 'vezető') && p.athelyez && typeof p.athelyez === 'object') {
    var mr = /^(\d{4})\.(\d{2})\.(\d{2})\.$/.exec(String(p.athelyez.regi || '')), kepId = String(p.athelyez.kep || '');
    var ujIso = datumSzoveg.slice(0, 10).replace(/\./g, '-'), maIso = Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy-MM-dd');
    if (mr && /^[-\w]{25,}$/.test(kepId) && ujIso <= maIso) {
      var regiIso = mr[1] + '-' + mr[2] + '-' + mr[3], kul = Math.abs(new Date(ujIso + 'T12:00:00Z') - new Date(regiIso + 'T12:00:00Z')) / 864e5;
      if (regiIso !== ujIso && kul <= 31) ath = { regiIso: regiIso, regi: mr[0], kep: kepId };
    }
  }
  try {
    fajl.setDescription('Zárós papír · ' + bolt + ' · ' + datumSzoveg + (kitolto ? ' · Kitöltötte: ' + kitolto : '') + (javito ? ' · Javította: ' + javito : '') + (ath ? ' · Áthelyezve: ' + ath.regi + ' napról' : '') +
      ' · Feltöltve: ' + Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm') + (azon ? ' · Azon: ' + p.azon : ''));
  } catch (e) {}
  var ered = { nev: nev, url: fajl.getUrl() };
  if (azon) cache.put(azon, JSON.stringify(ered), 21600);   // 6 óráig emlékszik rá (a Google gyorsítótár maximuma)
  // Riport: táblázatok + e-mail. Ez a lassú rész (10–30 mp), ezért a dolgozó telefonja NEM várja meg:
  // várólistára kerül, és pár másodperc múlva a háttérben készül el. Ha a várólista nem érhető el, a régi módon, azonnal.
  // Ha itt valami hibázik, a kép akkor is el van mentve (a dolgozónak nem jelez hibát).
  if (p.adat && typeof p.adat === 'object') {
    var sorban = false;
    try { sorban = riportSorba({ bolt: bolt, ev: ev, ho: ho, nap: nap, adat: p.adat, kitolto: kitolto, fajl: fajl.getId(), csendes: javito ? 1 : 0 }); } catch (e) { console.error(e && e.stack || e); }
    if (!sorban) {
      try { riportFeldolgoz(bolt, ev, ho, nap, p.adat, kitolto, Utilities.newBlob(bajtok, 'image/png', nev), fajl, !!javito); }
      catch (e) { console.error(e && e.stack || e); naplo(bolt, datumSzoveg, 'Hiba a riportban: ' + (e && e.message || e)); }
    }
  }
  if (ath) {   // a régi napról kikerülnek a téves változatok (a kép a kukába, a táblázatok rendezése a várólistán, az új zárás riportja után)
    try { athelyezTorol(bolt, ath, datumSzoveg, javito); }
    catch (e) { console.error(e && e.stack || e); naplo(bolt, datumSzoveg, 'Hiba az áthelyezésnél: ' + (e && e.message || e)); }
  }
  return ered;
}

/* ----- Zárás áthelyezése másik napra (javításnál, csak admin és területi vezető) -----
 * A régi napról kikerül a megnyitott (javított) zárás, és minden olyan változat, amelyet a régi nap után
 * (a következő nap hajnali 5 óra után) töltöttek fel. Ami korábban készült (a nap valódi zárása), az érintetlen marad,
 * és újra az lesz az érvényes. */
function athelyezValaszt(bolt, regiIso, kepId) {
  var arch = archivTabla(), z = arch.getSheetByName('Zárások'), tz = arch.getSpreadsheetTimeZone(), utolso = z.getLastRow(), sorok = [];
  if (utolso > 1) {
    var tol = Math.max(2, utolso - 3000), n = utolso - tol + 1;
    var fej = z.getRange(tol, 1, n, 6).getValues(), kepek = z.getRange(tol, ARCH_KEP_OSZLOP, n, 1).getValues();
    for (var i = 0; i < n; i++) {
      var iso = fej[i][1] instanceof Date ? Utilities.formatDate(fej[i][1], tz, 'yyyy-MM-dd') : String(fej[i][1]);
      if (iso !== regiIso || String(fej[i][2]) !== bolt) continue;
      var mk = /[-\w]{25,}/.exec(String(kepek[i][0])), b = fej[i][0] instanceof Date ? fej[i][0] : null;
      sorok.push({ v: Number(fej[i][3]) || 1, ki: String(fej[i][5] || ''), id: mk ? mk[0] : '', ido: b ? Utilities.formatDate(b, 'Europe/Budapest', 'yyyy-MM-dd HH:mm') : '' });
    }
  }
  var nyitott = sorok.filter(function (s) { return s.id && s.id === kepId; })[0];
  if (!nyitott) return { torol: [], marad: null, nincs: true };
  var d = new Date(regiIso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1);
  var hatar = Utilities.formatDate(d, 'UTC', 'yyyy-MM-dd') + ' 05:00';
  var torol = sorok.filter(function (s) { return s === nyitott || (s.id && s.ido >= hatar && s.ido <= nyitott.ido); });
  var marad = sorok.filter(function (s) { return torol.indexOf(s) < 0; }).sort(function (a, b) { return b.v - a.v; })[0] || null;
  return { torol: torol, marad: marad };
}
function athelyezInfo(t, p) {   // csak olvas: a megerősítő ablakhoz (mi kerül ki a régi napról, mi marad érvényes)
  if (t.szerep !== 'admin' && t.szerep !== 'vezető') dob('Ehhez nincs jogod.', 'FORBIDDEN');
  var bolt = String(p && p.bolt || ''), iso = String(p && p.iso || ''), kep = String(p && p.kep || '');
  if (t.boltok.indexOf(bolt) < 0) dob('Ehhez a bolthoz nincs jogod.', 'FORBIDDEN');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !/^[-\w]{25,}$/.test(kep)) dob('Hibás kérés.', 'BAD');
  var v = athelyezValaszt(bolt, iso, kep), rov = function (s) { return s ? { ki: s.ki, ido: s.ido.slice(5).replace('-', '.').replace(' ', '. '), v: s.v } : null; };
  return { torol: v.torol.map(rov), marad: rov(v.marad), nincs: !!v.nincs };
}
function athelyezTorol(bolt, ath, ujDatum, ki) {
  var v = athelyezValaszt(bolt, ath.regiIso, ath.kep), db = 0;
  v.torol.forEach(function (s) {
    var f; try { f = DriveApp.getFileById(s.id); } catch (e) { return; }
    try { f.setTrashed(true); } catch (e) {}
    var sorban = false;
    try { riportSorLap().appendRow([new Date(), bolt, JSON.stringify({ tipus: 'torles', id: s.id, ki: ki + ' (áthelyezés)', bolt: bolt })]); sorban = true; riportIdozitoBiztosit(); } catch (e) {}
    if (!sorban) { try { zarasTorolBelso(s.id, ki + ' (áthelyezés)', true); } catch (e) { naplo(bolt, ath.regi, 'Hiba az áthelyezésnél: ' + (e && e.message || e)); } }
    db++;
  });
  naplo(bolt, ujDatum, 'Zárás áthelyezve: ' + ath.regi + ' → ' + ujDatum + ' (' + ki + '). A régi napról kikerült: ' + db + ' változat' +
    (v.marad ? ', ott újra érvényes: ' + (v.marad.ki || '?') + ' (' + v.marad.ido + ')' : ', ott nem maradt zárás'));
}

/* ----- Riport várólista: a zárás mentése után a táblázatok és az e-mail a háttérben készülnek ----- */
var LAP_RIPORT_SOR = 'Riport várólista';
function riportSorLap() {
  var ss = tabla(), l = ss.getSheetByName(LAP_RIPORT_SOR);
  if (!l) {
    l = ss.insertSheet(LAP_RIPORT_SOR); l.appendRow(['Beérkezett', 'Bolt', 'Adat (ne módosítsd)']);
    l.getRange('C:C').setNumberFormat('@'); try { l.hideSheet(); } catch (e) {}
  }
  return l;
}
function riportSorba(x) {   // true: várólistára került, és el is indul a feldolgozás
  var json = JSON.stringify(x);
  if (json.length > 45000) return false;   // egy cellába nem férne: azonnal készül
  riportSorLap().appendRow([new Date(), x.bolt, json]);
  try { riportIdozitoBiztosit(); }
  catch (e) { console.error(e && e.stack || e); return riportSorFeldolgoz() || true; }   // időzítő nem hozható létre: most rögtön
  return true;
}
function riportIdozitoBiztosit() {
  var pr = PropertiesService.getScriptProperties(), t = Number(pr.getProperty('riportIdozito') || 0);
  if (t && Date.now() - t < 10 * 60000) return;   // már van beütemezett feldolgozás
  pr.setProperty('riportIdozito', String(Date.now()));
  ScriptApp.newTrigger('riportSorFeldolgoz').timeBased().after(3000).create();
}
function riportSorFeldolgoz() {
  var pr = PropertiesService.getScriptProperties();
  var zar = LockService.getScriptLock();
  if (!zar.tryLock(20000)) return;
  try {   // egyszerre csak egy feldolgozó fusson
    var fut = Number(pr.getProperty('riportFut') || 0);
    if (fut && Date.now() - fut < 6 * 60000) return;
    pr.setProperty('riportFut', String(Date.now()));
  } finally { zar.releaseLock(); }
  var kezd = Date.now(), l = riportSorLap(), kesz = 0;
  try {
    var db = l.getLastRow() - 1;
    var sorok = db > 0 ? l.getRange(2, 1, db, 3).getValues() : [];
    for (var i = 0; i < sorok.length; i++) {
      if (Date.now() - kezd > 4 * 60000) break;   // a 6 perces korlát előtt megállunk, a maradék a következő körben
      var x = null; try { x = JSON.parse(String(sorok[i][2])); } catch (e) {}
      if (x && x.tipus === 'torles') {   // a „Zárások törlése” ablakból: a táblázatok rendezése (a kép már a kukában van)
        try { zarasTorolBelso(x.id, x.ki, true); } catch (e) { console.error(e && e.stack || e); naplo(x.bolt || '', '', 'Hiba a törlésnél: ' + (e && e.message || e)); }
      } else if (x) {
        var dsz = x.ev + '.' + (x.ho < 10 ? '0' : '') + x.ho + '.' + (x.nap < 10 ? '0' : '') + x.nap + '.';
        try {
          var fajl = DriveApp.getFileById(x.fajl);
          riportFeldolgoz(x.bolt, x.ev, x.ho, x.nap, x.adat, x.kitolto, fajl.getBlob().setName(fajl.getName()), fajl, !!x.csendes);
        } catch (e) { console.error(e && e.stack || e); naplo(x.bolt, dsz, 'Hiba a riportban: ' + (e && e.message || e)); }
      }
      kesz++;
    }
    if (kesz) l.deleteRows(2, kesz);   // új sorok csak a végére kerülnek, így ez a feldolgozottakat törli
  } finally {
    ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'riportSorFeldolgoz') { try { ScriptApp.deleteTrigger(t); } catch (e) {} } });
    pr.deleteProperty('riportIdozito'); pr.deleteProperty('riportFut');
    if (l.getLastRow() > 1) { try { riportIdozitoBiztosit(); } catch (e) {} }   // közben újak érkeztek (vagy idő miatt maradt): újabb kör
  }
}


/* ===================== QR-kódok ===================== */
/**
 * A szerkesztő a „Boltok és QR-kódok” ablakban menti az aktív boltokat; az új aktív boltok QR-kódját a weboldal elkészíti,
 * és ide küldi. Boltonként 1 A/4-es PDF: „<bolt neve>_QR.pdf” (8 db A/7-es kártya: felül 4 feliratos, alul 4 csak QR-kód). A régi a kukába kerül.
 */
var QR_OSSZES = 'Összes bolt';
var QR_OSSZES_FAJL = '00 Összes bolt_QR.pdf';   // a „00” miatt a Drive-on név szerint legfelül áll
function qrMentes(szerk, p) {
  var bolt = String(p.bolt || '').trim();
  var osszes = bolt === QR_OSSZES;   // az összes aktív bolt egy nyomtatványon (boltonként 2 feliratos kártya)
  if (!osszes && BOLTOK.indexOf(bolt) < 0) dob('Ismeretlen üzlet.', 'BAD');
  var bajtok = Utilities.base64Decode(String(p.pdf || ''));
  if (bajtok.length < 1000 || bajtok.length > 20 * 1024 * 1024) dob('Hibás fájl.', 'BAD');
  if (bajtok[0] !== 0x25 || bajtok[1] !== 0x50 || bajtok[2] !== 0x44 || bajtok[3] !== 0x46) dob('A fájl nem PDF.', 'BAD');
  var mappa = DriveApp.getFolderById(QR_MAPPA), alap = bolt.replace(/[\\/:*?"<>|]/g, '');
  if (osszes) {
    var rf = mappa.getFilesByName(QR_OSSZES + '_QR.pdf');   // a korábbi (00 nélküli) nevű fájl a kukába kerül
    while (rf.hasNext()) { try { rf.next().setTrashed(true); } catch (e) {} }
    var fo = qrFajl(mappa, QR_OSSZES_FAJL, bajtok, 'Zárós papír QR-kódok – minden aktív bolt egy nyomtatványon (A/4 oldalanként 4 bolt, boltonként 2 feliratos A/7-es kártya)' +
      ' · Készítette: ' + (szerk.nev || szerk.email) + ' · ' + Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm'), 'application/pdf');
    return { nev: fo.getName(), url: fo.getUrl() };
  }
  // boltonként 1 dokumentum, 2 oldallal; a korábbi külön képek a kukába kerülnek
  [alap + '_QR.png', alap + '_QR_csak kód.png'].forEach(function (n) { var it = mappa.getFilesByName(n); while (it.hasNext()) { try { it.next().setTrashed(true); } catch (e) {} } });
  var f = qrFajl(mappa, alap + '_QR.pdf', bajtok, 'Zárós papír QR-kód (A/4, 2 db feliratos A/7-es kártya) · ' + bolt + ' · ' + String(p.link || '') +
    ' · Készítette: ' + (szerk.nev || szerk.email) + ' · ' + Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm'), 'application/pdf');
  // a bolt aktiválásakor az archívumban is létrejön a saját mappája (ha még nincs), így az első zárás előtt is ott van
  try { almappa(DriveApp.getFolderById(ARCHIV_MAPPA), bolt); } catch (e) {}
  return { nev: f.getName(), url: f.getUrl() };
}

function qrFajl(mappa, nev, bajtok, leiras, mime) {   // az azonos nevű régi kép a kukába kerül, az új a helyére
  var regi = mappa.getFilesByName(nev);
  while (regi.hasNext()) { try { regi.next().setTrashed(true); } catch (e) {} }
  var f = mappa.createFile(Utilities.newBlob(bajtok, mime || 'image/png', nev));
  f.setDescription(leiras);
  return f;
}

function archivBoltMappa(bolt) {   // a bolt archív mappája; az azonosítóját megjegyezzük (1 Drive-hívás 2 helyett)
  var c = CacheService.getScriptCache(), k = 'am_' + Utilities.base64EncodeWebSafe(bolt), id = c.get(k);
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var m = almappa(DriveApp.getFolderById(ARCHIV_MAPPA), bolt);
  try { c.put(k, m.getId(), 21600); } catch (e) {}
  return m;
}
function almappa(szulo, nev) {
  var it = szulo.getFoldersByName(nev);
  return it.hasNext() ? it.next() : szulo.createFolder(nev);
}

function lapKell(nev) {
  var lap = tabla().getSheetByName(nev);
  if (!lap) dob('A „' + nev + '” fül hiányzik. Futtasd a „beallitas” függvényt.', 'SERVER');
  return lap;
}

/* ===================== Zárás riport: e-mail, bolti táblázatok, teljes archívum ===================== */
/**
 * Minden zárás után (a kép mentése után):
 *   1. Teljes archívum („Zárás – teljes archívum” táblázat): minden zárás minden adata megmarad, semmi nem törlődik.
 *      Csak a tulajdonos és a „Minden bolt” címzettjei látják.
 *   2. A bolt saját táblázata („Zárás – <bolt>”): mindig csak az utolsó 6 zárás (a legfrissebb + 5 előző).
 *      Új nap zárásánál a legrégebbi kiesik; a javított zárás ugyanazt a napot írja felül. Csak a bolt címzettjei látják.
 *   3. E-mail azonnal a bolt címzettjeinek (a kép csatolva) és a „Minden bolt” címzettjeinek.
 * A címzetteket a szerkesztőben („Riport e-mailek”, csak admin) lehet beállítani; a „Riport címzettek” fülre kerülnek.
 */
var LAP_RIPORT = 'Riport címzettek';
var MINDEN_BOLT = '★ Minden bolt';
var HAJNALI = '★ Hajnali Excel jelentés';
var HIANYZO = '★ Hiányzó zárás figyelés';   // ennek a sornak a címzettjei kapnak levelet, ha egy aktív bolt estig nem küldött zárást   // a „Riport címzettek” fülön ennek a sornak a címzettjei kapják a hajnali Excelt
var RIPORT_DB = 6;                       // ennyi zárás látszik a bolt táblázatában
var FELADO_NEV = 'Lipóti zárós papír';
var RIPORT_MAPPA_NEV = 'Zárás riportok';
var ARCHIV_NEV = 'Zárás – teljes archívum';
var CIMLET_LISTA = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5];
var EMAIL_RE = /^[^@\s,;<>"']+@[^@\s,;<>"']+\.[^@\s,;<>"']+$/;
/* Összesítő oszlopok (a teljes archívumban G–S oszlop, ebben a sorrendben: a Kereső képletei erre épülnek). */
var OSSZ = [['Forgalom NAV (korrigált)', 'navTeljes', 'ft'], ['Vevőszám NAV', 'navVevo', 'db'], ['Kosárérték', 'kosar', 'ft'],
  ['Kártya (SZÉP + bank)', 'kartya', 'ft'], ['Forgalom R_keeper', 'forgOssz', 'ft'], ['Eltérés NAV–R_keeper', 'elteres', 'ft'],
  ['Törlések összesen', '_torles', 'ft'], ['Borítékba', 'boritek', 'ft'], ['Váltópénz', 'valtoKp', 'ft'], ['Borravaló', 'borravalo', 'ft'],
  ['Kiadás összesen', '_kiadas', 'ft'], ['Munkaóra', 'munkaora', 'ora'], ['Egy eladóra jutó', 'eladora', 'ft']];
var ARCH_FEJ = ['Beérkezett', 'Dátum', 'Bolt', 'Változat', 'Legfrissebb (1 = igen)', 'Kitöltő'].concat(OSSZ.map(function (o) { return o[0]; })).concat(['Kép', 'Minden adat (gépi)']);

/* ---------- címzettek ---------- */
function riportLap() {
  var ss = tabla(), lap = ss.getSheetByName(LAP_RIPORT);
  if (!lap) {
    lap = ss.insertSheet(LAP_RIPORT);
    lap.appendRow(['Bolt', 'E-mail címek', 'Módosítva', 'Módosította']);
    formaz(lap); lap.setColumnWidth(1, 220); lap.setColumnWidth(2, 520); lap.setColumnWidth(3, 150); lap.setColumnWidth(4, 220);
  }
  return lap;
}
function cimLista(x) {
  var l = (Array.isArray(x) ? x : String(x || '').split(/[\s,;]+/)).map(function (c) { return String(c || '').trim().toLowerCase(); })
    .filter(function (c) { return c && EMAIL_RE.test(c) && c.length <= 120; });
  return l.filter(function (c, i) { return l.indexOf(c) === i; }).slice(0, 25);
}
function cimekOlvas() {
  var adat = riportLap().getDataRange().getValues(), ki = {};
  for (var i = 1; i < adat.length; i++) { var b = String(adat[i][0] || '').trim(); if (b) ki[b] = cimLista(adat[i][1]); }
  return ki;
}

function riportBeall(admin) {
  var c = cimekOlvas(), boltok = {}, tablak = {};
  BOLTOK.forEach(function (b) { boltok[b] = c[b] || []; var id = PropertiesService.getScriptProperties().getProperty(boltTablaKulcs(b)); if (id) tablak[b] = 'https://docs.google.com/spreadsheets/d/' + id + '/edit'; });
  var archId = PropertiesService.getScriptProperties().getProperty('riportArchiv');
  var kuldo = ''; try { kuldo = Session.getEffectiveUser().getEmail(); } catch (e) {}
  var kvota = null; try { kvota = MailApp.getRemainingDailyQuota(); } catch (e) {}
  return { boltok: boltok, minden: c[MINDEN_BOLT] || [], hajnali: c[HAJNALI] || [], hajnaliBeall: hajnaliBeallOlvas(), hianyzo: c[HIANYZO] || [], hianyzoBeall: hianyzoBeallOlvas(), tablak: tablak, archiv: archId ? 'https://docs.google.com/spreadsheets/d/' + archId + '/edit' : '', kuldo: kuldo, kvota: kvota };
}

function riportMent(admin, p) {
  var bolt = String(p.bolt || '').trim();
  if (bolt !== MINDEN_BOLT && bolt !== HAJNALI && bolt !== HIANYZO && BOLTOK.indexOf(bolt) < 0) dob('Ismeretlen üzlet.', 'BAD');
  var nyers = Array.isArray(p.cimek) ? p.cimek : [];
  var rossz = nyers.map(function (c) { return String(c || '').trim(); }).filter(function (c) { return c && !EMAIL_RE.test(c); });
  if (rossz.length) dob('Ez nem helyes e-mail cím: ' + rossz[0], 'BAD');
  var cimek = cimLista(nyers);
  var zar = LockService.getScriptLock();
  if (!zar.tryLock(20000)) dob('Most foglalt a szerver. Próbáld újra pár másodperc múlva.', 'BUSY');
  try {
    var lap = riportLap(), adat = lap.getDataRange().getValues(), sor = -1;
    for (var i = 1; i < adat.length; i++) if (String(adat[i][0] || '').trim() === bolt) { sor = i + 1; break; }
    var ertek = [[bolt, cimek.join(', '), Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm'), admin.nev || admin.email]];
    if (sor > 0) lap.getRange(sor, 1, 1, 4).setValues(ertek); else lap.appendRow(ertek[0]);
  } finally { zar.releaseLock(); }
  // jogok: a bolt címzettjei a bolt táblázatát, a „Minden bolt” címzettjei a teljes archívumot és az összes bolt táblázatát látják
  if (bolt === HAJNALI || bolt === HIANYZO) { var k0 = riportBeall(admin); k0.hibak = []; return k0; }   // táblázat-jog itt nem kell
  var hibak = [];
  if (bolt === MINDEN_BOLT) hibak = jogSzinkron(DriveApp.getFileById(archivTabla().getId()), cimek, 'minden');
  else if (cimek.length || PropertiesService.getScriptProperties().getProperty(boltTablaKulcs(bolt))) hibak = jogSzinkron(DriveApp.getFileById(boltTabla(bolt).getId()), cimek.concat(cimekOlvas()[MINDEN_BOLT] || []), 'bolt');
  if (bolt === MINDEN_BOLT) {   // a „Minden bolt” címzettjei minden meglévő bolti táblázatot is látnak
    var c = cimekOlvas();
    BOLTOK.forEach(function (b) {
      var id = PropertiesService.getScriptProperties().getProperty(boltTablaKulcs(b));
      if (id) try { jogSzinkron(DriveApp.getFileById(id), (c[b] || []).concat(cimek), 'bolt'); } catch (e) {}
    });
  }
  var ki = riportBeall(admin); ki.hibak = hibak; return ki;
}

/** A fájl olvasói pontosan a megadott címek legyenek (a tulajdonos és a szerkesztők nem változnak). Visszaadja, akit nem sikerült hozzáadni. */
function jogSzinkron(fajl, cimek, mi) {
  var most = fajl.getViewers().map(function (u) { return String(u.getEmail() || '').toLowerCase(); });
  var szerk = fajl.getEditors().map(function (u) { return String(u.getEmail() || '').toLowerCase(); });
  var tulaj = ''; try { tulaj = String(fajl.getOwner().getEmail() || '').toLowerCase(); } catch (e) {}
  var hibak = [];
  cimek.forEach(function (c) {
    if (most.indexOf(c) >= 0 || szerk.indexOf(c) >= 0 || c === tulaj) return;
    try { fajl.addViewer(c); } catch (e) { hibak.push(c); }
  });
  most.forEach(function (c) { if (c && cimek.indexOf(c) < 0) { try { fajl.removeViewer(c); } catch (e) {} } });
  return hibak;
}

/* ---------- mappák és táblázatok ---------- */
function riportMappa() { return almappa(DriveApp.getFolderById(ZAROS_MAPPA), RIPORT_MAPPA_NEV); }
function boltTablaKulcs(bolt) { return 'rt_' + Utilities.base64EncodeWebSafe(bolt); }
function ujTabla(nev, mappa) {
  var ss = SpreadsheetApp.create(nev);
  try { ss.setSpreadsheetLocale('hu_HU'); ss.setSpreadsheetTimeZone('Europe/Budapest'); } catch (e) {}
  DriveApp.getFileById(ss.getId()).moveTo(mappa);
  return ss;
}
function tablaKeres(kulcs, nev, mappaFn, letrehoz, epit) {
  var pr = PropertiesService.getScriptProperties(), id = pr.getProperty(kulcs);
  if (id) { try { var f = DriveApp.getFileById(id); if (!f.isTrashed()) return SpreadsheetApp.openById(id); } catch (e) {} }
  var mappa = mappaFn(), it = mappa.getFilesByName(nev);
  while (it.hasNext()) { var g = it.next(); if (!g.isTrashed() && g.getMimeType() === MimeType.GOOGLE_SHEETS) { pr.setProperty(kulcs, g.getId()); return SpreadsheetApp.openById(g.getId()); } }
  if (!letrehoz) return null;
  var ss = ujTabla(nev, mappa); epit(ss); pr.setProperty(kulcs, ss.getId());
  return ss;
}
function boltTabla(bolt, nemHoz) {
  return tablaKeres(boltTablaKulcs(bolt), 'Zárás – ' + bolt, function () { return almappa(riportMappa(), 'Boltonként'); }, !nemHoz, function (ss) {
    var elso = ss.getSheets()[0]; elso.setName('Zárások');
    ['Részletek', 'Váltó és boríték', 'Kiadások'].forEach(function (n) { ss.insertSheet(n); });
    ss.insertSheet('_adat').hideSheet();
    // aki a „Minden bolt” listán van, ezt is látja
    try { jogSzinkron(DriveApp.getFileById(ss.getId()), (cimekOlvas()[bolt] || []).concat(cimekOlvas()[MINDEN_BOLT] || []), 'bolt'); } catch (e) {}
  });
}
function archivTabla() {
  return tablaKeres('riportArchiv', ARCHIV_NEV, riportMappa, true, function (ss) {
    var z = ss.getSheets()[0]; z.setName('Zárások');
    z.getRange(1, 1, 1, ARCH_FEJ.length).setValues([ARCH_FEJ]); formaz(z);
    z.getRange('A:A').setNumberFormat('yyyy.mm.dd. hh:mm'); z.getRange('B:B').setNumberFormat('yyyy.mm.dd.');
    z.getRange(2, 7, z.getMaxRows() - 1, OSSZ.length).setNumberFormat('#,##0');
    z.setColumnWidth(3, 190); z.setFrozenColumns(3);
    var c = ss.insertSheet('Címletek'); c.appendRow(['Beérkezett', 'Dátum', 'Bolt', 'Változat', 'Hová', 'Címlet', 'Darab', 'Összeg']); formaz(c);
    c.getRange('A:A').setNumberFormat('yyyy.mm.dd. hh:mm'); c.getRange('B:B').setNumberFormat('yyyy.mm.dd.'); c.getRange('F:H').setNumberFormat('#,##0');
    var k = ss.insertSheet('Kiadások'); k.appendRow(['Beérkezett', 'Dátum', 'Bolt', 'Változat', 'Megnevezés', 'Összeg']); formaz(k);
    k.getRange('A:A').setNumberFormat('yyyy.mm.dd. hh:mm'); k.getRange('B:B').setNumberFormat('yyyy.mm.dd.'); k.getRange('F:F').setNumberFormat('#,##0');
    kereseoEpit(ss.insertSheet('Kereső', 0));
    var n = ss.insertSheet('Napló'); n.appendRow(['Idő', 'Bolt', 'Dátum', 'Esemény']); formaz(n); n.setColumnWidth(4, 600);
  });
}
/** Kereső fül: bolt + időszak kiválasztása, alatta összesítés naponként és boltonként (csak a legfrissebb változatok). */
function kereseoEpit(l) {
  l.getRange('A1:A3').setValues([['Bolt'], ['Dátumtól'], ['Dátumig']]).setFontWeight('bold');
  l.getRange('B1').setValue('Összes bolt').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Összes bolt'].concat(BOLTOK), true).build());
  l.getRange('B2').setFormula('=TODAY()-30'); l.getRange('B3').setFormula('=TODAY()');
  l.getRange('B2:B3').setNumberFormat('yyyy.mm.dd.').setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build());
  l.getRange('B1:B3').setBackground('#FFF4D6');
  l.getRange('D1').setValue('Válaszd ki a boltot és az időszakot (sárga mezők). Alul azonnal frissül.').setFontColor('#7a6250');
  var f = 'Zárások!$C:$C,IF($B$1="Összes bolt","*",$B$1),Zárások!$B:$B,">="&$B$2,Zárások!$B:$B,"<="&$B$3,Zárások!$E:$E,1';
  l.getRange('A5:F5').setValues([['Zárások', 'Forgalom NAV', 'Napi átlag', 'Vevőszám', 'Átlag kosár', 'Borítékba']]);
  l.getRange('A6:F6').setFormulas([['=COUNTIFS(' + f + ')', '=SUMIFS(Zárások!$G:$G,' + f + ')', '=IFERROR(B6/COUNTUNIQUEIFS(Zárások!$B:$B,' + f + '),"")',
    '=SUMIFS(Zárások!$H:$H,' + f + ')', '=IFERROR(B6/D6,"")', '=SUMIFS(Zárások!$N:$N,' + f + ')']]);
  l.getRange('A5:F5').setBackground('#823D02').setFontColor('#ffffff').setFontWeight('bold');
  l.getRange('A6:F6').setNumberFormat('#,##0').setFontSize(13).setFontWeight('bold');
  var felt = '"where E = 1 and B >= date \'"&TEXT($B$2,"yyyy-mm-dd")&"\' and B <= date \'"&TEXT($B$3,"yyyy-mm-dd")&"\'"&IF($B$1="Összes bolt",""," and C = \'"&$B$1&"\'")';
  l.getRange('A8').setValue('Naponként').setFontWeight('bold');
  l.getRange('A9').setFormula('=IFERROR(QUERY(Zárások!$A:$S,"select B, sum(G), sum(H), sum(N), sum(M) "&' + felt + '&" group by B order by B desc label B \'Dátum\', sum(G) \'Forgalom NAV\', sum(H) \'Vevőszám\', sum(N) \'Borítékba\', sum(M) \'Törlések\'",1),"Nincs zárás ebben az időszakban.")');
  l.getRange('H8').setValue('Boltonként').setFontWeight('bold');
  l.getRange('H9').setFormula('=IFERROR(QUERY(Zárások!$A:$S,"select C, count(G), sum(G), sum(H), sum(N) "&' + felt + '&" group by C order by sum(G) desc label C \'Bolt\', count(G) \'Zárások\', sum(G) \'Forgalom NAV\', sum(H) \'Vevőszám\', sum(N) \'Borítékba\'",1),"")');
  l.getRange('A9:L400').setNumberFormat('#,##0'); l.getRange('A10:A400').setNumberFormat('yyyy.mm.dd.');
  l.setColumnWidth(1, 120); l.setColumnWidth(8, 190); [2, 3, 4, 5, 6, 9, 10, 11, 12].forEach(function (c) { l.setColumnWidth(c, 120); });
}
function naplo(bolt, datum, szoveg) {
  try { var ss = archivTabla(), n = ss.getSheetByName('Napló') || ss.insertSheet('Napló'); n.appendRow([Utilities.formatDate(new Date(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm'), bolt, datum, String(szoveg).slice(0, 1000)]); } catch (e) {}
}

/* ---------- a telefonról jött adatok ellenőrzése ---------- */
function adatTisztit(x) {
  x = x && typeof x === 'object' ? x : {};
  var szam = function (v) { return (typeof v === 'number' && isFinite(v) && Math.abs(v) < 1e10) ? v : null; };
  var szov = function (v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').slice(0, n || 120); };
  var lista = function (v, n) { return Array.isArray(v) ? v.slice(0, n) : []; };
  var cimlet = function (o) {
    var k = {}; if (o && typeof o === 'object') Object.keys(o).forEach(function (c) { var n = +c, d = Math.floor(+o[c]); if (CIMLET_LISTA.indexOf(n) >= 0 && d > 0 && d < 100000) k[n] = d; });
    return k;
  };
  return {
    kasszak: lista(x.kasszak, 20).map(function (v) { return szov(v, 60); }),
    csoportok: lista(x.csoportok, 12).map(function (cs) {
      return { cim: szov(cs && cs.cim, 60), sorok: lista(cs && cs.sorok, 40).map(function (r) {
        return { k: szov(r && r.k, 20), cim: szov(r && r.cim, 120), me: szov(r && r.me, 6), ertek: szam(r && r.ertek),
          reszek: Array.isArray(r && r.reszek) ? r.reszek.slice(0, 100).map(function (q) { return { cim: szov(q && q.cim, 60), ertek: szam(q && q.ertek) }; }) : null };
      }) };
    }),
    kiadas: lista(x.kiadas, 20).map(function (r) { return { nev: szov(r && r.nev, 80), osszeg: szam(r && r.osszeg) }; }),
    valto: lista(x.valto, 20).map(function (v) { return { nev: szov(v && v.nev, 60), ossz: szam(v && v.ossz), db: cimlet(v && v.db) }; }),
    boritek: { ossz: szam(x.boritek && x.boritek.ossz), db: cimlet(x.boritek && x.boritek.db) },
    teljesKp: cimlet(x.teljesKp),
    ido: /^\d{2}:\d{2}$/.test(String(x.ido || '')) ? String(x.ido) : '',
    urlap: urlapTisztit(x.urlap)   // a dolgozó által kitöltött űrlap (az „Előző zárások részletes javítása” ebből tölti vissza)
  };
}
/** A kitöltött űrlap: csak egyszerű adatok (szöveg, szám, igen/nem), korlátozott méretben; ha túl nagy, nem tároljuk. */
function urlapTisztit(u) {
  var tisztit = function (v, mely) {
    if (v == null) return null;
    if (typeof v === 'number') return isFinite(v) ? v : null;
    if (typeof v === 'boolean') return v;
    if (typeof v === 'string') return v.replace(/[\u0000-\u001f]/g, ' ').slice(0, 300);
    if (mely > 4 || typeof v !== 'object') return null;
    if (Array.isArray(v)) return v.slice(0, 100).map(function (x) { return tisztit(x, mely + 1); });
    var o = {}; Object.keys(v).slice(0, 300).forEach(function (k) { if (/^[\w.-]{1,40}$/.test(k)) o[k] = tisztit(v[k], mely + 1); });
    return o;
  };
  if (!u || typeof u !== 'object' || Array.isArray(u)) return null;
  var ki = tisztit(u, 0);
  try { if (JSON.stringify(ki).length > 20000) return null; } catch (e) { return null; }
  return ki;
}
function ertek(a, k) {
  if (k === '_kiadas') { var ki = a.kiadas.filter(function (r) { return r.osszeg != null; }); return ki.length ? ki.reduce(function (s, r) { return s + r.osszeg; }, 0) : 0; }
  if (k === '_torles') { var t = null; a.csoportok.forEach(function (cs) { if (/törl/i.test(cs.cim)) cs.sorok.forEach(function (r) { if (r.ertek != null) t = (t || 0) + r.ertek; }); }); return t; }
  for (var i = 0; i < a.csoportok.length; i++) for (var j = 0; j < a.csoportok[i].sorok.length; j++) if (a.csoportok[i].sorok[j].k === k) return a.csoportok[i].sorok[j].ertek;
  return null;
}
function cimletOssz(db) { return Object.keys(db || {}).reduce(function (s, c) { return s + c * db[c]; }, 0); }

/* ---------- feldolgozás ---------- */
function riportFeldolgoz(bolt, ev, ho, nap, nyers, kitolto, kepBlob, kepFajl, csendes) {   // csendes: javított zárás, e-mail nélkül
  var a = adatTisztit(nyers);
  var iso = ev + '-' + (ho < 10 ? '0' : '') + ho + '-' + (nap < 10 ? '0' : '') + nap;
  var datum = iso.replace(/-/g, '.') + '.';
  var zar = LockService.getScriptLock();
  zar.waitLock(30000);
  var valtozat, bt, arch;
  try {
    arch = archivTabla();
    valtozat = archivIr(arch, bolt, iso, a, kitolto, kepFajl);
    bt = boltTabla(bolt);
    boltTablaIr(bt, iso, valtozat, a, kitolto, kepFajl.getId());
  } finally { zar.releaseLock(); }
  if (!csendes) levelKuld(bolt, datum, valtozat, a, kitolto, kepBlob, kepFajl.getUrl(), bt.getUrl(), arch.getUrl(), null);
}

function archivIr(ss, bolt, iso, a, kitolto, kepFajl) {
  var z = ss.getSheetByName('Zárások'), most = new Date();
  // korábbi változatok ugyanarra a napra: nem érvényesek többé (áthúzva)
  var utolso = z.getLastRow(), valtozat = 1;
  if (utolso > 1) {
    var tol = Math.max(2, utolso - 3000), bc = z.getRange(tol, 2, utolso - tol + 1, 3).getValues();
    for (var i = 0; i < bc.length; i++) {
      var d = bc[i][0] instanceof Date ? Utilities.formatDate(bc[i][0], ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd') : String(bc[i][0]);
      if (d === iso && String(bc[i][1]) === bolt) {
        valtozat = Math.max(valtozat, Number(bc[i][2] || 1) + 1);
        z.getRange(tol + i, 5).setValue(0);
        z.getRange(tol + i, 1, 1, ARCH_FEJ.length).setFontLine('line-through').setFontColor('#9a8a7a');
      }
    }
  }
  var sor = [most, iso, bolt, valtozat, 1, kitolto].concat(OSSZ.map(function (o) { var v = ertek(a, o[1]); return v == null ? '' : v; }))
    .concat([kepFajl.getUrl(), JSON.stringify(a).slice(0, 49000)]);
  // minden egyes mező saját oszlopba (az oszlop magától létrejön, ha új mező jelenik meg)
  var fej = z.getRange(1, 1, 1, z.getLastColumn()).getValues()[0].map(String);
  var tobb = [];
  a.csoportok.forEach(function (cs) { cs.sorok.forEach(function (r) {
    tobb.push([cs.cim + ': ' + r.cim, r.ertek]);
    if (r.reszek && r.reszek.length > 1) r.reszek.forEach(function (q) { tobb.push([cs.cim + ': ' + r.cim + ' – ' + q.cim, q.ertek]); });
  }); });
  a.valto.forEach(function (v) { tobb.push(['Váltó: ' + v.nev, v.ossz]); });
  tobb.forEach(function (t) {
    var i = fej.indexOf(t[0]);
    if (i < 0) { fej.push(t[0]); i = fej.length - 1; z.getRange(1, i + 1).setValue(t[0]).setBackground('#823D02').setFontColor('#ffffff').setFontWeight('bold').setWrap(true); }
    while (sor.length <= i) sor.push('');
    sor[i] = t[1] == null ? '' : t[1];
  });
  var r = z.getLastRow() + 1;
  z.getRange(r, 1, 1, sor.length).setValues([sor]).setFontLine('none').setFontColor('#000000');
  if (sor.length > ARCH_FEJ.length) z.getRange(r, ARCH_FEJ.length + 1, 1, sor.length - ARCH_FEJ.length).setNumberFormat('#,##0.##');
  // címletek: soronként egy címlet
  var c = ss.getSheetByName('Címletek'), cs = [];
  a.valto.forEach(function (v) { CIMLET_LISTA.forEach(function (n) { if (v.db[n]) cs.push([most, iso, bolt, valtozat, v.nev + ' (váltó)', n, v.db[n], n * v.db[n]]); }); });
  CIMLET_LISTA.forEach(function (n) { if (a.boritek.db[n]) cs.push([most, iso, bolt, valtozat, 'Boríték', n, a.boritek.db[n], n * a.boritek.db[n]]); });
  if (cs.length) c.getRange(c.getLastRow() + 1, 1, cs.length, 8).setValues(cs);
  var k = ss.getSheetByName('Kiadások'), ks = a.kiadas.filter(function (x) { return x.nev || x.osszeg != null; }).map(function (x) { return [most, iso, bolt, valtozat, x.nev, x.osszeg == null ? '' : x.osszeg]; });
  if (ks.length) k.getRange(k.getLastRow() + 1, 1, ks.length, 6).setValues(ks);
  return valtozat;
}

/** A bolt táblázata: az utolsó RIPORT_DB zárás. A rejtett „_adat” fülön soronként egy zárás; ebből épül újra minden fül. */
function boltTablaIr(ss, iso, valtozat, a, kitolto, kepId) {
  var ad = ss.getSheetByName('_adat') || ss.insertSheet('_adat');
  var sorok = ad.getLastRow() ? ad.getRange(1, 1, ad.getLastRow(), 4).getValues() : [];
  sorok = sorok.filter(function (s) { return String(s[0]) && String(s[0]) !== iso; });   // ugyanaz a nap: felülírjuk
  if (a) sorok.push([iso, valtozat, kitolto, JSON.stringify({ a: a, kep: kepId })]);   // a nélkül: a nap törlése (zárás törlése)
  sorok.sort(function (x, y) { return String(y[0]).localeCompare(String(x[0])); });
  sorok = sorok.slice(0, RIPORT_DB);   // a 7. (legrégebbi) kiesik, végleg
  ad.clear(); if (sorok.length) ad.getRange(1, 1, sorok.length, 4).setNumberFormat('@').setValues(sorok.map(function (s) { return [String(s[0]), String(s[1]), String(s[2]), String(s[3])]; }));
  if (!ad.isSheetHidden()) ad.hideSheet();
  var z = sorok.map(function (s) { var j = {}; try { j = JSON.parse(s[3]); } catch (e) {} return { iso: String(s[0]), datum: String(s[0]).replace(/-/g, '.') + '.', v: Number(s[1]) || 1, ki: String(s[2]), a: adatTisztit(j.a), kep: j.kep || '' }; });

  // 1) Zárások: egy sor egy nap
  var l = lapUj(ss, 'Zárások', 0);
  var fej = ['Dátum', 'Kitöltő', 'Javítva'].concat(OSSZ.map(function (o) { return o[0]; }));
  var ert = z.map(function (x) { return [x.datum, x.ki, x.v > 1 ? x.v + '. változat' : ''].concat(OSSZ.map(function (o) { var v = ertek(x.a, o[1]); return v == null ? '' : v; })); });
  lapIr(l, fej, ert); l.getRange(2, 4, Math.max(1, ert.length), OSSZ.length).setNumberFormat('#,##0.##');
  l.setColumnWidth(1, 105); l.setFrozenColumns(1);
  l.getRange(ert.length + 3, 1).setValue('Ebben a táblázatban mindig az utolsó ' + RIPORT_DB + ' zárás látszik. Új nap zárásánál a legrégebbi kiesik.').setFontColor('#7a6250').setFontStyle('italic');

  // 2) Részletek: minden mező, dátumonként egy oszlop (a legfrissebb balra)
  var r = lapUj(ss, 'Részletek', 1), sorrend = [], cimkek = {}, alok = {};
  z.forEach(function (x) { x.a.csoportok.forEach(function (cs) { cs.sorok.forEach(function (s) {
    var k = cs.cim + '|' + s.cim;
    if (!cimkek[k]) { cimkek[k] = [cs.cim, s.cim + (s.me ? ' (' + s.me + ')' : '')]; sorrend.push(k); alok[k] = []; }
    if (s.reszek && s.reszek.length > 1) s.reszek.forEach(function (q) { if (alok[k].indexOf(q.cim) < 0) alok[k].push(q.cim); });
  }); }); });
  var kulcsok = [];
  sorrend.forEach(function (k) { kulcsok.push(k); alok[k].forEach(function (q) { cimkek[k + '|' + q] = ['', '      – ' + q]; kulcsok.push(k + '|' + q); }); });
  var keres = function (x, kk) {
    var p = kk.split('|'); var cs = x.a.csoportok.filter(function (c) { return c.cim === p[0]; })[0]; if (!cs) return '';
    var s = cs.sorok.filter(function (q) { return q.cim === p[1]; })[0]; if (!s) return '';
    if (p.length === 2) return s.ertek == null ? '' : s.ertek;
    var q = (s.reszek || []).filter(function (y) { return y.cim === p[2]; })[0]; return q && q.ertek != null ? q.ertek : '';
  };
  var rert = kulcsok.map(function (kk) { return cimkek[kk].concat(z.map(function (x) { return keres(x, kk); })); });
  rert.push(['', 'Kiadások'].concat(z.map(function () { return ''; })));
  var maxKi = Math.max.apply(null, [0].concat(z.map(function (x) { return x.a.kiadas.length; })));
  for (var i = 0; i < maxKi; i++) rert.push(['', '      ' + (i + 1) + '. kiadás'].concat(z.map(function (x) { var k = x.a.kiadas[i]; return k ? (k.nev || '') + (k.osszeg != null ? ': ' + szamSz(k.osszeg) + ' Ft' : '') : ''; })));
  lapIr(r, ['Csoport', 'Tétel'].concat(z.map(function (x) { return x.datum; })), rert);
  r.getRange(2, 3, Math.max(1, rert.length), Math.max(1, z.length)).setNumberFormat('#,##0.##');
  r.setColumnWidth(1, 160); r.setColumnWidth(2, 330); r.setFrozenColumns(2);

  // 3) Váltó és boríték: címletenként
  var v = lapUj(ss, 'Váltó és boríték', 2), vert = [];
  z.forEach(function (x) {
    x.a.valto.forEach(function (k) { vert.push([x.datum, k.nev + ' (váltó)'].concat(CIMLET_LISTA.map(function (n) { return k.db[n] || ''; })).concat([cimletOssz(k.db) || k.ossz || ''])); });
    vert.push([x.datum, 'Boríték'].concat(CIMLET_LISTA.map(function (n) { return x.a.boritek.db[n] || ''; })).concat([x.a.boritek.ossz == null ? cimletOssz(x.a.boritek.db) : x.a.boritek.ossz]));
  });
  lapIr(v, ['Dátum', 'Hová'].concat(CIMLET_LISTA.map(function (n) { return szamSz(n) + ' Ft'; })).concat(['Összesen Ft']), vert);
  v.getRange(2, 15, Math.max(1, vert.length), 1).setNumberFormat('#,##0').setFontWeight('bold');
  v.setColumnWidth(2, 170);
  vert.forEach(function (s, i) { if (s[1] === 'Boríték') v.getRange(i + 2, 1, 1, 15).setBackground('#E8F4E8'); });

  // 4) Kiadások
  var k = lapUj(ss, 'Kiadások', 3), kert = [];
  z.forEach(function (x) { x.a.kiadas.forEach(function (q) { if (q.nev || q.osszeg != null) kert.push([x.datum, q.nev, q.osszeg == null ? '' : q.osszeg]); }); });
  lapIr(k, ['Dátum', 'Megnevezés', 'Összeg Ft'], kert); k.getRange('C:C').setNumberFormat('#,##0'); k.setColumnWidth(2, 260);
}
function lapUj(ss, nev, hely) {
  var l = ss.getSheetByName(nev) || ss.insertSheet(nev, hely);
  l.clear(); l.setFrozenColumns(0);
  if (l.getMaxColumns() > 30) l.deleteColumns(31, l.getMaxColumns() - 30);
  return l;
}
function lapIr(l, fej, sorok) {
  var w = Math.max(fej.length, sorok.reduce(function (m, s) { return Math.max(m, s.length); }, 0));
  var pad = function (s) { s = s.slice(); while (s.length < w) s.push(''); return s; };
  if (l.getMaxColumns() < w) l.insertColumnsAfter(l.getMaxColumns(), w - l.getMaxColumns());
  l.getRange(1, 1, 1, w).setValues([pad(fej)]);
  if (sorok.length) l.getRange(2, 1, sorok.length, w).setValues(sorok.map(pad));
  formaz(l);
}
function szamSz(n) {
  if (n == null || n === '') return '';
  var neg = n < 0, a = Math.abs(n), egesz = Math.floor(a), tort = Math.round((a - egesz) * 100);
  if (tort === 100) { egesz++; tort = 0; }
  var s = String(egesz).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  return (neg ? '−' : '') + s + (tort ? ',' + (tort < 10 ? '0' : '') + tort : '');
}

/* ---------- e-mail ---------- */
function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function levelTargy(bolt, datum, valtozat, a, elotag) {
  var f = ertek(a, 'navTeljes');
  return (elotag || '') + (valtozat > 1 ? 'JAVÍTOTT – ' : '') + 'Zárás – ' + bolt + ' – ' + datum + (f != null ? ' – Forgalom: ' + szamSz(f).replace(/\u00a0/g, ' ') + ' Ft' : '');
}
function levelHtml(bolt, datum, valtozat, a, kitolto, linkek) {
  var BARNA = '#7b3f12', VONAL = '#e3d2b6', HALK = '#7a6250';
  var td = 'padding:5px 8px;border-bottom:1px solid ' + VONAL + ';';
  var jobb = td + 'text-align:right;white-space:nowrap;';
  var me = function (v, m) { return v == null ? '–' : szamSz(m === 'Ft' ? Math.round(v) : v) + (m ? '\u00a0' + m : ''); };
  var tabla = function (belso) { return '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;font-size:14px;margin:0 0 6px">' + belso + '</table>'; };
  var cim = function (t, jobbSz) { return '<h3 style="margin:22px 0 6px;font-size:16px;color:' + BARNA + '">' + h(t) + (jobbSz ? '<span style="float:right;color:#2b1a0e">' + h(jobbSz) + '</span>' : '') + '</h3>'; };
  var o = [];
  o.push('<div style="font-family:Arial,Helvetica,sans-serif;color:#2b1a0e;max-width:660px">');
  if (valtozat > 1) o.push('<p style="background:#fff4d6;border-left:4px solid #f2b632;padding:8px 12px;margin:0 0 12px"><b>Javított zárás</b> (' + valtozat + '. változat). Ez felülírja az erre a napra korábban küldött zárást.</p>');
  o.push('<p style="margin:0 0 12px">Elkészült a zárás: <b>' + h(bolt) + '</b>, ' + h(datum) + ' Kitöltötte: <b>' + h(kitolto || '–') + '</b>' + (a.ido ? ', ' + h(a.ido) : '') + '.</p>');
  // fő számok
  var valtoOssz = a.valto.reduce(function (s, v) { return s + (v.ossz || cimletOssz(v.db)); }, 0);
  var kpi = [['Forgalom NAV', me(ertek(a, 'navTeljes'), 'Ft')], ['Vevőszám', me(ertek(a, 'navVevo'))], ['Kosárérték', me(ertek(a, 'kosar'), 'Ft')],
    ['Borítékba', me(ertek(a, 'boritek'), 'Ft')], ['Váltó vissza', valtoOssz ? me(valtoOssz, 'Ft') : '–']];
  o.push('<div>' + kpi.map(function (k) {
    return '<div style="display:inline-block;vertical-align:top;background:#f7efe2;border-radius:8px;padding:8px 10px;margin:0 6px 6px 0"><div style="font-size:12px;color:' + HALK + '">' + h(k[0]) + '</div><div style="font-size:17px;font-weight:bold;white-space:nowrap">' + h(k[1]) + '</div></div>';
  }).join('') + '</div>');
  // csoportonként minden adat
  var kn = a.kasszak;
  a.csoportok.forEach(function (cs) {
    if (!cs.sorok.length) return;
    var kasszas = kn.length > 1 && cs.sorok.some(function (s) { return s.reszek && s.reszek.length === kn.length && s.reszek.every(function (q, i) { return q.cim === kn[i]; }); });
    var ossz = /törl/i.test(cs.cim) ? me(ertek(a, '_torles'), 'Ft') : '';
    o.push(cim(cs.cim + (kasszas ? ' – kasszánként' : ''), ossz));
    if (kasszas) {
      var fej = '<tr><td style="' + td + 'color:' + HALK + ';font-size:12px"></td>' + kn.map(function (k) { return '<td style="' + jobb + 'color:' + HALK + ';font-size:12px">' + h(k) + '</td>'; }).join('') + '<td style="' + jobb + 'color:' + HALK + ';font-size:12px">Összesen</td></tr>';
      o.push(tabla(fej + cs.sorok.map(function (s) {
        var resz = s.reszek && s.reszek.length === kn.length && s.reszek.every(function (q, i) { return q.cim === kn[i]; });
        var t = '<tr><td style="' + td + '">' + h(s.cim) + '</td>' + kn.map(function (k, i) { return '<td style="' + jobb + '">' + (resz ? h(me(s.reszek[i].ertek, s.me)) : '') + '</td>'; }).join('') + '<td style="' + jobb + 'font-weight:bold">' + h(me(s.ertek, s.me)) + '</td></tr>';
        if (!resz && s.reszek && s.reszek.length > 1) t += s.reszek.map(function (q) { return '<tr><td style="' + td + 'padding-left:22px;color:' + HALK + ';font-size:13px">' + h(q.cim) + '</td>' + kn.map(function () { return '<td style="' + td + '"></td>'; }).join('') + '<td style="' + jobb + 'color:' + HALK + ';font-size:13px">' + h(me(q.ertek, s.me)) + '</td></tr>'; }).join('');
        return t;
      }).join('')));
    } else {
      o.push(tabla(cs.sorok.map(function (s) {
        var t = '<tr><td style="' + td + (s.ertek === 0 ? 'color:' + HALK + ';' : '') + '">' + h(s.cim) + '</td><td style="' + jobb + (s.ertek === 0 ? 'color:' + HALK + ';' : 'font-weight:bold;') + '">' + h(me(s.ertek, s.me)) + '</td></tr>';
        if (s.reszek && s.reszek.length > 1) t += s.reszek.map(function (q) { return '<tr><td style="' + td + 'padding-left:22px;color:' + HALK + ';font-size:13px">' + h(q.cim) + '</td><td style="' + jobb + 'color:' + HALK + ';font-size:13px">' + h(me(q.ertek, s.me)) + '</td></tr>'; }).join('');
        return t;
      }).join('')));
    }
  });
  // kiadások
  var ki = a.kiadas.filter(function (x) { return x.nev || x.osszeg != null; });
  o.push(cim('Kiadások', me(ertek(a, '_kiadas'), 'Ft')));
  o.push(ki.length ? tabla(ki.map(function (x) { return '<tr><td style="' + td + '">' + h(x.nev || '–') + '</td><td style="' + jobb + '">' + h(me(x.osszeg, 'Ft')) + '</td></tr>'; }).join('')) : '<p style="margin:0;color:' + HALK + '">Nem volt kiadás.</p>');
  // váltó és boríték címletenként
  var cimletTabla = function (nev, db, ossz, zold) {
    var sorok = CIMLET_LISTA.filter(function (n) { return db[n]; }).map(function (n) { return '<tr><td style="' + td + '">' + szamSz(n) + '\u00a0Ft</td><td style="' + jobb + '">' + db[n] + '\u00a0db</td><td style="' + jobb + '">' + szamSz(n * db[n]) + '\u00a0Ft</td></tr>'; }).join('');
    return '<div style="border:1px solid ' + (zold ? '#9ccc9f' : VONAL) + ';border-radius:8px;margin:0 0 10px;max-width:420px;overflow:hidden"><div style="background:' + (zold ? '#e8f4e8;color:#2e7d32' : '#f1e2c8') + ';padding:7px 10px;font-weight:bold">' + h(nev) + '<span style="float:right">' + h(me(ossz, 'Ft')) + '</span></div>' +
      (sorok ? tabla(sorok) : '<p style="margin:6px 10px;color:' + HALK + '">Címletek nélkül.</p>') + '</div>';
  };
  if (a.valto.length || a.boritek.ossz != null) {
    o.push(cim('Váltópénz vissza a kasszákba és a boríték'));
    a.valto.forEach(function (v) { o.push(cimletTabla(v.nev + ': vissza', v.db, v.ossz || cimletOssz(v.db))); });
    o.push(cimletTabla('Borítékba', a.boritek.db, a.boritek.ossz != null ? a.boritek.ossz : cimletOssz(a.boritek.db), true));
  }
  // linkek
  var gomb = function (t, u, fo) { return '<a href="' + h(u) + '" style="display:inline-block;margin:0 8px 8px 0;padding:9px 14px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:14px;' + (fo ? 'background:' + BARNA + ';color:#fff' : 'border:1.5px solid ' + BARNA + ';color:' + BARNA) + '">' + h(t) + '</a>'; };
  o.push('<div style="margin:20px 0 10px">' + (linkek.bolt ? gomb('A bolt táblázata (utolsó ' + RIPORT_DB + ' zárás)', linkek.bolt, true) : '') + (linkek.archiv ? gomb('Teljes archívum', linkek.archiv) : '') + (linkek.kep ? gomb('Kép a Drive-on', linkek.kep) : '') + '</div>');
  o.push('<p style="font-size:12px;color:' + HALK + ';margin:14px 0 0">A zárós papír képe csatolva. Ezt a levelet a Lipóti zárós papír rendszer küldte automatikusan. A címzetteket a szerkesztőben („Riport e-mailek”) lehet módosítani.</p></div>');
  return o.join('');
}
function levelKuld(bolt, datum, valtozat, a, kitolto, kepBlob, kepUrl, boltUrl, archUrl, csakNeki) {
  var c = cimekOlvas();
  var boltC = csakNeki ? [csakNeki] : (c[bolt] || []);
  var minden = csakNeki ? [] : (c[MINDEN_BOLT] || []).filter(function (x) { return boltC.indexOf(x) < 0; });
  if (!boltC.length && !minden.length) return 0;
  var kvota = MailApp.getRemainingDailyQuota();
  if (kvota < boltC.length + minden.length) { naplo(bolt, datum, 'Nem ment e-mail: elfogyott a mai e-mail keret (' + kvota + ' maradt).'); if (csakNeki) dob('Elfogyott a mai e-mail keret.', 'LOCKED'); return 0; }
  var targy = levelTargy(bolt, datum, valtozat, a, csakNeki ? 'PRÓBA – ' : '');
  var kuld = function (kinek, linkek) {
    MailApp.sendEmail({ to: kinek.join(','), subject: targy, htmlBody: levelHtml(bolt, datum, valtozat, a, kitolto, linkek), name: FELADO_NEV, attachments: kepBlob ? [kepBlob] : [] });
  };
  if (boltC.length) kuld(boltC, { bolt: boltUrl, archiv: csakNeki ? archUrl : '', kep: csakNeki ? kepUrl : '' });
  if (minden.length) kuld(minden, { bolt: boltUrl, archiv: archUrl, kep: kepUrl });
  if (!csakNeki) naplo(bolt, datum, 'E-mail elküldve (' + valtozat + '. változat): ' + boltC.concat(minden).length + ' címzett.');
  return boltC.length + minden.length;
}

/** Kitöltéshez: a bolt előző (a megadott napnál korábbi) zárásának kávégép és fagyigép óraállása. Nyilvános, csak ezt a két számot adja. */
function elozoAllas(p) {
  var bolt = String(p.bolt || '').trim(), iso = String(p.iso || '');
  if (BOLTOK.indexOf(bolt) < 0 || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) dob('Hibás kérés.', 'BAD');
  var ss = boltTabla(bolt, true), ad = ss && ss.getSheetByName('_adat');
  if (!ad || !ad.getLastRow()) return {};
  var sorok = ad.getRange(1, 1, ad.getLastRow(), 4).getValues()
    .filter(function (s) { return String(s[0]) && String(s[0]) < iso; })
    .sort(function (x, y) { return String(y[0]).localeCompare(String(x[0])); });
  if (!sorok.length) return {};
  var j = {}; try { j = JSON.parse(String(sorok[0][3])); } catch (e) { return {}; }
  var ki = { iso: String(sorok[0][0]), datum: String(sorok[0][0]).replace(/-/g, '.') + '.' };
  ((j.a && j.a.csoportok) || []).forEach(function (cs) { (cs.sorok || []).forEach(function (s) {
    if ((s.k === 'kavegep' || s.k === 'fagyigep' || s.k === 'kartya' || s.k === 'navTeljes' || s.k === 't1') && typeof s.ertek === 'number') ki[s.k] = s.ertek;   // kártya, NAV forgalom: „ugyanaz, mint tegnap?”; t1 (maradék eltétel másnapra): az előző napi maradék ellenőrzéséhez
  }); });
  return ki;
}

/** Próba e-mail a bejelentkezett adminnak: a bolt legutolsó zárásából. */
function riportProba(admin, p) {
  var bolt = String(p.bolt || '').trim();
  if (bolt === HIANYZO) { var hz = hianyzoFigyeles(admin.email); return { kinek: admin.email, hianyzo: true, hianyzik: hz.hianyzik }; }
  if (bolt === HAJNALI) { var h = hajnaliJelentes(admin.email); if (!h) dob('A tegnapi napról még nincs zárás, ezért most nincs mit elküldeni.', 'BAD'); return { kinek: admin.email, hajnali: true }; }
  if (BOLTOK.indexOf(bolt) < 0) dob('Ismeretlen üzlet.', 'BAD');
  var ss = boltTabla(bolt, true);
  var ad = ss && ss.getSheetByName('_adat');
  if (!ad || !ad.getLastRow()) dob('Ebből a boltból még nem érkezett zárás az új rendszerben. Az első zárás után tudsz próba e-mailt küldeni.', 'BAD');
  var s = ad.getRange(1, 1, 1, 4).getValues()[0], j = JSON.parse(String(s[3]));
  var a = adatTisztit(j.a), blob = null, kepUrl = '';
  try { var f = DriveApp.getFileById(j.kep); blob = f.getBlob(); kepUrl = f.getUrl(); } catch (e) {}
  var datum = String(s[0]).replace(/-/g, '.') + '.';
  levelKuld(bolt, datum, Number(s[1]) || 1, a, String(s[2]), blob, kepUrl, ss.getUrl(), archivTabla().getUrl(), admin.email);
  return { kinek: admin.email };
}

/* ===================== Hajnali Excel jelentés ===================== */
/**
 * Minden hajnalban (kb. 5 órakor) Excel jelentés megy a „★ Hajnali Excel jelentés” címzettjeinek
 * (a szerkesztőben: Riport e-mailek → Hajnali Excel jelentés) az előző nap zárásairól:
 * bolt neve, NAV forgalom, munkaóra (szendvicsüzemes boltban a pult és a szendvicsüzem munkaórája külön).
 * A boltok listája magától bővül: benne van minden aktív bolt és minden bolt, amelyik aznap zárt.
 * Bekapcsolás (egyszer): válaszd a „hajnaliBeallitas” függvényt → Futtatás → engedélyezd.
 */
function hajnaliBeallitas() {
  hajnaliIdozito();
  var b = hajnaliBeallOlvas();
  Logger.log('Kész: a hajnali Excel jelentés ' + (b.be ? 'minden nap ' + b.ora + ' óra körül megy.' : 'ki van kapcsolva.') + ' Címzettek: ' + ((cimekOlvas()[HAJNALI] || []).join(', ') || 'még nincs megadva (Riport e-mailek → Hajnali Excel jelentés)'));
}
/**
 * Egyszerű Excel (xlsx) fájl összeállítása saját kóddal (az xlsx egy ZIP-be csomagolt XML-csomag).
 * Az 1. sor a cím, a 3. sor a fejléc (barna háttér), alatta az adatok, a végén az Összesen sor.
 * tipusok: a 2. oszloptól kezdve oszloponként 'ft' vagy 'ora' (számformátum).
 */
function xlsxFajlok(lapNev, cim, fejlec, sorok, ossz, tipusok) {
  // Kinézet: rövid fejléc, a tartalomhoz igazított oszlopszélesség, a táblázat minden cellája vékony szegéllyel (az Összesen sor is).
  var esc = function (v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var oszlop = function (i) { return String.fromCharCode(65 + i); };
  // stílusok nyilvántartása: [számformátum, betű, kitöltés, keret, jobbra igazítás] → sorszám
  var keretek = ['<border><left/><right/><top/><bottom/><diagonal/></border>'], keretIdx = { '': 0 };
  var keret = function (k) {   // k: a szegélyes oldalak betűi (L, R, T, B) – mind vékony
    if (!(k in keretIdx)) {
      var o = function (b, n) { return k.indexOf(b) >= 0 ? '<' + n + ' style="thin"><color auto="1"/></' + n + '>' : '<' + n + '/>'; };
      keretIdx[k] = keretek.length; keretek.push('<border>' + o('L', 'left') + o('R', 'right') + o('T', 'top') + o('B', 'bottom') + '<diagonal/></border>');
    }
    return keretIdx[k];
  };
  var xfek = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], xfIdx = {};
  var st = function (fmt, font, fill, k, jobbra) {
    var kulcs = [fmt, font, fill, k, jobbra ? 1 : 0].join('|');
    if (!(kulcs in xfIdx)) {
      xfIdx[kulcs] = xfek.length;
      xfek.push('<xf numFmtId="' + fmt + '" fontId="' + font + '" fillId="' + fill + '" borderId="' + keret(k) + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">'
        + '<alignment vertical="center"' + (jobbra ? ' horizontal="right"' : '') + '/></xf>');
    }
    return xfIdx[kulcs];
  };
  var fmt = function (i) { var t = tipusok[i - 1]; return t === 'ft' ? 164 : t === 'eur' ? 165 : t === 'ora' ? 2 : 0; };
  var n = fejlec.length, utolso = 3 + sorok.length;   // a táblázat a 3. sortól (fejléc) az Összesen soráig tart
  var kk = function () { return 'LRTB'; };   // minden cella körül vékony szegély, vastag keret nincs
  var cella = function (r, i, v, s) {
    var ref = oszlop(i) + r, a = ' s="' + s + '"';
    if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + a + '><v>' + v + '</v></c>';
    if (v === '' || v == null) return '<c r="' + ref + '"' + a + '/>';
    return '<c r="' + ref + '"' + a + ' t="inlineStr"><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
  };
  var x = [];
  x.push('<row r="1" ht="22" customHeight="1">' + cella(1, 0, cim, st(0, 1, 0, '', false)) + '</row>');
  x.push('<row r="3" ht="20" customHeight="1">' + fejlec.map(function (f, i) { return cella(3, i, f, st(0, 2, 2, kk(3, i), false)); }).join('') + '</row>');
  sorok.forEach(function (sor, k) {
    var r = 4 + k;
    x.push('<row r="' + r + '">' + sor.map(function (v, i) { return cella(r, i, v, i ? st(fmt(i), 0, 0, kk(r, i), true) : st(0, 0, 0, kk(r, i), false)); }).join('') + '</row>');
  });
  var rO = utolso + 1;
  x.push('<row r="' + rO + '">' + ossz.map(function (v, i) { return cella(rO, i, v, i ? st(fmt(i), 3, 0, kk(rO, i), true) : st(0, 3, 0, kk(rO, i), false)); }).join('') + '</row>');
  // oszlopszélesség a leghosszabb tartalomhoz (a számok a kiírt formájukban: ezres tagolással, „ Ft”-tal)
  var hossz = function (v, i) {
    if (typeof v !== 'number') return String(v == null ? '' : v).length;
    var t = tipusok[i - 1]; return t === 'ft' ? Math.round(v).toLocaleString('hu-HU').length + 3 : t === 'eur' ? v.toFixed(2).length + 4 : t === 'ora' ? v.toFixed(2).length : String(v).length;
  };
  var szel = fejlec.map(function (f, i) {
    var m = f.length;
    sorok.concat([ossz]).forEach(function (sor) { m = Math.max(m, hossz(sor[i], i)); });
    return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + Math.ceil(m + 2) + '" customWidth="1"/>';
  }).join('');
  var lap = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
    + '<sheetViews><sheetView workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
    + '<cols>' + szel + '</cols><sheetData>' + x.join('') + '</sheetData></worksheet>';
  var stilus = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
    + '<numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0&quot; Ft&quot;"/><numFmt numFmtId="165" formatCode="#,##0.00&quot; €&quot;"/></numFmts>'
    + '<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>'
    + '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF823D02"/><bgColor indexed="64"/></patternFill></fill></fills>'
    + '<borders count="' + keretek.length + '">' + keretek.join('') + '</borders>'
    + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
    + '<cellXfs count="' + xfek.length + '">' + xfek.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  var fej = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  return [
    ['[Content_Types].xml', fej + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
      + '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
      + '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', fej + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', fej + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + esc(lapNev) + '" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', fej + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', stilus],
    ['xl/worksheets/sheet1.xml', lap]
  ];
}
function xlsxKeszit(lapNev, cim, fejlec, sorok, ossz, tipusok) {
  var blobok = xlsxFajlok(lapNev, cim, fejlec, sorok, ossz, tipusok).map(function (f) { return Utilities.newBlob(f[1], 'application/xml', f[0]); });
  return Utilities.zip(blobok, 'jelentes.xlsx').setContentType('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
function hajnaliBeallOlvas() {
  var pr = PropertiesService.getScriptProperties(), o = parseInt(pr.getProperty('hajnaliOra'), 10);
  var van = false; try { van = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'hajnaliJelentes'; }); } catch (e) {}
  return { ora: isNaN(o) ? 5 : o, be: pr.getProperty('hajnaliBe') !== '0', idozitve: van };
}
/** Az időzítő a beállítás szerint: be van-e kapcsolva, és hány órakor (Budapest idő szerint, az adott órában valamikor fut). */
function hajnaliIdozito() {
  var b = hajnaliBeallOlvas();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'hajnaliJelentes') ScriptApp.deleteTrigger(t); });
  if (b.be) ScriptApp.newTrigger('hajnaliJelentes').timeBased().atHour(b.ora).everyDays(1).inTimezone('Europe/Budapest').create();
}
/** Szerkesztőből: címzettek, időpont, be/ki. */
function hajnaliMent(admin, p) {
  var ora = Math.floor(Number(p.ora));
  if (!(ora >= 0 && ora <= 23)) dob('Hibás időpont.', 'BAD');
  var pr = PropertiesService.getScriptProperties();
  pr.setProperty('hajnaliOra', String(ora)); pr.setProperty('hajnaliBe', p.be === false ? '0' : '1');
  var ki = riportMent(admin, { bolt: HAJNALI, cimek: p.cimek });
  try { hajnaliIdozito(); } catch (e) { dob('A beállítás elmentve, de az időzítőt nem sikerült beállítani. Az Apps Scriptben futtasd egyszer a „hajnaliBeallitas” függvényt (engedélyezés).', 'BAD'); }
  ki.hajnaliBeall = hajnaliBeallOlvas(); return ki;
}
/** Szerkesztőből azonnal: a kért nap jelentése mindenkinek (vagy csak az adminnak). */
function hajnaliKuld(admin, p) {
  var iso = String(p.iso || '');
  if (iso && !/^\d{4}-\d{2}-\d{2}$/.test(iso)) dob('Hibás dátum.', 'BAD');
  var csak = p.mindenkinek ? '' : admin.email;
  if (!csak && !(cimekOlvas()[HAJNALI] || []).length) dob('Még nincs címzett megadva. Írd be a címeket, és mentsd el.', 'BAD');
  var db = hajnaliJelentes(csak, iso);
  if (!db) dob('Erről a napról még nincs zárás, ezért nincs mit elküldeni.', 'BAD');
  return { kinek: csak || (cimekOlvas()[HAJNALI] || []).join(', '), db: db };
}
function szendvicsBolt(bolt) {   // a bolt beállításában be van-e kapcsolva a szendvicsüzem
  var slug = String(bolt || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  try { var j = JSON.parse((sugokOlvas()['b-' + slug] || {}).szoveg || '{}'); if (typeof j.szendvics === 'boolean') return j.szendvics; } catch (e) {}
  return bolt === 'Bp, Római tér';   // alapból (amíg nincs elmentett beállítás) a Római téren van szendvicsüzem
}
function euroBolt(bolt) {   // a bolt beállításában be van-e kapcsolva az euró kassza
  var slug = String(bolt || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  try { var j = JSON.parse((sugokOlvas()['b-' + slug] || {}).szoveg || '{}'); return j.euro === true; } catch (e) { return false; }
}
function aktivBoltok() {
  var sz = (sugokOlvas()['aktiv-boltok'] || {}).szoveg || '{}', j;
  try { j = JSON.parse(sz); } catch (e) {   // régi, levágott mentés: a teljes listákat így is kiolvassuk
    j = {};
    ['boltok', 'torolt'].forEach(function (k) {
      var m = sz.match(new RegExp('"' + k + '":\\[([^\\]]*)\\]'));
      if (m) { try { j[k] = JSON.parse('[' + m[1] + ']'); } catch (e2) {} }
    });
  }
  var torolt = j.torolt || [];
  return (j.boltok || []).filter(function (b) { return torolt.indexOf(b) < 0; });
}
/** Nyitvatartás (a szerkesztőben, a „Beérkezett zárások” ablakban állítható): nyitva van-e a bolt az adott napon (iso: 2026-12-24).
 *  Eseti (ünnepi) beállítás felülírja a heti nyitvatartást. Ha nincs beállítva semmi: nyitva. */
/** Boltonként az első (nem törölt) zárás napja, iso formában (2026-12-15). Aki még nem zárt, nincs benne.
 *  A hiányzó zárás csak az első zárás utáni napokon számít (aki még el sem kezdte a rendszert, annak nem hiányzik). */
function elsoZarasok() {
  var ki = {}, mappak = DriveApp.getFolderById(ARCHIV_MAPPA).getFolders();
  while (mappak.hasNext()) {
    var m = mappak.next(), bolt = m.getName(), it = m.getFiles();
    while (it.hasNext()) {
      var f = it.next(), dt = /^(\d{2})(\d{2})(\d{2})\._/.exec(f.getName()); if (!dt || f.isTrashed()) continue;
      var iso = '20' + dt[1] + '-' + dt[2] + '-' + dt[3]; if (!ki[bolt] || iso < ki[bolt]) ki[bolt] = iso;
    }
  }
  return ki;
}
// Ünnepek: minden bolt zárva (ha a nyilvántartásban nincs rá külön bejegyzés)
var NYT_ALAP_ZARVA = ['2026-12-24', '2026-12-25', '2026-12-26', '2027-01-01'];
function nytAlapPotol(e) {
  return e.concat(NYT_ALAP_ZARVA.filter(function (d) { return !e.some(function (x) { return x.d === d && x.b === '*'; }); })
    .map(function (d) { return { d: d, b: '*', z: 1, m: 'Ünnep – minden bolt zárva' }; }));
}
function nyitvatartas() {
  try { var j = JSON.parse((sugokOlvas()['nyitvatartas'] || {}).szoveg || '{}'); return { h: j.h || {}, e: nytAlapPotol(j.e || []) }; } catch (e) { return { h: {}, e: nytAlapPotol([]) }; }
}
function nyitvaE(bolt, iso, ny) {
  ny = ny || nyitvatartas();
  var es = ny.e.filter(function (x) { return x.d === iso && x.b === bolt; })[0] || ny.e.filter(function (x) { return x.d === iso && x.b === '*'; })[0];
  if (es) return !es.z;
  var het = String(ny.h[bolt] || ''), n = (new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7;
  return het.charAt(n) !== '0';
}
/** Az előző nap jelentése. Időzítőből: a címzetteknek; próbából: csak a megadott címre. Visszaadja, hány bolt zárt. */
function hajnaliJelentes(csakNeki, isoKert) {
  if (typeof csakNeki !== 'string') csakNeki = '';   // időzítőből egy esemény-objektum érkezik
  var kinek = csakNeki ? [csakNeki] : (cimekOlvas()[HAJNALI] || []);
  if (!kinek.length) return 0;
  var tegnap = new Date(Date.now() - 24 * 3600 * 1000);
  var iso = typeof isoKert === 'string' && isoKert ? isoKert : Utilities.formatDate(tegnap, 'Europe/Budapest', 'yyyy-MM-dd'), datum = iso.replace(/-/g, '.') + '.';
  var napNev = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'][new Date(iso + 'T12:00:00Z').getUTCDay()];
  var lepes = 'archívum olvasása';
  try {
  var arch = archivTabla(), z = arch.getSheetByName('Zárások'), tz = arch.getSpreadsheetTimeZone();
  var utolso = z.getLastRow(), zarasok = {};
  if (utolso > 1) {
    var fej = z.getRange(1, 1, 1, z.getLastColumn()).getValues()[0].map(String), gep = fej.indexOf('Minden adat (gépi)');
    var tol = Math.max(2, utolso - 2000), adat = z.getRange(tol, 1, utolso - tol + 1, gep + 1).getValues();
    adat.forEach(function (s) {
      var d = s[1] instanceof Date ? Utilities.formatDate(s[1], tz, 'yyyy-MM-dd') : String(s[1]);
      if (d !== iso || Number(s[4]) !== 1) return;
      var a = {}; try { a = JSON.parse(String(s[gep])); } catch (e) {}
      var nav = s[6] === '' ? null : Number(s[6]);
      zarasok[String(s[2])] = { nav: nav, ora: a.csoportok ? ertek(a, 'munkaora') : null, szendvics: a.csoportok ? ertek(a, 'szendvicsOra') : null, euro: a.csoportok ? ertek(a, 'euro') : null };
    });
  }
  var db = Object.keys(zarasok).length; if (!db) return 0;
  var ny = nyitvatartas(), elso = null; try { elso = elsoZarasok(); } catch (e) {}
  var boltok = aktivBoltok().concat(Object.keys(zarasok)).filter(function (b, i, t) { return t.indexOf(b) === i; }).sort(function (x, y) { return x.localeCompare(y, 'hu'); });
  // szendvicsüzemes bolt: a bolt beállítása szerint, vagy ha a zárásban külön meg van adva a szendvicsüzem munkaórája
  var szendvicsek = boltok.filter(function (b) { return szendvicsBolt(b) || (zarasok[b] && zarasok[b].szendvics != null); });
  var vanSzendvics = szendvicsek.length > 0;
  // euró kasszás bolt: a bolt beállítása szerint, vagy ha a zárásban meg van adva az „Euró (R_keeper)” – az oszlop a végére kerül
  var eurosok = boltok.filter(function (b) { return euroBolt(b) || (zarasok[b] && zarasok[b].euro != null); });
  var vanEuro = eurosok.length > 0;
  var fejlec = ['Bolt', 'NAV (Ft)', vanSzendvics ? 'Pult óra' : 'Munkaóra'].concat(vanSzendvics ? ['Szendvics óra'] : []).concat(vanEuro ? ['Euró'] : []);
  var sorok = boltok.map(function (b) {
    var x = zarasok[b], sz = szendvicsek.indexOf(b) >= 0;
    var eu = eurosok.indexOf(b) >= 0;
    if (!x) return [b, elso && (!elso[b] || elso[b] > iso) ? 'még nem használja' : nyitvaE(b, iso, ny) ? 'nincs zárás' : 'zárva', ''].concat(vanSzendvics ? [''] : []).concat(vanEuro ? [''] : []);
    return [b, x.nav == null ? '' : x.nav, x.ora == null ? '' : x.ora].concat(vanSzendvics ? [sz ? (x.szendvics == null ? 'nincs megadva' : x.szendvics) : 'nincs'] : [])
      .concat(vanEuro ? [eu ? (x.euro == null ? 'nincs megadva' : x.euro) : 'nincs'] : []);
  });
  var szum = function (i) { return sorok.reduce(function (t, r) { return t + (typeof r[i] === 'number' ? r[i] : 0); }, 0); };
  var ossz = ['Összesen', szum(1), szum(2)].concat(vanSzendvics ? [szum(3)] : []).concat(vanEuro ? [szum(fejlec.length - 1)] : []);
  // Excel (xlsx) fájl közvetlenül, saját kóddal: nem kell hozzá ideiglenes táblázat, sem külön engedély
  lepes = 'Excel készítése';
  var xlsx = xlsxKeszit('Jelentés', 'Napi jelentés – ' + datum + ' (' + napNev + ')', fejlec, sorok, ossz, ['ft'].concat(fejlec.slice(2).map(function (f) { return f === 'Euró' ? 'eur' : 'ora'; })))
    .setName('Napi_jelentes_' + iso + '.xlsx');
  var html = '<div style="font-family:Arial,sans-serif;font-size:14px">Szia!<br><br>Csatolva a ' + datum + ' (' + napNev + ') napi jelentés: ' + db + ' bolt zárt'
    + (boltok.length > db ? ', ' + (boltok.length - db) + ' boltból nem jött zárás' : '') + '.<br>NAV forgalom összesen: <b>' + Math.round(ossz[1]).toLocaleString('hu-HU') + ' Ft</b>.'
    + '<p style="font-size:12px;color:#7a6a5a">Ezt a levelet a Lipóti zárós papír rendszer küldte automatikusan, minden hajnalban.</p></div>';
  lepes = 'e-mail küldése';
  MailApp.sendEmail({ to: kinek.join(','), subject: (csakNeki ? 'PRÓBA – ' : '') + 'Napi jelentés – ' + datum + ' (' + napNev + ')', htmlBody: html, name: FELADO_NEV, attachments: [xlsx] });
  if (!csakNeki) naplo(HAJNALI, datum, 'Hajnali Excel jelentés elküldve: ' + kinek.length + ' címzett, ' + db + ' bolt.');
  return db;
  } catch (e) {
    if (e && e.kod) throw e;
    console.error(e && e.stack || e);
    if (!csakNeki) try { naplo(HAJNALI, datum, 'Hajnali jelentés HIBA (' + lepes + '): ' + (e && e.message || e)); } catch (e2) {}
    dob('Hajnali jelentés – hiba itt: ' + lepes + '. ' + String(e && e.message || e).slice(0, 300), 'BAD');
  }
}

/* ===================== Hiányzó zárás figyelése ===================== */
/**
 * Minden nap a beállított órában (alapból 22 óra körül) megnézi, melyik AKTÍV boltból nem érkezett még aznapi zárás
 * (a zárás képe a bolt archív mappájában: „ÉÉHHNN._<bolt>_zárós papír….png”). Ha van ilyen, levelet küld a
 * „★ Hiányzó zárás figyelés” címzettjeinek (a szerkesztőben: Riport e-mailek → Hiányzó zárás figyelés).
 */
function hianyzoBeallOlvas() {
  var pr = PropertiesService.getScriptProperties(), o = parseInt(pr.getProperty('hianyzoOra'), 10);
  var van = false; try { van = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'hianyzoFigyeles'; }); } catch (e) {}
  return { ora: isNaN(o) ? 22 : o, be: pr.getProperty('hianyzoBe') !== '0', idozitve: van };
}
function hianyzoIdozito() {
  var b = hianyzoBeallOlvas();
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'hianyzoFigyeles') ScriptApp.deleteTrigger(t); });
  if (b.be) ScriptApp.newTrigger('hianyzoFigyeles').timeBased().atHour(b.ora).everyDays(1).inTimezone('Europe/Budapest').create();
}
function hianyzoMent(admin, p) {
  var ora = Math.floor(Number(p.ora));
  if (!(ora >= 0 && ora <= 23)) dob('Hibás időpont.', 'BAD');
  var pr = PropertiesService.getScriptProperties();
  pr.setProperty('hianyzoOra', String(ora)); pr.setProperty('hianyzoBe', p.be === false ? '0' : '1');
  var ki = riportMent(admin, { bolt: HIANYZO, cimek: p.cimek });
  try { hianyzoIdozito(); } catch (e) { dob('A beállítás elmentve, de az időzítőt nem sikerült beállítani. Az Apps Scriptben futtasd egyszer a „hianyzoBeallitas” függvényt (engedélyezés).', 'BAD'); }
  ki.hianyzoBeall = hianyzoBeallOlvas(); return ki;
}
function hianyzoBeallitas() { hianyzoIdozito(); var b = hianyzoBeallOlvas(); Logger.log('Kész: a hiányzó zárás figyelése ' + (b.be ? 'minden nap ' + b.ora + ' óra körül fut.' : 'ki van kapcsolva.')); }
function napiZarasFajlok(bolt, d) {   // a bolt adott napi (nem törölt) zárásainak képei, a legújabb elöl
  var elo = Utilities.formatDate(d, 'Europe/Budapest', 'yyMMdd') + '._';
  var it = archivBoltMappa(bolt).searchFiles("title contains '" + elo + "' and trashed = false"), l = [];
  while (it.hasNext()) { var f = it.next(); if (f.getName().indexOf(elo) === 0) l.push(f); }
  return l.sort(function (a, b) { return b.getDateCreated().getTime() - a.getDateCreated().getTime(); });
}
function hianyzoFigyeles(csakNeki) {
  if (typeof csakNeki !== 'string') csakNeki = '';   // időzítőből egy esemény-objektum érkezik
  var kinek = csakNeki ? [csakNeki] : (cimekOlvas()[HIANYZO] || []);
  var most = new Date(), datum = Utilities.formatDate(most, 'Europe/Budapest', 'yyyy.MM.dd.');
  var napNev = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'][Number(Utilities.formatDate(most, 'Europe/Budapest', 'u')) % 7];
  var maIso = Utilities.formatDate(most, 'Europe/Budapest', 'yyyy-MM-dd'), ny = nyitvatartas(), elso = null; try { elso = elsoZarasok(); } catch (e) {}
  // nem hiányzik: a nyitvatartás szerint zárva tartó bolt, és az, amelyik még nem használja a rendszert (nincs korábbi zárása)
  var hianyzik = aktivBoltok().filter(function (b) { if (!nyitvaE(b, maIso, ny) || (elso && (!elso[b] || elso[b] >= maIso))) return false; try { return !napiZarasFajlok(b, most).length; } catch (e) { return false; } })
    .sort(function (x, y) { return x.localeCompare(y, 'hu'); });
  if (!kinek.length || !hianyzik.length) return { hianyzik: hianyzik };
  var ido = Utilities.formatDate(most, 'Europe/Budapest', 'HH:mm');
  var html = '<div style="font-family:Arial,sans-serif;font-size:14px">Szia!<br><br>Ma (' + datum + ', ' + napNev + ') ' + ido + '-ig <b>' + hianyzik.length + ' boltból nem érkezett zárás</b>:<ul>'
    + hianyzik.map(function (b) { return '<li><b>' + b.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</b></li>'; }).join('') + '</ul>'
    + 'Érdemes felhívni a boltot: lehet, hogy elfelejtették, vagy a telefonon vár feltöltésre (nincs internet).'
    + '<p style="font-size:12px;color:#7a6a5a">Ezt a levelet a Lipóti zárós papír rendszer küldte automatikusan.</p></div>';
  MailApp.sendEmail({ to: kinek.join(','), subject: (csakNeki ? 'PRÓBA – ' : '') + 'Hiányzó zárás – ' + datum + ' (' + hianyzik.length + ' bolt)', htmlBody: html, name: FELADO_NEV });
  if (!csakNeki) naplo(HIANYZO, datum, 'Hiányzó zárás levél elküldve: ' + hianyzik.join(', '));
  return { hianyzik: hianyzik };
}

/* ===================== Tegnapi zárás (a dolgozónak) ===================== */
/** A bolt egy korábbi zárása: p.nap (1–3) = pontosan az a nap; nap nélkül a legutóbbi, MA ELŐTTI zárás (legfeljebb 7 napra visszamenőleg). */
/** Van-e már zárás az adott boltból az adott napra? (csak olvasás: a zárás előtt figyelmezteti a dolgozót, hogy ne írja felül véletlenül) */
function vanZaras(p) {
  var bolt = String(p.bolt || '').trim();
  if (BOLTOK.indexOf(bolt) < 0) dob('Ismeretlen üzlet.', 'BAD');
  var m = /^(\d{4})\.(\d{2})\.(\d{2})\.$/.exec(String(p.datum || '').trim());
  if (!m) dob('Hibás dátum.', 'BAD');
  var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);   // dél: időzónától függetlenül ugyanaz a nap
  var l = napiZarasFajlok(bolt, d);
  if (!l.length) return { van: false, db: 0 };
  return { van: true, db: l.length, ido: Utilities.formatDate(l[0].getDateCreated(), 'Europe/Budapest', 'yyyy.MM.dd. HH:mm') };
}

/** Megérkezett-e már egy adott zárás (a telefon egyedi azonosítója alapján)? Csak olvasás, gyors: a telefon ezzel nézi meg,
 *  mielőtt egy beragadt feltöltést újrakezd (ha a kép már fent van, nem küldi el újra a teljes képet). */
function zarasMegvan(p) {
  var a = String(p.azon || '');
  if (!/^[A-Za-z0-9-]{8,64}$/.test(a)) dob('Hibás kérés.', 'BAD');
  var c = CacheService.getScriptCache().get('az_' + a);
  if (c && c !== 'folyamatban') { var r = {}; try { r = JSON.parse(c); } catch (e) {} return { megvan: true, nev: r.nev || '' }; }
  if (c) return { megvan: false, folyamatban: true };
  var bolt = String(p.bolt || '').trim(), m = /^(\d{4})\.(\d{2})\.(\d{2})\.$/.exec(String(p.datum || '').trim());
  if (BOLTOK.indexOf(bolt) < 0 || !m) return { megvan: false };
  var l = napiZarasFajlok(bolt, new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0));
  for (var i = 0; i < l.length; i++) {
    if (String(l[i].getDescription() || '').indexOf('Azon: ' + a) >= 0) return { megvan: true, nev: l[i].getName() };
  }
  return { megvan: false };
}

function zarasKitolto(f) {   // a zárás képének leírásából: „… · Kitöltötte: <név> · …” (az „Az utolsó 3 zárás” listában látszik)
  var kt = /Kitöltötte: ([^·]+)/.exec(String(f.getDescription() || ''));
  return kt ? kt[1].trim() : '';
}
function tegnapiZaras(p) {
  var bolt = String(p.bolt || '').trim();
  if (BOLTOK.indexOf(bolt) < 0) dob('Ismeretlen üzlet.', 'BAD');
  var cache = CacheService.getScriptCache(), ck = 'tz_' + Utilities.base64EncodeWebSafe(bolt), db = Number(cache.get(ck) || 0);
  if (db >= 60) dob('Túl sok kérés rövid idő alatt. Próbáld újra később.', 'LOCKED');
  cache.put(ck, String(db + 1), 3600);
  var nap = Number(p.nap);
  if (nap >= 0 && nap <= 3) {   // „Az utolsó 3 zárás” lenyíló lista: pontosan a kért nap (0 = ma, 1 = tegnap … 3 = 3 napja)
    var dk = new Date(Date.now() - nap * 24 * 3600 * 1000), lk = napiZarasFajlok(bolt, dk), dks = Utilities.formatDate(dk, 'Europe/Budapest', 'yyyy.MM.dd.');
    if (!lk.length) return { nincs: true, datum: dks, napja: nap };
    return { datum: dks, napja: nap, nev: lk[0].getName(), kitolto: zarasKitolto(lk[0]), png: Utilities.base64Encode(lk[0].getBlob().getBytes()) };
  }
  for (var n = 1; n <= 7; n++) {
    var d = new Date(Date.now() - n * 24 * 3600 * 1000), l = napiZarasFajlok(bolt, d);
    if (l.length) {
      var f = l[0];
      return { datum: Utilities.formatDate(d, 'Europe/Budapest', 'yyyy.MM.dd.'), napja: n, nev: f.getName(), png: Utilities.base64Encode(f.getBlob().getBytes()) };
    }
  }
  return { nincs: true };
}

/**
 * EGYSZERI, a telepítés után: létrehozza a riport mappát, a teljes archívumot és a „Riport címzettek” fület,
 * és kéri az engedélyeket (Drive, táblázatok, e-mail küldés). Futtatás: válaszd ki a „riportBeallitas” függvényt → Futtatás.
 */
function riportBeallitas() {
  riportLap();
  var a = archivTabla();
  Logger.log('Kész. Teljes archívum: ' + a.getUrl() + ' · Mai e-mail keret: ' + MailApp.getRemainingDailyQuota() + ' címzett · Küldő: ' + Session.getEffectiveUser().getEmail());
}


/* ===================== Zárás törlése (csak admin) ===================== */
/**
 * A szerkesztőben a „Zárások törlése” ablakból (pl. teszt zárások). Egy zárás törlésekor:
 *   1. a kép a Drive kukájába kerül (30 napig visszaállítható a Drive-on),
 *   2. a teljes archívumból törlődik a sora (Zárások, Címletek, Kiadások fül); ha ugyanarra a napra van korábbi változat, az lesz újra az érvényes,
 *   3. a bolt táblázatából is kikerül (ha volt korábbi változat, az kerül a helyére).
 */
var ARCH_KEP_OSZLOP = ARCH_FEJ.indexOf('Kép') + 1, ARCH_ADAT_OSZLOP = ARCH_FEJ.indexOf('Minden adat (gépi)') + 1;
/* ===================== Vezetői visszanézés: a zárások adatai a teljes archívumból (csak a látható boltok) ===================== */
var VEZETO_MAX_NAP = 62;   // egyszerre legfeljebb ennyi nap kérhető le
function vezetoZarasok(t, p) {
  var tol = String(p && p.tol || ''), ig = String(p && p.ig || ''), re = /^\d{4}-\d{2}-\d{2}$/;
  if (!re.test(tol) || !re.test(ig) || tol > ig) dob('Hibás időszak.', 'BAD');
  if ((new Date(ig + 'T12:00:00Z') - new Date(tol + 'T12:00:00Z')) / 864e5 > VEZETO_MAX_NAP) dob('Egyszerre legfeljebb ' + VEZETO_MAX_NAP + ' napot kérhetsz le.', 'BAD');
  var kert = Array.isArray(p.boltok) ? p.boltok.map(String) : [];
  var boltok = t.boltok.filter(function (b) { return !kert.length || kert.indexOf(b) >= 0; });
  if (!boltok.length) dob('Ehhez a bolthoz nincs jogod.', 'FORBIDDEN');
  var arch = archivTabla(), z = arch.getSheetByName('Zárások'), tz = arch.getSpreadsheetTimeZone(), utolso = z.getLastRow(), ki = [];
  if (utolso < 2) return { zarasok: [] };
  // előbb csak az első 6 oszlop (gyors), utána a kép és a gépi adat csak a talált sorok tartományából
  var fej = z.getRange(2, 1, utolso - 1, 6).getValues(), talalt = [];
  for (var i = 0; i < fej.length; i++) {
    var r = fej[i], iso = r[1] instanceof Date ? Utilities.formatDate(r[1], tz, 'yyyy-MM-dd') : String(r[1]);
    if (iso < tol || iso > ig || Number(r[4]) !== 1 || boltok.indexOf(String(r[2])) < 0) continue;
    talalt.push({ i: i, iso: iso, r: r });
  }
  if (!talalt.length) return { zarasok: [] };
  var elso = talalt[0].i, blokk = z.getRange(2 + elso, ARCH_KEP_OSZLOP, talalt[talalt.length - 1].i - elso + 1, ARCH_ADAT_OSZLOP - ARCH_KEP_OSZLOP + 1).getValues();
  talalt.forEach(function (x) {
    var b = blokk[x.i - elso], a = null; try { a = adatTisztit(JSON.parse(String(b[b.length - 1]))); } catch (e) {}
    if (!a) return;
    var r = x.r, mk = /[-\w]{25,}/.exec(String(b[0]));
    ki.push({ iso: x.iso, bolt: String(r[2]), v: Number(r[3]) || 1, kitolto: String(r[5] || ''), beerk: r[0] instanceof Date ? r[0].getTime() : 0, kep: mk ? mk[0] : '', a: a });
  });
  ki.sort(function (x, y) { return y.iso.localeCompare(x.iso) || x.bolt.localeCompare(y.bolt); });
  return { zarasok: ki };
}
function vezetoKep(t, p) {
  var id = String(p && p.id || '');
  if (!/^[A-Za-z0-9_-]{25,}$/.test(id)) dob('Hibás azonosító.', 'BAD');
  var f; try { f = DriveApp.getFileById(id); } catch (e) { dob('Ez a kép már nincs meg.', 'NOTFOUND'); }
  if (f.isTrashed()) dob('Ezt a zárást törölték.', 'NOTFOUND');
  var szulok = f.getParents(), bolt = '';
  while (szulok.hasNext()) { var sz = szulok.next(), nagy = sz.getParents(); while (nagy.hasNext()) if (nagy.next().getId() === ARCHIV_MAPPA) bolt = sz.getName(); }
  if (!bolt || t.boltok.indexOf(bolt) < 0) dob('Ehhez a bolthoz nincs jogod.', 'FORBIDDEN');
  return { nev: f.getName(), png: Utilities.base64Encode(f.getBlob().getBytes()) };
}
function zarasLista(t, p) {
  /* a vezető csak a saját üzleteinek zárásait látja */
  var csakSajat = t.szerep === 'vezető' ? t.boltok : null;
  var gyoker = DriveApp.getFolderById(ARCHIV_MAPPA), ki = [];
  var szuro = String(p && p.bolt || '').trim();
  var mappak = gyoker.getFolders();
  while (mappak.hasNext()) {
    var m = mappak.next(), bolt = m.getName();
    if (szuro && bolt !== szuro) continue;
    if (csakSajat && csakSajat.indexOf(bolt) < 0) continue;
    var it = m.getFiles();
    while (it.hasNext()) {
      var f = it.next(); if (f.isTrashed() || f.getMimeType() !== 'image/png') continue;
      var dt = /^(\d{2})(\d{2})(\d{2})\._/.exec(f.getName());
      ki.push({ id: f.getId(), nev: f.getName(), bolt: bolt, kitolto: zarasKitolto(f), datum: dt ? '20' + dt[1] + '.' + dt[2] + '.' + dt[3] + '.' : '',
        feltoltve: f.getDateCreated().getTime(), url: f.getUrl() });
    }
  }
  ki.sort(function (a, b) { return b.feltoltve - a.feltoltve; });
  var elso = {};   // boltonként az első zárás napja (a hiányzó zárásokat csak ettől számoljuk)
  ki.forEach(function (z) { if (z.datum && (!elso[z.bolt] || z.datum < elso[z.bolt])) elso[z.bolt] = z.datum; });
  return { zarasok: ki.slice(0, 300), elso: elso };
}
// Gyors törlés: a kép azonnal a kukába kerül (a listából rögtön eltűnik), a táblázatok rendezése a háttérben fut (várólista),
// így a szerkesztőnek nem kell perceket várnia.
function zarasTorol(admin, p) {
  var id = String(p && p.id || ''), ki = admin.nev || admin.email;
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) dob('Hibás azonosító.', 'BAD');
  var f; try { f = DriveApp.getFileById(id); } catch (e) { dob('Ez a zárás már nincs meg.', 'NOTFOUND'); }
  var szulok = f.getParents(), bolt = '', archivban = false;
  while (szulok.hasNext()) { var sz = szulok.next(), nagy = sz.getParents(); while (nagy.hasNext()) if (nagy.next().getId() === ARCHIV_MAPPA) { archivban = true; bolt = sz.getName(); } }
  if (!archivban) dob('Ez a fájl nincs a zárások archívumában.', 'BAD');
  var ered = { nev: f.getName(), bolt: bolt, kep: false, sorban: false };
  try { f.setTrashed(true); ered.kep = true; } catch (e) { ered.kepHiba = String(e && e.message || e); }
  var json = JSON.stringify({ tipus: 'torles', id: id, ki: ki, bolt: bolt });
  try { riportSorLap().appendRow([new Date(), bolt, json]); ered.sorban = true; } catch (e) {}
  if (ered.sorban) { try { riportIdozitoBiztosit(); } catch (e) { ered.sorban = false; } }
  if (!ered.sorban) { var r = zarasTorolBelso(id, ki, ered.kep); r.kep = r.kep || ered.kep; return r; }   // várólista nélkül: most rögtön
  return ered;
}
function zarasTorolBelso(id, ki, kepKesz) {
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) dob('Hibás azonosító.', 'BAD');
  var f; try { f = DriveApp.getFileById(id); } catch (e) { dob('Ez a zárás már nincs meg.', 'NOTFOUND'); }
  // csak az archívumban lévő zárás törölhető
  var szulok = f.getParents(), bolt = '', archivban = false;
  while (szulok.hasNext()) { var sz = szulok.next(), nagy = sz.getParents(); while (nagy.hasNext()) if (nagy.next().getId() === ARCHIV_MAPPA) { archivban = true; bolt = sz.getName(); } }
  if (!archivban) dob('Ez a fájl nincs a zárások archívumában.', 'BAD');
  var dt = /^(\d{2})(\d{2})(\d{2})\._/.exec(f.getName()), iso = dt ? '20' + dt[1] + '-' + dt[2] + '-' + dt[3] : '';
  var ered = { nev: f.getName(), bolt: bolt, archivSor: 0, boltTabla: false, kep: false };
  var zar = LockService.getScriptLock(); zar.waitLock(30000);
  try {
    // 1) teljes archívum
    var arch = archivTabla(), z = arch.getSheetByName('Zárások'), tz = arch.getSpreadsheetTimeZone();
    var isoE = function (v) { return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v); };
    var valtozat = null, utolso = z.getLastRow();
    if (utolso > 1) {
      var adat = z.getRange(2, 1, utolso - 1, ARCH_KEP_OSZLOP).getValues();
      for (var i = adat.length - 1; i >= 0; i--) if (String(adat[i][ARCH_KEP_OSZLOP - 1]).indexOf(id) >= 0) {
        valtozat = Number(adat[i][3]) || 1; if (!iso) iso = isoE(adat[i][1]); if (!bolt) bolt = String(adat[i][2]);
        z.deleteRow(i + 2); ered.archivSor++;
      }
    }
    if (valtozat != null) {
      ['Címletek', 'Kiadások'].forEach(function (n) {
        var l = arch.getSheetByName(n); if (!l || l.getLastRow() < 2) return;
        var d = l.getRange(2, 1, l.getLastRow() - 1, 4).getValues();
        for (var j = d.length - 1; j >= 0; j--) if (isoE(d[j][1]) === iso && String(d[j][2]) === bolt && Number(d[j][3]) === valtozat) l.deleteRow(j + 2);
      });
    }
    // ugyanarra a napra maradt korábbi változat: a legnagyobb lesz újra az érvényes
    var elozo = null;
    if (z.getLastRow() > 1) {
      var m2 = z.getRange(2, 1, z.getLastRow() - 1, Math.max(ARCH_ADAT_OSZLOP, 6)).getValues();
      for (var k = 0; k < m2.length; k++) if (isoE(m2[k][1]) === iso && String(m2[k][2]) === bolt && (!elozo || Number(m2[k][3]) > elozo.v)) elozo = { sor: k + 2, v: Number(m2[k][3]) || 1, ki: String(m2[k][5]), kep: String(m2[k][ARCH_KEP_OSZLOP - 1]), adat: String(m2[k][ARCH_ADAT_OSZLOP - 1]) };
      if (elozo) { z.getRange(elozo.sor, 5).setValue(1); z.getRange(elozo.sor, 1, 1, ARCH_FEJ.length).setFontLine('none').setFontColor('#000000'); }
    }
    // 2) a bolt táblázata
    var bt = BOLTOK.indexOf(bolt) >= 0 ? boltTabla(bolt, true) : null;
    if (bt && iso) {
      var ad = bt.getSheetByName('_adat'), benne = false;
      if (ad && ad.getLastRow()) ad.getRange(1, 1, ad.getLastRow(), 4).getValues().forEach(function (r) { if (String(r[0]) === iso && String(r[3]).indexOf(id) >= 0) benne = true; });
      if (benne) {
        var ea = null, ek = ''; if (elozo) { try { ea = adatTisztit(JSON.parse(elozo.adat)); } catch (e) {} var mk = /[-\w]{25,}/.exec(elozo.kep); ek = mk ? mk[0] : ''; }
        boltTablaIr(bt, iso, elozo ? elozo.v : 1, ea, elozo ? elozo.ki : '', ek);
        ered.boltTabla = true;
      }
    }
  } finally { zar.releaseLock(); }
  // 3) a kép a kukába (ha a programnak nincs joga, legalább kikerül az archívum mappájából)
  if (kepKesz) ered.kep = true;
  else try { f.setTrashed(true); ered.kep = true; }
  catch (e) { try { var pp = f.getParents(); while (pp.hasNext()) pp.next().removeFile(f); ered.kep = true; ered.csakKivetel = true; } catch (e2) { ered.kepHiba = String(e && e.message || e); } }
  naplo(bolt, iso.replace(/-/g, '.') + '.', 'Zárás törölve: ' + ered.nev + ' (törölte: ' + ki + ')' + (ered.kep ? '' : ' – a képet nem sikerült törölni'));
  return ered;
}
/** Egyszeri takarítás a telepítés után (az első kérésnél, egyszer fut le): a 2026.12.06-án kért 3 teszt zárás törlése. */
var EGYSZERI_TORLES = { kulcs: 'torles_teszt_20261206', idk: ['1BxukV0mIk2GnYkmH02dYx9APQhVzKlnu', '1kzlR26sOJf5pTYu04XV5GwDjrZGIuLF-', '1lJGs6cAEg-0tO6hC65UUuqlOL71moe0V'] };
function egyszeriTorlesek() {
  var pr = PropertiesService.getScriptProperties();
  if (pr.getProperty(EGYSZERI_TORLES.kulcs)) return;
  var zar = LockService.getScriptLock(); if (!zar.tryLock(1000)) return;
  try { if (pr.getProperty(EGYSZERI_TORLES.kulcs)) return; pr.setProperty(EGYSZERI_TORLES.kulcs, 'folyamatban ' + new Date().toISOString()); } finally { zar.releaseLock(); }
  var eredm = EGYSZERI_TORLES.idk.map(function (id) { try { var r = zarasTorolBelso(id, 'egyszeri takarítás (teszt zárások)'); return id + ': ' + (r.kep ? 'kép törölve' : 'kép NEM') + ', archívum ' + r.archivSor + ' sor' + (r.boltTabla ? ', bolt táblázat' : ''); } catch (e) { return id + ': ' + (e && e.message || e); } });
  pr.setProperty(EGYSZERI_TORLES.kulcs, 'kész ' + new Date().toISOString() + ' · ' + eredm.join(' | ').slice(0, 8000));
}
