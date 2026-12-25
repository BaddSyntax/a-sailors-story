import { peg, RACK } from './rackbook.ts';
import { missileGeo } from './missile_shapes.ts';
import { DRESS } from './airmarks.ts';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { dome } from './planes_dome.ts';
import { DK, GLASS, WHITE, airscrew, badge, cutAt, foil, insignia, loft, mirror, nosed, office, onBody, parted, pivoted, smooth, wings } from './planes_base.ts';
import type { Swing } from './planes_base.ts';
import type { Fold, Mark, Row, Sec, St } from './planes_base.ts';

/** Fin section: leading edge x, trailing edge x, height. */
type FinSt = [number, number, number];
/** Engine or intake trunk with an open mouth. `rake` pushes the top lip ahead of the bottom one. */
export interface Pod { st: St[]; rake?: number; /** fan face visible inside */ fan?: number; /** jet pipe at the back */ dark?: boolean; col?: number; wall?: number; one?: boolean }
/** Everything that makes one jet: body stations, lifting surfaces, nacelles, nozzles, colours. Metres, nose +x. */
export interface Jet {
  /** national marking, a star if left out */ sign?: Mark; top: number; low: number; body: St[]; radome?: [number, number]; /** more bodies of revolution on the centre line */ more?: St[][]; canopy: St[]; glass?: number; /** stretches of the canopy that are glazed, all of it if left out */ lights?: [number, number][]; frames: number[]; /** panes, if the frames alone do not say it */ rows?: Row[]; /** seats: x, y */ seats?: P2[]; /** colour of the canopy frame */ frame?: number; wing: Sec[]; swept?: Sec[]; tail: Sec[]; fold?: Fold; mark: [number, number, number];
  fins: { y: number; root?: FinSt; tip?: FinSt; pts?: FinSt[]; cant?: number; t?: number; col?: number; band?: number }[];
  nac?: { st: St[]; dark?: boolean }[]; pods?: Pod[]; noz?: [number, number, number, number, number][]; /** as in airframe.ts, with the shape of a pod or missile at the end */ stores?: [number, number, number, number, number, number, string?][];
  /** marking on the side: x, y, z, radius */ side?: [number, number, number, number]; /** lettering: text, x of its middle, y, z, height, colour */ text?: [string, number, number, number, number, number][];
  /** wheels: nose x, main x, main y, tyre radius, height of the body axis above the deck, nose tyre radius, bicycle gear with outriggers at (x, y) */ gear?: { nx: number; mx: number; my: number; r: number; h: number; nr?: number; twin?: boolean; out?: [number, number, number] };
  /** wings that swing back in flight */ pivot?: Swing; /** has an afterburner */ burner?: boolean; /** where the exhaust leaves (x, y, z, radius) when it is not one of `noz`; both sides if y is not 0 */ pipes?: [number, number, number, number][];
  extra?: (g: Geo, c: { top: V3; low: V3 }, state: string) => void;
}
/** Plain stencil letters, drawn as strokes on a unit cell 0.7 wide. */
const FONT: Record<string, [number, number, number, number][]> = {
  A: [[0, 0, 0.35, 1], [0.35, 1, 0.7, 0], [0.12, 0.35, 0.58, 0.35]], E: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0, 0.5, 0.5, 0.5], [0, 0, 0.6, 0]], I: [[0.3, 0, 0.3, 1]], M: [[0, 0, 0, 1], [0, 1, 0.35, 0.4], [0.35, 0.4, 0.7, 1], [0.7, 1, 0.7, 0]], N: [[0, 0, 0, 1], [0, 1, 0.65, 0], [0.65, 0, 0.65, 1]], R: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0.6, 1, 0.6, 0.5], [0.6, 0.5, 0, 0.5], [0.2, 0.5, 0.65, 0]], V: [[0, 1, 0.35, 0], [0.35, 0, 0.7, 1]], Y: [[0, 1, 0.35, 0.5], [0.7, 1, 0.35, 0.5], [0.35, 0.5, 0.35, 0]], S: [[0.6, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 0.6, 0.5], [0.6, 0.5, 0.6, 0], [0.6, 0, 0, 0]],
  B: [[0, 0, 0, 1], [0, 1, 0.5, 1], [0.5, 1, 0.5, 0.52], [0, 0.52, 0.6, 0.52], [0.6, 0.52, 0.6, 0], [0.6, 0, 0, 0]], C: [[0.6, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.6, 0]], G: [[0.6, 1, 0, 1], [0, 1, 0, 0], [0, 0, 0.6, 0], [0.6, 0, 0.6, 0.45], [0.6, 0.45, 0.35, 0.45]], H: [[0, 0, 0, 1], [0.6, 0, 0.6, 1], [0, 0.5, 0.6, 0.5]], P: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0.6, 1, 0.6, 0.5], [0.6, 0.5, 0, 0.5]], Q: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0.6, 1, 0.6, 0], [0.6, 0, 0, 0], [0.35, 0.3, 0.7, -0.1]], T: [[0, 1, 0.7, 1], [0.35, 1, 0.35, 0]], W: [[0, 1, 0.15, 0], [0.15, 0, 0.35, 0.6], [0.35, 0.6, 0.55, 0], [0.55, 0, 0.7, 1]], X: [[0, 0, 0.65, 1], [0, 1, 0.65, 0]], Z: [[0, 1, 0.6, 1], [0.6, 1, 0, 0], [0, 0, 0.6, 0]],
  O: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0.6, 1, 0.6, 0], [0.6, 0, 0, 0]], L: [[0, 1, 0, 0], [0, 0, 0.55, 0]], U: [[0, 1, 0, 0], [0, 0, 0.6, 0], [0.6, 0, 0.6, 1]], F: [[0, 0, 0, 1], [0, 1, 0.6, 1], [0, 0.5, 0.5, 0.5]], K: [[0, 0, 0, 1], [0.6, 1, 0, 0.45], [0.2, 0.55, 0.65, 0]], J: [[0.5, 1, 0.5, 0], [0.5, 0, 0, 0], [0, 0, 0, 0.3]], D: [[0, 0, 0, 1], [0, 1, 0.45, 1], [0.45, 1, 0.6, 0.75], [0.6, 0.75, 0.6, 0.25], [0.6, 0.25, 0.45, 0], [0.45, 0, 0, 0]],
};
const SEG7: Record<string, string> = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abfgcd' }, SG: Record<string, [number, number, number, number]> = { a: [0, 1, 0.6, 1], b: [0.6, 1, 0.6, 0.5], c: [0.6, 0.5, 0.6, 0], d: [0, 0, 0.6, 0], e: [0, 0, 0, 0.5], f: [0, 0.5, 0, 1], g: [0, 0.5, 0.6, 0.5] };
export function lettering(g: Geo, s: string, x: number, at: (x: number, z: number) => number, z: number, h: number, col: V3) {
  if (DRESS.as || (DRESS.tail && /^[A-Z]{2}$/.test(s))) return; const adv = 0.95 * h, W = s.length * adv, t = h * 0.075;
  for (const side of [1, -1]) [...s].forEach((ch, i) => {
    const l = FONT[ch] ?? [...(SEG7[ch] ?? '')].map((q) => SG[q]), o = -W / 2 + i * adv;
    for (const [a0, b0, c0, d0] of l) for (let q = 0; q < 4; q++) { const L = (u: number, v: number, k: number) => u + (v - u) * k, a = L(a0, c0, q / 4), b = L(b0, d0, q / 4), c = L(a0, c0, (q + 1) / 4), d = L(b0, d0, (q + 1) / 4); const ux = c - a, uz = d - b, n = Math.hypot(ux, uz) || 1, px = (-uz / n) * t, pz = (ux / n) * t, P = (u: number, v: number, k: number): V3 => { const X = x - side * (o + u * h + k * px), Z = z + (v - 0.5) * h + k * pz; return [X, side * (at(X, Z) * 1.018 + 0.012), Z]; }, A = P(a, b, 1), B = P(c, d, 1), C = P(c, d, -1), D = P(a, b, -1); g.quad(A, B, C, D, col, K.CANVAS); }
  });
}
/** National marking on the side of the body. */
export function sideMark(g: Geo, x: number, at: (x: number, z: number) => number, z: number, r: number, m: Mark) {
  for (const s of [1, -1]) { const t = new Geo(); insignia(t, 0, 0, 0, r, m); const L = fine(m === 'star' || DRESS.as ? turn90(t) : t, r * 0.45), q = new Geo(); for (let i = 0; i < L.p.length; i += 3) { const X = x - s * L.p[i], Z = z + L.p[i + 1]; q.p.push(X, s * (at(X, Z) * 1.018 + L.p[i + 2] + 0.01), Z); q.n.push(-s * L.n[i], s * L.n[i + 2], L.n[i + 1]); } q.c = L.c; q.k = L.k; g.add(q); }
}
/** Cut big flat triangles up so that they can follow a curved side. */
function fine(t: Geo, max: number): Geo {
  const q = new Geo(), go = (a: V3, b: V3, c: V3, col: V3, d: number) => { const l = [Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(b[0] - c[0], b[1] - c[1]), Math.hypot(c[0] - a[0], c[1] - a[1])], m = Math.max(...l); if (d > 5 || m < max) { q.tri(a, b, c, col, K.CANVAS); return; } const h = (u: V3, v: V3): V3 => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2, (u[2] + v[2]) / 2]; if (l[0] === m) { const e = h(a, b); go(a, e, c, col, d + 1); go(e, b, c, col, d + 1); } else if (l[1] === m) { const e = h(b, c); go(a, b, e, col, d + 1); go(a, e, c, col, d + 1); } else { const e = h(c, a); go(a, b, e, col, d + 1); go(e, b, c, col, d + 1); } };
  for (let i = 0; i < t.p.length; i += 9) { const v = (k: number): V3 => [t.p[i + k], t.p[i + k + 1], t.p[i + k + 2]], n = t.n[i + 2]; if (n > 0.5) go(v(0), v(3), v(6), [t.c[i], t.c[i + 1], t.c[i + 2]], 0); } return q;
}
const turn90 = (t: Geo) => { const q = new Geo(); q.add(t, 0, 0, 0, Math.PI / 2); return q; };
/** Intake trunk or nacelle: outer skin, rounded lip, dark lining and a fan. */
export function pod(g: Geo, o: Pod, skin: (x: number, up: number) => V3, q: { seg: number; sub: number; side: number }) {
  const S = smooth(o.st, q.sub, q.side), seg = q.seg + 4, x0 = S[0][0], x9 = S[S.length - 1][0], rk = o.rake ?? 0, zm = (S[0][2] + S[0][3]) / 2, hh = Math.max(0.01, S[0][2] - S[0][3]);
  const ring = ([x, w, zt, zb, n, yc]: number[], k = 1, dx = 0): V3[] => Array.from({ length: seg }, (_, i): V3 => { const a = ((i + 0.5) / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / n, z = (zt + zb) / 2 + ((zt - zb) / 2) * k * Math.sign(s) * Math.pow(Math.abs(s), e), f = Math.max(0, 1 - (x0 - x) / Math.max(0.5, Math.abs(rk) * 1.6)); return [x + dx + rk * f * ((z - zm) / hh), yc + w * k * Math.sign(c) * Math.pow(Math.abs(c), e), z]; });
  const rows = S.map((r) => ring(r)); g.skin(rows, (i, k) => skin((S[i][0] + S[i + 1][0]) / 2, Math.sin(((k + 1) / seg) * Math.PI * 2)), K.CANVAS);
  const w = o.wall ?? 0.9, lipC = shade(skin(x0, 0.5), 1.12), A = rows[0], B = ring(S[0], (1 + w) / 2, 0.05), C = ring(S[0], w), D = ring(S[0], w * 0.92, -0.75); g.skin([A, B, C], () => lipC, K.CANVAS); g.skin([C, D], () => shade(skin(x0, 0.5), 0.32), K.DARK);
  const m = D.reduce((a, p): V3 => [a[0] + p[0] / seg, a[1] + p[1] / seg, a[2] + p[2] / seg], [0, 0, 0] as V3), fan = (i: number) => (o.fan && i % 2 ? hex(0x3c4145) : hex(0x101214)); for (let i = 0; i < seg; i++) { g.tri(m, D[i], D[(i + 1) % seg], fan(i), K.DARK); g.tri(m, D[(i + 1) % seg], D[i], fan(i), K.DARK); }
  if (o.fan) g.tube([m[0], m[1], m[2]], [m[0] + 0.32, m[1], m[2]], o.fan, 0.02, hex(0x6b7276), 8);
  if (o.dark) { const E = rows[rows.length - 1], n = E.reduce((a, p): V3 => [a[0] + p[0] / seg, a[1] + p[1] / seg, a[2] + p[2] / seg], [0, 0, 0] as V3); for (let i = 0; i < seg; i++) { g.tri([x9 + 0.35, n[1], n[2]], E[(i + 1) % seg], E[i], DK, K.DARK); g.tri([x9 + 0.35, n[1], n[2]], E[i], E[(i + 1) % seg], DK, K.DARK); } }
}
/** Convergent-divergent jet nozzle with its petals. */
function nozzle(g: Geo, x0: number, x1: number, y: number, z: number, r: number) {
  const n = 16, pet = hex(0x4a4845), ring = (x: number, q: number) => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, y + Math.cos(a) * q, z + Math.sin(a) * q]; });
  g.skin([ring(x0, r), ring(x0 - (x0 - x1) * 0.45, r * 1.01), ring(x1, r * 0.78)], (_, k) => shade(pet, k % 2 ? 0.85 : 1.25), K.STEEL); const A = ring(x1, r * 0.77), B = ring(x1 + Math.min(0.6, (x0 - x1) * 0.7), r * 0.55), hot = hex(0x1a1614), c: V3 = [B[0][0], y, z]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.quad(A[i], A[j], B[j], B[i], hot, K.DARK); g.quad(B[i], B[j], A[j], A[i], hot, K.DARK); g.tri(c, B[i], B[j], hex(0x0c0a09), K.DARK); g.tri(c, B[j], B[i], hex(0x0c0a09), K.DARK); }
}
/** Wheels down: tyres, legs and doors. z = 0 is the body axis. */
export function wheels(g: Geo, o: NonNullable<Jet['gear']>, up: V3, belly?: (x: number) => number) {
  const leg = hex(0xc9ccc8), tyre = hex(0x16181a), z = -o.h, wheel = (x: number, y: number, r: number, w: number) => { const n = 14; const a = new Geo(); a.tube([x, y - w / 2, z + r], [x, y + w / 2, z + r], r, r, tyre, n); a.tube([x, y - w / 2 - 0.02, z + r], [x, y + w / 2 + 0.02, z + r], r * 0.52, r * 0.52, leg, 10); a.tube([x, y + w / 2 + 0.02, z + r], [x, y - w / 2 - 0.02, z + r], r * 0.52, r * 0.52, leg, 10); g.add(a); };
  const nr = o.nr ?? o.r * 0.72, bn = belly?.(o.nx) ?? -0.5; g.tube([o.nx, 0, z + nr], [o.nx + 0.1, 0, bn + 0.15], 0.06, 0.09, leg, 8); g.tube([o.nx + 0.04, 0, z + nr + (bn - z - nr) * 0.55], [o.nx + 0.75, 0, bn + 0.1], 0.04, 0.04, leg, 5); if (o.out) { wheel(o.nx, 0, nr, 0.24); g.box(o.nx, 0, z + nr * 2 + 0.03, 0.16, 0.34, 0.08, leg, leg, K.CANVAS); mirror((s) => g.box(o.nx, s * 0.155, z + nr - 0.04, 0.1, 0.03, nr + 0.1, leg, leg, K.CANVAS)); } else { mirror((s) => wheel(o.nx, s * 0.17, nr, 0.15)); g.tube([o.nx, -0.17, z + nr], [o.nx, 0.17, z + nr], 0.05, 0.05, leg, 6); }
  // Bay doors hang from the belly on both sides of the leg.
  mirror((s) => { const h = Math.min(0.42, (bn - z - nr) * 0.6), P = (x: number, q: number): V3 => [x, s * (0.24 + q * 0.12), bn + 0.12 - q * (h + 0.12)]; for (const d of [0, 0.02]) { const e = (v: V3): V3 => [v[0], v[1] + s * d, v[2]]; g.quad(e(P(o.nx - 0.55, 0)), e(P(o.nx + 0.5, 0)), e(P(o.nx + 0.42, 1)), e(P(o.nx - 0.5, 1)), d ? up : leg, K.CANVAS); } });
  if (o.out) { g.tube([o.mx, 0, z + o.r], [o.mx + 0.1, 0, -0.2], 0.1, 0.13, leg, 7); mirror((s) => { wheel(o.mx, s * 0.2, o.r, 0.24); const [x, y, zt] = o.out!; g.tube([x, s * y, z + 0.17], [x, s * y, zt], 0.05, 0.07, leg, 6); wheel(x, s * y, 0.17, 0.1); }); return; }
  mirror((s) => { g.tube([o.mx, s * (o.my - 0.1), z + o.r], [o.mx + 0.25, s * (o.my - 0.35), -0.1], 0.1, 0.12, leg, 7); g.tube([o.mx + 0.1, s * (o.my - 0.12), z + o.r + 0.3], [o.mx + 1.0, s * (o.my - 0.45), -0.25], 0.045, 0.045, leg, 5); for (const d of o.twin ? [-0.22, 0.22] : [0.05]) wheel(o.mx, s * (o.my + d), o.r, o.twin ? 0.26 : 0.28); });
}

