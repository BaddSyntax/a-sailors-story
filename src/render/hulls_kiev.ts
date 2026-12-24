/** Project 1143 Kiev as completed, laid out after the owner's side and deck plan: cruiser forecastle level with the flight deck, angled deck slewed out to port, island to starboard. */
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DECKS } from '../sim/deck.ts';
import { PAINT } from './mounts.ts';
import { circle, line } from './hulls_mod.ts';
import { GLASS, around, house, ladder, openRail, pipe, platform } from './fittings.ts';
import { cans, glaze, slab, tower4 } from './hulls_escort.ts';
import { BOOT, DK, RED, WHITE, two } from './kit.ts';
import { GOLD, PIT, SIDE, anchor, hullNo, louvre, patch, plan, pocket, ports, profile, row, shelf, skinAt, strake, tram, whip } from './soviet_kit.ts';
import { Yard } from './yard.ts';

const FL = 1.5, LINE = hex(0xd9dad4), ORANGE = hex(0x9c3f1c), ROOF = hex(0x8f3c1e), WELL = hex(0x8a3818), GREEN = hex(0x24513a), SL = 0.0756;
export function kiev(c: ShipClass) {
  const y = new Yard(c, { ...PAINT.ussr, roof: ROOF }, ORANGE, K.DECK), g = y.g, p = y.p, S = p.steel, lite = shade(S, 1.1), sp = DECKS.kiev, Z = sp.z, wall = sp.walls![0];
  y.stem = 1.15; y.hull(SIDE, BOOT, RED, 0.4, 13.6, 2.4, FL, [2.4, 4.9]); y.rails(50, 134, 2.4);
  strake(y, [[-108, 10.4], [48, 10.4], [96, 11.4], [128, 14]], FL, true, 0.09); ports(y, -78, 46, 12, FL, 2.7); ports(y, 48, 104, 11.7, FL, 2.7, true); anchor(y, 124, 12.4, FL, true, 1.5);

  // ---- Flight deck: slab over the hull, sides sloping out to the overhang ----
  const edge = sp.edge as P2[]; g.prism(edge, Z - 1, Z, shade(SIDE, 0.98), ORANGE, K.DECK);
  const pe = (x: number) => 17.8 + (x + 112) * SL, se = (x: number) => (x < 20 ? -20.6 : -20.6 + ((x - 20) * 2.2) / 27);
  // Port overhang: plating from the ship's side up to the deck edge, closed at both ends.
  { const xs = [-111, -90, -70, -50, -30, -10, 10, 28, 40, 46], lo = (x: number): V3 => [x, Math.min(y.hb(x) - 0.1, pe(x) - 0.6), x < -96 ? 10.4 : x > 30 ? 8 + (x - 30) * 0.22 : 7.6], up = (x: number): V3 => [x, pe(x), Z - 1], mid = (x: number): V3 => { const a = lo(x), b = up(x); return [x, a[1] + (b[1] - a[1]) * 0.86, Z - 2.7]; };
    for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1]; g.quad(lo(a), mid(a), mid(b), lo(b), shade(SIDE, 0.9), K.HULL); g.quad(mid(a), up(a), up(b), mid(b), SIDE, K.HULL); }
    for (const [x, k] of [[xs[0], 1], [xs[xs.length - 1], -1]] as const) { const a = lo(x), m = mid(x), u = up(x), i: V3 = [x, a[1] - 0.6, Z - 1]; if (k > 0) { g.quad(a, i, u, m, SIDE, K.HULL); } else g.quad(m, u, i, a, SIDE, K.HULL); }
    for (let x = -86; x < 44; x += 11.4) { const a = lo(x), m = mid(x); g.tube([x, a[1] + 0.1, a[2] - 0.6], [x, m[1], m[2] - 0.1], 0.2, 0.16, shade(SIDE, 0.8), 5); } }
  // Starboard edge: the hull's own side spread out to the deck.
  { const xs = [-112, -100, -90, -70, -41, -10, 20, 34, 47], q = (x: number, k: number): V3 => (k ? [x, se(x), Z - 1] : [x, -(y.hb(x) - 0.05), 10.4]); for (let i = 0; i < xs.length - 1; i++) g.quad(q(xs[i + 1], 0), q(xs[i + 1], 1), q(xs[i], 1), q(xs[i], 0), shade(SIDE, 0.96), K.HULL); for (const [x, k] of [[xs[0], 1], [xs[xs.length - 1], -1]] as const) { const a = q(x, 0), b = q(x, 1), i: V3 = [x, a[1] + 0.8, Z - 1]; if (k > 0) g.tri(a, b, i, SIDE, K.HULL); else g.tri(a, i, b, SIDE, K.HULL); } }
  // Quarters: the deck is cut away on both sides over sunken gun platforms.
  const qz = 10.4, core: P2[] = [[-135.4, -13.4], [-116, -15], [-109, -16], [-109, 14], [-114, 12.4], [-135.4, 10.4]]; g.prism(core, 9, Z - 0.9, SIDE, ORANGE, K.DECK, undefined, K.HULL);
  for (const [s, o] of [[1, [[-132.6, 10.2], [-132.2, 15.4], [-130.6, 17], [-114.4, 17.4], [-112.4, 17.2], [-112.4, 13], [-114, 12]]], [-1, [[-133.4, -13.2], [-132.8, -18], [-131, -19.8], [-114.6, -20.2], [-112.4, -19.8], [-112.4, -15], [-116, -14.6]]]] as [number, P2[]][]) {
    g.prism(s > 0 ? o : [...o].reverse(), qz - 1, qz, SIDE, WELL, K.DECK); openRail(y, o.slice(0, 5), qz, 0, true);
    const n = o.length; for (let i = 0; i < n - 2; i++) { const a = o[i], b = o[i + 1], under = (q: P2): V3 => { const m = skinAt(y, q[0], 6.4, s, FL); return [q[0], Math.abs(q[1]) < Math.abs(m[1]) ? q[1] : m[1], 6.4]; }, Q: V3[] = [under(a), under(b), [b[0], b[1], qz - 1], [a[0], a[1], qz - 1]]; if (s > 0) Q.reverse(); g.quad(Q[0], Q[1], Q[2], Q[3], shade(SIDE, 0.92), K.HULL); }
  }
  // Transom: door of the towed sonar, mooring ports.
  { const P = (yy: number, z: number, o = 0.08): V3 => [-136.5 + 2.4 * (1 - z / 9.2) - o, yy, z], pane = (a: number, b: number, z0: number, z1: number, col: V3, o: number, k: number = K.STEEL) => g.quad(P(b, z0, o), P(a, z0, o), P(a, z1, o), P(b, z1, o), col, k); pane(-4.8, 4.8, 1.8, 8.4, shade(SIDE, 0.72), 0.06); for (let i = 0; i < 5; i++) pane(-4.8, 4.8, 2.6 + i * 1.3, 2.75 + i * 1.3, DK, 0.09, K.DARK); two((s) => { pane(s * 5 - 0.25, s * 5 + 0.25, 1.6, 8.7, lite, 0.14); pane(s * 7.6 - 0.9, s * 7.6 + 0.9, 6.4, 7.6, DK, 0.08, K.DARK); }); }

  // ---- Deck edge walkways with their rows of raft canisters ----
  const walk = (x0: number, x1: number, f: (x: number) => number, s: number, w: number) => { const q: P2[] = [[x0, f(x0) - s * 0.3], [x1, f(x1) - s * 0.3], [x1, f(x1) + s * w], [x0, f(x0) + s * w]]; g.prism(s > 0 ? [...q].reverse() : q, Z - 1.5, Z - 1.25, S, WELL, K.DECK); openRail(y, [q[3], q[2]], Z - 1.25, 0, true); for (let x = x0 + 2; x < x1 - 7; x += 9.6) { const yy = f(x) + s * w * 0.62; for (let i = 0; i < 5; i++) { g.tube([x + i * 1.25, yy + s * 0.05, Z - 0.75], [x + i * 1.25 + 1, yy + s * 0.05, Z - 0.75], 0.42, 0.42, LINE, 8); } g.box(x + 2.9, yy, Z - 1.25, 6.2, 0.5, 0.2, S); } for (let x = x0 + 4; x < x1; x += 8) pipe(g, [x, f(x), Z - 3], [x, f(x) + s * w * 0.9, Z - 1.5], 0.1, S, 5); };
  walk(-84, 18, pe, 1, 1.7); walk(-111, 20, se, -1, 1.6); walk(20, 46, se, -1, 1.6);

  // ---- Paint on the deck: green angled deck with seven spots, green parking corner aft to starboard ----
  const pads = sp.pads!, a0 = pads[pads.length - 1], mid = (x: number) => a0.y + (x - a0.x) * SL, zp = Z + 0.012, low = 12.2, zl = zp + 0.012;
  g.prism([[-135, mid(-135) - low], [46.6, mid(46.6) - low], [45.6, pe(45.6) - 0.3], [-111.6, 17.4], [-114.4, 12.2], [-135, 10.4]], Z - 0.02, zp, GREEN, GREEN, K.DECK); g.prism([[-134.6, -13.2], [-116.4, -14.8], [-112, -20.2], [-79.6, -20.2], [-79.6, -12.8], [-67, mid(-67) - 15.6], [-134.6, mid(-134.6) - 15.2]], Z - 0.02, zp, GREEN, GREEN, K.DECK);
  const strip = (x0: number, x1: number, o: number, w: number, col: V3, on = 0, off = 0) => { const step = on ? on + off : x1 - x0; for (let x = x0; x < x1; x += step) { const e = Math.min(x1, x + (on || step)); line(g, [x, mid(x) + o], [e, mid(e) + o], zl, w, col); } }, across = (x: number, a: number, b: number, w = 0.45) => line(g, [x - SL * a, mid(x) + a], [x - SL * b, mid(x) + b], zl, w, LINE);
  for (const [a, b] of [[-133, -8.4], [-133, -9.9], [-112, 8.3], [-112, 9.7]] as P2[]) strip(a, 44.6, b, 0.3, LINE); for (const [x0, o] of [[-133, -9.15], [-112, 9]] as P2[]) strip(x0, 44.6, o, 1.2, LINE, 1, 5.7);
  strip(-134, 14, 0, 0.75, LINE); for (const x of [-106, -81.6, -57, -32.6, -8.4, 14]) across(x, -8.4, 8.3, 0.6); across(44.8, -9.9, 9.8, 0.9); for (const x of [-110.4, -86.2, -62, -37.8, -13.6, 10.6]) circle(g, x, mid(x), zl + 0.004, 4.4, 0.5, LINE); circle(g, 33, mid(33), zl + 0.004, 4.6, 0.5, LINE);
  tram(g, [[-109, -16], [-50, -16], [-46, -18], [40, -17.4], [50, -13]], () => Z);
  for (const l of [...sp.lifts, { x: 38.8, y: 3.7, l: 7.4, w: 7.2 }]) { g.box(l.x, l.y, Z + 0.016, l.l, l.w, 0.012, DK, shade(ORANGE, 0.3)); g.box(l.x, l.y, Z + 0.02, l.l - 0.3, l.w - 0.3, 0.014, S, shade(ORANGE, 0.94), K.DECK); }
  g.box(46.6, 1.4, Z, 3, 2.8, 0.5, S, lite); for (const x of [-71, -62.4, -52]) g.box(x, -13.8, Z + 0.01, 6, 1.4, 0.03, DK, shade(ORANGE, 0.9), K.DECK);

  forecastle(y, Z); y.offset(wall.y, () => island(y, Z));
  // Along the starboard side of the island: launcher ring, crane folded aft along the deck, boats, whip aerials.
  g.cyl(-42, -18, Z - 0.4, Z + 0.1, 2.3, 2.3, S, p.roof, K.STEEL, 1, 24); g.box(-33.4, -19.3, Z, 3.4, 1.8, 1.6, S, lite); y.crane(-32.6, -19.3, Z + 1.2, 1.4, -14, -19.4, Z + 1.7); y.boat(1.8, -19.4, Z + 0.35, 5.6, 1.9); y.boat(15, -19.4, Z + 0.35, 5.8, 1.9); for (const x of [-62, -31.4, -20, 25]) whip(y, x, -20.4, Z - 0.3, 12, -0.6);
  // Boats in their bays in the ship's side aft, openings and number.
  two((s) => { pocket(y, -112, -99.6, 4.6, 10, s, FL, 11); pocket(y, -98.6, -84, 4.6, 10, s, FL, 12); launch(y, -105.8, 10.4, s); launch(y, -91.3, 11.8, s); patch(y, -128, -121, 6.6, 8.2, s, FL, shade(SIDE, 0.55)); patch(y, 8.4, 18, 4.2, 6, s, FL, shade(SIDE, 0.6)); for (const x of [59, 66, 100, 118]) patch(y, x - 0.8, x + 0.8, 10.6, 11.5, s, FL, shade(SIDE, 0.6)); });
  hullNo(y, '852', 46, 5.5, 3.6, FL); nameplate(y, 98.6, 9.4, 2.6);
  // Star on the bow.
  two((s) => { const at = (r: number, a: number) => skinAt(y, 128 + Math.sin(a) * r, 14.7 + Math.cos(a) * r, s, FL, true, 0.1); for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5, m = at(0, 0), t = at(0.85, a), l = at(0.34, a - 0.63), q = at(0.34, a + 0.63); g.tri(m, l, t, RED, K.CANVAS); g.tri(m, t, l, RED, K.CANVAS); g.tri(m, t, q, RED, K.CANVAS); g.tri(m, q, t, RED, K.CANVAS); } });
  // Bass Tilts standing with their guns on the outboard platforms.
  for (const [x, yy, z, f] of [[-123.4, 15.4, qz, 2.2], [-124, -18, qz, -2.2], [51.4, 17.6, Z - 1.4, 0.8]]) { g.cyl(x, yy, z, z + 0.6, 0.8, 0.8, S, p.roof); y.fit('basstilt', x, yy, z + 0.6, f); }
  return y;
}
/** A covered launch with a green hull, hung in its bay in the ship's side. */
function launch(y: Yard, x: number, l: number, s: number) {
  const g = y.g, w = 1.55, c = s * (Math.max(Math.abs(skinAt(y, x, 4.6, s, FL)[1]), Math.abs(skinAt(y, x, 10, s, FL)[1])) - 0.35), o = (k: number, e = 0): P2[] => [[x - l / 2 + e, c - w * k], [x + l * 0.28, c - w * k], [x + l * 0.42, c - w * k * 0.6], [x + l / 2 - e, c], [x + l * 0.42, c + w * k * 0.6], [x + l * 0.28, c + w * k], [x - l / 2 + e, c + w * k]], bg = hex(0x2f7a3c);
  g.prism(o(0.88, 0.3), 5.7, 7.7, bg, bg, K.CANVAS, o(1)); g.prism(o(1.03, -0.05), 7.7, 7.88, WHITE, WHITE, K.CANVAS); g.prism(o(0.86, 0.9), 7.88, 8.7, hex(0xb9beb8), hex(0xa4aaa5), K.CANVAS, o(0.7, 1.6)); for (let i = 0; i < 4; i++) g.box(x - l * 0.28 + i * l * 0.15, c + s * w * 0.8, 8.1, 0.8, 0.1, 0.34, GLASS, GLASS, K.GLASS);
}
/** The ship's name in gilt letters on both bows. */
function nameplate(y: Yard, x: number, z: number, h: number) {
  const w = h * 0.62, L: [number, number, number, number][][] = [[[0, 0, 0, 1], [0, 0.45, 1, 1], [0.2, 0.55, 1, 0]], [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.08, 1, 0.92]], [[0, 0, 0, 1], [0, 0.05, 1, 0.05], [0, 0.5, 0.8, 0.5], [0, 0.95, 1, 0.95]], [[0, 0, 0, 1], [0, 0.05, 1, 0.05], [0, 0.5, 0.95, 0.5], [0, 0.95, 0.85, 0.95], [0.85, 0.5, 0.85, 0.95], [1, 0.05, 1, 0.5]]], t = h * 0.09;
  two((s) => L.forEach((q, i) => { const o = (i - 1.5) * w * 1.75; for (const [a, b, c, d] of q) { const u0 = o + (a - 0.5) * w, u1 = o + (c - 0.5) * w, v0 = b * h, v1 = d * h, l = Math.hypot(u1 - u0, v1 - v0), nx = (-(v1 - v0) / l) * t, nz = ((u1 - u0) / l) * t, P = (u: number, v: number) => skinAt(y, x - s * u, z + v, s, FL, true, 0.1), Q = [P(u0 - nx, v0 - nz), P(u1 - nx, v1 - nz), P(u1 + nx, v1 + nz), P(u0 + nx, v0 + nz)]; y.g.quad(Q[0], Q[1], Q[2], Q[3], GOLD, K.CANVAS); } }));
}

