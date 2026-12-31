/* Kávékártya: a vevői és az eladói oldal közös része */
var KK = {
  API: 'https://script.google.com/macros/s/AKfycbx7PJ2k9BlHrKeoFnhu4tF80cdOONhKIs8D-VH6tO_rWVro8MbErFIfCHfbot35M11n7Q/exec',
  KELL: 10,
  nyelv: 'hu',
  hiv: function (fn, adat) {
    var vege = new AbortController(), ora = setTimeout(function () { vege.abort(); }, 25000);
    return fetch(KK.API, { method: 'POST', redirect: 'follow', signal: vege.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ fn: fn, nyelv: KK.nyelv }, adat)) })
      .then(function (r) { return r.json(); })
      .then(function (v) {
        if (v.ok) return v;
        var h = new Error(v.hiba); h.szerver = true; h.belepes = v.belepes; throw h;
      })
      .catch(function (h) {
        if (h.szerver) throw h;
        var n = new Error({ te: 'Nincs kapcsolat. Ellenőrizd az internetet, és próbáld újra.', hu: 'Nincs kapcsolat. Ellenőrizze az internetet, és próbálja újra.', en: 'No connection. Check your internet and try again.', de: 'Keine Verbindung. Prüfen Sie das Internet und versuchen Sie es erneut.' }[KK.nyelv]);
        n.halozat = true; throw n;
      })
      .finally(function () { clearTimeout(ora); });
  },
  olvas: function (k) { try { return localStorage.getItem('kavekartya.' + k) || ''; } catch (e) { return ''; } },
  ir: function (k, v) { try { if (v) localStorage.setItem('kavekartya.' + k, v); else localStorage.removeItem('kavekartya.' + k); } catch (e) { } }
};
