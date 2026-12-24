/* Finds parts of a ship that hang in the air: pieces of the drawn hull that touch nothing which leads back to it.
 *   node tools/loose.mjs id [id ...] | all [nation]      prints size and place of every loose piece, metres from amidships, port, height */
import { SHIPS } from '../src/sim/ships.ts';
import { buildHull } from '../src/render/hulls.ts';
const arg = process.argv.slice(2), ids = arg[0] === 'all' ? Object.keys(SHIPS).filter((k) => !arg[1] || SHIPS[k].nation === arg[1]) : arg, C = 0.3; let sum = 0;
for (const id of ids) {
  const h = buildHull(SHIPS[id]), P = [h.geo.p]; for (const s of h.spins) { const q = s.g.p, o = new Array(q.length); for (let i = 0; i < q.length; i += 3) { o[i] = s.x + q[i]; o[i + 1] = s.y + q[i + 1]; o[i + 2] = s.z + q[i + 2]; } if (q.length) P.push(o); }
  const cell = new Map(), up = [], root = (a) => { while (up[a] !== a) a = up[a] = up[up[a]]; return a; }, join = (a, b) => { a = root(a); b = root(b); if (a !== b) up[b] = a; }, box = []; let n = 0;
  for (const p of P) for (let i = 0; i < p.length; i += 9) {
    const t = n++; up.push(t); const a = [p[i], p[i + 1], p[i + 2]], u = [p[i + 3] - a[0], p[i + 4] - a[1], p[i + 5] - a[2]], v = [p[i + 6] - a[0], p[i + 7] - a[1], p[i + 8] - a[2]];
    box.push([0, 1, 2].flatMap((k) => [Math.min(p[i + k], p[i + 3 + k], p[i + 6 + k]), Math.max(p[i + k], p[i + 3 + k], p[i + 6 + k])]));
    const mu = Math.max(1, Math.ceil(Math.hypot(...u) / (C * 0.8))), mv = Math.max(1, Math.ceil(Math.hypot(...v) / (C * 0.8)));
    for (let j = 0; j <= mu; j++) { const e = Math.max(1, Math.ceil(mv * (1 - j / mu))); for (let k = 0; k <= e; k++) { const s = j / mu, r = (k / e) * (1 - s), x = Math.floor((a[0] + u[0] * s + v[0] * r) / C) + 1024, y = Math.floor((a[1] + u[1] * s + v[1] * r) / C) + 512, z = Math.floor((a[2] + u[2] * s + v[2] * r) / C) + 128, key = (x * 1024 + y) * 1024 + z, w = cell.get(key); if (w === undefined) cell.set(key, t); else join(w, t); } }
  }
  for (const [key, t] of cell) for (const d of [1, 1024, 1025, 1023, 1048576, 1048577, 1048575, 1049600, 1049601, 1049599, 1047552, 1047553, 1047551]) { const w = cell.get(key + d); if (w !== undefined) join(w, t); }
  const g = new Map(); for (let t = 0; t < n; t++) { const r = root(t), b = box[t], q = g.get(r); if (!q) g.set(r, [...b, 1]); else { for (let k = 0; k < 6; k += 2) { q[k] = Math.min(q[k], b[k]); q[k + 1] = Math.max(q[k + 1], b[k + 1]); } q[6]++; } }
  const l = [...g.values()].sort((a, b) => b[6] - a[6]).slice(1).filter((q) => Math.max(q[1] - q[0], q[3] - q[2], q[5] - q[4]) > 0.25); if (l.length) { sum += l.length; console.log(`${id}: ${l.length}`); for (const q of l.slice(0, 14)) console.log(`   ${[0, 2, 4].map((k) => (q[k + 1] - q[k]).toFixed(1)).join(' x ')} m at ${((q[0] + q[1]) / 2).toFixed(1)}, ${((q[2] + q[3]) / 2).toFixed(1)}, ${((q[4] + q[5]) / 2).toFixed(1)}  (${(((q[0] + q[1]) / 2 / SHIPS[id].L + 0.5) * 100).toFixed(1)}%)`); }
}
console.log(`${ids.length} ships, ${sum} loose pieces`);
