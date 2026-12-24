import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';

/* Parts shared by all weapon mounts: gun tubes, gunhouses, seats, sights, hatches, launching tubes. */
export const WHITE = hex(0xc4c8c6), DK = hex(0x17191b), GUN = hex(0x3b4045), RED = hex(0x84392f), BRASS = hex(0x9c7d3c), GLASS = hex(0x27343b), BAG = hex(0x4a463e), RUST = hex(0x5b4236), RUB = hex(0x26282a);
export const none = { ys: [] as number[], tx: 0, tz: 0, muzzle: 0 };
export const still = (g: Geo): MountModel => ({ base: g, barrel: null, ...none });
export const mir = (p: P2[]): P2[] => [...p, ...p.map(([x, y]): P2 => [x, -y]).reverse()];
export const two = (f: (s: number) => void) => { f(1); f(-1); };
export const rowOf = (n: number, gap: number) => Array.from({ length: n }, (_, i) => ((n - 1) / 2 - i) * gap);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Gun tube along +x from the trunnion: `s` lists [x, radius] stations. A dark bore closes the muzzle. */
export function turned(g: Geo, s: [number, number][], col: V3, bore = 0, seg = 10, y = 0, z = 0) {
  for (let i = 0; i < s.length - 1; i++) { const [a, r] = s[i], [b, q] = s[i + 1]; if (b - a > 1e-4) g.tube([a, y, z], [b, y, z], r, q, col, seg, K.STEEL, i === s.length - 2); else if (Math.abs(q - r) > 1e-4 && q > r) g.tube([b + 0.004, y, z], [b, y, z], r, q, shade(col, 0.8), seg, K.STEEL, false); }
  if (bore) { const e = s[s.length - 1][0]; g.tube([e, y, z], [e + 0.012, y, z], bore, bore, DK, Math.min(seg, 8), K.DARK); }
}
export interface TubeO { /** length showing forward of the trunnion */ l: number; /** calibre, m */ cal: number; /** steps in the outside, thickest first */ k?: number[]; bag?: number; brake?: 'pepper' | 'slot' | 'cone' | 'swell' | 'none'; /** fume extractor position, fraction */ fume?: number; seg?: number; col?: V3; /** thickness against a normal gun */ fat?: number }
/** A gun barrel with its hoops, canvas bag and muzzle. */
export function gunTube(p: Paint, o: TubeO): Geo {
  const g = new Geo(), c = o.col ?? shade(p.steel, 0.95), f = o.fat ?? 1, r0 = o.cal * 1.42 * f, r1 = o.cal * 0.8 * f, seg = o.seg ?? (o.cal > 0.2 ? 14 : 10), l = o.l, k = o.k ?? (o.cal > 0.2 ? [0.3, 0.55] : [0.4]), s: [number, number][] = [[-o.cal * 1.5, r0]];
  let r = r0; for (const [i, t] of k.entries()) { const q = lerp(r0, r1, (i + 0.7) / (k.length + 0.4)); s.push([l * t, r * 0.97], [l * t, q]); r = q; }
  const e = o.brake ?? 'swell', m = o.cal * (e === 'pepper' || e === 'slot' ? 3.2 : 1.1); s.push([l - m, r1]); if (e === 'none') s.push([l, r1]); else if (e === 'cone') s.push([l, r1 * 1.9]); else if (e === 'swell') s.push([l - m * 0.6, r1 * 1.16], [l, r1 * 1.16]); else s.push([l - m, r1 * 1.28], [l, r1 * 1.28]);
  turned(g, s, c, o.cal * 0.5, seg);
  if (e === 'pepper' || e === 'slot') for (let i = 0; i < 3; i++) g.tube([l - m * (0.8 - i * 0.28), 0, 0], [l - m * (0.7 - i * 0.28), 0, 0], r1 * 1.3, r1 * 1.3, DK, seg, K.DARK, false);
  if (o.fume) g.tube([l * o.fume, 0, 0], [l * (o.fume + 0.1), 0, 0], r1 * 1.6, r1 * 1.6, c, seg);
  if (o.bag) { const b = o.bag, R = r0 * 1.9; for (let i = 0; i < 3; i++) g.tube([b * i / 3 - 0.1, 0, 0], [b * (i + 1) / 3 - 0.1, 0, 0], lerp(R, r0 * 1.12, i / 3) * 1.04, lerp(R, r0 * 1.12, (i + 1) / 3) * 0.98, i % 2 ? shade(BAG, 0.9) : BAG, seg, K.CANVAS, false); }
  return g;
}

