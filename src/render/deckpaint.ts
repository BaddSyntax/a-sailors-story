import { K } from './geo.ts';
import type { Geo, V3 } from './geo.ts';

/* Paint lies on plating. What a ship has drawn in the way of deck marks is held against her decks, and whatever would hang over the side or in the air is left out. */
type Floor = (x: number, y: number, z: number, down?: number) => number;
/** Height of the plating at a point: the highest face at most `down` below z (and a hand above it), NaN when there is none. `skip` are triangles that do not count. */
export function floorOf(g: Geo, x0: number, x1: number, y0: number, y1: number, skip?: Set<number>): Floor {
  const p = g.p, S = 2, bins = new Map<number, number[]>(), key = (a: number, b: number) => a * 4096 + b, f = (v: number) => Math.floor(v / S);
  for (let i = 0, n = p.length / 9; i < n; i++) {
    const j = i * 9, a = Math.min(p[j], p[j + 3], p[j + 6]), b = Math.max(p[j], p[j + 3], p[j + 6]); if (b < x0 || a > x1) continue; const c = Math.min(p[j + 1], p[j + 4], p[j + 7]), d = Math.max(p[j + 1], p[j + 4], p[j + 7]); if (d < y0 || c > y1 || skip?.has(i)) continue;
    if (Math.abs((p[j + 3] - p[j]) * (p[j + 7] - p[j + 1]) - (p[j + 6] - p[j]) * (p[j + 4] - p[j + 1])) < 1e-6) continue;
    for (let u = f(Math.max(a, x0)); u <= f(Math.min(b, x1)); u++) for (let v = f(Math.max(c, y0)); v <= f(Math.min(d, y1)); v++) { const k = key(u, v), l = bins.get(k); if (l) l.push(i); else bins.set(k, [i]); }
  }
  return (x, y, z, down = 0.3) => {
    let top = NaN; for (const i of bins.get(key(f(x), f(y))) ?? []) { const j = i * 9, ax = p[j], ay = p[j + 1], bx = p[j + 3], by = p[j + 4], cx = p[j + 6], cy = p[j + 7], d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay), u = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / d, v = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / d; if (u < -1e-3 || v < -1e-3 || u + v > 1.001) continue; const h = p[j + 2] + u * (p[j + 5] - p[j + 2]) + v * (p[j + 8] - p[j + 2]); if (h < z + 0.08 && h > z - down && !(h < top)) top = h; }
    return top;
  };
}
/** Takes away every painted piece that has no deck under it. */
export function trim(g: Geo) {
  const p = g.p, tris = [...new Set(g.paint.flatMap((a) => [a / 9, a / 9 + 1]))].filter((i) => Number.isInteger(i) && g.k[i * 3] === K.CANVAS); g.paint = []; if (!tris.length) return;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const i of tris) for (let q = i * 9; q < i * 9 + 9; q += 3) { x0 = Math.min(x0, p[q]); x1 = Math.max(x1, p[q]); y0 = Math.min(y0, p[q + 1]); y1 = Math.max(y1, p[q + 1]); }
  const at = floorOf(g, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, new Set(tris));
  for (const i of tris) { const j = i * 9, m = [0, 1, 2].map((q) => (p[j + q] + p[j + 3 + q] + p[j + 6 + q]) / 3); if ([0, 3, 6, -1].every((q) => { const v = q < 0 ? m : [p[j + q] + (m[0] - p[j + q]) * 0.015, p[j + q + 1] + (m[1] - p[j + q + 1]) * 0.015, p[j + q + 2]]; return !Number.isNaN(at(v[0], v[1], v[2] + 0.17, 0.47)); })) { /* a second sheet of plating laid over the first must not bury it */ const up = Math.max(...[0, 3, 6, -1].map((q) => { const v = q < 0 ? m : [p[j + q] + (m[0] - p[j + q]) * 0.015, p[j + q + 1] + (m[1] - p[j + q + 1]) * 0.015, p[j + q + 2]]; return at(v[0], v[1], v[2] + 0.17, 0.47) + 0.025 - v[2]; })); if (up > 0) for (const q of [2, 5, 8]) p[j + q] += up; continue; } for (let q = 3; q < 9; q++) p[j + q] = p[j + (q % 3)]; }
}
/** A painted piece of deck. */
export const stripe = (g: Geo, a: V3, b: V3, c: V3, d: V3, col: V3) => { g.paint.push(g.p.length); g.quad(a, b, c, d, col, K.CANVAS); };
/** Ring, line along the ship and line across, laid on whatever deck is there and drawn no wider than it is. */
export function pad(g: Geo, x: number, z: number, r: number, col: V3, w = 0.25) {
  const at = floorOf(g, x - r * 1.6 - 1, x + r * 1.4 + 1, -r - 2, r + 2), h = (u: number, v: number) => at(u, v, z + 0.45, 1), put = (q: [number, number][]) => { const l = q.map(([u, v]): V3 => [u, v, h(u, v) + 0.04]); if (l.every((v) => !Number.isNaN(v[2]))) stripe(g, l[0], l[1], l[2], l[3], col); };
  const full = (R: number) => Array.from({ length: 32 }, (_, i) => (i / 32) * 6.2832).every((a) => !Number.isNaN(h(x + Math.cos(a) * (R + 0.3), Math.sin(a) * (R + 0.3)))); let R = r; while (R > 1.6 && !full(R)) R -= 0.1;
  for (let i = 0; i < 48; i++) { const q = (j: number, k: number): [number, number] => [x + Math.cos((j / 48) * 6.2832) * k, Math.sin((j / 48) * 6.2832) * k]; put([q(i, R - w), q(i, R), q(i + 1, R), q(i + 1, R - w)]); }
  for (let u = -R * 1.5; u < R * 1.3; u += 0.8) put([[x + u, -0.11], [x + u + 0.8, -0.11], [x + u + 0.8, 0.11], [x + u, 0.11]]); for (let v = -R; v < R - 0.01; v += R / 8) put([[x - 0.09, v], [x + 0.09, v], [x + 0.09, v + R / 8], [x - 0.09, v + R / 8]]);
}