export function jet(o: Jet, state: string): Geo {
  const g = new Geo(), top = hex(o.top), low = hex(o.low), folded = state === 'folded', fly = state === 'flying', seg = fly ? 22 : 16, sub = fly ? 3 : 2, ps = fly ? 14 : 12;
  const skin = (x: number, up: number): V3 => (o.radome && x > o.radome[0] ? hex(o.radome[1]) : up < -0.35 ? low : top), glass = o.glass === undefined ? GLASS : hex(o.glass);
  const hull = new Geo(); loft(hull, o.body[0][1] > 0.02 ? nosed(o.body, Math.min(0.25, o.body[0][1])) : o.body, skin, { seg, sub }); for (const m of o.more ?? []) loft(hull, m, skin, { seg: Math.max(12, seg - 6), sub });
  // Canopy: panes let into a metal frame, with the crew in the opening under it.
  if (o.canopy.length) {
    const c = o.canopy, l = o.lights ?? [[c[c.length - 1][0], c[0][0]]], hi = Math.max(...l.map((q) => q[1])), lo = Math.min(...l.map((q) => q[0])), cut = [hi, ...o.frames.filter((x) => x < hi - 0.08 && x > lo + 0.08), lo], rows: Row[] = o.rows ?? cut.slice(1).map((x, i): Row => [cut[i], x, i ? [0.12, 3.02] : [0.12, 1.05, 2.09, 3.02]]).filter(([p, q]) => l.some(([u, v]) => (p + q) / 2 > u && (p + q) / 2 < v));
    office(g, hull, c, rows, (o.seats ?? [[(o.frames[0] ?? hi) - 0.95, 0]]), { paint: o.frame === undefined ? top : hex(o.frame), glass, seg, sub, gap: 0.07, helmet: o.sign === 'red' ? 0xd0d2cc : undefined, from: rows[0][0] - 0.15, to: rows[rows.length - 1][1] + 0.05 });
  }
  g.add(hull);
  for (const n of o.nac ?? []) mirror((s) => loft(g, n.st, skin, { seg: Math.min(seg, 18), sub: 1, side: s, cap: DK }));
  for (const n of o.pods ?? []) { const c = n.col === undefined ? skin : (_: number, up: number) => (up < -0.35 ? shade(hex(n.col!), 1.15) : hex(n.col!)); if (n.one) pod(g, n, c, { seg: ps + 4, sub: 2, side: 1 }); else mirror((s) => pod(g, n, c, { seg: ps, sub: 2, side: s })); }
  if (o.pivot) { const [a, b] = parted(o.wing, o.pivot), i = (wings(g, a, shade(top, 1.03), low, false, undefined, shade(top, 1.18)), g.p.length); wings(g, b, shade(top, 1.03), low, false, undefined, shade(top, 1.18)); pivoted(g, g.since(i), o.pivot, state); }
  else wings(g, folded && o.swept ? o.swept : o.wing, shade(top, 1.03), low, folded, o.swept ? undefined : o.fold, shade(top, 1.18)); wings(g, o.tail, top, low, false);
  for (const f of o.fins) for (const s of f.y ? [1, -1] : [1]) {
    const c = f.col === undefined ? top : hex(f.col), cant = Math.tan(((f.cant ?? 0) * Math.PI) / 180), P: FinSt[] = f.pts ?? [f.root!, f.tip!], z0 = P[0][2], z1 = P[P.length - 1][2];
    const at = (z: number): { a: V3; b: V3; t: number } => { let i = 0; while (i < P.length - 2 && (z1 > z0 ? z > P[i + 1][2] : z < P[i + 1][2])) i++; const u = (z - P[i][2]) / (P[i + 1][2] - P[i][2]), m = (j: number) => P[i][j] + (P[i + 1][j] - P[i][j]) * u, y = s * (f.y + (z - z0) * cant * (z1 > z0 ? 1 : -1)), k = (z - z0) / (z1 - z0); return { a: [m(0), y, z], b: [m(1), y, z], t: (f.t ?? 0.24) * (1 - 0.55 * k) }; };
    const lv = (a: number, b: number) => { const L = [z0 + (z1 - z0) * a, ...P.map((q) => q[2]).filter((z) => { const k = (z - z0) / (z1 - z0); return k > a + 0.01 && k < b - 0.01; }), z0 + (z1 - z0) * b]; return L.map(at); };
    if (f.band === undefined) foil(g, lv(0, 1), [0, 1, 0], c, c); else { foil(g, lv(0, 0.78), [0, 1, 0], c, c); foil(g, lv(0.78, 0.92), [0, 1, 0], hex(f.band), hex(f.band)); foil(g, lv(0.92, 1), [0, 1, 0], c, c); }
  }
  for (const [x0, x1, y, z, r] of o.noz ?? []) for (const s of y ? [1, -1] : [1]) nozzle(g, x0, x1, s * y, z, r);
  // Weapons and tanks on their pylons: x, y, z, length, radius, colour.
  for (const [x, y, z, l, r, c, f] of o.stores ?? []) { const i0 = g.p.length; for (const s of y ? [1, -1] : [1]) {
    if (folded && o.fold && !o.pivot && y > o.fold.y) continue; const cl = hex(c), off = peg([x, s * y, z], l, r, f) || !!f; if (f && !RACK.on) g.add(missileGeo(f, 'boost', 7), x, s * y, z); else if (!off) loft(g, [[x + l / 2, 0.01, z, z], [x + l * 0.38, r * 0.75, z + r * 0.75, z - r * 0.75], [x + l * 0.25, r, z + r, z - r], [x - l * 0.35, r, z + r, z - r], [x - l / 2, r * 0.5, z + r * 0.5, z - r * 0.5]].map(([a, b, c2, d]): St => [a, b, c2, d, 2, y]), () => cl, { seg: 8, sub: 1, side: s, cap: DK });
    if (r < 0.25 && !off) for (const a of [0.785, 2.356]) { const C = Math.cos(a), N = Math.sin(a); for (const [f0, f1, h] of [[0.36, 0.49, 2.6], ...(r < 0.12 ? [[-0.2, -0.32, 3.2]] : [])]) for (const k of [1, -1]) { const A: V3 = [x - l * f0, s * y, z], B: V3 = [x - l * f1, s * y + k * C * r * h, z + k * N * r * h], D: V3 = [x - l * f1, s * y, z]; g.tri(A, B, D, cl, K.CANVAS); g.tri(A, D, B, cl, K.CANVAS); } }
    if (y > 1.2) { const w = cutAt(o.wing, Math.min(y, o.wing[o.wing.length - 1][2])); if (z + r < w[3] - 0.05 && x < w[0] + l * 0.4) { const a = Math.min(x + l * 0.16, w[0] - 0.05), b = Math.max(a - Math.max(0.9, l * 0.34), w[1] + 0.1); g.prism([[a, s * y - 0.05], [a, s * y + 0.05], [b, s * y + 0.05], [b, s * y - 0.05]], z + r * 0.8, w[3], low, low, K.CANVAS); } }
  } if (o.pivot && y > o.pivot.cut) pivoted(g, g.since(i0), o.pivot, state, [x, y]); }
  if (!folded || o.pivot) { const i0 = g.p.length, [, y] = o.mark, q = cutAt(o.wing, y), v = o.sign ?? 'star', X = q[0] + (q[1] - q[0]) * 0.45; badge(g, o.wing, X, y, 1, o.mark[2], v); if (v !== 'star' || DRESS.as) badge(g, o.wing, X, y, -1, o.mark[2], v); if (o.pivot && y > o.pivot.cut) pivoted(g, g.since(i0), o.pivot, state); }
  // Half width of the aircraft's side at a point, so that paint follows the skin.
  const all = [o.body, ...(o.more ?? []), ...(o.pods ?? []).filter((q) => !q.dark || q.st[0][5]! < 1.2).map((q) => q.st)].map((l) => smooth(l, 4)), at = (x: number, z: number) => { let y = 0; for (const l of all) for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1]; if (x > a[0] || x < b[0]) continue; const f = (a[0] - x) / (a[0] - b[0] || 1), m = a.map((v, j) => v + (b[j] - v) * f), v = Math.abs(z - (m[2] + m[3]) / 2) / ((m[2] - m[3]) / 2 || 1); if (v < 1) y = Math.max(y, m[5] + m[1] * Math.pow(1 - Math.pow(v, m[4]), 1 / m[4])); } return y; };
  if (o.side) sideMark(g, o.side[0], at, o.side[2], o.side[3], o.sign ?? 'star'); for (const [t, x, , z, h, c] of o.text ?? []) lettering(g, t, x, at, z, h, hex(c));
  if (o.gear && !fly) wheels(g, o.gear, low, (x) => Math.min(...(o.pods ?? []).filter((q) => q.one && x < q.st[0][0] && x > q.st[q.st.length - 1][0]).map((q) => onBody(q.st).at(x)[3]), onBody(o.body).at(x)[3])); o.extra?.(g, { top, low }, state); return g;
}

