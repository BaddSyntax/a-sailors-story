import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

/* Vehicles carried by American landing craft, all in the four colours of the time: green, brown, sand and black. +x is forward, z = 0 is the ground. */
const GREEN = hex(0x4a5638), RUBBER = hex(0x1d1f20), STEEL = hex(0x33373a), GLASS = hex(0x10181c), CLOTH = hex(0x5a5a3e);
/** The paint is worked out by the shader; each of the four numbers gives another pattern. */
export const MERDC = [20, 21, 22, 23];
/** A body whose side view is `side`, x and z, anticlockwise; half as wide as `w` says at each height. */
function body(g: Geo, side: P2[], w: (z: number, x: number) => number, col: V3, kind: number, y0 = 0) {
  const P = (i: number, s: number): V3 => { const [x, z] = side[i % side.length]; return [x, y0 + s * w(z, x), z]; }, n = side.length; for (let i = 0; i < n; i++) g.quad(P(i, 1), P(i, -1), P(i + 1, -1), P(i + 1, 1), col, kind); for (let i = 1; i < n - 1; i++) { g.tri(P(0, -1), P(i, -1), P(i + 1, -1), col, kind); g.tri(P(0, 1), P(i + 1, 1), P(i, 1), col, kind); }
}
const wheel = (g: Geo, x: number, y0: number, y1: number, z: number, r: number, hub = true) => { g.tube([x, y0, z], [x, y1, z], r, r, RUBBER, 12); if (hub) g.tube([x, y1, z], [x, y1 + Math.sign(y1 - y0) * 0.02, z], r * 0.62, r * 0.55, GREEN, 8); };
/** A track with its wheels: a loop of plates with the upper run over the rollers. */
function track(g: Geo, y: number, w: number, loop: P2[], wheels: number[], r: number, ends: [number, number, number][]) {
  for (const s of [1, -1]) {
    const a = s * y, b = s * (y + w), n = loop.length; for (let i = 0; i < n; i++) { const [x0, z0] = loop[i], [x1, z1] = loop[(i + 1) % n], l = Math.hypot(x1 - x0, z1 - z0), nx = (z1 - z0) / l, nz = -(x1 - x0) / l, t = 0.07; const Q = (x: number, z: number, y: number, o: number): V3 => [x - nx * o, y, z - nz * o]; g.quad(Q(x0, z0, a, 0), Q(x1, z1, a, 0), Q(x1, z1, b, 0), Q(x0, z0, b, 0), RUBBER, K.SLAT); g.quad(Q(x0, z0, b, t), Q(x1, z1, b, t), Q(x1, z1, a, t), Q(x0, z0, a, t), STEEL, K.STEEL); g.quad(Q(x0, z0, b, 0), Q(x1, z1, b, 0), Q(x1, z1, b, t), Q(x0, z0, b, t), RUBBER, K.STEEL); }
    for (const x of wheels) wheel(g, x, s * (y + 0.06), s * (y + w - 0.03), r + 0.08, r); for (const [x, z, q] of ends) wheel(g, x, s * (y + 0.06), s * (y + w - 0.05), z, q);
  }
}

