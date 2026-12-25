import { Geo, K, hex, shade } from './geo.ts';
import type { Mover, P2, V3 } from './geo.ts';
import { DK, SIDE, bulkhead, cabinFloor, crew, dash, foil, glaze, loft, mirror, nosed, onBody, panes, wings } from './planes_base.ts';
import type { Mark, Sec, St } from './planes_base.ts';
import { sideMark } from './planes_prop.ts';

/** Helicopters, each from its own drawing. Lengths are metres aft of the nose; heights are as on the drawing, moved by dz so the wheels stand on the deck. */
interface Helo {
  n: number; dz: number; col: number; low?: number; mark: Mark; side?: [number, number, number];
  body: St[]; roof: St[]; /** distance aft, rotor heights, radius, blades, blade width */ rotor: [number, number[], number, number, number];
  /** windscreen: distance aft of bottom and top, lowest angle */ screen: [number, number, number]; /** bars of the windscreen between the sills, as parts of the way over */ bars?: number[]; /** side windows, corners as distance aft and height */ panes: P2[][]; /** seat: distance aft, out, height of the pan */ seat: [number, number, number]; /** glass in the nose under the windscreen: distance aft from, to, angles in the lower quarter */ chin?: P2[][];
  fin?: [number, number, number, number][]; /** tail rotor: aft, height, radius, blades, side */ tr?: [number, number, number, number, number]; /** lean of the tail rotor, degrees, top toward its own side negative */ cant?: number; tail: Sec[]; tailOne?: number;
  /** distance aft, out, bottom, radius, leg top out and up */ wheels: [number, number, number, number, number, number][];
  extra?: (g: Geo, c: { col: V3; lite: V3; X: (d: number) => number; dz: number }, state: string) => void;
}
const blade = (g: Geo, x: number, z: number, R: number, a: number, w: number, r0 = 0.35) => {
  const p = (r: number, k: number, up = 0): V3 => [x + r * Math.cos(a) - k * Math.sin(a), r * Math.sin(a) + k * Math.cos(a), z + up - (r / R) * (r / R) * 0.12], c = hex(0x2c3134), tip = hex(0xb59a3c);
  g.tube(p(0.1, 0), p(r0 + 0.5, 0), 0.09, 0.06, hex(0x54595b), 5, K.CANVAS, false); for (const [r, q, col] of [[r0 + 0.4, R * 0.5, c], [R * 0.5, R * 0.965, c], [R * 0.965, R, tip]] as [number, number, V3][]) { g.quad(p(r, -w), p(q, -w), p(q, w), p(r, w), shade(col, 1.25), K.CANVAS); g.quad(p(r, w, -0.04), p(q, w, -0.04), p(q, -w, -0.04), p(r, -w, -0.04), col, K.CANVAS); }
};
export function helo(o: Helo, state: string): Geo {
  const g = new Geo(), col = hex(o.col), low = hex(o.low ?? o.col), lite = shade(col, 1.12), X = (d: number) => o.n - d, air = state === 'flying' || state === 'run', seg = air ? 24 : 16, sub = air ? 3 : 2, S = (q: St[]): St[] => q.map((a) => [X(a[0]), a[1], a[2] + o.dz, a[3] + o.dz, a[4], a[5]]), Q = (p: P2): P2 => [X(p[0]), p[1] + o.dz];
  const body = nosed(S(o.body)), B = onBody(body), hull = new Geo(); loft(hull, body, (_, up) => (up < -0.35 ? low : col), { seg, sub });
  // Windscreen, door and cabin windows are cut in the skin, with the crew, their panel and a bulkhead behind.
  const [d0, d1, a0] = o.screen, bars = (o.bars ?? [0, 0.33, 0.67, 1]).map((f) => a0 + (Math.PI - 2 * a0) * f); panes(hull, body, [[X(d0), X(d1), bars]], { gap: 0.07 });
  for (const q of o.panes) mirror((s) => glaze(hull, SIDE, q.map(Q), { s, rim: 0.016, rimCol: shade(col, 0.55) })); for (const q of o.chin ?? []) mirror((s) => glaze(hull, SIDE, q.map(Q), { s, rim: 0.016, rimCol: shade(col, 0.55) }));
  const [sd, sy, sz] = o.seat; g.add(hull); bulkhead(g, body, X(sd + 0.45)); cabinFloor(g, body, X(0.35), X(sd + 0.45), sz - 0.11 + o.dz); mirror((s) => crew(g, X(sd), s * sy, sz + o.dz, { helmet: o.mark === 'red' ? 0x8a6a3a : o.mark === 'roundel' ? 0x4d5a4c : 0xd8d8d2 })); dash(g, X(sd - 0.62), B.at(X(sd - 0.62))[1] * 1.3, sz - 0.25 + o.dz, sz + 0.34 + o.dz, 0.3);
  loft(g, S(o.roof), () => col, { seg, sub, cap: DK });
  if (o.fin) foil(g, o.fin.map(([z, l, t, th]) => ({ a: [X(l), 0, z + o.dz] as V3, b: [X(t), 0, z + o.dz] as V3, t: th })), [0, 1, 0], col, col, false);
  const tail: Sec[] = o.tail.map((q) => [X(q[0]), X(q[1]), q[2], q[3] + o.dz, q[4]]); if (o.tailOne) foil(g, tail.map((q) => ({ a: [q[0], o.tailOne! * q[2], q[3]] as V3, b: [q[1], o.tailOne! * q[2], q[3]] as V3, t: q[4] })), [0, 0, 1], lite, low, false); else wings(g, tail, lite, low, false);
  if (o.tr) { const [d, z, R, n, s] = o.tr, c: V3 = [X(d), s * 0.34, z + o.dz]; g.tube([X(d), 0, z + o.dz], c, 0.16, 0.1, shade(col, 0.7), 8); if (!air) { const t = new Geo(), l = ((o.cant ?? 0) * Math.PI) / 180, C = Math.cos(l), N = Math.sin(l); tailBlades(t, [0, 0, 0], R, n); for (let i = 0; i < t.p.length; i += 3) for (const q of [t.p, t.n]) { const y = q[i + 1], z = q[i + 2]; q[i + 1] = y * C - z * N; q[i + 2] = y * N + z * C; } g.add(t, ...c); } }
  for (const [d, y, z, r, y0, z0] of o.wheels) for (const s of y ? [1, -1] : [1]) { const b: V3 = [X(d), s * y, z + r + o.dz]; g.tube([X(d) + 0.25, s * y0, z0 + o.dz], b, 0.07, 0.06, hex(0x8d9496), 6); g.tube([b[0], b[1] - 0.09, b[2]], [b[0], b[1] + 0.09, b[2]], r, r, hex(0x1d2022), 14, K.DARK); g.tube([b[0], b[1] + s * 0.09, b[2]], [b[0], b[1] + s * 0.11, b[2]], r * 0.5, r * 0.5, hex(0xa9afb0), 8); }
  if (o.side) sideMark(g, B, X(o.side[0]), o.side[1] + o.dz, o.side[2], o.mark); o.extra?.(g, { col, lite, X, dz: o.dz }, state);
  if (!air) { const [d, zs, R, n, w] = o.rotor; g.cyl(X(d), 0, zs[0] - 0.9 + o.dz, zs[zs.length - 1] + 0.1 + o.dz, 0.17, 0.17, DK, DK); for (const z of zs) for (let i = 0; i < n; i++) blade(g, X(d), z + o.dz, R, state === 'folded' ? Math.PI + (i - (n - 1) / 2) * 0.11 : (i / n) * 6.2832 + 0.3, w); }
  return g;
}
/** Tail rotor blades round c, turning about the y axis. */
function tailBlades(g: Geo, c: V3, R: number, n: number) {
  g.tube([c[0], c[1] - 0.09, c[2]], [c[0], c[1] + 0.11, c[2]], 0.13, 0.1, hex(0x54595b), 10, K.CANVAS); const w = Math.min(0.14, R * 0.1), dk = hex(0x2c3134), y = hex(0xb59a3c);
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + 0.35, C = Math.cos(a), N = Math.sin(a), p = (r: number, k: number, t = 0): V3 => [c[0] + C * r - N * k, c[1] + t, c[2] + N * r + C * k]; g.tube(p(0.05, 0), p(R * 0.24, 0), 0.045, 0.035, hex(0x54595b), 5, K.CANVAS, false); for (const [r, q, l] of [[R * 0.2, R * 0.88, dk], [R * 0.88, R, y]] as [number, number, V3][]) { g.quad(p(r, -w, 0.03), p(q, -w, 0.02), p(q, w, -0.02), p(r, w, -0.03), l, K.CANVAS); g.quad(p(r, w, -0.05), p(q, w, -0.035), p(q, -w, 0.005), p(r, -w, 0.01), shade(l, 0.8), K.CANVAS); } }
}
/** The turning rotors, each round its own axis. Rotors that share a mast go opposite ways, as on the Kamovs. */
export function rotors(id: string): Mover[] {
  const o = HELOS[id]; if (!o) return []; const [d, zs, R, n, w] = o.rotor, grey = hex(0x3b4144);
  const l = zs.map((z, k): Mover => { const g = new Geo(), H = z + o.dz; if (!k) g.cyl(0, 0, -0.9, zs[zs.length - 1] - z + 0.12, 0.17, 0.15, grey, grey); g.cyl(0, 0, -0.08, 0.1, 0.42, 0.36, grey, hex(0x565d60), K.STEEL, 1, 14); for (let i = 0; i < n; i++) blade(g, 0, 0, R, (i / n) * 6.2832, w); return { g, x: o.n - d, y: 0, z: H, axis: 'z', rate: k % 2 ? -23 : 23, blades: n, r: R }; });
  if (o.tr) { const [a, z, r, q, s] = o.tr, g = new Geo(); tailBlades(g, [0, 0, 0], r, q); l.push({ g, x: o.n - a, y: s * 0.34, z: z + o.dz, axis: 'y', rate: 70, blades: q, r, tilt: ((o.cant ?? 0) * Math.PI) / 180 }); } return l;
}

