import type { MountDef, Raw, ShipClass } from './shipdef.ts';
import { cls, hullAt } from './shipdef.ts';

/** Hull lines from a handful of proportions, for ships whose stations are not worked out by hand. */
export interface Form {
  /** share of the length over which the bow narrows, and the stern */ bow: number; run: number;
  /** deck and waterline half-beam at the stern, as shares of the full beam */ stern: number; swl: number;
  /** deck height at stern, amidships and stem, m */ z: [number, number, number];
  /** deck steps: aft of `at` (share of length) the deck stands at this height at the step, sloping to the stern height */ step?: [number, number];
  /** how full the deck line is forward: 2 is fine, 3 is bluff */ full?: number; /** how much finer the waterline is than the deck forward */ flare?: number;
}
export function form(o: Form): number[][] {
  const ts = [0, 0.015, 0.05, 0.1, 0.17, 0.26, 0.36, 0.48, 0.58, 0.67, 0.75, 0.82, 0.88, 0.93, 0.965, 0.985, 1], S = o.step?.[0]; if (S !== undefined) ts.push(S - 0.0015, S + 0.0015); ts.sort((a, b) => a - b);
  const [zs, zm, zb] = o.z, n = o.full ?? 2.3, fl = o.flare ?? 0.75;
  return ts.map((t) => {
    const aft = t < o.run ? Math.pow(Math.sin((t / o.run) * Math.PI / 2), 0.85) : 1, u = t > 1 - o.bow ? (t - 1 + o.bow) / o.bow : 0;
    const d = (o.stern + (1 - o.stern) * aft) * (1 - Math.pow(u, n)), w = (o.swl + (1 - o.swl) * aft) * (1 - Math.pow(u, n * fl));
    let z = t > 0.5 ? zm + (zb - zm) * Math.pow((t - 0.5) / 0.5, 2) : zm + (zs - zm) * Math.pow((0.5 - t) / 0.5, 1.6);
    if (S !== undefined) { if (t < S) z = zs + (o.step![1] - zs) * Math.pow(t / S, 1.5); else if (S > 0.5) z = zm + (zb - zm) * Math.pow((t - S) / (1 - S), 1.8); else if (t < 0.5) z = zm; }
    return [t, Math.max(0.015, d), Math.max(0, w), z];
  });
}
/** The same hull with its deck line read off a drawing: [x from amidships, height] from stern to stem, in metres. */
export function sheer(hull: number[][], L: number, line: [number, number][]): number[][] {
  const at = (t: number) => { const x = (t - 0.5) * L; let i = 0; while (i < line.length - 2 && line[i + 1][0] < x) i++; const [a, u] = line[i], [b, v] = line[i + 1]; return u + (v - u) * Math.max(0, Math.min(1, (x - a) / (b - a))); }, r = hull.map((q) => [q[0], q[1], q[2], at(q[0])]);
  for (const [x, z] of line) { const t = x / L + 0.5; if (t <= 0 || t >= 1 || r.some((q) => Math.abs(q[0] - t) < 1e-4)) continue; const i = r.findIndex((q) => q[0] > t), a = r[i - 1], b = r[i], k = (t - a[0]) / (b[0] - a[0]); r.splice(i, 0, [t, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, z]); }
  return r;
}
/** A mount `up` metres above the weather deck where it stands. */
export const on = (w: string, x: number, y: number, up: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z: up + 1000, face, arc, b });
/** The same on both sides, as one battery a side, or as one battery in all when `one` is set. */
export const both = (w: string, x: number, y: number, up: number, face: number, arc: number, b: string, one = false): MountDef[] => [on(w, x, y, up, -face, arc, one ? b : b + '.P'), on(w, x, -y, up, face, arc, one ? b : b + '.S')];
/** Seats every mount on the deck, then builds the class. */
export function build(r: Raw, labels: Record<string, string>): ShipClass {
  const c = r as unknown as ShipClass; return cls({ ...r, mounts: r.mounts.map((m) => (m.z > 500 ? { ...m, z: +(m.z - 1000 + hullAt(c, m.x).z).toFixed(2) } : m)) }, labels);
}
