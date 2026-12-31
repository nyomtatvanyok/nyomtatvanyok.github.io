/* Kávékártya: latte art pecsétek. A minta úgy készül, ahogy a barista önti: a tejhab cseppenként szétterül és eltolja
   a krémát, a végén egy áthúzás formálja meg. Minden képpontnál visszafelé követjük a mozdulatokat. */
var LATTE = (function () {
  var TEJ = 1, KREMA = 0;
  // Mozdulatok: cs = csepp (x, y, sugár, nyújtás), h = áthúzás függőlegesen (x, hossz, szélesség), f = a kép elforgatása, m = méret és magasság
  function cs(x, y, r, n, szin) { return { t: 'c', x: x, y: y, r: r, n: n || 1, sz: szin === undefined ? TEJ : szin, i: r }; }
  function h(x, a, w) { return { t: 'h', x: x, a: a, w: w, i: Math.abs(a) * .6 }; }
  function f(szog) { return { t: 'f', c: Math.cos(szog), s: Math.sin(szog), i: 0 }; }
  function m(a, y) { return { t: 'm', a: a, y: y, i: 0 }; }
  function gyuruk(x, y, db, k, t, n) { var o = []; while (db--) o.push(cs(x, y, k, n, KREMA), cs(x, y, t, n)); return o; }
  function ringat(y0, y1, db, r0, r1, n0, n1, k) { var o = []; for (var i = 0; i < db; i++) { var q = db > 1 ? i / (db - 1) : 0, r = r0 + (r1 - r0) * q, n = n0 + (n1 - n0) * q, y = y0 + (y1 - y0) * q; o.push(cs(0, y, r * k, n, KREMA), cs(0, y, r, n)); } return o; }
  function ossze() { return [].concat.apply([], arguments); }
  var MINTA = [
    /* szív */ ossze(gyuruk(0, 0, 2, .15, .17), cs(0, 0, .15, 1, KREMA), cs(0, 0, .44), h(0, .42, .2), m(1.12, -.2)),
    /* tulipán */ ossze(cs(0, .2, .42, 1.25), cs(0, -.02, .2, 1.3, KREMA), cs(0, -.02, .34, 1.2), cs(0, -.26, .18, 1.2, KREMA), cs(0, -.26, .27), h(0, .3, .13), m(.86, -.1)),
    /* rozetta */ ossze(ringat(.42, -.46, 7, .19, .12, 2.5, 1.6, .74), cs(0, -.6, .07, 1, KREMA), cs(0, -.6, .12), h(0, .46, .09), m(.84, -.1)),
    /* réteges szív */ ossze(gyuruk(0, 0, 4, .19, .23), h(0, .46, .24), m(1.2, -.24)),
    /* szárnyas tulipán */ ossze(ringat(.1, .02, 4, .2, .21, 2.2, 1.9, .72), cs(0, -.2, .17, 1.2, KREMA), cs(0, -.2, .3, 1.1), cs(0, -.44, .15, 1, KREMA), cs(0, -.44, .22), h(0, .34, .12), m(.84, -.06)),
    /* ötrétegű tulipán */ ossze(cs(0, .3, .32, 1.5), cs(0, .12, .18, 1.4, KREMA), cs(0, .12, .27, 1.4), cs(0, -.08, .17, 1.4, KREMA), cs(0, -.08, .25, 1.35), cs(0, -.28, .15, 1.3, KREMA), cs(0, -.28, .22, 1.25), cs(0, -.46, .13, 1.1, KREMA), cs(0, -.46, .18), h(0, .32, .1), m(.84, -.08)),
    /* ringatott szív */ ossze(gyuruk(0, 0, 5, .13, .17, 1.15), cs(0, -.16, .15, 1, KREMA), cs(0, -.16, .27), h(0, .4, .18), m(1.08, -.16)),
    /* lassú rozetta */ ossze(ringat(.36, -.34, 4, .25, .18, 2, 1.5, .66), cs(0, -.5, .12, 1, KREMA), cs(0, -.5, .18), h(0, .44, .11), m(.86, -.1)),
    /* szárnyas szív */ ossze(ringat(.16, .08, 3, .2, .22, 2.3, 2, .74), cs(0, -.14, .2, 1.1, KREMA), cs(0, -.14, .38), h(0, .36, .16), m(.86, -.08)),
    /* páfrány */ ossze(ringat(.48, -.5, 9, .15, .09, 2.8, 1.7, .74), cs(0, -.62, .06, 1, KREMA), cs(0, -.62, .1), h(0, .42, .075), m(.86, -.08), f(-.55))
  ];
  MINTA.forEach(function (m) { var o = m.reduce(function (s, x) { return s + x.i; }, 0), t = 0; m.forEach(function (x) { x.tol = t; t += x.i / o; x.ig = t; }); });

  function zaj(x, y) { return Math.sin(x * 9.1 + Math.sin(y * 7.3) * 1.7) * Math.sin(y * 11.7 + Math.sin(x * 5.9) * 1.9); }
  /* A kávé felszíne m×m képponton, a mozdulatok t-ed részénél (0–1); s: élsimítás képpontonként s×s mintával. */
  function fest(cv, n, t, s) {
    var m = cv.width, c = cv.getContext('2d'), kep = c.createImageData(m, m), p = kep.data, muv = MINTA[n].filter(function (o) { return o.tol < t || !o.i; }), db = muv.length, puha = s > 1 ? .012 : 1.6 / m;
    var hany = muv.map(function (o) { var q = o.i ? Math.min(1, (t - o.tol) / (o.ig - o.tol)) : 1; return q * (2 - q); });
    for (var j = 0; j < m; j++) for (var i = 0; i < m; i++) {
      var R = 0, G = 0, B = 0, d0 = Math.hypot((i + .5) / m * 2 - 1, (j + .5) / m * 2 - 1);
      if (d0 > 1.03) continue;
      for (var u = 0; u < s * s; u++) {
        var X = (i + (u % s + .5) / s) / m * 2 - 1, Y = (j + ((u / s | 0) + .5) / s) / m * 2 - 1, x = X, y = Y, tej = 0, marad = 1;
        for (var k = db - 1; k >= 0 && marad > .02; k--) {
          var o = muv[k], q = hany[k];
          if (o.t === 'c') {
            var r = o.r * q, dx = (x - o.x) / o.n, dy = y - o.y, d = Math.sqrt(dx * dx + dy * dy), a = (r - d) / puha + .5;
            if (a > 0 && r > .001) { a = a > 1 ? 1 : a; tej += marad * a * o.sz; marad *= 1 - a; }
            if (d > r) { var z = Math.sqrt(1 - r * r / (d * d)); x = o.x + dx * z * o.n; y = o.y + dy * z; } else { x = o.x; y = o.y; }
          } else if (o.t === 'h') { var e = x - o.x; y -= o.a * q * Math.exp(-(Math.sqrt(e * e + .0009) - .03) / o.w); }
          else if (o.t === 'm') { x /= o.a; y = (y - o.y) / o.a; }
          else { var w = x * o.c - y * o.s; y = x * o.s + y * o.c; x = w; }
        }
        // kréma: aranybarna, a szélén sötétebb, finom erezettel; tejhab: meleg fehér
        var dd = Math.sqrt(X * X + Y * Y), sz = Math.min(1, Math.max(0, (dd - .55) / .45)), er = zaj(x * 1.6, y * 1.6) * 9;
        var kr = 176 - 74 * sz * sz + er, kg = 104 - 54 * sz * sz + er * .8, kb = 48 - 28 * sz * sz + er * .5;
        var arny = (1 - tej) * tej * 60;
        R += kr + (254 - kr) * tej + arny * .3; G += kg + (244 - kg) * tej; B += kb + (226 - kb) * tej - arny * .5;
      }
      s2 = s * s; var fenye = 1 - .16 * Math.max(0, (-Y - .35)) * (d0 > .7 ? 1 : .6), al = Math.min(1, Math.max(0, (1 - d0) * m / 2 + .5)), v = (j * m + i) * 4;
      p[v] = R / s2 * fenye; p[v + 1] = G / s2 * fenye; p[v + 2] = B / s2 * fenye; p[v + 3] = al * 255;
    }
    c.putImageData(kep, 0, 0);
  }
  var s2, kesz = {}, sor = [], megy = false;
  // A kész mintákat egyszer számoljuk ki, egymás után, hogy a lap közben ne akadjon meg.
  function vegleges(cv, n) {
    var k = n + '.' + cv.width;
    if (kesz[k]) { cv.getContext('2d').drawImage(kesz[k], 0, 0); return; }
    sor.push(function () { if (!kesz[k]) { var u = document.createElement('canvas'); u.width = u.height = cv.width; fest(u, n, 1, 2); kesz[k] = u; } cv.getContext('2d').clearRect(0, 0, cv.width, cv.width); cv.getContext('2d').drawImage(kesz[k], 0, 0); });
    if (!megy) { megy = true; (function lep() { var fn = sor.shift(); if (!fn) { megy = false; return; } fn(); setTimeout(lep, 0); })(); }
  }
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="bogreG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d1c5"/><stop offset=".3" stop-color="#fff"/><stop offset=".62" stop-color="#f6f2eb"/><stop offset="1" stop-color="#bfb4a4"/></linearGradient><linearGradient id="arany" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c877"/><stop offset=".5" stop-color="#b98a2f"/><stop offset="1" stop-color="#dcb65c"/></linearGradient><linearGradient id="oldalG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#efe9df"/><stop offset="1" stop-color="#a99c89"/></linearGradient><linearGradient id="porc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcd5ca"/></linearGradient><linearGradient id="acel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f8b87"/><stop offset=".4" stop-color="#f4f2ef"/><stop offset=".7" stop-color="#b5b0ab"/><stop offset="1" stop-color="#6f6a66"/></linearGradient></defs></svg>');
  var ALJ = '<svg class="alj" viewBox="0 0 100 100"><circle cx="50" cy="51" r="56" fill="url(#porc)" stroke="#b9ac99" stroke-width="1"/><circle cx="50" cy="51" r="53.500" fill="none" stroke="url(#arany)" stroke-width="1.500"/><circle cx="51" cy="53" r="48" fill="#8a7660" fill-opacity=".28"/></svg>';
  // A csésze oldala: csak megdöntve látszik ki a perem alól.
  var OLDAL = '<svg class="oldal" viewBox="0 0 100 100"><path d="M14 20C-2 44-10 66-6 84c3 15 9 21 24 23 18 2 40-6 63-21z" fill="url(#oldalG)" stroke="#b9ac99" stroke-width="1"/><path d="M-6 84c3 15 9 21 24 23" fill="none" stroke="url(#arany)" stroke-width="2"/></svg>';
  var CSESZE = '<svg class="csesze" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M88 37c19-5 23 25 1 25" stroke="#b9ac99" stroke-width="8.500"/><path d="M88 37c19-5 23 25 1 25" stroke="#fdfbf7" stroke-width="6"/></g><circle cx="50" cy="50" r="46.500" fill="url(#porc)" stroke="#b9ac99" stroke-width="1.200"/><circle cx="50" cy="50" r="44" fill="none" stroke="url(#arany)" stroke-width="2.200"/><circle cx="50" cy="50" r="39.500" fill="#d8cfc2"/><circle cx="50" cy="50.600" r="38.500" fill="#6b3512"/></svg>';
  var KANNA = '<svg class="kannas" viewBox="0 0 100 100" aria-hidden="true"><path class="tej" d="M61 23c-6 5-10 12-10.500 25" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/><g class="kanna"><path d="M93-2c14 2 20 14 12 26" fill="none" stroke="#8f8b87" stroke-width="5" stroke-linecap="round"/><path d="M57 25c2-12 4-24 12-36 6-8 14-12 22-14l24 22c-3 12-10 21-21 27-12 6-25 4-37 1z" fill="url(#acel)" stroke="#7b7671" stroke-width="1.200" stroke-linejoin="round"/><path d="M91-25l24 22" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.500" stroke-linecap="round"/></g></svg>';
  /* Csésze a megadott elembe az n. mintával (0-tól). mp: ennyi ideig tart az öntés, keses: ennyit vár előtte (ezredmásodperc); mp nélkül kész csésze. */
  function rak(el, n, mp, keses) {
    n %= MINTA.length; keses = keses || 0;
    if (mp && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) mp = 0;
    el.innerHTML = ALJ + '<div class="kezben">' + OLDAL + CSESZE + '<canvas aria-hidden="true"></canvas></div>' + (mp ? KANNA : ''); el.classList.toggle('ont', !!mp);
    var cv = el.querySelector('canvas'), szel = Math.round((el.clientWidth || 56) * .77 * Math.min(3, window.devicePixelRatio || 1));
    cv.width = cv.height = Math.max(40, Math.min(300, szel));
    if (!mp) return vegleges(cv, n);
    el.style.setProperty('--d', mp + 'ms'); el.style.setProperty('--k', keses + 'ms');
    var eleje = performance.now() + keses, elozo = -1;
    (function kocka(most) {
      if (!cv.isConnected) return;
      var t = Math.max(0, Math.min(1, (most - eleje - mp * .17) / (mp * .47)));
      if (t === 1) return vegleges(cv, n);
      if (t !== elozo && (elozo < 0 || most - utolso > 30)) { fest(cv, n, t, 1); elozo = t; utolso = most; }
      requestAnimationFrame(kocka);
    })(performance.now());
    var utolso = 0;
  }
  var ONTES = 2600;
  function racs(hova, db, regi) {
    var h = '', regiek = hova.children;
    // Ha csak egy pecsét jött, a többi csészéhez nem nyúlunk: az előző még befejezheti a mozdulatát.
    if (regi === db - 1 && regiek.length === 10 && hova.querySelectorAll('.van').length === regi) {
      regiek[regi].className = 'van csk uj'; rak(regiek[regi], regi, ONTES, 0); return;
    }
    for (var i = 1; i <= 10; i++) {
      var van = i <= db, uj = van && i > regi;
      h += '<li' + (van ? ' class="van csk' + (uj ? ' uj' : '') + '"' : '') + '>' + (van ? '' : i) + '</li>';
    }
    hova.innerHTML = h;
    // Új pecsétnél a szemünk előtt öntjük ki a mintát.
    hova.querySelectorAll('.van').forEach(function (li, i) { rak(li, i, i >= regi ? ONTES : 0, (i - regi) * 500); });
  }
  return { rak: rak, racs: racs, fest: fest, db: MINTA.length };
})();