/** LVTP-7. The hull is a boat above and a tank below: a long slope under the nose, straight sides out over the tracks, a door the full width of the stern. */
export function lvtp7(kind: number): { hull: Geo; vane: Geo; door: Geo } {
  const g = new Geo(), c = GREEN, lite = shade(c, 1.12), W = 1.63;
  // Belly between the tracks, then the wide upper hull.
  body(g, [[-3.75, 0.42], [2.0, 0.42], [3.25, 1.05], [3.25, 1.36], [-3.8, 1.2]], () => 1.08, shade(c, 0.8), kind);
  body(g, [[-3.86, 1.12], [2.7, 1.12], [3.8, 1.62], [3.96, 1.8], [3.94, 1.98], [2.95, 2.5], [2.55, 2.62], [-3.55, 2.62], [-3.88, 2.42]], (z) => (z > 2.2 ? W - (z - 2.2) * 0.42 : W), c, kind);
  track(g, 1.13, 0.5, [[-3.05, 0], [2.1, 0], [2.95, 0.36], [3.12, 0.68], [2.86, 0.98], [-3.2, 1.0], [-3.55, 0.72], [-3.42, 0.32]], [-2.72, -1.8, -0.88, 0.04, 0.96, 1.88], 0.33, [[2.74, 0.66, 0.29], [-3.2, 0.64, 0.27]]);
  for (const s of [1, -1]) {
    // Rubbing strakes, the skirt over the track, lamps in the corners of the bow, jets and their buckets at the stern.
    for (const z of [1.42, 1.95]) g.box(-0.4, s * (W + 0.02), z, 6.3, 0.05, 0.07, c, lite, kind); for (let x = -3.2; x < 2.6; x += 0.95) g.box(x, s * (W + 0.015), 1.49, 0.05, 0.04, 0.46, c, c, kind); g.box(-0.3, s * (W - 0.05), 1.0, 6.2, 0.1, 0.14, shade(c, 0.75), c, kind);
    g.box(3.72, s * 1.28, 1.9, 0.3, 0.42, 0.24, c, lite, kind); g.box(3.88, s * 1.28, 1.94, 0.02, 0.3, 0.16, hex(0xc9cdc4), hex(0xc9cdc4), K.CANVAS); g.box(3.72, s * 0.62, 1.52, 0.35, 0.14, 0.14, STEEL);
    g.box(-3.98, s * 1.33, 1.08, 0.34, 0.5, 0.46, c, lite, kind); g.box(-4.16, s * 1.33, 1.13, 0.03, 0.38, 0.34, RUBBER, RUBBER, K.DARK); g.box(-3.96, s * 1.42, 2.2, 0.08, 0.14, 0.1, hex(0x7a2018)); g.box(-1.9, s * 1.45, 2.62, 1.6, 0.12, 0.09, lite, lite, kind);
  }
  // Roof: weapon station to starboard, driver and commander to port, engine grilles between them, three long doors over the hold.
  g.cyl(1.25, -0.88, 2.6, 2.74, 0.74, 0.74, c, lite, kind, 1, 16); g.cyl(1.25, -0.88, 2.74, 3.16, 0.7, 0.62, c, lite, kind, 0.8, 16); g.box(1.75, -0.88, 2.82, 0.42, 0.5, 0.26, c, lite, kind); g.tube([1.8, -0.88, 2.95], [3.35, -0.88, 2.99], 0.045, 0.035, RUBBER, 6); g.box(1.35, -0.58, 3.12, 0.3, 0.2, 0.14, GLASS, c, K.GLASS); g.cyl(1.1, -0.95, 3.15, 3.22, 0.3, 0.3, c, lite, kind, 1, 10);
  for (const [x, r, h] of [[2.05, 0.42, 0.2], [0.75, 0.46, 0.3]] as const) { g.cyl(x, 0.92, 2.6, 2.6 + h, r, r, c, lite, kind, 0.86, 12); for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; g.box(x + Math.cos(a) * r * 0.95, 0.92 + Math.sin(a) * r * 0.95, 2.6 + h * 0.35, 0.1, 0.16, h * 0.45, GLASS, GLASS, K.GLASS, a); } }
  g.box(1.75, 0.04, 2.61, 1.35, 0.86, 0.05, shade(c, 0.5), shade(c, 0.5), K.SLAT); g.box(0.6, 0.04, 2.6, 0.62, 0.7, 0.14, c, shade(c, 0.6), K.SLAT); g.tube([0.45, -0.25, 2.62], [0.2, -0.25, 2.98], 0.11, 0.11, RUBBER, 8);
  for (const y of [-0.78, 0, 0.78]) { g.box(-1.75, y, 2.61, 3.1, 0.74, 0.06, c, lite, kind); for (const x of [-2.9, -0.6]) g.box(x, y, 2.66, 0.12, 0.5, 0.05, shade(c, 0.7)); } g.tube([-3.3, 1.2, 2.6], [-3.6, 1.2, 4.9], 0.025, 0.012, RUBBER, 4, K.STEEL, false); g.tube([0.2, -1.42, 2.6], [0.05, -1.42, 4.6], 0.025, 0.012, RUBBER, 4, K.STEEL, false);
  g.box(-3.0, 0.4, 2.67, 0.7, 1.1, 0.24, CLOTH, CLOTH, K.CANVAS); // rolled net
  const vane = new Geo(); vane.box(0.02, 0, 0, 0.05, 2.9, 0.78, c, lite, kind); for (const y of [-1, 0, 1]) vane.box(-0.03, y, 0.06, 0.06, 0.08, 0.66, shade(c, 0.7));
  const door = new Geo(); door.box(-0.03, 0, 0, 0.1, 2.05, 1.62, c, lite, kind); door.box(-0.1, 0.4, 0.25, 0.05, 0.78, 1.15, shade(c, 0.85), lite, kind); for (const y of [-0.9, 0.9]) door.box(-0.1, y, 0.2, 0.06, 0.12, 1.2, shade(c, 0.7)); door.tube([-0.12, 0.7, 0.7], [-0.12, 0.7, 0.95], 0.03, 0.03, STEEL, 4);
  return { hull: g, vane, door };
}

