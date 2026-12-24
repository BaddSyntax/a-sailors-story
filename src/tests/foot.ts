/* Prints the deck footprints in src/sim/footprint.ts from the aircraft models: node src/tests/foot.ts */
import { plane } from '../render/planes.ts';
import { rotors } from '../render/planes_helo.ts';
import { PLANES } from '../sim/planedefs.ts';
import { AIRWINGS } from '../sim/footprint.ts';
export const N = 6;
export function measure(id: string, st: 'parked' | 'folded'): number[] {
  const p = plane(id, st).p, v: [number, number][] = []; for (let i = 0; i < p.length; i += 3) v.push([p[i], Math.abs(p[i + 1])]);
  if (st === 'parked' && PLANES[id].kind === 'helo') { for (const m of [...rotors(id).slice(0, 1), ...plane(id, 'run').movers.filter((q) => q.axis === 'z' && q.r > 3)]) { const r = m.g.p, x = m.x, y0 = Math.abs(m.y ?? 0); let R = 0; for (let i = 0; i < r.length; i += 3) R = Math.max(R, Math.hypot(r[i], r[i + 1])); for (let a = 0; a < 6.283; a += 0.05) for (let q = 0; q <= 1; q += 0.1) v.push([x + Math.cos(a) * R * q, y0 + Math.abs(Math.sin(a) * R * q)]); } }
  const a = Math.min(...v.map((q) => q[0])), b = Math.max(...v.map((q) => q[0])), w = Array(N).fill(0.4) as number[];
  // Triangles can span several slices, so each edge is walked.
  for (let i = 0; i + 2 < v.length; i += 3) for (const [q, r] of [[0, 1], [1, 2], [2, 0]]) for (let t = 0; t <= 1; t += 0.05) { const x = v[i + q][0] + (v[i + r][0] - v[i + q][0]) * t, y = v[i + q][1] + (v[i + r][1] - v[i + q][1]) * t, k = Math.min(N - 1, Math.floor(((x - a) / (b - a)) * N)); w[k] = Math.max(w[k], y); }
  return [a, b, ...w].map((q) => Math.round(q * 100) / 100);
}
if (process.argv[1]?.endsWith('foot.ts')) for (const id of AIRWINGS) console.log(`  ${id}: [${JSON.stringify(measure(id, 'folded'))}, ${JSON.stringify(measure(id, 'parked'))}],`.replace(/,(?=\S)/g, ', '));
