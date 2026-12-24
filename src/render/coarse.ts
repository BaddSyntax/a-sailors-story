import { Geo } from './geo.ts';

/** The same shape with corners closer than `d` metres run together, for a mount seen from so far that they share a pixel. */
export function coarse(g: Geo, d = 0.11): Geo {
  const out = new Geo(), p = g.p, sum = new Map<string, [number, number, number, number]>(), key = (i: number) => Math.round(p[i] / d) + ',' + Math.round(p[i + 1] / d) + ',' + Math.round(p[i + 2] / d), ks: string[] = [], seen = new Set<string>();
  for (let i = 0; i < p.length; i += 3) { const k = key(i), s = sum.get(k); ks.push(k); if (s) { s[0] += p[i]; s[1] += p[i + 1]; s[2] += p[i + 2]; s[3]++; } else sum.set(k, [p[i], p[i + 1], p[i + 2], 1]); }
  for (let t = 0; t < ks.length; t += 3) {
    const a = ks[t], b = ks[t + 1], c = ks[t + 2]; if (a === b || b === c || a === c) continue;
    const id = [a, b, c].sort().join(' ') + (g.n[t * 3] > 0.3 ? 'x' : '') + (g.n[t * 3 + 2] > 0.3 ? 'z' : ''); if (seen.has(id)) continue; seen.add(id);
    for (let i = t; i < t + 3; i++) { const s = sum.get(ks[i])!; out.p.push(s[0] / s[3], s[1] / s[3], s[2] / s[3]); for (let j = 0; j < 3; j++) { out.n.push(g.n[i * 3 + j]); out.c.push(g.c[i * 3 + j]); } out.k.push(g.k[i]); }
  }
  return out;
}

/** A gun barrel, round its own axis, as a four-sided bar in steps of `d` metres. Round ones stand on an edge; a box launcher keeps its flat top and sides. */
export function coarseBarrel(g: Geo, d = 0.7): Geo {
  const out = new Geo(), p = g.p; if (p.length / 9 < 60) return g; let x0 = 1e9, x1 = -1e9; for (let i = 0; i < p.length; i += 3) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); }
  const N = Math.max(2, Math.min(6, Math.round((x1 - x0) / d))), w = (x1 - x0) / N, b = Array.from({ length: N }, () => ({ y0: 1e9, y1: -1e9, z0: 1e9, z1: -1e9, c: [0, 0, 0] as [number, number, number], a: 0, e: 0, k: 0 }));
  // Brass is the rounds in the clip, unless the whole gun is painted ochre.
  const brass = (t: number) => g.c[t] > g.c[t + 2] * 2.2; let gold = 0; for (let t = 0; t < p.length; t += 9) if (brass(t)) gold++; const clip = gold < p.length / 9 * 0.4;
  let flat = 0, all = 0; for (let t = 0; t < p.length; t += 9) { const Y = g.n[t + 1], Z = g.n[t + 2], q = Math.hypot(Y, Z); if (q < 0.5) continue; const u = [3, 4, 5].map((k) => p[t + k] - p[t + k - 3]), v = [6, 7, 8].map((k) => p[t + k] - p[t + k - 6]), a = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]); all += a; if (Math.max(Math.abs(Y), Math.abs(Z)) > 0.985 * q) flat += a; } const boxy = flat > all * 0.6;
  for (let t = 0; t < p.length; t += 9) {
    if (clip && brass(t)) continue;
    const X = [p[t], p[t + 3], p[t + 6]], lo = Math.min(...X), hi = Math.max(...X), i0 = Math.max(0, Math.floor((lo - x0) / w + 0.02)), i1 = Math.min(N - 1, Math.ceil((hi - x0) / w - 0.02) - 1);
    for (let i = i0; i <= Math.max(i0, i1); i++) { const q = b[Math.min(i, N - 1)], a = Math.min(hi, x0 + (i + 1) * w) - Math.max(lo, x0 + i * w) + 0.01; if (a < w * 0.3 && q.a > 0) continue; for (let j = 0; j < 9; j += 3) { q.y0 = Math.min(q.y0, p[t + j + 1]); q.y1 = Math.max(q.y1, p[t + j + 1]); q.z0 = Math.min(q.z0, p[t + j + 2]); q.z1 = Math.max(q.z1, p[t + j + 2]); } const e = a * (Math.hypot(p[t + 1] - p[t + 4], p[t + 2] - p[t + 5]) + Math.hypot(p[t + 4] - p[t + 7], p[t + 5] - p[t + 8]) + 1e-4); for (let j = 0; j < 3; j++) q.c[j] += g.c[t + j] * e; q.e += e; q.a += a; if (a > w * 0.3) q.k = g.k[t / 3]; }
  }
  b.forEach((q, i) => {
    if (!q.a) return; const c = q.c.map((v) => v / q.e) as [number, number, number], A = x0 + i * w, B = A + w, y = (q.y0 + q.y1) / 2, z = (q.z0 + q.z1) / 2, h = (q.y1 - q.y0) / 2, v = (q.z1 - q.z0) / 2, r = boxy ? [[h, -v], [h, v], [-h, v], [-h, -v]] : [[h, 0], [0, v], [-h, 0], [0, -v]];
    for (let k = 0; k < 4; k++) { const [a, e] = r[k], [f, m] = r[(k + 1) % 4]; out.quad([A, y + a, z + e], [A, y + f, z + m], [B, y + f, z + m], [B, y + a, z + e], c, q.k); }
    if (i === N - 1 || i === 0) { const X = i ? B : A, s = i ? 1 : -1; const [P, Q, S, T] = r; out.quad([X, y + P[0], z + P[1]], [X, y + (s > 0 ? Q : T)[0], z + (s > 0 ? Q : T)[1]], [X, y + S[0], z + S[1]], [X, y + (s > 0 ? T : Q)[0], z + (s > 0 ? T : Q)[1]], c, q.k); }
  });
  return out;
}

/** What moves on a mount, seen from far off: a gun barrel as a bar, but missiles on their arms, box launchers and rocket racks with their own outline, fins and colours. */
export function farBarrel(g: Geo, gun: boolean): Geo {
  if (gun) { if (g.p.length / 9 < 420) return coarseBarrel(g); const c = coarse(g); return c.p.length / 9 > 150 ? c : coarseBarrel(g); }
  // A slim missile falls flat when its corners are pulled 11 cm; a big one keeps its shape.
  const fine = coarse(g, 0.045), n = fine.p.length / 9; if (n < 1000) return fine; const c = coarse(g, 0.08); return c.p.length < fine.p.length ? c : fine;
}
