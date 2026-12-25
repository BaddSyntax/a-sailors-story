/* Finds parts of an aircraft that hang in the air: the drawn model is cut into small cells, and every group of cells that does not touch the rest is printed.
 *   node tools/looseair.mjs id [id ...] | k/n (the k-th of n shares)   [--state flying|parked|folded]
 *   --roots  looks instead for wings, tailplanes and fins whose innermost rib does not reach into the body: prints the share of the rib that is out in the air and the widest gap to the skin
 * prints the cells of each piece and its place: x metres aft of the foremost point, y to port, z above the datum, and the gap to the rest. */
import { PLANES } from '../src/sim/planedefs.ts';
import { plane } from '../src/render/planes.ts';
import { ROOTS } from '../src/render/planes_base.ts';
const arg = process.argv.slice(2), ri = arg.indexOf('--roots'), roots = ri >= 0 && !!arg.splice(ri, 1), si = arg.indexOf('--state'), state = si < 0 ? 'flying' : arg.splice(si, 2)[1], [k, n] = (arg[0] ?? '').split('/').map(Number), every = Object.keys(PLANES), ids = n ? every.filter((_, i) => i % n === k) : arg;
/* From points on the rib a line goes in towards the centre line (down for fins). If it meets a skin from outside, the point is in the air by that distance; if it meets nothing, or only something far off, the wing passes over or under the body and the distance up or down to it counts. */
function shoot(p, d, tri, n, skip) {
  let best = 1e9, face = 0;
  for (let i = 0; i < tri.length; i += 9) { if (skip.some(([a, b]) => i >= a && i < b)) continue; const A = tri, e1 = [A[i + 3] - A[i], A[i + 4] - A[i + 1], A[i + 5] - A[i + 2]], e2 = [A[i + 6] - A[i], A[i + 7] - A[i + 1], A[i + 8] - A[i + 2]], P = [d[1] * e2[2] - d[2] * e2[1], d[2] * e2[0] - d[0] * e2[2], d[0] * e2[1] - d[1] * e2[0]], det = e1[0] * P[0] + e1[1] * P[1] + e1[2] * P[2]; if (Math.abs(det) < 1e-9) continue;
    const T = [p[0] - A[i], p[1] - A[i + 1], p[2] - A[i + 2]], u = (T[0] * P[0] + T[1] * P[1] + T[2] * P[2]) / det; if (u < 0 || u > 1) continue; const Q = [T[1] * e1[2] - T[2] * e1[1], T[2] * e1[0] - T[0] * e1[2], T[0] * e1[1] - T[1] * e1[0]], v = (d[0] * Q[0] + d[1] * Q[1] + d[2] * Q[2]) / det; if (v < 0 || u + v > 1) continue; const t = (e2[0] * Q[0] + e2[1] * Q[1] + e2[2] * Q[2]) / det; if (t < 1e-4 || t > best) continue; best = t; face = n[i] * d[0] + n[i + 1] * d[1] + n[i + 2] * d[2]; }
  return best > 1e8 ? 9 : face < 0 ? best : 0;
}
function rib(q, g, skip) {
  let out = 0, n = 0, worst = 0, at = 0; const fin = Math.abs(q.up[1]) > 0.7, s = Math.sign(q.a[1]) || 1;
  for (const f of [0.12, 0.25, 0.4, 0.55, 0.7, 0.85]) for (const h of f > 0.6 ? [0] : [0.35, -0.25]) {
    const p = [0, 1, 2].map((i) => q.a[i] + (q.b[i] - q.a[i]) * f + q.up[i] * q.t * 0.5 * h); let gap = shoot(p, fin ? [0, 0, q.down ? 1 : -1] : [0, -s, 0], g.p, g.n, skip);
    if (gap > 0.7) gap = Math.min(gap, ...(fin ? [[0, 1, 0], [0, -1, 0]] : [[0, 0, 1], [0, 0, -1]]).map((d) => Math.max(0, shoot(p, d, g.p, g.n, skip) - q.t * 0.5))); n++; if (gap > 0.05) { out++; if (gap > worst) { worst = gap; at = p[0]; } } }
  return { out: out / n, worst, at, fin };
}
function rooted(id) {
  ROOTS.log = []; const g = plane(id, state), log = ROOTS.log.filter((q) => q.g === g || (q.to <= g.p.length && Math.abs(g.p[q.from] - q.g.p[q.from]) < 1e-6)); ROOTS.log = null; let x9 = -1e9; for (let i = 0; i < g.p.length; i += 3) x9 = Math.max(x9, g.p[i]);
  const bad = []; for (const q of log) { if (q.a[1] < (Math.abs(q.up[1]) > 0.7 ? -0.01 : 0.06)) continue; const skip = log.filter((v) => v === q || (Math.abs(v.a[0] - q.a[0]) < 0.01 && Math.abs(v.a[1] + q.a[1]) < 0.01 && Math.abs(v.a[2] - q.a[2]) < 0.01)).map((v) => [v.from, v.to]); let z = 0; for (let i = q.from + 2; i < q.to; i += 3) z = Math.abs(g.p[i] - q.a[2]) > Math.abs(z) ? g.p[i] - q.a[2] : z; q.down = z < 0; const r = rib(q, g, skip); if (r.out > 0.15 && r.worst > 0.09 && !(r.fin && r.worst > 0.7)) bad.push(`${r.fin ? 'fin' : 'wing'} x${(x9 - q.a[0]).toFixed(1)}..${(x9 - q.b[0]).toFixed(1)} y${q.a[1].toFixed(2)} z${q.a[2].toFixed(2)} out ${Math.round(r.out * 100)}% gap ${r.worst > 8 ? 'free' : r.worst.toFixed(2)} at x${(x9 - r.at).toFixed(1)}`); }
  if (bad.length) console.log(id + ': ' + bad.join(' | '));
}
for (const id of ids) {
  if (roots) { rooted(id); continue; }
  const g = plane(id, state), L = PLANES[id].len, Q = Math.max(0.05, Math.min(0.1, L / 300)), V = new Map(), pts = [];
  const add = (p, ox, oy, oz) => { for (let i = 0; i < p.length; i += 9) { const t = [0, 3, 6].map((j) => [p[i + j] + ox, p[i + j + 1] + oy, p[i + j + 2] + oz]), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), s = Math.max(1, Math.ceil(Math.max(d(t[0], t[1]), d(t[1], t[2]), d(t[0], t[2])) / (Q * 0.8))); for (let u = 0; u <= s; u++) for (let v = 0; v <= s - u; v++) { const w = s - u - v, q = [0, 1, 2].map((c) => Math.round((t[0][c] * w + t[1][c] * u + t[2][c] * v) / s / Q)); const key = ((q[0] + 1000) * 2000 + q[1] + 1000) * 1000 + q[2] + 500; V.set(key, 0); } } };
  add(g.p, 0, 0, 0); for (const m of g.movers ?? []) add(m.g.p, m.x, m.y, m.z);
  let x9 = -1e9; const un = (q) => { const z = q % 1000, r = (q - z) / 1000, y = r % 2000; return [(r - y) / 2000 - 1000, y - 1000, z - 500]; }; for (const q of V.keys()) x9 = Math.max(x9, un(q)[0] * Q);
  const nb = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) if (a || b || c) nb.push((a * 2000 + b) * 1000 + c);
  const comps = []; for (const s of V.keys()) { if (V.get(s)) continue; const st = [s], l = []; V.set(s, 1); while (st.length) { const q = st.pop(); l.push(q); for (const d of nb) if (V.get(q + d) === 0) { V.set(q + d, 1); st.push(q + d); } } comps.push(l); }
  comps.sort((a, b) => b.length - a.length); const bad = [];
  for (const c of comps.slice(1)) { if (c.length < 4) continue; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], me = new Set(c); for (const q of c) un(q).forEach((v, i) => { lo[i] = Math.min(lo[i], v * Q); hi[i] = Math.max(hi[i], v * Q); });
    if (hi[1] < -0.2) continue; let gap = 99; find: for (let r = 2; r < 12; r++) for (const q of c) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (const e of Math.max(Math.abs(a), Math.abs(b)) === r ? Array.from({ length: 2 * r + 1 }, (_, i) => i - r) : [-r, r]) { const z = q + (a * 2000 + b) * 1000 + e; if (V.has(z) && !me.has(z)) { gap = r * Q; break find; } }
    bad.push(`${c.length}@x${(x9 - hi[0]).toFixed(1)}..${(x9 - lo[0]).toFixed(1)} y${lo[1].toFixed(1)}..${hi[1].toFixed(1)} z${lo[2].toFixed(1)}..${hi[2].toFixed(1)} gap ${gap > 90 ? 'far' : gap.toFixed(2)}`); }
  if (bad.length) console.log(id + ': ' + bad.slice(0, 7).join(' | ') + (bad.length > 7 ? ` +${bad.length - 7}` : ''));
}
