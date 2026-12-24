/** Project 1143 Kiev, from the side elevation and deck plan: cruiser forecastle, flight deck slewed out to port, island to starboard. */
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DECKS } from '../sim/deck.ts';
import { PAINT } from './mounts.ts';
import { circle, line } from './hulls_mod.ts';
import { GLASS, around, house, ladder, openRail, pipe, platform, sym } from './fittings.ts';
import { cans, glaze, slab, tower4 } from './hulls_escort.ts';
import { BOOT, DK, RED, WHITE, two } from './kit.ts';
import { DECK, GREEN, PIT, ROOF, SIDE, WELL, anchor, hullNo, louvre, patch, plan, pocket, ports, profile, row, shelf, skinAt, strake, tram, whip } from './soviet_kit.ts';
import { Yard } from './yard.ts';

const FL = 1.5, YELLOW = hex(0xd8c640), LINE = hex(0xd4d6d0);
export function kiev(c: ShipClass) {
  const y = new Yard(c, PAINT.ussr, DECK, K.DECK), g = y.g, p = y.p, S = p.steel, lite = shade(S, 1.1), sp = DECKS.kiev, Z = sp.z, wall = sp.walls![0];
  y.stem = 1.15; y.hull(SIDE, BOOT, RED, 0.4, 13.6, 2.4, FL, [2.4, 4.9]); y.rails(62, 134, 2.4);
  strake(y, [[-132, 6.4], [52, 6.4], [90, 8.6], [128, 13.4]], FL, true, 0.12); strake(y, [[-108, 10.4], [52, 10.4]], FL, true, 0.07); ports(y, -70, 60, 9.1, FL, 2.7); ports(y, 58, 104, 7.7, FL, 2.7, true); anchor(y, 124, 10.6, FL, true, 1.5);

  // ---- Flight deck: slab over the hull, sides sloping out to the overhang ----
  const edge = sp.edge as P2[]; g.prism(edge, Z - 1, Z, shade(SIDE, 0.98), DECK, K.DECK);
  // Port overhang: plating from the ship's side up to the deck edge, closed at both ends.
  { const xs = [-106, -90, -70, -50, -30, -10, 10, 28, 40, 47.6], port = (x: number) => 23.6 + (x + 100) * 0.05, lo = (x: number): V3 => [x, y.hb(x) - 0.1, x < -96 ? 10.6 : x > 30 ? 8 + (x - 30) * 0.22 : 7.6], up = (x: number): V3 => [x + (x > 40 ? 0.4 : 0), x < -100 ? 23.4 : port(x), Z - 1], mid = (x: number): V3 => { const a = lo(x), b = up(x); return [x, a[1] + (b[1] - a[1]) * 0.86, Z - 2.7]; };
    for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1]; g.quad(lo(a), mid(a), mid(b), lo(b), shade(SIDE, 0.9), K.HULL); g.quad(mid(a), up(a), up(b), mid(b), SIDE, K.HULL); }
    for (const [x, k] of [[xs[0], 1], [xs[xs.length - 1], -1]] as const) { const a = lo(x), m = mid(x), u = up(x), i: V3 = [x, a[1] - 0.6, Z - 1]; if (k > 0) { g.quad(a, i, u, m, SIDE, K.HULL); } else g.quad(m, u, i, a, SIDE, K.HULL); }
    for (let x = -86; x < 44; x += 11.4) { const a = lo(x), m = mid(x); g.tube([x, a[1] + 0.1, a[2] - 0.6], [x, m[1], m[2] - 0.1], 0.2, 0.16, shade(SIDE, 0.8), 5); } }
  // Starboard edge: the hull's own side carried up to the deck.
  { const xs = [-108, -90, -70, -41, -10, 20, 46, 56], w = (x: number) => (x < -41 ? 16.4 + (x + 110.6) * 0.0172 : 17.6 - (x + 41) * 0.0247); for (let i = 0; i < xs.length - 1; i++) { const q = (x: number, k: number): V3 => (k ? [x, -w(x), Z - 1] : [x, -(y.hb(x) - 0.05), 9.8]); g.quad(q(xs[i + 1], 0), q(xs[i + 1], 1), q(xs[i], 1), q(xs[i], 0), SIDE, K.HULL); } }
  // Quarters: the deck is cut away on both sides over sunken gun platforms.
  const qz = 9.2, core: P2[] = [[-136, -8.4], [-116, -9.6], [-107, -15.6], [-107, 16], [-116, 17.4], [-136, 14.4]]; g.prism(core, qz - 1.2, Z - 0.9, SIDE, DECK, K.DECK, undefined, K.HULL);
  for (const [s, o] of [[1, [[-135.6, 14], [-135.4, 20.6], [-118, 21.9], [-111.4, 23.6], [-107, 23.2], [-107, 15.6], [-116, 17]]], [-1, [[-135.6, -8], [-135.4, -13.4], [-116, -16.6], [-107, -16.6], [-107, -15], [-116, -9.2]]]] as [number, P2[]][]) {
    g.prism(o, qz - 1, qz, SIDE, WELL, K.DECK); const e = o.slice(0, s > 0 ? 5 : 4); for (let i = 0; i < e.length - 1; i++) { const a = e[i], b = e[i + 1], h = 1.15, A: V3[] = [[a[0], a[1], qz], [b[0], b[1], qz], [b[0], b[1], qz + h], [a[0], a[1], qz + h]]; if (s > 0) A.reverse(); g.quad(A[0], A[1], A[2], A[3], SIDE, K.STEEL); }
    // Corbelled plating under the platform.
    for (let x = -134; x < -108; x += 5) { const w = Math.abs(o[1][1]) - 1.4, a = skinAt(y, x, 5.6, s, FL); pipe(g, [x, a[1], 5.6], [x, s * w, qz - 1], 0.22, shade(SIDE, 0.85)); }
    const n = o.length; for (let i = 0; i < n; i++) { const a = o[i], b = o[(i + 1) % n], under = (q: P2): V3 => { const m = skinAt(y, q[0], 6.2, s, FL); return [q[0], Math.abs(q[1]) < Math.abs(m[1]) ? q[1] : m[1], 6.2]; }; if (i < n - 2) { const Q: V3[] = [under(a), under(b), [b[0], b[1], qz - 1], [a[0], a[1], qz - 1]]; if (s > 0) Q.reverse(); g.quad(Q[0], Q[1], Q[2], Q[3], shade(SIDE, 0.92), K.HULL); } }
  }
  // Transom: door of the towed sonar, mooring ports.
  { const P = (yy: number, z: number, o = 0.08): V3 => [-136.5 + 2.4 * (1 - z / 9.2) - o, yy, z], pane = (a: number, b: number, z0: number, z1: number, col: V3, o: number, k: number = K.STEEL) => g.quad(P(b, z0, o), P(a, z0, o), P(a, z1, o), P(b, z1, o), col, k); pane(-4.8, 4.8, 1.8, 8.4, shade(SIDE, 0.72), 0.06); for (let i = 0; i < 5; i++) pane(-4.8, 4.8, 2.6 + i * 1.3, 2.75 + i * 1.3, DK, 0.09, K.DARK); two((s) => { pane(s * 5 - 0.25, s * 5 + 0.25, 1.6, 8.7, lite, 0.14); pane(s * 7.6 - 0.9, s * 7.6 + 0.9, 6.4, 7.6, DK, 0.08, K.DARK); }); }

  // ---- Deck edge walkways with their rows of raft canisters ----
  const walk = (x0: number, x1: number, f: (x: number) => number, s: number, w: number) => { const q: P2[] = [[x0, f(x0) - s * 0.3], [x1, f(x1) - s * 0.3], [x1, f(x1) + s * w], [x0, f(x0) + s * w]]; g.prism(q, Z - 1.5, Z - 1.25, S, WELL, K.DECK); openRail(y, [q[3], q[2]], Z - 1.25, 0); for (let x = x0 + 2; x < x1 - 7; x += 9.6) { const yy = f(x) + s * w * 0.62; for (let i = 0; i < 5; i++) { g.tube([x + i * 1.25, yy + s * 0.05, Z - 0.75], [x + i * 1.25 + 1, yy + s * 0.05, Z - 0.75], 0.42, 0.42, LINE, 8); } g.box(x + 2.9, yy, Z - 1.25, 6.2, 0.5, 0.2, S); } for (let x = x0 + 4; x < x1; x += 8) pipe(g, [x, f(x), Z - 3], [x, f(x) + s * w * 0.9, Z - 1.5], 0.1, S, 5); };
  const pe = (x: number) => 23.6 + (x + 100) * 0.05, se = (x: number) => (x < -41 ? -16.4 - (x + 110.6) * 0.0172 : -17.6 + (x + 41) * 0.0247); walk(-81, 32, pe, 1, 1.7); walk(-108, 55, se, -1, 1.5);
  for (const x of [35, 40, 44.6]) { g.tube([x, pe(x) - 0.2, Z - 0.6], [x, pe(x) + 1.7, Z - 0.6], 0.22, 0.22, S, 7); g.cyl(x, pe(x) + 1.6, Z - 1.2, Z - 0.1, 0.5, 0.5, LINE, LINE, K.CANVAS, 1, 10); }

  // ---- Paint on the deck ----
  const pad = sp.pads!, a0 = pad[pad.length - 1], T = Math.tan(a0.r), mid = (x: number) => a0.y + (x - a0.x) * T, zp = Z + 0.012, G: P2[] = [[-135.8, -8.4], [-116, -9.6], [-110.4, -16.2], [-82.3, -16.7], [-82.3, mid(-82.3) - 19], [-69.6, mid(-69.6) - 10.4], [50, mid(50) - 10.4], [50.4, 18.4], [47.8, 30.6], [-100, 23.4], [-110.5, 23.4], [-116, 17.8], [-135.8, 14.4]];
  g.prism(G, Z - 0.02, zp, GREEN, GREEN, K.DECK); const strip = (x0: number, x1: number, o: number, w: number, col: V3, on = 0, off = 0) => { const step = on ? on + off : x1 - x0; for (let x = x0; x < x1; x += step) { const e = Math.min(x1, x + (on || step)); line(g, [x, mid(x) + o], [e, mid(e) + o], zp + 0.012, w, col); } };
  strip(-109, 49, 8.7, 0.5, LINE); strip(-134, 49, -8.7, 0.9, LINE); strip(-133, 49, -9.9, 1.1, YELLOW); strip(-134, 50, 0, 0.45, LINE, 5, 1.6); for (const x of [-124, -100, -76, -52, -28, -4, 20]) { circle(g, x, mid(x), zp + 0.013, 4.6, 0.35, LINE); circle(g, x, mid(x), zp + 0.013, 1.3, 0.3, LINE); line(g, [x + 12 - T * 8.5, mid(x + 12) + 8.5], [x + 12 + T * 8.5, mid(x + 12) - 8.5], zp + 0.012, 0.4, LINE); }
  for (const x of [-121, -112, -103, -94]) line(g, [x, mid(x) - 10.8], [x - 4.4, mid(x) - 20], zp + 0.012, 0.25, LINE);
  tram(g, [[-134, -7], [-80, -12.2], [-40, -13.4], [40, -13.2], [60, -12.4]], () => zp); for (const l of sp.lifts) { g.box(l.x, l.y, Z + 0.016, l.l, l.w, 0.012, DK, shade(DECK, 0.35)); g.box(l.x, l.y, Z + 0.02, l.l - 0.3, l.w - 0.3, 0.014, S, l.y > 0 ? shade(GREEN, 0.9) : shade(DECK, 0.92), K.DECK); }
  g.box(44.5, 7.2, Z + 0.01, 7, 7.2, 0.03, DK, shade(DECK, 0.35)); g.box(44.5, 7.2, Z + 0.02, 6.7, 6.9, 0.03, S, shade(DECK, 0.92), K.DECK);

  forecastle(y, Z); y.offset(wall.y, () => island(y, Z));
  // Along the starboard side of the island: launcher ring, boats and their crane, whip aerials folding outboard.
  g.cyl(-39, -14.6, Z - 0.4, Z + 0.3, 2.4, 2.4, S, p.roof, K.STEEL, 1, 24); y.crane(-33, -14.8, Z, 2.2, -14, -14.6, Z + 3); y.boat(2, -14.8, Z + 0.35, 9.6, 2.6); y.boat(21, -14.6, Z + 0.35, 9.6, 2.6); for (const x of [-60, -31.4, -20, 12, 30]) whip(y, x, -17, Z - 0.3, 13, -0.5);
  pocket(y, -107.4, -93, 3.4, 9.6, -1, FL, 12); pocket(y, -91.4, -77, 3.4, 9.6, -1, FL, 12); for (const x of [21, -34]) { patch(y, x - 5, x + 5, 4, 5.9, -1, FL, shade(SIDE, 0.6)); patch(y, x - 5, x + 5, 4, 5.9, 1, FL, shade(SIDE, 0.6)); } patch(y, 66.5, 76, 1.9, 2.8, -1, FL, shade(SIDE, 0.55)); patch(y, 66.5, 76, 1.9, 2.8, 1, FL, shade(SIDE, 0.55));
  hullNo(y, '075', 97, 6, 2.8, FL, true);
  // Bass Tilts standing with their guns on the three outboard platforms.
  y.fit('basstilt', -123, 19.2, qz + 0.6, 2.2); y.fit('basstilt', -122.4, -13, qz + 0.6, -2.2); g.cyl(54, 21, Z - 1.4, Z - 0.8, 0.8, 0.8, S, p.roof); y.fit('basstilt', 54, 21, Z - 0.8, 0.8); g.cyl(-123, 19.2, qz, qz + 0.6, 0.8, 0.8, S, p.roof); g.cyl(-122.4, -13, qz, qz + 0.6, 0.8, 0.8, S, p.roof);
  return y;
}

