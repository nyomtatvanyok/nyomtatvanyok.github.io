/* Kávékártya: eladói oldal */
(function () {
  var KELL = KK.KELL, token = KK.olvas('elado'), k = null, utolso = '', folyam = null, kamFut = 0, fuggo = null, kameraJo = false;
  var $ = function (id) { return document.getElementById(id); };
  var SZINTEK = ['Morzsavadász', 'Pogácsapajti', 'Kiflikapitány', 'Csigabajnok', 'Kalácsgróf', 'Kenyérkirály'];
  function szintKep(nev) { var i = SZINTEK.indexOf(nev); return i < 0 ? '' : SZINTKEP(i); }
  function teli(p) { return p >= KELL ? KELL : p; }
  var minta = Math.floor(Math.random() * LATTE.db), ontes = 0;
  function hos(n) {
    var be = n === 'belepes', van = be || n === 'kezdo', o = new Date().getHours(); $('hos').hidden = !van; clearTimeout(ontes); if (!van) return;
    $('koszon').textContent = o < 9 ? 'Jó reggelt!' : o < 18 ? 'Jó napot!' : 'Jó estét!';
    $('hosSzoveg').textContent = be ? 'Jöhet az első kávé? Lépjen be, és kezdje a pecsételést.' : 'Minden készen áll, jöhet a következő kávés vevő.';
    (function ont() { if (!document.hidden) LATTE.rak($('hosLatte'), minta++, 4600); ontes = setTimeout(ont, 10000); })();
  }
  function lap(n) {
    if (n !== 'kamera') kameraKi();
    document.querySelectorAll('[data-lap]').forEach(function (d) { d.hidden = d.dataset.lap !== n; });
    document.querySelectorAll('.hiba').forEach(function (h) { h.hidden = true; });
    $('lab').hidden = n !== 'kezdo'; $('boltNev').textContent = token ? KK.olvas('bolt') : 'Kávékártya';
    hos(n); scrollTo(0, 0);
  }
  function hiba(id, szoveg) { $(id).textContent = szoveg; $(id).hidden = false; }
  function azon() { return 'm' + Array.from(crypto.getRandomValues(new Uint8Array(12)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
  function kilep(szoveg) { token = ''; k = null; KK.ir('elado', ''); belepesLap(szoveg); }

  /* ---- belépés ---- */
  function belepesLap(szoveg) {
    lap('var');
    KK.hiv('boltok').then(function (v) {
      $('bolt').textContent = ''; $('bolt').add(new Option('Válasszon üzletet', ''));
      v.boltok.forEach(function (b) { $('bolt').add(new Option(b.nev, b.nev)); });
      $('bolt').value = KK.olvas('bolt'); if ($('bolt').selectedIndex < 0) $('bolt').value = '';
      $('belepokod').value = ''; lap('belepes'); if (szoveg) hiba('bHiba', szoveg);
    }).catch(function (h) { lap('belepes'); hiba('bHiba', h.message); });
  }
  $('belepes').onsubmit = function (e) {
    e.preventDefault();
    var g = this.querySelector('button'); if (g.disabled) return;
    if ($('bolt').options.length < 2) return belepesLap();
    if (!$('bolt').value) return hiba('bHiba', 'Válassza ki az üzletet.');
    if (!$('belepokod').value.trim()) return hiba('bHiba', 'Írja be a belépőkódot.');
    g.disabled = true; $('bHiba').hidden = true;
    KK.hiv('eladobe', { bolt: $('bolt').value, belepokod: $('belepokod').value }).then(function (v) {
      token = v.token; KK.ir('elado', token); KK.ir('bolt', v.bolt); lap('kezdo');
    }).catch(function (h) { hiba('bHiba', h.message); }).finally(function () { g.disabled = false; });
  };
  $('ki').onclick = function () { kilep(); };

  /* ---- beolvasás ---- */
  var olvaso = null;
  function olvasoBe() {
    if (olvaso) return olvaso;
    var sajat = function () {
      return new Promise(function (ok, nem) { if (window.jsQR) return ok(); var s = document.createElement('script'); s.src = 'jsqr.js'; s.onload = ok; s.onerror = nem; document.head.appendChild(s); }).then(function () {
        var v = document.createElement('canvas'), c = v.getContext('2d', { willReadFrequently: true });
        return function (kep) {
          var m = Math.min(kep.videoWidth, kep.videoHeight), n = Math.min(m, 640);
          v.width = v.height = n; c.drawImage(kep, (kep.videoWidth - m) / 2, (kep.videoHeight - m) / 2, m, m, 0, 0, n, n);
          var r = jsQR(c.getImageData(0, 0, n, n).data, n, n); return Promise.resolve(r ? r.data : '');
        };
      });
    };
    olvaso = (window.BarcodeDetector ? BarcodeDetector.getSupportedFormats().then(function (f) {
      if (f.indexOf('qr_code') < 0) return sajat();
      var d = new BarcodeDetector({ formats: ['qr_code'] });
      return function (kep) { return d.detect(kep).then(function (r) { return r[0] ? r[0].rawValue : ''; }); };
    }).catch(sajat) : sajat()).catch(function (h) { olvaso = null; throw h; });
    return olvaso;
  }
  function kameraKi() { kamFut++; if (folyam) folyam.getTracks().forEach(function (t) { t.stop(); }); folyam = null; $('video').srcObject = null; }
  function keziLap(szoveg) { $('kodMezo').value = ''; lap('kezi'); if (szoveg) hiba('zHiba', szoveg); $('kodMezo').focus(); }
  function beolvas() {
    lap('kamera'); $('kamSzoveg').textContent = 'Tartsa a vevő QR-kódját a keretbe.';
    var en = ++kamFut;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return keziLap('Ezen az eszközön nem érhető el a kamera. Írja be a kódot.');
    Promise.all([olvasoBe(), navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } } }).then(function (f) {
      if (en !== kamFut) { f.getTracks().forEach(function (t) { t.stop(); }); return; }
      folyam = f; $('video').srcObject = f; return $('video').play();
    })]).then(function (r) {
      if (en !== kamFut) return;
      kameraJo = true;
      (function kor() {
        if (en !== kamFut) return;
        ($('video').videoWidth ? r[0]($('video')) : Promise.resolve('')).catch(function () { return ''; }).then(function (s) {
          if (en !== kamFut) return;
          var m = /^LIPOTI:([A-Z2-9]{4}-[A-Z2-9]{4})$/.exec(s);
          if (m) { if (navigator.vibrate) navigator.vibrate(60); return megnez(m[1]); }
          if (s) $('kamSzoveg').textContent = 'Ez nem Lipóti kávékártya.';
          setTimeout(kor, 120);
        });
      })();
    }).catch(function () { if (en === kamFut) keziLap('A kamera nem indult el. Engedélyezze a böngészőben, vagy írja be a kódot.'); });
  }
  $('olvas').onclick = beolvas;
  $('kezi').onclick = $('kamKezi').onclick = function () { keziLap(); };
  $('keziUrlap').onsubmit = function (e) {
    e.preventDefault(); var s = $('kodMezo').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.length === 8) megnez(s); else hiba('zHiba', 'A kód 8 betűből és számból áll.');
  };
  document.querySelectorAll('[data-vissza]').forEach(function (g) { g.onclick = function () { k = null; lap('kezdo'); }; });
  document.addEventListener('visibilitychange', function () { if (document.hidden && folyam) lap('kezdo'); });

  function megnez(kod) {
    lap('var');
    KK.hiv('nez', { token: token, pultkod: kod }).then(function (v) { fuggo = null; vevoLap(v); }).catch(function (h) { if (h.belepes && /^Lépjen/.test(h.message)) return kilep(h.message); lap('kezdo'); hiba('kHiba', h.message); });
  }
  function allas(p) { var aj = Math.floor(p / KELL), m = p % KELL; return !aj ? p + ' pecsét a 10-ből' : (aj > 1 ? aj + ' ajándék kávé jár' : 'Ajándék kávé jár') + (m ? ', és ' + m + ' pecsét a következő kártyán' : ''); }
  function vevoLap(v) {
    k = v; var aj = v.pecset >= KELL;
    $('nev').textContent = v.nev; $('szint').textContent = v.szint; $('allas').textContent = allas(v.pecset);
    $('vKep').innerHTML = szintKep(v.szint);
    $('kiad').hidden = !aj || !!v.tilt; $('tilt').hidden = !v.tilt; $('tilt').textContent = v.tilt;
    $('kerdes').textContent = aj ? 'Fizet is kávét? Hányat?' : 'Hány kávét fizet?';
    // A korlátokról a vevőt fizetés előtt tájékoztatni kell, ezért már itt látszanak.
    var kevert = !v.varj && v.marad < 6;
    $('varj').hidden = !kevert && (!v.varj || v.varj === v.tilt);
    $('varj').textContent = kevert ? 'Ma még ' + v.marad + ' pecsét kerülhet erre a kártyára. Szóljon a vevőnek fizetés előtt.' : v.varj + ' Szóljon a vevőnek fizetés előtt.';
    $('kerdes').hidden = $('darab').hidden = !!v.varj;
    Array.from($('darab').children).forEach(function (g, i) { g.hidden = i >= v.marad; });
    lap('vevo'); LATTE.racs($('racs'), teli(v.pecset), KELL);
  }

  /* ---- könyvelés: megszakadt kapcsolatnál ugyanaz az azonosító megy újra, így semmi sem számít kétszer ---- */
  function tilt(be) { document.querySelectorAll('[data-lap=vevo] button, [data-lap=kesz] button').forEach(function (g) { g.disabled = be; }); }
  function vegzetes(h, hely) {
    if (h.belepes && /^Lépjen/.test(h.message)) return kilep(h.message);
    if (/Olvassa be újra|le van tiltva|már nem él/.test(h.message)) { lap('kezdo'); return hiba('kHiba', h.message); }
    hiba(hely, h.halozat ? 'Megszakadt a kapcsolat. Koppintson újra ugyanarra a gombra.' : h.message);
  }
  function konyvel(fn, db, szoveg, hely) {
    var jel = fn + db + k.kartya;
    if (!fuggo || fuggo.jel !== jel) fuggo = { jel: jel, id: azon() };
    var id = fuggo.id; tilt(true); $(hely).hidden = true;
    KK.hiv(fn, { token: token, munka: k.munka, db: db, id: id }).then(function (v) {
      var ujSzint = fn === 'pecset' && v.szint !== k.szint; $('szintUj').hidden = !ujSzint; $('szintKep').innerHTML = szintKep(v.szint); $('szintUjSzoveg').textContent = 'Szintet lépett: ' + v.szint + '! Gratuláljon neki.';
      var elott = fn === 'pecset' ? teli(k.pecset) : KELL;
      fuggo = null; utolso = id; k = v; $('kesz').textContent = szoveg; $('keszAllas').textContent = v.nev + ': ' + allas(v.pecset).replace(/^A/, 'a');
      $('keszKiad').hidden = v.pecset < KELL || !!v.tilt; lap('kesz'); $('keszRacs').textContent = ''; LATTE.racs($('keszRacs'), teli(v.pecset), elott);
    }).catch(function (h) { if (!h.halozat) fuggo = null; vegzetes(h, hely); }).finally(function () { tilt(false); });
  }
  function szamok(hova, max, fn, szoveg, hely) {
    for (var i = 1; i <= max; i++) (function (n) {
      var g = document.createElement('button'); g.type = 'button'; g.textContent = n; g.setAttribute('aria-label', n + ' kávé');
      g.onclick = function () { konyvel(fn, n, n + szoveg, hely); }; $(hova).appendChild(g);
    })(i);
  }
  szamok('darab', 6, 'pecset', ' pecsét rákerült', 'vHiba');
  $('kiad').onclick = function () { konyvel('ajandek', 1, 'Ajándék kávé kiadva', 'vHiba'); };
  $('keszKiad').onclick = function () { konyvel('ajandek', 1, 'Ajándék kávé kiadva', 'sHiba'); };
  $('kovetkezo').onclick = function () { k = null; if (kameraJo) beolvas(); else lap('kezdo'); };
  $('vissza').onclick = function () {
    tilt(true); $('sHiba').hidden = true;
    KK.hiv('vissza', { token: token, munka: k.munka, id: utolso }).then(vevoLap).catch(function (h) { vegzetes(h, 'sHiba'); }).finally(function () { tilt(false); });
  };

  if (token) lap('kezdo'); else belepesLap();
})();