/** Everything ahead of the flight deck: four pairs of Bazalt tubes, the Shtorm and Vikhr launchers, the forward 76 mm, and the rocket launchers in line on the bow. */
function forecastle(y: Yard, Z: number) {
  const g = y.g, p = y.p, S = p.steel, lite = shade(S, 1.1), d = (x: number) => y.z(x);
  // Port sponson for two gun mounts, the retractable Osa launcher beside them, breakwaters.
  { const o: P2[] = [[46.2, 14.6], [47.2, 20.8], [56.4, 20.8], [57.6, 18.4], [62, 17.8], [62.6, 14], [54, 13]], z = Z - 1.4; g.prism([...o].reverse(), z - 0.9, z, SIDE, WELL, K.DECK); openRail(y, o.slice(1, 5), z, 0, true); for (let i = 1; i < 5; i++) { const a = o[i], b = o[i + 1], u = (q: P2): V3 => { const m = skinAt(y, q[0], 8.4, 1, FL); return [q[0], Math.min(q[1], m[1]), 8.4]; }; g.quad([a[0], a[1], z - 0.9], [b[0], b[1], z - 0.9], u(b), u(a), shade(SIDE, 0.92), K.HULL); } }
  g.cyl(54.4, 10.8, d(54) - 0.3, d(54) + 0.1, 2.3, 2.3, S, p.roof, K.STEEL, 1, 24); for (const [a, b] of [[[52.4, 14.2], [56, 14.2]], [[59.6, 13], [64.6, 13.4]]] as [P2, P2][]) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; g.box(m[0], m[1], d(m[0]) - 0.1, Math.hypot(b[0] - a[0], b[1] - a[1]), 0.16, 1.2, S, lite, K.STEEL, Math.atan2(b[1] - a[1], b[0] - a[0])); }
  // Launcher house with the blast shield abaft it, then the wash screens and the trunk for reloading.
  house(y, slab(54.4, 66.2, 3.4, 3.4, 0.7), d(60) - 0.4, Z + 3.4, { roof: ROOF }); g.cyl(62, 0, Z + 3.4, Z + 3.7, 2.5, 2.5, S, p.roof, K.STEEL, 1, 24); profile(g, [[54.6, Z + 3.3], [57, Z + 3.3], [57.2, Z + 5.8], [56.4, Z + 5.8]], 2, S, lite); g.box(52.8, 0, d(53), 1.4, 6, 3, S, lite);
  for (const x of [68.8, 70.4, 72]) g.box(x, 0, d(x), 0.1, 19, 0.12, S, lite); g.box(73.2, 0.6, d(73) - 0.1, 3, 1.8, 1.6, S, ROOF); for (const k of [0, 1]) pipe(g, [75.6 + k, k ? 2 : -2, d(76)], [79, k ? 1.4 : -1.4, d(79) + 2.6], 0.14, S);
  // Gun house; at its after end the Trap Door aerial on its lowering mast.
  house(y, slab(80, 93, 3.1, 2.9, 0.8), d(86) - 0.6, Z + 3.7, { roof: ROOF, rail: 'none' }); g.cyl(88, 0, Z + 3.5, Z + 3.75, 2.2, 2.2, S, p.roof, K.STEEL, 1, 24); profile(g, [[92.6, Z + 1.6], [93.2, Z + 1.6], [95.4, Z + 5], [94.6, Z + 5]], 1.2, S, lite); tower4(y, [80, 81.2, 0.6], Z + 3.7, [80.2, 81, 0.4], Z + 7.2, 3, 0.09); y.fit('trapdoor', 80.6, 0, Z + 7.2, 0);
  // Twin-arm Vikhr launcher on its turntable, sheltered by two swept breakwaters.
  const lx = 101.5, lz = d(lx); g.cyl(lx, 0, lz - 0.2, lz + 0.35, 2, 2, S, p.roof, K.STEEL, 1, 22); g.cyl(lx, 0, lz + 0.3, lz + 2.4, 1.1, 1, S, S); g.box(lx - 0.2, 0, lz + 2.1, 1.5, 1.4, 1, S, lite); two((s) => { g.tube([lx - 2.6, s * 1.05, lz + 2.7], [lx + 2.8, s * 1.05, lz + 3.2], 0.2, 0.18, S, 7); g.box(lx, s * 0.8, lz + 2.4, 0.6, 0.5, 0.6, S); g.tube([lx - 2.9, s * 1.05, lz + 3.05], [lx + 2.2, s * 1.05, lz + 3.56], 0.27, 0.27, WHITE, 10); g.tube([lx + 2.2, s * 1.05, lz + 3.56], [lx + 3.1, s * 1.05, lz + 3.65], 0.27, 0.05, WHITE, 10); });
  two((s) => { const a: P2 = [96.6, s * 10], b: P2 = [102, s * 4.8], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); g.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d(99) - 0.3, l, 0.2, 1.5, S, lite, K.STEEL, Math.atan2(dy, dx)); g.box(124.4, s * 1.5, d(124) - 0.2, 4.4, 0.18, 1.2, S, lite, K.STEEL, -s * 0.75); });
  // Missile trolley rails round both sides of the deck and the loop at the launcher.
  two((s) => { tram(g, [[50, s * 12.4], [76, s * 11.6], [92, s * 9.6], [98, s * 5.4]], d); const q: P2[] = Array.from({ length: 10 }, (_, i): P2 => { const a = 2.4 - (2.4 * i) / 9; return [106 + Math.cos(a) * 5.6, s * Math.sin(a) * 5.6]; }); tram(g, [[98, s * 5.4], ...q], d); for (const x of [113.6, 115.6]) g.box(x, s * 1.9, d(x), 1.2, 0.7, 0.6, S, lite); });
  for (const x of [109.4, 121.8]) g.cyl(x, 0, d(x) - 0.3, d(x) + 0.1, 1.5, 1.5, S, p.roof, K.STEEL, 1, 18);
  // Long stores boom lying along the starboard edge.
  y.crane(56, -14, d(56), 1.3, 77, -12.2, d(77) + 1.4);
  // Ground tackle, bitts, whips along both edges, jack staff.
  y.anchors(116.8, 127, 2.6, 4.2, 0.75); g.box(130.2, 0, d(130), 4.2, 2.6, 0.3, S, WELL); two((s) => { for (const x of [83, 98, 112, 128]) { for (const q of [-0.5, 0.5]) g.cyl(x + q, s * (y.hb(x) - 0.9), d(x), d(x) + 0.7, 0.26, 0.26, DK, shade(S, 0.7), K.STEEL, 1, 9); } for (const x of [112.4, 120, 127.6]) whip(y, x, s * (y.hb(x) - 0.35), d(x), 12, s * 0.6); });
  g.tube([135.6, 0, d(135)], [135.6, 0, d(135) + 4], 0.07, 0.04, lite, 5);
}

