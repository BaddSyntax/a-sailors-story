import { register, tip } from './airframe.ts';
import type { Craft, Ctx } from './airframe.ts';
import { US_AF } from './craft_usa.ts';
import { K, hex } from './geo.ts';
import type { Geo, V3 } from './geo.ts';
import type { Sec, St } from './planes_base.ts';
import { BIG, cockpit } from './planes_big.ts';
import { lettering } from './planes_jets.ts';
import type { Jet } from './planes_jets.ts';

/** Aircraft that nearly happened. Shapes measured from published three-views where there are any; see the comments for the ones without. */
const WHITE = 0xd8dad6, INK = 0x23282c, OD = 0x4a4f3a, GULL = 0xa9aeaa, STEEL = 0x5a5c5b;
type Shot = NonNullable<Craft['stores']>[number];
type Q = [number, number, number];
const aim120 = (x: number, y: number, z: number): Shot => [x, y, z, 3.66, 0.09, 0xb9bdbb], aim54 = (x: number, y: number, z: number): Shot => [x, y, z, 4.0, 0.19, WHITE];
/** Letters on the outer faces of a fin: x and z of the middle, height, colour, distance from the centre line, lean outward per metre of height. */
export const code = (g: Geo, c: Ctx, t: string, x: number, z: number, h: number, col: number, y = 0.1, k = 0) => lettering(g, t, c.X(x), (_, q) => y + (q - z) * k, z, h, hex(col));
/** Flat four-sided patch on both sides, seen from both faces. */
export const patch = (g: Geo, c: Ctx, l: Q[], col: number, kind: number = K.CANVAS) => { const v = hex(col); for (const s of [1, -1]) { const p = l.map((a) => c.P(a[0], s * a[1], a[2])); g.quad(p[0], p[1], p[2], p[3], v, kind); g.quad(p[3], p[2], p[1], p[0], v, kind); } };
/** Thrust-vectoring pipe of the F119: a square duct with two long wedge flaps, each ending in a shallow point, between flat side walls. x of the front and of the points, inner and outer y, z, half height; `up` tilts the flaps. */
export const wedge = (g: Geo, c: Ctx, x0: number, x1: number, y0: number, y1: number, z: number, h: number, skin: number, up = 0) => {
  const L = x1 - x0, xh = x0 + L * 0.42, xt = x1 - L * 0.16, ym = (y0 + y1) / 2, HOT = 0x6b665c, d = (x: number) => up * Math.max(0, x - xh);
  for (const k of [1, -1]) {
    const e = z + k * h * 0.3, a = z + k * h; patch(g, c, [[x0, y0, a], [xh, y0, a], [xh, y1, a], [x0, y1, a]], skin);
    for (const [p, q] of [[y0, ym], [y1, ym]]) { patch(g, c, [[xh, p, a], [xt, p, e + d(xt)], [x1, q, e + d(x1)], [xh, q, a]], HOT); patch(g, c, [[xh, p, a - k * 0.05], [xt - 0.06, p, e + d(xt) - k * 0.05], [x1 - 0.08, q, e + d(x1) - k * 0.05], [xh, q, a - k * 0.05]], 0x1b1815, K.DARK); }
    for (const f of [0.2, 0.4, 0.6, 0.8]) { const y = y0 + (y1 - y0) * f, x9 = xt + (x1 - xt) * (1 - Math.abs(f - 0.5) * 2); c.tube([xh, y, a], [x9, y, e + d(x9)], 0.012, 0.012, 0x3c3934, true); }
    c.tube([xh, y0, a], [xh, y1, a], 0.03, 0.03, 0x3c3934, true);
  }
  for (const y of [y0, y1]) { const xs = xh + L * 0.36; patch(g, c, [[x0, y, z + h], [xh, y, z + h], [xh, y, z - h], [x0, y, z - h]], skin); patch(g, c, [[xh, y, z + h], [xs, y, z + h * 0.52 + d(xs)], [xs, y, z - h * 0.52 + d(xs)], [xh, y, z - h]], 0x565550); }
  patch(g, c, [[xh, y0, z + h], [xh, y1, z + h], [xh, y1, z - h], [xh, y0, z - h]], 0x0e0c0b, K.DARK);
};
/** Tail rotor or propeller in a ring: centre x and z, radius, depth of the ring each side, blades. */
const ring = (g: Geo, c: Ctx, x: number, z: number, R: number, d: number, n: number, col: number) => {
  for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.2832, b = ((i + 1) / 20) * 6.2832, P = (u: number, r: number, y: number) => c.P(x + Math.cos(u) * r, y, z + Math.sin(u) * r), v = hex(col); for (const s of [1, -1]) { const q = [P(a, R, s * d), P(b, R, s * d), P(b, R + 0.1, s * d * 0.8), P(a, R + 0.1, s * d * 0.8)]; g.quad(q[0], q[1], q[2], q[3], v, K.CANVAS); g.quad(q[3], q[2], q[1], q[0], v, K.CANVAS); g.tri(c.P(x, s * d * 0.6, z), P(a, R, s * d * 0.6), P(b, R, s * d * 0.6), hex(0x15181a), K.DARK); g.tri(c.P(x, s * d * 0.6, z), P(b, R, s * d * 0.6), P(a, R, s * d * 0.6), hex(0x15181a), K.DARK); const w = [P(a, R, s * d), P(b, R, s * d), P(b, R, s * d * 0.6), P(a, R, s * d * 0.6)]; g.quad(w[0], w[1], w[2], w[3], hex(0x3a3f40), K.CANVAS); g.quad(w[3], w[2], w[1], w[0], hex(0x3a3f40), K.CANVAS); } }
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + 0.2; c.tube([x + Math.cos(a) * 0.12, d * 0.75, z + Math.sin(a) * 0.12], [x + Math.cos(a) * R, d * 0.75, z + Math.sin(a) * R], 0.045, 0.04, 0x8b9194, true); } c.tube([x, d * 0.5, z], [x, d * 1.05, z], 0.17, 0.13, 0x5d6467, true);
};
/** Moves every station of a table-built aircraft along the body, to make a longer or shorter relative. */
export const stretch = (o: Craft, f: (x: number) => number): Craft => {
  const S = (l: St[]) => l.map(([x, ...r]) => [f(x), ...r] as St), W = (l?: Sec[]) => l?.map(([a, b, ...r]) => [f(a), f(b), ...r] as Sec), at = <T extends [number, ...unknown[]]>(l?: T[]) => l?.map(([x, ...r]) => [f(x), ...r] as unknown as T);
  return { ...o, body: S(o.body), more: o.more?.map((m) => ({ ...m, st: S(m.st) })), canopy: o.canopy?.map((c) => ({ ...c, st: S(c.st), frames: c.frames?.map(f), solid: c.solid?.map(([a, b]) => [f(a), f(b)] as [number, number]), seats: at(c.seats) })), wing: W(o.wing)!, swept: W(o.swept), pivot: o.pivot && { ...o.pivot, x: f(o.pivot.x) }, tail: W(o.tail), fins: o.fins?.map((q) => ({ ...q, pts: q.pts.map(([z, a, b, t]) => [z, f(a), f(b), t] as [number, number, number, number?]) })), duct: o.duct?.map((d) => ({ ...d, st: S(d.st) })), noz: o.noz?.map(([a, b, ...r]) => [f(a), f(b), ...r] as NonNullable<Craft['noz']>[number]), stores: at(o.stores), side: o.side && [f(o.side[0]), o.side[1], o.side[2]], gear: o.gear && { ...o.gear, nose: o.gear.nose && [f(o.gear.nose[0]), ...o.gear.nose.slice(1)] as [number, number, number?], main: [f(o.gear.main[0]), ...o.gear.main.slice(1)] as unknown as NonNullable<Craft['gear']>['main'] },
    extra: o.extra && ((g, c, st) => o.extra!(g, { ...c, X: (d) => c.X(f(d)), hull: (q, a, b) => c.hull(S(q), a, b), box: (x, ...r) => c.box(f(x), ...r), tube: (a, b, ...r) => c.tube([f(a[0]), a[1], a[2]], [f(b[0]), b[1], b[2]], ...r), surf: (q, a, b) => c.surf(W(q)!, a, b) }, st)) };
};
/** The parts of a jet built the older way, turned into a table (x aft of the middle, so n is 0). */
export const fromJet = (j: Jet): Pick<Craft, 'n' | 'body' | 'wing' | 'swept' | 'pivot' | 'tail' | 'fins' | 'duct'> => {
  const S = (l: St[]) => l.map(([x, ...r]) => [-x, ...r] as St), W = (l: Sec[]) => l.map(([a, b, ...r]) => [-a, -b, ...r] as Sec);
  return { n: 0, body: S(j.body), wing: W(j.wing), swept: j.swept && W(j.swept), pivot: j.pivot && { ...j.pivot, x: -j.pivot.x }, tail: W(j.tail), fins: j.fins.map((f) => ({ y: f.y || undefined, cant: f.cant, pts: (f.pts ?? [f.root!, f.tip!]).map(([a, b, z], i, l) => [z, -a, -b, (f.t ?? 0.3) * (1 - 0.6 * (i / (l.length - 1)))] as [number, number, number, number]) })), duct: j.pods?.map((p) => ({ rake: p.rake, wall: p.wall, st: S(p.st) })) };
};

