import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { HEAVY } from './planes_heavy.ts';
import { DK, GLASS, WHITE, badge, cutAt, foil, loft, mirror, wings } from './planes_base.ts';
import type { Fold, Mark, Sec, St } from './planes_base.ts';
import { PROPS, propPlane } from './planes_prop.ts';
import { HELOS, helo } from './planes_helo.ts';
export { rotor, rotorX } from './planes_helo.ts';

export { insignia } from './planes_base.ts';
export type { Mark, St, Sec } from './planes_base.ts';

/** Everything that makes one jet: body stations, lifting surfaces, nacelles, nozzles, colours. */
export interface Jet {
  /** national marking, a star if left out */ sign?: Mark; top: number; low: number; body: St[]; radome?: [number, number]; canopy: St[]; frames: number[]; wing: Sec[]; swept?: Sec[]; tail: Sec[]; fold?: Fold; mark: [number, number, number];
  fins: { y: number; root: [number, number, number]; tip: [number, number, number]; cant?: number; t?: number; col?: number; band?: number }[];
  nac?: { st: St[]; dark?: boolean }[]; intake?: [number, number, number, number, number, number, number]; noz?: [number, number, number, number, number][]; stores?: [number, number, number, number, number, number][]; extra?: (g: Geo, c: { top: V3; low: V3 }, state: string) => void;
}
function jet(o: Jet, state: string): Geo {
  const g = new Geo(), top = hex(o.top), low = hex(o.low), folded = state === 'folded', seg = state === 'flying' ? 24 : 14, sub = state === 'flying' ? 3 : 2;
  const skin = (x: number, up: number): V3 => (o.radome && x > o.radome[0] ? hex(o.radome[1]) : up < -0.35 ? low : top);
  loft(g, o.body, skin, { seg, sub });
  // Canopy: a smooth glass blister with metal frames and a sill.
  loft(g, o.canopy, (_, up) => (up < 0.05 ? top : GLASS), { seg, sub, kind: K.GLASS });
  const cx = (x: number): number[] => { const c = o.canopy; for (let i = 0; i < c.length - 1; i++) if (x <= c[i][0] && x >= c[i + 1][0]) { const f = (c[i][0] - x) / (c[i][0] - c[i + 1][0]); return [1, 2, 3].map((j) => c[i][j]! + (c[i + 1][j]! - c[i][j]!) * f); } return [0, 0, 0]; };
  for (const x of o.frames) { const [w, zt, zb] = cx(x), pts = Array.from({ length: 11 }, (_, i): V3 => { const a = (i / 10) * Math.PI; return [x, Math.cos(a) * w * 1.02, (zt + zb) / 2 + Math.sin(a) * ((zt - zb) / 2) * 1.03]; }); for (let i = 0; i < 10; i++) g.tube(pts[i], pts[i + 1], 0.045, 0.045, top, 5, K.CANVAS, false); }
  for (const n of o.nac ?? []) mirror((s) => loft(g, n.st, skin, { seg, sub, side: s, cap: DK }));
  if (o.intake) { const [xt, xb, y0, y1, zt, zb, len] = o.intake; mirror((s) => { const q = (x: number, y: number, z: number): V3 => [x, s * y, z], a = q(xt, y0, zt), b = q(xt, y1, zt), c = q(xb, y1, zb), d = q(xb, y0, zb), i = 0.09; for (const [p, r] of [[a, b], [b, c], [c, d], [d, a]] as [V3, V3][]) { g.tube(p, r, 0.07, 0.07, shade(top, 1.1), 5, K.CANVAS, false); const p2: V3 = [p[0] - len, p[1], p[2]], r2: V3 = [r[0] - len, r[1], r[2]]; g.quad(p, r, r2, p2, p === c ? low : top, K.CANVAS); g.quad(p2, r2, r, p, shade(low, 0.5), K.DARK); } const e = q(xt - 0.5, y0 + i, zt - i), f = q(xt - 0.5, y1 - i, zt - i), h = q(xb - 0.5, y1 - i, zb + i), k = q(xb - 0.5, y0 + i, zb + i); g.quad(e, f, h, k, DK, K.DARK); g.quad(k, h, f, e, DK, K.DARK); }); }
  wings(g, folded && o.swept ? o.swept : o.wing, shade(top, 1.03), low, folded, o.swept ? undefined : o.fold, shade(top, 1.18)); wings(g, o.tail, top, low, false);
  for (const f of o.fins) for (const s of f.y ? [1, -1] : [1]) {
    const c = f.col === undefined ? top : hex(f.col), cant = Math.tan(((f.cant ?? 0) * Math.PI) / 180), at = (k: number): { a: V3; b: V3; t: number } => { const m = (i: number) => f.root[i] + (f.tip[i] - f.root[i]) * k, y = s * (f.y + (m(2) - f.root[2]) * cant); return { a: [m(0), y, m(2)], b: [m(1), y, m(2)], t: (f.t ?? 0.24) * (1 - 0.55 * k) }; };
    if (f.band === undefined) foil(g, [at(0), at(0.5), at(0.94), at(1)], [0, 1, 0], c, c); else { foil(g, [at(0), at(0.78)], [0, 1, 0], c, c); foil(g, [at(0.78), at(0.92)], [0, 1, 0], hex(f.band), hex(f.band)); foil(g, [at(0.92), at(1)], [0, 1, 0], c, c); }
  }
  for (const [x0, x1, y, z, r] of o.noz ?? []) for (const s of y ? [1, -1] : [1]) { const n = 14, pet = hex(0x3b3a39); g.skin([[x0, r], [x0 - (x0 - x1) * 0.5, r * 1.02], [x1, r * 0.8]].map(([x, q]) => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, s * y + Math.cos(a) * q, z + Math.sin(a) * q]; })), (_, k) => shade(pet, k % 2 ? 1 : 1.35), K.STEEL); const ring = (x: number, q: number) => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, s * y + Math.cos(a) * q, z + Math.sin(a) * q]; }), A = ring(x1 + 0.02, r * 0.78), B = ring(x1 + 0.6, r * 0.6); for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.quad(A[i], A[j], B[j], B[i], hex(0x1a1614), K.DARK); g.quad(B[i], B[j], A[j], A[i], hex(0x1a1614), K.DARK); g.tri([x1 + 0.6, s * y, z], B[i], B[j], hex(0x0c0a09), K.DARK); g.tri([x1 + 0.6, s * y, z], B[j], B[i], hex(0x0c0a09), K.DARK); } }
  // Weapons and tanks: x, y, z, length, radius, colour.
  for (const [x, y, z, l, r, c] of o.stores ?? []) for (const s of y ? [1, -1] : [1]) { if (folded && o.fold && y > o.fold.y) continue; const cl = hex(c); loft(g, [[x + l / 2, 0.01, z, z], [x + l * 0.38, r * 0.75, z + r * 0.75, z - r * 0.75], [x + l * 0.25, r, z + r, z - r], [x - l * 0.35, r, z + r, z - r], [x - l / 2, r * 0.5, z + r * 0.5, z - r * 0.5]].map(([a, b, c2, d]): St => [a, b, c2, d, 2, y]), () => cl, { seg: 8, sub: 1, side: s, cap: DK }); if (r < 0.25) for (const a of [0.785, 2.356]) g.prism([[x - l * 0.34, 0], [x - l * 0.48, 1], [x - l * 0.48, -1]].map(([X, k]): P2 => [X, s * y + k * r * 2.6 * Math.cos(a) * (a > 1 ? -1 : 1)]), z - 0.01, z + 0.01, cl, cl, K.CANVAS); }
  if (!folded) { const [, y] = o.mark, q = cutAt(o.wing, y); badge(g, o.wing, q[0] + (q[1] - q[0]) * 0.42, y, 1, o.sign ? o.mark[2] : 0.45, o.sign ?? 'star'); if (o.sign && o.sign !== 'star') badge(g, o.wing, q[0] + (q[1] - q[0]) * 0.42, y, -1, o.mark[2], o.sign); }
  o.extra?.(g, { top, low }, state); return g;
}
const GULL = 0xa3aaac, BELLY = 0xd5d7d3, LOWVIS = 0x8a949a, LOWV2 = 0xa2abb0;
const w = (xl: number, xt: number, y: number, z: number, t: number): Sec => [xl, xt, y, z, t];
const JETS: Record<string, Jet> = {
  // Traced from a public three-view: 19.1 m long, 19.5 m span at 20 degrees of sweep, 75 when parked.
  f14: {
    top: GULL, low: BELLY, radome: [7.9, 0xbdb79f], mark: [-2.9, 7.0, 0.55],
    body: [[9.54, 0.02, -0.52, -0.56], [9.0, 0.2, -0.36, -0.74], [8.0, 0.42, -0.1, -0.93], [6.8, 0.62, 0.2, -1.02], [5.6, 0.74, 0.48, -1.04], [4.2, 0.82, 0.62, -1.02, 2.2], [2.8, 0.84, 0.72, -0.9, 2.3], [1, 0.76, 0.78, -0.5, 2.2], [-2, 0.62, 0.76, -0.1], [-5, 0.45, 0.7, 0], [-7.6, 0.32, 0.5, 0.05], [-9.3, 0.16, 0.36, 0.12]],
    canopy: [[6.1, 0.05, 0.42, 0.3], [5.7, 0.36, 0.72, 0.2], [5.1, 0.52, 1.05, 0.15], [4.2, 0.57, 1.24, 0.15], [3.2, 0.55, 1.2, 0.2], [2.2, 0.44, 1.04, 0.3], [1.2, 0.25, 0.86, 0.4], [0.6, 0.06, 0.76, 0.5]], frames: [5.25, 3.75, 2.0],
    // The broad flat back between the engines is the Tomcat's signature.
    nac: [
      { st: [[2.6, 1.0, 0.44, 0.1, 5, 0.75], [1, 1.32, 0.5, -0.05, 5, 0.85], [-1.5, 1.6, 0.56, -0.1, 5, 0.75], [-4.5, 1.6, 0.58, -0.08, 5, 0.75], [-6.6, 1.5, 0.5, -0.05, 5, 0.72], [-7.8, 1.25, 0.38, 0, 4, 0.7], [-8.4, 1.0, 0.3, 0.06, 4, 0.6]] },
      { st: [[0.6, 0.42, 0.4, -1.02, 4.5, 1.32], [-1.2, 0.56, 0.46, -1.06, 3.4, 1.42], [-3.5, 0.7, 0.52, -1.04, 2.6, 1.46], [-5.8, 0.76, 0.55, -0.98, 2.2, 1.42], [-7.4, 0.73, 0.52, -0.9, 2, 1.38], [-8.3, 0.66, 0.46, -0.84, 2, 1.38]], dark: true },
    ],
    intake: [3.15, 1.5, 0.94, 1.72, 0.42, -1.0, 1.3], noz: [[-8.2, -9.35, 1.38, -0.19, 0.64]],
    wing: [w(3.0, -4.3, 1.6, 0.36, 0.2), w(0.9, -4.35, 2.45, 0.38, 0.42), w(-1.24, -4.38, 3.4, 0.4, 0.38), w(-2.55, -4.5, 7.2, 0.42, 0.24), w(-3.25, -4.62, 9.3, 0.44, 0.15), w(-3.75, -4.66, 9.7, 0.44, 0.08)],
    swept: [w(3.0, -5.2, 1.6, 0.36, 0.2), w(0.9, -5.9, 2.45, 0.38, 0.4), w(-1.24, -7.0, 3.35, 0.4, 0.38), w(-5.0, -8.6, 4.3, 0.42, 0.24), w(-8.0, -9.3, 5.0, 0.43, 0.13), w(-9.0, -9.45, 5.15, 0.43, 0.07)],
    tail: [w(-5.6, -8.35, 2.0, -0.12, 0.2), w(-6.0, -9.2, 2.7, -0.12, 0.18), w(-8.3, -9.52, 4.75, -0.12, 0.09), w(-8.75, -9.5, 4.98, -0.12, 0.05)],
    fins: [{ y: 1.55, root: [-5.5, -8.85, 0.45], tip: [-8.35, -9.5, 3.3], cant: 5, col: 0x1d1f22, band: 0xc9a63a }, { y: 1.62, root: [-4.3, -7.2, -0.85], tip: [-5, -6.9, -1.5], cant: -12, t: 0.1 }],
    stores: [[2.0, 0.42, -1.18, 3.98, 0.19, 0xdcdcd4], [-1.7, 0.42, -0.72, 3.98, 0.19, 0xdcdcd4], [1.2, 2.35, -0.35, 3.66, 0.1, 0xd6d6cf]],
    extra: (g, c) => {
      // Gold trim, glove seals, spine, beaver tail, chin pod, black walkways and engine access panels.
      loft(g, [[7.6, 0.13, -0.95, -1.24], [7.1, 0.2, -0.95, -1.36], [5.9, 0.16, -0.95, -1.3]], () => c.low, { seg: 10, sub: 1, cap: DK }); g.tube([9.5, 0, -0.54], [10.2, 0, -0.55], 0.025, 0.012, DK, 5);
      loft(g, [[-7.2, 0.52, 0.42, -0.05, 4], [-8.6, 0.44, 0.3, 0.02, 4], [-9.6, 0.34, 0.2, 0.08, 4]], () => shade(c.top, 0.9), { seg: 12, sub: 1, cap: DK });
      mirror((s) => { const gold = hex(0xc9a63a); for (let i = 0; i < 8; i++) { const x = 6.9 - i * 0.55, h = [0.6, 0.655, 0.71, 0.75, 0.782, 0.808, 0.822, 0.83][i]; g.box(x, s * h, -0.2 - i * 0.015, 0.56, 0.06, 0.16, gold, gold, K.CANVAS, -s * 0.08); } g.box(-2.6, s * 1.62, 0.562, 5.2, 0.05, 0.02, shade(c.top, 0.5), shade(c.top, 0.5), K.CANVAS); g.box(-1.5, s * 2.42, 0.6, 2.2, 0.07, 0.03, DK, shade(c.top, 0.55), K.CANVAS); g.box(1.9, s * 1.32, 0.5, 1.0, 0.55, 0.02, DK, shade(c.top, 0.42), K.DARK); g.box(-6.2, s * 1.1, 0.545, 1.7, 0.1, 0.03, c.top, shade(c.top, 1.2), K.CANVAS); g.tube([-9.0, s * 1.78, 3.25], [-9.55, s * 1.78, 3.25], 0.06, 0.03, WHITE, 5); });
    },
  },
  fa18: {
    top: LOWVIS, low: LOWV2, radome: [7.35, 0x7d878d], mark: [-1.0, 4.3, 0.42],
    body: [[8.55, 0.02, -0.28, -0.32], [8, 0.2, -0.1, -0.5], [7.2, 0.38, 0.12, -0.68], [6, 0.56, 0.36, -0.82], [4.5, 0.66, 0.5, -0.88], [2.5, 0.72, 0.72, -0.9, 2.3], [0, 0.95, 0.72, -0.92, 2.6], [-3, 1.02, 0.6, -0.88, 2.8], [-5.6, 1.02, 0.42, -0.74, 2.8], [-7.2, 0.95, 0.28, -0.6, 2.8]],
    canopy: [[6.3, 0.05, 0.34, 0.2], [5.8, 0.34, 0.66, 0.1], [5, 0.47, 1.02, 0.1], [4.1, 0.49, 1.14, 0.15], [3.1, 0.42, 1.02, 0.25], [2.1, 0.12, 0.8, 0.4]], frames: [5.2, 3.1],
    nac: [{ st: [[1.75, 0.36, 0.1, -0.82, 3, 1.05], [0, 0.45, 0.2, -0.86, 3, 0.98], [-3.5, 0.5, 0.25, -0.86, 2.6, 0.72], [-6.6, 0.5, 0.2, -0.74, 2, 0.52]], dark: true }], noz: [[-7.0, -8.3, 0.52, -0.26, 0.49]],
    wing: [w(5.3, -2.6, 0.55, 0.32, 0.1), w(3.6, -2.7, 1.05, 0.32, 0.16), w(1.9, -2.75, 1.5, 0.32, 0.26), w(1.2, -2.8, 1.75, 0.32, 0.26), w(-0.75, -2.62, 5.5, 0.24, 0.12), w(-0.95, -2.6, 5.72, 0.24, 0.06)], fold: { y: 4.1, how: 'up', ang: 98 },
    tail: [w(-4.9, -7.3, 1.0, -0.12, 0.18), w(-5.6, -8.0, 1.6, -0.14, 0.15), w(-7.3, -8.55, 3.3, -0.2, 0.06)],
    fins: [{ y: 1.0, root: [-2.5, -5.4, 0.35], tip: [-4.9, -6.35, 3.05], cant: 20 }], stores: [[-0.9, 5.82, 0.24, 2.9, 0.065, 0xd2d3ce], [0.4, 0, -1.25, 5.2, 0.38, LOWV2], [-0.3, 2.9, -0.35, 3.66, 0.1, 0xd6d6cf]],
    extra: (g, c) => { mirror((s) => { g.box(0.6, s * 0.92, 0.52, 2.4, 0.1, 0.05, c.top, shade(c.top, 0.6), K.CANVAS); g.box(3.4, s * 0.98, 0.42, 2.4, 0.5, 0.012, DK, shade(c.top, 0.72), K.CANVAS, -s * 0.22); }); },
  },
  a6: {
    top: GULL, low: BELLY, radome: [6.9, 0xc8c4b2], mark: [-0.7, 5.4, 0.42],
    body: [[8.35, 0.08, -0.2, -0.35], [8.15, 0.45, 0.16, -0.68], [7.6, 0.78, 0.46, -0.98], [6.8, 0.98, 0.66, -1.12], [5.4, 1.08, 0.82, -1.16], [3, 1.06, 0.92, -1.1], [0.5, 0.9, 0.92, -0.85], [-2.5, 0.64, 0.84, -0.48], [-5.5, 0.42, 0.74, -0.12], [-7.7, 0.18, 0.62, 0.16], [-8.4, 0.06, 0.5, 0.3]],
    canopy: [[6.7, 0.1, 0.6, 0.4], [6.2, 0.56, 1.02, 0.3], [5.5, 0.74, 1.42, 0.3], [4.6, 0.76, 1.55, 0.35], [3.6, 0.66, 1.42, 0.45], [2.5, 0.3, 1.08, 0.6]], frames: [5.6, 4.0],
    nac: [{ st: [[4.4, 0.4, 0.05, -0.95, 2.6, 1.22], [3, 0.52, 0.1, -1.12, 2.4, 1.22], [0.5, 0.5, 0.02, -1.08, 2.2, 1.15], [-1.4, 0.36, -0.15, -0.85, 2, 1.02]], dark: true }],
    wing: [w(3.3, -2.0, 0.8, 0.3, 0.55), w(2.5, -2.0, 1.4, 0.3, 0.5), w(1.0, -2.05, 4, 0.28, 0.36), w(-0.75, -2.25, 7.75, 0.26, 0.2), w(-1.1, -2.2, 8.08, 0.26, 0.1)], fold: { y: 3.9, how: 'up', ang: 108 },
    tail: [w(-5.7, -7.7, 0.2, 0.5, 0.22), w(-6.95, -8.2, 2.9, 0.5, 0.12), w(-7.2, -8.15, 3.1, 0.5, 0.06)], fins: [{ y: 0, root: [-4.4, -7.7, 0.62], tip: [-7.0, -8.4, 3.55], col: 0xa3aaac, band: 0x3c5a78 }],
    stores: [[0.3, 2.5, -0.35, 3.8, 0.2, 0x5c6350], [0.1, 3.5, -0.35, 3.8, 0.2, 0x5c6350], [0.7, 0, -1.5, 5.2, 0.34, 0xd2d3ce]],
    extra: (g, c) => { g.tube([6.9, 0, 0.62], [6.75, 0, 1.15], 0.07, 0.06, c.top, 6); g.tube([6.75, 0, 1.15], [7.7, 0, 1.35], 0.06, 0.04, WHITE, 6); mirror((s) => { g.box(-1.0, s * 5.8, 0.4, 0.14, 3.6, 0.03, DK, shade(c.top, 0.55), K.CANVAS, -s * 0.24); g.box(-1.65, s * 7.9, 0.26, 1.0, 0.1, 0.1, c.top, c.top, K.CANVAS); }); },
  },
  ea6: {
    top: GULL, low: BELLY, radome: [8.1, 0xc8c4b2], mark: [-1.6, 5.4, 0.42],
    body: [[9.1, 0.08, -0.2, -0.35], [8.9, 0.45, 0.16, -0.68], [8.4, 0.78, 0.46, -0.98], [7.6, 0.98, 0.66, -1.12], [6.2, 1.08, 0.82, -1.16], [2.5, 1.06, 0.92, -1.1], [-0.4, 0.9, 0.92, -0.85], [-3.4, 0.64, 0.84, -0.48], [-6.4, 0.42, 0.74, -0.12], [-8.5, 0.18, 0.62, 0.16], [-9.0, 0.06, 0.5, 0.3]],
    canopy: [[7.5, 0.1, 0.6, 0.4], [7, 0.56, 1.02, 0.3], [6.3, 0.74, 1.42, 0.3], [5.2, 0.76, 1.52, 0.35], [4.2, 0.75, 1.5, 0.4], [3.1, 0.68, 1.42, 0.45], [2, 0.3, 1.08, 0.6]], frames: [6.4, 5, 4.6, 3.0],
    nac: [{ st: [[3.6, 0.4, 0.05, -0.95, 2.6, 1.22], [2.2, 0.52, 0.1, -1.12, 2.4, 1.22], [-0.3, 0.5, 0.02, -1.08, 2.2, 1.15], [-2.2, 0.36, -0.15, -0.85, 2, 1.02]], dark: true }],
    wing: [w(2.5, -2.8, 0.8, 0.3, 0.55), w(1.7, -2.8, 1.4, 0.3, 0.5), w(0.2, -2.85, 4, 0.28, 0.36), w(-1.55, -3.05, 7.75, 0.26, 0.2), w(-1.9, -3.0, 8.08, 0.26, 0.1)], fold: { y: 3.9, how: 'up', ang: 108 },
    tail: [w(-6.5, -8.5, 0.2, 0.5, 0.22), w(-7.75, -9.0, 2.9, 0.5, 0.12), w(-8, -8.95, 3.1, 0.5, 0.06)], fins: [{ y: 0, root: [-5.2, -8.5, 0.62], tip: [-7.6, -9.0, 3.2] }],
    stores: [[-0.5, 2.5, -0.4, 4.2, 0.3, 0xc9cbc6], [-0.7, 4.2, -0.4, 4.2, 0.3, 0xc9cbc6], [0, 0, -1.55, 4.2, 0.3, 0xc9cbc6]],
    extra: (g, c) => { loft(g, [[-6.9, 0.05, 3.5, 3.4], [-7.3, 0.28, 3.75, 3.15], [-8.6, 0.28, 3.75, 3.15], [-9.4, 0.12, 3.6, 3.3]], () => shade(c.low, 1.03), { seg: 12, sub: 2, cap: DK }); g.tube([7.6, 0.2, 0.62], [7.55, 0.2, 1.15], 0.07, 0.06, c.top, 6); g.tube([7.55, 0.2, 1.15], [8.6, 0.32, 1.35], 0.06, 0.04, WHITE, 6); },
  },
  sharrier: {
    top: 0x4a5560, low: 0xc6c9c6, radome: [6.5, 0x23282c], mark: [-1.4, 2.7, 0.5], sign: 'roundel',
    body: [[7.2, 0.06, 0.06, -0.06], [6.8, 0.26, 0.26, -0.3], [6.0, 0.42, 0.44, -0.52], [4.6, 0.56, 0.62, -0.74], [2.9, 0.74, 0.74, -0.86, 2.3], [1.4, 0.98, 0.84, -0.9, 2.6], [-0.6, 0.96, 0.84, -0.86, 2.5], [-2.8, 0.66, 0.66, -0.6], [-5, 0.36, 0.46, -0.2], [-7.1, 0.12, 0.28, 0.02]],
    canopy: [[5.5, 0.08, 0.6, 0.4], [5.0, 0.34, 0.98, 0.35], [4.3, 0.44, 1.26, 0.4], [3.6, 0.42, 1.24, 0.45], [2.8, 0.2, 0.92, 0.55]], frames: [4.75, 3.2], intake: [2.7, 2.5, 0.62, 1.3, 0.56, -0.6, 1.6],
    wing: [w(1.9, -1.9, 0.6, 0.78, 0.36), w(0.7, -2.0, 1.9, 0.62, 0.24), w(-0.9, -2.5, 3.5, 0.32, 0.13), w(-1.4, -2.5, 3.84, 0.27, 0.06)], tail: [w(-4.7, -6.5, 0.3, 0.36, 0.16), w(-5.9, -7.0, 2.1, -0.06, 0.07)], fins: [{ y: 0, root: [-3.9, -6.5, 0.4], tip: [-6.0, -7.0, 2.25] }],
    noz: [[1.0, 0.5, 1.02, -0.25, 0.3], [-1.3, -1.8, 0.96, -0.2, 0.3]], stores: [[0.1, 2.0, 0.1, 3.0, 0.2, 0x4a5560], [0.2, 2.95, 0.02, 2.85, 0.064, 0xd6d6cf]],
  },
  yak38: {
    top: 0x3f5a72, low: 0x5f7a6a, mark: [-2.4, 2.5, 0.42], sign: 'red',
    body: [[7.7, 0.06, 0.06, -0.06], [7.1, 0.28, 0.28, -0.3], [6.0, 0.48, 0.52, -0.56], [4.2, 0.66, 0.74, -0.78, 2.3], [1.5, 0.8, 0.86, -0.82, 2.6], [-1.5, 0.78, 0.84, -0.8, 2.5], [-4.4, 0.6, 0.68, -0.56], [-7.2, 0.28, 0.4, -0.12], [-7.7, 0.1, 0.3, 0]],
    canopy: [[6.0, 0.08, 0.6, 0.4], [5.5, 0.34, 0.98, 0.4], [4.8, 0.4, 1.18, 0.4], [4.1, 0.36, 1.12, 0.45], [3.2, 0.12, 0.84, 0.6]], frames: [5.2, 4.3], intake: [3.5, 3.3, 0.66, 1.18, 0.5, -0.6, 1.8],
    wing: [w(0.6, -3.0, 0.6, 0.12, 0.3), w(-0.7, -3.1, 2.2, 0.04, 0.2), w(-1.7, -3.3, 3.4, -0.04, 0.12), w(-2, -3.3, 3.64, -0.06, 0.06)], fold: { y: 2.3, how: 'up', ang: 92 }, tail: [w(-5.6, -7.2, 0.3, 0.36, 0.16), w(-6.8, -7.8, 1.9, 0.44, 0.07)], fins: [{ y: 0, root: [-4.4, -7.3, 0.5], tip: [-6.9, -8.1, 2.8] }],
    noz: [[-2.6, -3.3, 0.72, -0.5, 0.36]], stores: [[-1.0, 1.7, -0.28, 3.4, 0.14, 0xb8bcb6]],
    extra: (g, c) => { g.box(2.9, 0, 0.84, 2.0, 0.9, 0.06, shade(c.top, 0.8), DK, K.GRATE); },
  },
  a7: {
    top: GULL, low: BELLY, radome: [6.35, 0x3a3f42], mark: [-1.5, 4.2, 0.92],
    body: [[7.05, 0.1, 0.12, -0.05], [6.8, 0.3, 0.36, -0.3], [6.4, 0.46, 0.5, -0.78, 2.3], [5.4, 0.62, 0.72, -1.04, 2.5], [3.5, 0.74, 0.86, -1.12, 2.7], [0.5, 0.78, 0.92, -1.1, 2.7], [-2.5, 0.76, 0.86, -0.98, 2.5], [-5, 0.64, 0.72, -0.72, 2.2], [-6.6, 0.52, 0.54, -0.48]],
    canopy: [[5.6, 0.08, 0.72, 0.5], [5.2, 0.36, 1.02, 0.4], [4.6, 0.46, 1.32, 0.4], [3.8, 0.46, 1.38, 0.45], [2.9, 0.36, 1.22, 0.5], [1.8, 0.1, 0.95, 0.6]], frames: [4.7, 3.1], noz: [[-6.5, -7.1, 0, 0.03, 0.5]],
    wing: [w(2.7, -2.0, 0.5, 0.82, 0.42), w(2.2, -2.05, 1.1, 0.82, 0.4), w(0.5, -2.2, 3.6, 0.74, 0.26), w(-0.75, -2.35, 5.6, 0.68, 0.16), w(-1.1, -2.35, 5.9, 0.68, 0.08)], fold: { y: 3.65, how: 'up', ang: 96 },
    tail: [w(-3.7, -6.1, 0.5, 0.05, 0.2), w(-5.55, -6.75, 2.55, 0.16, 0.1), w(-5.8, -6.75, 2.76, 0.17, 0.05)], fins: [{ y: 0, root: [-2.0, -6.3, 0.78], tip: [-5.1, -6.7, 3.35], col: 0xa3aaac, band: 0x8e2f2a }],
    stores: [[0.2, 2.3, 0.05, 2.5, 0.17, 0x5c6350], [0.1, 3.1, 0.02, 2.5, 0.17, 0x5c6350], [2.4, 0.95, -0.2, 2.85, 0.064, 0xd6d6cf]],
    extra: (g, c) => { const n = 12, r = (k: number, x: number): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, Math.cos(a) * 0.42 * k, -0.45 + Math.sin(a) * 0.3 * k]; }), A = r(1.1, 6.72), B = r(0.8, 6.5); for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.tube(A[i], A[j], 0.06, 0.06, shade(c.top, 1.1), 5, K.CANVAS, false); g.tri([6.55, 0, -0.45], A[i], A[j], DK, K.DARK); g.tri([6.55, 0, -0.45], A[j], A[i], DK, K.DARK); } void B; },
  },
  e2: {
    top: GULL, low: BELLY, mark: [0.6, 8.6, 1.25],
    body: [[8.7, 0.06, -0.05, -0.2], [8.4, 0.48, 0.34, -0.6], [7.7, 0.82, 0.66, -0.94], [6.6, 1.0, 0.9, -1.1], [4, 1.06, 1.0, -1.14], [0, 1.06, 1.0, -1.12], [-3, 0.92, 0.98, -0.84], [-6, 0.56, 0.88, -0.2], [-8.3, 0.22, 0.76, 0.3]],
    canopy: [[7.8, 0.3, 0.74, 0.4], [7.4, 0.66, 1.08, 0.4], [6.8, 0.8, 1.26, 0.45], [6, 0.74, 1.16, 0.5], [5.2, 0.4, 1.02, 0.7]], frames: [7.35, 6.7], fold: { y: 4.0, how: 'back' },
    wing: [w(2.5, -1.1, 0.6, 0.98, 0.5), w(2.45, -1.1, 3.8, 1.02, 0.46), w(1.75, -0.45, 11.9, 1.22, 0.2), w(1.5, -0.3, 12.28, 1.22, 0.1)],
    tail: [w(-6.6, -8.3, 0.1, 0.8, 0.2), w(-6.8, -8.3, 2, 1.1, 0.17), w(-7.0, -8.3, 4.0, 1.42, 0.13)], fins: [{ y: 4.0, root: [-6.9, -8.5, 0.55], tip: [-7.4, -8.5, 2.6], t: 0.15 }, { y: 1.95, root: [-6.9, -8.4, 1.1], tip: [-7.3, -8.4, 2.55], t: 0.15 }],
    nac: [{ st: [[4.4, 0.3, 0.72, 0.1, 2, 3.25], [3.6, 0.48, 0.98, -0.25, 2.2, 3.25], [2, 0.52, 1.08, -0.42, 2.2, 3.25], [-0.4, 0.42, 0.98, -0.2, 2, 3.25], [-2.0, 0.22, 0.62, 0.1, 2, 3.25]], dark: true }],
    extra: (g, c, state) => {
      const x = -1.2, r = 3.66; for (const [a, b] of [[0.6, 0.75], [-0.6, 0.75], [0.6, -0.75], [-0.6, -0.75]]) g.tube([x + a, b, 0.9], [x + a * 0.6, b * 0.5, 2.2], 0.09, 0.09, c.top, 6);
      const prof: [number, number][] = [[0.02, 2.62], [r * 0.45, 2.6], [r * 0.8, 2.52], [r * 0.97, 2.38], [r, 2.28], [r * 0.96, 2.18], [r * 0.75, 2.06], [0.02, 1.98]]; g.skin(prof.map(([q, z]) => Array.from({ length: 36 }, (_, i): V3 => { const a = (i / 36) * 6.2832; return [x + Math.cos(a) * q, Math.sin(a) * q, z]; })), (i) => (i < 4 ? shade(c.top, 1.05) : c.low), K.CANVAS); g.box(x, 0, 2.6, 0.95, r * 1.1, 0.035, DK, shade(c.top, 0.72), K.CANVAS);
      mirror((s) => { const y = s * 3.25; loft(g, [[5.15, 0.02, 0.42, 0.4, 2, 3.25], [4.8, 0.22, 0.63, 0.19, 2, 3.25], [4.35, 0.3, 0.71, 0.11, 2, 3.25]], () => DK, { seg: 10, sub: 1, side: s }); if (state === 'flying') g.cyl(4.7, y, 0.4, 0.43, 0.14, 2.05, hex(0x3a3f42), hex(0x4c5254), K.GRATE, 1, 18); else for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.5; g.tube([4.7, y, 0.41], [4.7, y + Math.cos(a) * 2.05, 0.41 + Math.sin(a) * 2.05], 0.15, 0.12, DK, 5); } });
    },
  },
  s3: {
    top: GULL, low: BELLY, radome: [7.3, 0xc8c4b2], mark: [-0.6, 7.2, 1.2],
    body: [[8.15, 0.05, -0.2, -0.32], [7.8, 0.44, 0.2, -0.72], [7.1, 0.82, 0.56, -1.05], [6, 1.06, 0.84, -1.24, 2.2], [3.5, 1.12, 1.02, -1.28, 2.4], [-1, 1.12, 1.02, -1.24, 2.4], [-3.8, 0.88, 0.98, -0.8, 2.2], [-6.4, 0.48, 0.86, -0.05], [-8.1, 0.16, 0.7, 0.35]],
    canopy: [[7.1, 0.2, 0.62, 0.4], [6.6, 0.68, 1.0, 0.3], [5.9, 0.88, 1.24, 0.35], [5.0, 0.84, 1.24, 0.5], [4, 0.5, 1.08, 0.7]], frames: [6.3, 5.6, 4.9], fold: { y: 4.6, how: 'up', ang: 150 },
    wing: [w(2.3, -2.2, 0.7, 0.96, 0.6), w(2.1, -2.2, 1.4, 0.96, 0.56), w(1.1, -2.1, 4.8, 0.98, 0.42), w(-0.2, -1.85, 10.1, 1.02, 0.2), w(-0.6, -1.8, 10.45, 1.02, 0.1)],
    tail: [w(-5.3, -7.6, 0.3, 0.82, 0.24), w(-6.7, -7.95, 3.85, 0.86, 0.12), w(-7, -7.9, 4.1, 0.86, 0.06)], fins: [{ y: 0, root: [-3.6, -7.8, 0.9], tip: [-6.4, -8.1, 4.4], t: 0.34 }],
    nac: [{ st: [[2.7, 0.62, 0.42, -0.86, 2, 2.45], [2.2, 0.74, 0.54, -0.98, 2, 2.45], [0.8, 0.78, 0.58, -1.02, 2, 2.45], [-0.8, 0.6, 0.4, -0.84, 2, 2.45], [-1.7, 0.36, 0.14, -0.58, 2, 2.45]], dark: true }],
    extra: (g, c) => mirror((s) => { g.box(0.4, s * 2.45, 0.5, 1.8, 0.2, 0.4, c.top, c.top, K.CANVAS); }),
  },
};

