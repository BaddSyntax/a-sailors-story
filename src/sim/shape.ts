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
/** Hull lines from offsets measured off a drawing, metres from amidships, stern to bow. Half-breadths at the deck and at the waterline, and the height of the deck; a
 *  height list that gives two values at one place puts a step there. If the breadths stop short of an end, the plan is rounded off elliptically from there. */
export function lines(L: number, B: number, o: { d: [number, number][]; w: [number, number][]; z: [number, number][] }): number[][] {
  const E = L / 2, curve = (p: [number, number][], round: boolean) => {
    const n = p.length, h = p.slice(1).map((q, i) => q[0] - p[i][0]), s = p.slice(1).map((q, i) => (q[1] - p[i][1]) / h[i]), m = p.map((_, i) => (i === 0 ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / s[i - 1] + (h[i] + 2 * h[i - 1]) / s[i])));
    return (x: number) => { const a = p[0], b = p[n - 1]; if (x <= a[0]) { const g = a[0] + E, u = g > 0.01 && round ? Math.min(1, (a[0] - x) / g) : 0; return a[1] * Math.sqrt(1 - u * u); } if (x >= b[0]) { const g = E - b[0], u = g > 0.01 && round ? Math.min(1, (x - b[0]) / g) : 0; return b[1] * Math.sqrt(1 - u * u); } let i = 1; while (p[i][0] < x) i++; const k = h[i - 1], t = (x - p[i - 1][0]) / k, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p[i - 1][1] + (t3 - 2 * t2 + t) * k * m[i - 1] + (3 * t2 - 2 * t3) * p[i][1] + (t3 - t2) * k * m[i]; };
  };
  const D = curve(o.d, true), W = curve(o.w, true), xs = new Set<number>([-E, E]), steps: number[] = [], part: [number, number][][] = [[]];
  for (const q of o.z) { const c = part[part.length - 1], l = c[c.length - 1]; if (l && Math.abs(l[0] - q[0]) < 0.01) { steps.push(q[0]); part.push([q]); } else c.push(q); }
  const Z = part.map((q) => (q.length > 1 ? curve(q, false) : () => q[0][1])), put = (x: number) => { if (x > -E && x < E && !steps.some((s) => Math.abs(s - x) < 0.4)) xs.add(x); }, n = 30;
  for (let i = 1; i < n; i++) put(-E + (L * i) / n);
  for (const [p, q] of [[o.d[0][0], -1], [o.w[0][0], -1], [o.d[o.d.length - 1][0], 1], [o.w[o.w.length - 1][0], 1]]) { const g = E - Math.abs(p); if (g > 0.05) for (let i = 0; i < 7; i++) put(p + q * g * Math.sin((i / 7) * 1.5708)); } for (const k of [0.006, 0.02, 0.045]) { put(-E + L * k); put(E - L * k); }
  const e = 5e-5 * L, all: [number, number][] = [...xs].map((x): [number, number] => [x, steps.filter((s) => s < x).length]); steps.forEach((s, i) => all.push([s - e, i], [s + e, i + 1]));
  return all.sort((a, b) => a[0] - b[0]).filter((q, i, r) => !i || q[0] - r[i - 1][0] > 1e-4).map(([x, k]) => [x / L + 0.5, Math.max(0.03, D(x)) / (B / 2), Math.max(0, W(x)) / (B / 2), Z[k](x)].map((v) => +v.toFixed(5)));
}
/** A mount `up` metres above the weather deck where it stands. */
export const on = (w: string, x: number, y: number, up: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z: up + 1000, face, arc, b });
/** The same on both sides, as one battery a side, or as one battery in all when `one` is set. */
export const both = (w: string, x: number, y: number, up: number, face: number, arc: number, b: string, one = false): MountDef[] => [on(w, x, y, up, -face, arc, one ? b : b + '.P'), on(w, x, -y, up, face, arc, one ? b : b + '.S')];
/** Seats every mount on the deck, then builds the class. */
export function build(r: Raw, labels: Record<string, string>): ShipClass {
  const c = r as unknown as ShipClass; return cls({ ...r, mounts: r.mounts.map((m) => (m.z > 500 ? { ...m, z: +(m.z - 1000 + hullAt(c, m.x).z).toFixed(2) } : m)) }, labels);
}
