import { register } from './airframe.ts';
import { UK_JET } from './craft_ukj.ts';
import { US_JET, code, hook, trackerBits } from './craft_usj.ts';
import { NATO } from './craft_nato.ts';
import { K, hex } from './geo.ts';
import type { Craft } from './airframe.ts';
import type { Sec } from './planes_base.ts';

/** Argentine aircraft of 1982, and the X-47B. */
const SKYB = 0x6fa3cf, WHT = 0xd9d9d2, INK = 0x23282c, GULL = 0xa9b0b1, YEL = 0xc9a437, BR = 0x7c6a4a, GN = 0x4d5b40, LOW = 0x9fb0b6;
type Flash = NonNullable<Craft['flash']>;
/** Light blue, white and light blue bars on the rudder. */
const bars = (x0: number, x1: number, z0: number, h: number): Flash => [[x0, x1, z0, z0 + h, SKYB], [x0, x1, z0 + h, z0 + 2 * h, WHT], [x0, x1, z0 + 2 * h, z0 + 3 * h, SKYB]];
const hawk = US_JET.a4, SHORT: Craft['body'] = [[0.32, 0.03, -0.29, -0.4], [0.42, 0.14, -0.21, -0.48], [0.75, 0.28, -0.09, -0.61], [1.35, 0.41, 0.08, -0.68], ...hawk.body.slice(4)];
/** Early Skyhawk: shorter nose without radar, two stores, two 20 mm guns. */
const early = (o: Partial<Craft>, extra: NonNullable<Craft['extra']>): Craft => ({ ...hawk, body: SHORT, mark: 'argentina', markSide: 'argentina', flash: bars(11.42, 11.9, 1.75, 0.16), text: [], stores: [[6.0, 0, -1.12, 5.2, 0.3, 0x8b9497], [6.6, 1.93, -0.98, 2.2, 0.165, 0x4a5138]],
  extra: (g, c, st) => { c.tube([-0.65, -0.5, -0.2], [2.6, -0.5, -0.2], 0.03, 0.045, 0x9aa0a2); c.tube([-0.8, -0.5, -0.2], [-0.6, -0.5, -0.2], 0.05, 0.06, 0x3a3f42); c.box(1.2, -0.42, -0.2, 0.12, 0.2, 0.05, 0x9aa0a2); hook(c, 8.4, -0.56, 10.4, -0.6); extra(g, c, st); }, ...o });
