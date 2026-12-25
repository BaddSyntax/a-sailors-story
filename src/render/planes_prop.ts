import { DRESS } from './airmarks.ts';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { DK, badge, blades, crew, cutAt, foil, insignia, loft, mirror, office, onBody, squat, swung, wings } from './planes_base.ts';
import type { Fold, Mark, Row, Sec, Skin, St } from './planes_base.ts';

export { blades, onBody } from './planes_base.ts';

/**
 * Propeller aircraft, each measured from its own three-view. In the tables every length is metres AFT of the
 * spinner tip and every height is metres above the thrust line, so a table can be read straight off a drawing.
 */
export interface Prop {
  /** where the spinner tip sits ahead of the middle of the model, and how far the thrust line is raised */ n: number; dz: number;
  top: number; mid?: number; low: number; nose?: number; mark: Mark; /** wing marking: distance out, radius; body marking: distance aft, height, radius */ badge: [number, number]; side?: [number, number, number];
  body: St[]; cowl?: St[]; canopy?: St[]; frames?: number[]; /** solid panels in a long canopy */ solid?: [number, number][]; /** rows of panes, as distances aft */ rows?: Row[]; /** seats, metres aft */ seats?: number[];
  wing: Sec[]; low2?: Sec[]; fold?: Fold; tail: Sec[]; /** height, front, back, thickness */ fin: [number, number, number, number][];
  /** distance aft, radius, blades, spinner radius, spinner length */ prop: [number, number, number, number, number]; /** height of a propeller that is not on the thrust line */ pz?: number; tips?: number;
  /** wheel: distance aft, out, bottom, radius, and where the leg starts out and up */ gear?: [number, number, number, number, number, number]; fixed?: boolean; /** where fixed wheels drawn in `extra` touch the ground: distance aft, 0, height */ stand?: [number, number, number]; tailwheel?: [number, number];
  guns?: number[]; extra?: (g: Geo, c: Paint, state: string) => void;
}
export interface Paint { top: V3; mid: V3; low: V3; X: (d: number) => number; dz: number }
/** Rounded wing or tail tip: from the last straight rib (front, back, y, z, thickness) out to y1. `a` is how much of the rounding is on the leading edge. */
const tip = (l: number, t: number, y: number, z: number, th: number, y1: number, a = 0.5, z1 = z): Sec[] => [0, 0.35, 0.62, 0.82, 0.94, 1].map((f): Sec => { const k = Math.sqrt(Math.max(0.006, 1 - f * f)), c = t - l; return [l + c * (1 - k) * a, t - c * (1 - k) * (1 - a), y + (y1 - y) * f, z + (z1 - z) * f, th * (0.3 + 0.7 * k)]; });
/** The same rounding for the top of a fin. */
const crown = (z: number, l: number, t: number, th: number, z1: number, a = 0.6): [number, number, number, number][] => tip(l, t, z, 0, th, z1, a).map((q) => [q[2], q[0], q[1], q[4]]);

/** National marking wrapped on the side of a body. */
export function sideMark(g: Geo, b: Skin, x: number, z: number, r: number, mark: Mark) {
  const t = new Geo(); insignia(t, 0, 0, 0, r, mark);
  mirror((s) => { const q = (i: number): V3 => b.flank(x - s * t.p[i + 1], z + t.p[i], s, 0.035 + t.p[i + 2] * 1.6); for (let i = 0; i < t.p.length; i += 9) { const c: V3 = [t.c[i], t.c[i + 1], t.c[i + 2]], A = q(i), B = q(i + 3), C = q(i + 6), u = [B[0] - A[0], B[2] - A[2]], v = [C[0] - A[0], C[2] - A[2]]; if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-6) continue; g.tri(A, B, C, c, K.CANVAS, [0, s, 0], [0, s, 0], [0, s, 0]); } });
}
/** Four-cornered patch (window, door) laid on the side of a body. Corners are x, z. */
export function pane(g: Geo, b: Skin, q: [P2, P2, P2, P2], s: number, col: V3, kind = K.GLASS, e = 0.025, n = 4) {
  const rows = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j): V3 => { const u = i / n, v = j / n, m = (k: 0 | 1) => (q[0][k] * (1 - v) + q[1][k] * v) * (1 - u) + (q[3][k] * (1 - v) + q[2][k] * v) * u; return b.flank(m(0), m(1), s, e); }));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g.quad(rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1], col, kind);
}
/** Patch of a body between two stations and two angles, such as a windscreen. */
export function wrap(g: Geo, b: Skin, x0: number, x1: number, a0: number, a1: number, col: V3, kind = K.GLASS, e = 0.025, n = 6) {
  const p = (i: number, j: number) => b.ring(x0 + ((x1 - x0) * i) / n, a0 + ((a1 - a0) * j) / n, e); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g.quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), col, kind);
}
/** Metal frame following the skin through (x, angle) points. */
export function rib(g: Geo, b: Skin, pts: P2[], r: number, col: V3, n = 6) {
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) { const q = (f: number): V3 => b.ring(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, 0.015); g.tube(q(k / n), q((k + 1) / n), r, r, col, 4, K.CANVAS, false); }
}
/** Float with a sharp bow, flat deck, vee bottom and step. */
function floatHull(g: Geo, x0: number, x1: number, y: number, top: number, deep: number, w: number, col: V3, low: V3, s = 1) {
  const L = x0 - x1, f = (k: number, W: number, t: number, b: number, sq = 2.4): St => [x0 - L * k, W * w, top - t * deep, top - b * deep, sq, y];
  loft(g, [f(0, 0.05, 0.25, 0.4, 2), f(0.05, 0.5, 0.1, 0.62), f(0.16, 0.88, 0.02, 0.9), f(0.35, 1, 0, 1), f(0.54, 1, 0, 1.02), f(0.56, 0.98, 0, 0.8), f(0.78, 0.72, 0.02, 0.58), f(0.93, 0.34, 0.04, 0.36), f(1, 0.05, 0.08, 0.2, 2)], (_, up) => (up > 0 ? col : low), { seg: 14, sub: 2, side: s });
}
const strut = (g: Geo, a: V3, b: V3, col: V3, r = 0.055) => g.tube(a, b, r, r, col, 6, K.CANVAS);