/** Everything ahead of the flight deck: four pairs of Bazalt tubes, the Shtorm and Vikhr launchers, the forward 76 mm, and the rocket launchers in line on the bow. */
function forecastle(y: Yard, Z: number) {
  const g = y.g, p = y.p, S = p.steel, lite = shade(S, 1.1), d = (x: number) => y.z(x);
  // Stepped front of the flight deck, blast fence and ladders.
  two((s) => ladder(y, 63.4, s * 6 - 1, d(63), Z, -1)); for (let i = 1; i < 6; i++) g.box(60.9, -6 + i * 1.9, Z, 0.16, 1.5, 1.3, S, lite);
  // Port sponson for two gun mounts and the retractable Osa launcher beside them.
  { const o: P2[] = [[50, 17], [50.4, 23.6], [60, 22.8], [61.6, 20.6], [67.4, 18.6], [67.8, 14.6], [58, 15]], z = Z - 1.4; g.prism(o, z - 0.9, z, SIDE, WELL, K.DECK); openRail(y, [[50.6, 23.4], [60, 22.7], [61.6, 20.5], [67.3, 18.5]], z, 0); for (let i = 1; i < 5; i++) { const a = o[i], b = o[i + 1], u = (q: P2): V3 => { const m = skinAt(y, q[0], 8.4, 1, FL); return [q[0], Math.min(q[1], m[1]), 8.4]; }; g.quad([a[0], a[1], z - 0.9], [b[0], b[1], z - 0.9], u(b), u(a), shade(SIDE, 0.92), K.HULL); } g.quad([50, 17, 9], [50.4, 23.6, z - 0.9], [50.4, 23.6, z], [50, 17, z], SIDE, K.HULL); }
  g.cyl(58.2, 13.2, d(58) - 0.2, d(58) + 0.6, 2.4, 2.4, S, p.roof, K.STEEL, 1, 24);
  // Launcher house with its reload hatches, then the blast screens across the deck.
  house(y, slab(60.8, 71.4, 4.5, 4.2, 0.8), d(66) - 0.4, d(66) + 2.4, { roof: ROOF, rail: 'none' }); g.box(74.2, 0, d(74), 5.6, 1.6, 0.35, S, WELL); for (const [x, h] of [[74.4, 1.1], [77.6, 1.5], [80.6, 1.1]]) { g.box(x, 0, d(x) - 0.1, 0.22, 17, h, S, lite); for (let i = -3; i <= 3; i++) g.box(x - 0.45, i * 2.5, d(x), 0.75, 0.14, h * 0.8, S); }
  // Gun house; behind it the Trap Door guidance aerial on its lowering mast.
  house(y, slab(86, 99.6, 3, 2.7, 0.8), d(93) - 0.5, d(93) + 2.6, { roof: ROOF, rail: 'none' }); g.box(84.4, 0, d(84) - 0.1, 2.6, 3, 1.8, S, ROOF); g.tube([84.4, 0, d(84) + 1.7], [84.4, 0, d(84) + 5.4], 0.6, 0.45, S, 10); y.fit('trapdoor', 84.4, 0, d(84) + 5.4, 0); g.tube([88.4, 0, d(88) + 2.4], [88.4, 0, d(88) + 9.4], 0.14, 0.07, S, 5);
  // Twin-arm Vikhr launcher on its turntable, sheltered by two swept breakwaters.
  const lx = 105, lz = d(105); g.cyl(lx, 0, lz - 0.2, lz + 0.35, 2, 2, S, p.roof, K.STEEL, 1, 22); g.cyl(lx, 0, lz + 0.3, lz + 1.6, 0.75, 0.65, S, S); g.box(lx - 0.2, 0, lz + 1.3, 1.5, 1.4, 1, S, lite); two((s) => { g.tube([lx - 2.2, s * 1.05, lz + 1.9], [lx + 2.6, s * 1.05, lz + 2.5], 0.2, 0.18, S, 7); g.box(lx, s * 0.8, lz + 1.6, 0.6, 0.5, 0.6, S); g.tube([lx - 2.6, s * 1.05, lz + 2.25], [lx + 2.2, s * 1.05, lz + 2.86], 0.27, 0.27, WHITE, 10); g.tube([lx + 2.2, s * 1.05, lz + 2.86], [lx + 3.1, s * 1.05, lz + 2.97], 0.27, 0.05, WHITE, 10); });
  two((s) => { const a: P2 = [99.2, s * 9.4], b: P2 = [105.6, s * 4.2], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n: P2 = [(-dy / l) * 0.2, (dx / l) * 0.2]; g.prism([a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], d(103) - 0.4, d(103) + 1.4, S, lite); const e: P2 = [120.6, s * 2.7], f: P2 = [124.6, 0]; g.prism([e, f, [f[0] - 0.35, f[1]], [e[0] - 0.3, e[1]]], d(122) - 0.3, d(122) + 1.2, S, lite); });
  // Missile trolley rails round both sides of the deck and the loop at the launcher.
  two((s) => { tram(g, [[60, s * 11.8], [80, s * 11.4], [95, s * 9.4], [101, s * 5.2]], d); const q: P2[] = Array.from({ length: 10 }, (_, i): P2 => { const a = 2.4 - (2.4 * i) / 9; return [109 + Math.cos(a) * 5.4, s * Math.sin(a) * 5.4]; }); tram(g, [[101, s * 5.2], ...q], d); for (const x of [107, 109.4]) g.box(x, s * 4, d(x), 1.6, 0.9, 0.2, S, WELL); });
  for (const x of [112.4, 122.4]) g.cyl(x, 0, d(x) - 0.3, d(x) + 0.1, 1.5, 1.5, S, p.roof, K.STEEL, 1, 18);
  // Ground tackle, bitts, whips along both edges, jack staff.
  y.anchors(117.6, 127, 2.6, 4.2, 0.75); g.box(130.2, 0, d(130), 4.2, 2.6, 0.3, S, WELL); two((s) => { for (const x of [83, 98, 112, 128]) { for (const q of [-0.5, 0.5]) g.cyl(x + q, s * (y.hb(x) - 0.9), d(x), d(x) + 0.7, 0.26, 0.26, DK, shade(S, 0.7), K.STEEL, 1, 9); } for (const x of [113, 120, 127.6, 133]) whip(y, x, s * (y.hb(x) - 0.35), d(x), 15.5, s * 0.6); });
  g.tube([135.6, 0, d(135)], [135.6, 0, d(135) + 4], 0.07, 0.04, lite, 5); y.breakwater(83.4, 3, 0.5);
}

