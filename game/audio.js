/* Eredeti 8 bites zene és hangeffektek – minden hangot a böngésző állít elő, nincs hangfájl. */
(function (G) {
'use strict';
let ac, mg, sg, master, nb, p25, p12, timer, song = null, sname = '', step = 0, nt = 0;
const A = { music: true, sfx: true, count: {}, notes: 0 };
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
    mel: 'c5 - . c5 eb5 - g5 - | f#5 g5 f#5 . eb5 - c5 . | ab5 - . ab5 g5 - eb5 - | d5 eb5 d5 . b4 - g4 . | c5 - . c5 eb5 - g5 - | c6 b5 c6 . g5 - eb5 . | f5 - ab5 - c6 - ab5 - | g5 f5 d5 b4 g4 - . . | c6 - ab5 - eb5 ab5 c6 eb6 | d6 - bb5 - g5 - . . | c6 bb5 ab5 g5 f5 - ab5 - | g5 - eb5 - c5 - . . | eb6 - c6 - ab5 - c6 - | ab5 f5 ab5 c6 f6 - c6 - | b5 . d6 . g6 - d6 - | b5 g5 d5 b4 g5 - . .' }
};
for (const k in SONGS) { const s = SONGS[k]; s.m = s.mel.replace(/\|/g, ' ').trim().split(/\s+/); s.c = s.ch.split(' '); s.len = s.c.length * 8; if (s.m.length !== s.len) throw new Error('zenehossz ' + k + ' ' + s.m.length); }
A.SONGS = SONGS;
function init() {
  if (ac) return;
  const C = G.AudioContext || G.webkitAudioContext; if (!C) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  ac = new C(); A.ctx = ac; master = ac.createDynamicsCompressor(); master.connect(ac.destination);
  mg = ac.createGain(); sg = ac.createGain(); mg.gain.value = A.music ? .34 : 0; sg.gain.value = A.sfx ? .6 : 0; mg.connect(master); sg.connect(master);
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
    const s = song, e = 30 / s.bpm, i = step % s.len, bar = i >> 3, k = i & 7, c = CH[s.c[bar]], tk = s.m[i];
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
  ui: t => osc('square', 660, 0, t, .05, .2, sg), uiok: t => { osc('square', 660, 0, t, .05, .22, sg); osc('square', 990, 0, t + .05, .08, .22, sg); }
};
FX.bonus = FX.heart; FX.respawn = FX.cp;
let last = {};
A.FX = FX;
A.unlock = () => { init(); if (ac && ac.state !== 'running') ac.resume().catch(() => {}); };
A.play = n => { A.count[n] = (A.count[n] || 0) + 1; if (!ac || !A.sfx || ac.state !== 'running' || !FX[n]) return; const t = ac.currentTime; if (last[n] && t - last[n] < .04) return; last[n] = t; FX[n](t); };
A.song = n => { if (n === sname) return; sname = n; A.cur = n; song = SONGS[n] || null; step = 0; if (ac) nt = ac.currentTime + .08; };
A.set = (m, s) => { A.music = m; A.sfx = s; if (ac) { mg.gain.value = m ? .34 : 0; sg.gain.value = s ? .6 : 0; } };
A.hide = h => { if (!ac) return; if (h) ac.suspend(); else ac.resume().catch(() => {}); };
G.Snd = A;
})(window);