const LANCER = BIG.b1, bone = fromJet(LANCER);
/** F-111B: nose cut short ahead of the cockpit, everything behind moved up, tail kept its length. */
const shortNose = (x: number) => (x < 4.4 ? x * (2.35 / 4.4) : x < 16 ? x - 2.05 : x - 2.05 + (x - 16) * 0.13);

export const NEAR = register({
  // B-1B with two-dimensional F119 pipes, a larger radar nose with an infrared sight, and six twin racks under the body. No drawing of it was ever published: racks and pipes are guesses.
  b1r: {
    ...bone, paint: { top: 0x5c666b, mid: 0x5c666b, low: 0x646e73, nose: [-20.3, 0x3f474b], camo: { b: 0x4a5358, pat: 0, size: 9, part: 0.35 } }, mark: 'lowvis', badge: [14.5, 0.7], side: [7, 0.7, 0.45],
    burner: true, pipes: [[12.6, 2.98, -1.2, 0.4], [12.6, 4.52, -1.2, 0.4]], gear: { h: 3.35, nose: [-14.4, 0.44, 2], main: [2.9, 2.2, 0.55, 2, 2, 1.6, -0.6] },
    stores: [-13.2, -9.0, 5.6].flatMap((x) => [aim120(x - 1.6, 0.6, -1.2), aim120(x - 1.6, 1.14, -1.18)]),
    extra: (g, c) => {
      cockpit(g, LANCER.body, 16.95, 15.5, 0.56, c.top, 6, { side: 1.05 }); c.box(-16.13, 0, 0.98, 0.16, 0.5, 0.7, 0x23282c); c.tube([15.6, 0, 2.9], [20.4, 0, 2.9], 0.08, 0.34); c.tube([20.4, 0, 2.9], [22.3, 0, 2.95], 0.34, 0.06); c.tube([-22.9, 0, -0.08], [-22.2, 0, -0.08], 0.015, 0.03, INK);
      /* One F119 pipe behind the other half of each nacelle. */ for (const y of [2.98, 4.52]) wedge(g, c, 9.7, 13.0, y - 0.68, y + 0.68, -1.2, 0.6, 0x5c666b); c.hull([[8.4, 1.55, -0.52, -2.0, 3.4, 3.75], [9.6, 1.48, -0.55, -1.86, 5, 3.75], [10.2, 1.42, -0.6, -1.8, 8, 3.75]], undefined, true);
      c.box(0.37, 3.75, -1.85, 0.12, 0.14, 1.1, 0x4a5358, true); patch(g, c, [[-17.6, 0.95, 0.05], [-16.6, 1.9, -0.45], [-16.0, 1.9, -0.45], [-16.4, 0.95, 0.05]], 0x5c666b);
      // Infrared sight ahead of the windscreen, and the racks.
      c.hull([[-19.1, 0.05, 0.98, 0.7], [-18.9, 0.2, 1.22, 0.7], [-18.5, 0.22, 1.28, 0.7], [-17.9, 0.05, 1.2, 0.8]], 0x1c2226); for (const x of [-13.2, -9.0, 5.6]) { c.box(x + 0.2, 0.87, -0.78, 2.0, 0.1, 0.94, 0x4a5358, true); c.box(x + 0.2, 0.87, -1.12, 2.3, 0.5, 0.13, 0x4a5358, true); }
      code(g, c, 'DY', 19.9, 4.7, 0.75, 0x23292c, 0.16);
    },
  },
  f111b: ((): Craft => { const o = stretch({ ...US_AF.f111, stores: [] }, shortNose), far = (l: Sec[]) => [...l.slice(0, 4), ...tip(11.38, 12.61, 10.1, 0.7, 0.13, 10.67, 0.8)];
    return { ...o, n: 9.6, paint: { top: GULL, low: WHITE, line: 0.1, nose: [1.35, 0x25292b] }, mark: 'usaf', badge: [7.2, 0.5], side: [3.7, -0.12, 0.3], text: [], wing: far(o.wing), stores: [aim54(10.9, 3.4, -0.1), aim54(10.9, 5.4, -0.1)],
      body: [[0, 0.04, -0.02, -0.1], [0.25, 0.26, 0.14, -0.3], [0.8, 0.55, 0.32, -0.52], [1.5, 0.74, 0.48, -0.68, 2.1], ...o.body.slice(5)],
      extra: (g, c) => { code(g, c, '151972', 18.2, 1.5, 0.3, INK, 0.13); c.hull([[7.7, 0.03, 0.42, 0.3, 2, 1.12], [8.65, 0.26, 0.44, -0.12, 2, 1.12], [9.35, 0.4, 0.46, -0.32, 2, 1.12]], undefined, true); c.tube([13.6, 0, -0.68], [17.6, 0, -0.36], 0.06, 0.05, 0x7c8285); c.box(17.5, 0, -0.42, 0.35, 0.2, 0.1, 0x3a3f42); c.hull([[1.2, 0.03, -0.7, -0.78], [1.5, 0.16, -0.62, -0.96], [2.0, 0.16, -0.7, -0.98], [2.4, 0.04, -0.8, -0.9]], 0x2d3235); } }; })(),
  // YF-12A: round nose with the chines cut short beside the cockpit, one shorter tail, small fins under the engines.
  yf12: {
    n: 15.2, paint: { top: 0x26292d, low: 0x26292d }, mark: 'usaf', badge: [2.7, 0.55], text: [['U S AIR FORCE', 11.2, 0.42, 0.42, 0xb9bcbc]],
    body: [[1.25, 0.04, -0.23, -0.32], [2.0, 0.26, 0.04, -0.5], [3.4, 0.52, 0.32, -0.68], [4.4, 0.64, 0.48, -0.73], [5.0, 0.72, 0.58, -0.73], [5.6, 0.78, 0.68, -0.73], [6.4, 0.8, 0.78, -0.73], [7.6, 0.82, 0.86, -0.72], [9, 0.84, 0.94, -0.72], [14, 0.84, 0.94, -0.72], [20, 0.82, 0.9, -0.76], [26, 0.66, 0.66, -0.6], [29, 0.4, 0.42, -0.3], [31.0, 0.05, 0.16, 0.06]],
    probe: [[0, 0, -0.27, 1.4]],
    canopy: [{ st: [[4.55, 0.14, 0.5, 0.36], [4.95, 0.34, 0.74, 0.3], [5.5, 0.42, 1.0, 0.24], [6.2, 0.45, 1.08, 0.24], [7.4, 0.44, 1.1, 0.3], [8.5, 0.3, 0.98, 0.5]], frames: [5.35, 6.05, 6.75], solid: [[6.1, 6.7], [7.5, 9]], rail: 0.1, seats: [[5.85, 0], [7.35, 0]] }],
    wing: [[4.0, 29.6, 0.6, -0.08, 0.26], [4.05, 29.6, 0.98, -0.08, 0.24], [4.5, 29.6, 1.18, -0.08, 0.22], [6.0, 29.6, 1.42, -0.07, 0.22], [8.5, 29.6, 1.58, -0.06, 0.26], [15.4, 29.5, 1.86, -0.05, 0.32], [17.6, 29.0, 3.3, 0, 0.36], [17.9, 28.6, 5.0, 0, 0.34], [20.4, 28.7, 5.65, 0, 0.3], [23.0, 28.8, 6.05, 0, 0.26], [26.9, 28.6, 8.0, -0.1, 0.12], [27.4, 28.3, 8.36, -0.14, 0.07], [27.8, 28.1, 8.47, -0.16, 0.05]],
    duct: [{ wall: 0.94, st: [[17.5, 0.76, 0.78, -0.72, 2, 4.2], [18.5, 0.86, 0.92, -0.76, 2, 4.2], [20.8, 0.94, 1.08, -0.8, 2, 4.2], [24.8, 0.98, 1.28, -0.72, 2, 4.2], [27.7, 0.94, 1.26, -0.6, 2, 4.2]] }], noz: [[27.6, 29.3, 4.2, 0.33, 0.9]],
    fins: [{ y: 4.2, cant: -15, pts: [[1.15, 24.4, 28.7, 0.26], [1.6, 24.75, 29.1, 0.24], [3.35, 26.2, 28.75, 0.12], [3.58, 26.45, 28.65, 0.05]] }, { y: 4.3, cant: 12, pts: [[-0.8, 24.4, 27.4, 0.14], [-1.35, 25.2, 27.0, 0.06]] }],
    gear: { h: 2.08, nose: [9.4, 0.32, 2], main: [18.9, 2.5, 0.35, 2, 1, 2.5, -0.05], more: [[18.9, 2.0, 0.35, 1, 1, 2.25, -0.05]] },
    // The large centre-line fin opens after take-off. Infrared seekers in the front ends of the chines.
    extra: (g, c, st) => { c.hull([[15.7, 0.02, 0.02, -0.02, 2, 4.2], [17.3, 0.36, 0.36, -0.36, 2, 4.2], [18.1, 0.5, 0.5, -0.5, 2, 4.2]], 0x2c2f33, true); c.tube([3.98, 0.86, -0.08], [4.2, 0.86, -0.08], 0.07, 0.1, 0x55402f, true); code(g, c, '06934', 27.0, 2.0, 0.4, 0xb9bcbc, 4.1, -0.27); const f = st === 'flying'; if (f) { const v = hex(0x26292d), P: V3[] = [c.P(24.6, 0.07, -0.6), c.P(28.4, 0.07, -0.42), c.P(28.2, 0.03, -2.0), c.P(26.3, 0.03, -2.0)]; g.quad(P[0], P[3], P[2], P[1], v, K.CANVAS); const R = P.map(([x, y, z]): V3 => [x, -y, z]); g.quad(R[0], R[1], R[2], R[3], v, K.CANVAS); g.quad(P[0], R[0], R[3], P[3], v, K.CANVAS); g.quad(P[1], P[2], R[2], R[1], v, K.CANVAS); } },
  },
  // XB-70: six pipes in one box, tips that fold down at speed.
  xb70: {
    n: 28.4, paint: { top: 0xe2e4e0, low: 0xdadcd8 }, mark: 'usaf', badge: [7.6, 1.1], text: [['U S AIR FORCE', 21.5, 0.75, 0.75, 0x1c2a55]], era: 'jet',
    body: [[1.6, 0.05, -0.08, -0.2], [3.0, 0.42, 0.14, -0.48], [5, 0.82, 0.48, -0.66], [7.2, 1.08, 0.9, -0.68], [9, 1.24, 1.66, -0.62], [10.4, 1.32, 2.0, -0.56], [12, 1.36, 2.18, -0.52], [15, 1.4, 2.24, -0.46], [20, 1.38, 2.3, -0.5], [24, 1.32, 2.22, -0.6], [28, 1.2, 2.02, -0.7], [33, 1.1, 1.7, -0.7], [39, 1.0, 1.32, -0.7], [45, 0.85, 0.95, -0.6], [51, 0.6, 0.6, -0.5], [56.4, 0.15, 0.24, -0.1]],
    probe: [[0, 0, -0.14, 1.7]], glaze: [[7.6, 9.3, 26, 154, 2, 6]],
    more: [{ st: [[24.7, 0.05, -0.55, -2.1, 5], [26, 0.3, -0.5, -2.45, 6], [28, 0.7, -0.45, -2.7, 7], [30, 1.4, -0.4, -2.78, 8], [33, 2.6, -0.35, -2.62, 9], [37, 3.6, -0.3, -2.42, 9], [42, 4.5, -0.2, -2.25, 9], [46, 4.7, -0.1, -2.12, 9], [52, 4.7, 0, -1.78, 9], [56.2, 4.68, 0.02, -1.45, 9]], cap: true, seg: 24 }],
    duct: [{ wall: 0.95, dark: false, rake: -0.4, st: [[27.0, 1.05, -0.5, -2.66, 8, 1.3], [30, 1.2, -0.42, -2.72, 8, 1.5], [34, 1.3, -0.4, -2.5, 8, 1.7]] }],
    wing: [[20.8, 57.0, 0.1, -0.5, 0.2], [22.5, 57.0, 1.2, -0.42, 0.5], [25.6, 57.4, 2.0, -0.34, 0.6], [32.6, 57.6, 4.1, -0.2, 0.66], [39.0, 57.6, 7.0, -0.08, 0.5], [45.9, 57.5, 10.1, 0, 0.34]],
    wing2: undefined, tail: [[11.7, 16.4, 0.9, 1.45, 0.24], [13.2, 15.8, 4.32, 1.45, 0.12], [13.4, 15.7, 4.4, 1.45, 0.05]],
    fins: [{ y: 4.5, pts: [[0.1, 51.0, 57.4, 0.34], [0.6, 51.7, 58.1, 0.32], [4.4, 56.6, 58.95, 0.14], [4.62, 56.9, 59.0, 0.06]] }],
    pipes: [[57.4, 0.8, -0.75, 0.5], [57.4, 2.35, -0.75, 0.5], [57.4, 3.9, -0.75, 0.5]], burner: true,
    gear: { h: 4.93, nose: [28.0, 0.55, 2], main: [41.8, 3.65, 0.56, 2, 2, 3.65, -2.0] },
    extra: (g, c, st) => { const a = st === 'flying' ? 0.42 : 0, C = Math.cos(a), S = Math.sin(a), T = (l: Sec[]) => l.map(([p, q, y, , t]): Sec => [p, q, 10.1 + (y - 10.1) * C, -(y - 10.1) * S, t]); c.surf(T([[45.9, 57.5, 10.05, 0, 0.36], [52.0, 57.6, 12.9, 0, 0.24], [58.2, 58.9, 15.8, 0, 0.1], [58.55, 59.0, 16.0, 0, 0.05]])); c.hull([[42.8, 0.03, 0.05, -0.05, 2, 10.1], [44.5, 0.24, 0.22, -0.26, 2, 10.1], [54, 0.28, 0.24, -0.28, 2, 10.1], [57.5, 0.1, 0.1, -0.12, 2, 10.1]], undefined, true);
      for (const y of [0.8, 2.35, 3.9]) { c.tube([55.9, y, -0.75], [57.4, y, -0.75], 0.7, 0.58, 0x6b6d6b, true); c.tube([57.39, y, -0.75], [57.41, y, -0.75], 0.5, 0.5, 0x141210, true); } c.box(27.9, 0, -2.72, 2.2, 0.9, 0.2, 0xdadcd8); code(g, c, '20001', 55.9, 2.3, 0.6, INK, 4.62); },
  },
  // YF-23: diamond wing, fuselage ridge between two engine humps, exhaust troughs, leaning tails.
  yf23: {
    n: 10.6, paint: { top: 0x5d676c, low: 0x646e73, nose: [0.85, 0x6c767b], camo: { b: 0x4c565b, pat: 0, size: 5.5, part: 0.4 } }, mark: 'lowvis', badge: [4.6, 0.42], side: [5.4, 0.05, 0.24],
    body: [[0, 0.03, 0.02, -0.06, 1.7], [0.8, 0.34, 0.26, -0.34, 1.7], [2.0, 0.64, 0.62, -0.5, 1.7], [3.0, 0.8, 0.84, -0.56, 1.8], [4.6, 1.0, 1.1, -0.58, 1.9], [6.2, 1.12, 1.3, -0.6, 2], [8.5, 1.1, 1.1, -0.66, 2.1], [11, 0.85, 0.82, -0.72, 2.2], [13.5, 0.75, 0.62, -0.7, 2.4], [17, 0.75, 0.4, -0.44, 2.6], [19.2, 0.6, 0.18, -0.12, 3], [20.5, 0.05, 0.08, 0.02]],
    canopy: [{ st: [[2.55, 0.1, 0.76, 0.6], [3.1, 0.38, 1.12, 0.46], [3.9, 0.52, 1.52, 0.46], [4.7, 0.54, 1.66, 0.5], [5.4, 0.48, 1.56, 0.6], [6.2, 0.32, 1.34, 0.8], [7.0, 0.1, 1.2, 0.9]], rail: 0.12, glass: 0x4e4b36, frames: [3.95], seats: [[4.75, 0]] }],
    duct: [{ rake: -0.9, wall: 0.93, st: [[8.6, 0.62, -0.02, -0.92, 4.5, 2.02], [9.6, 0.7, 0.1, -0.98, 4.5, 1.98], [11.5, 0.78, 0.2, -0.9, 4, 1.85], [14, 0.8, 0.2, -0.72, 4, 1.7], [16.5, 0.78, 0.1, -0.5, 4, 1.65]] }],
    more: [{ st: [[7.8, 0.1, 0.12, 0.0, 2.2, 1.85], [9, 0.62, 0.42, -0.1, 2.4, 1.85], [11, 0.76, 0.82, -0.2, 2.6, 1.7], [13, 0.78, 1.0, -0.3, 2.8, 1.62], [16, 0.76, 1.0, -0.3, 3, 1.58], [17.1, 0.7, 0.86, -0.25, 3, 1.56], [17.5, 0.62, 0.3, -0.2, 3, 1.55]], both: true }],
    wing: [[2.0, 20.5, 0.02, 0.0, 0.05], [4.4, 19.9, 0.7, 0.0, 0.2], [7.0, 19.1, 1.28, 0.0, 0.4], [7.55, 19.5, 1.8, 0.0, 0.42], [7.95, 19.95, 2.15, 0.0, 0.36], [8.3, 19.5, 2.5, 0.0, 0.3], [8.36, 16.15, 2.56, 0.0, 0.3], [11.45, 13.3, 6.1, 0.0, 0.1], [11.8, 13.0, 6.5, 0.0, 0.07], [11.95, 12.85, 6.64, 0.0, 0.04]],
    fins: [{ y: 2.42, cant: 42, pts: [[0.0, 16.2, 19.6, 0.22], [0.95, 17.0, 20.55, 0.18], [2.6, 18.15, 19.35, 0.08], [2.8, 18.3, 19.15, 0.05]] }], burner: true, pipes: [[18.2, 1.45, 0.28, 0.32]],
    gear: { h: 1.95, nose: [4.9, 0.29], main: [11.6, 1.6, 0.45, 1, 1, 1.5, -0.5] },
    // Tiled troughs that hide the exhaust from below.
    extra: (g, c) => { patch(g, c, [[17.3, 1.05, 0.78], [17.3, 2.1, 0.78], [17.5, 2.1, 0.22], [17.5, 1.05, 0.22]], 0x17191a, K.DARK); patch(g, c, [[17.45, 0.95, 0.24], [17.45, 2.18, 0.24], [19.4, 1.95, 0.06], [19.1, 1.2, 0.06]], 0x3a3e40); code(g, c, 'YF', 18.4, 1.35, 0.5, 0x2a3034, 3.62, 0.9); },
  },
  rah66: {
    n: 6.9, paint: { top: 0x3d4538, low: 0x3d4538 }, mark: 'none', text: [['UNITED STATES ARMY', 8.7, 0.1, 0.14, 0x1b1e19]],
    body: [[0.05, 0.12, -0.02, -0.52, 1.7], [0.4, 0.34, 0.16, -0.6, 1.7], [1.0, 0.56, 0.34, -0.64, 1.7], [1.7, 0.74, 0.34, -0.66, 1.7], [2.6, 0.92, 0.36, -0.68, 1.7], [3.9, 1.04, 0.52, -0.7, 1.7], [5.0, 1.05, 0.9, -0.72, 1.7], [6.4, 1.05, 0.95, -0.7, 1.7], [7.5, 1.0, 0.86, -0.68, 1.7], [8.4, 0.88, 0.62, -0.65, 1.7], [10, 0.5, 0.48, -0.6, 1.8], [11.2, 0.3, 0.38, -0.62, 1.8], [12.6, 0.22, 0.3, -0.6, 2]],
    canopy: [{ st: [[1.25, 0.12, 0.44, 0.2, 2.2], [1.7, 0.42, 0.74, 0.04, 2.2], [2.55, 0.6, 1.28, 0.02, 2.3], [3.4, 0.64, 1.4, 0.1, 2.3], [4.2, 0.62, 1.42, 0.3, 2.3], [4.6, 0.56, 1.4, 0.5, 2.3]], frames: [2.5, 2.95, 3.3], solid: [[4.15, 5]], rail: 0.12, seats: [[2.5, 0], [3.7, 0]] }],
    more: [{ st: [[4.0, 0.4, 1.36, 0.6, 2.3], [4.6, 0.62, 1.6, 0.6, 2.3], [5.6, 0.66, 1.66, 0.6, 2.2], [6.4, 0.58, 1.4, 0.6, 2.1], [7.4, 0.42, 1.0, 0.5, 2], [8.6, 0.12, 0.62, 0.4, 2]] }],
    wing: [], fins: [{ pts: [[0.42, 10.45, 13.0, 0.2], [0.6, 10.75, 12.95, 0.22], [1.05, 11.2, 12.55, 0.2], [2.1, 12.25, 13.15, 0.16]] }, { pts: [[0.6, 11.4, 12.9, 0.24], [0.06, 12.0, 13.2, 0.24], [-0.5, 11.3, 12.6, 0.2], [-0.72, 11.2, 12.2, 0.1]] }], tail: [[12.35, 13.25, 0.05, 2.14, 0.14], [12.37, 13.25, 1.4, 2.14, 0.1], [12.41, 13.22, 1.47, 2.14, 0.05]],
    rotor: [{ x: 5.05, z: 1.96, R: 5.95, n: 5, w: 0.19, foot: 1.6, phase: 0 }],
    gear: { h: 1.25, main: [3.55, 0.98, 0.27, 1, 1, 0.7, -0.45], more: [[10.75, 0, 0.19, 1, 1, 0, -0.5]] },
    extra: (g, c) => { c.box(3.6, 0, 0.16, 0.5, 0.36, 0.44, 0x23282a); ring(g, c, 11.75, 0.02, 0.76, 0.32, 8, 0x3d4538); c.hull([[11.0, 0.05, -0.66, -0.76, 2.4], [10.7, 0.2, -0.56, -0.82, 2.6]].reverse() as St[]);
      // Sight window, folded three-barrel gun, sunken engine inlets and exhaust slots down the sides of the tail.
      c.hull([[-0.04, 0.17, 0.02, -0.4, 3], [0.1, 0.27, 0.08, -0.46, 3], [0.5, 0.3, 0.12, -0.46, 3]], 0x20272b); c.hull([[0.55, 0.08, -0.6, -0.78], [1.0, 0.24, -0.56, -0.9], [2.0, 0.24, -0.6, -0.9], [2.6, 0.06, -0.64, -0.78]]); c.tube([-0.35, 0, -0.62], [0.9, 0, -0.74], 0.05, 0.06, 0x26292a); patch(g, c, [[4.75, 0.72, 0.92], [5.35, 0.72, 1.12], [5.35, 0.98, 0.62], [4.9, 1.0, 0.6]], 0x14181a, K.DARK); patch(g, c, [[8.2, 0.93, 0.02], [10.4, 0.46, 0.0], [10.4, 0.45, -0.1], [8.2, 0.92, -0.1]], 0x181b1a, K.DARK); patch(g, c, [[4.3, 1.03, -0.12], [6.9, 1.05, -0.12], [6.9, 1.05, -0.15], [4.3, 1.03, -0.15]], 0x23291f); },
  },
  ah56: {
    n: 7.6, paint: { top: OD, low: OD }, mark: 'none', text: [['UNITED STATES ARMY', 11.6, 0.05, 0.2, 0xb8b9ac]],
    body: [[0.02, 0.16, -0.5, -0.92], [0.12, 0.3, -0.4, -1.0, 2.3], [0.6, 0.44, -0.26, -1.03, 2.6], [1.2, 0.54, -0.26, -1.05, 3], [2.4, 0.58, -0.02, -1.1, 3.4], [4.0, 0.58, 0.26, -1.12, 3.6], [4.6, 0.58, 0.48, -1.12, 3.6], [6, 0.6, 0.5, -1.13, 3.6], [8, 0.58, 0.5, -1.12, 3.4], [9.8, 0.5, 0.5, -1.02, 3], [12, 0.38, 0.49, -0.58, 2.7], [14, 0.27, 0.46, -0.2, 2.4], [16.0, 0.18, 0.4, 0.04, 2.2], [16.35, 0.14, 0.36, 0.08]],
    canopy: [{ st: [[0.72, 0.36, -0.12, -0.4, 3.2], [1.2, 0.5, 0.46, -0.3, 3.4], [1.75, 0.55, 0.96, -0.2, 3.4], [2.6, 0.56, 1.16, -0.05, 3.2], [3.4, 0.56, 1.2, 0.1, 3.2], [4.0, 0.52, 1.14, 0.24, 3], [4.5, 0.44, 1.0, 0.4, 2.6]], frames: [1.3, 2.35, 2.55, 3.45, 3.6], rail: 0.06, seats: [[2.1, 0], [3.3, 0]] }],
    more: [{ st: [[4.1, 0.34, 1.02, 0.4, 3], [5.0, 0.44, 1.12, 0.4, 3], [5.7, 0.48, 1.4, 0.4, 3], [6.4, 0.5, 1.48, 0.4, 2.8], [7.6, 0.48, 1.46, 0.4, 2.8], [9.0, 0.4, 1.28, 0.4, 2.8], [9.7, 0.36, 1.24, 0.5, 2.8]], cap: true }, { st: [[3.6, 0.1, -0.3, -0.62, 2.4, 0.6], [4.4, 0.46, -0.18, -0.84, 3, 0.68], [6.2, 0.62, -0.14, -0.9, 3.4, 0.66], [8.0, 0.58, -0.3, -0.92, 3.2, 0.62], [9.9, 0.1, -0.62, -0.84, 2.4, 0.52]], both: true }],
    wing: [[6.1, 7.86, 1.1, -0.56, 0.3], [6.85, 7.97, 3.95, -0.14, 0.16], [6.98, 7.95, 4.07, -0.12, 0.08]],
    tail: [[15.05, 16.05, 0.1, 0.2, 0.18], [15.35, 16.05, 1.62, 0.2, 0.12]], fins: [{ pts: [[0.0, 14.1, 15.9, 0.24], [-0.4, 14.35, 15.75, 0.24], [-1.7, 15.2, 16.0, 0.14], [-1.8, 15.3, 15.95, 0.08]] }],
    rotor: [{ x: 6.58, z: 1.86, R: 7.81, n: 4, w: 0.34, foot: 1.4, phase: 0.785 }], tailRotor: { x: 15.95, y: 1.92, z: 0.2, R: 1.52, n: 4, w: 0.14 },
    eng: [{ k: 'bare', x: 15.6, y: 0, z: 0.2, r: 0.2, l: 0.5, nac: [16.4, 0.2, 0.2], prop: [1.52, 3, 0.1, 1.4], pusher: true, spin: [0.17, 0.28] }],
    gear: { h: 2.3, main: [7.65, 1.15, 0.36, 1, 1, 0.95, -0.7], more: [[15.5, 0, 0.2, 1, 1, 0, -1.6]] },
    extra: (g, c) => { void g; c.box(2.62, 0, 0.1, 0.24, 0.3, 0.7, 0x23282a); c.box(0.0, 0, -0.42, 0.45, 0.5, 0.08, 0x3a3f33); c.tube([0.05, 0, -0.76], [-0.18, 0, -0.78], 0.09, 0.08, 0x26292a); c.tube([0.35, 0, -1.0], [0.35, 0, -1.2], 0.2, 0.17, 0x33382e);
      // Belly turret with the 30 mm gun, stabilising bar over the rotor, exhaust, wing pylons with rocket pods and TOW boxes.
      c.tube([7.7, 0, -1.08], [7.7, 0, -1.36], 0.42, 0.36, 0x40452f); c.tube([6.3, 0, -1.3], [7.6, 0, -1.28], 0.045, 0.06, 0x26292a); c.tube([9.65, 0, 0.92], [9.95, 0, 0.92], 0.34, 0.33, 0x24211e); c.tube([6.58, 0, 1.9], [6.58, 0, 2.22], 0.13, 0.1, 0x4a5052); c.tube([5.75, -0.0, 2.2], [7.41, 0.0, 2.2], 0.05, 0.05, 0x3a3f33);
      c.box(6.6, 1.9, -0.62, 0.8, 0.09, 0.3, 0x3a3f33, true); c.box(6.7, 3.0, -0.5, 0.8, 0.09, 0.3, 0x3a3f33, true); c.box(6.2, 3.0, -0.96, 1.5, 0.44, 0.46, 0x474c37, true); for (const y of [2.89, 3.11]) for (const z of [-0.62, -0.84]) c.tube([6.17, y, z], [6.23, y, z], 0.085, 0.085, 0x15181a, true); c.tube([6.0, 1.9, -0.86], [7.6, 1.9, -0.86], 0.2, 0.2, 0x5b6048, true); c.tube([5.98, 1.9, -0.86], [6.02, 1.9, -0.86], 0.17, 0.17, 0x1a1c1a, true); c.hull([[6.3, 0.05, 1.5, 1.3, 2, 0.42], [6.5, 0.22, 1.62, 1.1, 2.2, 0.42], [7.8, 0.22, 1.5, 0.9, 2.2, 0.4]], undefined, true); },
  },
});
