import { K } from './geo.ts';
import type { P2 } from './geo.ts';
import { BLACK, M } from './gearparts.ts';
import type { GearMaker, Kit } from './gearparts.ts';

/** Directors of the French, Italian, Soviet and Dutch fleets of the 1930s and 40s, for ships built from plans. */
const eyes = (t: Kit, x: number, z: number, ys: number[], w = 0.3) => { for (const y of ys) t.slab(x, y, z, 0.05, w, 0.24, 0, BLACK, K.GLASS); };
/** Eight-sided house, given half length and half width. */
const plan8 = (l: number, w: number): P2[] => [[l, w * 0.5], [l * 0.62, w], [-l * 0.62, w], [-l, w * 0.55]];
const seat = (b: Kit, h: number, r: number) => { b.cyl(0, h, r); b.cyl(h, h + 0.1, r * 1.12); };
export const PLAN_GEAR: Record<string, GearMaker> = {
  // Two stacked round houses, the rangefinder through the lower one.
  itdct: M((b, t) => { seat(b, 0.6, 1.05); t.cyl(0, 0.2, 1.2); t.cyl(0.2, 1.75, 1.42, { k: 0.97 }); t.arms(1.05, 5, 0.25, 0, 0.6); t.cyl(1.75, 1.85, 1.5); t.cyl(1.85, 2.7, 0.95, { k: 0.92 }); t.cyl(2.7, 2.8, 0.6); eyes(t, 1.41, 1.2, [0.35, -0.35]); eyes(t, 0.92, 2.3, [0.28, -0.28], 0.22); return 0.7; }),
  // Wide faceted turret of the battleships, long arms and a small sight house on the roof.
  frdct: M((b, t) => { seat(b, 0.7, 1.7); t.cyl(0, 0.2, 1.9); t.house(plan8(2.1, 2), 0.15, 2.2, 0.18); t.arms(1.2, 9, 0.36, -0.2, 0.85); t.house(plan8(0.95, 0.9), 2.18, 2.85, 0.1); t.cyl(2.84, 3, 0.35); eyes(t, 1.98, 1.35, [0.5, -0.5], 0.4); eyes(t, 0.9, 2.55, [0.25, -0.25], 0.22); return 0.8; }),
  frdct5: M((b, t) => { seat(b, 0.6, 1); t.cyl(0, 0.2, 1.15); t.house(plan8(1.35, 1.2), 0.15, 1.95, 0.14); t.arms(1.1, 5, 0.23, -0.1, 0.55); t.cyl(1.93, 2.3, 0.45); t.cyl(2.3, 2.4, 0.3); eyes(t, 1.26, 1.25, [0.32, -0.32]); return 0.7; }),
  // Soviet post: tall drum with two rangefinders one above the other.
  kdp: M((b, t) => { seat(b, 0.6, 1.2); t.cyl(0, 0.2, 1.4); t.cyl(0.2, 2.5, 1.6, { k: 0.94 }); t.arms(0.9, 6, 0.24, 0.1, 0.58); t.arms(1.95, 4.6, 0.2, -0.35, 0.5); t.cyl(2.5, 2.85, 0.65); t.cyl(2.85, 3, 0.4); eyes(t, 1.55, 1.5, [0.4, -0.4]); return 0.7; }),
  // British control tower and high-angle tub as they were before radar.
  ukdct: M((b, t) => { seat(b, 0.6, 1.25); t.cyl(0, 0.15, 1.35); t.house([[1.6, 0.9], [1.1, 1.3], [-1.6, 1.3]], 0.12, 1.9, 0.08); t.arms(1.15, 5, 0.24, -0.25, 0.55); t.house(plan8(0.75, 0.75), 1.88, 2.45, 0.08); t.cyl(2.44, 2.55, 0.3); eyes(t, 1.57, 1.35, [0.45, -0.45], 0.42); eyes(t, 0.72, 2.2, [0.2, -0.2], 0.22); return 0.7; }),
  ukddt: M((b, t) => { b.cyl(0, 0.5, 0.95); t.cyl(0, 0.12, 1.05); t.house([[1.15, 0.65], [0.8, 1.1], [-1.1, 1.1]], 0.1, 1.75, 0.08); t.house(plan8(0.6, 0.55), 1.73, 2.1, 0.06); eyes(t, 1.12, 1.3, [0.32, -0.32]); return 0.5; }),
  ukhac: M((b, t) => { b.cyl(0, 0.75, 0.9); t.cyl(0, 0.12, 1.05); t.house(plan8(1.1, 1.15), 0.1, 1.4, 0.02); t.arms(1.05, 3.8, 0.16, 0, 0.42); t.cyl(1.4, 1.75, 0.3); eyes(t, 1.07, 1, [0.3, -0.3]); return 0.75; }),
  // Square Dutch house with rounded face and a sight drum on the roof.
  nldct: M((b, t) => { seat(b, 0.6, 1); t.cyl(0, 0.2, 1.2); t.house([[1.3, 0.7], [1.05, 1.15], [-1.35, 1.15]], 0.15, 2.05, 0.08); t.arms(1.2, 5, 0.25, -0.1, 0.6); t.cyl(2.03, 2.65, 0.6); t.cyl(2.65, 2.8, 0.42); eyes(t, 1.27, 1.45, [0.35, -0.35]); return 0.7; }),
  // Solid oval dish on a short drum.
  neptune: M((b, t) => { b.cyl(0, 0.35, 0.32); t.cyl(0, 0.3, 0.28); t.box(-0.3, 0, 0.22, 0.4, 0.7, 0.7); t.dish({ w: 3.4, h: 1.2, z: 0.95, d: 0.6, dv: 0.18, n: 3, N: 12, M: 5, col: t.s, rim: 0.05 }); t.horn(0.25, [1.25, 0, 0.6], 0.45, 0.35, 0, 0.35, 0.25); return 0.35; }),
};
