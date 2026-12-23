/* Az utolsó pékség 3 – helyszínépítő: dobozok, hengerek, táblák egy hálóba */
'use strict';
const szn = c => typeof c === 'string' ? [parseInt(c.slice(0, 2), 16) / 255, parseInt(c.slice(2, 4), 16) / 255, parseInt(c.slice(4, 6), 16) / 255] : c;
class Geo {
  constructor() { this.d = []; this.i = []; this.M = null; this.o = null; }
  v(p, n, c, ao, u, v, m) { if (this.M) { p = add(Q.rot(this.M.q, p), this.M.t); n = Q.rot(this.M.q, n); } if (this.o) p = add(p, this.o); this.d.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], ao, u, v, m); return this.d.length / 13 - 1; }
  /* négyszög: a,b,c,d az óramutatóval ellentétesen kívülről nézve; uv: [u0,v0,u1,v1] */
  q(a, b, c, d, s, m = 0, uv = [0, 0, 1, 1], ao = [1, 1, 1, 1], n) { s = szn(s); n = n || nr(cross(sub(b, a), sub(d, a))); const k = this.v(a, n, s, ao[0], uv[0], uv[1], m); this.v(b, n, s, ao[1], uv[2], uv[1], m); this.v(c, n, s, ao[2], uv[2], uv[3], m); this.v(d, n, s, ao[3], uv[0], uv[3], m); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); return this; }
  /* doboz: középpont, méret; r: letört él */
  b(x, y, z, w, h, l, s, m = 0, ao = 1, r = 0) { w /= 2; h /= 2; l /= 2; s = szn(s); const F = [[[1, 0, 0], [0, 0, -1], [0, 1, 0], w, l, h], [[-1, 0, 0], [0, 0, 1], [0, 1, 0], w, l, h], [[0, 1, 0], [1, 0, 0], [0, 0, -1], h, w, l], [[0, -1, 0], [1, 0, 0], [0, 0, 1], h, w, l], [[0, 0, 1], [1, 0, 0], [0, 1, 0], l, w, h], [[0, 0, -1], [-1, 0, 0], [0, 1, 0], l, w, h]]; r = r || min(.012, min(w, h, l) * .3);
    const P = (n, a, b, A, B, C) => [x + n[0] * A + a[0] * B + b[0] * C, y + n[1] * A + a[1] * B + b[1] * C, z + n[2] * A + a[2] * B + b[2] * C];
    for (const [n, a, b, A, B, C] of F) { const g = n[1] < 0 ? .5 : 1, lo = (n[1] === 0 ? .72 : 1) * ao * g, hi = ao * g; const B2 = B - r, C2 = C - r, p = [P(n, a, b, A, -B2, -C2), P(n, a, b, A, B2, -C2), P(n, a, b, A, B2, C2), P(n, a, b, A, -B2, C2)], o = [P(n, a, b, A - r, -B, -C2), P(n, a, b, A - r, B, -C2), P(n, a, b, A - r, B, C2), P(n, a, b, A - r, -B, C2)], k = p.map((q, i) => this.v(q, n, s, i < 2 ? lo : hi, i === 1 || i === 2 ? 1 : 0, i > 1 ? 1 : 0, m)); this.i.push(k[0], k[1], k[2], k[0], k[2], k[3]);
      const e = (i, j, dir, sg) => { const nn = nr(add(n, mul(dir, sg))), S = mul(dir, sg * r); const q0 = p[i], q1 = p[j], r0 = sub(add(q0, S), mul(n, r)), r1 = sub(add(q1, S), mul(n, r)); const a0 = this.v(q0, nn, s, hi, 0, 0, m), a1 = this.v(q1, nn, s, hi, 0, 0, m), a2 = this.v(r1, nn, s, hi, 0, 0, m), a3 = this.v(r0, nn, s, hi, 0, 0, m); this.i.push(a1, a0, a3, a1, a3, a2); }; e(1, 2, a, 1); e(3, 0, a, -1); e(2, 3, b, 1); e(0, 1, b, -1); }
    return this; }
  /* henger y mentén (a→b tetszőleges tengely) */
  c(a, b, ra, rb, s, m = 0, N = 14, ao = 1, sap = 1) { s = szn(s); const y = nr(sub(b, a)), t = abs(y[1]) < .9 ? [0, 1, 0] : [1, 0, 0], x = nr(cross(t, y)), z = cross(x, y), h = ln(sub(b, a)), sl = (ra - rb) / h; const R = []; for (let i = 0; i <= N; i++) { const u = i / N * 2 * PI, n = add(mul(x, cos(u)), mul(z, sin(u))), nn = nr(add(n, mul(y, sl))); R.push([this.v(add(a, mul(n, ra)), nn, s, ao * .8, i / N, 0, m), this.v(add(b, mul(n, rb)), nn, s, ao, i / N, 1, m)]); } for (let i = 0; i < N; i++) this.i.push(R[i][0], R[i][1], R[i + 1][1], R[i][0], R[i + 1][1], R[i + 1][0]);
    if (sap) for (const [p, r, n, w] of [[b, rb, y, 1], [a, ra, mul(y, -1), 0]]) { if (r <= .001) continue; const o = this.v(p, n, s, ao, .5, .5, m), K = []; for (let i = 0; i <= N; i++) { const u = i / N * 2 * PI; K.push(this.v(add(p, mul(add(mul(x, cos(u)), mul(z, sin(u))), r)), n, s, ao, .5, .5, m)); } for (let i = 0; i < N; i++) w ? this.i.push(o, K[i + 1], K[i]) : this.i.push(o, K[i], K[i + 1]); } return this; }
  /* gömb/ellipszoid */
  g(c, r, s, m = 0, N = 10, ao = 1) { s = szn(s); const R = typeof r === 'number' ? [r, r, r] : r, K = []; for (let j = 0; j <= N; j++) { const t = j / N * PI, L = []; for (let i = 0; i <= N * 2; i++) { const u = i / N * PI, n = [sin(t) * cos(u), cos(t), sin(t) * sin(u)]; L.push(this.v([c[0] + n[0] * R[0], c[1] + n[1] * R[1], c[2] + n[2] * R[2]], nr([n[0] / R[0], n[1] / R[1], n[2] / R[2]]), s, ao * (.7 + .3 * (n[1] * .5 + .5)), i / N / 2, 1 - j / N, m)); } K.push(L); } for (let j = 0; j < N; j++) for (let i = 0; i < N * 2; i++) this.i.push(K[j][i], K[j][i + 1], K[j + 1][i + 1], K[j][i], K[j + 1][i + 1], K[j + 1][i]); return this; }
  /* kép az atlaszból egy lapra: bal-alsó sarok, vízszintes és függőleges vektor */
  k(p, a, b, uv, m = 6, s = [1, 1, 1]) { return this.q(p, add(p, a), add(add(p, a), b), add(p, b), s, m, uv); }
  kesz(M, N = 1) { const h = M.halo(this.d, this.i, N); if (N === 1) { h.d.set(M4.id(), 0); h.d.set([1, 1, 1, 0], 16); h.k = 1; } return h; }
}
/* példány beállítása */
const peld = (h, i, m, c = [1, 1, 1, 0]) => { h.d.set(m, i * 20); h.d.set(c, i * 20 + 16); h.friss = 1; if (i >= h.k) h.k = i + 1; };
