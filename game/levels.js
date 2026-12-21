/* A hat pálya. Egységek: csempe (16 px). dx = a szakasz elejétől, up = a talaj fölött. */
(function (G) {
'use strict';
const B = G.Core.Builder;
function l1() { const b = B('falu');
  b.g(20, 3).d('shelf', -9).d('tree', 0).d('bush', 6).c(9, 1, 4).d('wheat', 14).q(16, 4, 'kenyer');
  b.g(14, 3).e('mouse', 9).c(3, 1, 3).p(6, 3, 4).c(6, 4, 4, 'pogacsa').d('bush', 11);
  b.g(10, 4).d('tree', 3).c(2, 1, 3, 'bagett', 2).e('mouse', 7);
  b.gap(3).g(16, 3).arc(-3, 3, 3).q(5, 4).q(6, 4, 'heart').q(7, 4).e('mouse', 11).d('wheat', 1).d('bush', 13);
  b.gap(3).g(12, 3).arc(-3, 3, 3).spr(4).p(6, 7, 5).c(6, 8, 4, 'csiga').gold(10, 8).d('tree', 8).e('flour', 10);
  b.g(10, 5).c(3, 1, 4).d('bush', 1).cp(6);
  b.gap(4).p(-3, 0, 2).g(18, 3).c(-3, 4, 2, 'kenyer').e('mouse', 6).e('mouse', 10).p(8, 3, 3).p(12, 6, 3).gold(13, 7).c(8, 4, 3).d('wheat', 3);
  b.g(14, 3).s(5, 3, 7, 3).fake(5, 2, 4, 2).gold(8, 1).c(6, 4, 4, 'bagett').d('sacks', 1);
  b.gap(4).g(14, 4).mp(-3, 1, 2, 'x', 1, 260).e('dough', 11).c(2, 1, 3).p(5, 3, 3).c(5, 4, 3, 'pogacsa');
  b.g(8, 3).cp(4).c(1, 1, 3, 'bagett').insp('ia');
  b.g(24, 3).d('tree', 1).c(4, 1, 5).d('bush', 6).d('oven', 20).end(13);
  return b.build(); }
function l2() { const b = B('mezo');
  b.g(16, 3).d('wheat', 1).d('wheat', 5).d('wheat', 9).c(8, 1, 4, 'pogacsa').e('mouse', 13);
  b.g(12, 5).c(1, 1, 3).e('flour', 8).d('wheat', 10).p(4, 3, 3).c(4, 4, 3, 'kenyer');
  b.gap(3).g(6, 4).arc(-3, 3, 3).e('mouse', 4).gap(4).p(-3, 1, 2).g(14, 3).c(-3, 5, 2, 'csiga').e('dough', 12).d('wheat', 2).q(5, 4, 'bagett').hid(6, 4, 'heart').q(7, 4, 'bagett');
  b.g(12, 3).spk(4, 2).arc(3, 2, 4).e('mouse', 10).p(8, 3, 4).p(4, 6, 3).gold(5, 7).d('tree', 0);
  b.gap(5).mp(-4, 0, 3, 'x', 2, 240).c(-3, 3, 2).g(12, 4).e('evil', 5, 5).c(3, 1, 4).d('wheat', 6);
  b.g(6, 4).cp(3).insp('im');
  b.g(10, 6).e('flour', 6).spr(1).p(3, 7, 4).c(3, 8, 3, 'csiga').gold(6, 8);
  b.gap(4).cr(-4, 0, 4).c(-4, 1, 4).g(12, 4).e('dough', 9).e('mouse', 5).c(2, 3, 4, 'bagett').d('wheat', 1);
  b.g(14, 3).s(3, 3, 8, 3).fake(3, 2, 5, 2).gold(7, 1).c(4, 1, 2, 'kenyer').e('evil', 9, 6);
  b.gap(4).mp(-3, 1, 2, 'y', 3, 220).g(14, 4).c(3, 1, 4).heart(8, 1).cp(5).d('wheat', 10);
  b.g(20, 4).boss('bm', 20); b.g(20, 4).d('wheat', 0).c(2, 1, 5, 'csiga').d('tree', 16).end(11);
  return b.build(); }
function l3() { const b = B('malom');
  b.g(14, 4).d('tree', 0).d('sacks', 4).c(7, 1, 4);
  b.gap(4).p(-3, 0, 2).c(-3, 1, 2).g(6, 4).e('mouse', 4).gap(5).mp(-4, 0, 3, 'x', 2, 230).c(-4, 3, 3).g(10, 4).e('flour', 6).q(3, 4, 'kenyer').q(4, 4).d('bush', 7);
  b.gap(6).mp(-5, 0, 2, 'y', 3, 200).mp(-2, 0, 2, 'y', 3, 200, .5).c(-5, 4, 2).c(-2, 4, 2).g(8, 5).e('muffin', 5).c(2, 1, 2, 'bagett');
  b.gap(4).cr(-4, 0, 4).c(-4, 1, 4, 'pogacsa').g(12, 3).e('mouse', 5).e('mouse', 9).spr(2).p(4, 7, 3).gold(5, 8).cp(10).d('tree', 7);
  b.gap(8).mp(-7, 1, 3, 'x', 2, 260).mp(-3, 1, 3, 'x', 2, 260, .5).e('evil', -4, 5, { r: 26 }).c(-7, 4, 3).g(10, 4).pin(3, 1, 4, 190).c(3, 3, 5, 'bagett').heart(9, 1);
  b.g(8, 7).s(0, -1, 5, 2).fake(0, -1, 0, 0).c(2, 1, 4).e('flour', 6).hid(4, 4, 'csiga').p(1, 6, 3).gold(2, 7);
  b.g(7, 5).cp(4).insp('in');
  b.gap(5).p(-4, 0, 1).p(-2, -1, 1).c(-4, 1, 1, 'csiga').c(-2, 0, 1, 'csiga').g(12, 4).e('dough', 10).e('muffin', 7).p(3, 3, 3).c(3, 4, 3);
  b.gap(9).mp(-8, 0, 2, 'x', 2, 220).cr(-5, 1, 2).mp(-2, 1, 2, 'y', 3, 200).c(-5, 3, 2, 'kenyer').g(14, 4).cp(2).s(5, 3, 7, 3).fake(5, 2, 4, 2).gold(8, 1).e('evil', 8, 6);
  b.gap(4).mp(-3, 1, 2, 'x', 1, 200).g(10, 3).spk(4, 3).arc(3, 2, 5).e('mouse', 8);
  b.g(22, 3).d('sacks', 1).c(3, 1, 5).d('tree', 17).end(11);
  return b.build(); }
function l4() { const b = B('pince', 1);
  b.g(14, 3).d('shelf', 2).d('sacks', 7).d('lamp', 6, 10).c(8, 1, 4).e('mouse', 12);
  b.g(10, 4).e('flour', 5).pin(3, 1, 0, 200).q(7, 4, 'kenyer').d('lamp', 5, 9);
  b.g(14, 3).s(4, 6, 6, 3).c(4, 1, 6, 'bagett').e('muffin', 11).d('shelf', 0).d('lamp', 2, 10).p(1, 3, 2).c(5, 7, 4, 'csiga').gold(8, 7);
  b.gap(4).cr(-4, 0, 4).g(6, 4).e('dough', 4).gap(4).mp(-3, 0, 2, 'y', 3, 200).g(12, 3).spk(3, 2).spk(7, 2).c(5, 1, 2, 'kenyer').arc(2, 3, 4).e('evil', 10, 5, { r: 20 }).d('lamp', 6, 10);
  b.g(10, 5).cp(2).c(3, 1, 3).e('flour', 7).d('shelf', 4).q(5, 4, 'heart');
  b.g(16, 3).s(3, 3, 10, 3).fake(3, 2, 6, 2).gold(8, 1).c(4, 1, 3).e('mouse', 7, 4).e('mouse', 11, 4).c(5, 4, 5, 'pogacsa').d('lamp', 14, 10);
  b.gap(6).mp(-5, 1, 2, 'x', 2, 200).cr(-2, 2, 1).g(10, 5).pin(2, 1, 5, 170).c(3, 3, 4, 'bagett').spr(8).p(4, 7, 3).c(4, 8, 2, 'csiga').gold(6, 8);
  b.g(6, 4).cp(3).insp('it');
  b.gap(5).p(-4, 0, 1).p(-2, 1, 1).g(14, 3).e('muffin', 6).e('muffin', 12).p(3, 3, 3).c(3, 4, 3).e('dough', 9).d('lamp', 1, 10).d('sacks', 9);
  b.gap(4).cr(-4, 1, 4).g(12, 3).cp(4).heart(8, 1).c(5, 1, 2, 'kenyer').d('shelf', 1).d('lamp', 9, 10);
  b.g(20, 3).boss('bd', 20).p(3, 3, 3).p(14, 3, 3).d('lamp', 5, 10).d('lamp', 14, 10); b.g(20, 3).c(2, 1, 5, 'csiga').end(11);
  return b.build(); }
function l5() { const b = B('teto');
  b.g(12, 5).c(6, 1, 4).d('bush', 2);
  b.gap(3, 0).g(8, 6).e('mouse', 5).c(2, 1, 3).gap(4, 0).g(6, 4).e('flour', 4).gap(4, 0).p(-3, 1, 2).c(-3, 2, 2, 'kenyer').g(10, 6).e('dough', 8).q(4, 4, 'csiga').hid(5, 4).c(2, 1, 3);
  b.gap(7, 0).mp(-6, 0, 2, 'x', 2, 200).mp(-3, 1, 2, 'y', 3, 190).e('evil', -4, 5, { r: 24 }).g(9, 6).c(2, 1, 3, 'bagett').e('muffin', 6).cp(1);
  b.gap(5, 0).cr(-5, 0, 5).c(-5, 1, 5, 'pogacsa').e('evil', -3, 5, { r: 30 }).g(8, 4).spr(5).p(6, 7, 2).c(6, 8, 1, 'csiga').gold(7, 8).p(9, 7, 3).c(9, 8, 3);
  b.g(6, 4).cp(3).insp('ia', 2);
  b.gap(5, 0).p(-4, 1, 1).p(-2, 2, 1).g(12, 6).pin(2, 1, 6, 160).c(3, 3, 5).e('mouse', 10).heart(11, 1);
  b.gap(8, 0).mp(-7, 1, 2, 'y', 4, 210).cr(-4, 2, 1).mp(-2, 2, 2, 'y', 4, 210, .5).c(-4, 4, 1, 'csiga').g(10, 5).cp(3).e('flour', 7).p(5, 3, 3).p(1, 6, 3).gold(2, 7);
  b.gap(4, 0).g(14, 4).s(3, 3, 8, 3).fake(3, 2, 5, 2).gold(6, 1).e('muffin', 9, 4).e('dough', 13);
  b.gap(9, 0).mp(-8, 0, 2, 'x', 2, 180).p(-5, 1, 1).mp(-3, 1, 2, 'x', 2, 180, .5).e('evil', -5, 6, { r: 40 }).c(-5, 2, 1, 'kenyer').g(10, 5).spk(3, 2).e('mouse', 8).c(5, 1, 3, 'bagett');
  b.gap(5, 0).cr(-4, 1, 1).cr(-2, 1, 1).g(8, 6).e('evil', 3, 5).c(2, 1, 4);
  b.g(7, 5).cp(4).heart(2, 1).insp('in', 2);
  b.gap(4, 0).g(22, 4).c(3, 1, 5, 'csiga').d('bush', 18).end(11);
  return b.build(); }
function l6() { const b = B('kemence', 1);
  b.g(12, 4).d('oven', 2).c(6, 1, 4).d('lamp', 7, 9);
  b.g(12, 4).jet(3, 170).jet(8, 170, 85).c(5, 1, 2, 'bagett').c(10, 1, 2).e('mouse', 11);
  b.gap(4).cr(-4, 0, 4).c(-4, 1, 4).g(8, 4).e('muffin', 5).gap(6).mp(-5, 0, 2, 'x', 2, 190).mp(-2, 1, 2, 'y', 3, 190).g(10, 5).e('dough', 8).jet(4, 160).q(6, 4, 'heart').c(1, 1, 3);
  b.g(14, 3).s(4, 5, 7, 2).jet(6, 150).jet(9, 150, 75).c(4, 1, 7, 'pogacsa').p(1, 3, 2).c(5, 6, 4, 'csiga').gold(9, 6).e('flour', 12);
  b.gap(5).p(-4, 1, 1).p(-2, 2, 1).c(-4, 2, 1).c(-2, 3, 1).g(10, 6).cp(2).pin(3, 1, 5, 150).c(4, 3, 4, 'bagett');
  b.gap(8).mp(-7, 0, 2, 'x', 2, 180).cr(-4, 0, 2).mp(-2, 0, 2, 'y', 3, 170).e('evil', -4, 5, { r: 34 }).g(12, 5).e('mouse', 5).e('mouse', 8).spr(3).p(5, 7, 3).c(5, 8, 2, 'csiga').gold(7, 8).jet(10, 160);
  b.g(14, 3).s(3, 3, 9, 3).fake(3, 2, 6, 2).gold(7, 1).c(4, 1, 2, 'kenyer').e('muffin', 10, 4).e('flour', 6, 4);
  b.g(6, 4).cp(3).insp('it', 2);
  b.gap(9).cr(-9, 1, 3).mp(-6, 1, 2, 'y', 3, 180).cr(-3, 1, 3).e('evil', -5, 6, { r: 36 }).c(-9, 2, 3).g(10, 4).spk(3, 2).jet(7, 150).c(5, 1, 2, 'kenyer').e('dough', 9);
  b.gap(4).p(-3, 1, 2).g(12, 4).cp(4).heart(7, 1).c(8, 1, 3, 'bagett').d('oven', 1);
  b.g(22, 4).boss('bb', 22).p(3, 3, 3).p(16, 3, 3); b.g(22, 4).c(2, 1, 6, 'csiga').d('oven', 17).end(11);
  return b.build(); }
G.LEVELS = [
  { n: 'LIPÓTI FŐTÉR', s: 'AZ ELSŐ KEMENCE', f: l1 }, { n: 'BÚZAMEZŐ', s: 'FŐELLENSÉG: EGÉRKIRÁLY', f: l2 }, { n: 'SZIGETKÖZI MALOM', s: 'VIGYÁZZ, MÉLY A VÍZ!', f: l3 },
  { n: 'LISZTES PINCE', s: 'FŐELLENSÉG: ÓRIÁSGOMBÓC', f: l4 }, { n: 'ÉJSZAKAI HÁZTETŐK', s: 'NE NÉZZ LE!', f: l5 }, { n: 'TŰZKEMENCE VÁR', s: 'FŐELLENSÉG: KIÉGETT KENYÉRKIRÁLY', f: l6 }];
})(typeof window !== 'undefined' ? window : globalThis);