/** A body built from the same outline at several heights: [z, half outline from the front to the back]. */
export function stack(g: Geo, lv: [number, P2[]][], side: V3, roof: V3, cap = true) {
  for (let i = 0; i < lv.length - 1; i++) { const a = mir(lv[i][1]), b = mir(lv[i + 1][1]); let A = 0; for (let k = 0; k < a.length; k++) { const u = a[k], v = a[(k + 1) % a.length]; A += u[0] * v[1] - v[0] * u[1]; } for (let k = 0; k < a.length; k++) { const j = (k + 1) % a.length, P: V3 = [a[k][0], a[k][1], lv[i][0]], Q: V3 = [a[j][0], a[j][1], lv[i][0]], R: V3 = [b[j][0], b[j][1], lv[i + 1][0]], S: V3 = [b[k][0], b[k][1], lv[i + 1][0]]; if (A > 0) g.quad(P, Q, R, S, side, K.STEEL); else g.quad(Q, P, S, R, side, K.STEEL); } }
  if (cap) { const [z, o] = lv[lv.length - 1]; g.prism(mir(o), z - 0.001, z, side, roof); }
}
/** Superellipse outline from the front round to the back; `n` 2 is round, 4 and up is boxy. */
export const oval = (f: number, b: number, w: number, n = 2.6, seg = 9): P2[] => Array.from({ length: seg + 1 }, (_, i): P2 => { const a = (i / seg) * Math.PI, c = Math.cos(a), s = Math.sin(a), m = (f - b) / 2, h = (f + b) / 2; return [m + Math.sign(c) * Math.abs(c) ** (2 / n) * h, Math.abs(s) ** (2 / n) * w]; });
/** Smooth cast or moulded shield. Levels are [z, front, back, half width, squareness]. */
export function shell(g: Geo, lv: [number, number, number, number, number][], col: V3, roof: V3 = shade(col, 1.04), seg = 9) {
  const rows = lv.map(([z, f, b, w, n]) => mir(oval(f, b, w, n, seg)).filter((_, i, a) => i !== a.length - 1 && i !== seg).map(([x, y]): V3 => [x, y, z])); const t = lv[lv.length - 1]; g.skin(rows, (i) => (i > lv.length - 4 ? shade(col, 1.03) : col));
  g.prism(mir(oval(t[1], t[2], t[3], t[4], seg)), t[0] - 0.001, t[0] + 0.001, col, roof);
}
/** Body lofted along x from cross sections [x, half width, height, squareness], flat on the deck at z0. */
export function loaf(g: Geo, z0: number, s: [number, number, number, number][], col: V3, seg = 12) {
  const rows = s.map(([x, w, h, n]) => Array.from({ length: seg + 1 }, (_, i): V3 => { const a = (i / seg) * Math.PI, c = Math.cos(a), q = Math.sin(a); return [x, Math.sign(c) * Math.abs(c) ** (2 / n) * w, z0 + Math.abs(q) ** (2 / n) * h]; })); g.skin(rows, () => col, K.STEEL, false);
  for (const [r, d] of [[rows[0], 1], [rows[rows.length - 1], -1]] as [V3[], number][]) { const m: V3 = [r[0][0], 0, z0]; for (let i = 0; i < seg; i++) if (d * (s[0][0] - s[s.length - 1][0]) > 0) g.tri(m, r[i], r[i + 1], col, K.STEEL); else g.tri(m, r[i + 1], r[i], col, K.STEEL); }
}
export function dome(g: Geo, x: number, y: number, z: number, r: number, h: number, col: V3, seg = 14, n = 4) { let r0 = r, z0 = z; for (let i = 1; i <= n; i++) { const a = (i / n) * Math.PI / 2, r1 = Math.max(0.01, Math.cos(a) * r), z1 = z + Math.sin(a) * h; g.cyl(x, y, z0, z1, r0, r0, col, i === n ? col : null, K.CANVAS, r1 / r0, seg); r0 = r1; z0 = z1; } }