export function propPlane(o: Prop, state: string): Geo {
  const g = new Geo(), folded = state === 'folded', air = state === 'flying', seg = air ? 24 : 14, sub = air ? 3 : 2, X = (d: number) => o.n - d, top = hex(o.top), mid = hex(o.mid ?? o.top), low = hex(o.low), c: Paint = { top, mid, low, X, dz: o.dz };
  const S = (q: St[]): St[] => q.map((a) => [X(a[0]), a[1], a[2] + o.dz, a[3] + o.dz, a[4], a[5]]), W = (q: Sec[]): Sec[] => q.map((a) => [X(a[0]), X(a[1]), a[2], a[3] + o.dz, a[4]]);
  const skin = (_: number, up: number): V3 => (up > 0.35 ? top : up > -0.5 ? mid : low), body = S(o.body), hull = new Geo(); loft(hull, body, skin, { seg, sub, cap: o.cowl ? DK : undefined });
  if (o.cowl) {
    // Radial engine: ring cowl with an open mouth, two rows of cylinders, gearbox, cowl flaps and exhausts.
    const cw = S(o.cowl), f = cw[0], b = cw[cw.length - 1], zc = (f[2] + f[3]) / 2, r = (f[2] - f[3]) / 2, col = o.nose === undefined ? skin : () => hex(o.nose!); loft(g, cw, col, { seg, sub: 2 });
    const lip = Array.from({ length: 21 }, (_, i): V3 => { const a = (i / 20) * 6.2832; return [f[0], Math.cos(a) * f[1], zc + Math.sin(a) * r]; }); for (let i = 0; i < 20; i++) { g.tube(lip[i], lip[i + 1], 0.045, 0.045, col(0, Math.sin((i / 20) * 6.28)), 5, K.CANVAS, false); g.tri([f[0] - 0.4, 0, zc], lip[i], lip[i + 1], hex(0x15181a), K.DARK); }
    for (let i = 0; i < 9; i++) for (const k of [0, 1]) { const a = ((i + k / 2) / 9) * 6.2832, x = f[0] - 0.12 - k * 0.14, q = (e: number): V3 => [x, Math.cos(a) * f[1] * e, zc + Math.sin(a) * r * e]; g.tube(q(0.3), q(0.9), 0.085, 0.1, hex(k ? 0x3b3d3d : 0x5a5d5c), 5); } g.tube([f[0] - 0.25, 0, 0 + o.dz], [f[0] + 0.12, 0, 0 + o.dz], f[1] * 0.36, f[1] * 0.2, hex(0x6f7573), 10);
    const bz = (b[2] + b[3]) / 2, br = (b[2] - b[3]) / 2; for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * 6.2832; if (Math.sin(a) < -0.75) continue; const q = (x: number, e: number, k: number): V3 => [x, Math.cos(a + k) * b[1] * e, bz + Math.sin(a + k) * br * e]; g.quad(q(b[0] + 0.05, 1.025, -0.17), q(b[0] + 0.05, 1.025, 0.17), q(b[0] - 0.2, 1.075, 0.17), q(b[0] - 0.2, 1.075, -0.17), shade(o.nose === undefined ? top : hex(o.nose), 0.82), K.CANVAS); }
    mirror((s) => { g.tube([b[0] + 0.02, s * b[1] * 0.86, bz - br * 0.52], [b[0] - 0.42, s * b[1] * 0.93, bz - br * 0.56], 0.09, 0.08, DK, 7, K.DARK); });
  }
  if (o.canopy) {
    const cp = S(o.canopy), n = cp.length, f = [X(o.canopy[0][0] + 0.12), ...(o.frames ?? []).map(X)], sol = o.solid ?? []; let e = X(o.canopy[n - 1][0]); for (const [p, q] of sol) if (q >= o.canopy[n - 1][0]) e = X(p); if (f[f.length - 1] - e > 0.15) f.push(e);
    const rows: Row[] = o.rows?.map(([p, q, l]): Row => [X(p), X(q), l]) ?? f.slice(1).map((x, i): Row => [f[i], x, i ? [0.1, 0.75, 2.39, 3.04] : [0.1, 1.1, 2.04, 3.04]]).filter(([p, q]) => !sol.some(([u, v]) => o.n - (p + q) / 2 > u && o.n - (p + q) / 2 < v)), seats: P2[] = (o.seats ?? [(o.frames?.[1] ?? o.canopy[1][0]) + 0.75]).map((d) => [X(d), 0]);
    office(g, hull, cp, rows, seats, { paint: shade(top, 1.08), glass: hex(0x3a4d55), seg: air ? 20 : 14, sub: 2, gap: 0.05, helmet: 0x7a5636, suit: o.mark === 'sun' ? 0x8a7449 : o.mark === 'cross' ? 0x66705f : 0x8a8560 });
  }
  g.add(hull);
  const wing = W(o.wing), upLow = low; wings(g, wing, shade(top, 1.03), upLow, folded, o.fold, shade(top, 1.12)); if (o.low2) wings(g, W(o.low2), top, low, folded, o.fold);
  wings(g, W(o.tail), top, low, false); foil(g, o.fin.map(([z, l, t, th]) => ({ a: [X(l), 0, z + o.dz] as V3, b: [X(t), 0, z + o.dz] as V3, t: th })), [0, 1, 0], mid, mid);
  if (!folded) { const [y, r] = o.badge, q = cutAt(wing, y); for (const s of o.mark === 'star' && !DRESS.as ? [1] : [1, -1]) badge(g, wing, q[0] + (q[1] - q[0]) * 0.44, y, s, r, o.mark); for (const y2 of o.guns ?? []) mirror((s) => { const e = cutAt(wing, y2); g.tube([e[0] - 0.1, s * y2, e[3]], [e[0] + 0.22, s * y2, e[3]], 0.035, 0.03, DK, 5); }); }
  if (o.side) sideMark(g, onBody(body), X(o.side[0]), o.side[1] + o.dz, o.side[2], o.mark);
  // Aileron and flap joints.
  if (!folded) for (const f of [0.5, 0.88]) { const y = o.wing[0][2] + (o.wing[o.wing.length - 1][2] - o.wing[0][2]) * f, e = cutAt(wing, y); mirror((s) => g.tube([e[1] + (e[0] - e[1]) * 0.27, s * y, e[3] + e[4] * 0.24], [e[1] + 0.03, s * y, e[3] + e[4] * 0.04], 0.012, 0.012, shade(top, 0.4), 4, K.CANVAS, false)); }
  const [pd, R, n, sr, sl] = o.prop, px = X(pd); if (sl > 0) { const col = o.nose === undefined ? shade(top, 0.8) : hex(o.nose); loft(g, [[X(0), 0.01, o.dz + 0.01, o.dz - 0.01], [X(sl * 0.2), sr * 0.55, o.dz + sr * 0.55, o.dz - sr * 0.55], [X(sl * 0.55), sr * 0.9, o.dz + sr * 0.9, o.dz - sr * 0.9], [X(sl), sr, o.dz + sr, o.dz - sr]], () => col, { seg: 12, sub: 2, cap: DK }); }
  if (air || state === 'run') { const t = new Geo(); blades(t, 0, 0, 0, R, n, n === 4 ? 0.785 : 1.5708, o.tips); g.movers.push({ g: t, x: px, y: 0, z: o.dz + (o.pz ?? 0), axis: 'x', rate: 60, blades: n, r: R }); } else blades(g, px, 0, o.dz + (o.pz ?? 0), R, n, n === 4 ? 0.785 : 1.5708, o.tips);
  if (o.gear && (!air || o.fixed)) mirror((s) => { const [d, y, z, r, y0, z0] = o.gear!, x = X(d), a: V3 = [x - 0.1, s * y0, z0 + o.dz], b: V3 = [x, s * y, z + r + o.dz]; g.tube(a, b, 0.085, 0.07, hex(0x9aa1a3), 7); g.tube([x - 0.55, s * y0, z0 + o.dz], [x, s * y, z + r * 2.2 + o.dz], 0.04, 0.04, hex(0x7d8486), 5); g.tube([b[0], b[1] - 0.1 * s, b[2]], [b[0], b[1] + 0.1 * s, b[2]], r, r, hex(0x1d2022), 16, K.DARK); g.tube([b[0], b[1] + 0.1 * s, b[2]], [b[0], b[1] + 0.12 * s, b[2]], r * 0.5, r * 0.45, hex(0xa9afb0), 10); });
  if (o.tailwheel && (!air || o.fixed)) { const [d, z] = o.tailwheel, x = X(d); g.tube([x + 0.2, 0, z + 0.45 + o.dz], [x, 0, z + 0.14 + o.dz], 0.05, 0.04, hex(0x8a9192), 5); g.tube([x, -0.05, z + 0.14 + o.dz], [x, 0.05, z + 0.14 + o.dz], 0.15, 0.15, DK, 10, K.DARK); }
  o.extra?.(g, c, state); const mw = o.gear ?? o.stand; if (!air && mw && o.tailwheel) { const [d, , z] = mw, [t, h] = o.tailwheel; squat(g, X(d), z + o.dz, Math.atan2(h - 0.01 - z, t - d)); } return g;
}
const mast = (g: Geo, c: Paint, d: number, z: number, h: number, to: [number, number]) => { g.tube([c.X(d), 0, z + c.dz], [c.X(d + 0.08), 0, z + h + c.dz], 0.03, 0.018, DK, 5); g.tube([c.X(d + 0.08), 0, z + h + c.dz], [c.X(to[0]), 0, to[1] + c.dz], 0.008, 0.008, DK, 3, K.CANVAS, false); };
/** Flexible gun on a ring at the back of the cockpit. */
const rearGun = (g: Geo, c: Paint, d: number, z: number, n = 1) => { for (const y of n > 1 ? [0.07, -0.07] : [0]) g.tube([c.X(d - 0.35), y, z + c.dz], [c.X(d + 0.75), y, z + 0.22 + c.dz], 0.035, 0.025, DK, 5); g.cyl(c.X(d - 0.2), 0, z - 0.12 + c.dz, z - 0.05 + c.dz, 0.36, 0.36, shade(c.top, 0.7), DK, K.CANVAS, 1, 14); };
const torpedo = (g: Geo, c: Paint, d: number, z: number, l = 5.1) => { loft(g, [[c.X(d), 0.05, z + 0.05, z - 0.05], [c.X(d + 0.12), 0.18, z + 0.18, z - 0.18], [c.X(d + 0.35), 0.225, z + 0.225, z - 0.225], [c.X(d + l * 0.72), 0.225, z + 0.225, z - 0.225], [c.X(d + l), 0.06, z + 0.06, z - 0.06]].map((q) => [q[0], q[1], q[2] + c.dz, q[3] + c.dz]), () => hex(0x8c9295), { seg: 10, sub: 1 }); g.box(c.X(d + l - 0.2), 0, z - 0.02 + c.dz, 0.35, 0.7, 0.04, DK, DK, K.CANVAS); g.box(c.X(d + l - 0.2), 0, z - 0.35 + c.dz, 0.35, 0.04, 0.7, DK, DK, K.CANVAS); };
const drop = (g: Geo, c: Paint, d: number, y: number, z: number, l: number, r: number, col: number) => loft(g, ([[0, 0.05], [0.12, 0.62], [0.35, 1], [0.6, 0.95], [1, 0.08]] as P2[]).map(([f, k]): St => [c.X(d + l * f), r * k, z + r * k + c.dz, z - r * k + c.dz, 2, Math.abs(y)]), () => hex(col), { seg: 12, sub: 2, side: y < 0 ? -1 : 1 });