/** The island, drawn on its own centre line and set out to starboard by the caller. */
function island(y: Yard, Z: number) {
  const g = y.g, p = y.p, S = p.steel, lite = shade(S, 1.1), a = Z + 5.2, B = Z + 9;
  // Base: gun platform aft, long two-deck house, low step forward for a pair of Gatlings.
  house(y, plan([[-34, 4.4], [-39, 4.4], [-43.8, 2]]), Z, Z + 1.7, { roof: ROOF, ports: false }); g.cyl(-39.5, 0, Z + 1.7, Z + 1.9, 2.4, 2.4, S, p.roof, K.STEEL, 1, 24);
  house(y, slab(-35, 47.6, 4.9, 4.7, 1), Z, Z + 2.7, { rail: 'none' }); house(y, slab(-34.4, 46.8, 4.6, 4.4, 1), Z + 2.7, a, { roof: ROOF }); house(y, plan([[54.4, 2.4], [52.8, 3.9], [46.4, 4.2]]), Z, Z + 3.3, { roof: ROOF, rail: 'none' }); g.box(-31.2, 0, a, 2.4, 4.4, 0.9, S, ROOF);
  // Shtorm launcher on its magazine; rounded flying control cabin on the deck side.
  g.cyl(-25.5, 0, a, a + 0.5, 2.6, 2.6, S, p.roof, K.STEEL, 1, 26); g.box(-20.4, 0, a, 2.2, 5, 1.1, S, ROOF); g.cyl(-14.8, 3.1, Z + 4.4, a + 0.4, 1.5, 1.5, S, null, K.STEEL, 1.7, 18); g.cyl(-14.8, 3.1, a + 0.4, a + 3.9, 2.55, 2.55, S, ROOF, K.DECK, 1, 22); for (let i = 0; i < 9; i++) { const q = -0.5 + (i * 4.2) / 8; g.box(-14.8 + Math.cos(q) * 2.56, 3.1 + Math.sin(q) * 2.56, a + 2.2, 0.08, 0.95, 1, GLASS, GLASS, K.GLASS, q); }
  // After control block, its own windows looking aft, Head Lights on top.
  const f1 = slab(-18.8, -2.6, 4.2, 4.5, 1); house(y, f1, a, B - 0.2, { ports: false, roof: ROOF }); around(f1, 1.25, (x, yy, q) => { if (Math.cos(q) < 0.3 && x < -8) g.box(x + Math.cos(q) * 0.03, yy + Math.sin(q) * 0.03, a + 2.1, 0.09, 0.95, 0.85, GLASS, GLASS, K.GLASS, q); });
  house(y, slab(-13, -2.6, 3.3, 3.6, 0.8), B - 0.2, Z + 12.7, { lean: 0.2, roof: ROOF }); y.fit('headlight', -9.4, 0, Z + 12.7, Math.PI); g.cyl(-16.4, 0, B - 0.2, B + 0.7, 0.9, 0.8, S, p.roof); y.fit('owlscreech', -16.4, 0, B + 0.7, Math.PI);
  // Pop Groups on brackets, one each beam, each looking over its own launcher.
  shelf(y, -4.4, -4.2, -6.2, B, 3.4); y.fit('popgroup', -4.4, -4.9, B, -2.2); shelf(y, 34, 4.2, 7.6, B, 3.6); y.fit('popgroup', 34, 5.9, B, 0.8); pipe(g, [34.4, 5.8, B - 0.2], [34.4, 4.4, a], 0.2, S); pipe(g, [-4.4, -5.8, B - 0.2], [-4.4, -4.4, a], 0.2, S);

  // The great slab: a broad lower part, the narrower upper part raked at the front, and the uptake casing standing proud of it aft.
  house(y, slab(-3, 34.6, 4.5, 4.3, 0.8), a, Z + 10.6, { rail: 'none', ports: false, roof: ROOF }); profile(g, [[-3.4, Z + 10.4], [35, Z + 10.4], [30.8, Z + 20.2], [-3.4, Z + 20.2]], 3.55, S, ROOF, { top: 3.2 });
  const Q: P2[] = [[-4.2, Z + 9.6], [13.2, Z + 9.6], [7.4, Z + 21.4], [-4.9, Z + 20.4]]; profile(g, Q, 3.95, S, DK, { top: 3.5, kind: K.DARK }); profile(g, [[-4.9, Z + 20.3], [7.5, Z + 21.3], [7, Z + 22.4], [-5.5, Z + 21]], 3.62, DK, PIT, { kind: K.DARK }); for (let i = 0; i < 4; i++) { const x = -3.4 + i * 3, z = Z + 21.15 + i * 0.34; g.cyl(x, 0, z - 0.4, z + 0.5, 1.25, 2.6, DK, PIT, K.DARK, 0.96, 18); } g.box(-7, 0, Z + 21, 2.6, 0.3, 0.3, S); g.box(-6, 0, Z + 20.7, 1.6, 6.4, 0.3, DK);
  two((s) => { louvre(y, 0.4, 14.4, a + 0.4, Z + 10.2, s * 4.56); louvre(y, 9.8, 14.4, Z + 3, a - 0.2, s * 4.66); for (let i = 0; i < 6; i++) g.box(-1.4 + i * 1.5, s * 3.68, Z + 16.4, 1.1, 0.12, 0.8, DK, DK, K.DARK); g.tube([-4, s * 3.6, Z + 12.6], [-4, s * 3.4, Z + 20.6], 0.16, 0.16, S, 5); });
  row(y, 22, 29, 3.45, Z + 13.2, 1.5); row(y, 16, 31, 4.4, Z + 8.2, 1.5, 0.5, 0.5); openRail(y, slab(8, 30.4, 3.1, 3.1, 0.5), Z + 20.2);
  two((s) => { ladder(y, 26, s * 4.2, Z + 10.6, Z + 14, 1); shelf(y, 25.4, s * 3.5, s * 5, Z + 14.8, 6.4); g.box(25.4, s * 4.2, Z + 14.8, 3.2, 1, 1, S, lite); platform(y, 32.4, s * 2.7, Z + 14.8, 2.4, 3); });
  // Four round jammer housings up each side on a boxed-out trunk.
  two((s) => { profile(g, [[16.3, Z + 8.4], [18.7, Z + 8.4], [18.7, Z + 20], [16.3, Z + 20]], 0.7, S, ROOF, { yy: s * 3.9 }); for (const z of [8.6, 11.8, 14.9, 18]) { shelf(y, 17.5, s * 4.5, s * 5.5, Z + z, 1.8); y.fit('sideglobe', 17.5, s * 4.9, Z + z, (s * Math.PI) / 2); } });

  // Forward: bridge with two rows of windows, director block above it.
  const b1 = plan([[48.6, 2.4], [46.8, 4.3], [42.6, 4.9], [32, 4.9]]), b2 = plan([[47.6, 2.1], [45.9, 3.9], [41.8, 4.5], [32, 4.5]]); house(y, b1, a, a + 2.1, { rail: 'none', ports: false }); house(y, b2, a + 2.1, B + 0.4, { ports: false, roof: ROOF }); glaze(y, b1, a + 0.9, 33, 0.85, 1.15); glaze(y, b2, a + 2.9, 33, 0.95, 1.15); g.prism(plan([[48.3, 2.4], [46.5, 4.3], [42, 5.1], [38, 5.1]]), a + 4, a + 4.14, S, lite);
  house(y, plan([[43.2, 2], [42, 3.4], [31.6, 3.6]]), B + 0.4, Z + 13, { lean: 0.2, ports: false, roof: ROOF }); y.fit('headlight', 37.2, 0, Z + 13, 0); g.cyl(45.2, 0, B + 0.4, B + 1.3, 0.9, 0.8, S, p.roof); y.fit('owlscreech', 45.2, 0, B + 1.3, 0); g.cyl(41, -3.7, B + 0.3, B + 2.3, 0.75, 0.68, S, p.roof); y.fit('basstilt', 41, -3.7, B + 2.3, -0.7); two((s) => { y.light(43.6, s * 3.2, B + 0.4); y.fit('rumtub', 31.4, s * 2.4, Z + 13, s * 0.8); });

  // Roof: Top Steer on a pillar, tall lattice with its spreading platform and the Top Knot ball, Top Sail forward.
  g.cyl(13, 0, Z + 20.2, Z + 23.8, 1.1, 0.7, S, S, K.STEEL, 1, 16); platform(y, 13, 0, Z + 23.4, 2.6, 2.6); y.fit('topsteer', 13, 0, Z + 23.8, Math.PI); g.cyl(27.2, 0, Z + 20.2, Z + 25.2, 1.5, 0.8, S, S, K.STEEL, 1, 18); two((s) => pipe(g, [30, s * 2, Z + 20.2], [27.4, s * 0.4, Z + 24], 0.14, S)); y.fit('topsail', 27.2, 0, Z + 25.2, 0);
  const mx = 18.2, mz = Z + 32; tower4(y, [mx - 3.2, mx + 3.2, 2.4], Z + 20.2, [mx - 1.6, mx + 1.6, 1.4], mz, 6, 0.24); platform(y, mx - 0.95, 0, mz, 10.5, 6.4); two((s) => { for (const k of [-1, 1]) { pipe(g, [mx + (k > 0 ? 3.9 : -5.6), s * 2.8, mz], [mx + k * 1.9, s * 1.6, mz - 4.4], 0.16, S); g.cyl(mx + (k > 0 ? 3.8 : -5.2), s * 2.4, mz + 0.1, mz + 1.3, 0.35, 0.3, LINE, LINE, K.CANVAS, 1, 10); } y.fit('palmfrond', mx + (s > 0 ? 2.4 : -4.6), 0, mz + 0.9, s > 0 ? 0 : Math.PI); g.cyl(mx + (s > 0 ? 2.4 : -4.6), 0, mz, mz + 0.9, 0.3, 0.25, S, S); y.fit('bellseries', mx, s * 2.6, mz + 0.2, (s * Math.PI) / 2);
    g.tube([mx, s * 1.6, mz - 5], [mx, s * 8, mz - 4.6], 0.17, 0.12, S, 6); for (const q of [4.6, 6.2, 7.8]) g.cyl(mx, s * q, mz - 4.8, mz - 3.2, 0.2, 0.16, LINE); pipe(g, [mx, s * 7, mz - 4.6], [mx, s * 1.7, mz - 1.4], 0.07, S, 4); });
  g.cyl(mx, 0, mz + 0.1, mz + 2.4, 1, 0.8, S, S, K.STEEL, 1, 16); y.fit('topknot', mx, 0, mz + 2.4, 0); g.tube([mx - 2.8, 0, mz], [mx - 2.8, 0, mz + 9.4], 0.13, 0.05, S, 5);
  y.flag('USSR', mx - 2.8, mz + 6, 2.6);
  // Long signal yard across the uptakes, whips, decoy launchers, rafts, ladders and pipes.
  g.tube([4, -9.6, Z + 15], [4, 9.6, Z + 15], 0.16, 0.16, S, 6); two((s) => { pipe(g, [4, s * 9, Z + 15], [4, s * 3.8, Z + 18.6], 0.06, S, 4); pipe(g, [4, s * 6.6, Z + 15], [4, s * 4, Z + 12.6], 0.08, S, 4); for (const q of [5.6, 7.4, 9.2]) g.cyl(4, s * q, Z + 14, Z + 15, 0.18, 0.18, LINE); });
  two((s) => { for (const [x, z, h] of [[-12, Z + 12.7, 12], [-3.8, Z + 21, 7], [33.6, Z + 13, 13], [-18, B - 0.2, 10], [46.4, a, 12]]) whip(y, x, s * (x === 46.4 ? 4.2 : x < -10 ? 2.9 : 3), z, h, s * 0.4); y.fit('pk2', -29.2, s * 3.2, a, (s * Math.PI) / 2); cans(y, 20, s * 4.1, a, 0); cans(y, -33, s * 5.35, Z, 4); cans(y, 26, s * 5.35, Z, 5); ladder(y, 40, s * 5.2, Z, Z + 2.7); ladder(y, -20, s * 5.2, Z, Z + 2.7, -1); });
}