/** Training ring the mount stands on. */
export const ringBase = (g: Geo, p: Paint, r: number, h = 0.2, seg = 20) => { g.cyl(0, 0, -0.12, h, r, r, p.steel, shade(p.roof, 0.85), K.STEEL, 1, seg); };
export const seat = (g: Geo, p: Paint, x: number, y: number, z: number, k = 1) => { g.box(x, y, z, 0.32 * k, 0.34 * k, 0.05, GUN, shade(BAG, 0.8)); g.box(x - 0.17 * k, y, z, 0.05, 0.3 * k, 0.28 * k, GUN, GUN); g.tube([x, y, z], [x + 0.08, y - Math.sign(y || 1) * 0.12, z - 0.3 * k], 0.03, 0.03, p.steel, 5, K.STEEL, false); };
export const wheel = (g: Geo, x: number, y: number, z: number, r = 0.14) => { const s = Math.sign(y || 1); g.tube([x, y, z], [x, y - s * 0.12, z], 0.02, 0.02, GUN, 5, K.STEEL, false); for (let i = 0; i < 8; i++) { const a = i * 0.7854, b = a + 0.7854; g.tube([x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x + Math.cos(b) * r, y, z + Math.sin(b) * r], 0.014, 0.014, BRASS, 3, K.STEEL, false); } g.tube([x - r, y, z], [x + r, y, z], 0.01, 0.01, BRASS, 3, K.STEEL, false); };
/** Ring or cartwheel sight on a stalk. */
export const ringSight = (g: Geo, x: number, y: number, z0: number, z: number, r = 0.13) => { g.tube([x, y, z0], [x, y, z - r], 0.014, 0.014, GUN, 3, K.STEEL, false); for (const [R, n] of [[r, 8], [r * 0.5, 5]]) for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832; g.tube([x, y + Math.cos(a) * R, z + Math.sin(a) * R], [x, y + Math.cos(b) * R, z + Math.sin(b) * R], 0.009, 0.009, GUN, 3, K.STEEL, false); } };
export const bar = (g: Geo, a: V3, b: V3, r: number, col: V3, seg = 5) => g.tube(a, b, r, r, col, seg, K.STEEL, false);
/** Ladder up a face that looks toward (dx, dy). */
export function ladder(g: Geo, x: number, y: number, z0: number, z1: number, dx: number, dy: number, col: V3) { const w = 0.18, o = 0.07; two((s) => bar(g, [x + dx * o - dy * w * s, y + dy * o + dx * w * s, z0], [x + dx * o - dy * w * s, y + dy * o + dx * w * s, z1], 0.018, col, 3)); for (let z = z0 + 0.15; z < z1; z += 0.33) bar(g, [x + dx * o - dy * w, y + dy * o + dx * w, z], [x + dx * o + dy * w, y + dy * o - dx * w, z], 0.014, col, 3); }
export const hatch = (g: Geo, p: Paint, x: number, y: number, z: number, l = 0.6, w = 0.6) => { g.box(x, y, z, l, w, 0.06, p.steel, shade(p.roof, 1.14)); bar(g, [x - l * 0.3, y, z + 0.09], [x + l * 0.3, y, z + 0.09], 0.018, p.steel, 4); };
/** Watertight door on a face at x or y; `n` is the way the face looks. */
export const door = (g: Geo, p: Paint, x: number, y: number, z: number, n: 'x' | '-x' | 'y' | '-y', w = 0.6, h = 1.3) => { const a = n.endsWith('x') ? [0.08, w] : [w, 0.08]; g.box(x, y, z, a[0], a[1], h, shade(p.steel, 0.86), shade(p.steel, 1.05)); };
export const vent = (g: Geo, p: Paint, x: number, y: number, z: number, r = 0.22, h = 0.35) => { g.cyl(x, y, z, z + h * 0.7, r * 0.7, r * 0.7, p.steel, null, K.STEEL, 1, 10); g.cyl(x, y, z + h * 0.7, z + h, r, r, p.steel, shade(p.roof, 1.05), K.STEEL, 0.8, 10); };
/** Sighting hood with a slit looking forward. */
export const hood = (g: Geo, p: Paint, x: number, y: number, z: number, l = 0.9, w = 0.7, h = 0.42) => { g.prism([[x - l / 2, y - w / 2], [x + l / 2, y - w / 2], [x + l / 2, y + w / 2], [x - l / 2, y + w / 2]], z, z + h, p.steel, shade(p.roof, 1.16), K.STEEL, [[x - l * 0.42, y - w * 0.42], [x + l * 0.3, y - w * 0.4], [x + l * 0.3, y + w * 0.4], [x - l * 0.42, y + w * 0.42]]); g.box(x + l * 0.42, y, z + h * 0.42, 0.12, w * 0.62, h * 0.24, DK, DK, K.DARK); };
/** Bulged side sight. */
export const sideHood = (g: Geo, p: Paint, x: number, y: number, z: number, l = 0.7, h = 0.5) => { const s = Math.sign(y); g.box(x, y + s * 0.12, z, l, 0.3, h, p.steel, shade(p.roof, 1.1)); g.box(x + l / 2, y + s * 0.14, z + h * 0.35, 0.04, 0.18, h * 0.35, DK, DK, K.DARK); };