const GULL = 0xa3aaac, BELLY = 0xd8dad6, LOWVIS = 0x89949b, LOWV2 = 0xa6afb4, INK = 0x23282c, AIM = 0xdcdcd4;
const w = (xl: number, xt: number, y: number, z: number, t: number): Sec => [xl, xt, y, z, t];
const walk = (g: Geo, x: number, y: number, z: number, l: number, b: number, c: V3) => mirror((s) => g.box(x, s * y, z, l, b, 0.015, c, c, K.CANVAS));
const intruderWing = (d: number): Sec[] => [w(5.0 + d, -0.35 + d, 0.8, 0.42, 0.3), w(4.4 + d, -0.38 + d, 1.35, 0.42, 0.42), w(3.5 + d, -0.45 + d, 2.0, 0.42, 0.44), w(2.52 + d, -0.8 + d, 3.73, 0.42, 0.34), w(0.32 + d, -1.48 + d, 7.55, 0.42, 0.18), w(-0.3 + d, -1.56 + d, 8.05, 0.42, 0.09)];
/** Hawkeye: the C as flown from the 1970s, the D with eight-bladed propellers, a refuelling probe and a flush antenna on the back. */
const hawkeye = (d: boolean): Jet => ({
    top: GULL, low: d ? GULL : BELLY, mark: [0, 8.8, 0.7], glass: 0x1c2a31,
    body: [[8.7, 0.05, 0.28, 0.12], [8.45, 0.34, 0.58, -0.12], [7.95, 0.62, 0.8, -0.32], [7.2, 0.86, 1.0, -0.52], [6.2, 0.96, 1.14, -0.7, 2.3], [4.7, 1.0, 1.16, -0.86, 2.6], [2.5, 1.02, 1.16, -0.96, 2.7], [0.5, 1.02, 1.16, -1.05, 2.7], [-1.8, 1.02, 1.12, -1.05, 2.6], [-3.6, 0.99, 1.02, -0.98, 2.4], [-5.4, 0.88, 0.94, -0.82, 2.2], [-6.8, 0.66, 0.88, -0.56, 2.1], [-7.8, 0.4, 0.78, -0.3], [-8.55, 0.14, 0.62, 0.02]],
    more: [[[5.2, 0.2, 1.2, 0.8], [4.3, 0.44, 1.38, 0.8, 2.6], [3.2, 0.46, 1.36, 0.8, 2.6], [1.6, 0.6, 1.5, 0.8, 2.6], [0.2, 0.6, 1.62, 0.8, 2.6], [-1.0, 0.5, 1.5, 0.8, 2.4], [-2.6, 0.1, 1.1, 0.8]]],
    seats: [[6.35, 0.42], [6.35, -0.42]], canopy: [[7.42, 0.3, 0.95, 0.5], [7.02, 0.66, 1.26, 0.5, 2.3], [6.6, 0.76, 1.46, 0.5, 2.4], [5.7, 0.76, 1.52, 0.5, 2.4], [4.9, 0.5, 1.42, 0.6]], frames: [7.05, 6.55, 5.95], rows: [[7.38, 7.0, [0.12, 1.05, 1.57, 2.09, 3.02]], [6.95, 6.35, [0.12, 0.95]], [6.95, 6.35, [2.19, 3.02]], [6.25, 5.65, [0.12, 0.85]], [6.25, 5.65, [2.29, 3.02]]], fold: { y: 4.1, how: 'back' },
    wing: [w(2.0, -1.72, 0.6, 1.2, 0.48), w(1.6, -1.55, 3.9, 1.26, 0.45), w(0.55, -0.98, 11.7, 1.62, 0.2), w(0.2, -0.85, 12.28, 1.64, 0.09)],
    tail: [w(-6.6, -8.65, 0.1, 0.8, 0.2), w(-6.75, -8.65, 2, 1.12, 0.17), w(-6.95, -8.68, 4.15, 1.5, 0.13)],
    fins: [{ y: 4.18, pts: [[-7.4, -8.5, -0.3], [-7.0, -8.7, 0.0], [-6.75, -8.7, 1.4], [-7.35, -8.72, 2.85], [-7.6, -8.65, 2.98]], t: 0.16 }, { y: 2.1, pts: [[-7.1, -8.6, 0.3], [-6.85, -8.65, 1.15], [-7.4, -8.7, 2.75]], t: 0.15 }],
    pods: [{ wall: 0.8, dark: true, st: [[3.7, 0.34, 1.28, 0.3, 2.2, 3.2], [3.3, 0.46, 1.42, -0.16, 2.4, 3.2], [2, 0.5, 1.46, -0.5, 2.6, 3.2], [0.4, 0.48, 1.4, -0.45, 2.4, 3.2], [-1.0, 0.34, 1.05, 0.08, 2, 3.2], [-1.7, 0.18, 0.75, 0.36, 2, 3.2]] }],
    side: [-3.75, 1.02, -0.1, 0.44], text: [['NAVY', -5.4, 0.95, -0.02, 0.46, INK], ['600', 7.0, 0.99, 0.12, 0.4, INK]], gear: { nx: 6.9, mx: 0.2, my: 3.2, r: 0.46, h: 1.75, nr: 0.28 },
    extra: (g, c, state) => {
      // Rotodome on its pylon, with the diagonal struts behind.
      loft(g, [[-0.75, 0.1, 3.18, 1.2, 3], [-1.1, 0.24, 3.22, 1.2, 3], [-2.5, 0.24, 3.22, 1.8, 3], [-3.0, 0.1, 3.18, 2.0, 3]], () => c.top, { seg: 12, sub: 1, cap: c.top }); mirror((s) => g.tube([-2.7, s * 0.12, 2.2], [-3.7, s * 0.7, 0.72], 0.11, 0.13, c.top, 6));
      loft(g, [[-1.4, 0.06, 1.2, 0.8, 2.4], [-2.2, 0.3, 1.5, 0.8, 2.4], [-3.0, 0.26, 1.34, 0.8, 2.3], [-3.9, 0.04, 1.02, 0.8]], () => c.top, { seg: 12 });
      if (state !== 'flying') dome(g, 'e2'); const back = hex(0x7d8587);
      if (d) { g.tube([5.6, 0.35, 1.44], [7.0, 0.35, 1.72], 0.05, 0.05, c.top, 6); g.tube([7.0, 0.35, 1.72], [8.5, 0.35, 1.74], 0.045, 0.05, c.top, 6); loft(g, [[4.9, 0.1, 1.5, 1.2], [4.5, 0.3, 1.66, 1.2, 2.4], [3.6, 0.3, 1.64, 1.2, 2.4], [3.0, 0.08, 1.42, 1.2]], () => back, { seg: 12 }); }
      mirror((s) => { g.tube([3.62, s * 3.2, 1.0], [4.0, s * 3.2, 1.0], 0.31, 0.3, DK, 14, K.CANVAS); airscrew(g, state, 4.02, s * 3.2, 1.0, 2.05, d ? 8 : 4, { hub: 0.32, len: 0.62, paddle: true, w: d ? 0.1 : 0.16, tips: 0xd9d9d2 }); });
    },
});
export const JETS: Record<string, Jet> = {
  // Shapes measured from three-view drawings. 19.1 m long, 19.5 m span at 20 degrees of sweep, 75 when parked.
  f14: {
    burner: true, top: GULL, low: BELLY, radome: [7.7, 0xc4bea6], mark: [-2.9, 7.2, 0.5], glass: 0x1f2c33,
    body: [[9.5, 0.19, -0.5, -0.54], [9, 0.37, -0.29, -0.67], [8, 0.59, 0.16, -0.87], [6.8, 0.72, 0.5, -0.86], [5.6, 0.79, 0.46, -1.07, 2.1], [4.2, 0.78, 0.58, -1.09, 2.3], [2.8, 0.78, 0.64, -1.07, 2.4], [0.9, 0.7, 0.57, -0.87, 2.3], [-1.3, 0.58, 0.25, -0.62], [-5, 0.42, 0.01, -0.45], [-9, 0.49, -0.15, -0.33]],
    seats: [[4.75, 0], [3.1, 0]], canopy: [[6.5, 0.05, 0.55, 0.26], [6.05, 0.45, 0.79, 0.2], [5.35, 0.54, 1.03, 0.15], [4.45, 0.65, 1.21, 0.15], [3.2, 0.56, 1.08, 0.2], [2.2, 0.45, 0.95, 0.3], [1.2, 0.27, 0.78, 0.4], [0.3, 0.06, 0.64, 0.4]], frames: [5.55, 3.9, 2.0], lights: [[2.0, 6.25]],
    // The broad flat back between the engines is the Tomcat's signature.
    nac: [{ st: [[1.6, 0.92, -0.05, -0.33, 5, 0.77], [0, 1.36, 0.01, -0.5, 5, 0.8], [-1.5, 1.52, 0.1, -0.55, 5, 0.75], [-4.5, 1.52, -0.04, -0.53, 5, 0.75], [-6.6, 1.45, -0.07, -0.5, 5, 0.72], [-7.8, 1.22, -0.17, -0.45, 4, 0.7], [-8.4, 1.0, -0.23, -0.41, 4, 0.6]] }],
    pods: [{ rake: 1.55, wall: 0.93, st: [[2.45, 0.43, -0.11, -1.29, 7, 1.26], [1.2, 0.42, -0.09, -1.08, 6, 1.24], [-0.6, 0.56, 0.04, -1.41, 3.6, 1.38], [-5.4, 0.84, -0.14, -1.68, 2.2, 1.56], [-7.2, 0.67, -0.17, -1.43, 2, 1.4], [-8.0, 0.62, -0.25, -1.45, 2, 1.4]] }], noz: [[-7.95, -8.85, 1.4, -0.85, 0.6]],
    wing: [w(3.6, -4.3, 1.5, -0.15, 0.1), w(2.3, -4.35, 1.75, -0.11, 0.24), w(0.4, -4.22, 2.5, -0.07, 0.4), w(-0.95, -4.28, 3.2, -0.05, 0.38), w(-2.48, -4.5, 7.2, -0.03, 0.24), w(-3.44, -4.62, 9.3, -0.01, 0.15), w(-4.48, -4.66, 9.72, -0.01, 0.08)],
    pivot: { x: -1.7, y: 2.72, a: 48, cut: 3.2, park: 55 },
    tail: [w(-5.3, -8.6, 2, -0.65, 0.2), w(-5.46, -9.14, 2.5, -0.65, 0.18), w(-8.05, -9.6, 4.55, -0.65, 0.09), w(-8.5, -9.25, 5, -0.65, 0.05)],
    fins: [{ y: 1.5, pts: [[-5.1, -8.67, -0.12], [-6.03, -9, 0.28], [-8.15, -9.54, 2.18], [-8.4, -9.64, 2.42]], cant: 5, col: 0x1d1f22, band: 0xc9a63a }, { y: 1.62, root: [-4.5, -7.5, -1.5], tip: [-5.0, -6.6, -2.08], cant: 12, t: 0.1 }],
    stores: [[1.4, 0.42, -1.3, 3.98, 0.19, AIM], [-2.8, 0.42, -0.87, 3.98, 0.19, AIM], [1.0, 2.35, -0.87, 3.66, 0.1, 0xd6d6cf], [1.0, 2.62, -0.45, 2.87, 0.064, 0xd6d6cf]],
    side: [-0.2, 1.86, -0.9, 0.42], text: [['NAVY', -4.0, 2.17, -0.87, 0.42, INK], ['201', 6.45, 0.63, -0.07, 0.33, INK]], gear: { nx: 5.3, mx: -1.4, my: 2.5, r: 0.47, h: 2.45, nr: 0.28 },
    extra: (g, c) => {
      // Gold trim, spine, beaver tail, chin pod, walkways and glove vents.
      loft(g, [[7.4, 0.13, -0.93, -1.2], [6.9, 0.2, -0.93, -1.34], [5.9, 0.16, -0.93, -1.26]], () => c.low, { seg: 10, sub: 1, cap: DK }); g.tube([9.45, 0, -0.52], [10.1, 0, -0.53], 0.025, 0.012, DK, 5);
      loft(g, [[-7.0, 0.62, -0.11, -0.57, 5], [-8.6, 0.52, -0.23, -0.47, 5], [-9.4, 0.4, -0.31, -0.43, 5]], () => shade(c.top, 0.9), { seg: 12, sub: 1, cap: DK }); g.tube([-7.2, 0, -0.62], [-9.5, 0, -0.72], 0.09, 0.06, WHITE, 6);
      const gold = hex(0xc9a63a); mirror((s) => { for (let i = 0; i < 8; i++) { const x = 6.3 - i * 0.55, h = [0.66, 0.705, 0.735, 0.757, 0.775, 0.787, 0.797, 0.803][i]; g.box(x, s * h, -0.42 - i * 0.01, 0.56, 0.05, 0.13, gold, gold, K.CANVAS, -s * 0.06); } g.box(1.35, s * 1.24, -0.08, 0.9, 0.5, 0.02, DK, shade(c.top, 0.42), K.DARK); }); walk(g, -2.6, 1.55, 0.035, 5.0, 0.05, shade(c.top, 0.5));
    },
  },
  fa18: {
    burner: true, top: LOWVIS, low: LOWV2, radome: [7.05, 0x7b868d], mark: [-1.0, 4.35, 0.42], glass: 0x2b3426,
    body: [[8.52, 0.02, -0.17, -0.22], [8.1, 0.14, 0, -0.36], [7.3, 0.3, 0.28, -0.5], [6.5, 0.41, 0.54, -0.52], [5.5, 0.48, 0.74, -0.6, 2.1], [4.2, 0.6, 0.76, -0.68, 2.3], [2.5, 0.64, 0.78, -0.68, 2.6], [0.6, 0.78, 0.76, -0.58, 3], [-1.6, 1.06, 0.74, -0.62, 3.4], [-4, 1.14, 0.74, -0.64, 3.6], [-6, 1.1, 0.7, -0.54, 3.2], [-7.3, 1, 0.6, -0.4, 3]],
    more: [[[3.4, 0.3, 0.98, 0.3], [2.0, 0.42, 1.2, 0.35, 2.3], [0, 0.42, 1.28, 0.35, 2.3], [-2, 0.33, 1.16, 0.35, 2.2], [-4, 0.2, 0.98, 0.35], [-5.4, 0.05, 0.76, 0.5]]],
    seats: [[3.35, 0]], canopy: [[5.5, 0.05, 0.7, 0.5], [5, 0.36, 0.98, 0.4], [4.3, 0.47, 1.34, 0.4], [3.5, 0.49, 1.49, 0.45], [2.6, 0.45, 1.42, 0.5], [1.7, 0.34, 1.32, 0.6], [1, 0.1, 1.24, 0.8]], frames: [4.15, 2.0],
    pods: [{ rake: 0.35, wall: 0.86, fan: 0.12, st: [[0.35, 0.37, 0.36, -0.5, 3, 1], [-1, 0.42, 0.4, -0.56, 3, 1.04], [-3, 0.46, 0.4, -0.62, 2.8, 0.85], [-5.4, 0.5, 0.42, -0.4, 2.4, 0.66], [-7.4, 0.5, 0.58, -0.22, 2, 0.52]] }], noz: [[-7.3, -8.3, 0.52, 0.1, 0.49]],
    // Long leading edge extensions from the wing root to the cockpit.
    wing: [w(5.1, -4.4, 0.45, 0.62, 0.07), w(4.25, -4.4, 0.72, 0.61, 0.08), w(3.0, -4.4, 0.86, 0.6, 0.1), w(2.08, -4.42, 1.04, 0.57, 0.14), w(0.92, -4.44, 1.26, 0.53, 0.24), w(-0.68, -4.48, 1.42, 0.5, 0.3), w(-1.73, -4.4, 4, 0.41, 0.18), w(-2.44, -4.34, 5.5, 0.36, 0.1), w(-2.62, -4.32, 5.62, 0.36, 0.05)], fold: { y: 4.0, how: 'up', ang: 98 },
    tail: [w(-5.0, -7.3, 0.95, 0.12, 0.16), w(-5.9, -7.65, 1.55, 0.1, 0.14), w(-7.6, -8.21, 3.05, 0.04, 0.06), w(-7.79, -8.34, 3.2, 0.03, 0.03)],
    fins: [{ y: 0.95, pts: [[-3.3, -6.25, 0.66], [-3.6, -6.3, 0.95], [-5.3, -6.6, 2.8], [-5.6, -6.65, 2.95]], cant: 20 }], stores: [[-2.95, 5.72, 0.36, 2.87, 0.064, 0xd2d3ce], [-0.6, 0, -1.05, 4.9, 0.38, LOWV2], [-2.4, 2.35, -0.2, 3.0, 0.2, 0x6a7360], [-2.7, 3.5, -0.15, 3.0, 0.2, 0x6a7360]],
    side: [-0.9, 1.47, -0.1, 0.24], text: [['NAVY', -3.6, 1.2, 0.0, 0.36, 0x4f5a62], ['300', 6.3, 0.49, 0.06, 0.38, 0x4f5a62]], gear: { nx: 5.0, mx: -1.7, my: 1.55, r: 0.38, h: 1.72, nr: 0.28 },
    extra: (g, c) => { walk(g, 2.6, 0.78, 0.66, 3.0, 0.28, shade(c.top, 0.72)); mirror((s) => { g.box(-1.1, s * 0.92, 0.75, 0.9, 0.34, 0.02, DK, shade(c.top, 0.55), K.GRATE); g.box(-4.9, s * 1.18, 0.62, 0.8, 0.05, 0.28, c.top, c.top, K.CANVAS); }); },
  },
  a6: {
    top: GULL, low: BELLY, radome: [6.75, 0xcfc9b4], mark: [-0.7, 5.6, 0.45], glass: 0x24323a,
    body: [[8.34, 0.06, -0.08, -0.26], [8.15, 0.36, 0.18, -0.52], [7.6, 0.56, 0.52, -0.74], [6.8, 0.76, 0.82, -0.9], [5.6, 1.02, 0.95, -0.98], [4, 1.02, 1.08, -0.94, 2.2], [3.85, 1, 1.52, -0.88, 2.1], [2, 0.96, 1.5, -0.74, 2.1], [0, 0.84, 1.39, -0.51, 2.1], [-2, 0.74, 1.37, -0.34], [-4, 0.56, 1.4, 0.08], [-5.6, 0.34, 1.32, 0.36], [-7, 0.2, 1.2, 0.7], [-8.3, 0.05, 1.08, 0.95]],
    seats: [[4.9, 0.36], [4.75, -0.36]], canopy: [[6.8, 0.12, 0.8, 0.5], [6.3, 0.56, 1.12, 0.5], [5.7, 0.74, 1.5, 0.5], [4.8, 0.78, 1.7, 0.55], [3.9, 0.74, 1.68, 0.6], [3.0, 0.5, 1.6, 0.9], [1.9, 0.14, 1.5, 1.2]], frames: [5.75, 4.05], lights: [[4.05, 6.8]],
    pods: [{ rake: 0.25, wall: 0.86, fan: 0.12, dark: true, st: [[6.05, 0.26, 0.2, -0.8, 2.6, 0.87], [5.2, 0.36, 0.26, -1, 2.6, 0.86], [3.2, 0.52, 0.2, -1.02, 2.5, 0.98], [1.4, 0.44, 0.04, -0.86, 2.3, 0.94], [0.1, 0.3, -0.12, -0.66, 2, 0.88]] }],
    wing: intruderWing(0), fold: { y: 3.73, how: 'up', ang: 108 },
    tail: [w(-4.6, -7.13, 0.2, 1, 0.24), w(-4.95, -7.33, 0.5, 1.0, 0.22), w(-6.64, -7.84, 2.9, 1, 0.1), w(-6.88, -7.88, 3.12, 1, 0.05)],
    fins: [{ y: 0, pts: [[-4.3, -8.3, 1.3], [-4.78, -8.18, 1.62], [-6.18, -8.16, 3.4], [-6.38, -7.72, 3.75], [-6.7, -7.65, 3.71]], col: 0xa3aaac, band: 0x2f5d8a }],
    stores: [[1.6, 2.4, -0.3, 3.4, 0.2, 0x5c6350], [1.4, 3.35, -0.3, 3.4, 0.2, 0x5c6350], [1.6, 0, -1.12, 5.2, 0.34, BELLY]],
    side: [-1.8, 0.7, 0.42, 0.36], text: [['NAVY', -3.9, 0.52, 0.72, 0.36, INK], ['501', 7.0, 0.92, 0.0, 0.4, INK]], gear: { nx: 6.1, mx: 0.95, my: 1.66, r: 0.46, h: 1.95, nr: 0.26 },
    extra: (g, c, st) => { refuel(g, 6.6, 0, c.top); mirror((s) => { if (st !== 'folded') g.box(-0.9, s * 7.85, 0.45, 1.0, 0.1, 0.12, c.top, c.top, K.CANVAS); g.box(1.9, s * 3.73, 0.56, 1.6, 0.08, 0.06, c.top, shade(c.top, 0.7), K.CANVAS); g.box(4.5, s * 0.95, 0.92, 1.6, 0.25, 0.01, c.top, shade(c.top, 0.8), K.CANVAS); }); g.tube([-6.4, 0, 3.35], [-8.0, 0, 3.35], 0.13, 0.08, c.top, 7); },
  },
  ea6: {
    top: GULL, low: BELLY, radome: [7.8, 0xcfc9b4], mark: [-1.4, 5.6, 0.45], glass: 0x4a4020,
    body: [[9.06, 0.1, 0.02, -0.14], [8.85, 0.46, 0.22, -0.42], [8.3, 0.72, 0.64, -0.66], [7.4, 0.83, 0.88, -0.84], [6.2, 0.93, 0.96, -0.94], [3.45, 1.02, 1.08, -0.96, 2.2], [3.3, 1, 1.46, -0.94, 2.1], [1.3, 0.96, 1.4, -0.78, 2.1], [-0.7, 0.84, 1.38, -0.51, 2.1], [-2.7, 0.77, 1.36, -0.14], [-4.7, 0.59, 1.36, 0.14], [-6.3, 0.34, 1.28, 0.44], [-7.7, 0.2, 1.18, 0.7], [-8.95, 0.05, 1.08, 0.92]],
    seats: [[5.95, 0.36], [5.95, -0.36], [4.0, 0.36], [4.0, -0.36]], canopy: [[7.65, 0.12, 0.82, 0.5], [7.1, 0.56, 1.22, 0.5], [6.5, 0.74, 1.51, 0.5], [5.4, 0.8, 1.63, 0.55], [4.2, 0.78, 1.63, 0.6], [3.35, 0.68, 1.56, 0.65], [2.4, 0.4, 1.48, 0.9], [1.4, 0.1, 1.39, 1.1]], frames: [6.95, 5.4, 4.75, 3.45], lights: [[5.4, 7.65], [3.45, 4.75]],
    pods: [{ rake: 0.25, wall: 0.86, fan: 0.12, dark: true, st: [[5.35, 0.25, 0.2, -0.8, 2.6, 0.87], [4.5, 0.35, 0.26, -1.02, 2.6, 0.83], [2.5, 0.52, 0.2, -1.08, 2.5, 0.98], [0.7, 0.44, 0.04, -0.9, 2.3, 0.94], [-0.6, 0.3, -0.12, -0.7, 2, 0.88]] }],
    wing: intruderWing(-0.72), fold: { y: 3.73, how: 'up', ang: 108 },
    tail: [w(-5.3, -7.95, 0.2, 1.0, 0.24), w(-5.65, -7.99, 0.5, 1, 0.22), w(-7.29, -8.45, 2.9, 1, 0.1), w(-7.53, -8.5, 3.12, 1, 0.05)],
    fins: [{ y: 0, pts: [[-4.7, -8.95, 1.2], [-5.2, -8.88, 1.5], [-6.2, -8.5, 3.1]] }],
    stores: [[0.6, 2.4, -0.5, 5.4, 0.33, 0xc9cbc6, 'tank300'], [0.4, 3.95, -0.45, 4.75, 0.26, 0xc9cbc6, 'alq99'], [0.6, 0, -1.13, 4.75, 0.26, 0xc9cbc6, 'alq99']],
    side: [-2.5, 0.7, 0.42, 0.36], text: [['NAVY', -4.6, 0.52, 0.7, 0.36, INK], ['604', 7.7, 0.9, 0.04, 0.4, INK]], gear: { nx: 6.6, mx: 0.25, my: 1.66, r: 0.46, h: 1.95, nr: 0.26 },
    // The tail-tip receiver fairing is what tells a Prowler from an Intruder.
    extra: (g, c) => { refuel(g, 7.35, 0.25, c.top); loft(g, [[-6.05, 0.05, 3.5, 3.2], [-6.3, 0.26, 3.82, 3.05, 3], [-7.1, 0.3, 3.92, 3.0, 3.4], [-8.2, 0.28, 3.93, 3.0, 3.4], [-8.75, 0.22, 3.9, 3.04, 3.4]], () => shade(c.low, 1.02), { seg: 14, sub: 2, cap: DK }); mirror((s) => { for (const z of [2.0, 2.6]) g.tube([-6.8, s * 0.12, z], [-7.8, s * 0.12, z], 0.08, 0.05, c.low, 6); }); },
  },
  sharrier: {
    pipes: [[0.53, 1.1, -0.13, 0.25], [-1.37, 0.86, -0.2, 0.25]], top: 0x46525c, low: 0x5a6670, radome: [6.15, 0x1d2226], mark: [-2.0, 2.6, 0.36], sign: 'lowvis', glass: 0x2a3a42,
    body: [[7.22, 0.03, -0.1, -0.18], [6.8, 0.2, 0.08, -0.34], [6.1, 0.36, 0.26, -0.46], [5.2, 0.46, 0.48, -0.54], [4.7, 0.5, 0.58, -0.57], [4.1, 0.55, 0.74, -0.6], [3, 0.62, 0.82, -0.64, 2.3], [1.4, 0.72, 1.06, -0.72, 2.5], [-0.4, 0.66, 0.88, -0.78, 2.5], [-2, 0.54, 0.68, -0.83, 2.3], [-3.6, 0.45, 0.7, -0.6], [-5, 0.23, 0.6, -0.14], [-6.2, 0.2, 0.5, 0.1], [-7.2, 0.12, 0.38, 0.18]],
    seats: [[3.3, 0]], canopy: [[4.85, 0.14, 0.6, 0.45], [4.4, 0.34, 0.86, 0.42], [3.95, 0.42, 1.08, 0.42], [3.45, 0.45, 1.21, 0.45], [2.95, 0.43, 1.2, 0.5], [2.45, 0.32, 1.12, 0.6], [2.0, 0.12, 1.04, 0.7]], frames: [3.95, 3.0], lights: [[2.6, 4.85]],
    // Big half-round intakes hugging the cockpit, with the blow-in doors behind the lip.
    pods: [{ wall: 0.84, fan: 0.2, st: [[3.22, 0.6, 0.74, -0.68, 2.3, 0.58], [2.77, 0.68, 0.84, -0.76, 2.3, 0.54], [1.6, 0.77, 0.86, -0.78, 2.4, 0.51], [0.2, 0.5, 0.82, -0.33, 2.4, 0.42], [-0.9, 0.34, 0.66, -0.6, 2.2, 0.4], [-2.4, 0.27, 0.4, -0.4, 2, 0.53]] }],
    more: [[[1.9, 0.3, 0.98, 0.5, 4], [1.2, 0.62, 0.98, 0.3, 4.5], [0, 0.7, 0.95, 0.2, 5], [-1.6, 0.62, 0.88, 0.2, 4.5], [-2.6, 0.36, 0.76, 0.3, 3]]],
    wing: [w(1.6, -2.2, 0, 0.86, 0.3), w(1.35, -2.2, 0.5, 0.86, 0.3), w(0.8, -2.29, 0.85, 0.79, 0.32), w(0.35, -2.49, 1.8, 0.6, 0.2), w(-0.71, -2.81, 3.05, 0.35, 0.12), w(-1.26, -2.97, 3.6, 0.24, 0.08), w(-1.56, -3, 3.85, 0.19, 0.04)], tail: [w(-4.75, -6.77, 0.1, 0.42, 0.16), w(-5.29, -6.81, 0.6, 0.35, 0.14), w(-6.36, -7.01, 1.9, 0.02, 0.07), w(-6.49, -7.08, 2.1, -0.04, 0.04)],
    fins: [{ y: 0, pts: [[-3.45, -6.65, 0.68], [-3.88, -6.63, 0.92], [-5.14, -6.74, 1.5], [-5.9, -6.84, 2.15], [-6.26, -6.93, 2.38]] }, { y: 0, root: [-4.0, -6.0, -0.25], tip: [-5.0, -5.75, -0.88], t: 0.1 }],
    stores: [[-0.6, 1.75, 0.02, 3.4, 0.25, 0x46525c], [-0.95, 2.75, 0.02, 2.87, 0.064, 0xd6d6cf]], side: [1.4, 1.13, 0.02, 0.3], text: [['ROYAL', -2.6, 0.52, 0.32, 0.22, 0xc9ccc8], ['NAVY', -3.7, 0.44, 0.3, 0.22, 0xc9ccc8]], gear: { nx: 2.3, mx: -1.4, my: 0, r: 0.36, h: 1.62, nr: 0.34, out: [-2.8, 3.3, 0.22] },
    extra: (g, c) => { vector(g, c, [[1.15, 0.86, -0.08], [-0.75, 0.62, -0.15]]); blowIn(g, 2.7, 1.15, c.top); for (const s of [1, -1]) g.box(0.4, s * 0.26, -1.0, 2.8, 0.26, 0.26, c.low, c.low, K.CANVAS); g.tube([-7.15, 0, 0.27], [-7.5, 0, 0.27], 0.09, 0.05, WHITE, 6); },
  },
  av8b: {
    pipes: [[1.13, 1.1, -0.41, 0.25], [-0.92, 0.84, -0.51, 0.25]], top: 0x6f7b80, low: 0x8f999d, radome: [6.3, 0x596468], mark: [-1.05, 3.3, 0.3], glass: 0x2a3a42,
    body: [[7.02, 0.08, -0.42, -0.6], [6.6, 0.31, -0.2, -0.64], [5.7, 0.48, 0.13, -0.86], [4.8, 0.48, 0.27, -0.96], [3.8, 0.54, 0.43, -1.1], [2.95, 0.6, 0.4, -1.08, 2.2], [2.75, 0.63, 0.45, -1.08, 2.4], [1, 0.72, 0.51, -1.1, 2.5], [-0.8, 0.64, 0.3, -1.06, 2.4], [-2.4, 0.54, 0.35, -1.02], [-4, 0.38, 0.27, -0.84], [-5.4, 0.26, 0.21, -0.42], [-6.3, 0.18, 0.18, -0.26], [-7.05, 0.04, 0.06, -0.1]],
    seats: [[4.05, 0]], canopy: [[5.75, 0.05, 0.12, -0.05], [5.2, 0.33, 0.36, -0.1], [4.5, 0.45, 0.77, -0.1], [3.8, 0.47, 0.86, 0], [3.2, 0.43, 0.77, 0.1], [2.4, 0.2, 0.64, 0.3]], frames: [4.6, 3.05], lights: [[2.95, 5.75]],
    pods: [{ wall: 0.84, fan: 0.2, st: [[3.75, 0.48, 0.4, -1.05, 2.3, 0.44], [3.3, 0.66, 0.46, -1.05, 2.3, 0.52], [2.2, 0.7, 0.5, -1.2, 2.4, 0.46], [0.8, 0.52, 0.39, -1, 2.4, 0.42], [-0.9, 0.34, 0.25, -0.9, 2.2, 0.4], [-2.4, 0.2, 0, -0.7, 2, 0.46]] }],
    more: [[[2.7, 0.34, 0.6, 0.1, 4], [2.1, 0.64, 0.6, -0.15, 4.5], [0.4, 0.72, 0.56, -0.25, 5], [-1.2, 0.62, 0.48, -0.2, 4.5], [-2.2, 0.36, 0.36, 0, 3]]],
    wing: [w(2.75, -1.75, 0, 0.52, 0.3), w(2.7, -1.75, 0.45, 0.52, 0.3), w(2.3, -1.87, 0.75, 0.47, 0.4), w(1.3, -1.87, 1.1, 0.38, 0.42), w(-0.66, -2.11, 3.8, -0.33, 0.22), w(-1.07, -2.25, 4.4, -0.49, 0.14), w(-1.55, -2.27, 4.62, -0.55, 0.06)], tail: [w(-4.4, -5.9, 0.2, 0.1, 0.16), w(-4.73, -6.15, 0.45, 0.04, 0.14), w(-5.85, -6.42, 1.95, -0.34, 0.07), w(-6.18, -6.46, 2.12, -0.38, 0.04)],
    fins: [{ y: 0, pts: [[-3.3, -5.95, 0.2], [-4.3, -6.23, 0.48], [-4.65, -6.29, 0.95], [-5.75, -6.49, 1.92], [-6.32, -6.57, 2.17]] }, { y: 0, root: [-3.95, -6.05, -0.45], tip: [-4.95, -5.75, -1.03], t: 0.1 }],
    stores: [[-0.05, 1.8, -0.7, 3.0, 0.2, 0x5c6350], [-0.4, 2.9, -0.9, 2.2, 0.14, 0x5c6350], [-0.5, 3.75, -0.85, 2.87, 0.064, 0xd6d6cf]], side: [2.0, 1.15, -0.27, 0.22], text: [['MARINES', -3.0, 0.46, -0.15, 0.24, 0x3b4448]], gear: { nx: 3.1, mx: -0.9, my: 0, r: 0.36, h: 1.9, nr: 0.34, out: [-1.8, 2.45, -0.15] },
    extra: (g, c) => { vector(g, c, [[1.75, 0.86, -0.36], [-0.3, 0.6, -0.46]]); blowIn(g, 3.2, 1.17, c.top, -0.3); for (const s of [1, -1]) { loft(g, [[2.4, 0.04, -1.1, -1.2, 2, 0.34], [1.9, 0.16, -0.95, -1.36, 2.4, 0.34], [0.6, 0.19, -0.95, -1.5, 2.6, 0.34], [-0.7, 0.17, -0.95, -1.46, 2.4, 0.34], [-1.25, 0.05, -1.0, -1.2, 2, 0.34]], () => c.low, { seg: 10, sub: 1, side: s }); g.tube([-1.75, s * 2.45, -0.03], [-2.88, s * 2.45, -0.07], 0.13, 0.08, c.top, 8); } },
  },
  yak38: {
    pipes: [[-3.64, 0.96, -0.47, 0.28]], top: 0x2f5876, low: 0x3f6b52, mark: [-2.0, 2.45, 0.36], sign: 'red', glass: 0x2c3d46,
    body: [[8.15, 0.1, -0.42, -0.6], [7.4, 0.28, -0.12, -0.76], [6.5, 0.4, 0.18, -0.84], [5.6, 0.46, 0.38, -0.84], [4.6, 0.52, 0.6, -0.86, 2.2], [3.4, 0.62, 0.84, -0.76, 2.6], [1, 0.76, 0.84, -0.76, 2.9], [-1.4, 0.78, 0.8, -0.68, 2.8], [-3, 0.72, 0.76, -0.72, 2.5], [-4.6, 0.54, 0.72, -0.62, 2.2], [-6, 0.34, 0.66, -0.4], [-7.2, 0.2, 0.6, -0.06], [-7.75, 0.08, 0.52, 0.14]],
    seats: [[4.75, 0]], canopy: [[6.35, 0.05, 0.22, 0.05], [5.8, 0.32, 0.56, 0.1], [5.2, 0.4, 0.86, 0.15], [4.5, 0.4, 1.04, 0.25], [3.9, 0.34, 1.02, 0.35], [3.3, 0.14, 0.86, 0.5]], frames: [5.45, 4.35], lights: [[4.0, 6.35]],
    pods: [{ rake: 0.3, wall: 0.86, st: [[4.75, 0.42, 0.56, -0.72, 3, 0.58], [4.2, 0.46, 0.66, -0.7, 3, 0.46], [2.5, 0.4, 0.64, -0.74, 3, 0.52], [0, 0.32, 0.62, -0.74, 3, 0.48], [-2.6, 0.26, 0.4, -0.72, 2.6, 0.5], [-4.2, 0.12, 0, -0.5, 2, 0.53]] }],
    wing: [w(1.15, -2.72, 0.55, 0.2, 0.26), w(0.75, -2.74, 0.85, 0.18, 0.24), w(-0.4, -2.72, 2.15, 0.02, 0.18), w(-1.7, -2.82, 3.5, -0.14, 0.1), w(-1.89, -2.66, 3.65, -0.16, 0.05)], fold: { y: 2.15, how: 'up', ang: 92 },
    tail: [w(-5.3, -7.14, 0.25, 0.42, 0.14), w(-5.75, -7.33, 0.55, 0.38, 0.12), w(-7.1, -7.85, 1.75, 0.24, 0.06), w(-7.4, -7.9, 1.9, 0.22, 0.03)],
    fins: [{ y: 0, pts: [[-1.6, -7.28, 0.74], [-2.8, -7.36, 0.98], [-4.5, -7.47, 1.18], [-7.04, -8, 2.62], [-7.35, -8.1, 2.8], [-7.6, -7.8, 3.02]], t: 0.2 }, { y: 0.34, root: [-3.6, -5.6, -0.6], tip: [-4.4, -5.5, -1.0], cant: 28, t: 0.07 }],
    stores: [[-0.7, 1.45, -0.36, 3.2, 0.14, 0xb8bcb6], [-0.9, 2.0, -0.32, 2.8, 0.1, 0xd6d6cf]], side: undefined, text: [['38', 3.4, 0.98, 0.1, 0.46, 0xd8c24a]], gear: { nx: 5.1, mx: -1.5, my: 1.05, r: 0.36, h: 1.62, nr: 0.28 },
    // Louvred door over the two lift engines, and the swivelling nozzles of the main engine.
    extra: (g, c, st) => { if (st === 'flying') for (let i = 0; i < 9; i++) g.box(1.68 + i * 0.19, 0, 0.845, 0.05, 0.66, 0.012, DK, DK, K.CANVAS); else { g.box(2.45, 0, 0.83, 1.9, 0.78, 0.07, shade(c.top, 0.8), shade(c.top, 0.62), K.CANVAS); for (let i = 0; i < 9; i++) g.box(1.68 + i * 0.19, 0, 0.9, 0.1, 0.66, 0.03, DK, DK, K.DARK); } vector(g, c, [[-3.0, 0.72, -0.42]], 0.34); mirror((s) => { for (let i = 0; i < 6; i++) g.box(4.15, s * (0.985 - Math.abs(i - 2.5) * 0.008), -0.66 + i * 0.2, 0.12, 0.04, 0.13, DK, DK, K.DARK); g.box(1.6, s * 0.46, 0.8, 3.2, 0.04, 0.12, c.top, shade(c.top, 1.15), K.CANVAS); }); g.tube([8.1, 0, -0.52], [8.7, 0, -0.5], 0.025, 0.012, WHITE, 5); },
  },
  a7: {
    top: GULL, low: BELLY, radome: [6.05, 0x3a3f42], mark: [-2.1, 4.3, 0.5], glass: 0x24323a,
    body: [[6.72, 0.19, 0.02, -0.25], [6.5, 0.41, 0.2, -0.45], [6.1, 0.52, 0.34, -0.57, 2.2], [5.6, 0.59, 0.46, -1.1, 2.5], [4.8, 0.67, 0.72, -1.19, 2.7], [3.4, 0.79, 0.98, -1.21, 2.9], [1, 0.76, 0.98, -1.24, 3], [-1.6, 0.76, 0.94, -1.16, 2.9], [-3.8, 0.74, 0.84, -0.95, 2.6], [-5.4, 0.66, 0.66, -0.7, 2.3], [-6.4, 0.54, 0.5, -0.56]],
    seats: [[4.35, 0]], canopy: [[5.95, 0.05, 0.4, 0.25], [5.5, 0.34, 0.74, 0.25], [5, 0.44, 0.97, 0.3], [4.4, 0.46, 1.05, 0.4], [3.7, 0.42, 1.01, 0.5], [2.9, 0.2, 0.99, 0.6]], frames: [5.05, 3.75], lights: [[3.75, 5.95]],
    // The gaping chin intake right under the radome.
    pods: [{ one: true, wall: 0.88, rake: -0.1, st: [[6.15, 0.51, -0.12, -1.01, 2.5, 0], [5.7, 0.57, 0, -1.13, 2.5, 0], [5, 0.6, 0, -1.17, 2.6, 0], [4, 0.6, 0, -1.17, 2.7, 0]] }], noz: [[-6.35, -6.85, 0, -0.03, 0.5]],
    wing: [w(1.7, -2.45, 0.45, 0.86, 0.36), w(1.45, -2.65, 0.85, 0.84, 0.36), w(-0.2, -3.23, 3.35, 0.62, 0.26), w(-0.26, -3.3, 3.42, 0.62, 0.26), w(-2.5, -3.95, 5.75, 0.42, 0.13), w(-2.83, -3.83, 5.92, 0.41, 0.06)], fold: { y: 3.5, how: 'up', ang: 96 },
    tail: [w(-4.45, -6.5, 0.45, -0.22, 0.2), w(-4.83, -6.67, 0.85, -0.18, 0.18), w(-6.63, -7.25, 2.6, 0, 0.08), w(-6.9, -7.3, 2.76, 0.01, 0.04)],
    fins: [{ y: 0, pts: [[-1.9, -6.45, 0.88], [-3.2, -6.55, 1.12], [-3.95, -6.7, 1.55], [-5.8, -7.15, 2.95], [-6.65, -7.03, 3.25], [-6.9, -7.34, 3.38]], col: 0xa3aaac, band: 0x9c2f2a }],
    stores: [[-0.75, 2.2, 0.1, 3.0, 0.2, 0x5c6350], [-1.3, 3.05, 0.05, 3.0, 0.2, 0x5c6350], [2.6, 0.98, -0.08, 2.87, 0.064, 0xd6d6cf]],
    side: [0.6, 0.78, -0.35, 0.36], text: [['NAVY', -2.6, 0.77, -0.05, 0.4, INK], ['407', 5.0, 0.64, 0.02, 0.36, INK]], gear: { nx: 4.4, mx: -0.45, my: 1.32, r: 0.36, h: 1.85, nr: 0.28 },
    extra: (g, c) => { mirror((s) => { g.box(2.6, s * 0.85, -0.12, 1.3, 0.22, 0.08, c.low, c.low, K.CANVAS); }); g.tube([-6.0, 0, 2.85], [-7.4, 0, 2.85], 0.13, 0.08, WHITE, 7); },
  },
  e2: hawkeye(false), e2d: hawkeye(true),
  s3: {
    top: GULL, low: BELLY, radome: [6.55, 0xcfc9b4], mark: [-0.6, 7.6, 0.6], glass: 0x1c2a31,
    body: [[8.02, 0.18, -0.5, -0.7], [7.8, 0.51, -0.3, -0.94], [7.2, 0.79, -0.06, -1.12], [6.5, 0.99, 0.34, -1.19], [5.5, 1.13, 0.84, -1.16, 2.3], [4.4, 1.14, 1.2, -1.18, 2.6], [2, 1.12, 1.16, -1.16, 2.8], [-0.5, 1.12, 1.06, -1.12, 2.8], [-2.4, 1.08, 1.04, -1.02, 2.5], [-4.2, 0.76, 1.04, -0.71, 2.2], [-5.8, 0.46, 1.06, -0.34], [-7, 0.16, 1.14, 0.2]],
    seats: [[4.95, 0.45], [4.95, -0.45]], canopy: [[6.55, 0.2, 0.28, 0.2], [6.1, 0.66, 0.64, 0.2], [5.5, 0.86, 1.14, 0.3], [4.8, 0.9, 1.34, 0.4], [4, 0.7, 1.34, 0.6], [3.2, 0.3, 1.26, 0.8]], frames: [5.95, 5.35, 4.4], rows: [[6.4, 5.5, [0.12, 1.05, 2.09, 3.02]], [5.42, 4.4, [0.12, 1.0]], [5.42, 4.4, [2.14, 3.02]]], fold: { y: 4.2, how: 'up', ang: 150 },
    wing: [w(3.2, -1.4, 0.9, 0.92, 0.4), w(2.75, -1.24, 1.4, 0.92, 0.5), w(2.35, -1.3, 2.4, 0.93, 0.5), w(1.76, -1.36, 4.1, 0.95, 0.42), w(-0.27, -1.64, 9.7, 1, 0.2), w(-0.42, -1.66, 10.15, 1, 0.1)],
    tail: [w(-4.15, -6.92, 0.2, 0.92, 0.24), w(-4.35, -6.95, 0.6, 0.92, 0.22), w(-5.82, -7.17, 3.85, 0.95, 0.1), w(-6.1, -7.17, 4.1, 0.95, 0.05)],
    fins: [{ y: 0, pts: [[-2.4, -7.18, 1.02], [-3.05, -7.19, 1.4], [-3.4, -7.29, 1.7], [-6.4, -8.0, 4.5], [-6.65, -8.1, 4.48]], t: 0.34 }],
    pods: [{ wall: 0.9, fan: 0.22, dark: true, st: [[3.55, 0.6, 0, -1.2, 2, 2.42], [3.2, 0.7, 0.1, -1.18, 2, 2.42], [2.2, 0.72, 0.12, -1.2, 2, 2.38], [1, 0.58, -0.02, -1.14, 2, 2.42], [0.1, 0.34, -0.26, -0.94, 2, 2.42]] }],
    side: [-1.4, 1.11, -0.1, 0.44], text: [['NAVY', -3.2, 0.92, 0.1, 0.46, INK], ['700', 6.0, 0.93, -0.55, 0.4, INK]], gear: { nx: 5.2, mx: -0.5, my: 1.54, r: 0.46, h: 2.1, nr: 0.3 },
    extra: (g, c, st) => mirror((s) => { g.prism([[2.25, s * 2.37], [2.25, s * 2.47], [0.6, s * 2.47], [0.6, s * 2.37]], 0.05, 0.92, c.top, c.top, K.CANVAS); if (st !== 'folded') g.tube([0.05, s * 10.35, 1.0], [-1.7, s * 10.35, 1.0], 0.13, 0.13, c.low, 8); }),
  },
};
/** Fixed refuelling probe ahead of the windscreen. */
function refuel(g: Geo, x: number, y: number, c: V3) { g.tube([x, y, 0.85], [x + 0.5, y * 1.3, 1.5], 0.09, 0.07, c, 7); g.tube([x + 0.5, y * 1.3, 1.5], [x + 1.15, y * 1.4, 1.62], 0.06, 0.045, WHITE, 7); }
export function propDisc(g: Geo, x: number, y: number, z: number, r: number, n = 4, rate = 60) {
  const t = new Geo(), dk = hex(0x2f3437), tip = hex(0xc9b13a); for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, c = Math.cos(a), s = Math.sin(a), P = (q: number, k: number, d: number): V3 => [d, c * q - s * k, s * q + c * k]; for (const [a0, a1, w0, w1, col] of [[0.1, 0.45, 0.06, 0.09, dk], [0.45, 0.9, 0.09, 0.075, dk], [0.9, 1, 0.075, 0.05, tip]] as [number, number, number, number, V3][]) { const A = P(r * a0, -r * w0, 0.04), B = P(r * a1, -r * w1, 0.04), C = P(r * a1, r * w1, -0.04), D = P(r * a0, r * w0, -0.04); t.quad(A, B, C, D, col, K.CANVAS); t.quad(D, C, B, A, col, K.CANVAS); } }
  g.movers.push({ g: t, x, y, z, axis: 'x', rate, blades: n, r });
}
/** Swivelling exhaust nozzles on the sides, turned aft. */
function vector(g: Geo, c: { top: V3 }, l: [number, number, number][], r = 0.3) { mirror((s) => { for (const [x, y, z] of l) { const m = hex(0x55514c); g.tube([x, s * (y - 0.3), z], [x, s * (y + 0.12), z], r * 1.05, r * 0.98, shade(c.top, 0.85), 12); g.tube([x + 0.1, s * (y + 0.1), z], [x - 0.34, s * (y + 0.2), z - 0.03], r * 0.95, r * 0.9, m, 12); g.tube([x - 0.34, s * (y + 0.2), z - 0.03], [x - 0.62, s * (y + 0.24), z - 0.05], r * 0.9, r * 0.82, m, 12); g.tube([x - 0.6, s * (y + 0.24), z - 0.05], [x - 0.64, s * (y + 0.24), z - 0.05], r * 0.72, r * 0.72, DK, 12, K.DARK); for (let i = -1; i < 2; i++) g.box(x - 0.45, s * (y + 0.23) + i * r * 0.4, z - r * 0.7, 0.3, 0.03, r * 1.3, DK, DK); } }); }
/** Ring of auxiliary doors behind a big intake lip. */
function blowIn(g: Geo, x: number, y: number, c: V3, z0 = 0.04) { mirror((s) => { for (let i = 0; i < 6; i++) { const a = (i / 5 - 0.5) * 2.0, Y = y * 0.44 + Math.cos(a) * y * 0.565; g.box(x, s * Y, z0 + Math.sin(a) * 0.74 - 0.09, 0.26, 0.05, 0.18, shade(c, 0.62), shade(c, 0.55), K.CANVAS); } }); }
// The FA.2 has a longer body, a round nose for the Blue Vixen radar and no pitot in front.
JETS.sharrierfa2 = { ...JETS.sharrier, top: 0x5f6a72, low: 0x6b767d, radome: [5.95, 0x4a5359], body: [[7.05, 0.05, -0.12, -0.24], [6.85, 0.24, 0.1, -0.44], [6.4, 0.38, 0.27, -0.6], [5.7, 0.47, 0.42, -0.66], [5.2, 0.5, 0.5, -0.64], ...JETS.sharrier.body.slice(4)], stores: [[-0.6, 1.75, 0.02, 3.4, 0.25, 0x5f6a72], [-0.95, 2.75, 0.02, 3.65, 0.09, 0xd6d6cf]] };
