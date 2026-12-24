/* Checks on submarines built from plans. Used by subs_plan.test.ts and tools/subplan.mjs. */
import { SUBPLANS, X, isOpen, nuclear, subLines, subTop } from '../sim/subplan.ts';
import type { SubPlan } from '../sim/subplan.ts';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { buildHull } from '../render/hulls.ts';
import type { HullModel } from '../render/hulls.ts';
import { subPaint } from '../render/subs_plan.ts';

/** Volume of the solid hull, in tonnes of sea water. The deck casing floods, and so does part of the space under a streamlined deck, so they are left out. */
export function drawnTonnes(p: SubPlan) { const l = subLines(p), L = p.dim[0], n = 200; let v = 0; for (let i = 0; i < n; i++) { const u = ((i + 0.5) / n) * 100, h = Math.max(0, l.deck(u) - l.cas(u) - (p.form === 'snort' ? Math.max(0, l.deck(u)) * 0.35 : 0) + l.keel(u)); v += (Math.PI / 4) * 1.04 * h * l.hb(u) * 2 * (L / n); } return v * 1.025; }
/** Pieces of the model that touch nothing else. The surface is filled with points and points in neighbouring cells belong together. */
export function loose(h: HullModel, cell = 0.22) {
  const P = h.geo.p, id = new Map<number, number>(), par: number[] = [], find = (i: number) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, mid: [number, number, number][] = [], n = P.length / 9, N = 4096, key = (x: number, y: number, z: number) => ((x + 2048) * N + y + 2048) * N + z + 2048;
  for (let t = 0; t < n; t++) { const o = t * 9, len = (i: number, j: number) => Math.hypot(P[o + i] - P[o + j], P[o + i + 1] - P[o + j + 1], P[o + i + 2] - P[o + j + 2]), k = Math.max(1, Math.ceil(Math.max(len(0, 3), len(3, 6), len(0, 6)) / (cell * 0.9))); let first = -1;
    for (let i = 0; i <= k; i++) for (let j = 0; j <= k - i; j++) { const f = i / k, e = j / k, d = 1 - f - e, q = (m: number) => Math.floor((P[o + m] * d + P[o + 3 + m] * f + P[o + 6 + m] * e) / cell), x = q(0), y = q(1), z = q(2), w = key(x, y, z); let g = id.get(w); if (g === undefined) { g = par.length; par.push(g); id.set(w, g); mid.push([x * cell, y * cell, z * cell]); } if (first < 0) first = g; else { const r = find(g), u = find(first); if (r !== u) par[r] = u; } } }
  for (const [w, g] of id) for (let dx = 0; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) { const o = id.get(w + (dx * N + dy) * N + dz); if (o !== undefined) { const r = find(o), u = find(g); if (r !== u) par[r] = u; } }
  const size = new Map<number, number>(), at = new Map<number, [number, number, number]>(); for (let i = 0; i < par.length; i++) { const r = find(i); size.set(r, (size.get(r) ?? 0) + 1); at.set(r, mid[i]); } const main = [...size].sort((a, b) => b[1] - a[1])[0]?.[0]; return [...size.keys()].filter((r) => r !== main).map((r) => at.get(r)!);
}
export function check(id: string, draw = true) {
  const p = SUBPLANS[id], c = SHIPS[id], faults: string[] = [], bad = (s: string) => faults.push(s), [L, B, T] = p.dim, t = drawnTonnes(p), l = subLines(p); let tris = 0;
  if (c.name !== p.name || c.year !== p.year) bad('another ship has this id'); if (t / p.t[1] < 0.72 || t / p.t[1] > 1.35) bad(`drawn hull displaces ${Math.round(t)} t against ${p.t[1]} submerged`); if (p.t[1] < p.t[0]) bad('submerged displacement below surfaced'); if (L / B < 6 || L / B > 16) bad(`length to beam ${(L / B).toFixed(1)}`); if (T > B * 1.15) bad('draft beyond the beam');
  const [a, b, w, top] = p.tower; if (a < 15 || b > 92 || a >= b) bad('tower out of place'); if (w * 2 > B * 0.75) bad('tower too wide'); if (top - l.deck((a + b) / 2) < 1.4) bad('tower too low'); if ((b - a) * L / 100 > 22) bad('tower too long');
  for (const [u, z, k = 'p'] of p.up) { if (z < top && k !== 'c') bad(`mast at ${u}% ends below the tower top`); if (u < a - 12 || u > b + 12) bad(`mast at ${u}% is away from the tower`); if (!isOpen(p) && !p.shear && (u < (p.tower[4] ?? a) || u > (p.tower[5] ?? b)) && !(p.lv ?? []).some((q) => u >= q[0] && u <= q[1])) bad(`mast at ${u}% stands outside the sail`); if (z > 14) bad(`mast at ${u}% is ${z} m high`); }
  for (const [u, q] of [p.bp, p.sp].filter((v) => v) as [number, number][]) if (q > subTop(p, u) || q < -T) bad(`plane at ${u}% misses the boat`); if (p.sp && (p.sp[0] < a || p.sp[0] > b)) bad('sail planes are not on the sail');
  for (const [g, u, y = 0] of p.guns ?? []) { const wp = WEAPONS[g]; if (y > l.hb(u)) bad(`${g} at ${u}% is outboard`); if (wp.kind === 'gun' && wp.cal > 60 && u > a && u < b) bad(`${g} at ${u}% stands inside the tower`); }
  if (!c.mounts.length) bad('no weapons'); for (const m of c.mounts) if (![m.x, m.y, m.z].every(Number.isFinite)) bad(`${m.w} has no place`); if (!nuclear(p) && !p.batt) bad('no battery range'); if (!p.depth) bad('no diving depth'); if (p.blurb.length < 90 || p.blurb.length > 230) bad(`blurb is ${p.blurb.length} characters`);
  if (draw) {
    const h = buildHull(c), P = h.geo.p; tris = P.length / 9; if (h.paint !== subPaint(p) || !h.sail) { bad('drawn by something else: the id is taken'); return { faults, tris, t }; } if (!P.every(Number.isFinite)) bad('geometry is not finite'); if (tris > 30000) bad(`${Math.round(tris)} triangles`);
    let lo = 1e9, hi = -1e9, x0 = 1e9, x1 = -1e9; for (let i = 0; i < P.length; i += 3) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); lo = Math.min(lo, P[i + 2]); hi = Math.max(hi, P[i + 2]); } if (x1 - x0 > L * 1.03 || x1 - x0 < L * 0.96) bad(`drawn ${(x1 - x0).toFixed(1)} m long`); if (hi > 14.3) bad(`highest point ${hi.toFixed(1)} m`); if (lo < -T - 1.2) bad(`deepest point ${lo.toFixed(1)} m`);
    for (const q of loose(h)) bad(`loose piece at ${((q[0] / L) * 100 + 50).toFixed(1)}%, y ${q[1].toFixed(1)}, z ${q[2].toFixed(1)}`); void X;
  }
  return { faults, tris, t };
}