const dart = NATO.mirage3;
/** Yellow panels that told Argentine gunners the Daggers were friends. */
const wedge = (o: Craft, y0: number, y1: number, col: number): NonNullable<Craft['extra']> => (_g, c) => { const at = (y: number): Sec => { const l = o.wing; let i = 0; while (i < l.length - 2 && l[i + 1][2] < y) i++; const k = (y - l[i][2]) / (l[i + 1][2] - l[i][2]); return l[i].map((v, j) => v + (l[i + 1][j] - v) * k) as Sec; }, a = at(y0), b = at(y1), f = (q: Sec): Sec => [q[0] + 0.35, q[1] - 0.25, q[2], q[3], q[4] + 0.025]; for (const s of [1, -1]) c.surf([f(a), f(b)].map((q): Sec => [q[0], q[1], q[2] * s, q[3], q[4]]).sort((p, q) => Math.abs(p[2]) - Math.abs(q[2])), col, col); };
const TREND = US_JET.s2, SUP = NATO.superetendard, CAN = UK_JET.canberra;
export const SOUTH = register({
  a4q: early({ paint: { top: GULL, low: WHT, line: -0.3, glare: [1.15, 2.1] }, text: [['ARMADA', 7.35, 0.16, 0.24, INK], ['307', 2.0, -0.22, 0.28, INK]] }, (g, c) => { code(g, c, '3-A', 10.9, 1.35, 0.26, INK); }),
  a4b: early({ paint: { top: BR, low: LOW, line: -0.3, glare: [1.15, 2.1], camo: { b: GN, pat: 0, size: 3, part: 0.46 } }, text: [['C-215', 7.6, 0.14, 0.28, INK]] }, () => {}),
  a4c: early({ body: [[0.16, 0.03, -0.3, -0.38], [0.28, 0.13, -0.21, -0.46], [0.65, 0.28, -0.1, -0.6], ...hawk.body.slice(3)], paint: { top: GN, low: LOW, line: -0.3, nose: [0.55, 0x23282c], glare: [1.15, 2.1], camo: { b: 0x74604a, pat: 0, size: 3.4, part: 0.4 } }, text: [['C-302', 7.6, 0.14, 0.28, INK]] }, () => {}),
  mirage3ar: { ...dart, paint: { top: BR, low: LOW, line: -0.2, nose: [1.9, 0x23282c], camo: { b: GN, pat: 0, size: 4, part: 0.46 } }, mark: 'argentina', markSide: 'argentina', flash: bars(13.45, 14.0, 1.35, 0.2), text: [['I-015', 8.1, 0.12, 0.28, INK]] },
  dagger: { ...dart, n: 7.2, paint: { top: BR, low: LOW, line: -0.2, camo: { b: GN, pat: 0, size: 4, part: 0.46 } }, mark: 'argentina', markSide: 'argentina', flash: bars(13.45, 14.0, 1.35, 0.2), text: [['C-412', 8.1, 0.12, 0.28, INK]],
    body: [[0.3, 0.04, -0.12, -0.2], [0.9, 0.18, -0.091, -0.35], [1.8, 0.276, 0.166, -0.5], [2.8, 0.39, 0.42, -0.68], ...dart.body.slice(4)], probe: [[-0.4, 0, -0.22, 1.35]], stores: [[9.0, 1.75, -0.98, 4.9, 0.3, 0x8b9497], [8.6, 0, -0.98, 2.3, 0.2, 0x4a5138]], extra: (g, c, st) => { dart.extra?.(g, c, st); wedge(dart, 2.3, 2.95, YEL)(g, c, st); } },
  supetar: { ...SUP, paint: { ...SUP.paint, top: 0x3f4c57, low: 0x8f9a9e, line: -0.35 }, mark: 'argentina', markSide: 'argentina', text: [['ARMADA', 10.2, 0.16, 0.22, WHT], ['202', 2.35, -0.1, 0.34, WHT]], flash: bars(12.7, 13.24, 1.35, 0.17) },
  s2ar: { ...TREND, mark: 'argentina', markSide: 'argentina', text: [['ARMADA', 10.35, 0.34, 0.26, INK], ['23', 1.3, -0.35, 0.3, INK]], flash: bars(12.0, 12.7, 1.5, 0.35), extra: (g, c, st) => { trackerBits(g, c, st); code(g, c, '2-AS-23', 11.2, 1.15, 0.24, INK, { t: 0.13 }); } },
  canberra62: { ...CAN, paint: { top: BR, low: 0x5f676a, line: -0.2, camo: { b: GN, pat: 0, size: 5, part: 0.46 } }, mark: 'argentina', markSide: 'argentina', text: [['B-108', 14.4, 0.2, 0.42, INK]], flash: bars(17.6, 18.44, 1.6, 0.2) },
  x47b: {
    n: 5.6, paint: { top: 0x8f989c, low: 0x9aa3a6 }, mark: 'lowvis', badge: [7.0, 0.36], text: [], era: 'jet', burner: false,
    body: [[0.02, 0.05, -0.02, -0.1, 2.2], [0.5, 0.42, 0.22, -0.26, 2.3], [1.5, 0.85, 0.55, -0.46, 2.4], [3, 1.3, 0.82, -0.62, 2.4], [5, 1.55, 0.9, -0.68, 2.5], [7, 1.5, 0.76, -0.62, 2.5], [9, 1.2, 0.5, -0.4, 2.5], [10.6, 0.8, 0.24, -0.16, 2.5], [11.4, 0.3, 0.08, -0.04, 2.3]],
    // Kite-shaped middle with the bays and the wheels in it, then the folding outer wings.
    wing: [[0.55, 11.6, 0.35, 0, 0.7], [1.9, 11.0, 1.3, 0, 0.95], [3.6, 9.95, 2.5, 0, 0.72], [5.4, 8.9, 3.75, 0, 0.42], [6.55, 8.35, 4.6, 0, 0.27], [7.5, 9.0, 6.3, 0.03, 0.2], [9.05, 10.15, 8.9, 0.07, 0.1], [9.55, 10.25, 9.4, 0.08, 0.05], [9.9, 10.2, 9.46, 0.08, 0.03]], fold: { y: 4.7, how: 'up', ang: 105 },
    gear: { h: 1.75, nose: [2.6, 0.27, 2], main: [6.9, 1.9, 0.4, 1, 1, 1.75, -0.3] },
    extra: (g, c) => {
      // Mouth of the intake above the nose, flat exhaust near the tail, hinge lines of the flaps.
      c.hull([[2.55, 0.66, 1.02, 0.5, 2.6], [3.2, 0.84, 1.2, 0.5, 2.6], [4.6, 0.88, 1.16, 0.5, 2.5], [6.5, 0.7, 0.96, 0.4, 2.4], [8.4, 0.3, 0.6, 0.3, 2.3]]); g.quad(c.P(2.54, -0.56, 0.66), c.P(2.54, 0.56, 0.66), c.P(2.54, 0.5, 0.97), c.P(2.54, -0.5, 0.97), hex(0x0f1112), K.DARK);
      c.box(10.55, 0, 0.27, 0.7, 1.15, 0.05, 0x3f4346); c.box(10.62, 0, 0.3, 0.5, 0.95, 0.03, 0x0f1112); c.tube([-0.0, 0.55, 0.12], [1.2, 0.55, 0.3], 0.02, 0.03, 0x6f777a); hook(c, 9.4, -0.36, 11.1, -0.3);
    },
  },
});
