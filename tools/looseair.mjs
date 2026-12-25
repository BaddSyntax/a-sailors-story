/* Finds parts of an aircraft that hang in the air: the drawn model is cut into small cells, and every group of cells that does not touch the rest is printed.
 *   node tools/looseair.mjs id [id ...] | k/n (the k-th of n shares)   [--state flying|parked|folded]
 * prints the cells of each piece and its place: x metres aft of the foremost point, y to port, z above the datum, and the gap to the rest. */
import { PLANES } from '../src/sim/planedefs.ts';
import { plane } from '../src/render/planes.ts';
const arg = process.argv.slice(2), si = arg.indexOf('--state'), state = si < 0 ? 'flying' : arg.splice(si, 2)[1], [k, n] = (arg[0] ?? '').split('/').map(Number), every = Object.keys(PLANES), ids = n ? every.filter((_, i) => i % n === k) : arg;
for (const id of ids) {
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