/** The island, drawn on its own centre line and set out to starboard by the caller. */
function island(y: Yard, Z: number) {
  const g = y.g, p = y.p, S = p.steel, lite = shade(S, 1.08), z1 = Z + 5, z2 = Z + 7.3, z3 = Z + 10, z4 = Z + 14.5, block = (h: P2[], a: number, b: number, o: object = {}) => house(y, plan(h), a, b, { roof: ROOF, ports: false, ...o });
  // Deck level: gun platform aft, magazine of the after Shtorm, long main house, low step forward for a pair of Gatlings.
  block([[-32, 5], [-41.6, 5], [-45.8, 1.4], [-45.8, -4.8]].slice(0, 3) as P2[], Z, Z + 2.7); g.cyl(-42, -2.2, Z + 2.7, Z + 2.9, 2.4, 2.4, S, p.roof, K.STEEL, 1, 24);
  block([[-14, 5.6], [-32.6, 5.6], [-37.4, 2.6]], Z, z1); block([[-22.6, 3.6], [-31.6, 3.6], [-34.6, 2]], z1, Z + 6.4, { rail: 'none' }); g.cyl(-28, 0, Z + 6.4, Z + 6.7, 2.5, 2.5, S, p.roof, K.STEEL, 1, 26); g.box(-35.6, 0, z1, 1.8, 2.4, 1.5, S, ROOF);
  block([[41, 6], [-13, 6], [-15, 4.6]], Z, z1, { rail: 'none' }); row(y, 11, 16, 6, Z + 3.6, 1.6, 0.6, 0.6); row(y, 21, 36, 6, Z + 3.6, 2.4, 0.6, 0.6); row(y, 8, 36, 6, Z + 1.7, 2.8, 0.45, 0.45); block([[48.6, 2.2], [47.4, 4], [40, 5]], Z, z1); g.box(45, 0, z1, 0.6, 5, 0.9, S, lite);
  block([[40.6, 5.2], [38.6, 5.9], [-19, 5.9], [-23.6, 3.6]], z1, z2); row(y, -20, -12, 5.9, Z + 6.3, 1.5, 0.7, 0.6); row(y, 12, 19, 5.9, Z + 6.3, 1.7, 0.7, 0.6);
  // Flying control: a cabin with sloping wings that looks aft over the Shtorm.
  block([[-13, 5.2], [-19.4, 5.2], [-23, 3]], z2, z3, { rail: 'none' }); const fc = plan([[-15, 5.6], [-21, 5.6], [-24.8, 3]]); house(y, fc, z3, Z + 12.3, { ports: false, roof: ROOF }); around(fc, 1.15, (x, yy, q) => { if (Math.cos(q) < 0.3) g.box(x + Math.cos(q) * 0.03, yy + Math.sin(q) * 0.03, Z + 11, 0.09, 0.9, 0.8, GLASS, GLASS, K.GLASS, q); });
  profile(g, [[-15.4, z3], [-9, z3], [-9, z4], [-20.4, z4], [-20.4, Z + 12.2]], 4.4, S, ROOF, { top: 4 }); openRail(y, slab(-20, -9.4, 3.9, 3.9, 0.4), z4); g.cyl(-16.6, 0, z4, z4 + 0.6, 1.4, 1.2, S, p.roof); y.fit('headlight', -16.6, 0, z4 + 0.4, Math.PI); g.cyl(-23, 0, Z + 12.3, Z + 13, 0.8, 0.7, S, p.roof); y.fit('owlscreech', -23, 0, Z + 13, Math.PI);
  // Round flying-control cabin on the deck side and the Pop Groups, one each beam.
  g.cyl(-21.4, 6, z1, z2 + 0.4, 0.9, 1.4, S, null, K.STEEL, 1, 16); g.cyl(-21.4, 6, z2 + 0.4, Z + 9.6, 1.5, 1.5, S, ROOF, K.DECK, 1, 20); for (let i = 0; i < 8; i++) { const q = -0.6 + (i * 4.3) / 7; g.box(-21.4 + Math.cos(q) * 1.51, 6 + Math.sin(q) * 1.51, Z + 8.4, 0.08, 0.8, 0.8, GLASS, GLASS, K.GLASS, q); }
  g.prism(plan([[-7.4, 1.6], [-8.6, 2.2], [-11.4, 2.2], [-12.6, 1.6]], -6.6), z2, Z + 11, S, ROOF, K.DECK); y.fit('popgroup', -10, -6.8, Z + 11, -2.2); g.prism(plan([[34, 2.2], [27.4, 2.2]], 6.4), z2, z3 - 0.2, S, ROOF, K.DECK); y.fit('popgroup', 29.4, 6.8, z3 - 0.2, 0.8);

  // The great block. Uptake casing first: it leans aft over the flying control and its fore edge slopes down across the side.
  profile(g, [[-9.6, z2 - 0.1], [30.6, z2 - 0.1], [30.6, z4], [-9.6, z4]], 4.9, S, ROOF); profile(g, [[1, z4 - 0.1], [25.2, z4 - 0.1], [23.6, Z + 20], [1, Z + 20]], 4.1, S, ROOF, { top: 3.7 }); profile(g, [[-1, Z + 19.9], [20.2, Z + 19.9], [19.5, Z + 22], [-1, Z + 22]], 3.6, S, ROOF);
  profile(g, [[-9.8, z4 - 3.4], [5.4, z4 - 3.4], [4.6, z4], [2, Z + 20], [0.4, Z + 22.3], [-10.6, Z + 22.3], [-8.9, Z + 19.8]], 4.96, shade(S, 0.94), DK, { top: 4.3, kind: K.DARK }); const F = plan([[-0.8, 3.1], [-1.8, 3.8], [-8, 3.8], [-10.2, 1.8]]); g.prism(F, Z + 22.3, Z + 22.7, S, PIT, K.DARK); for (let i = 0; i < 4; i++) { const a = -9 + i * 2.6; g.box(a, 0, Z + 22.7, 0.2, 7, 0.16, DK, DK); } g.box(-5.4, 0, Z + 22.7, 9.4, 0.25, 0.2, DK, DK); profile(g, [[-4.4, Z + 22.2], [0.4, Z + 22.2], [-0.2, Z + 24.3], [-0.6, Z + 24.3]], 3.7, S, DK);
  two((s) => { for (let i = 0; i < 4; i++) louvre(y, -4.6 + i * 2.9, -2.2 + i * 2.9, z2 + 0.4, Z + 10.8, s * 4.99); g.box(-0.6, s * 5.2, Z + 11.3, 10, 0.6, 0.9, lite, lite); for (let i = 0; i < 4; i++) g.box(-6 + i * 2.1, s * 4.62, Z + 17.2, 1.5, 0.1, 0.6, shade(S, 0.72), S); g.tube([-9.9, s * 4.4, Z + 11.6], [-9.2, s * 4.1, Z + 19.6], 0.14, 0.14, S, 5); });
  openRail(y, slab(1, 19.2, 3.5, 3.5, 0.4), Z + 22); openRail(y, slab(20, 23.4, 3.6, 3.6, 0.4), Z + 20); openRail(y, slab(25.4, 30.2, 4.8, 4.8, 0.4), z4); row(y, 13, 24, 4.9, Z + 9, 2.4, 0.6, 0.6); two((s) => { ladder(y, 22, s * 4.3, z4, Z + 17, 1); platform(y, 27.4, s * 3.4, z4, 3, 2.4); g.cyl(27.4, s * 3.4, z4, z4 + 1.4, 0.4, 0.4, LINE, LINE, K.CANVAS, 1, 10); });
  // Four round jammer housings up each side on a boxed-out trunk.
  two((s) => { profile(g, [[9.2, z2], [11.4, z2], [11.4, Z + 21.8], [9.2, Z + 21.8]], 0.8, S, ROOF, { yy: s * 4.6 }); for (const z of [11, 13, 18, 20]) { shelf(y, 10.3, s * 5.2, s * 6.1, Z + z, 1.8); y.fit('sideglobe', 10.3, s * 5.5, Z + z, (s * Math.PI) / 2); } });

  // Forward: bridge with its wings, plotting bridge above, director block and forward Head Lights.
  const b1 = plan([[41.4, 2.6], [39.6, 5.2], [36.4, 6.3], [30, 6.3]]), b2 = plan([[36.4, 2], [35, 4], [32.4, 5], [30, 5]]); house(y, b1, z2, Z + 10.3, { ports: false, roof: ROOF }); glaze(y, b1, Z + 8.8, 31.4, 0.8, 1.15); g.prism(plan([[41.8, 2.6], [39.9, 5.5], [36.4, 6.7], [33, 6.7]]), Z + 10, Z + 10.16, S, lite); house(y, b2, Z + 10.3, z4, { ports: false, roof: ROOF }); glaze(y, b2, Z + 11.6, 30.6, 0.9, 1.1);
  g.cyl(31.2, 0, z4, z4 + 0.6, 1.4, 1.2, S, p.roof); y.fit('headlight', 31.2, 0, z4 + 0.4, 0); g.cyl(39, 0, Z + 10.3, Z + 11.2, 0.9, 0.8, S, p.roof); y.fit('owlscreech', 39, 0, Z + 11.2, 0); shelf(y, 36.4, -4.4, -6.2, Z + 12.9, 2); y.fit('basstilt', 35.6, -5.4, Z + 12.9, -0.7); two((s) => { y.light(37.6, s * 5.2, Z + 10.3); y.fit('rumtub', 26.4, s * 3.9, z4, s * 0.8); }); g.cyl(41.4, 5.6, z1, Z + 6.9, 0.9, 0.9, LINE, LINE, K.CANVAS, 1, 12); g.box(28.6, -6.2, Z + 8.8, 1.9, 1.9, 0.2, S, lite); g.cyl(28.6, -6.2, Z + 9, Z + 10.6, 0.8, 0.8, LINE, LINE, K.CANVAS, 1, 12);

  // Roof: Top Steer on a pillar, tall lattice with its spreading platform and the Top Knot ball, Top Sail forward.
  g.cyl(4, 0, Z + 22, Z + 25.4, 1.1, 0.7, DK, S, K.STEEL, 1, 16); platform(y, 4, 0, Z + 25.2, 2.2, 2.2); y.fit('topsteer', 4, 0, Z + 25.4, Math.PI); g.cyl(18, 0, Z + 22, Z + 25.8, 1.6, 0.9, DK, S, K.STEEL, 1, 18); y.fit('topsail', 18, 0, Z + 25.8, 0);
  const mx = 10.4, mz = Z + 33.2; p.steel = shade(S, 0.42); tower4(y, [mx - 2.7, mx + 2.7, 2.2], Z + 22, [mx - 1.2, mx + 1.2, 1.1], mz, 6, 0.24); p.steel = S; platform(y, mx, 0, mz, 10.4, 5); platform(y, mx - 0.4, 0, mz + 1.2, 8.6, 3); two((s) => { for (const k of [-1, 1]) { pipe(g, [mx + k * 4.8, s * 1.8, mz], [mx + k * 1.3, s * 1.1, mz - 2.6], 0.14, S); g.cyl(mx + k * 4.7, s * 2, mz + 0.1, mz + 1, 0.3, 0.25, LINE, LINE, K.CANVAS, 1, 10); g.box(mx + k * 1.6, s * 1, mz, 0.2, 0.2, 1.2, S, S); } y.fit('bellseries', mx + 2.6, s * 2, mz + 0.2, (s * Math.PI) / 2);
    g.tube([mx, s * 1.2, mz - 3], [mx, s * 7.6, mz - 2.6], 0.16, 0.12, S, 6); for (const q of [4.6, 6, 7.4]) g.cyl(mx, s * q, mz - 2.8, mz - 1.4, 0.2, 0.16, LINE); pipe(g, [mx, s * 6.6, mz - 2.6], [mx, s * 1.2, mz - 0.3], 0.07, S, 4); });
  y.fit('palmfrond', mx + 3.6, 0, mz + 1.4, 0); g.cyl(mx, 0, mz + 1.2, mz + 1.8, 0.9, 0.8, S, S, K.STEEL, 1, 16); y.fit('topknot', mx, 0, mz + 1.8, 0); g.tube([mx - 4.4, 0, mz + 1.2], [mx - 5.6, 0, mz + 5], 0.11, 0.05, S, 5); y.flag('USSR', mx - 4.8, mz + 2.6, 2.4);
  // Long signal yard across the uptakes, whips, decoy launchers, rafts, ladders and pipes.
  tower4(y, [-3.6, -2.4, 0.5], Z + 22.6, [-3.3, -2.7, 0.3], Z + 25.6, 3, 0.09); g.tube([-3, -10, Z + 25], [-3, 10, Z + 25], 0.16, 0.16, S, 6); two((s) => { pipe(g, [-3, s * 9, Z + 25], [-3, s * 3.6, Z + 22.8], 0.08, S, 4); for (const q of [5.6, 7.4, 9.2]) g.cyl(-3, s * q, Z + 25, Z + 26.2, 0.16, 0.16, LINE); });
  two((s) => { for (const [x, yy, z, h] of [[-13, 3.6, z4, 6.4], [-21.4, 3, Z + 12.3, 7], [25.6, 4.4, z4, 8.4], [35.8, 3.6, z4, 4.6], [44, 3.8, z1, 11.4]]) whip(y, x, s * yy, z, h, s * 0.4); y.fit('pk2', -20.6, s * 4.4, z1 + 2.3, (s * Math.PI) / 2); cans(y, -31, s * 5.95, Z + 2.4, 5); cans(y, 23, s * 6.35, Z, 5); ladder(y, 34, s * 6.3, Z, Z + 2.7); ladder(y, -12, s * 6.3, Z, Z + 2.7, -1); });
}