/** Painted metal with panel lines, exhaust grime and a little wear. */
export function planeMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.08, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind;varying float vK;varying vec3 vP;varying vec3 vPN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vPN=normal;vK=kind;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vK;varying vec3 vP;varying vec3 vPN;float ph(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float pn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ph(i),ph(i+vec2(1,0)),f.x),mix(ph(i+vec2(0,1)),ph(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if(vK<9.5){float px=max(fwidth(vP.x),fwidth(vP.y)),n=1.-smoothstep(.05,.22,px);vec2 q=vP.xy/vec2(1.35,.95);q.x+=floor(q.y)*.37;float l=min(smoothstep(0.,.018+px*.6,.5-abs(fract(q.x)-.5)),smoothstep(0.,.025+px*.8,.5-abs(fract(q.y)-.5)));
      diffuseColor.rgb*=mix(1.,mix(.72,1.,l),n*.8)*(.9+.2*ph(floor(q)))*(.84+.32*pn(vP.xy*vec2(.35,1.6)));
      float soot=smoothstep(.45,.9,pn(vec2(vP.x*.25,vP.y*3.)))*smoothstep(1.,-5.,vP.x)*smoothstep(1.8,.2,abs(vP.y));diffuseColor.rgb*=1.-.3*soot;}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(vK>9.5){roughnessFactor=.12;}');
  }; return m;
}
const cache = new Map<string, Geo>();
/** state: parked on deck, folded for stowage, running up on deck, or flying with the wheels up. */
export function plane(id: string, state: 'parked' | 'folded' | 'run' | 'flying'): Geo {
  const k = id + state; let g = cache.get(k); if (!g) { g = JETS[id] || HEAVY[id] ? jet(JETS[id] ?? HEAVY[id], state) : HELOS[id] ? helo(HELOS[id], state) : propPlane(PROPS[id], state); cache.set(k, g); } return g;
}
/** A missile, nose forward, centred on its middle. */
export function missileGeo(len: number, dia: number, id = ''): Geo {
  const k = `m${id}${len}/${dia}`; let g = cache.get(k); if (g) return g; g = new Geo(); const L = len / 2, r = dia / 2, big = dia > 0.6, body = hex(id.startsWith('ss') || id.startsWith('sa') ? 0x8f9896 : 0xd9dad5), dk = hex(0x3a3f42);
  g.tube([-L, 0, 0], [L * 0.72, 0, 0], r, r, body, 10, K.CANVAS); g.tube([L * 0.72, 0, 0], [L, 0, 0], r, r * 0.12, big ? dk : body, 10, K.CANVAS); g.tube([-L - 0.02, 0, 0], [-L, 0, 0], r * 0.7, r * 0.7, dk, 10, K.DARK); const f = big ? 2.4 : 2.6;
  for (const s of [1, -1]) { g.prism([[L * 0.1, s * r * 0.6], [-L * 0.12, s * r * f * (big ? 1.5 : 1)], [-L * 0.28, s * r * f * (big ? 1.5 : 1)], [-L * 0.3, s * r * 0.6]], -0.02, 0.03, body, body, K.CANVAS); g.prism([[-L * 0.72, s * r * 0.6], [-L * 0.86, s * r * f], [-L, s * r * f], [-L, s * r * 0.6]], -0.02, 0.03, body, body, K.CANVAS); g.box(-L * 0.86, 0, s > 0 ? r * 0.8 : -r * f, len * 0.12, 0.04, r * (f - 0.8), body, body, K.CANVAS); }
  cache.set(k, g); return g;
}
