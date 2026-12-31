/* Kávékártya: vevői oldal */
(function () {
  var KELL = KK.KELL, T = SZOVEG.hu, token = KK.olvas('vevo'), a = null, volt = null, nincsNet = false;
  var $ = function (id) { return document.getElementById(id); };
  var mond = function (s, n) { return s.replace('{n}', n); };
  function hiba(id, szoveg) { $(id).textContent = szoveg || ''; $(id).hidden = !szoveg; }
  function tilt(urlap, be) { urlap.querySelectorAll('button').forEach(function (g) { g.disabled = be; }); }
  try { a = JSON.parse(KK.olvas('allas') || 'null'); } catch (e) { }
  if (!token) a = null;

  /* ---- oldalak ---- */
  var LAPOK = { '': 1, regisztracio: 1, belepes: 1, uzletek: 1, szabalyok: 1, fiok: 1, szintek: 1 };
  function hol() { var h = location.hash.slice(1); return !LAPOK[h] || (h === 'fiok' && !token) || (token && (h === 'regisztracio' || h === 'belepes')) ? '' : h; }
  var ontunk = false, nagy = 2;
  function mutat() {
    var h = hol(), lap = h === '' ? (token ? 'kartya' : 'start') : h === 'regisztracio' || h === 'belepes' ? 'belepo' : h;
    ['start', 'belepo', 'kartya', 'uzletek', 'szabalyok', 'fiok', 'szintek'].forEach(function (l) { $(l).hidden = l !== lap; });
    document.querySelectorAll('.menu a').forEach(function (m) {
      if (m.dataset.m === h || ((lap === 'belepo' || lap === 'szintek') && !m.dataset.m)) m.setAttribute('aria-current', 'page'); else m.removeAttribute('aria-current');
      if (m.dataset.m === 'fiok') m.hidden = !token;
    });
    $('vissza').hidden = lap !== 'belepo' && lap !== 'szintek';
    if (lap === 'start') { minta(); rangsor(); }
    if (lap === 'belepo' && !ontunk) { ontunk = true; setTimeout(nagyOnt, 0); }
    if (lap === 'belepo') { lepes('cimUrlap'); $('nevSor').hidden = $('elfSor').hidden = h === 'belepes'; }
    if (lap === 'uzletek') boltok();
    if (lap === 'fiok') fiok();
    if (lap === 'szintek') letra();
    if (lap === 'kartya') { rajz(); figyel(); }
  }
  function ugrik(h) { if (location.hash.slice(1) === h) mutat(); else if (h) location.hash = h; else { history.pushState(null, '', location.pathname); mutat(); } scrollTo(0, 0); }
  window.addEventListener('hashchange', function () { mutat(); scrollTo(0, 0); });
  window.addEventListener('popstate', mutat);
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-ugras]'), m = e.target.closest('.menu a');
    if (g) ugrik(g.dataset.ugras);
    if (m && !m.dataset.m) { e.preventDefault(); ugrik(''); }
  });

  /* ---- regisztráció és belépés ---- */
  var cim = '', nevAdat, ujra = 0, most = 'cimUrlap';
  function fejlec() {
    var bel = hol() === 'belepes';
    $('belepoCim').textContent = most === 'kodUrlap' ? T.kodCim : most === 'ujUrlap' ? T.ujCim : bel ? T.belCim : T.regCim;
    $('belepoSzoveg').textContent = most === 'kodUrlap' ? '' : most === 'ujUrlap' ? T.ujSzoveg : bel ? T.belSzoveg : T.regSzoveg;
    $('valt').textContent = bel ? T.nincs : T.van;
    $('vissza').setAttribute('aria-label', T.vissza);
  }
  function lepes(n) {
    most = n; fejlec();
    ['cimUrlap', 'kodUrlap', 'ujUrlap'].forEach(function (u) { $(u).hidden = u !== n; });
    ['cimHiba', 'kodHiba', 'ujHiba'].forEach(function (h) { hiba(h); });
  }
  function kodker(hibaHely, urlap) {
    hiba(hibaHely); tilt(urlap, true);
    KK.hiv('kodker', { email: cim }).then(function () {
      ujra = Date.now() + 60000; lepes('kodUrlap'); $('kodHova').textContent = cim; $('kodMezo').value = ''; szamlal(); $('kodMezo').focus();
    }).catch(function (h) { hiba(hibaHely, h.message); }).finally(function () { tilt(urlap, false); szamlal(); });
  }
  function szamlal() {
    var mp = Math.ceil((ujra - Date.now()) / 1000);
    $('ujKod').disabled = mp > 0; $('ujKod').textContent = mp > 0 ? mond(T.ujKodMp, mp) : T.ujKod;
  }
  setInterval(function () { if (!$('kodUrlap').hidden) szamlal(); }, 1000);
  $('cimUrlap').onsubmit = function (e) {
    e.preventDefault();
    var reg = hol() === 'regisztracio';
    cim = $('email').value.trim(); nevAdat = reg ? { nev: $('nev').value.trim(), elfogad: true } : null;
    if (reg && !nevAdat.nev) { hiba('cimHiba', T.nevKell); return $('nev').focus(); }
    if (!/^\S+@\S+\.\S+$/.test(cim)) { hiba('cimHiba', T.cimKell); return $('email').focus(); }
    if (reg && !$('elf').checked) { hiba('cimHiba', T.elfKell); return $('elf').focus(); }
    kodker('cimHiba', this);
  };
  function belep(urlap, hibaHely) {
    if (urlap.querySelector('button').disabled) return;
    hiba(hibaHely); tilt(urlap, true);
    KK.hiv('belepes', Object.assign({ email: cim, kod: $('kodMezo').value }, nevAdat)).then(function (v) {
      if (v.uj) { lepes('ujUrlap'); $('nev2').focus(); return; }
      token = v.token; KK.ir('vevo', token); a = null; volt = null; KK.ir('allas', '');
      history.replaceState(null, '', location.pathname); $('email').value = $('nev').value = $('kodMezo').value = ''; mutat(); scrollTo(0, 0);
    }).catch(function (h) { hiba(hibaHely, h.message); }).finally(function () { tilt(urlap, false); szamlal(); });
  }
  $('kodUrlap').onsubmit = function (e) { e.preventDefault(); if (/^\d{6}$/.test($('kodMezo').value)) belep(this, 'kodHiba'); else hiba('kodHiba', T.kodKell); };
  $('kodMezo').oninput = function () { this.value = this.value.replace(/\D/g, ''); if (this.value.length === 6) belep($('kodUrlap'), 'kodHiba'); };
  $('ujUrlap').onsubmit = function (e) {
    e.preventDefault(); nevAdat = { nev: $('nev2').value.trim(), elfogad: true };
    if (!nevAdat.nev) return hiba('ujHiba', T.nevKell);
    if (!$('elf2').checked) return hiba('ujHiba', T.elfKell);
    belep(this, 'ujHiba');
  };
  $('ujKod').onclick = function () { kodker('kodHiba', $('kodUrlap')); };
  $('valt').onclick = function () { ugrik(hol() === 'belepes' ? 'regisztracio' : 'belepes'); };
  $('vissza').onclick = function () { if (!$('belepo').hidden && most !== 'cimUrlap') lepes('cimUrlap'); else ugrik(''); };
  $('masik').onclick = function () { lepes('cimUrlap'); $('email').focus(); };
  function kilep(uzenet) {
    token = ''; a = null; volt = null; KK.ir('szint', ''); KK.ir('vevo', ''); KK.ir('allas', ''); kodIdo = 0; kod = '';
    ugrik(uzenet ? 'belepes' : ''); if (uzenet) { mutat(); hiba('cimHiba', uzenet); }
  }

  /* ---- kártya ---- */
  /* Mintakártya a nyitóoldalon: a csészék sorban megtelnek, a tizedik után jön az ajándék, majd elölről indul. */
  var mdb = 0, mido = 0;
  function mintaRajz(regi) {
    LATTE.racs($('mintaRacs'), mdb, regi); $('mintaAllas').className = 'allas' + (mdb === KELL ? ' jar' : '');
  }
  function minta() {
    var all = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(mido); mdb = all ? 7 : 0; mintaRajz(mdb);
    if (all) return;
    (function kovetkezo() {
      mido = setTimeout(function () {
        if ($('start').hidden) return;
        if (!document.hidden) { if (mdb === KELL) { mdb = 0; mintaRajz(0); } else { mdb++; mintaRajz(mdb - 1); } }
        kovetkezo();
      }, mdb === KELL ? 6500 : mdb ? 1900 : 700);
    })();
  }
  function rajz() {
    if (!token) return;
    $('udv').textContent = a ? mond(T.udv, a.nev) : T.tolt;
    var p = a ? a.pecset : 0, aj = Math.floor(p / KELL), db = aj ? KELL : p, maradek = p % KELL;
    if (volt === null) volt = db; else if (db < volt) volt = 0;
    if ($('racs').dataset.db !== String(db) || db > volt) LATTE.racs($('racs'), db, volt);
    $('racs').dataset.db = db; volt = db;
    $('racs').setAttribute('aria-label', mond(T.pecsetek, db));
    $('allas').className = 'allas' + (aj ? ' jar' : '');
    $('allasCim').textContent = !a ? '' : aj > 1 ? mond(T.jar2, aj) : aj ? T.jar : KELL - p === 1 ? T.meg1 : mond(T.meg, KELL - p);
    $('allasSzoveg').textContent = nincsNet ? T.nincsNet : !aj ? '' : a.holnap ? T.holnap : maradek ? mond(T.kerjePlusz, maradek) : T.kerje;
    szintRajz(); qrAllas();
  }
  /* Szintek: a megvásárolt kávék száma számít, beváltáskor nem csökken. */
  function szint() { return a && a.szintek ? a.szintek.reduce(function (u, h, i) { return a.ossz >= h ? i : u; }, 0) : 0; }
  function kep(e, i) { e.querySelector('.kep').innerHTML = SZINTKEP(i); }
  function szintRajz() {
    var van = !!(a && a.szintek); $('szintSav').hidden = !van; if (!van) return;
    var s = szint(), kov = a.szintek[s + 1], tol = a.szintek[s];
    kep($('szintSav'), s); $('szintNev').textContent = T.szintNev[s];
    $('mero').style.width = (kov ? Math.round((a.ossz - tol) / (kov - tol) * 100) : 100) + '%';
    $('szintMeg').textContent = kov ? mond(T.szintMeg, kov - a.ossz) + T.szintNev[s + 1] : T.szintTop;
    var latott = KK.olvas('szint');
    if (latott !== '' && s > Number(latott)) {
      kep($('lepes'), s); $('lepesNev').textContent = T.szintNev[s]; $('lepesSzoveg').textContent = T.szintSzoveg[s];
      if ($('lepes').showModal && !$('lepes').open) $('lepes').showModal();
    }
    KK.ir('szint', String(s));
  }
  function hatarok() { return a && a.szintek || [0, 10, 25, 50, 75, 100]; }
  function tartomany(i) { var h = hatarok(); return h[i + 1] ? T.szintTart.replace('{n}', h[i]).replace('{m}', h[i + 1] - 1) : mond(T.szintTol, h[i]); }
  function rangsor() { $('rangsor').innerHTML = T.szintNev.map(function (n, i) { return '<button type="button" data-szint="' + i + '">' + SZINTKEP(i) + n + '</button>'; }).join(''); }
  function letra() {
    var s = szint(); $('szintReg').hidden = !!token;
    $('letra').innerHTML = T.szintNev.map(function (n, i) {
      var itt = token && a && i === s;
      return '<li' + (itt ? ' class="itt"' : '') + '><button type="button" data-szint="' + i + '">' + SZINTKEP(i) + '<span><b>' + n + '</b><span class="mi">' + tartomany(i) + (itt ? ' · ' + T.szintItt : '') + '</span>' + T.szintSzoveg[i] + '</span><svg class="nyil" viewBox="0 0 8 12" aria-hidden="true"><path d="m1 1 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></li>';
    }).join('');
  }
  var nezett = 0;
  function reszlet(i) {
    var s = szint(); nezett = i; kep($('reszlet'), i);
    $('rTart').textContent = tartomany(i); $('rNev').textContent = T.szintNev[i]; $('rIdez').textContent = T.szintSzoveg[i]; $('rLeir').textContent = T.szintLeir[i]; $('rTermek').textContent = T.aKepen + T.szintTermek[i];
    $('rAllap').hidden = !token || !a; if (token && a) $('rAllap').textContent = i === s ? T.szintItt : i < s ? T.szintElert : mond(T.szintHatra, hatarok()[i] - (a.ossz || 0));
    $('rElozo').disabled = !i; $('rKov').disabled = i === T.szintNev.length - 1;
    $('rElozo').setAttribute('aria-label', T.elozo); $('rKov').setAttribute('aria-label', T.kov);
    if (!$('reszlet').open) { if ($('reszlet').showModal) $('reszlet').showModal(); else $('reszlet').setAttribute('open', ''); }
    if (document.activeElement === $('rElozo') && !i) $('rKov').focus(); if (document.activeElement === $('rKov') && $('rKov').disabled) $('rElozo').focus();
  }
  $('rElozo').onclick = function () { reszlet(nezett - 1); }; $('rKov').onclick = function () { reszlet(nezett + 1); };
  document.addEventListener('keydown', function (e) { // a billentyűzet jobbra és balra nyila is lapoz
    var g = { ArrowLeft: 'rElozo', ArrowRight: 'rKov' }[e.key];
    if (!g || !$('reszlet').open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); if (!$(g).disabled) $(g).click();
  });
  $('reszlet').onclick = function (e) { if (e.target === this) this.close(); };
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-szint]'); if (g) reszlet(+g.dataset.szint); });
  /* A pultkód a szervertől jön, 3 percig érvényes, és percenként cserélődik. Lejárt kód nem marad a képernyőn. */
  var kod = '', kodIdo = 0, meddig = 0, fut = false, kertUj = false;
  function qrRajz() {
    var q = qrcode(0, 'M'); q.addData('LIPOTI:' + kod, 'Alphanumeric'); q.make();
    var n = q.getModuleCount(), d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + (x + 3) + ' ' + (y + 3) + 'h1v1h-1z';
    var s = $('qr').querySelector('svg'); if (s) s.remove();
    $('qr').insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 ' + (n + 6) + ' ' + (n + 6) + '" role="img" aria-label="QR" shape-rendering="crispEdges"><path d="' + d + '"/></svg>');
    $('pkod').textContent = kod;
  }
  function qrAllas() {
    var jo = kod && Date.now() - kodIdo < 165000, pihen = Date.now() > meddig;
    $('qr').classList.toggle('regi', !jo); $('pkod').style.visibility = jo ? '' : 'hidden';
    $('ujra').hidden = !!jo || (!pihen && !nincsNet);
    $('qrSzoveg').textContent = jo ? T.megujul : nincsNet ? T.nincsNet : pihen ? '' : T.tolt;
  }
  function frissit() {
    if (!token || fut || $('kartya').hidden) return;
    var t = token, kell = !kod || kertUj || Date.now() - kodIdo > 60000; fut = true; var kuldve = Date.now();
    KK.hiv('allas', { token: t, pultkod: kell }).then(function (v) {
      if (t !== token) return;
      nincsNet = false;
      if (v.pultkod) { kod = v.pultkod; kodIdo = kuldve; kertUj = false; qrRajz(); }
      if (a && a.pecset !== v.pecset) meddig = Date.now() + 300000;
      a = { nev: v.nev, pecset: v.pecset, holnap: v.holnap, ossz: v.ossz, szintek: v.szintek }; KK.ir('allas', JSON.stringify(a)); rajz();
    }).catch(function (h) {
      if (t !== token) return;
      if (h.belepes) return kilep(h.message);
      if (h.halozat) { nincsNet = true; rajz(); } else { kod = ''; meddig = 0; rajz(); $('allasSzoveg').textContent = h.message; }
    }).finally(function () { fut = false; });
  }
  // Amíg a kártya a képernyőn van, 5 percig 4 másodpercenként frissül: a pultnál azonnal látszik az új pecsét.
  // Új megnyitáskor és a kódra koppintva mindig friss kódot kér.
  function figyel() { kertUj = Date.now() - kodIdo > 3000; meddig = Date.now() + 300000; qrAllas(); frissit(); }
  setInterval(function () { if (!token || $('kartya').hidden || document.hidden) return; if (Date.now() < meddig) frissit(); qrAllas(); }, 4000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && token && !$('kartya').hidden) figyel(); });
  $('qr').onclick = figyel;

  /* ---- üzletek, szabályok, fiók ---- */
  var boltLista = null;
  var keret = 0;
  function boltRajz() {
    $('boltok').textContent = '';
    var l = (boltLista || []).filter(function (b) { return !b.teszt; });
    $('boltSzoveg').textContent = !boltLista ? T.tolt : l.length ? mond(T.boltSzoveg, keret) : T.boltNincs;
    l.forEach(function (b) {
      var li = document.createElement('li'), d = document.createElement('div'), n = document.createElement('b'), c = document.createElement('span'), t = document.createElement('a');
      n.textContent = b.nev; c.textContent = b.cim; c.className = 'halk'; d.append(n, c);
      t.textContent = T.terkep; t.target = '_blank'; t.rel = 'noopener'; t.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Lipóti Pékség, ' + b.cim);
      t.setAttribute('aria-label', T.terkep + ': ' + b.nev); li.append(d, t); $('boltok').append(li);
    });
  }
  function boltok() { boltRajz(); KK.hiv('boltok').then(function (v) { boltLista = v.boltok; keret = v.keret; boltRajz(); }).catch(function (h) { if (!boltLista) $('boltSzoveg').textContent = h.message; }); }
  var f = null;
  function fiokRajz() {
    $('fNev').textContent = f ? f.nev : a ? a.nev : ''; $('fEmail').textContent = f ? f.email : T.tolt; $('fAjandek').textContent = f ? f.ajandek : '–';
    $('elozmenyNincs').hidden = !f || f.sorok.length > 0; $('elozmeny').textContent = '';
    (f ? f.sorok : []).forEach(function (s) {
      var li = document.createElement('li'), d = document.createElement('div'), n = document.createElement('b'), c = document.createElement('span'), t = document.createElement('time');
      li.className = 'el' + (s.vissza ? ' nem' : ''); n.textContent = mond(T.mi[s.mi] || s.mi, s.db); c.className = t.className = 'halk'; c.textContent = s.bolt + (s.vissza ? ' · ' + T.visszavont : '');
      t.textContent = new Date(s.ido).toLocaleString(KK.nyelv === 'en' ? 'en-GB' : KK.nyelv, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      d.append(n, c); li.append(d, t); $('elozmeny').append(li);
    });
  }
  function fiok() {
    var t = token; f = null; hiba('fiokHiba'); $('torolKerdes').hidden = true; $('torol').hidden = false; fiokRajz();
    KK.hiv('fiok', { token: t }).then(function (v) { if (t !== token) return; f = v; fiokRajz(); }).catch(function (h) { if (t !== token) return; if (h.belepes) kilep(h.message); else { $('fEmail').textContent = ''; hiba('fiokHiba', h.message); } });
  }
  $('kilep').onclick = function () { kilep(); };
  $('torol').onclick = function () { $('torolKerdes').hidden = false; this.hidden = true; $('torolNem').focus(); };
  $('torolNem').onclick = function () { $('torolKerdes').hidden = true; $('torol').hidden = false; };
  $('torolIgen').onclick = function () {
    var g = this; g.disabled = true; hiba('fiokHiba');
    KK.hiv('torles', { token: token }).then(function () { kilep(); }).catch(function (h) { hiba('fiokHiba', h.message); scrollTo(0, 0); }).finally(function () { g.disabled = false; });
  };

  /* ---- nyelv ---- */
  nyelvvalaszto(function (t) {
    T = t; document.title = T.cim;
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = T[e.dataset.t]; });
    document.querySelectorAll('[data-elf]').forEach(function (e) {
      var l = document.createElement('a'); l.href = 'szabalyzat/'; l.target = '_blank'; l.textContent = T.elf[1]; e.textContent = ''; e.append(T.elf[0], l, T.elf[2]);
    });
    $('szab').textContent = ''; T.szab.forEach(function (s) { var li = document.createElement('li'); li.textContent = s; $('szab').append(li); });
    document.querySelectorAll('.hiba').forEach(function (h) { h.hidden = true; });
    fejlec(); mintaRajz(mdb);
    szamlal(); boltRajz(); fiokRajz(); letra(); rajz();
  });
  // A belépésnél időnként új mintát öntünk.
  function nagyOnt() { if (!$('belepo').hidden && !document.hidden) LATTE.rak($('nagyLatte'), nagy++, 4600); setTimeout(nagyOnt, 9000); }
  mutat();
})();
