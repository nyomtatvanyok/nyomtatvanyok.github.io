/* Lipóti Bakery Adventure – online ranglista háttere (Google Apps Script)
   1. script.google.com > Új projekt, illeszd be ezt a fájlt.
   2. Telepítés > Új telepítés > Webalkalmazás; Futtatás mint: Én; Hozzáférés: Bárki.
   3. A kapott …/exec címet írd a game/online.js fájl ONLINE_URL értékébe. */
var MAX = 100;
function beolvas_() { return JSON.parse(PropertiesService.getScriptProperties().getProperty('lista') || '[]'); }
function valasz_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return valasz_({ ok: true, top: beolvas_().slice(0, 10) }); }
function doPost(e) {
  var zar = LockService.getScriptLock(); zar.waitLock(8000);
  try {
    var b = JSON.parse(e.postData.contents), s = Math.floor(Number(b.s)), l = Math.floor(Number(b.l));
    var n = String(b.n || '').toUpperCase().replace(/[^A-ZÁÉÍÓÖŐÚÜŰ0-9 ]/g, '').slice(0, 10);
    if (!n || !(s > 0 && s < 3000000) || !(l > 0 && l < 1000)) return valasz_({ ok: false });
    var t = beolvas_(); t.push({ n: n, s: s, l: l }); t.sort(function (x, y) { return y.s - x.s; });
    PropertiesService.getScriptProperties().setProperty('lista', JSON.stringify(t.slice(0, MAX)));
    return valasz_({ ok: true });
  } catch (h) { return valasz_({ ok: false }); } finally { zar.releaseLock(); }
}