const pods = (g: Geo, X: (d: number) => number, dz: number, col: V3, d: number, y: number, z: number, l: number, r: number, k = 1) => mirror((s) => loft(g, ([[0, 0.12], [0.1, 0.62], [0.3, 1], [0.68, 0.95], [1, 0.12]] as P2[]).map(([f, q]): St => [X(d + l * f), r * q * k, z + r * q + dz, z - r * q + dz, 2.2, y]), () => col, { seg: 14, sub: 2, side: s }));
const jets = (g: Geo, X: (d: number) => number, dz: number, d: number, y: number, z: number, r: number) => mirror((s) => g.tube([X(d), s * y, z + dz], [X(d) + 0.05, s * y, z + dz], r, r, DK, 12, K.DARK));
/** Sea King family airframe. */
const king = (o: Partial<Helo> & Pick<Helo, 'col' | 'mark' | 'extra' | 'tr'>): Helo => ({
  n: 7.0, dz: -0.45, side: [8.6, 0.35, 0.45],
  body: [[0, 0.3, -0.05, -0.45], [0.12, 0.56, 0.3, -0.68, 2.3], [0.45, 0.86, 0.72, -0.9, 2.6], [1.0, 1.0, 1.28, -1.02, 2.9], [1.4, 1.06, 1.45, -1.07, 3.1], [2.1, 1.1, 1.52, -1.1, 3.4], [4, 1.1, 1.54, -1.13, 3.6], [7.4, 1.08, 1.54, -1.12, 3.4], [9, 0.86, 1.47, -1.08, 3], [10.4, 0.58, 1.42, -1.02, 2.6], [11.1, 0.44, 1.4, -0.4, 2.3], [14.2, 0.26, 1.25, 0.24], [15.1, 0.15, 1.2, 0.46], [15.6, 0.06, 1.18, 0.72]],
  roof: [[1.9, 0.4, 1.9, 1.2, 3], [2.15, 0.68, 2.08, 1.2, 3], [3.4, 0.78, 2.26, 1.3, 3.2], [4.6, 0.78, 2.4, 1.35, 3], [5.6, 0.72, 2.5, 1.4, 2.6], [6.3, 0.55, 2.42, 1.4, 2.4], [6.9, 0.34, 2.02, 1.4], [7.6, 0.08, 1.52, 1.35]],
  seat: [1.95, 0.5, 0.05], rotor: [4.55, [2.85], 9.45, 5, 0.23], screen: [0.42, 1.4, 0.36], bars: [0, 0.24, 0.5, 0.76, 1], panes: [[[0.62, 0.02], [1.3, 1.16], [1.95, 1.22], [1.95, 0.0]], [[2.35, 0.75], [2.35, 1.1], [2.85, 1.1], [2.85, 0.75]], [[5.4, 0.2], [5.4, 0.75], [5.85, 0.75], [5.85, 0.2]]],
  fin: [[0.6, 13.7, 15.4, 0.3], [1.28, 14.2, 16.0, 0.3], [1.75, 15.3, 16.7, 0.24], [2.07, 15.85, 16.95, 0.18]], tail: [[15.3, 16.5, 0.1, 1.77, 0.14], [15.5, 16.45, 1.9, 1.77, 0.1]], tailOne: -1, wheels: [[3.85, 1.85, -1.65, 0.3, 1.95, -0.7], [10.85, 0, -1.65, 0.24, 0, -0.9]], ...o,
});
const kingBits = (g: Geo, c: { col: V3; X: (d: number) => number; dz: number }) => {
  // Outrigger floats, intakes above the cockpit, exhausts, sonar well.
  pods(g, c.X, c.dz, c.col, 2.95, 1.98, -0.42, 3.15, 0.46); mirror((s) => { g.tube([c.X(3.5), s * 1.0, 0.3 + c.dz], [c.X(3.5), s * 1.95, -0.1 + c.dz], 0.13, 0.13, c.col, 7, K.CANVAS); g.box(c.X(4.2), s * 1.4, -0.5 + c.dz, 0.9, 0.9, 0.12, c.col, c.col, K.CANVAS); g.tube([c.X(4.6), s * 0.7, 1.9 + c.dz], [c.X(4.95), s * 1.0, 1.95 + c.dz], 0.17, 0.19, DK, 10, K.DARK); }); jets(g, c.X, c.dz, 1.74, 0.36, 1.72, 0.25);
};
/** Curved plate that keeps ice and salt out of the intakes, standing on legs above the windscreen. */
const shield = (g: Geo, c: { col: V3; lite: V3; X: (d: number) => number; dz: number }) => { const n = 10, p = (i: number, k: number, d: number): V3 => { const u = (i / n) * 2 - 1; return [c.X(1.22 + u * u * 0.34 + d), u * 0.84, 1.42 + (k ? 0.62 - u * u * 0.12 : 0.02) + c.dz]; }; for (let i = 0; i < n; i++) { g.quad(p(i, 0, 0), p(i + 1, 0, 0), p(i + 1, 1, 0), p(i, 1, 0), c.lite, K.CANVAS); g.quad(p(i, 1, 0.07), p(i + 1, 1, 0.07), p(i + 1, 0, 0.07), p(i, 0, 0.07), shade(c.col, 0.7), K.CANVAS); g.quad(p(i, 1, 0), p(i + 1, 1, 0), p(i + 1, 1, 0.07), p(i, 1, 0.07), c.lite, K.CANVAS); g.quad(p(i, 0, 0.07), p(i + 1, 0, 0.07), p(i + 1, 0, 0), p(i, 0, 0), c.col, K.CANVAS); } mirror((s) => { g.tube([c.X(1.45), s * 0.62, 1.5 + c.dz], [c.X(1.95), s * 0.62, 1.38 + c.dz], 0.035, 0.035, c.col, 5); g.tube([c.X(1.45), s * 0.62, 1.95 + c.dz], [c.X(2.1), s * 0.56, 1.8 + c.dz], 0.035, 0.035, c.col, 5); }); };
export const HELOS: Record<string, Helo> = {
  sh3: king({ col: 0x8d9599, low: 0xb4babb, mark: 'star', tr: [16.15, 2.0, 1.6, 5, 1], extra: (g, c) => { kingBits(g, c); shield(g, c); g.tube([c.X(5.6), -2.0, -0.4 + c.dz], [c.X(7.1), -2.0, -0.4 + c.dz], 0.13, 0.1, hex(0xc9b13a), 8); } }),
  sh3ar: king({ col: 0x8d9599, low: 0xb4babb, mark: 'argentina', tr: [16.15, 2.0, 1.6, 5, 1], extra: (g, c) => { kingBits(g, c); } }),
  seaking: king({ col: 0x44525f, mark: 'roundel', tr: [16.15, 2.0, 1.6, 6, 1], extra: (g, c) => { kingBits(g, c); shield(g, c); const z = c.dz; loft(g, ([[7.5, 0.1, 2.0, 1.4], [7.6, 0.45, 2.28, 1.4], [8.15, 0.62, 2.38, 1.4], [8.7, 0.45, 2.28, 1.4], [8.82, 0.1, 2.0, 1.4]] as St[]).map((q) => [c.X(q[0]), q[1], q[2] + z, q[3] + z]), () => shade(c.col, 0.72), { seg: 16, sub: 2 }); } }),
  sh60: {
    n: 6.6, dz: -0.6, col: 0x767f85, low: 0x8d969b, mark: 'star', side: [9.8, 0.0, 0.3],
    body: [[0.1, 0.35, -0.3, -0.62], [0.3, 0.68, -0.06, -0.8, 2.6], [0.8, 0.94, 0.12, -0.88, 2.8], [1.35, 1.06, 0.5, -0.91, 3], [1.95, 1.14, 0.84, -0.93, 3.4], [3.2, 1.18, 0.87, -0.93, 3.8], [6.8, 1.16, 0.86, -0.9, 3.6], [7.9, 0.92, 0.82, -0.86, 3], [8.8, 0.58, 0.72, -0.84, 2.5], [10.8, 0.42, 0.42, -0.8, 2.3], [12.5, 0.3, 0.16, -0.7], [13.4, 0.12, 0.08, -0.45]],
    roof: [[1.8, 0.3, 0.9, 0.6, 3], [2.4, 0.6, 1.08, 0.6, 3], [3.4, 0.8, 1.3, 0.6, 3.2], [4.4, 0.86, 1.4, 0.6, 3.4], [6.2, 0.82, 1.36, 0.6, 3.2], [7.4, 0.52, 1.12, 0.6, 2.8], [8.8, 0.2, 0.78, 0.5]],
    seat: [2.3, 0.5, -0.42], rotor: [4.35, [2.05], 8.18, 4, 0.27], screen: [0.95, 2.05, 0.35], panes: [[[0.45, -0.5], [0.6, -0.22], [1.05, -0.12], [1.05, -0.6]], [[1.55, -0.1], [1.75, 0.5], [2.05, 0.55], [2.05, -0.1]], [[2.45, -0.1], [2.45, 0.5], [2.95, 0.5], [2.95, -0.1]], [[4.0, 0.0], [4.0, 0.5], [4.5, 0.5], [4.5, 0.0]]],
    fin: [[-0.4, 12.5, 13.7, 0.3], [0.15, 12.75, 14.05, 0.3], [1.35, 13.95, 14.95, 0.26], [2.2, 14.65, 15.35, 0.2]], tr: [14.8, 2.08, 1.67, 4, -1], cant: -20, tail: [[13.4, 14.8, 0.1, 0.12, 0.16], [13.6, 14.7, 2.15, 0.12, 0.1]], wheels: [[3.3, 1.3, -1.5, 0.33, 1.05, -0.5], [8.3, 0, -1.5, 0.22, 0, -0.7]],
    extra: (g, c) => {
      const { X, dz } = c, z = dz; // Engines outboard of the gearbox, chin radar, sonobuoy tubes to port, magnetic detector to starboard, torpedoes.
      pods(g, X, dz, c.col, 4.5, 0.92, 1.08, 3.1, 0.36); jets(g, X, dz, 4.55, 0.92, 1.08, 0.2); mirror((s) => g.tube([X(7.4), s * 0.95, 1.08 + z], [X(7.85), s * 1.08, 1.1 + z], 0.24, 0.26, DK, 10, K.DARK)); g.cyl(X(2.25), 0, -1.32 + z, -0.9 + z, 0.85, 0.72, shade(c.col, 0.72), shade(c.col, 0.7), K.CANVAS, 1, 18);
      for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) g.tube([X(5.15 + i * 0.24), 1.13, -0.42 + k * 0.2 + z], [X(5.15 + i * 0.24), 1.2, -0.42 + k * 0.2 + z], 0.075, 0.075, DK, 8, K.DARK); g.box(X(6.3), -1.45, -0.1 + z, 0.9, 0.6, 0.1, c.col, c.lite, K.CANVAS); g.tube([X(5.8), -1.75, -0.05 + z], [X(7.1), -1.75, -0.05 + z], 0.15, 0.13, hex(0xb8402f), 8); g.tube([X(7.1), -1.75, -0.05 + z], [X(7.5), -1.75, -0.05 + z], 0.22, 0.24, hex(0xc9b13a), 8);
      mirror((s) => { g.box(X(4.6), s * 1.36, -0.52 + z, 0.8, 0.5, 0.08, c.col, c.col, K.CANVAS); g.tube([X(3.4), s * 1.5, -0.62 + z], [X(6.0), s * 1.5, -0.62 + z], 0.16, 0.16, hex(0x4f6a52), 9); g.box(X(0.62), s * 0.7, -0.62 + z, 0.5, 0.3, 0.3, shade(c.col, 0.8), shade(c.col, 0.8), K.CANVAS); g.box(X(0.9), s * 0.72, -0.95 + z, 0.3, 0.2, 0.2, shade(c.col, 0.7), shade(c.col, 0.7), K.CANVAS); });
    },
  },
  lynx: {
    n: 5.2, dz: -1.15, col: 0x4a5860, mark: 'roundel', side: [6.0, 0.55, 0.3],
    body: [[0, 0.2, 0.1, -0.12, 2], [0.25, 0.46, 0.32, -0.26, 2.4], [0.7, 0.64, 0.43, -0.36, 2.6], [1.15, 0.78, 0.52, -0.43, 2.8], [1.5, 0.84, 0.88, -0.46, 3], [2.0, 0.9, 1.22, -0.5, 3.2], [3.2, 0.92, 1.3, -0.52, 3.6], [4.8, 0.88, 1.3, -0.5, 3.4], [5.7, 0.72, 1.28, -0.28, 3], [6.6, 0.45, 1.2, 0.12, 2.6], [7.3, 0.28, 1.1, 0.4], [9.8, 0.17, 0.9, 0.46], [10.9, 0.06, 0.85, 0.6]],
    roof: [[2.6, 0.2, 1.38, 1.1, 3], [3.0, 0.5, 1.56, 1.1, 3], [3.8, 0.66, 1.68, 1.1, 3.2], [4.8, 0.68, 1.66, 1.1, 3.2], [5.7, 0.5, 1.5, 1.1, 2.8], [6.6, 0.16, 1.24, 1.05]],
    seat: [2.3, 0.4, 0.12], rotor: [4.05, [2.0], 6.4, 4, 0.2], screen: [1.25, 1.95, 0.4], bars: [0, 0.5, 1], panes: [[[1.22, 0.02], [1.22, 0.28], [1.6, 0.28], [1.6, 0.02]], [[1.45, 0.35], [1.8, 1.05], [2.3, 1.05], [2.3, 0.3]], [[2.75, 0.35], [2.75, 0.95], [3.35, 0.95], [3.35, 0.35]], [[4.5, 0.35], [4.5, 0.7], [4.85, 0.7], [4.85, 0.35]]],
    fin: [[0.45, 9.9, 11.0, 0.2], [0.95, 10.1, 11.4, 0.22], [1.55, 10.7, 11.9, 0.2], [2.0, 11.1, 12.0, 0.14]], tr: [11.1, 1.72, 1.12, 4, 1], tail: [[10.9, 11.8, 0.05, 1.8, 0.12], [11.1, 11.6, 1.45, 1.8, 0.07]], tailOne: -1, wheels: [[2.35, 0.14, -0.92, 0.16, 0.1, -0.4], [5.1, 1.38, -0.92, 0.21, 1.3, -0.2]],
    extra: (g, c) => { const { X, dz } = c; pods(g, X, dz, c.col, 4.75, 1.18, -0.16, 1.3, 0.22, 1.5); mirror((s) => { g.tube([X(5.7), s * 0.5, 1.22 + dz], [X(6.15), s * 0.72, 1.2 + dz], 0.19, 0.2, DK, 10, K.DARK); g.box(X(4.3), s * 0.66, 1.2 + dz, 0.3, 0.1, 0.42, DK, DK, K.GRATE); g.tube([X(2.7), s * 1.15, -0.25 + dz], [X(5.0), s * 1.15, -0.25 + dz], 0.14, 0.13, hex(0xb9bdb8), 8); g.box(X(3.6), s * 1.05, -0.12 + dz, 0.8, 0.3, 0.08, c.col, c.col, K.CANVAS); }); },
  },
  sh2: {
    n: 5.4, dz: -0.95, col: 0x767f85, low: 0x9aa2a6, mark: 'star', side: [7.1, 0.35, 0.36],
    body: [[0, 0.22, 0.38, 0.08, 2.2], [0.3, 0.6, 0.72, -0.14, 2.6], [0.65, 0.78, 0.9, -0.26, 2.8], [1.1, 0.9, 1.36, -0.32, 3], [1.6, 0.98, 1.48, -0.36, 3.2], [3, 1.0, 1.42, -0.42, 3.4], [5.4, 0.98, 1.32, -0.56, 3.2], [6.8, 0.8, 1.2, -0.6, 2.8], [8.4, 0.56, 0.95, -0.5, 2.5], [9.6, 0.38, 0.72, -0.4], [10.7, 0.16, 0.6, -0.15], [11.2, 0.05, 0.5, 0.15]],
    roof: [[1.75, 0.2, 1.62, 1.3, 2.6], [2.1, 0.5, 1.98, 1.3, 2.6], [2.8, 0.62, 2.24, 1.3, 2.6], [3.9, 0.62, 2.32, 1.3, 2.6], [4.9, 0.5, 2.16, 1.3, 2.4], [5.8, 0.28, 1.72, 1.25], [6.4, 0.08, 1.36, 1.15]],
    seat: [1.85, 0.45, 0.28], rotor: [3.85, [2.6], 6.7, 4, 0.27], screen: [0.68, 1.22, 0.32], panes: [[[0.65, 0.2], [0.72, 0.62], [1.15, 0.6], [1.15, 0.12]], [[1.4, 0.5], [1.65, 1.2], [2.2, 1.2], [2.0, 0.5]], [[3.35, 0.45], [3.35, 1.1], [3.95, 1.1], [3.95, 0.45]]],
    fin: [[-0.1, 9.9, 10.9, 0.24], [0.6, 9.9, 11.2, 0.24], [1.4, 10.65, 11.55, 0.2], [2.15, 11.2, 11.8, 0.14]], tr: [11.5, 2.12, 1.24, 4, 1], tail: [[10.9, 11.7, 0.1, 0.42, 0.12], [11.0, 11.7, 1.15, 0.42, 0.08]], wheels: [[2.6, 1.3, -1.15, 0.26, 0.95, -0.2], [7.75, 0, -1.15, 0.2, 0, -0.5]],
    extra: (g, c) => { const { X, dz } = c; pods(g, X, dz, c.col, 3.6, 0.78, 1.66, 2.6, 0.34); jets(g, X, dz, 3.66, 0.78, 1.66, 0.2); mirror((s) => g.tube([X(5.5), s * 0.82, 1.68 + dz], [X(6.15), s * 0.9, 1.66 + dz], 0.24, 0.22, DK, 10, K.DARK)); pods(g, X, dz, c.lite, 3.35, 1.24, -0.34, 2.6, 0.27); g.cyl(X(1.5), 0, -0.72 + dz, -0.32 + dz, 0.62, 0.55, shade(c.col, 0.72), shade(c.col, 0.7), K.CANVAS, 1, 18); g.tube([X(6.0), -1.25, 0.1 + dz], [X(7.1), -1.25, 0.1 + dz], 0.13, 0.12, hex(0xb8402f), 8); g.tube([X(7.1), -1.25, 0.1 + dz], [X(7.45), -1.25, 0.1 + dz], 0.19, 0.21, hex(0xc9b13a), 8); g.box(X(6.5), -1.0, 0.15 + dz, 0.4, 0.5, 0.06, c.col, c.col, K.CANVAS); },
  },
  ka27: {
    n: 4.9, dz: -0.9, col: 0x7f949c, low: 0x93a5ab, mark: 'red', side: [6.9, 0.85, 0.36],
    body: [[0, 0.55, 0.62, 0.0, 2.8], [0.2, 0.78, 0.95, -0.12, 3], [0.6, 0.92, 1.3, -0.28, 3.2], [1.05, 0.98, 1.52, -0.36, 3.6], [2.4, 1.0, 1.56, -0.5, 4], [6.6, 1.0, 1.56, -0.52, 4], [7.5, 0.86, 1.55, -0.24, 3.2], [8.1, 0.58, 1.52, 0.1, 2.8], [9.2, 0.36, 1.46, 0.55, 2.4], [10.0, 0.2, 1.4, 0.8]],
    roof: [[1.8, 0.62, 2.12, 1.4, 4], [2.0, 0.72, 2.22, 1.4, 4], [3.4, 0.76, 2.46, 1.4, 3.6], [5.2, 0.74, 2.48, 1.4, 3.4], [6.6, 0.6, 2.24, 1.4, 3], [7.5, 0.34, 1.84, 1.4, 2.6], [7.9, 0.1, 1.6, 1.4]],
    seat: [1.45, 0.45, 0.42], rotor: [4.2, [3.0, 4.45], 7.95, 3, 0.24], screen: [0.14, 0.96, 0.35], bars: [0, 0.24, 0.5, 0.76, 1], panes: [[[0.7, 0.68], [1.0, 1.42], [1.62, 1.42], [1.62, 0.68]], [[4.05, 0.95], [4.05, 1.32], [4.4, 1.32], [4.4, 0.95]], [[5.75, 0.95], [5.75, 1.32], [6.1, 1.32], [6.1, 0.95]]],
    tail: [[9.5, 10.5, 0.1, 0.95, 0.14], [9.5, 10.5, 1.85, 0.95, 0.12]], wheels: [[2.05, 0.6, -1.2, 0.2, 0.5, -0.4], [5.0, 1.75, -1.2, 0.32, 1.0, 0.9]],
    extra: (g, c) => coax(g, c, [9.5, 11.15, 0.38, 2.25, 1.9], [[0.05, 0.1, -0.1, -0.4], [0.3, 0.55, 0, -0.72], [0.85, 0.7, 0, -0.86], [1.4, 0.55, 0, -0.74], [1.75, 0.1, -0.1, -0.5]], [1.86, 1.86, 0.27], [3.55, 1.1, 0.0]),
  },
  ka25: {
    n: 4.3, dz: -0.2, col: 0x7b9097, low: 0x93a5ab, mark: 'red', side: [6.1, 0.5, 0.32],
    body: [[0, 0.24, 0.3, -0.06, 2.4], [0.18, 0.5, 0.56, -0.2, 2.6], [0.65, 0.68, 0.9, -0.46, 2.8], [1.2, 0.75, 1.3, -0.64, 3.1], [1.6, 0.77, 1.38, -0.72, 3.5], [2.4, 0.78, 1.36, -0.78, 3.8], [5.4, 0.76, 1.28, -0.8, 3.8], [6.1, 0.64, 1.2, -0.46, 3], [6.7, 0.44, 1.1, -0.14, 2.6], [8.2, 0.26, 0.84, 0.12], [8.9, 0.1, 0.72, 0.3]],
    roof: [[1.72, 0.6, 1.94, 1.2, 4], [1.95, 0.66, 2.02, 1.2, 4], [3.3, 0.68, 2.14, 1.2, 3.6], [4.8, 0.66, 2.12, 1.2, 3.6], [5.68, 0.6, 2.06, 1.2, 3.4]],
    seat: [1.75, 0.36, 0.06], rotor: [3.6, [2.4, 3.65], 7.87, 3, 0.22], screen: [0.88, 1.4, 0.32], bars: [0, 0.24, 0.5, 0.76, 1], panes: [[[0.48, 0.12], [0.56, 0.56], [0.9, 0.56], [0.9, 0.12]], [[1.08, 0.48], [1.42, 1.18], [1.88, 1.18], [1.88, 0.48]], [[3.0, 0.78], [3.0, 1.08], [3.35, 1.08], [3.35, 0.78]], [[4.6, 0.6], [4.6, 1.02], [5.1, 1.02], [5.1, 0.6]]],
    fin: [[0.2, 8.3, 9.3, 0.12], [1.55, 8.5, 9.3, 0.1]], tail: [[8.25, 9.05, 0.1, 0.62, 0.13], [8.25, 9.05, 1.65, 0.62, 0.11]], wheels: [[1.45, 0.72, -1.88, 0.2, 0.6, -0.2], [4.55, 1.72, -1.88, 0.31, 0.76, 0.9]],
    extra: (g, c) => coax(g, c, [8.3, 9.75, -0.42, 1.75, 1.7], [[-0.2, 0.1, -0.45, -0.8], [0.02, 0.52, -0.2, -1.04], [0.5, 0.66, -0.15, -1.12], [0.95, 0.55, -0.2, -1.06], [1.3, 0.1, -0.45, -0.8]], [1.62, 1.62, 0.25], [2.6, 0.9, -0.5]),
  },
};
/** What the two Kamovs share: endplate fins, chin radome, twin intakes over the cockpit, flotation packs and ladder struts. */
function coax(g: Geo, { col, X, dz, lite }: { col: V3; lite: V3; X: (d: number) => number; dz: number }, [l, t, z0, z1, y]: number[], dome: St[], [ix, iz, ir]: number[], [px, py, pz]: number[]) {
  loft(g, dome.map((q): St => [X(q[0]), q[1], q[2] + dz, q[3] + dz, 2.3]), () => shade(col, 0.72), { seg: 16, sub: 2 });
  mirror((s) => {
    const m = (z: number, k: number, u: number, e: number) => ({ a: [X(l + k), s * (y + 0.16), z + dz] as V3, b: [X(t - u), s * (y - 0.18), z + dz] as V3, t: e }); foil(g, [m(z0, 0.35, 0.45, 0.06), m(z0 + 0.12, 0.1, 0.12, 0.11), m((z0 + z1) / 2, 0, 0, 0.14), m(z1 - 0.12, 0.08, 0.1, 0.11), m(z1, 0.3, 0.4, 0.06)], [0, 1, 0], col, col, true); g.box(X((l + t) / 2 + 0.25), s * y, z1 - 0.4 + dz, (t - l) * 0.5, 0.17, 0.16, shade(col, 0.7), col, K.CANVAS);
    g.tube([X(ix), s * 0.34, iz + dz], [X(ix) + 0.28, s * 0.34, iz + dz], ir * 1.1, ir, lite, 12, K.CANVAS); g.tube([X(ix) + 0.29, s * 0.34, iz + dz], [X(ix) + 0.3, s * 0.34, iz + dz], ir * 0.8, ir * 0.8, DK, 12, K.DARK); g.tube([X(ix + 3.6), s * 0.6, iz + 0.12 + dz], [X(ix + 3.9), s * 0.92, iz + 0.12 + dz], 0.18, 0.2, DK, 10, K.DARK);
    g.box(X(px), s * py, pz - 0.3 + dz, 1.35, 0.28, 0.66, col, lite, K.CANVAS); for (let i = 0; i < 5; i++) g.box(X(px), s * (py + 0.145), pz - 0.22 + i * 0.12 + dz, 1.1, 0.02, 0.05, shade(col, 0.6), shade(col, 0.6), K.CANVAS); g.tube([X(px + 1.7), s * 1.12, pz + dz], [X(px + 2.6), s * 1.12, pz + dz], 0.16, 0.16, hex(0xb9bdb8), 9);
  });
}
