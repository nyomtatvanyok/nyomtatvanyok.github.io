/* Kávékártya: a hat szint rajzfilmfigurája, valódi Lipóti termékek (lipotipekseg.hu/termekek) alapján. */
var SZINTKEP = (function () {
  var hely = document.currentScript.src.replace(/szintkep\.js.*$/, 'kepek/'), KEP = ['zsemle', 'pogacsa', 'kifli', 'csiga', 'kalacs', 'vekni'];
  return function (n) { return '<span class="szk"><img src="' + hely + KEP[n] + '.webp" width="480" height="480" alt="" decoding="async"></span>'; };
})();
