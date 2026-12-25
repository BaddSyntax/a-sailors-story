/* Paint on decks that has no deck under it. Used by deckmarks.test.ts; by hand: node src/tests/markcheck.ts [ship ...] */
import { SHIPS } from '../sim/ships.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { buildHull } from '../render/hulls.ts';
import { K } from '../render/geo.ts';

export interface Loose { x: number; y: number; z: number; /** what lies below there, NaN for the sea */ under: number }
/** Points of white or yellow deck paint further than a hand above the plating, or beyond the edge of it. */
export function loose(c: ShipClass): Loose[] {
  const g = buildHull(c).geo, p = g.p, col = g.c, k = g.k, N = p.length / 9, marks: number[] = [], out: Loose[] = [], cell = (v: number) => Math.floor(v / 3), bins = new Map<number, number[]>(), key = (a: number, b: number) => a * 4096 + b;
  const paint = (i: number) => { const j = i * 9, r = col[j], v = col[j + 1], b = col[j + 2]; if (k[i * 3] !== K.CANVAS || Math.abs(p[j + 2] - p[j + 5]) > 0.12 || Math.abs(p[j + 2] - p[j + 8]) > 0.12) return false; const area = Math.abs((p[j + 3] - p[j]) * (p[j + 7] - p[j + 1]) - (p[j + 6] - p[j]) * (p[j + 4] - p[j + 1])) / 2; return area > 0.004 && r > 0.4 && v > 0.3 && (b > 0.35 || (b < 0.12 && r > v)); };
  // The top of a raft, a canister or a flag is white and level too: whatever hangs together with a face that stands up is a thing, not paint.
  const at = (q: number) => `${p[q].toFixed(2)} ${p[q + 1].toFixed(2)} ${p[q + 2].toFixed(2)}`, solid = new Set<string>(); for (let i = 0; i < N; i++) { const j = i * 9; if (k[i * 3] !== K.CANVAS || Math.max(p[j + 2], p[j + 5], p[j + 8]) - Math.min(p[j + 2], p[j + 5], p[j + 8]) < 0.03) continue; for (const q of [0, 3, 6]) solid.add(at(j + q)); }
  for (let i = 0; i < N; i++) if (paint(i) && ![0, 3, 6].some((q) => solid.has(at(i * 9 + q)))) marks.push(i); if (!marks.length) return out;
  const spots: [number, number, number][] = []; for (const i of marks) { const j = i * 9, m = [0, 1, 2].map((q) => (p[j + q] + p[j + 3 + q] + p[j + 6 + q]) / 3); for (const q of [0, 3, 6]) spots.push([p[j + q] + (m[0] - p[j + q]) * 0.02, p[j + q + 1] + (m[1] - p[j + q + 1]) * 0.02, p[j + q + 2]]); spots.push([m[0], m[1], m[2]]); }
  for (const [x, y] of spots) bins.set(key(cell(x), cell(y)), []); const isMark = new Set(marks);
  for (let i = 0; i < N; i++) { if (isMark.has(i)) continue; const j = i * 9, a = cell(Math.min(p[j], p[j + 3], p[j + 6])), b = cell(Math.max(p[j], p[j + 3], p[j + 6])), d = cell(Math.min(p[j + 1], p[j + 4], p[j + 7])), e = cell(Math.max(p[j + 1], p[j + 4], p[j + 7])); for (let u = a; u <= b; u++) for (let v = d; v <= e; v++) bins.get(key(u, v))?.push(i); }
  for (const [x, y, z] of spots) {
    let top = NaN; for (const i of bins.get(key(cell(x), cell(y)))!) { const j = i * 9, ax = p[j], ay = p[j + 1], bx = p[j + 3], by = p[j + 4], cx = p[j + 6], cy = p[j + 7], d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (Math.abs(d) < 1e-9) continue; const u = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / d, v = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / d; if (u < -1e-3 || v < -1e-3 || u + v > 1.001) continue; const h = p[j + 2] + u * (p[j + 5] - p[j + 2]) + v * (p[j + 8] - p[j + 2]); if (h < z + 0.05 && !(h < top)) top = h; }
    if (!(top > z - 0.4)) out.push({ x, y, z, under: top });
  }
  return out;
}
if (process.argv[1]?.endsWith('markcheck.ts')) { const ids = process.argv.slice(2); let n = 0; for (const c of Object.values(SHIPS)) { if (ids.length && !ids.includes(c.id)) continue; const l = loose(c); if (l.length) { n++; const w = l.reduce((a, b) => (Math.abs(b.y) > Math.abs(a.y) ? b : a)); console.log(`${c.id} ${c.year} ${c.name}: ${l.length} points, e.g. x ${w.x.toFixed(1)} y ${w.y.toFixed(1)} z ${w.z.toFixed(2)}, below it ${w.under.toFixed(2)}`); } } console.log(`${n} ships`); }