/** Round launching tube with stiffening rings and a domed or flat cover, centred on `c` and pointing up at `el`. */
export function canister(g: Geo, c: V3, l: number, r: number, el: number, col: V3, o: { rings?: number; front?: V3; back?: V3; seg?: number; lip?: number; cone?: number } = {}) {
  const C = Math.cos(el), S = Math.sin(el), P = (d: number): V3 => [c[0] + (d - 0.5) * l * C, c[1], c[2] + (d - 0.5) * l * S], seg = o.seg ?? 14, n = o.rings ?? 5, lip = o.lip ?? 1.08;
  g.tube(P(0), P(1), r, r, col, seg, K.STEEL, false); for (let i = 0; i < n; i++) { const d = n === 1 ? 0.5 : 0.03 + (i / (n - 1)) * 0.94, w = 0.055 / l; g.tube(P(d - w), P(d), r, r * lip, shade(col, 0.86), seg, K.STEEL, false); g.tube(P(d), P(d + w), r * lip, r, shade(col, 0.96), seg, K.STEEL, false); }
  const e = (o.cone ?? 0.08) / l; g.tube(P(1), P(1 + e), r * 0.98, r * 0.55, o.front ?? shade(col, 0.85), seg); g.tube(P(0), P(-e), r * 0.98, r * 0.6, o.back ?? shade(col, 0.72), seg);
}
export const bore = (g: Geo, x: number, y: number, z: number, r: number, seg = 10) => g.tube([x, y, z], [x + 0.012, y, z], r, r, DK, seg, K.DARK);
/** Yoke arms carrying trunnions at height z. */
export const yoke = (g: Geo, p: Paint, y: number, z: number, z0 = 0.2, l = 0.8, t = 0.16) => two((s) => { g.prism([[-l * 0.6, s * y - t / 2], [l * 0.5, s * y - t / 2], [l * 0.5, s * y + t / 2], [-l * 0.6, s * y + t / 2]], z0, z, p.steel, p.roof, K.STEEL, [[-l * 0.24, s * y - t / 2], [l * 0.24, s * y - t / 2], [l * 0.24, s * y + t / 2], [-l * 0.24, s * y + t / 2]]); g.tube([0, s * (y - t), z], [0, s * (y + t * 0.8), z], 0.13, 0.13, shade(p.steel, 0.8), 10); g.tube([0, s * (y + t), z], [0, s * (y - t * 0.8), z], 0.13, 0.13, shade(p.steel, 0.8), 10); });
/** Dark slit lying on a curved front, through the points [x, z] from the bottom up. */
export const slit = (g: Geo, pts: [number, number][], w: number, col: V3 = DK, off = 0.02) => { for (let i = 0; i < pts.length - 1; i++) { const [a, z] = pts[i], [b, y] = pts[i + 1]; g.quad([a + off, -w, z], [a + off, w, z], [b + off, w, y + off], [b + off, -w, y + off], col, K.DARK); two((s) => bar(g, [a + off, s * w, z], [b + off, s * w, y + off], 0.022, shade(GUN, 1.6), 4)); } };