/** M1 Abrams. */
export function abrams(kind: number): Geo {
  const g = new Geo(), c = GREEN, lite = shade(c, 1.12); track(g, 1.2, 0.62, [[-3.2, 0], [2.6, 0], [3.35, 0.42], [3.45, 0.72], [3.2, 0.98], [-3.45, 1.02], [-3.78, 0.78], [-3.72, 0.45]], [-2.75, -1.88, -1.01, -0.14, 0.73, 1.6, 2.47], 0.34, [[-3.4, 0.68, 0.32], [3.08, 0.66, 0.31]]);
  body(g, [[-3.75, 0.55], [2.7, 0.45], [3.95, 0.98], [1.9, 1.42], [-3.85, 1.5]], () => 1.16, c, kind); body(g, [[-3.85, 1.02], [3.4, 1.02], [3.6, 1.08], [1.9, 1.42], [-3.85, 1.5]], () => 1.82, c, kind); for (const s of [1, -1]) for (let i = 0; i < 6; i++) g.box(2.85 - i * 1.05, s * 1.83, 0.62, 1.02, 0.07, 0.72, i % 2 ? c : shade(c, 0.95), lite, kind);
  // Turret: a low wedge with flat slabs, wide bustle behind.
  g.prism([[1.75, -0.62], [1.75, 0.62], [0.9, 1.72], [-1.1, 1.78], [-3.0, 1.45], [-3.0, -1.45], [-1.1, -1.78], [0.9, -1.72]], 1.52, 2.32, c, lite, kind, [[1.35, -0.52], [1.35, 0.52], [0.6, 1.42], [-1.1, 1.5], [-2.95, 1.35], [-2.95, -1.35], [-1.1, -1.5], [0.6, -1.42]], kind);
  g.box(1.75, 0, 1.68, 0.6, 0.86, 0.5, c, lite, kind); g.tube([2, 0, 1.94], [5.55, 0, 1.98], 0.115, 0.085, c, 8, kind); g.tube([3.5, 0, 1.96], [4.1, 0, 1.965], 0.15, 0.15, c, 8, kind); for (const [x, y, r] of [[-0.35, -0.72, 0.44], [-0.5, 0.72, 0.4]] as const) { g.cyl(x, y, 2.3, 2.44, r, r, c, lite, kind, 1, 12); g.tube([x + 0.3, y, 2.62], [x + 1.55, y, 2.66], 0.04, 0.03, RUBBER, 5); g.box(x + 0.35, y, 2.44, 0.4, 0.14, 0.24, STEEL); } g.box(0.55, -0.85, 2.28, 0.5, 0.5, 0.26, c, lite, kind);
  g.box(-3.2, 0, 1.75, 0.5, 2.7, 0.5, shade(c, 0.6), CLOTH, K.SLAT); for (const y of [-1.2, 1.2]) g.tube([-2.8, y, 2.3], [-2.95, y, 4.4], 0.02, 0.012, RUBBER, 4, K.STEEL, false); g.box(-3.87, 0, 0.75, 0.04, 2.1, 0.62, shade(c, 0.45), c, K.SLAT); return g;
}

