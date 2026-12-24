import type { Canopy, Craft, Ctx } from './airframe.ts';
import type { St } from './planes_base.ts';

/** Small parts shared by the aircraft tables. */
/** Curved windscreen of an open cockpit: foot, height of the deck, half width, height of the glass. */
export const screen = (x: number, z: number, w = 0.28, h = 0.32): Canopy => ({ st: [[x, w * 0.5, z + 0.04, z - 0.25], [x + 0.2, w * 0.95, z + h * 0.7, z - 0.25], [x + 0.36, w, z + h, z - 0.25], [x + 0.44, w * 0.97, z + h * 0.94, z - 0.25]], frames: [x + 0.2, x + 0.42], thin: true });
/** Open cockpit: dark well, leather edge and a man's head and shoulders. x of the middle, height of the deck, half width. */
export function pit(c: Ctx, x: number, z: number, w = 0.26, l = 0.75, man = true) {
  c.box(x - l * 0.05, 0, z + 0.005, l * 0.85, w * 1.8, 0.03, 0x221c18); for (const s of [1, -1]) c.tube([x - l * 0.45, s * w * 0.92, z + 0.02], [x + l * 0.45, s * w * 0.92, z + 0.02], 0.035, 0.035, 0x5b4334); for (const d of [-0.46, 0.46]) c.tube([x + d * l, -w * 0.9, z + 0.02], [x + d * l, w * 0.9, z + 0.02], 0.035, 0.035, 0x5b4334);
  if (man) { c.hull([[x - 0.02, 0.1, z + 0.1, z - 0.1], [x + 0.08, w * 0.72, z + 0.14, z - 0.1], [x + 0.22, w * 0.6, z + 0.1, z - 0.1]], 0x57503c); c.hull([[x - 0.02, 0.06, z + 0.3, z + 0.16], [x + 0.05, 0.12, z + 0.38, z + 0.1], [x + 0.16, 0.12, z + 0.38, z + 0.1], [x + 0.24, 0.05, z + 0.3, z + 0.16]], 0x4a3627); }
}
/** Upright streamlined strut or leg fairing: front, back, y, low and high z, half width. */
export const vane = (x0: number, x1: number, y: number, z0: number, z1: number, w = 0.06, lean = 0): St[] => [[x0, w * 0.15, z1, z0, 5, y], [x0 + (x1 - x0) * 0.25, w, z1, z0 + lean * 0.25, 5, y], [x0 + (x1 - x0) * 0.6, w * 0.8, z1, z0 + lean * 0.6, 5, y], [x1, w * 0.1, z1, z0 + lean, 5, y]];
/** Row of short exhaust stubs on both sides. */
export function stubs(c: Ctx, x: number, y: number, z: number, n = 6, step = 0.2, r = 0.045) { for (let i = 0; i < n; i++) c.tube([x + i * step, y - 0.05, z], [x + i * step + 0.14, y + 0.09, z - 0.02], r, r * 0.8, 0x4a3b32, true); }
/** Movable machine gun on a ring behind an open rear cockpit. */
export const ringGun = (c: Ctx, x: number, z: number, l = 1.0, w = 0.3) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.2832, b = ((i + 1) / 8) * 6.2832; c.tube([x + Math.cos(a) * w, Math.sin(a) * w, z], [x + Math.cos(b) * w, Math.sin(b) * w, z], 0.025, 0.025, 0x3a4040); } c.tube([x + w * 0.4, 0, z + 0.1], [x + w * 0.4 + l, 0, z + 0.32], 0.03, 0.02, 0x202224); c.tube([x + w * 0.5, 0, z], [x + w * 0.6, 0, z + 0.14], 0.03, 0.03, 0x3a4040); };
/** Wire or thin bar on both sides. */
export const wire = (c: Ctx, a: [number, number, number], b: [number, number, number], r = 0.012) => c.tube(a, b, r, r, 0x4a5052, true);
export type Sec = Craft['wing'][number];
/** Straight spinner in front of a propeller drawn on a body: a round cone. */
export const cone = (x0: number, x1: number, r: number, z = 0, y = 0): St[] => [[x0, r * 0.05, z + r * 0.05, z - r * 0.05, 2, y], [x0 + (x1 - x0) * 0.25, r * 0.55, z + r * 0.55, z - r * 0.55, 2, y], [x0 + (x1 - x0) * 0.6, r * 0.88, z + r * 0.88, z - r * 0.88, 2, y], [x1, r, z + r, z - r, 2, y]];