/** Struts and floats out on wings that swing back go with them. `at` is the wing at the hinge: leading edge, trailing edge, distance from the middle. */
const outboard = (g: Geo, st: string | undefined, at: [number, number, number], y: number) => (s: number, draw: (g: Geo) => void) => { if (st !== 'folded') { draw(g); return; } const q = new Geo(), M = swung([[at[0], at[1], at[2], 0, 0]], { y, how: 'swing', near: 0.24 }, s); draw(q); for (let i = 0; i < q.p.length; i += 3) { const v = M(q.p[i], Math.abs(q.p[i + 1]), q.p[i + 2]); q.p[i] = v[0]; q.p[i + 1] = v[1]; q.p[i + 2] = v[2]; const nx = q.n[i]; q.n[i] = -s * q.n[i + 1]; q.n[i + 1] = s * nx; } g.add(q, 0, 0, 0); };
const SEA = 0x2b3d54, INT = 0x4d6780, WHT = 0xc9cdcb, BLUEGREY = 0x4c6275, EDSG = 0x59635a, SKY = 0xa4b2a8, IJN = 0x3b4b38, NAVYGREY = 0xa3a895;
export const PROPS: Record<string, Prop> = {
  hellcat: {
    n: 4.4, dz: 0.35, top: SEA, mid: INT, low: WHT, mark: 'star', badge: [4.7, 0.62], side: [6.7, 0.15, 0.42],
    cowl: [[0.62, 0.6, 0.6, -0.76], [0.78, 0.71, 0.73, -0.88], [1.15, 0.78, 0.83, -0.97], [1.75, 0.8, 0.9, -1.02]],
    body: [[1.6, 0.72, 0.82, -0.96], [2.2, 0.77, 0.94, -1.0, 2.2], [3.15, 0.78, 1.03, -1.01, 2.2], [3.65, 0.78, 0.84, -1.01, 2.3], [4.35, 0.76, 0.81, -1.0, 2.3], [4.7, 0.73, 1.0, -0.98, 2.2], [5.7, 0.63, 1.08, -0.92], [7, 0.48, 0.86, -0.8], [8.4, 0.31, 0.66, -0.68], [9.5, 0.14, 0.5, -0.57], [10.08, 0.03, 0.3, -0.42]],
    seats: [4.3], canopy: [[3.2, 0.1, 1.05, 0.7], [3.46, 0.37, 1.28, 0.4], [3.72, 0.43, 1.45, 0.18], [4.0, 0.43, 1.47, 0.18], [4.36, 0.42, 1.43, 0.18], [4.64, 0.37, 1.35, 0.3], [5.9, 0.1, 1.05, 0.7]], frames: [3.72, 4.02, 4.36], solid: [[4.6, 9]],
    wing: [[2.15, 5.35, 0.5, -0.42, 0.46], [2.2, 5.3, 0.95, -0.42, 0.44], [2.27, 4.98, 2.0, -0.4, 0.42], [2.45, 4.62, 4.3, -0.12, 0.33], [2.62, 4.35, 6.0, 0.08, 0.22], [2.68, 4.3, 6.3, 0.11, 0.18], [2.78, 4.27, 6.45, 0.12, 0.13], [3.0, 4.22, 6.53, 0.12, 0.05]], fold: { y: 1.98, how: 'back' },
    tail: [[8.3, 10.05, 0.1, 0.4, 0.18], [8.85, 9.98, 2.0, 0.42, 0.12], [8.98, 9.96, 2.45, 0.42, 0.1], [9.12, 9.92, 2.68, 0.42, 0.08], [9.4, 9.8, 2.84, 0.42, 0.04]], fin: [[-0.4, 9.2, 10.08, 0.14], [0.5, 8.2, 10.12, 0.2], [0.75, 8.55, 10.1, 0.18], [1.05, 8.85, 10.08, 0.16], ...crown(1.45, 9.02, 10.03, 0.13, 1.9, 0.6)],
    prop: [0.32, 2.0, 3, 0.14, 0.48], gear: [2.9, 1.65, -2.1, 0.4, 1.75, -0.45], tailwheel: [8.85, -1.08], guns: [2.4, 2.62, 2.84],
    extra: (g, c, st) => { mast(g, c, 5.0, 1.12, 0.65, [9.4, 2.0]); if (st !== 'folded') { drop(g, c, 2.3, 0, -1.32, 2.9, 0.3, INT); mirror((s) => { for (const d of [2.9, 4.1]) g.tube([c.X(d), s * 0.28, -0.88 + c.dz], [c.X(d), s * 0.16, -1.12 + c.dz], 0.025, 0.025, DK, 4); }); } },
  },
  wildcat: {
    n: 3.75, dz: 0.3, top: BLUEGREY, low: WHT, mark: 'star', badge: [4.2, 0.62], side: [5.2, 0.12, 0.4],
    cowl: [[0.27, 0.52, 0.5, -0.5], [0.42, 0.66, 0.62, -0.63], [0.8, 0.73, 0.69, -0.7], [1.4, 0.75, 0.75, -0.76]],
    body: [[1.3, 0.68, 0.7, -0.72], [1.8, 0.73, 0.81, -0.82, 2.1], [2.25, 0.73, 0.86, -0.85, 2.1], [2.7, 0.73, 0.75, -0.87, 2.2], [3.4, 0.7, 0.73, -0.8, 2.1], [3.75, 0.67, 0.94, -0.76], [4.5, 0.6, 0.96, -0.66], [5.5, 0.47, 0.8, -0.5], [6.5, 0.33, 0.66, -0.32], [7.5, 0.17, 0.5, -0.2], [8.35, 0.04, 0.3, -0.08]],
    seats: [3.22], canopy: [[2.2, 0.1, 0.86, 0.6], [2.48, 0.35, 1.06, 0.35], [2.76, 0.41, 1.26, 0.22], [3.1, 0.41, 1.26, 0.22], [3.48, 0.38, 1.21, 0.22], [3.7, 0.33, 1.14, 0.3], [5.2, 0.1, 0.83, 0.5]], frames: [2.77, 3.1, 3.45], solid: [[3.48, 9]],
    wing: [[1.68, 4.22, 0.4, 0.06, 0.42], [1.7, 4.16, 0.8, 0.07, 0.4], [1.74, 4.0, 1.86, 0.12, 0.37], [1.82, 3.75, 3.9, 0.23, 0.28], [1.88, 3.52, 5.4, 0.31, 0.2], [1.95, 3.49, 5.65, 0.32, 0.15], [2.15, 3.44, 5.8, 0.33, 0.05]], fold: { y: 1.86, how: 'back' },
    tail: [[6.9, 8.4, 0.1, 0.57, 0.15], [7.35, 8.32, 1.55, 0.57, 0.1], [7.48, 8.3, 1.9, 0.57, 0.08], [7.68, 8.24, 2.08, 0.57, 0.04]], fin: [[-0.1, 7.6, 8.42, 0.12], [0.4, 7.1, 8.45, 0.17], [0.72, 6.5, 8.43, 0.14], [1.05, 7.0, 8.4, 0.14], ...crown(1.5, 7.22, 8.35, 0.11, 1.93, 0.45)],
    prop: [0.02, 1.48, 3, 0.16, 0], gear: [1.8, 0.95, -1.78, 0.33, 0.45, -0.6], tailwheel: [7.1, -0.72], guns: [2.6, 2.85, 4.0],
    extra: (g, c) => { g.tube([c.X(0.3), 0, c.dz], [c.X(-0.3), 0, c.dz], 0.13, 0.07, hex(0x8a9192), 9); mast(g, c, 4.2, 0.95, 0.7, [7.7, 1.9]); mirror((s) => { g.box(c.X(1.95), s * 0.68, -0.48 + c.dz, 0.7, 0.08, 0.56, DK, DK, K.DARK); }); },
  },
  corsair: {
    n: 4.6, dz: 0.5, top: SEA, mid: INT, low: WHT, mark: 'star', badge: [4.5, 0.6], side: [6.7, 0.3, 0.42],
    cowl: [[0.6, 0.56, 0.58, -0.62], [0.75, 0.65, 0.68, -0.72], [1.15, 0.69, 0.71, -0.75], [1.7, 0.69, 0.72, -0.75]],
    body: [[1.55, 0.63, 0.67, -0.7], [2.2, 0.66, 0.74, -0.74, 2.1], [3.75, 0.64, 0.87, -0.68, 2.1], [4.4, 0.61, 0.7, -0.65, 2.1], [5.2, 0.57, 0.73, -0.58, 2.1], [5.6, 0.53, 1.0, -0.53], [6.2, 0.47, 1.06, -0.46], [7.8, 0.34, 0.87, -0.26], [9.0, 0.21, 0.7, 0.0], [10.0, 0.05, 0.5, 0.26], [10.12, 0.02, 0.42, 0.34]],
    seats: [4.95], canopy: [[3.84, 0.1, 0.9, 0.5], [4.15, 0.35, 1.08, 0.25], [4.5, 0.42, 1.31, 0.12], [4.72, 0.42, 1.35, 0.12], [5.1, 0.4, 1.28, 0.15], [5.4, 0.36, 1.21, 0.25], [6.4, 0.1, 0.98, 0.5]], frames: [4.48, 5.24], solid: [[5.3, 9]],
    // Inverted gull: down to the wheels, then up again.
    wing: [[2.2, 4.95, 0.45, -0.12, 0.5], [2.2, 4.88, 1.2, -0.44, 0.48], [2.2, 4.85, 2.05, -0.78, 0.46], [2.24, 4.75, 2.7, -0.74, 0.42], [2.32, 4.5, 4.2, -0.53, 0.32], ...tip(2.42, 4.3, 5.35, -0.36, 0.22, 6.25, 0.42, -0.24)], fold: { y: 2.65, how: 'up', ang: 98 },
    tail: [[8.5, 9.95, 0.1, 0.56, 0.18], ...tip(8.8, 9.7, 1.75, 0.58, 0.12, 2.5, 0.55)], fin: [[0.4, 7.8, 9.35, 0.16], [0.85, 7.72, 9.4, 0.19], [1.4, 7.88, 9.3, 0.15], ...crown(1.8, 8.0, 9.12, 0.12, 2.42, 0.5)],
    prop: [0.3, 2.0, 3, 0.15, 0.48], gear: [2.95, 2.05, -2.25, 0.4, 2.05, -0.95], tailwheel: [9.0, -0.45], guns: [3.0, 3.22, 3.44],
    extra: (g, c) => { mast(g, c, 2.8, 0.78, 0.7, [8.5, 2.4]); mirror((s) => { g.box(c.X(2.22), s * 1.0, -0.52 + c.dz, 0.1, 0.8, 0.26, DK, DK, K.DARK); }); },
  },
  avenger: {
    n: 5.2, dz: 0.55, top: SEA, mid: INT, low: WHT, mark: 'star', badge: [5.6, 0.78], side: [8.2, 0.25, 0.48],
    cowl: [[0.58, 0.62, 0.64, -0.66], [0.73, 0.72, 0.76, -0.78], [1.15, 0.79, 0.9, -0.86], [1.7, 0.81, 1.0, -0.95]],
    body: [[1.55, 0.74, 0.92, -0.9], [2.4, 0.78, 1.06, -1.03, 2.3], [2.8, 0.79, 1.12, -1.05, 2.3], [3.25, 0.79, 1.0, -1.05, 2.4], [5.8, 0.77, 1.0, -1.05, 2.4], [6.3, 0.76, 1.04, -1.05, 2.4], [7.9, 0.66, 1.05, -0.95, 2.3], [8.9, 0.52, 1.05, -0.5, 2.1], [10.2, 0.34, 0.98, -0.22], [11.2, 0.17, 0.8, 0.02], [11.9, 0.04, 0.5, 0.2]],
    seats: [3.75, 4.9], canopy: [[2.65, 0.1, 1.1, 0.8], [2.95, 0.4, 1.42, 0.5], [3.28, 0.47, 1.71, 0.32], [4.2, 0.47, 1.73, 0.32], [5.2, 0.46, 1.69, 0.35], [5.84, 0.42, 1.64, 0.35], [6.0, 0.22, 1.3, 0.6]], frames: [3.3, 3.95, 4.62, 5.0, 5.4, 5.84],
    wing: [[2.65, 6.5, 0.5, 0.0, 0.62], [2.7, 6.42, 1.1, 0.02, 0.6], [2.78, 6.3, 2.45, 0.06, 0.54], [3.25, 5.65, 5.4, 0.36, 0.36], ...tip(3.55, 5.1, 7.7, 0.58, 0.22, 8.25, 0.45)], fold: { y: 2.47, how: 'back' },
    tail: [[10.0, 12.15, 0.1, 1.06, 0.2], ...tip(10.5, 11.95, 2.4, 1.06, 0.13, 3.25, 0.7)], fin: [[0.35, 10.7, 12.0, 0.16], [1.02, 9.9, 11.97, 0.22], [1.6, 10.2, 11.88, 0.2], [2.4, 10.45, 11.74, 0.14], ...crown(2.6, 10.52, 11.7, 0.12, 3.0, 0.45)],
    prop: [0.25, 1.98, 3, 0.16, 0.43], gear: [3.25, 2.55, -2.3, 0.42, 2.2, -0.15], tailwheel: [9.7, -0.79], guns: [3.0],
    extra: (g, c, st) => {
      // Power turret behind the greenhouse, ball glass in the belly step, bomb bay doors.
      const x = c.X(6.55); loft(g, [[x + 0.55, 0.12, 1.2, 0.95], [x + 0.35, 0.44, 1.48, 0.8], [x - 0.05, 0.52, 1.6, 0.8], [x - 0.4, 0.42, 1.42, 0.8], [x - 0.6, 0.12, 1.15, 0.9]].map((q) => [q[0], q[1], q[2] + c.dz, q[3] + c.dz]), () => hex(0x46606c), { seg: 16, sub: 2, kind: K.GLASS }); const t = onBody([[x + 0.55, 0.12, 1.2 + c.dz, 0.95 + c.dz], [x + 0.35, 0.44, 1.48 + c.dz, 0.8 + c.dz], [x - 0.05, 0.52, 1.6 + c.dz, 0.8 + c.dz], [x - 0.4, 0.42, 1.42 + c.dz, 0.8 + c.dz], [x - 0.6, 0.12, 1.15 + c.dz, 0.9 + c.dz]]); for (const a of [0.9, 1.5708, 2.24]) rib(g, t, [[x + 0.5, a], [x - 0.55, a]], 0.025, shade(c.top, 1.1), 8); for (const q of [0.3, -0.25]) rib(g, t, [[x + q, 0.1], [x + q, 3.04]], 0.025, shade(c.top, 1.1), 8);
      g.tube([x - 0.2, 0.16, 1.2 + c.dz], [x - 1.35, 0.16, 1.42 + c.dz], 0.04, 0.03, DK, 6); g.box(c.X(8.45), 0, -0.78 + c.dz, 0.1, 0.5, 0.3, hex(0x46606c), hex(0x46606c), K.GLASS); mast(g, c, 4.1, 1.7, 0.6, [11.1, 2.98]); mirror((s) => { g.box(c.X(5.2), s * 0.16, -1.065 + c.dz, 4.6, 0.02, 0.02, DK, DK, K.CANVAS); if (st !== 'folded') g.tube([c.X(3.35), s * 6.2, 0.2 + c.dz], [c.X(3.9), s * 6.2, 0.2 + c.dz], 0.16, 0.1, shade(c.mid, 1.1), 8); });
    },
  },
  dauntless: {
    n: 4.2, dz: 0.35, top: BLUEGREY, low: WHT, mark: 'star', badge: [4.6, 0.66], side: [6.2, 0.13, 0.46],
    cowl: [[0.62, 0.56, 0.58, -0.62], [0.76, 0.65, 0.7, -0.74], [1.1, 0.69, 0.77, -0.79], [1.6, 0.69, 0.8, -0.8]],
    body: [[1.5, 0.63, 0.72, -0.76], [2.1, 0.66, 0.84, -0.8], [2.45, 0.66, 0.8, -0.82, 2.1], [2.85, 0.65, 0.6, -0.83, 2.2], [5.1, 0.58, 0.58, -0.71, 2.2], [5.6, 0.54, 0.79, -0.64], [6.6, 0.45, 0.76, -0.46], [8, 0.3, 0.72, -0.27], [9.2, 0.15, 0.6, -0.12], [10.05, 0.03, 0.36, 0.12]],
    seats: [3.35, 4.75], canopy: [[2.2, 0.1, 0.84, 0.5], [2.5, 0.36, 1.03, 0.2], [2.85, 0.44, 1.25, 0.0], [3.6, 0.45, 1.25, -0.02], [4.4, 0.43, 1.2, 0.0], [4.85, 0.4, 1.12, 0.05], [5.3, 0.3, 0.95, 0.15], [5.62, 0.08, 0.78, 0.4]], frames: [2.84, 3.2, 3.62, 4.14, 4.64, 4.96],
    wing: [[1.98, 5.25, 0.4, -0.5, 0.46], [2.05, 5.2, 0.8, -0.5, 0.45], [2.22, 5.17, 1.7, -0.5, 0.42], [2.47, 4.67, 4.0, -0.2, 0.32], ...tip(2.66, 4.34, 5.55, 0.0, 0.22, 6.33, 0.5, 0.08)],
    tail: [[8.1, 9.55, 0.1, 0.38, 0.17], ...tip(8.48, 9.45, 2.0, 0.38, 0.11, 2.72, 0.55)], fin: [[0.1, 8.9, 10.08, 0.13], [0.5, 8.0, 10.1, 0.18], [0.85, 8.35, 10.05, 0.17], [1.3, 8.66, 9.98, 0.13], ...crown(1.55, 8.78, 9.92, 0.11, 2.16, 0.42)],
    prop: [0.3, 1.65, 3, 0.14, 0.55], gear: [2.2, 1.5, -2.1, 0.38, 1.6, -0.5], tailwheel: [9.3, -0.55],
    extra: (g, c, st) => {
      // Perforated dive brakes, belly bomb on its swinging crutch, twin guns facing aft.
      const hole = hex(0x20262a), d = (x: number, y: number, z: number) => mirror((s) => g.cyl(x, s * y, z, z + 0.012, 0.042, 0.042, hole, hole, K.DARK, 1, 6)); for (let y = 0.8; y < 4.5; y += 0.19) for (let k = 0; k < 3; k++) { const te = y < 1.7 ? 5.18 : 5.17 - ((y - 1.7) * 0.5) / 2.3, z = y < 1.7 ? -0.5 : -0.5 + (y - 1.7) * 0.13; d(c.X(te - 0.12 - k * 0.15), y, z + 0.045 + k * 0.022 + c.dz); }
      rearGun(g, c, 5.0, 1.12, 2); drop(g, c, 2.65, 0, -1.02, 1.6, 0.18, 0x5c6350); mast(g, c, 2.05, 0.8, 0.9, [9.3, 2.15]); void st;
    },
  },
  helldiver: {
    n: 4.8, dz: 0.4, top: SEA, mid: INT, low: WHT, mark: 'star', badge: [5.4, 0.74], side: [7.7, 0.1, 0.46],
    cowl: [[0.68, 0.62, 0.6, -0.74], [0.82, 0.73, 0.72, -0.85], [1.18, 0.79, 0.8, -0.91], [1.65, 0.8, 0.84, -0.94]],
    body: [[1.5, 0.73, 0.76, -0.88], [2.4, 0.75, 0.9, -0.92, 2.2], [3.15, 0.74, 0.92, -0.92, 2.3], [3.6, 0.73, 0.55, -0.93, 2.4], [6.0, 0.68, 0.53, -0.88, 2.4], [7.05, 0.6, 0.54, -0.76, 2.2], [7.4, 0.56, 0.94, -0.71, 2.1], [8.6, 0.38, 0.95, -0.42], [9.8, 0.2, 0.86, -0.12], [10.9, 0.04, 0.6, 0.25]],
    seats: [4.2, 6.3], canopy: [[3.0, 0.1, 0.94, 0.6], [3.3, 0.4, 1.1, 0.1], [3.56, 0.46, 1.23, -0.1], [4.6, 0.47, 1.25, -0.12], [5.6, 0.46, 1.24, -0.12], [6.6, 0.44, 1.21, -0.1], [7.1, 0.41, 1.17, -0.05], [7.32, 0.33, 1.1, 0.1], [7.5, 0.1, 0.96, 0.5]], frames: [3.55, 3.86, 4.18, 4.7, 5.25, 5.8, 6.1, 6.5, 6.82, 7.12], solid: [[4.72, 5.23], [7.16, 8]],
    wing: [[3.05, 6.7, 0.5, -0.42, 0.55], [3.08, 6.6, 0.9, -0.42, 0.52], [3.18, 6.05, 3.2, -0.4, 0.44], [3.24, 5.65, 5.0, -0.2, 0.33], ...tip(3.3, 5.15, 6.75, 0.0, 0.22, 7.58, 0.28, 0.1)], fold: { y: 3.2, how: 'up', ang: 98 },
    tail: [[8.15, 10.72, 0.1, 0.8, 0.2], ...tip(9.07, 10.62, 2.05, 0.8, 0.13, 2.95, 0.5)], fin: [[0.4, 9.6, 10.9, 0.15], [0.9, 8.4, 11.1, 0.22], [1.4, 8.75, 11.1, 0.18], ...crown(1.95, 9.05, 10.98, 0.14, 2.9, 0.5)],
    prop: [0.42, 1.83, 4, 0.3, 0.55], gear: [3.4, 2.1, -2.15, 0.42, 2.0, -0.5], tailwheel: [10.0, -0.65], guns: [2.4],
    extra: (g, c) => { const hole = hex(0x20262a); mirror((s) => { for (let y = 1.05; y < 4.7; y += 0.2) for (let k = 0; k < 3; k++) { const te = 6.55 - (y - 0.9) * 0.23, z = -0.42 + Math.max(0, y - 3.2) * 0.11; g.cyl(c.X(te - 0.14 - k * 0.16), s * y, z + 0.055 + k * 0.022 + c.dz, z + 0.07 + k * 0.022 + c.dz, 0.042, 0.042, hole, hole, K.DARK, 1, 6); } }); rearGun(g, c, 6.95, 1.0, 2); mast(g, c, 2.45, 0.86, 0.95, [10.1, 2.88]); },
  },
  zero: {
    n: 3.9, dz: 0.25, top: NAVYGREY, low: 0xb0b3a3, nose: 0x1f2329, mark: 'sun', badge: [4.6, 0.6], side: [5.8, 0.02, 0.38],
    cowl: [[0.5, 0.5, 0.45, -0.52], [0.62, 0.6, 0.56, -0.64], [1, 0.65, 0.62, -0.7], [1.5, 0.65, 0.63, -0.72]],
    body: [[1.4, 0.6, 0.58, -0.68], [1.95, 0.62, 0.68, -0.68], [2.35, 0.61, 0.48, -0.67, 2.1], [4.05, 0.52, 0.46, -0.62, 2.1], [4.55, 0.48, 0.66, -0.6], [5.8, 0.38, 0.6, -0.52], [7, 0.27, 0.5, -0.42], [8.2, 0.13, 0.36, -0.25], [9.05, 0.02, 0.06, -0.04]],
    seats: [3.2], canopy: [[1.96, 0.08, 0.69, 0.4], [2.2, 0.33, 0.87, 0.1], [2.48, 0.39, 1.0, -0.02], [2.85, 0.4, 1.06, -0.05], [3.3, 0.38, 1.01, -0.03], [3.8, 0.32, 0.88, 0.05], [4.25, 0.2, 0.75, 0.2], [4.55, 0.06, 0.66, 0.4]], frames: [2.42, 2.84, 3.24, 3.52, 3.86],
    wing: [[1.54, 4.2, 0.3, -0.42, 0.34], [1.57, 4.03, 0.8, -0.4, 0.33], [1.68, 3.74, 2.6, -0.2, 0.26], ...tip(1.8, 3.32, 4.85, 0.06, 0.17, 6.0, 0.48, 0.18)], fold: { y: 5.5, how: 'up', ang: 175 },
    tail: [[6.6, 8.2, 0.1, 0.2, 0.13], ...tip(7.1, 7.98, 1.7, 0.2, 0.09, 2.25, 0.55)], fin: [[0, 7.4, 8.95, 0.09], [0.45, 6.8, 8.85, 0.14], [0.8, 7.2, 8.75, 0.12], ...crown(1.35, 7.55, 8.58, 0.09, 1.92, 0.5)],
    prop: [0.28, 1.45, 3, 0.29, 0.5], tips: 0xa8262a, gear: [2.0, 1.72, -2.0, 0.3, 1.8, -0.35], tailwheel: [8.4, -0.62], guns: [2.15],
    extra: (g, c, st) => { mast(g, c, 4.2, 0.78, 0.5, [8.0, 1.88]); if (st !== 'folded') { drop(g, c, 1.9, 0, -0.99, 1.9, 0.27, NAVYGREY); g.box(c.X(2.7), 0, -0.8 + c.dz, 0.5, 0.1, 0.16, c.low, c.low, K.CANVAS); } g.box(c.X(1.15), 0, -0.86 + c.dz, 0.7, 0.34, 0.2, hex(0x1f2329), DK, K.CANVAS); mirror((s) => g.tube([c.X(0.95), s * 0.16, 0.62 + c.dz], [c.X(2.0), s * 0.16, 0.7 + c.dz], 0.03, 0.03, DK, 5)); },
  },
  val: {
    n: 4.4, dz: 0.2, top: IJN, low: 0xa9ada0, nose: 0x1f2329, mark: 'sun', badge: [5.6, 0.62], side: [6.2, 0.0, 0.42],
    cowl: [[0.48, 0.44, 0.48, -0.48], [0.6, 0.53, 0.57, -0.58], [0.9, 0.57, 0.61, -0.62], [1.3, 0.57, 0.62, -0.63]],
    body: [[1.2, 0.52, 0.57, -0.68], [2.0, 0.54, 0.69, -0.73], [2.5, 0.54, 0.7, -0.73], [2.9, 0.54, 0.6, -0.73, 2.1], [5, 0.5, 0.56, -0.69, 2.1], [5.8, 0.45, 0.6, -0.61], [6.5, 0.4, 0.55, -0.55], [8, 0.25, 0.46, -0.36], [9.2, 0.12, 0.3, -0.18], [10.2, 0.02, 0.04, -0.03]],
    seats: [3.35, 4.35], canopy: [[2.4, 0.08, 0.7, 0.4], [2.64, 0.32, 0.85, 0.25], [2.88, 0.38, 1.01, 0.2], [3.7, 0.38, 1.02, 0.2], [4.5, 0.36, 0.98, 0.2], [5.2, 0.3, 0.84, 0.22], [5.95, 0.08, 0.61, 0.4]], frames: [2.88, 3.15, 3.42, 3.72, 4.0, 4.3, 4.62, 5.0, 5.4],
    // Near-elliptical wing with a long rounded tip that folds.
    wing: [[1.8, 5.55, 0.3, -0.5, 0.42], [1.91, 4.95, 0.95, -0.49, 0.4], [1.97, 4.92, 2.2, -0.4, 0.36], [2.12, 4.85, 3.5, -0.26, 0.3], [2.31, 4.66, 4.8, -0.1, 0.23], [2.55, 4.4, 5.8, 0.02, 0.17], [2.78, 4.1, 6.5, 0.1, 0.12], [2.94, 3.86, 6.92, 0.15, 0.08], [3.06, 3.66, 7.1, 0.16, 0.05], [3.2, 3.45, 7.19, 0.17, 0.03]], fold: { y: 5.5, how: 'up', ang: 98 },
    tail: [[8.2, 10.05, 0.1, 0.02, 0.15], [8.35, 10.05, 0.6, 0.02, 0.13], ...tip(8.62, 9.98, 1.3, 0.02, 0.1, 2.38, 0.55)], fin: [[0.05, 8.6, 10.1, 0.1], [0.5, 6.3, 10.08, 0.14], [0.68, 7.0, 10.06, 0.1], [0.8, 8.1, 10.03, 0.12], [0.9, 8.35, 10.0, 0.13], ...crown(1.2, 8.52, 9.95, 0.11, 1.94, 0.5)],
    prop: [0.28, 1.55, 3, 0.12, 0.45], tips: 0xa8262a, tailwheel: [9.4, -0.72], fixed: true, stand: [2.35, 0, -1.85],
    extra: (g, c) => {
      // Fixed undercarriage in big teardrop spats, dive brakes under the front spar, bomb.
      mirror((s) => { loft(g, ([[1.85, 0.04, -1.2, -1.35], [2.03, 0.16, -0.94, -1.6], [2.36, 0.21, -0.83, -1.75], [2.75, 0.19, -0.86, -1.68], [3.12, 0.1, -1.0, -1.42], [3.38, 0.02, -1.15, -1.25]] as number[][]).map((q): St => [c.X(q[0]), q[1], q[2] + c.dz, q[3] + c.dz, 2, 1.7]), () => c.low, { seg: 14, sub: 2, side: s }); g.tube([c.X(2.35), s * 1.7 - 0.09, -1.52 + c.dz], [c.X(2.35), s * 1.7 + 0.09, -1.52 + c.dz], 0.33, 0.33, DK, 14, K.DARK); loft(g, [[c.X(2.2), 0.13, 0, 0], [c.X(2.7), 0.03, 0, 0]].map((q) => [q[0], q[1], -0.45 + c.dz, -1.05 + c.dz, 3, 1.7] as St), () => c.low, { seg: 10, sub: 1, side: s }); g.box(c.X(2.35), s * 3.1, -0.62 + c.dz, 0.14, 1.9, 0.05, c.low, c.low, K.CANVAS); });
      drop(g, c, 2.4, 0, -0.95, 1.7, 0.18, 0x3b3f3f); mirror((s) => { for (const d of [2.7, 3.4]) g.tube([c.X(d), s * 0.2, -0.66 + c.dz], [c.X(d), s * 0.14, -0.88 + c.dz], 0.025, 0.025, DK, 4); }); rearGun(g, c, 5.3, 0.8); mast(g, c, 3.9, 1.0, 0.45, [9.3, 1.92]);
    },
  },
  kate: {
    n: 4.4, dz: 0.4, top: IJN, low: 0xa9ada0, nose: 0x1f2329, mark: 'sun', badge: [5.6, 0.68], side: [7.0, 0.08, 0.34],
    cowl: [[0.4, 0.44, 0.42, -0.48], [0.52, 0.52, 0.53, -0.56], [0.8, 0.56, 0.59, -0.62], [1.1, 0.56, 0.61, -0.63]],
    body: [[0.95, 0.52, 0.54, -0.6], [1.75, 0.55, 0.66, -0.66], [2.2, 0.55, 0.5, -0.7, 2.1], [4.8, 0.53, 0.5, -0.63, 2.1], [5.4, 0.48, 0.53, -0.57], [5.85, 0.44, 0.63, -0.52], [6.2, 0.41, 0.61, -0.47], [7.6, 0.28, 0.5, -0.32], [9, 0.13, 0.34, -0.14], [10.25, 0.02, 0.03, -0.03]],
    seats: [2.95, 3.9, 5.0], canopy: [[1.78, 0.08, 0.66, 0.4], [2.02, 0.33, 0.82, 0.15], [2.26, 0.39, 0.95, 0.08], [3.6, 0.4, 0.96, 0.08], [4.8, 0.38, 0.94, 0.08], [5.3, 0.34, 0.9, 0.1], [5.85, 0.08, 0.64, 0.4]], frames: [2.26, 2.86, 3.45, 4.0, 4.6, 5.24],
    wing: [[2.03, 6.2, 0.3, -0.45, 0.44], [2.04, 5.17, 0.95, -0.44, 0.42], [2.2, 4.78, 3.2, -0.42, 0.36], [2.36, 4.5, 5.1, -0.18, 0.27], ...tip(2.48, 4.25, 6.7, 0.02, 0.17, 7.76, 0.5, 0.14)], fold: { y: 3.5, how: 'up', ang: 160 },
    tail: [[8.32, 10.02, 0.1, 0.05, 0.15], ...tip(8.88, 9.77, 1.95, 0.05, 0.1, 2.65, 0.5)], fin: [[0, 8.9, 10.15, 0.09], [0.4, 8.2, 10.02, 0.15], [1.0, 8.58, 9.88, 0.12], ...crown(1.3, 8.78, 9.78, 0.1, 1.75, 0.5)],
    prop: [0.08, 1.63, 3, 0.12, 0.25], tips: 0xa8262a, gear: [2.7, 1.9, -2.15, 0.36, 1.85, -0.5], tailwheel: [9.6, -0.6],
    extra: (g, c, st) => { if (st !== 'folded') torpedo(g, c, 0.95, -0.95); rearGun(g, c, 5.55, 0.86); mast(g, c, 5.0, 0.95, 0.55, [9.2, 1.74]); },
  },
  ar196: {
    n: 4.34, dz: 0.72, top: 0x46543f, low: 0x9fb4bb, mark: 'cross', badge: [4.4, 0.62], side: [6.33, -0.07, 0.34],
    cowl: [[0.62, 0.62, 0.47, -0.62], [0.72, 0.74, 0.58, -0.72], [1.09, 0.8, 0.62, -0.77], [1.58, 0.76, 0.56, -0.74]],
    body: [[1.4, 0.6, 0.58, -0.68], [2.37, 0.68, 0.67, -0.76, 2.2], [2.62, 0.72, 0.45, -0.78, 2.4], [4.71, 0.7, 0.38, -0.75, 2.4], [4.93, 0.68, 0.34, -0.73, 2.4], [5.88, 0.6, 0.33, -0.62, 2.3], [7.24, 0.46, 0.34, -0.45, 2.2], [8.51, 0.3, 0.24, -0.32], [9.86, 0.05, 0.14, 0.04]],
    seats: [3.48, 4.48], canopy: [[2.4, 0.12, 0.67, 0.27], [2.62, 0.4, 0.83, 0.18], [2.82, 0.45, 0.97, 0.18], [3.8, 0.46, 0.97, 0.18], [4.62, 0.44, 0.91, 0.18], [4.87, 0.38, 0.68, 0.18]], frames: [2.81, 3.26, 3.71, 4.16, 4.6],
    wing: [[2.31, 5.02, 0.5, -0.54, 0.42], [2.37, 4.93, 0.9, -0.52, 0.4], [2.46, 4.78, 3.0, -0.4, 0.34], ...tip(2.5, 4.58, 5.35, -0.26, 0.25, 6.2, 0.3, -0.2)], fold: { y: 2.45, how: 'back' },
    tail: [[8.55, 10.18, 0.1, 0.11, 0.16], ...tip(8.96, 10.14, 1.75, 0.11, 0.1, 2.5, 0.5)], fin: [[-0.05, 8.69, 9.46, 0.12], [0.33, 7.92, 9.52, 0.15], [0.77, 8.14, 9.61, 0.14], ...crown(1.3, 8.3, 9.46, 0.12, 1.86, 0.35)],
    prop: [0.38, 1.48, 3, 0.32, 0.56],
    extra: (g, c) => {
      mirror((s) => { floatHull(g, c.X(-0.68), c.X(6.43), 1.55, -1.95 + c.dz, 0.8, 0.42, c.top, c.low, s); const T = -1.97 + c.dz, y = s * 1.55; strut(g, [c.X(1.95), s * 0.5, -0.71 + c.dz], [c.X(1.95), y, T], c.top, 0.09); strut(g, [c.X(4.03), s * 0.5, -0.68 + c.dz], [c.X(4.03), y, T], c.top, 0.08); strut(g, [c.X(2.85), s * 2.4, -0.5 + c.dz], [c.X(1.99), y, T], c.top, 0.06); strut(g, [c.X(2.9), s * 2.4, -0.5 + c.dz], [c.X(3.8), y, T], c.top, 0.06); g.box(c.X(6.24), y, -2.49 + c.dz, 0.4, 0.04, 0.4, c.top, c.top, K.CANVAS); });
      g.tube([c.X(1.95), -1.55, -2.08 + c.dz], [c.X(1.95), 1.55, -2.08 + c.dz], 0.05, 0.05, c.low, 5); rearGun(g, c, 5.38, 0.45, 2); mast(g, c, 2.9, 0.95, 0.38, [8.96, 1.97]);
    },
  },
  pete: {
    n: 3.9, dz: 0.87, top: IJN, low: 0xa9ada0, nose: 0x1f2329, mark: 'sun', badge: [4.1, 0.5], side: [5.93, 0.05, 0.4],
    cowl: [[0.41, 0.46, 0.44, -0.46], [0.52, 0.55, 0.52, -0.54], [0.87, 0.59, 0.56, -0.57], [1.28, 0.58, 0.55, -0.57]],
    body: [[1.19, 0.53, 0.56, -0.57], [1.92, 0.54, 0.68, -0.62], [2.5, 0.53, 0.72, -0.64], [2.95, 0.52, 0.5, -0.64, 2.1], [3.8, 0.49, 0.62, -0.6, 2.1], [4.2, 0.47, 0.66, -0.58, 2.1], [4.95, 0.42, 0.52, -0.5], [5.65, 0.36, 0.44, -0.42], [6.93, 0.22, 0.33, -0.25], [8.03, 0.09, 0.24, -0.09], [8.57, 0.02, 0.11, 0.02]],
    seats: [3.24, 4.51], canopy: [[2.51, 0.1, 0.57, 0.27], [2.74, 0.32, 0.78, 0.27], [2.96, 0.35, 0.89, 0.27], [3.37, 0.34, 0.84, 0.27], [3.92, 0.28, 0.67, 0.27], [4.2, 0.12, 0.53, 0.27]], frames: [2.72, 2.95, 3.19],
    // Two wings of nearly equal span with rounded tips, one broad strut between them on each side.
    wing: [[1.88, 3.62, 0.02, 1.3, 0.24], [1.88, 3.62, 1.4, 1.3, 0.24], [1.93, 3.56, 2.9, 1.35, 0.22], ...tip(2.0, 3.46, 4.2, 1.4, 0.18, 5.5, 0.45, 1.46)], fold: { y: 1.5, how: 'swing', near: 0.24 },
    low2: [[2.35, 4.15, 0.05, -0.5, 0.24], [2.4, 4.08, 2.6, -0.38, 0.21], ...tip(2.48, 3.95, 3.9, -0.31, 0.17, 5.1, 0.5, -0.25)],
    tail: [[7.07, 8.3, 0.08, 0.18, 0.13], ...tip(7.3, 8.32, 0.9, 0.18, 0.1, 1.75, 0.55)], fin: [[0.14, 7.2, 8.57, 0.1], [0.41, 6.57, 8.59, 0.13], [0.82, 7.02, 8.53, 0.12], ...crown(1.41, 7.41, 8.39, 0.1, 1.96, 0.55)],
    prop: [0.24, 1.36, 3, 0.16, 0.41], tips: 0xa8262a,
    extra: (g, c, st) => {
      const X = c.X, z = c.dz, out = outboard(g, st, [X(1.93), X(3.6), 1.5], 1.5); floatHull(g, X(-0.85), X(6.29), 0, -1.41 + z, 0.93, 0.44, c.top, c.low); g.prism([[X(1.82), 0], [X(2.14), 0.13], [X(3.28), 0.1], [X(4.1), 0], [X(3.28), -0.1], [X(2.14), -0.13]], -1.53 + z, -0.46 + z, c.mid, c.mid, K.CANVAS); g.box(X(6.16), 0, -1.92 + z, 0.42, 0.05, 0.62, c.top, c.top, K.CANVAS);
      mirror((s) => { out(s, (g) => g.prism([[X(2.39), s * 3.45 - 0.045], [X(3.42), s * 3.45 - 0.03], [X(3.42), s * 3.45 + 0.03], [X(2.39), s * 3.45 + 0.045]], -0.33 + z, 1.35 + z, c.top, c.top, K.CANVAS)); for (const d of [2.01, 3.01]) strut(g, [X(d + 0.15), s * 0.42, 0.46 + z], [X(d), s * 0.62, 1.3 + z], c.top, 0.045);
        out(s, (g) => { floatHull(g, X(2.1), X(4.1), 4.05, -1.28 + z, 0.38, 0.22, c.top, c.low, s); for (const d of [2.69, 3.33]) strut(g, [X(d), s * 4.05, -0.36 + z], [X(d), s * 4.05, -1.32 + z], c.low, 0.045); strut(g, [X(3.01), s * 3.3, -0.38 + z], [X(3.01), s * 4.0, -1.3 + z], c.low, 0.03); }); });
      g.cyl(X(4.51), 0, 0.47 + z, 0.6 + z, 0.33, 0.32, c.top, hex(0x1e1b17), K.CANVAS, 1, 14); rearGun(g, c, 4.83, 0.6); mast(g, c, 3.92, 0.66, 0.46, [8.03, 1.64]);
    },
  },
  jake: {
    n: 4.61, dz: 0.8, top: IJN, low: 0xa9ada0, nose: 0x1f2329, mark: 'sun', badge: [5.4, 0.62], side: [7.05, -0.02, 0.45],
    cowl: [[0.42, 0.5, 0.49, -0.51], [0.55, 0.6, 0.58, -0.6], [0.94, 0.64, 0.62, -0.64], [1.46, 0.63, 0.61, -0.64]],
    body: [[1.36, 0.57, 0.56, -0.64], [2.26, 0.58, 0.65, -0.73], [2.6, 0.58, 0.66, -0.74], [3.0, 0.57, 0.48, -0.75, 2.2], [5.26, 0.52, 0.47, -0.68, 2.2], [5.85, 0.48, 0.48, -0.62, 2.1], [6.2, 0.45, 0.59, -0.58], [6.86, 0.4, 0.57, -0.5], [8.46, 0.24, 0.52, -0.28], [9.78, 0.1, 0.39, -0.08], [10.53, 0.02, 0.26, 0.09]],
    seats: [3.1, 4.32, 5.45], canopy: [[2.5, 0.1, 0.66, 0.33], [2.76, 0.36, 0.84, 0.1], [3.02, 0.41, 1.0, 0.02], [3.95, 0.41, 1.0, 0.02], [5.08, 0.39, 0.95, 0.02], [5.78, 0.36, 0.91, 0.02], [6.05, 0.24, 0.8, 0.15], [6.22, 0.08, 0.6, 0.33]], frames: [3.02, 3.34, 3.7, 4.02, 4.4, 4.84, 5.26, 5.74],
    wing: [[2.42, 5.5, 0.35, -0.49, 0.46], [2.44, 5.22, 1.6, -0.42, 0.42], [2.44, 4.96, 3.6, -0.23, 0.33], ...tip(2.44, 4.6, 5.4, -0.04, 0.24, 7.25, 0.4, 0.15)], fold: { y: 3.6, how: 'up', ang: 98 },
    tail: [[8.46, 10.39, 0.1, 0.42, 0.15], ...tip(8.85, 10.31, 1.3, 0.42, 0.11, 2.25, 0.55)], fin: [[0.19, 8.84, 10.43, 0.11], [0.49, 8.41, 10.48, 0.15], [0.94, 8.7, 10.43, 0.14], ...crown(1.5, 8.98, 10.34, 0.12, 2.11, 0.55)],
    prop: [0.24, 1.55, 3, 0.16, 0.42], tips: 0xa8262a,
    extra: (g, c) => {
      const X = c.X, z = c.dz; mirror((s) => { floatHull(g, X(-0.56), X(7.28), 1.75, -1.83 + z, 0.94, 0.42, c.top, c.low, s); const T = -1.93 + z, y = s * 1.75; for (const [d, d2] of [[2.58, 2.35], [4.09, 4.32]]) strut(g, [X(d), y, -0.47 + z], [X(d2), y, T], c.low, 0.09); strut(g, [X(2.63), s * 0.45, -0.66 + z], [X(2.35), y, T], c.low, 0.05); strut(g, [X(4.14), s * 0.45, -0.66 + z], [X(4.32), y, T], c.low, 0.05); g.box(X(7.28), y, -2.46 + z, 0.42, 0.05, 0.6, c.top, c.top, K.CANVAS); });
      rearGun(g, c, 6.06, 0.68); mast(g, c, 4.14, 0.99, 0.47, [9.59, 1.93]);
    },
  },
  fulmar: {
    n: 5.1, dz: 0.4, top: EDSG, low: SKY, mark: 'roundel', badge: [5.6, 0.66], side: [8.6, 0.25, 0.4],
    body: [[0.42, 0.25, 0.26, -0.3], [0.8, 0.38, 0.36, -0.5, 2.2], [1.6, 0.5, 0.5, -0.78, 2.3], [2.7, 0.6, 0.57, -0.98, 2.3], [3.8, 0.63, 0.55, -0.92, 2.3], [5.6, 0.63, 0.55, -0.78, 2.3], [7.2, 0.58, 0.6, -0.56, 2.2], [9, 0.42, 0.7, -0.24], [10.6, 0.25, 0.72, 0.08], [12.1, 0.04, 0.6, 0.38]],
    seats: [3.6, 5.6], canopy: [[2.55, 0.1, 0.56, 0.3], [2.8, 0.38, 0.76, 0.3], [3.05, 0.46, 0.92, 0.3], [4.4, 0.47, 0.92, 0.3], [5.6, 0.46, 0.9, 0.3], [6.9, 0.44, 0.88, 0.3], [7.4, 0.34, 0.8, 0.3], [8.2, 0.1, 0.68, 0.3]], frames: [2.78, 3.08, 3.6, 4.55, 4.95, 5.3, 5.65, 6.0, 6.35, 6.7, 6.95], solid: [[3.65, 4.5], [7, 9]],
    wing: [[2.85, 6.4, 0.35, -0.55, 0.48], [2.95, 6.1, 0.9, -0.54, 0.46], [3.05, 5.9, 1.98, -0.5, 0.42], [3.3, 5.6, 4.4, -0.24, 0.3], ...tip(3.5, 5.35, 6.3, -0.02, 0.2, 7.07, 0.45, 0.04)], fold: { y: 1.98, how: 'back', lift: 0.12 },
    tail: [[9.45, 11.1, 0.1, 0.42, 0.18], ...tip(9.85, 11.0, 1.95, 0.42, 0.12, 2.7, 0.55)], fin: [[0.3, 10.5, 12.1, 0.12], [0.75, 9.85, 12.05, 0.18], [1.3, 10.3, 11.95, 0.15], ...crown(1.6, 10.52, 11.88, 0.12, 2.08, 0.5)],
    prop: [0.25, 1.65, 3, 0.25, 0.45], gear: [2.75, 1.75, -2.15, 0.36, 1.7, -0.6], tailwheel: [10.8, -0.34], guns: [2.5, 2.75, 3.0, 3.25],
    extra: (g, c) => { const x = c.X; g.box(x(2.15), 0, -1.06 + c.dz, 1.35, 0.55, 0.3, c.low, c.low, K.CANVAS); g.box(x(1.46), 0, -1.02 + c.dz, 0.05, 0.46, 0.22, DK, DK, K.DARK); mirror((s) => { for (let i = 0; i < 6; i++) g.tube([x(0.95 + i * 0.16), s * 0.43, 0.08 + c.dz], [x(1.08 + i * 0.16), s * 0.54, 0.1 + c.dz], 0.05, 0.045, hex(0x5a4a40), 5, K.DARK); }); mast(g, c, 4.45, 0.9, 0.65, [11.2, 2.05]); },
  },
  swordfish: {
    n: 4.3, dz: 0.45, top: EDSG, mid: 0x6b7770, low: SKY, mark: 'roundel', badge: [5.2, 0.7], side: [6.9, 0.1, 0.42],
    // Pegasus engine in a narrow ring, with the fabric body starting well behind it.
    cowl: [[0.35, 0.62, 0.64, -0.62], [0.42, 0.7, 0.7, -0.7], [0.7, 0.71, 0.71, -0.71], [0.95, 0.7, 0.7, -0.7]],
    body: [[0.9, 0.4, 0.4, -0.45], [1.4, 0.5, 0.56, -0.58, 2.2], [2.0, 0.56, 0.78, -0.66, 2.4], [3.2, 0.58, 0.92, -0.68, 2.6], [4.1, 0.58, 0.8, -0.66, 2.8], [5.8, 0.55, 0.7, -0.52, 2.8], [7.6, 0.42, 0.55, -0.34, 2.6], [9.2, 0.24, 0.44, -0.2, 2.4], [10.6, 0.05, 0.38, -0.12]],
    wing: [[2.05, 3.65, 0.02, 1.58, 0.24], [2.05, 3.6, 0.7, 1.58, 0.24], [2.07, 3.85, 1.0, 1.58, 0.26], [2.1, 4.35, 1.6, 1.6, 0.28], [2.2, 4.68, 3.6, 1.66, 0.28], [2.28, 4.68, 5.2, 1.72, 0.26], [2.32, 4.5, 6.05, 1.74, 0.22], [2.35, 4.15, 6.55, 1.76, 0.17], [2.38, 3.6, 6.85, 1.77, 0.11], [2.42, 3.0, 6.93, 1.77, 0.05]], fold: { y: 1.4, how: 'swing', near: 0.24 },
    low2: [[2.5, 4.35, 0.4, -0.5, 0.26], [2.52, 4.4, 1.4, -0.48, 0.26], [2.62, 4.45, 4.8, -0.32, 0.26], [2.68, 4.3, 5.8, -0.27, 0.2], [2.72, 3.95, 6.3, -0.25, 0.14], [2.8, 3.3, 6.6, -0.24, 0.05]],
    tail: [[9.03, 10.2, 0.1, 0.5, 0.13], [9.06, 10.63, 0.7, 0.5, 0.12], ...tip(9.1, 10.63, 1.75, 0.5, 0.1, 2.3, 0.45)], fin: [[-0.2, 9.7, 10.75, 0.1], [0.3, 9.0, 10.85, 0.13], [0.7, 8.62, 10.8, 0.13], ...crown(1.1, 8.65, 10.68, 0.12, 1.96, 0.55)],
    prop: [0.12, 1.62, 3, 0.1, 0.18], gear: [2.3, 1.5, -2.2, 0.4, 0.5, -0.6], fixed: true, tailwheel: [9.6, -0.72],
    extra: (g, c, st) => {
      const X = c.X, z = c.dz, wire = hex(0x3c4240), leather = hex(0x3d3126);
      for (const [d, r] of [[3.75, 0.33], [4.7, 0.36], [5.55, 0.34]]) { g.cyl(X(d), 0, 0.66 + z, 0.84 + z - (d - 3.7) * 0.05, r, r * 1.05, leather, hex(0x1e1b17), K.CANVAS, 1, 16); crew(g, X(d + 0.08), 0, 0.42 + z - (d - 3.7) * 0.05, { helmet: 0x6a4a30, suit: 0x8a8560, back: 0.45 }); } g.box(X(3.42), 0, 0.9 + z, 0.04, 0.55, 0.28, hex(0x46606c), hex(0x46606c), K.GLASS); rearGun(g, c, 5.7, 0.86); torpedo(g, c, 0.65, -1.0, 4.9);
      mirror((s) => { for (const d of [2.35, 3.5]) strut(g, [X(d + 0.25), s * 0.5, 0.75 + z], [X(d), s * 0.75, 1.5 + z], c.mid); if (st === 'folded') { const F = { y: 1.4, how: 'swing' as const, near: 0.24 }, q = (d: number, dd: number, zz: number) => swung([[X(2.5), X(4.42), 1.4, 0, 0]], F, s)(X(d + dd), 4.65, zz + z); for (const d of [2.45, 3.95]) strut(g, q(d, 0.3, -0.33), q(d, 0, 1.68), c.mid, 0.05); return; } for (const d of [2.45, 3.95]) for (const y of [4.65]) strut(g, [X(d + 0.3), s * y, -0.25 + z], [X(d), s * y, 1.6 + z], c.mid, 0.05); for (const d of [2.45, 3.95]) strut(g, [X(d + 0.3), s * 1.4, -0.42 + z], [X(d), s * 1.4, 1.5 + z], c.mid, 0.05); for (const [a, b, p, q] of [[1.4, 4.65, -0.42, 1.6], [1.4, 4.65, 1.5, -0.25]]) for (const d of [2.6, 4.0]) g.tube([X(d), s * a, p + z], [X(d), s * b, q + z], 0.014, 0.014, wire, 3, K.CANVAS, false); });
      for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; g.tube([X(0.95), Math.cos(a) * 0.5, Math.sin(a) * 0.5 + z], [X(1.05), Math.cos(a) * 0.6, Math.sin(a) * 0.6 + z], 0.06, 0.05, hex(0x4b4642), 5); } g.tube([X(1.2), -0.55, -0.35 + z], [X(2.3), -0.72, -0.4 + z], 0.08, 0.07, DK, 7, K.DARK);
    },
  },
  walrus: {
    n: 5.0, dz: 0.3, top: EDSG, low: SKY, mark: 'roundel', badge: [5.3, 0.62], side: [7.4, 0.12, 0.36],
    // Single-step boat hull with a glazed cabin; pusher engine slung between swept wings.
    body: [[0.42, 0.03, 0.02, -0.08], [0.52, 0.2, 0.13, -0.3], [0.75, 0.38, 0.18, -0.55, 2.4], [1.4, 0.58, 0.2, -0.84, 2.6], [2.5, 0.72, 0.3, -1.0, 2.8], [3.7, 0.76, 0.52, -1.05, 2.8], [4.85, 0.74, 0.52, -1.02, 2.8], [5.0, 0.73, 0.52, -0.86, 2.7], [6.4, 0.6, 0.52, -0.62, 2.6], [8, 0.4, 0.53, -0.3, 2.5], [9.6, 0.2, 0.55, 0.0, 2.3], [10.7, 0.05, 0.52, 0.2]],
    seats: [2.95], canopy: [[1.85, 0.2, 0.28, 0], [2.1, 0.46, 0.52, 0, 3], [2.45, 0.54, 0.8, 0, 3.4], [3.1, 0.56, 0.84, 0, 3.4], [4.0, 0.52, 0.82, 0, 3.2], [4.5, 0.3, 0.58, 0]], frames: [2.1, 2.45, 2.78, 3.1], solid: [[3.12, 5]],
    wing: [[4.0, 6.13, 0.02, 2.85, 0.24], [4.03, 6.16, 0.9, 2.85, 0.25], [4.28, 6.42, 3.4, 2.93, 0.25], ...tip(4.6, 6.72, 6.1, 3.02, 0.24, 6.98, 0.45, 3.04)], fold: { y: 1.5, how: 'swing', near: 0.24 },
    low2: [[4.0, 6.1, 0.3, 0.55, 0.25], [4.25, 6.4, 3.2, 0.72, 0.25], ...tip(4.58, 6.7, 5.9, 0.89, 0.24, 6.8, 0.45, 0.94)],
    tail: [[9.75, 11.2, 0.1, 1.98, 0.15], ...tip(9.8, 11.48, 1.9, 1.98, 0.13, 2.65, 0.5)], fin: [[0.45, 9.0, 11.1, 0.16], [1.0, 9.3, 11.5, 0.16], ...crown(1.7, 9.6, 11.5, 0.14, 2.48, 0.6)],
    prop: [6.5, 1.35, 4, 0.18, 0],
    extra: (g, c, st) => {
      const X = c.X, z = c.dz, cy = 1.95, out = outboard(g, st, [X(4.1), X(6.22), 1.5], 1.5); loft(g, ([[3.75, 0.42, cy + 0.42, cy - 0.42], [3.95, 0.46, cy + 0.47, cy - 0.47], [4.5, 0.42, cy + 0.44, cy - 0.44], [5.4, 0.3, cy + 0.32, cy - 0.32], [6.35, 0.14, cy + 0.14, cy - 0.14]] as St[]).map((q) => [X(q[0]), q[1], q[2] + z, q[3] + z]), () => c.top, { seg: 16, sub: 2, cap: DK }); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; g.tube([X(3.72), Math.cos(a) * 0.12, cy + Math.sin(a) * 0.12 + z], [X(3.72), Math.cos(a) * 0.37, cy + Math.sin(a) * 0.37 + z], 0.07, 0.07, hex(0x5a5d5c), 5); }
      g.tube([X(6.35), 0, cy + z], [X(6.75), 0, cy + z], 0.13, 0.05, c.top, 8); mirror((s) => { for (const [d, y] of [[4.1, 0.45], [5.4, 0.35]]) { strut(g, [X(d), s * y, 0.55 + z], [X(d), s * y * 0.8, cy + z], c.top); strut(g, [X(d), s * y * 0.8, cy + z], [X(d), s * (y + 0.2), 2.79 + z], c.top); }
        out(s, (g) => { for (const y of [2.1, 5.2]) for (const d of [4.55 + y * 0.1, 5.7 + y * 0.1]) strut(g, [X(d), s * y, 0.62 + y * 0.05 + z], [X(d), s * y, 2.88 + z], c.mid, 0.05); floatHull(g, X(4.05), X(6.3), 4.6, 0.72 + z, 0.62, 0.36, c.top, c.low, s); });
        for (const d of [9.8, 10.7]) strut(g, [X(d), s * 0.2, 0.55 + z], [X(d), s * 1.2, 1.94 + z], c.mid, 0.04); g.tube([X(4.55), s * 0.95, -0.55 + z], [X(4.55), s * 1.12, -0.55 + z], 0.42, 0.42, DK, 16, K.DARK); strut(g, [X(4.55), s * 0.6, -0.1 + z], [X(4.55), s * 1.05, -0.5 + z], c.mid, 0.06); });
      g.cyl(X(1.05), 0, 0.16 + z, 0.28 + z, 0.36, 0.36, c.top, hex(0x1e1b17), K.CANVAS, 1, 16); g.tube([X(1.2), 0, 0.4 + z], [X(0.35), 0, 0.5 + z], 0.035, 0.025, DK, 5); rearGun(g, c, 6.95, 0.58);
    },
    pz: 1.95,
  },
  kingfisher: {
    n: 4.0, dz: 0.8, top: BLUEGREY, low: 0xaab3b6, mark: 'star', badge: [3.9, 0.55], side: [6.63, 0.2, 0.34],
    cowl: [[0.45, 0.48, 0.46, -0.53], [0.55, 0.55, 0.53, -0.61], [0.89, 0.58, 0.57, -0.65], [1.56, 0.58, 0.59, -0.67]],
    body: [[1.42, 0.52, 0.53, -0.66], [2.05, 0.53, 0.6, -0.72, 2.1], [2.4, 0.53, 0.45, -0.74, 2.1], [3.0, 0.53, 0.5, -0.75, 2.1], [3.56, 0.52, 0.66, -0.74, 2.1], [4.2, 0.5, 0.45, -0.71, 2.1], [6.2, 0.38, 0.44, -0.52, 2.1], [6.6, 0.33, 0.62, -0.46], [7.48, 0.22, 0.62, -0.27], [8.46, 0.1, 0.53, -0.02], [9.12, 0.02, 0.4, 0.3]],
    seats: [2.63, 5.52], canopy: [[1.6, 0.08, 0.6, 0.31], [1.82, 0.32, 0.77, 0.1], [2.09, 0.39, 0.95, 0.05], [3.03, 0.4, 0.95, 0.05], [4.09, 0.38, 0.93, 0.05], [5.34, 0.35, 0.86, 0.05], [6.27, 0.3, 0.79, 0.1], [7.3, 0.1, 0.66, 0.31]], frames: [1.82, 2.14, 2.54, 2.94, 4, 4.36, 4.76, 5.16, 5.52, 5.87, 6.27], solid: [[2.98, 3.96], [6.32, 8.01]],
    wing: [[2.3, 5.3, 0.35, -0.18, 0.38], [2.31, 4.95, 0.9, -0.15, 0.36], ...tip(2.31, 4.42, 4.55, 0.16, 0.28, 5.48, 0.35, 0.23)],
    tail: [[7.7, 9.05, 0.1, 0.34, 0.14], ...tip(7.95, 8.85, 1.9, 0.34, 0.1, 2.65, 0.6)], fin: [[0.27, 7.74, 8.99, 0.12], [0.71, 7.03, 8.9, 0.17], [1.25, 7.34, 8.77, 0.14], ...crown(1.56, 7.52, 8.65, 0.11, 2.15, 0.45)],
    prop: [0.25, 1.3, 2, 0.12, 0.18],
    extra: (g, c) => {
      const X = c.X, z = c.dz; floatHull(g, X(-1.11), X(7.21), 0, -1.32 + z, 0.82, 0.46, c.top, c.low); for (const d of [1.74, 4]) { g.prism([[X(d) + 0.42, 0], [X(d) + 0.15, 0.075], [X(d) - 0.42, 0.02], [X(d) - 0.42, -0.02], [X(d) + 0.15, -0.075]], -1.38 + z, -0.53 + z, c.mid, c.mid, K.CANVAS); mirror((s) => strut(g, [X(d), s * 0.45, -0.49 + z], [X(d + (d < 3 ? 1.6 : -1.6)), s * 0.12, -1.33 + z], c.low, 0.04)); } g.box(X(7.25), 0, -1.78 + z, 0.36, 0.04, 0.6, c.top, c.top, K.CANVAS);
      mirror((s) => { floatHull(g, X(1.82), X(4.05), 4.25, -1.11 + z, 0.45, 0.26, c.top, c.low, s); strut(g, [X(2.63), s * 4.25, 0.13 + z], [X(2.63), s * 4.25, -1.16 + z], c.low, 0.05); strut(g, [X(3.29), s * 4.25, 0.13 + z], [X(3.29), s * 4.25, -1.16 + z], c.low, 0.05); strut(g, [X(2.85), s * 3.4, 0.07 + z], [X(2.85), s * 4.2, -1.11 + z], c.low, 0.035); }); mast(g, c, 1.65, 0.61, 0.89, [7.92, 2.14]);
    },
  },
};