/** HMMWV: wide and square, wheels at the corners. `open`: soft top with doors off, else a hard top with a gun ring. */
export function hmmwv(kind: number, open: boolean): Geo {
  const g = new Geo(), c = GREEN, lite = shade(c, 1.12), top = open ? CLOTH : lite; for (const x of [-1.62, 1.68]) for (const s of [1, -1]) wheel(g, x, s * 0.72, s * 1.06, 0.47, 0.47);
  body(g, [[-2.25, 0.5], [2.1, 0.5], [2.28, 0.72], [2.26, 1.12], [0.95, 1.28], [-2.28, 1.22]], (_, x) => (Math.abs(x) > 2.4 ? 1 : 0.72), shade(c, 0.7), kind); body(g, [[-1.05, 0.55], [1.12, 0.55], [1.12, 1.26], [-1.05, 1.24]], () => 1.07, c, kind); for (const s of [1, -1]) { g.box(1.7, s * 0.9, 0.98, 1.16, 0.38, 0.2, c, lite, kind); g.box(-1.72, s * 0.9, 0.98, 1.14, 0.38, 0.26, c, lite, kind); g.box(2.3, s * 0.72, 0.92, 0.04, 0.2, 0.2, hex(0xc9cdc4), hex(0xc9cdc4), K.CANVAS); g.box(0.02, s * 1.09, 0.72, 0.03, 0.04, 0.5, shade(c, 0.6)); }
  g.box(2.29, 0, 0.72, 0.03, 0.86, 0.34, shade(c, 0.4), c, K.SLAT); body(g, [[0.95, 1.26], [0.55, 1.82], [-0.95, 1.84], [open ? -2.2 : -2.25, open ? 1.8 : 1.3], [-2.25, 1.22]], (z) => 1.05 - (z - 1.2) * 0.2, top, open ? K.CANVAS : kind); const s0 = shade(GLASS, 1.6); g.quad([0.95, -0.92, 1.33], [0.95, 0.92, 1.33], [0.6, 0.86, 1.78], [0.6, -0.86, 1.78], s0, K.GLASS); for (const s of [1, -1]) for (const [a, b] of [[0.0, 0.72], [-0.88, -0.1]]) { const P = (x: number, z: number): V3 => [x, s * (1.065 - (z - 1.2) * 0.2), z]; if (s > 0) g.quad(P(b, 1.32), P(a, 1.32), P(a, 1.72), P(b > 0.5 ? 0.5 : b, 1.72), s0, K.GLASS); else g.quad(P(a, 1.32), P(b, 1.32), P(b > 0.5 ? 0.5 : b, 1.72), P(a, 1.72), s0, K.GLASS); }
  if (!open) { g.cyl(-0.3, 0, 1.83, 1.92, 0.42, 0.42, c, lite, kind, 1, 12); g.tube([-0.1, 0, 2.12], [1.25, 0, 2.15], 0.035, 0.028, RUBBER, 5); g.box(0.05, 0, 1.92, 0.3, 0.14, 0.24, STEEL); } g.tube([-2.1, 0.8, 1.2], [-2.25, 0.8, 3.4], 0.02, 0.01, RUBBER, 4, K.STEEL, false); return g;
}
