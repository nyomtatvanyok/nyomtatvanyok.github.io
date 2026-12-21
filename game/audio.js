/* Eredeti 8 bites zene és hangeffektek – minden hangot a böngésző állít elő, nincs hangfájl. */
(function (G) {
'use strict';
let ac, mg, sg, master, nb, p25, p12, timer, song = null, sname = '', step = 0, nt = 0;
const A = { music: true, sfx: true, mv: 8, sv: 8, count: {}, notes: 0 };
const N = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const freq = m => 440 * Math.pow(2, (m - 69) / 12);
const midi = t => { const o = +t[t.length - 1]; return 12 * (o + 1) + N[t[0]] + (t[1] === '#' ? 1 : t[1] === 'b' && t.length > 2 ? -1 : 0); };
const CH = { C: [0, 4, 7], G: [7, 11, 14], F: [5, 9, 12], Am: [9, 12, 16], Dm: [2, 5, 9], Em: [4, 7, 11], D: [2, 6, 9], Bb: [10, 14, 17], A: [9, 13, 16], E: [4, 8, 11], B: [11, 15, 18], Bm: [11, 14, 18], Cm: [0, 3, 7], Ab: [8, 12, 15], Fm: [5, 8, 12], Gm: [7, 10, 14], Eb: [3, 7, 10], F_: [6, 9, 13] };
/* mel: nyolcadok ütemenként, '-' = kitart, '.' = szünet */
const SONGS = {
  menu: { bpm: 118, ch: 'C Am F G C Am Dm G F G Em Am F G C C', bass: 'r.5.r.5.', dr: 'k.h.s.h.',
    mel: 'g4 - e5 - d5 c5 d5 e5 | c5 - a4 - . a4 b4 c5 | a4 - c5 - f5 e5 d5 c5 | d5 - - - b4 - g4 - | g4 - e5 - d5 c5 d5 g5 | e5 - c5 - . a4 c5 e5 | f5 - d5 - a4 b4 c5 d5 | b4 - d5 - g5 - - . | a5 - f5 - c5 - f5 a5 | g5 - d5 - b4 - d5 g5 | e5 - g5 - b5 a5 g5 e5 | c5 - e5 - a4 - - - | f5 e5 d5 c5 a4 - c5 - | b4 c5 d5 e5 g5 - f5 - | e5 - c5 - g4 - e5 d5 | c5 - - - . . . .' },
  falu: { bpm: 144, ch: 'C G Am F C G F G Am Em F C Dm G C G', bass: 'r.r5r.5.', dr: 'k.hks.h.',
    mel: 'e5 . e5 g5 . e5 c5 . | d5 . b4 d5 . g5 - . | c5 . c5 e5 a5 . g5 e5 | f5 e5 d5 c5 a4 - . . | e5 . e5 g5 . e5 c5 . | d5 . b4 d5 . g5 - b5 | a5 . f5 . a5 g5 f5 e5 | d5 - g5 - b4 - . . | a5 - e5 - c5 d5 e5 a5 | g5 - e5 - b4 - . . | f5 g5 a5 f5 c6 - a5 - | g5 - e5 - c5 - . . | d5 . f5 . a5 g5 f5 d5 | b4 . d5 . g5 f5 e5 d5 | c5 e5 g5 e5 c6 - g5 - | c6 - . g5 b5 - d5 .' },
  mezo: { bpm: 152, ch: 'G D Em C G D C D C G Am Em C D G D', bass: 'r.5.r.5r', dr: 'k.h.s.hh',
    mel: 'd5 g5 b5 . a5 g5 a5 . | f#5 - d5 - a4 - d5 - | e5 g5 b5 . a5 g5 f#5 e5 | g5 - e5 - c5 - . . | d5 g5 b5 . a5 g5 a5 b5 | d6 - a5 - f#5 - d5 - | c5 e5 g5 e5 a5 g5 e5 c5 | d5 - f#5 - a5 - . . | e5 - g5 - c6 b5 a5 g5 | b5 - g5 - d5 - . . | c5 d5 e5 g5 a5 - e5 - | g5 - e5 - b4 - . . | c5 . e5 . g5 . c6 . | b5 a5 g5 f#5 a5 - d5 - | g5 . b5 . d6 - b5 - | g5 - . . a4 - d5 -' },
  malom: { bpm: 128, ch: 'Dm C Bb A Dm F Gm A Bb F Gm Dm Bb C Dm Dm', bass: 'r..5r..5', dr: 'k..hs..h',
    mel: 'd5 - f5 a5 - f5 d5 - | e5 - g5 c6 - g5 e5 - | f5 - d5 bb4 - d5 f5 - | e5 - c#5 a4 - - . . | d5 - f5 a5 - d6 - a5 | c6 - a5 f5 - a5 c6 - | bb5 - g5 d5 - g5 bb5 - | a5 - - c#5 e5 - a5 - | d6 - c6 bb5 - a5 f5 - | a5 - f5 c5 - f5 a5 - | g5 - bb5 d6 - bb5 g5 - | f5 - e5 d5 - - . . | f5 g5 a5 bb5 - d6 - f5 | e5 f5 g5 c6 - e6 - c6 | d6 - a5 f5 - a5 d5 - | d5 - - . . . a4 -' },
  pince: { bpm: 116, ch: 'Am Am E E Am F Dm E Am Am F Dm E E Am E', bass: 'r.r.5.r5', dr: 'k...s.h.',
    mel: 'a4 . c5 . e5 . d#5 e5 | c5 . a4 . . . e4 . | g#4 . b4 . e5 . d5 b4 | g#4 - . . . . . . | a4 . c5 . e5 . a5 . | f5 . c5 . a4 . c5 . | d5 f5 a5 f5 d5 . a4 . | b4 - g#4 - e4 - . . | a5 . e5 . c5 . e5 a5 | g5 . e5 . c5 . . . | f5 . a5 . c6 b5 a5 f5 | d5 . f5 . a4 . d5 . | e5 d#5 e5 . g#5 . b5 . | d6 - b5 - g#5 - e5 - | a5 . . e5 c5 . a4 . | b4 . d5 . g#4 . b4 .' },
  teto: { bpm: 140, ch: 'Em C D Bm Em C Am B G D Em C Am B Em B', bass: 'rr5rrr5r', dr: 'k.hhs.hk',
    mel: 'e5 - - b4 e5 f#5 g5 - | g5 - e5 - c5 - . . | f#5 - - d5 f#5 g5 a5 - | b5 - f#5 - d5 - . . | e5 - g5 b5 - a5 g5 f#5 | e5 - g5 c6 - b5 a5 g5 | a5 - e5 c5 - e5 a5 - | b5 - - d#5 f#5 - . . | d6 - b5 - g5 - b5 d6 | a5 - f#5 - d5 - f#5 a5 | g5 f#5 e5 b4 e5 - g5 - | e5 - c5 - g5 - e5 - | c5 e5 a5 e5 c6 - a5 - | b5 a5 f#5 d#5 b4 - . . | e5 . b5 . g5 f#5 e5 . | d#5 . f#5 . b5 - - .' },
  kemence: { bpm: 156, ch: 'Dm Dm Bb C Dm Dm Gm A Bb C Dm Dm Gm Bb A A', bass: 'rrrr5r5r', dr: 'k.hks.hh',
    mel: 'd5 . d5 f5 . a5 g5 f5 | e5 f5 d5 . a4 - . . | d5 . d5 f5 . bb5 a5 f5 | g5 a5 e5 . c5 - . . | d5 . d5 f5 . a5 d6 . | c6 a5 f5 . d5 - . . | bb5 . a5 g5 . d5 g5 . | a5 g5 e5 c#5 a4 - . . | d6 - bb5 - f5 - bb5 d6 | e6 - c6 - g5 - c6 e6 | f6 e6 d6 a5 f5 - a5 - | d6 - . a5 f5 d5 . . | g5 bb5 d6 . bb5 g5 d5 . | f5 bb5 d6 . f6 - d6 - | e6 - c#6 - a5 - e5 - | a5 a5 . a5 c#6 - e6 -' },
  inspector: { bpm: 172, ch: 'Em Em F Em Em Em B B Am Em F B Em F Em B', bass: 'r5r5r5r5', dr: 'kss.kshs',
    mel: 'e5 . e5 . e5 d#5 e5 g5 | b5 - g5 . e5 - . . | f5 . f5 . f5 e5 f5 a5 | g5 f5 e5 d#5 e5 - . . | e5 . e5 . e5 d#5 e5 g5 | b5 a#5 b5 . e6 - . . | d#6 . b5 . f#5 . b5 . | d#5 e5 f5 f#5 b4 - . . | a5 . c6 . e6 c6 a5 . | g5 . b5 . e6 b5 g5 . | f5 a5 c6 a5 f5 - c5 - | f#5 b5 d#6 b5 f#5 - . . | e6 e6 . e6 d#6 d6 c#6 c6 | f5 f5 . f5 a5 - c6 - | b5 . g5 . e5 g5 f#5 e5 | d#5 . f#5 . b5 - . .' },
  boss: { bpm: 164, ch: 'Cm Cm Ab G Cm Cm Fm G Ab Eb Fm Cm Ab Fm G G', bass: 'rrr5rrr5', dr: 'kkskkksh',
    mel: 'c5 - . c5 eb5 - g5 - | f#5 g5 f#5 . eb5 - c5 . | ab5 - . ab5 g5 - eb5 - | d5 eb5 d5 . b4 - g4 . | c5 - . c5 eb5 - g5 - | c6 b5 c6 . g5 - eb5 . | f5 - ab5 - c6 - ab5 - | g5 f5 d5 b4 g4 - . . | c6 - ab5 - eb5 ab5 c6 eb6 | d6 - bb5 - g5 - . . | c6 bb5 ab5 g5 f5 - ab5 - | g5 - eb5 - c5 - . . | eb6 - c6 - ab5 - c6 - | ab5 f5 ab5 c6 f6 - c6 - | b5 . d6 . g6 - d6 - | b5 g5 d5 b4 g5 - . .' },
  lipot: { bpm: 132, ch: 'C F C G Am F G C F C Dm G Am F G C', bass: 'r.5.r.5.', dr: 'k.h.s.h.',
    mel: 'e5 - d5 - g5 c5 a4 . | f4 - c4 - f4 - - - | g4 - a4 - e4 c4 f4 . | d4 e4 d4 - g4 - d4 - | a4 - g4 - c5 f4 d4 . | f4 - c4 - f4 - - - | d4 - c4 - d4 e4 c4 . | g4 c4 f4 - c5 - f5 - | c5 - a4 - c5 a4 f4 . | e4 - c4 - e4 - - - | f4 - b4 - d5 g5 c6 . | g5 c6 b5 - b5 - g5 - | c5 - a4 - c5 a4 f4 . | c4 - d4 - f4 - - - | g4 - f4 - g4 f4 g4 . | c5 d5 c5 - g4 - c4 -' },
  gyor: { bpm: 150, ch: 'G C D G Em C D D G Em C D Am D G G', bass: 'r5r5r5r5', dr: 'k.hks.hh',
    mel: 'b4 d5 . g5 d5 . e5 . | c5 . a4 g4 . a4 b4 . | f#5 d5 . g4 d4 . c4 . | b4 e4 f#4 c5 b4 - e4 - | g4 b4 . e5 b4 . c5 . | g4 . e4 d4 . e4 f#4 . | a4 e4 . f#4 d5 . g4 . | d5 c5 d5 c5 a4 - d5 - | g5 e5 . c5 d5 . e5 . | b4 . e4 f#4 . e4 d4 . | e4 c4 . d4 c4 . d4 . | d4 e4 g4 c5 a4 - g4 - | c5 a4 . e4 a4 . b4 . | a4 . d4 e4 . d4 c4 . | d4 f#4 . a4 d4 . e4 . | g4 e4 g4 a4 g4 - a4 -' },
  piac: { bpm: 146, ch: 'Dm C Dm A Dm Gm A Dm F C Gm A Dm Bb A Dm', bass: 'r.r5.r5.', dr: 'khk.s.kh',
    mel: 'a4 . a#4 d5 a4 . d5 a#4 | c5 f4 g4 . c4 - d4 . | d4 . c#4 d4 f4 . d4 f4 | a4 - f4 g4 e4 g4 c#5 . | f4 . g4 a#4 a4 . d5 a#4 | d5 g4 a4 . d4 - e4 . | c#4 . d4 c#4 e4 . d4 g4 | d4 - c#4 g4 f4 a4 g4 . | f4 . d4 c#4 f4 . a#4 e4 | c4 f4 c#4 . c4 - d4 . | a#4 . d5 f5 a#5 . c#6 a#5 | e5 - f5 a5 c#6 a#5 g5 . | d5 . c#5 a#4 f5 . a#5 e5 | a#4 e5 c#5 . a#4 - c#5 . | a4 . d5 g5 e5 . c#5 d5 | a5 - f5 a#5 a5 g5 a5 .' },
  nyugati: { bpm: 104, ch: 'Am Am Dm E Am F E E Dm Am E Am F Dm E Am', bass: 'r..r.5r.', dr: 'k..ks..h',
    mel: 'e5 - - g5 . c6 . . | . g5 e5 . a5 - g5 - | d5 - - e5 . a5 . . | g#5 - a5 c6 . a5 - - | a5 - - c6 . a5 . . | . e5 d5 . f5 - d#5 - | b4 - - g4 . e4 . . | g#4 - g4 a4 . c5 - - | a4 - - g4 . a4 . . | . d#5 c5 . e4 - d4 - | b4 - - d#5 . c5 . . | e5 - g5 d#5 . g5 - - | f5 - - d#5 . e5 . . | . a5 g5 . d5 - c5 - | g#4 - - d4 . g4 . . | e4 - a4 c5 . a4 - -' },
  tesco: { bpm: 120, ch: 'C Am Dm G C Am F G Em Am Dm G C F G C', bass: 'r...5...', dr: 'k...s...',
    mel: 'g4 - - - c5 - - - | e5 - f5 - c5 - - - | d5 - - - a4 - - - | g4 - a4 - g4 d4 f4 - | e4 - - - c5 - - - | e5 - f5 - c5 - - - | f5 - - - c5 - - - | b4 - c5 - d5 a4 d5 - | g5 - - - b4 - - - | a4 - c5 - e4 - - - | d4 - - - f4 - - - | d4 - c4 - d4 c4 d4 - | c5 - - - g4 - - - | f4 - a4 - f4 - - - | d4 - - - d4 - - - | c5 - f5 - c5 a4 g4 -' },
  sopron: { bpm: 158, ch: 'D G A D Bm G A A D A Bm G Em A D D', bass: 'rr5rrr5r', dr: 'khkhskhk',
    mel: 'f#5 g5 . c#6 . a5 g5 . | d5 . a4 . g4 c#5 d5 . | a5 b5 . g5 . a5 g5 . | f#5 g5 c#5 g5 . b5 . c#6 | b5 c#6 . b5 . g5 e5 . | b4 . g4 . d4 g4 a4 . | e4 c#4 . d4 . c#4 d4 . | e4 c#4 e4 g4 . c#5 . g5 | a5 e5 . f#5 . g5 c#6 . | c#6 . b5 . a5 g5 e5 . | d5 a4 . e4 . a4 b4 . | d5 b4 d5 b4 . e5 . b4 | e5 b4 . c#5 . d5 g5 . | c#6 . b5 . a5 g5 e5 . | a5 d5 . b4 . g4 b4 . | a4 b4 a4 g4 . a4 . c#5' },
  balaton: { bpm: 136, ch: 'F C Dm Bb F C Bb C F Am Bb C Dm Bb C F', bass: 'r..r..5.', dr: 'k.hhs.h.',
    mel: 'c5 - . f4 - . d4 - | . c5 . a#4 - . f4 - | d4 - . c4 - . d4 - | f4 - . d4 d4 - c4 - | c4 - . d4 - . c4 - | . a#4 . g4 - . d4 - | f4 - . g4 - . c4 - | c5 - . d5 c5 - a#4 - | f4 - . a#4 - . d5 - | . e5 . f5 - . a5 - | a#5 - . c6 - . a#5 - | e5 - . f5 c6 - g5 - | d5 - . g5 - . a#5 - | . f5 . g5 - . a#5 - | c5 - . a#4 - . d5 - | c5 - . d5 c5 - f5 -' },
  excel: { bpm: 128, ch: 'Em B Em C Am Em B B C D Em C Am B Em Em', bass: 'r5.r5.r5', dr: 'h.h.h.hh',
    mel: 'g5 . e5 . g5 . e5 . | f#5 c6 . . b5 g5 . . | b5 . c6 . b5 . c6 . | c5 . g4 e4 . c4 e4 . | a4 . g4 . c5 . a4 . | b4 e5 . . g5 d#5 . . | b4 . d#5 . b4 . g4 . | d#4 . e4 g4 . e4 d#4 . | c5 . a4 . g4 . c4 . | a4 g4 . . a4 g4 . . | e4 . d#4 . e4 . c4 . | g4 . c5 f#5 . d#5 e5 . | a5 . g5 . e5 . a4 . | b4 a4 . . b4 a4 . . | e4 . c4 . e4 . g4 . | e4 . d#4 c4 . f#4 c5 .' },
  dec: { bpm: 166, ch: 'G D Em C G D C D Em Bm C G Am D G D', bass: 'r.5.r5r5', dr: 'khshkhsh',
    mel: 'g5 . e5 . d5 g5 a5 . | f#5 d5 e5 . d5 - a4 - | g4 . e4 . g4 c#5 g5 . | c6 - c#6 b5 c6 - c#6 - | b5 . a5 . g5 c#6 b5 . | f#5 d5 e5 . d5 - a4 - | g4 . e4 . c4 c#4 d4 . | a4 - g4 a4 f#4 - a4 - | e5 . d5 . g4 c#4 d4 . | b4 a4 b4 . d5 - a4 - | e4 . a4 . e4 g4 b4 . | g4 - c#4 d4 g4 - c#4 - | c5 . a4 . e4 c#4 d4 . | a4 g4 a4 . d5 - a4 - | d4 . f#4 . d4 e4 d4 . | d4 - e4 c#4 d4 - f#4 -' },
  iroda: { bpm: 140, ch: 'Am F Am E Am F Dm E F G Am Am Dm E Am E', bass: 'rrr5rr5r', dr: 'k.k.s.kh',
    mel: 'c5 a4 b4 . c5 f5 . . | c5 . . a4 f4 . c4 . | a4 b4 a4 . e4 f4 . . | e4 d4 g#4 . e4 d4 c4 - | a4 g#4 a4 . c5 f5 . . | c5 . . a4 f4 . c4 . | d4 c4 d4 . f4 a4 . . | b4 a4 b4 . e5 f5 c5 - | f5 d5 f5 . c6 a5 . . | g5 . . c6 b5 . g#5 . | c6 a5 b5 . c6 f5 . . | e5 d5 e5 . c5 e5 a4 - | d5 c5 e5 . a5 g#5 . . | b5 . . c6 b5 . g#5 . | c6 b5 a5 . e5 g#5 . . | b5 c6 b5 . g#5 c6 f5 -' },
  halo: { bpm: 76, ch: 'Am F Dm E Am F E E Am F Dm E Dm E Am Am', bass: 'r.......', dr: '........',
    mel: 'c5 - - - a4 - - - | f4 - - - - - - - | a4 - - - d5 - - - | b4 - - - g#4 - f4 - | a4 - - - e4 - - - | c4 - - - - - - - | b4 - - - g#4 - - - | b4 - - - e4 - c4 - | c4 - - - e4 - - - | c4 - - - - - - - | d4 - - - f4 - - - | e4 - - - e4 - d4 - | d4 - - - a4 - - - | e4 - - - - - - - | c4 - - - e4 - - - | a4 - - - e4 - c4 -' },
  b1: { bpm: 150, ch: 'Am Am F E Am Am Dm E F G Am Am Dm F E E', bass: 'rrr5rrr5', dr: 'kksk.ksh',
    mel: 'e4 d4 - e4 a4 - b4 . | e5 - c5 f4 a4 - c5 - | a4 d5 - g#4 c5 - a4 . | b4 g#4 f4 d4 e4 - c4 - | c4 d4 - e4 a4 - b4 . | e5 - c5 f4 a4 - c5 - | f5 d5 - c5 f5 - g#5 . | b5 c6 f5 a5 b5 - a5 - | f5 b5 - c6 a5 - g#5 . | g5 - d5 f5 b4 - g#4 - | c5 a4 - b4 a4 - d5 . | c5 a4 d4 f4 e4 - a4 - | d5 g#5 - c6 a5 - g#5 . | f5 - c5 e5 a4 - f4 - | g#4 f4 - a4 b4 - g#4 . | e4 f4 b4 f5 g#5 - f5 -' },
  b2: { bpm: 176, ch: 'Em Em C B Em Am B B C D Em Em Am B Em B', bass: 'r5r5r5r5', dr: 'kskskskk',
    mel: 'b4 a4 d#5 . b4 c5 d#5 . | e5 d#5 . c5 g5 . c5 - | e5 c5 a4 . e5 c5 a4 . | f#4 e4 c4 d#4 f#4 g4 e4 - | e4 d#4 a4 . e4 f#4 g4 . | a4 g4 . e4 a4 . d#4 - | d#4 c4 f#4 . b4 c5 a4 . | d#5 g5 a5 c6 f#5 e5 c5 - | g4 a4 d#4 . c4 d#4 e4 . | d4 e4 . f#4 a4 . e4 - | g4 e4 d#4 . e4 f#4 g4 . | b4 a4 b4 e5 b4 c5 e5 - | c5 d#5 a4 . e4 f#4 g4 . | d#4 e4 . f#4 b4 . g4 - | e4 f#4 e4 . e4 f#4 d#4 . | f#4 d#4 c4 c4 d#4 c4 e4 -' },
  b4: { bpm: 156, ch: 'Gm Gm Eb D Gm Cm D D Eb F Gm Gm Cm D Gm D', bass: 'rr.rr.r5', dr: 'k.ksk.ks',
    mel: 'd4 . c4 f#4 d4 - g4 . | a#4 - d#5 - a#4 c5 d5 . | a#4 . g4 a4 d#4 - c4 . | d4 c4 d4 c4 . d4 d#4 - | g4 . f#4 c5 g4 - c5 . | d#5 - a5 - d#5 f#5 g5 . | a5 . c6 g5 a5 - g5 . | f#5 a#5 f#5 c5 . d5 g5 - | d#5 . g5 f#5 a#5 - f#5 . | c5 - d#5 - f5 c5 a#4 . | g4 . f#4 g4 d4 - c4 . | a#4 f#4 g4 c4 . d4 d#4 - | d#4 . g4 f#4 c5 - g4 . | d4 - f#4 - a4 f#4 d#4 . | d4 . g4 a4 g4 - c5 . | a4 a#4 d#4 a4 . a#4 f#4 -' },
  b6: { bpm: 168, ch: 'Bm Bm G A Bm Em A A G A Bm Bm Em A Bm A', bass: 'r5rr5rr5', dr: 'khskkhsk',
    mel: 'f#4 . g4 . d4 c#4 d4 f#4 | d4 c#4 . d4 . g4 c#5 . | d5 . g5 . d5 f#5 g5 c#6 | c#5 b4 a#4 f#4 - c#4 - . | d4 . e4 . d4 c#4 d4 f#4 | e4 d4 . e4 . a#4 e5 . | a5 . b5 . a5 e5 f#5 b4 | a4 d4 c#4 d4 - f#4 - . | g4 . e4 . d4 g4 d4 e4 | c#4 e4 . d4 . e4 d4 . | f#4 . g4 . d5 b4 a#4 e4 | b4 c#5 b4 a#4 - b4 - . | e5 . d5 . b4 e5 b4 c#5 | a4 c#5 . b4 . c#5 b4 . | d5 . b4 . f#4 e4 d4 c#4 | c#4 d4 e4 f#4 - e4 - .' },
  b7: { bpm: 162, ch: 'F F Dm C F Bb C C Dm Bb F C Bb C F C', bass: 'r.5r.5r5', dr: 'khshkhsk',
    mel: 'a5 g5 . c5 a4 . d4 - | a4 - g4 c4 . f4 g4 . | d4 c4 . d4 f4 . a#4 - | g4 c5 e5 a#5 e5 - a#5 g5 | a5 g5 . c5 a4 . d4 - | a#4 - g4 c4 . f4 g4 . | e4 f4 . g4 e4 . c4 - | g4 a4 g4 a4 e4 - f4 g4 | a4 f4 . g4 f4 . a#4 - | f4 - d4 c4 . d4 c4 . | c4 d4 . c4 c4 . d4 - | c5 d5 e5 c5 g5 - f5 a#5 | f5 c5 . d5 a#4 . e5 - | c5 - a#4 g4 . a4 g4 . | c5 g4 . f4 a4 . d5 - | c5 e5 a#4 g4 e4 - f4 d4' },
  b8: { bpm: 154, ch: 'Dm A Dm A Bb Gm A A Dm C Bb A Gm A Dm A', bass: 'r5r5rr55', dr: 'k.s.kks.',
    mel: 'f5 - a#4 e5 - f5 g5 - | e5 a#5 . c#6 - a#5 - . | f5 - a#4 e4 - f4 d4 - | a4 a#4 c#5 f5 . c#5 a4 d5 | f5 - a#4 e5 - f5 g5 - | d5 g5 . a5 - a#5 - . | a5 - a#5 c#6 - g5 d5 - | c#5 g5 f5 d5 . e5 d5 e5 | d5 - c#5 a4 - f4 g4 - | c4 c#4 . d4 - g4 - . | d4 - g4 f4 - c#4 d4 - | c#5 d5 g4 a#4 . e5 d5 c#5 | a#4 - g4 d4 - c#4 d4 - | c#4 d4 . c#4 - g4 - . | d4 - c#4 d4 - c#4 d4 - | e4 a#4 e5 a#5 . g5 f5 c#5' },
  b9: { bpm: 184, ch: 'Em C D Em Em C B B Am D G C Am B Em B', bass: 'r5r5rrrr', dr: 'kskskssk',
    mel: 'b4 e4 g4 - e4 f#4 - g4 | c4 - c4 c4 e4 - c4 . | f#4 e4 c4 - d4 c4 - f#4 | e4 g4 e4 a4 g4 a4 d#4 c4 | e4 c4 e4 - e4 f#4 - g4 | c4 - c4 c4 e4 - c4 . | b4 e4 d#4 - d#4 c4 - c4 | d#4 e4 d#4 a4 b4 d#5 e5 g5 | c5 d#5 c5 - a4 e4 - g4 | d4 - c4 e4 f#4 - g4 . | b4 g4 e4 - d4 f#4 - d#4 | c5 a4 e4 c4 e4 a4 d#4 c4 | c4 d#4 c4 - c4 c4 - e4 | d#4 - c4 e4 f#4 - g4 . | b4 c5 e5 - g5 a5 - g5 | b4 a4 e4 g4 f#4 c4 c4 c4' },
  mb: { bpm: 160, ch: 'Am E Am E Dm Am E E F E Am G F E Am E', bass: 'rr5rrr5r', dr: 'khskkhsh',
    mel: 'e4 c4 . d4 . c4 - . | . d4 e4 d4 . c4 f4 . | c4 d4 . e4 . f4 - . | e4 - d4 c4 e4 g#4 - . | f4 c4 . d4 . c4 - . | . d4 e4 d4 . c4 f4 . | g#4 d4 . c4 . d4 - . | e4 - c4 d4 e4 f4 - . | c4 e4 . c4 . f4 - . | . b4 c5 f5 . g#5 e5 . | a5 b5 . a5 . b5 - . | g5 - d5 e5 b4 d5 - . | a4 c5 . f4 . b4 - . | . f5 g#5 c6 . b5 g#5 . | e5 d5 . f5 . c5 - . | e5 - a5 f5 g#5 c6 - .' },
  mb2: { bpm: 148, ch: 'Cm Cm Ab G Cm Fm G G Ab Bb Cm Ab Fm G Cm G', bass: 'r.rr.r5r', dr: 'k.kss.kh',
    mel: 'd#5 - . c5 d#5 . f5 . | g5 c5 - d#5 . f5 a#5 . | g#5 - . d#5 g#5 . f#5 . | d5 . c5 f#5 b4 - f4 - | g4 - . f4 g4 . a#4 . | c5 f#4 - a#4 . c5 f#5 . | b4 - . c5 d5 . c5 . | g5 . f5 a#5 g5 - d#5 - | g#5 - . f#5 g#5 . d#5 . | a#4 d#5 - c5 . g4 a#4 . | g4 - . c5 g4 . f4 . | g#4 . d#5 c5 d#5 - f5 - | c6 - . a#5 c6 . g5 . | d5 f#5 - d#5 . a#4 c5 . | d#5 - . c5 d#5 . c5 . | g4 . c4 c4 d4 - c4 -' },
  f1: { bpm: 170, ch: 'Dm Dm Bb A Dm Gm A A Bb C Dm Dm Gm A Dm A', bass: 'rrrrrr55', dr: 'kkskkkss',
    mel: 'f5 - d5 g4 a4 - c#5 g4 | a4 a#4 e4 - f4 a4 g4 - | f4 - c#4 g4 a#4 - e4 d4 | e4 d4 c#4 d4 c#4 d4 e4 - | f4 - d4 c#4 d4 - f4 c#4 | g4 a4 d4 - g4 a#4 g4 - | a4 - g4 f4 a4 - g4 d4 | e4 d4 e4 d4 c#4 g4 f4 - | d4 - f4 a4 a#4 - g4 a#4 | c5 f4 a4 - e5 a#4 f4 - | d4 - f4 c#4 f4 - d4 e4 | f4 g4 d4 g4 d4 c#4 d4 - | d4 - f4 a4 a#4 - g4 a#4 | c#5 g4 a#4 - e5 a#4 f4 - | d4 - c#4 d4 f4 - g4 f4 | a4 a#4 c#5 g5 e5 g5 d5 -' },
  f2: { bpm: 180, ch: 'Cm Ab Fm G Cm Ab G G Fm Cm G Cm Ab Fm G G', bass: 'rrr5rrr5', dr: 'kskkkskk',
    mel: 'g4 c4 d4 c4 - d4 c4 . | g#4 - b4 - g#4 b4 g#4 c5 | f5 b5 c6 b5 - g#5 f5 . | b5 c6 b5 c6 b5 g#5 f5 d#5 | c5 f4 c4 d4 - c4 d4 . | g#4 - b4 - g#4 b4 g#4 c5 | d5 g#4 b4 g4 - d#4 g4 . | b4 c5 d#5 f5 b5 c6 b5 g#5 | f5 c5 g#4 b4 - f5 g5 . | c5 - b4 - d#5 g#4 f4 d#4 | d4 c4 d4 f4 - g4 c5 . | d#5 f5 d#5 f5 d#5 c5 d5 c5 | g#4 d#4 c4 d4 - g#4 b4 . | f4 - d#4 - g#4 d4 c4 d4 | d4 d#4 c4 d4 - f4 g4 . | d4 g#4 b4 c5 g4 b4 g#4 d#4' },
  f3: { bpm: 188, ch: 'Em F Em B C Am B B Em G F B C Am B B', bass: 'r5rrr5rr', dr: 'ksksksks',
    mel: 'b5 c6 - b5 g5 a5 - b5 | c5 a4 b4 e5 c5 - f#4 - | g4 c5 - d#5 g5 c6 - b5 | d#5 a4 g4 b4 f#4 e4 c4 e4 | c5 f#5 - g5 e5 f#5 - g5 | e5 d#5 e5 a5 e5 - a4 - | d#5 b4 - c5 f#4 c5 - d#5 | f#5 e5 a4 b4 f#4 d#4 g4 e4 | g4 e4 - c4 e4 d#4 - c4 | d4 c4 c4 c4 g4 - e4 - | a4 g4 - e4 f4 c4 - f#4 | b4 a4 d#5 e5 b4 c5 f#4 g4 | c5 a4 - d#4 c4 c4 - c4 | e4 c4 c4 c4 e4 - d#4 - | d#5 c5 - e5 b4 g4 - e4 | d#4 a4 g4 e4 d#4 c4 d#4 c4' }
};
for (const k in SONGS) { const s = SONGS[k]; s.m = s.mel.replace(/\|/g, ' ').trim().split(/\s+/); s.c = s.ch.split(' '); s.len = s.c.length * 8; if (s.m.length !== s.len) throw new Error('zenehossz ' + k + ' ' + s.m.length); }
A.SONGS = SONGS;
function init() {
  if (ac) return;
  const C = G.AudioContext || G.webkitAudioContext; if (!C) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  ac = new C(); A.ctx = ac; master = ac.createDynamicsCompressor(); master.connect(ac.destination);
  mg = ac.createGain(); sg = ac.createGain(); mg.gain.value = A.mv * .042; sg.gain.value = A.sv * .075; mg.connect(master); sg.connect(master);
  const pw = d => { const n = 24, r = new Float32Array(n), i = new Float32Array(n); for (let k = 1; k < n; k++) r[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * d); return ac.createPeriodicWave(r, i); }; p25 = pw(.25); p12 = pw(.125);
  nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) { if (i % 3 === 0) v = Math.random() * 2 - 1; d[i] = v; }
  timer = setInterval(tick, 50);
}
function osc(w, f0, f1, t, d, v, out) {
  const o = ac.createOscillator(), g = ac.createGain(); if (w === 'p25') o.setPeriodicWave(p25); else if (w === 'p12') o.setPeriodicWave(p12); else o.type = w;
  o.frequency.setValueAtTime(f0, t); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
  g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + d * .6); g.gain.linearRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02);
}
function noise(t, d, v, f, out, ty) { const s = ac.createBufferSource(), g = ac.createGain(), b = ac.createBiquadFilter(); s.buffer = nb; s.loop = true; b.type = ty || 'lowpass'; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random() * .5); s.stop(t + d); }
function tick() {
  if (!song || !ac || ac.state !== 'running') return;
  if (nt < ac.currentTime) nt = ac.currentTime + .05;
  while (nt < ac.currentTime + .22) {
    const s = song, e = 30 / (s.bpm * (A.rate || 1)), i = step % s.len, bar = i >> 3, k = i & 7, c = CH[s.c[bar]], tk = s.m[i];
    if (A.music) {
      if (tk !== '.' && tk !== '-') { let l = 1; while (s.m[i + l] === '-' && l < 8) l++; const f = freq(midi(tk)); osc('p25', f, f, nt, e * l * .92, .3, mg); A.notes++; }
      const b = s.bass[k]; if (b !== '.') { const f = freq(36 + (b === '5' ? c[2] - (c[2] > 11 ? 12 : 0) : c[0])); osc('triangle', f, f, nt, e * .85, .55, mg); }
      const af = freq(60 + c[k % 3] - (c[0] > 6 ? 12 : 0)); osc('p12', af, af, nt, e * .4, .11, mg);
      const dr = s.dr[k]; if (dr === 'k') osc('triangle', 150, 40, nt, .1, .7, mg); else if (dr === 's') noise(nt, .11, .32, 5000, mg); else if (dr === 'h') noise(nt, .035, .14, 8000, mg, 'highpass');
    }
    step++; nt += e;
  }
}
const seq = (w, ns, d, v, g) => ns.forEach((n, i) => { if (n) osc(w, freq(midi(n)), 0, ac.currentTime + i * d, d * (g || .95), v, sg); });
const FX = {
  jump: t => osc('p25', 260, 620, t, .16, .3, sg),
  item: t => { osc('square', 988, 0, t, .05, .22, sg); osc('square', 1319, 0, t + .05, .12, .22, sg); },
  gold: () => seq('square', ['e5', 'g5', 'b5', 'e6', 'g6', 'b6'], .06, .25),
  heart: () => seq('triangle', ['c5', 'e5', 'g5', 'c6', 'g5', 'c6'], .07, .6),
  hurt: t => { osc('sawtooth', 420, 90, t, .28, .35, sg); noise(t, .15, .3, 2500, sg); },
  kill: t => { osc('square', 700, 160, t, .14, .3, sg); noise(t, .1, .3, 3000, sg); osc('square', 900, 1300, t + .1, .07, .18, sg); },
  bump: t => osc('square', 180, 90, t, .1, .35, sg),
  land: t => noise(t, .05, .12, 900, sg),
  spring: t => { osc('triangle', 160, 900, t, .3, .6, sg); osc('triangle', 220, 1100, t + .05, .25, .3, sg); },
  cp: () => seq('p25', ['g5', 'c6', 'e6', 'g6'], .08, .28),
  secret: () => seq('p12', ['b4', 'd#5', 'f#5', 'b5', 'a#5', 'b5'], .08, .4),
  win: () => { seq('square', ['g4', 'c5', 'e5', 'g5', 'c6', 'e6', 'g6', '', 'e6', 'g6', 'c7'], .11, .28); seq('triangle', ['c3', '', 'g3', '', 'c4', '', 'g3', '', 'c3', 'g3', 'c4'], .11, .6); },
  die: () => seq('p25', ['b4', 'f5', '', 'f5', 'e5', 'd5', 'c5', 'g4', '', 'e4', 'c4'], .1, .32),
  over: () => { seq('p25', ['c5', '', 'g4', '', 'e4', '', 'a4', 'b4', 'a4', 'ab4', 'bb4', 'ab4', 'g4', 'f4', 'g4'], .13, .32); seq('triangle', ['c3', '', '', '', 'c3', '', 'f3', '', '', 'db3', '', '', 'c3'], .13, .6); },
  splash: t => { noise(t, .4, .45, 1400, sg); osc('sine', 300, 70, t, .3, .4, sg); },
  fall: t => osc('p25', 700, 80, t, .5, .3, sg),
  crack: t => noise(t, .08, .25, 2200, sg), crumble: t => noise(t, .25, .35, 900, sg),
  squeak: t => { osc('square', 1700, 2300, t, .06, .12, sg); osc('square', 2100, 1600, t + .07, .06, .12, sg); },
  shoot: t => osc('p12', 520, 240, t, .1, .25, sg), puff: t => noise(t, .1, .15, 1800, sg),
  roar: t => { osc('sawtooth', 110, 60, t, .5, .45, sg); osc('sawtooth', 117, 55, t, .5, .35, sg); noise(t, .4, .2, 700, sg); },
  quake: t => { noise(t, .35, .55, 300, sg); osc('triangle', 90, 35, t, .3, .8, sg); },
  bossjump: t => osc('triangle', 90, 300, t, .25, .6, sg),
  bosshit: t => { osc('square', 300, 80, t, .25, .4, sg); osc('square', 1200, 400, t, .12, .25, sg); noise(t, .2, .35, 3000, sg); },
  bosskill: () => { for (let i = 0; i < 7; i++) noise(ac.currentTime + i * .12, .2, .45, 500 + i * 350, sg); seq('square', ['', '', '', '', '', '', '', 'c5', 'e5', 'g5', 'c6', 'e6', 'c6', 'e6', 'g6'], .1, .28); },
  boss: () => { seq('sawtooth', ['e3', 'f3', 'e3', 'f3', 'e3', '', 'e3'], .11, .35); },
  /* ellenőr-belépők: mindegyiknek saját szignál */
  boss_ia: () => { seq('p12', ['c6', 'e6', 'c6', 'e6', 'g5', '', 'g5'], .1, .35); noise(ac.currentTime + .75, .35, .3, 6000, sg, 'highpass'); },
  boss_in: () => { seq('square', ['e3', 'e3', 'g3', 'e3', 'bb3', 'a3', 'e3'], .12, .35); osc('square', 1568, 0, ac.currentTime + .9, .08, .25, sg); osc('square', 2093, 0, ac.currentTime + .98, .3, .25, sg); },
  boss_it: t => { for (let i = 0; i < 3; i++) { osc('p25', 600, 900, t + i * .32, .16, .32, sg); osc('p25', 900, 600, t + .16 + i * .32, .16, .32, sg); } },
  boss_im: () => { seq('p25', ['g4', '', 'g4', 'g4', 'eb4', '', 'd4', 'c4'], .11, .38); for (let i = 0; i < 4; i++) noise(ac.currentTime + .9 + i * .07, .05, .3, 4000, sg); },
  warn: t => { osc('square', 880, 0, t, .06, .2, sg); osc('square', 880, 0, t + .1, .06, .2, sg); },
  s_csepp: t => { noise(t, .09, .3, 7000, sg, 'highpass'); osc('sine', 1400, 700, t, .06, .2, sg); },
  s_nyugta: t => { noise(t, .07, .3, 3500, sg); osc('square', 1500, 1900, t, .05, .15, sg); },
  s_iv: t => { noise(t, .12, .22, 5200, sg, 'bandpass'); osc('triangle', 500, 900, t, .08, .3, sg); },
  foam: t => noise(t, .12, .16, 5000, sg, 'highpass'),
  kgep: t => { osc('square', 2093, 0, t, .05, .25, sg); osc('square', 1568, 0, t + .05, .2, .25, sg); noise(t, .2, .4, 700, sg); },
  cough: t => { noise(t, .06, .35, 1100, sg); noise(t + .1, .09, .3, 900, sg); },
  clank: t => { osc('square', 1900, 1800, t, .05, .25, sg); osc('square', 1300, 1250, t + .03, .12, .22, sg); },
  scrub: t => noise(t, .05, .16, 3800, sg, 'bandpass'),
  taskok: () => seq('square', ['c6', 'g6', 'c7'], .055, .24),
  open: () => seq('p25', ['c5', 'c5', 'c5', 'f5', 'a5', 'c6'], .07, .32),
  task: () => seq('p12', ['a5', 'e5', 'a5'], .08, .3),
  bad: t => { osc('sawtooth', 330, 311, t, .16, .4, sg); osc('sawtooth', 262, 247, t + .17, .16, .4, sg); osc('sawtooth', 185, 82, t + .34, .5, .45, sg); osc('square', 92, 60, t + .34, .5, .35, sg); noise(t, .12, .35, 1200, sg); },
  good: () => seq('square', ['c5', 'e5', 'g5', 'c6', '', 'g5', 'c6', 'e6'], .07, .28),
  /* 3.0: fegyverek, ellenfelek, telefonok */
  w0: t => { osc('square', 700, 380, t, .06, .16, sg); }, w1: t => osc('square', 1300, 900, t, .025, .13, sg), w2: t => { osc('triangle', 200, 60, t, .18, .8, sg); noise(t, .12, .4, 900, sg); }, w3: t => osc('sine', 260, 520, t, .14, .4, sg), w4: t => noise(t, .2, .3, 4200, sg, 'highpass'), w5: t => { noise(t, .07, .2, 2600, sg, 'bandpass'); osc('sine', 900, 500, t, .05, .12, sg); }, w6: t => { for (let i = 0; i < 3; i++) osc('triangle', 420, 620, t + i * .06, .05, .35, sg); }, w7: () => seq('square', ['c6', 'e6', 'g6', 'c7'], .045, .26),
  tala: t => osc('square', 240, 150, t, .035, .15, sg), krit: t => { osc('square', 1400, 700, t, .08, .22, sg); osc('triangle', 200, 80, t, .1, .5, sg); }, boom: t => { noise(t, .4, .6, 700, sg); osc('triangle', 120, 30, t, .4, .9, sg); }, splat: t => noise(t, .05, .14, 1600, sg), sw: t => { osc('square', 500, 0, t, .03, .18, sg); osc('square', 750, 0, t + .04, .04, .18, sg); }, wep: () => seq('p25', ['g5', 'b5', 'd6', 'g6'], .05, .28), energia: () => seq('triangle', ['e5', 'a5', 'c#6'], .05, .5),
  roham: t => { noise(t, .5, .5, 2400, sg); osc('sawtooth', 100, 700, t, .35, .35, sg); }, multi: () => seq('square', ['c5', 'c6', 'e5', 'e6', 'g5', 'g6', 'c6', 'c7'], .05, .26), nope: t => osc('square', 160, 130, t, .1, .25, sg), pajzs: t => { osc('sine', 900, 1400, t, .14, .4, sg); osc('sine', 1350, 2000, t, .12, .2, sg); },
  csorges: t => { for (let i = 0; i < 2; i++) for (let k = 0; k < 6; k++) osc('square', k % 2 ? 1175 : 1480, 0, t + i * .42 + k * .045, .042, .2, sg); }, pling: t => { osc('sine', 1318, 0, t, .09, .4, sg); osc('sine', 1760, 0, t + .08, .2, .4, sg); }, gepel: t => { for (let i = 0; i < 4; i++) noise(t + i * .09, .025, .25, 5000, sg, 'highpass'); }, reply: () => seq('sine', ['e6', 'a6'], .06, .4), kassza: t => { osc('square', 2093, 0, t, .05, .2, sg); osc('square', 2637, 0, t + .06, .12, .2, sg); }, sutoo: t => { for (let i = 0; i < 3; i++) osc('square', 1046, 0, t + i * .16, .09, .2, sg); }, kave: t => { noise(t, .5, .25, 3200, sg, 'bandpass'); osc('triangle', 70, 90, t, .4, .4, sg); }, kattan: t => { noise(t, .04, .5, 6000, sg, 'highpass'); noise(t + .09, .05, .4, 3000, sg); }, fokusz: t => osc('sine', 1800, 0, t, .03, .2, sg),
  duda: t => { osc('sawtooth', 392, 0, t, .22, .25, sg); osc('sawtooth', 494, 0, t, .22, .25, sg); }, burukk: t => { osc('sine', 330, 260, t, .12, .4, sg); osc('sine', 300, 380, t + .13, .12, .4, sg); }, csorr: t => { for (let i = 0; i < 4; i++) osc('square', 2200 + i * 240, 0, t + i * .03, .025, .1, sg); }, hangos: t => { osc('p25', 523, 0, t, .15, .25, sg); osc('p25', 415, 0, t + .16, .25, .25, sg); }, zizz: t => { osc('sawtooth', 90, 95, t, .18, .35, sg); noise(t, .1, .2, 6000, sg, 'highpass'); }, vijj: t => { osc('square', 1500, 2100, t, .1, .14, sg); osc('square', 1900, 1300, t + .12, .16, .14, sg); }, csengo: t => { osc('sine', 2400, 0, t, .1, .3, sg); osc('sine', 2400, 0, t + .14, .2, .3, sg); }, zumm: t => osc('sawtooth', 640, 590, t, .25, .07, sg), glitch: t => { for (let i = 0; i < 6; i++) osc('square', 200 + Math.random() * 1800, 0, t + i * .025, .022, .18, sg); }, tik: t => osc('square', 1900, 0, t, .02, .22, sg), lopas: t => osc('p25', 900, 250, t, .3, .3, sg), hot: t => noise(t, .2, .12, 7000, sg, 'highpass'), poff: t => noise(t, .16, .3, 1200, sg),
  heal: () => seq('triangle', ['c5', 'd#5', 'f#5', 'a5'], .07, .5), questok: () => seq('square', ['g5', 'g5', 'c6', 'e6', 'g6'], .07, .27), questbad: () => seq('sawtooth', ['e4', 'd#4', 'd4', 'c#4'], .13, .3), locked: () => seq('square', ['c5', 'c5'], .1, .25), nagy: t => { osc('triangle', 60, 40, t, .6, 1, sg); noise(t, .3, .5, 400, sg); }, vill: t => { noise(t, .7, .7, 1600, sg); osc('triangle', 80, 28, t, .6, .8, sg); }, fakewin: () => seq('square', ['c5', 'e5', 'g5', 'c6', 'g5', 'c6', 'e6', 'g6', 'e6', 'g6', 'c7', 'g6', 'c7'], .13, .3), karc: t => { osc('sawtooth', 900, 60, t, .5, .4, sg); noise(t, .3, .4, 3000, sg); }, rang: () => { seq('square', ['c5', 'f5', 'a5', 'c6', 'f6', '', 'c6', 'f6'], .1, .3); seq('triangle', ['f3', '', 'c4', '', 'f4'], .16, .6); }, ach: () => seq('p25', ['a5', 'c#6', 'e6', 'a6'], .07, .3), combo: t => osc('square', 880, 1320, t, .05, .16, sg), note: t => osc('sine', [523, 587, 659, 784][Math.floor(Math.random() * 4)], 0, t, .12, .2, sg), csoszi: t => noise(t, .12, .2, 1500, sg),
  ui: t => osc('square', 660, 0, t, .05, .2, sg), uiok: t => { osc('square', 660, 0, t, .05, .22, sg); osc('square', 990, 0, t + .05, .08, .22, sg); }
};
FX.bonus = FX.heart; FX.respawn = FX.cp;
let last = {};
A.FX = FX;
A.unlock = () => { init(); if (ac && ac.state !== 'running') ac.resume().catch(() => {}); };
A.play = n => { A.count[n] = (A.count[n] || 0) + 1; if (!ac || !A.sfx || ac.state !== 'running' || !FX[n]) return; const t = ac.currentTime; if (last[n] && t - last[n] < .04) return; last[n] = t; FX[n](t); };
A.song = n => { if (n === sname) return; sname = n; A.cur = n; song = SONGS[n] || null; step = 0; if (ac) nt = ac.currentTime + .08; };
A.set = (m, s) => { A.mv = m; A.sv = s; A.music = m > 0; A.sfx = s > 0; if (ac) { mg.gain.value = m * .042; sg.gain.value = s * .075; } };
A.rate = 1;
A.hide = h => { if (!ac) return; if (h) ac.suspend(); else ac.resume().catch(() => {}); };
G.Snd = A;
})(window);
