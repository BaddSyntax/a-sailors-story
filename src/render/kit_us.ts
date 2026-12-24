import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { Paint } from './mounts.ts';
import { gearModel } from './gearkit.ts';
import { hullAt } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { GEARS } from '../sim/gear.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { Yard, mountsBase } from './yard.ts';
import { DK, GLASS, WHITE, around, house, openRail, pipe, platform, sym, trim } from './fittings.ts';

/* Parts shared by American ships from the missile age on. */
export const USN = hex(0x868f93), USD = hex(0x4c5459), BOOT = hex(0x1b1d1f), RED = hex(0x6a3029), PALE = hex(0xd3d6d2), BLK = hex(0x1b1d1f);
export const two = (f: (s: number) => void) => { f(1); f(-1); };
export interface Ship { y: Yard; g: Geo; p: Paint; S: V3; lite: V3 }
export function usn(c: ShipClass, o: { rake: [number, number]; tuck?: boolean; flare?: number; steps?: number[]; rails?: [number, number]; side?: V3; deck?: V3; roof?: V3; keep?: (w: string) => number }): Ship {
  const p = { ...PAINT.usn80, roof: o.roof ?? hex(0x565f65) }, y = new Yard(c, p, o.deck ?? USD, K.DECK); y.paint = 'usn80'; y.steps = o.steps ?? []; y.tuck = !!o.tuck;
  y.hull(o.side ?? USN, BOOT, RED, 0.25, o.rake[0], o.rake[1], o.flare ?? 1.4); const [a, b] = o.rails ?? [-c.L * 0.49, c.L * 0.48]; y.rails(a, b, 2.3);
  mountsBase(y, o.keep ?? ((w) => { const k = WEAPONS[w]; return k.kind === 'gun' && k.cal > 90 && !w.endsWith('c') ? -k.size * 0.42 : 0; })); return { y, g: y.g, p, S: p.steel, lite: shade(p.steel, 1.1) };
}
/** Half outline as [x, half-width] pairs from bow to stern, mirrored. */
export interface Block { lean?: number; /** outline of the roof, when it is not just the walls leaned in */ top?: P2[]; rail?: boolean; trim?: boolean; step?: number; roof?: V3; ports?: boolean }
export function block(y: Yard, half: P2[], z0: number, z1: number, o: Block = {}): P2[] {
  const q = sym(half), t = o.top ? sym(o.top) : q;
  if (o.top) { y.g.prism(q, z0, z1, y.p.steel, o.roof ?? y.p.roof, K.DECK, t); if (o.trim !== false) trim(y, q, z0, Math.min(z1, z0 + 3), { step: o.step ?? 4.4, ports: o.ports ?? false, lean: 0.12 }); if (o.rail !== false) openRail(y, t, z1); } else house(y, q, z0, z1, { lean: o.lean ?? 0, rail: o.rail === false ? 'none' : 'open', ports: o.ports ?? false, bare: o.trim === false, roof: o.roof });
  return t;
}
/** Bridge windows along the front and sides of an outline, back as far as `from`. */
export const glass = (y: Yard, pts: P2[], z: number, from: number, h = 0.85, step = 1.15) => around(pts, step, (x, yy, a) => { if (x > from && Math.cos(a) > -0.3) { y.g.box(x + Math.cos(a) * 0.02, yy + Math.sin(a) * 0.02, z, 0.1, step * 0.8, h, GLASS, GLASS, K.GLASS, a); y.g.box(x + Math.cos(a) * 0.06, yy + Math.sin(a) * 0.06, z + h, 0.22, step, 0.07, shade(y.p.steel, 1.12), shade(y.p.steel, 1.12), K.STEEL, a); } });
/** Point on the hull plating at height z, near x. */
export function plating(y: Yard, x: number, z: number, out = 0): V3 {
  const L = y.c.L; let X = x; const at = (q: number) => { const a = hullAt(y.c, q), w = hullAt(y.c, q, true).hb, h = Math.min(1, Math.max(0, (z - 0.5) / (a.z - 0.5))), fl = 1 + (y.flareB - 1) * Math.min(1, Math.max(0, (q / L - 0.08) / 0.2)), u = Math.max(0, (q / L) * 2 - 0.72) / 0.28; return { hb: w + (a.hb - w) * Math.pow(0.06 + 0.94 * h, fl), dx: y.rakeB * (1 - z / a.z) * u * u }; };
  for (let i = 0; i < 6; i++) X = x + at(Math.min(X, L * 0.499)).dx; return [x, at(Math.min(X, L * 0.499)).hb + out, z];
}
const NUM: Record<string, number[][]> = {
  '0': [[0, .2, 0, .8, .25, 1, .75, 1, 1, .8, 1, .2, .75, 0, .25, 0, 0, .2]], '1': [[.5, 0, .5, 1, .22, .78]], '2': [[0, .74, 0, .84, .22, 1, .78, 1, 1, .84, 1, .6, 0, 0, 1, 0]], '3': [[0, .84, .22, 1, .78, 1, 1, .84, 1, .64, .8, .52, .4, .52], [.8, .52, 1, .4, 1, .16, .78, 0, .22, 0, 0, .16]], '4': [[.75, 0, .75, 1, 0, .32, 1, .32]],
  '5': [[1, 1, .06, 1, 0, .55, .75, .6, 1, .42, 1, .18, .75, 0, .22, 0, 0, .16]], '6': [[.95, .86, .75, 1, .25, 1, 0, .8, 0, .2, .25, 0, .75, 0, 1, .2, 1, .4, .75, .56, 0, .52]], '7': [[0, 1, 1, 1, .4, 0]], '8': [[.25, .53, 0, .7, 0, .85, .22, 1, .78, 1, 1, .85, 1, .7, .75, .53, .25, .53, 0, .38, 0, .16, .22, 0, .78, 0, 1, .16, 1, .38, .75, .53]], '9': [[.05, .14, .25, 0, .75, 0, 1, .2, 1, .8, .75, 1, .25, 1, 0, .8, 0, .6, .25, .44, 1, .48]],
};
/** Hull number on both sides, white with a black shadow, lying on the plating and reading the right way round from either beam. */
export function hullNo(y: Yard, text: string, x: number, z: number, h: number, shadow = true) {
  const w = h * 0.56, t = h * 0.15, gap = h * 0.3, put = (dx: number, dz: number, col: V3, out: number) => two((s) => [...text].forEach((ch, i) => { const x0 = (i - (text.length - 1) / 2) * (w + gap) - w / 2; for (const l of NUM[ch]) for (let k = 0; k + 3 < l.length; k += 2) {
    const P = (j: number): P2 => [x0 + t / 2 + l[j] * (w - t), -h / 2 + t / 2 + l[j + 1] * (h - t)], a = P(k), b = P(k + 2), d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uz = (b[1] - a[1]) / d, e = t * 0.36, q = (o: P2, m: number, n: number): V3 => { const v = plating(y, x - s * (o[0] + ux * m - uz * n + dx), z + o[1] + uz * m + ux * n + dz, out); return [v[0], s * v[1], v[2]]; };
    const A = q(a, -e, -t / 2), B = q(b, e, -t / 2), C = q(b, e, t / 2), D = q(a, -e, t / 2); y.g.quad(A, B, C, D, col, K.CANVAS); } }));
  if (shadow) put(h * 0.07, -h * 0.06, hex(0x202427), 0.05); put(0, 0, PALE, 0.09);
}
/** Lattice tower: [after x, forward x, half-width] at foot and head. */
export function truss(y: Yard, b: [number, number, number], z0: number, t: [number, number, number], z1: number, n = 5, r = 0.16, yy = 0) {
  const g = y.g, col = shade(y.p.steel, 0.92), C: P2[] = [[1, 1], [0, 1], [0, -1], [1, -1]], at = (k: number, j: number): V3 => { const [f, s] = C[j % 4], q = (i: number) => b[i] + (t[i] - b[i]) * k; return [f ? q(1) : q(0), yy + s * q(2), z0 + (z1 - z0) * k]; };
  for (let j = 0; j < 4; j++) { g.tube(at(0, j), at(1, j), r, r * 0.8, col, 6, K.STEEL, false); for (let i = 0; i < n; i++) { const k = i / n, l = (i + 1) / n; g.tube(at((i + j) % 2 ? k : l, j), at((i + j) % 2 ? l : k, j + 1), r * 0.55, r * 0.55, col, 4, K.STEEL, false); g.tube(at(l, j), at(l, j + 1), r * 0.6, r * 0.6, col, 4, K.STEEL, false); } }
}
/** Platform held up by struts from the mast or wall at (sx, z - drop). */
export function bracket(y: Yard, x: number, yy: number, z: number, l: number, w: number, sx: number, drop = 2.4, sy = yy) { platform(y, x, yy, z - 0.18, l, w); const ex = x + Math.sign(x - sx || 1) * l * 0.36, ey = yy + Math.sign(yy - sy) * w * 0.36; if (Math.abs(yy - sy) > 0.6) for (const q of [-0.36, 0.36]) pipe(y.g, [x + q * l, ey, z - 0.18], [x + q * l, sy, z - drop], 0.11, y.p.steel); else for (const q of [-0.36, 0.36]) pipe(y.g, [ex, yy + q * w, z - 0.18], [sx, yy + q * w * 0.7, z - drop], 0.11, y.p.steel); }
/** Yard across a mast with its aerials. */
export const yard = (y: Yard, x: number, z: number, w: number, n = 2) => { const g = y.g, c = shade(y.p.steel, 0.95); g.tube([x, -w, z], [x, w, z], 0.12, 0.12, c, 6); two((s) => { for (let i = 0; i < n; i++) { const k = 1 - i * (0.66 / n), up = i % 2 === 0; g.cyl(x, s * w * k, up ? z : z - 1, up ? z + 1.3 : z, 0.13, 0.13, up ? WHITE : c, c, K.STEEL, 1, 8); } pipe(g, [x, s * w * 0.8, z], [x, 0, z + 1.4], 0.05, c, 4); }); };
export const whip = (y: Yard, x: number, yy: number, z: number, h = 10, lean = 0) => { y.g.cyl(x, yy, z, z + 0.7, 0.16, 0.12, y.p.steel, y.p.dark, K.STEEL, 1, 8); y.g.tube([x, yy, z + 0.6], [x, yy + lean, z + h], 0.07, 0.025, shade(y.p.steel, 0.7), 4); };
/** Life-raft canisters in cradles. */
export const cans = (y: Yard, x: number, yy: number, z: number, n: number) => { for (let i = 0; i < n; i++) { y.g.tube([x + i * 1.7, yy, z + 0.72], [x + i * 1.7 + 1.3, yy, z + 0.72], 0.38, 0.38, WHITE, 10); y.g.box(x + i * 1.7 + 0.65, yy, z, 0.9, 0.6, 0.4, y.p.steel); } };
/** Air intake louvres in a deckhouse side. */
export const louvre = (y: Yard, x: number, yy: number, z: number, l: number, h: number) => { const s = Math.sign(yy), n = Math.max(3, Math.round(h / 0.45)); y.g.box(x, yy, z, l, 0.1, h, DK, DK, K.DARK); for (let i = 0; i < n; i++) y.g.box(x, yy + s * 0.06, z + 0.06 + (i * (h - 0.12)) / n, l, 0.1, 0.1, y.p.steel, y.p.steel); y.g.box(x, yy + s * 0.05, z + h, l + 0.2, 0.2, 0.12, shade(y.p.steel, 1.1)); };
/** Roller hangar door in a wall facing aft. */
export const rollDoor = (y: Yard, x: number, yy: number, z: number, w: number, h: number) => { const g = y.g; g.box(x, yy, z, 0.1, w, h, shade(y.p.steel, 0.7), y.p.steel); for (let i = 1; i < 9; i++) g.box(x - 0.05, yy, z + (i * h) / 9, 0.06, w, 0.06, DK, DK); two((s) => g.box(x - 0.05, yy + s * (w / 2 + 0.1), z, 0.16, 0.2, h + 0.2, shade(y.p.steel, 1.1))); g.box(x - 0.05, yy, z + h, 0.16, w + 0.4, 0.2, shade(y.p.steel, 1.1)); };
/** Safety nets round a flight deck, lying flat outboard of half-width `hw`. */
export const deckNet = (y: Yard, x0: number, x1: number, z: number, hw: (x: number) => number) => two((s) => { for (let x = x0; x < x1 - 0.5; x += 3.8) { const w = hw(x + 1.9); y.g.box(x + 1.9, s * (w + 0.6), z - 0.14, 3.6, 1.2, 0.05, y.p.steel, shade(y.p.roof, 0.85), K.GRATE); pipe(y.g, [x + 1.9, s * (w + 1.1), z - 0.12], [x + 1.9, s * (w - 0.1), z - 0.8], 0.05, y.p.steel, 4); } });
/** Gas-turbine stack: casing with louvres, black lip and round pipes standing in it. */
export function stackGT(y: Yard, x0: number, x1: number, yy: number, w: number, z0: number, z1: number, pipes: [number, number][], top: number, twin = 0) {
  const g = y.g, S = y.p.steel, q = (a: number, b: number, k: number): P2[] => [[a, yy - k], [b, yy - k], [b, yy + k], [a, yy + k]]; g.prism(q(x0, x1, w), z0, z1 - 0.45, S, S, K.STEEL, q(x0 + 0.35, x1 - 0.35, w * 0.9)); g.prism(q(x0 + 0.2, x1 - 0.2, w * 0.96), z1 - 0.45, z1, BLK, hex(0x101113), K.DARK);
  for (const [x, r] of pipes) for (const s of twin ? [1, -1] : [0]) { g.cyl(x, yy + s * twin, z1 - 0.1, top, r, r, BLK, null, K.DARK, 1, 16); g.cyl(x, yy + s * twin, top - 0.3, top - 0.25, r * 0.98, r * 0.98, BLK, hex(0x060607), K.DARK, 1, 16); g.ring(x, yy + s * twin, top - 0.35, top, r * 1.08, r * 0.14, BLK, 16); }
}
/** Catalogue gear set against a sloping wall: leaned back by `tilt` rad. */
export function fitOn(y: Yard, id: string, x: number, yy: number, z: number, face: number, tilt: number) {
  const m = gearModel(id, y.paint).base, c = Math.cos(tilt), s = Math.sin(tilt), a = Math.cos(face), b = Math.sin(face), g = y.g; y.fitted.push({ id, x, y: yy, z });
  const rot = (px: number, py: number, pz: number): V3 => { const X = px * c - pz * s, Z = px * s + pz * c; return [X * a - py * b, X * b + py * a, Z]; };
  for (let i = 0; i < m.p.length; i += 3) { const v = rot(m.p[i], m.p[i + 1], m.p[i + 2]), n = rot(m.n[i], m.n[i + 1], m.n[i + 2]); g.p.push(x + v[0], yy + v[1], z + v[2]); g.n.push(...n); } for (const v of m.c) g.c.push(v); for (const v of m.k) g.k.push(v);
}
/** Coaming round a block of vertical cells, sunk to the deck. */
export function coaming(y: Yard, x: number, l: number, w: number, z: number, h: number) { const g = y.g; g.box(x, 0, z, l, w, h, y.p.steel, y.p.roof, K.DECK); }
/** Ship's boat under a pair of davits. */
export function gig(y: Yard, x: number, s: number, yy: number, z: number, l = 7.4, dz = z) { y.boat(x, s * yy, z + 0.4, l, l * 0.3); for (const q of [-0.34, 0.34]) { pipe(y.g, [x + q * l, s * (yy - 1.7), dz], [x + q * l, s * (yy - 1.5), z + 2.6], 0.16, y.p.steel); pipe(y.g, [x + q * l, s * (yy - 1.5), z + 2.6], [x + q * l, s * (yy + 0.1), z + 3.1], 0.14, y.p.steel); pipe(y.g, [x + q * l, s * yy, z + 3.1], [x + q * l, s * yy, z + 1.2], 0.03, y.p.dark, 3); } }
/** Any outline carried up to another, railed round the roof. */
export function slope(y: Yard, pts: P2[], z0: number, z1: number, top: P2[], rail = true) { y.g.prism(pts, z0, z1, y.p.steel, y.p.roof, K.DECK, top); if (rail) openRail(y, top, z1); }
/** Hull sides carried aft past a break in the deck and curving down to the lower one. */
export function wings(y: Yard, x: number, l: number, lo: number, hi: number, cut = 1.6) {
  const g = y.g, n = Math.ceil(l), h = (X: number) => { const k = Math.min(1, Math.max(0, (X - (x - l)) / cut)); return lo + (hi - lo) * Math.sin(k * Math.PI / 2); };
  two((s) => { for (let i = 0; i < n; i++) { const a = x - (l * i) / n, b = x - (l * (i + 1)) / n, q = (X: number, z: number, o: number): V3 => [X, s * (y.hb(X) - o), z], A = q(a, lo - 0.1, 0), B = q(b, lo - 0.1, 0), C = q(b, h(b), 0), D = q(a, h(a), 0), a2 = q(a, lo - 0.1, 0.14), b2 = q(b, lo - 0.1, 0.14), c2 = q(b, h(b), 0.14), d2 = q(a, h(a), 0.14), f = (p: V3, r: V3, t: V3, u: V3, k: number) => (s > 0 ? g.quad(p, r, t, u, USN, k) : g.quad(u, t, r, p, USN, k)); f(A, B, C, D, K.HULL); f(b2, a2, d2, c2, K.STEEL); f(D, C, c2, d2, K.STEEL); } });
}
/** Solid bulwark along the forecastle edge, `h` high, fading in over the first metres. */
export function bulwark(y: Yard, x0: number, x1: number, h: number, col: V3 = USN) {
  const g = y.g, n = 16; two((s) => { for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, H = (x: number) => h * Math.min(1, (x - x0) / 5 + 0.02), q = (x: number, v: number, o: number): V3 => [x, s * Math.max(0.05, y.hb(x) - o), y.z(x) + v - 0.05], A = q(a, 0, 0), B = q(b, 0, 0), C = q(b, H(b), -0.05), D = q(a, H(a), -0.05), a2 = q(a, 0, 0.12), b2 = q(b, 0, 0.12), c2 = q(b, H(b), 0.07), d2 = q(a, H(a), 0.07), f = (p: V3, r: V3, t: V3, u: V3, c: V3, k: number) => (s > 0 ? g.quad(u, t, r, p, c, k) : g.quad(p, r, t, u, c, k)); f(A, B, C, D, col, K.HULL); f(b2, a2, d2, c2, shade(col, 0.85), K.STEEL); f(D, C, c2, d2, shade(col, 1.15), K.STEEL); } });
}
/** Catalogue gear in the middle of a leaning wall, between foot corners `a`, `b` and roof corners `ta`, `tb`, its centre at height z. */
export function onWall(y: Yard, id: string, a: P2, b: P2, z0: number, ta: P2, tb: P2, z1: number, z: number, h: number, out = 0.04) {
  const m = (p: P2, q: P2): P2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f = m(a, b), t = m(ta, tb), dx = t[0] - f[0], dy = t[1] - f[1]; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny); nx /= l; ny /= l; if (nx * dx + ny * dy > 0) { nx = -nx; ny = -ny; }
  const d = -(nx * dx + ny * dy), tilt = Math.atan2(d, z1 - z0), zb = z - (h / 2) * Math.cos(tilt), k = (zb - z0) / (z1 - z0); fitOn(y, id, f[0] + dx * k + nx * out, f[1] + dy * k + ny * out, zb, Math.atan2(ny, nx), tilt);
}
/** White weather cover over a satellite or data-link aerial that is not in the catalogue. */
export function bubble(y: Yard, x: number, yy: number, z: number, r: number) { const g = y.g, n = 6, R = (k: number) => r * Math.sin(0.5 + (k / n) * 2.64), H = (k: number) => z + 0.25 + r * 0.88 - r * Math.cos(0.5 + (k / n) * 2.64); g.cyl(x, yy, z, z + 0.3, r * 0.6, r * 0.5, y.p.steel, y.p.steel, K.STEEL, 1, 12); for (let i = 0; i < n; i++) g.cyl(x, yy, H(i), H(i + 1), R(i), R(i), WHITE, i === n - 1 ? WHITE : null, K.CANVAS, R(i + 1) / R(i), 14); }
/** Bow sonar let into the forefoot, or a keel dome at `x`; its stated size sets how far it hangs below the keel. */
export function sonar(y: Yard, id: string, x?: number) { const { L, T } = y.c, d = GEARS[id], bow = x === undefined; y.fit(id, x ?? L / 2 - y.rakeB * 1.25 - d.w * 1.05, 0, bow ? -T + d.h * 0.42 : -T + 0.15); }
/** Towed gear in its room under the after deck, seen only from inside: decoy winch to starboard, cable winch to port. */
export function tail(y: Yard, x: number, ids: string[]) { ids.forEach((id, i) => { const d = GEARS[id], yy = ids.length < 2 ? 0 : i ? -1.6 : 1.6; y.fit(id, x, yy, y.z(x) - d.h - 0.35, Math.PI); }); }
/** A small set on a stub post, so that it turns clear of the rail round its platform. */
export function stand(y: Yard, id: string, x: number, yy: number, z: number, face = 0) { const h = Math.max(0.1, 1.3 - gearModel(id, y.paint).tz); y.g.cyl(x, yy, z - 0.05, z + h, 0.42, 0.36, y.p.steel, y.p.roof, K.STEEL, 1, 12); y.fit(id, x, yy, z + h, face); }
