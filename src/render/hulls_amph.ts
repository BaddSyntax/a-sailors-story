import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { AMPH, CRAFT } from '../sim/landing.ts';
import { DECKS, overSide } from '../sim/deck.ts';
import { gapped } from './liftbay.ts';
import { PAINT } from './mounts.ts';
import { circle, digits, lattice, line, pit, sideDigits, whip } from './hulls_mod.ts';
import { around, house, openRail, platform, sym } from './fittings.ts';
import { cans, doorsAft, glaze, rect, sideNo, slab, tower4 } from './hulls_escort.ts';
import { canisters, net } from './hulls_cw.ts';
import { BOOT, DK, RED, WHITE, finish, lay, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { Yard } from './yard.ts';
import { stand } from './kit_us.ts';

/* Landing ships, each laid out from its own side elevation and deck plan where one exists. */
const USN = hex(0x7d868b), USD = hex(0x4c5459), FD = hex(0x474d50), HAZE = hex(0x5b6a78), RN = hex(0x7d878c), RND = hex(0x4c5a55), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GRN = hex(0x3f5f49), PLA = hex(0x98a2a6), YEL = hex(0xc7a93d);
const mir = (h: P2[]): P2[] => [...h.map(([a, b]): P2 => [a, -b]), ...[...h].reverse()];
const dashes = (y: Yard, x0: number, x1: number, yy: number, z: number, w = 0.3, step = 7.2, col = WHITE) => { for (let x = x0; x < x1; x += step) line(y.g, [x, yy], [x + step * 0.5, yy], z, w, col); };
/** Square uptake with a black lip, louvres and round pipes inside. */
function stack(y: Yard, x: number, yy: number, z0: number, z1: number, l: number, w: number, n = 2, rake = 0) {
  const g = y.g, S = y.p.steel, m = z1 - 1.3; g.prism(quad(x, yy, l, w), z0, m, S, DK, K.STEEL, quad(x - rake, yy, l * 0.93, w * 0.9)); g.prism(quad(x - rake, yy, l * 0.96, w * 0.93), m, z1, DK, hex(0x0b0c0d), K.DARK); for (const f of [0.35, 0.68]) g.prism(quad(x - rake * f, yy, l * 1.0, w * 1.0), z0 + (m - z0) * f, z0 + (m - z0) * f + 0.18, S, shade(S, 1.1));
  for (let i = 0; i < n; i++) g.cyl(x - rake + (i - (n - 1) / 2) * ((l * 1.7) / n), yy, z1 - 0.3, z1 + 0.5, Math.min(0.85, w * 0.5), Math.min(0.85, w * 0.5), DK, hex(0x08080a), K.DARK, 1, 14); two((s) => { g.box(x - rake * 0.4, yy + s * w * 0.965, z0 + (m - z0) * 0.42, l * 1.2, 0.14, (m - z0) * 0.2, shade(S, 0.45), S, K.SLAT); }); g.tube([x + l * 0.96, yy, z0], [x - rake + l * 0.94, yy, z1 + 0.9], 0.14, 0.14, shade(S, 0.9), 6);
}
/** Closed gate in the transom: a ribbed panel between two guides. It lies inside the part that is cut away when the gate comes down. */
export function gate(y: Yard, rake: number, high = 0) {
  const d = AMPH[y.c.id].dock!, g = y.g, L = y.c.L, zd = y.z(-L * 0.4999), X = (z: number) => -L / 2 + rake * (1 - Math.max(0, z) / zd) - 0.06, z0 = d.z, z1 = d.top - 0.1, w = d.half - 0.15, S = y.p.steel, q = (yy: number, z: number, o = 0): V3 => [X(z) - o, yy, z];
  g.quad(q(w, z0, 0.12), q(w, z1, 0.12), q(-w, z1, 0.12), q(-w, z0, 0.12), shade(S, 0.8), K.STEEL); for (let i = 0; i <= 8; i++) { const yy = -w + (2 * w * i) / 8; g.tube(q(yy, z0, 0.16), q(yy, z1, 0.16), 0.13, 0.13, shade(S, 0.92), 4); } for (let i = 0; i <= 3; i++) { const z = z0 + ((z1 - z0) * i) / 3; g.tube(q(-w, z, 0.2), q(w, z, 0.2), 0.12, 0.12, shade(S, 0.72), 4); }
  two((s) => { g.tube(q(s * (d.half + 0.45), Math.max(0.2, z0 - 0.6), 0.1), q(s * (d.half + 0.45), z1 + 0.9 + high, 0.1), 0.42, 0.42, shade(S, 0.95), 8); g.box(X(z1) - 0.2, s * (d.half + 0.45), z1 + 0.6 + high, 1.2, 1.3, 0.7, S, shade(S, 1.1)); });
}
/** Seams of the bow doors. */
export function doors(y: Yard) { const d = AMPH[y.c.id].dock!, g = y.g, c = shade(y.p.steel, 0.45); two((s) => { const p = (x: number, z: number): V3 => { const a = y.hb(x), b = y.wl(x), zd = y.z(x); return [x, s * (b + (a - b) * Math.min(1, Math.max(0, z / zd)) + 0.07), z]; }; const xa = d.x - 7; g.tube(p(xa, 0.4), p(xa, d.top), 0.08, 0.08, c, 4); g.tube(p(xa, d.top), p(d.x - 1.4, d.top + 0.5), 0.08, 0.08, c, 4); for (const z of [1.3, d.top - 0.7]) g.box(xa + 0.2, p(xa, z)[1], z, 1, 0.3, 0.3, y.p.steel); }); }
/** Boat davits: two curved arms over each station. The boats themselves come and go with the landing craft. */
export function falls(y: Yard, deck: (x: number) => number) { const g = y.g, S = y.p.steel; for (const d of AMPH[y.c.id].davits) { const s = Math.sign(d.y), yy = Math.abs(d.y), l = 3.7, lc = CRAFT[d.craft], z0 = deck(d.x), i = yy - 2.3; if (d.craft.startsWith('lcm')) { /* stowed on chocks */ for (const k of [1, -1]) g.box(d.x + k * lc.len * 0.263, d.y, z0, 0.4, lc.beam * 0.84, d.z - z0, S, shade(S, 1.1)); continue; } for (const k of [1, -1]) { g.box(d.x + k * l, s * (i + 0.2), z0, 0.5, 1, d.z - z0 + 1, S, shade(S, 1.1)); g.tube([d.x + k * l, s * i, d.z + 0.8], [d.x + k * l, s * i, d.z + 4.2], 0.24, 0.2, S, 6); g.tube([d.x + k * l, s * i, d.z + 4.2], [d.x + k * l, s * (yy + 0.1), d.z + 4.9], 0.2, 0.17, S, 6); g.tube([d.x + k * l, s * (yy + 0.05), d.z + 4.85], [d.x + k * l, s * (yy + 0.05), d.z + 2.4], 0.05, 0.05, DK, 4); g.box(d.x + k * l, s * (yy - 0.3), d.z - 1, 0.4, 2.6, 0.32, S); } } }
const spotMark = (y: Yard, x: number, yy: number, z: number, r = 5.2) => { circle(y.g, x, yy, z, r, 0.32); line(y.g, [x - r * 0.5, yy], [x + r * 0.5, yy], z, 0.3); line(y.g, [x, yy - r * 0.5], [x, yy + r * 0.5], z, 0.3); };
const raise = (y: Yard, x: number, yy: number, z: number, l: number, w: number, h: number) => { y.g.box(x, yy, z, l, w, h, y.p.steel, shade(y.p.steel, 1.12)); };

/* ---- Assault ships with a full-length deck ---- */
function big(c: ShipClass, paint: string, side: V3, rake: [number, number]) {
  const p = PAINT[paint], y = new Yard(c, p, USD, K.DECK), g = y.g, D = DECKS[c.id], Z = D.z; y.hull(side, BOOT, RED, 0.3, rake[0], rake[1], 1.2); g.prism(gapped(D.edge as P2[], D), Z - 1.1, Z, shade(p.steel, 0.9), FD, K.DECK);
  for (const l of D.lifts) if (!overSide(D, l)) { const k = 0.14; g.box(l.x, l.y, Z + 0.004, l.l, l.w, 0.02, p.dark, shade(FD, 0.5)); g.box(l.x, l.y, Z + 0.006, l.l - k * 2, l.w - k * 2, 0.03, p.steel, shade(FD, 0.93), K.DECK); }
  return { y, g, p, Z, D };
}
/** Walkway below the deck edge with rafts, whips and a rail. */
function catwalk(y: Yard, x0: number, x1: number, hb: number, z: number, skip: [number, number, number][] = []) { const g = y.g, p = y.p; two((s) => { for (let x = x0; x < x1; x += 8) { const m = x + 4; if (skip.some(([a, b, q]) => q === s && m > a && m < b)) continue; g.box(m, s * (hb + 0.75), z, 8, 1.6, 0.16, p.steel, p.roof, K.GRATE); g.box(m, s * (hb + 1.5), z + 0.16, 8, 0.08, 0.95, p.steel, shade(p.steel, 1.2)); g.tube([m, s * (hb - 0.2), z - 2.1], [m, s * (hb + 1.4), z], 0.12, 0.12, p.steel, 5); if (Math.round(m / 8) % 2) canist(y, m, s * (hb + 0.8), z + 0.16); if (Math.round(m / 8) % 5 === 2) whip(y, m + 3, s * (hb + 1.5), z + 1, 11); } }); }
const canist = (y: Yard, x: number, yy: number, z: number) => { for (const d of [-1.6, 0, 1.6]) y.g.tube([x + d - 0.6, yy, z + 0.45], [x + d + 0.6, yy, z + 0.45], 0.36, 0.36, WHITE, 9); };
/** Dark opening in the ship's side with a boat or gear in it. */
const pocket = (y: Yard, x: number, s: number, z: number, l: number, h: number, boat = true) => { const w = y.hb(x); y.g.box(x, s * (w - 0.05), z, l, 0.24, h, shade(y.p.steel, 0.28), y.p.dark, K.DARK); two((q) => y.g.box(x + (q * l) / 2, s * (w + 0.1), z - 0.2, 0.35, 0.6, h + 0.4, y.p.steel)); y.g.box(x, s * (w + 0.3), z - 0.25, l, 1, 0.25, y.p.steel, y.p.roof); if (boat) y.boat(x, s * (w + 0.6), z + 0.5, l * 0.66, 2.4); };

function tarawa(c: ShipClass) {
  const { y, g, p, Z } = big(c, 'usn80', USN, [11, 2]), S = p.steel, H = 15.4;
  // Gallery deck between hull and flight deck, then the gun platforms either side of the narrow bow, flared down into the hull.
  g.prism(slab(-106, 100, 15.6, 15.6, 1), H - 0.2, Z - 1.1, S, p.roof); g.prism(slab(-125.6, -105, 9.9, 9.9, 0.6), H - 0.2, Z - 1.1, S, p.roof); g.prism(slab(99, 125.4, 10.2, 9.2, 0.8), 15.2, Z - 1.1, S, p.roof, K.DECK, slab(99, 126, 10.3, 9.6, 0.8));
  two((s) => { const top: P2[] = ([[98.5, 15.6], [115, 15.6], [125, 10.4], [109, 10.4], [98.5, 13]] as P2[]).map(([a, b]) => [a, s * b]), low: P2[] = ([[97, 13.2], [111, 11], [119, 7.6], [108, 7.8], [97, 10]] as P2[]).map(([a, b]) => [a, s * b]); g.prism(low, 11.6, 17.25, S, p.roof, K.DECK, top); g.prism(top, 17.25, 17.4, S, p.roof, K.DECK); y.coam(top, 17.4, 0.95); g.cyl(113.5, s * 13, 17.3, 17.45, 2.3, 2.3, S, shade(p.roof, 1.1), K.DECK, 1, 28); });
  // Quarters: open platforms at hull-deck level for the after mounts.
  two((s) => { const q: P2[] = [[-126.6, s * 10.2], [-105.6, s * 10.2], [-105.6, s * 15.6], [-125, s * 15.2]]; g.prism(q, H, 16.4, S, p.roof, K.DECK); y.coam(q, 16.4, 1); }); g.box(-113, -13, 16.4, 3, 2.4, 1.6, S, p.roof);
  gate(y, 2, 3); catwalk(y, -104, 97, 17.6, Z - 1.7, [[-70, -47, 1], [-46, 42, -1]]);
  // Boats in their pockets, side ports, fuelling bays and the rubbing strakes.
  for (const [x, s] of [[-40, 1], [27, 1], [-40, -1], [27, -1]]) pocket(y, x, s, 10.4, 13, 3.4); two((s) => { for (const x of [-86, -20, 6, 50, 66]) { const w = y.hb(x); g.box(x, s * (w + 0.02), 9.8, 4.6, 0.2, 2.4, shade(S, 0.5), S, K.SLAT); } for (const x of [-94, -76, -28, 14, 40, 54, 69]) g.box(x, s * (y.wl(x) * 0.35 + y.hb(x) * 0.65 + 0.05), 1, 0.35, 0.5, 9, shade(S, 0.9)); });
  // Deck markings: landing spots, tram line for the jump jets, foul lines, hull number on the bow.
  for (const x of [-79, -42, -4, 31, 60, 88]) spotMark(y, x, 9.6, Z + 0.02); dashes(y, -100, 97, 9.6, Z + 0.015, 0.4, 5, hex(0xd2b04a)); dashes(y, -100, 97, -1.6, Z + 0.015, 0.25, 4); two((s) => { line(g, [-103, s * 17.2], [98.6, s * 17.2], Z + 0.015, 0.25); line(g, [110, s * 10.2], [125, s * 10.2], Z + 0.015, 0.25); }); digits(g, '1', 119, 4, Z + 0.02, 7, WHITE);
  y.offset(-9.6, () => {
    const g = y.g, h = (x0: number, x1: number, a: number, b: number, z0: number, z1: number, o = {}) => house(y, slab(x0, x1, a, b, 0.9), Z + z0, Z + z1, o);
    house(y, [[38, 6], [38, -0.6], [33.6, -6], [21, -6], [21, 6]].map(([a, b]): P2 => [a, -b]), Z, Z + 4.4); h(-42, -31, 5.4, 5.6, 0, 3.4); h(-32, 22, 6.1, 6.1, 0, 4.6, { rail: 'none' }); h(-31.6, 21.6, 5.9, 5.9, 4.6, 8.8); h(-31, 21, 5.6, 5.7, 8.8, 12); h(-6, 20.4, 5.4, 5.4, 12, 15); glaze(y, slab(-6, 20.45, 5.45, 5.45, 0.9), Z + 13.3, 4, 1, 1.25); glaze(y, slab(-31, 21.05, 5.65, 5.75, 0.9), Z + 10.3, 6, 0.95, 1.25); platform(y, 21.4, 0, Z + 11.9, 2.2, 13.4); two((s) => g.box(14, s * 6.3, Z + 12, 9, 1.7, 0.16, S, p.roof, K.GRATE));
    h(-31, -24, 4.4, 4.6, 12, 14.4); stack(y, -18, -1.6, Z + 11.8, Z + 19.6, 4.4, 3.2, 3); stack(y, 3.2, -2.4, Z + 14.8, Z + 19.6, 3.6, 2.6, 2);
    // Masts: search and beacon aerials forward, the height finder aft.
    lattice(y, 11.6, 0, Z + 15, Z + 31, 1.7, 0.75, 5); y.mast(11.6, Z + 31, Z + 39, [[Z + 32.4, 4.4], [Z + 35, 2.6]]); platform(y, 13.9, 0, Z + 25.6, 4, 3.6); g.cyl(14.8, 0, Z + 25.7, Z + 26.3, 0.5, 0.48, S, S, K.STEEL, 1, 14); y.fit('sps10', 14.8, 0, Z + 26.3); platform(y, 8.6, 0, Z + 22, 4, 4); y.fit('spq9', 8.2, 0, Z + 22.2); y.fit('urn20', 11.6, 0, Z + 39);
    lattice(y, -28, 0, Z + 14.4, Z + 25, 1.9, 1, 4); y.fit('sps39', -28, 0, Z + 25.2); y.mast(-31.4, Z + 14.4, Z + 33, [[Z + 28, 3]]); g.cyl(-7.4, 0, Z + 12, Z + 15.4, 1.3, 1.1, S, p.roof); y.fit('sps40', -10.4, 1.5, Z + 15.2); lattice(y, -10.4, 1.5, Z + 12, Z + 15, 1.3, 1, 1);
    y.fit('spg60', 17, 0, Z + 15); two((s) => { y.fit('slq32', 4, s * 6.4, Z + 12.1, s * 1.5708); y.fit('wsc3', -2, s * 4.4, Z + 15, 0); y.fit('srboc', -36, s * 3.6, Z + 3.4, s * 0.8); }); y.fit('sps64', 19, 3.6, Z + 15); g.box(18.4, 0, Z + 15, 0.3, 9, 0.2, S);
    y.crane(-47, 0, Z, 5.6, -62.6, 0, Z + 5.4); raise(y, -47, 0, Z, 3, 3, 1.1); g.cyl(-38.4, 0, Z + 3.3, Z + 6, 1.7, 2.45, S, p.roof, K.STEEL, 1, 26); y.fit('spn35', -38.4, 0, Z + 6, Math.PI); platform(y, 14, 0, Z + 29.4, 4.8, 2.8); two((s) => g.tube([12.3, s * 0.7, Z + 28.6], [14.6, s * 0.9, Z + 29.4], 0.12, 0.12, S, 6)); g.cyl(15.4, 0, Z + 29.5, Z + 30.5, 0.72, 0.72, S, p.roof, K.STEEL, 1, 16); y.fit('spn43', 15.4, 0, Z + 30.5); y.flag('USA', -31.6, Z + 26, 2.8);
  });
  y.anchors(111.4, 120, 1.6, 2.6, 0.9); return y;
}
function wasp(c: ShipClass) {
  const { y, g, p, Z } = big(c, 'usn80', USN, [11, 2]), S = p.steel;
  g.prism(slab(-115.6, 104, 15.6, 15.6, 1), 15.4, Z - 1.1, S, p.roof); g.prism(slab(-125.4, -115.4, 9.2, 9.2, 0.4), 15.4, Z - 1.1, S, p.roof); g.prism(mir([[104, 13], [116, 10.4], [124, 6.4], [126, 3]]), 13.6, Z - 1.1, S, p.roof, K.STEEL, mir([[104, 16.6], [119, 16.2], [125, 12], [127, 8]]));
  // Fantail: the after guns and the launcher look out from under the round-down.
  two((s) => { const q: P2[] = [[-127.6, s * 9.4], [-117, s * 9.4], [-117, s * 15.8], [-125.6, s * 15.4]]; g.prism(q, 15.2, 16.4, S, p.roof, K.DECK); y.coam(q, 16.4, 0.9); g.box(-121.6, s * 12.8, 14, 9, 5.4, 1.3, S, S); g.prism([[-127.4, s * 2.6], [-133.8, s * 2.6], [-133.8, s * 2.2], [-127.4, s * 2.2]], 14.9, 15.8, S, S, K.STEEL); g.tube([-128.2, s * 2.3, 12.6], [-133, s * 2.3, 15.2], 0.2, 0.2, S, 6); }); { const q: P2[] = [[-127.4, -3], [-134.2, -3], [-134.2, 3], [-127.4, 3]]; g.prism(q, 15.7, 16.2, S, p.roof, K.DECK); y.coam(q, 16.2, 0.8); }
  gate(y, 2, 2); catwalk(y, -112, 112, 17.6, Z - 1.7, [[-24, -4, 1], [-70, -48, -1], [-48, 40, -1]]);
  for (const [x, s] of [[-48, 1], [22, 1], [-30, -1], [22, -1]]) pocket(y, x, s, 10.2, 12, 3.4); two((s) => { for (const x of [-92, -74, 4, 48, 66]) g.box(x, s * (y.hb(x) + 0.02), 9.6, 5, 0.2, 2.4, shade(S, 0.5), S, K.SLAT); for (const x of [-100, -80, -40, 0, 36, 56, 72]) g.box(x, s * (y.wl(x) * 0.35 + y.hb(x) * 0.65 + 0.05), 1, 0.35, 0.5, 9, shade(S, 0.9)); });
  for (const x of [-100, -79, -42, -4, 31, 60, 88]) spotMark(y, x, 9.6, Z + 0.02); dashes(y, -122, 116, 9.6, Z + 0.015, 0.4, 5, hex(0xd2b04a)); dashes(y, -118, 116, -1.8, Z + 0.015, 0.25, 4); two((s) => line(g, [-115.4, s * 17.2], [118, s * 17.2], Z + 0.015, 0.25)); digits(g, '1', 117, 4, Z + 0.02, 7, WHITE);
  y.offset(-12.4, () => {
    const g = y.g, h = (x0: number, x1: number, a: number, b: number, z0: number, z1: number, o = {}) => house(y, slab(x0, x1, a, b, 0.8), Z + z0, Z + z1, o);
    h(-44, 36, 4.2, 3.9, 0, 5.2); h(-36, 28.5, 4.1, 3.8, 5.2, 8.6); h(-34, 20, 4, 3.8, 8.6, 11.8); glaze(y, slab(-34, 20.05, 4.05, 3.85, 0.8), Z + 10, 8, 0.95, 1.2); h(-2, 17, 3.7, 3.5, 11.8, 14.2); glaze(y, slab(-2, 17.05, 3.75, 3.55, 0.8), Z + 12.5, 6, 0.9, 1.2);
    stack(y, 1, 0, Z + 13.8, Z + 18.6, 4, 2.6, 2); stack(y, -27, 0, Z + 11.4, Z + 17.6, 4.4, 2.7, 3);
    tower4(y, [9, 12.4, 1.7], Z + 14.2, [9.8, 11.4, 0.8], Z + 24, 4); y.mast(10.6, Z + 24, Z + 33, [[Z + 26.4, 4.6], [Z + 29, 3]]); platform(y, 12.4, 0, Z + 21, 3.6, 3.4); y.fit('sps67', 13, 0, Z + 21.2); y.fit('urn20', 10.6, 0, Z + 33); platform(y, 12.6, 0, Z + 24.8, 4.6, 2.8); two((s) => g.tube([11.2, s * 0.7, Z + 23], [14.2, s * 0.9, Z + 24.8], 0.12, 0.12, S, 6)); g.cyl(14, 0, Z + 24.9, Z + 25.9, 0.72, 0.72, S, p.roof, K.STEEL, 1, 16); y.fit('spn43', 14, 0, Z + 25.9); y.fit('spn35', -41.6, 0, Z + 5.2, Math.PI);
    tower4(y, [-17.6, -13, 1.9], Z + 11.8, [-16.6, -14, 1.1], Z + 21, 4); g.box(-15.3, 0, Z + 21, 4, 4, 0.25, S, p.roof, K.GRATE); y.fit('sps48', -15.3, 0, Z + 21.25); g.cyl(-38, 0, Z + 5.2, Z + 12, 1.1, 0.8, S, p.roof, K.STEEL, 0.9); y.fit('sps49', -38, 0, Z + 12);
    y.fit('mk23tas', -7, 0, Z + 14.4); g.cyl(-7, 0, Z + 11.8, Z + 14.4, 0.7, 0.6, S, p.roof); y.fit('mk95', 14.6, 0, Z + 14.2); y.fit('mk95', -31.6, 0, Z + 11.8, Math.PI); two((s) => { y.fit('slq32', 4, s * 4.4, Z + 11.9, s * 1.5708); y.fit('srboc', 32, s * 2.2, Z + 5.2, s * 0.8); }); stand(y, 'sps64', 18.4, 2, Z + 11.8); y.fit('wsc6', -21.4, 0, Z + 11.8);
    y.crane(-52, 0, Z, 5, -66, 0, Z + 5.4); raise(y, -52, 0, Z, 3, 3, 1); y.flag('USA', 8.6, Z + 26, 2.8);
  });
  y.anchors(110, 119, 1.6, 2.4, 0.9); return y;
}
/** The Wasp hull without a dock: plain high transom, longer hangar, and an island with two pole masts. */
function america(c: ShipClass) {
  const { y, g, p, Z, D } = big(c, 'usn80', USN, [11, 2]), S = p.steel;
  g.prism(slab(-115.6, 104, 15.6, 15.6, 1), 15.4, Z - 1.1, S, p.roof); g.prism(slab(-125.4, -115.4, 9.2, 9.2, 0.4), 15.4, Z - 1.1, S, p.roof); g.prism(mir([[104, 13], [116, 10.4], [124, 6.4], [126, 3]]), 13.6, Z - 1.1, S, p.roof, K.STEEL, mir([[104, 16.6], [119, 16.2], [125, 12], [127, 8]]));
  // Quarter platforms for the launcher and the after Phalanx, and one over the transom.
  two((s) => { const q: P2[] = [[-127.6, s * 9.4], [-116.6, s * 9.4], [-116.6, s * 15.8], [-125.6, s * 15.4]]; g.prism(q, 15.2, 16.4, S, p.roof, K.DECK); y.coam(q, 16.4, 0.9); g.box(-121.6, s * 12.8, 14, 9, 5.4, 1.3, S, S); }); { const q: P2[] = [[-127.4, -3], [-134.2, -3], [-134.2, 3], [-127.4, 3]]; g.prism(q, 15.7, 16.2, S, p.roof, K.DECK); y.coam(q, 16.2, 0.8); }
  // Machine gun platforms hung below the deck edge.
  two((s) => { for (const [x, o, z] of [[114, 15, 17.2], [-100, 16.6, 17.4]]) { g.prism(quad(x, s * (o - 0.2), 2.6, 1.9), z - 0.3, z, S, p.roof, K.DECK); y.coam(quad(x, s * (o - 0.2), 2.6, 1.9), z, 0.9); g.tube([x, s * (o - 3), z - 3.4], [x, s * (o + 1), z - 0.3], 0.2, 0.2, S, 6); } });
  // Transom: solid from side to side, with mooring ports where the others have their gate. Boat bays, side ports, rubbing strakes.
  for (const yy of [-9.6, -3.4, 3.4, 9.6]) g.box(-128.2, yy, 11.4, 0.7, 3.2, 2, shade(S, 0.3), p.dark, K.DARK); catwalk(y, -112, 112, 17.6, Z - 1.7, [[-24, -4, 1], [-70, -48, -1], [-48, 40, -1], [-104, -96, 1], [-104, -96, -1]]);
  for (const [x, s] of [[-48, 1], [24, 1], [-26, -1], [22, -1]]) pocket(y, x, s, 10.2, 12, 3.4); two((s) => { for (const x of [-96, -78, -4, 48, 66]) g.box(x, s * (y.hb(x) + 0.02), 9.6, 5, 0.2, 2.4, shade(S, 0.5), S, K.SLAT); for (const x of [-100, -80, -40, 0, 36, 56, 72]) g.box(x, s * (y.wl(x) * 0.35 + y.hb(x) * 0.65 + 0.05), 1, 0.35, 0.5, 9, shade(S, 0.9)); });
  // Nine spots, the line the jump jets roll along, foul lines and the number.
  D.helo.forEach((q, i) => { spotMark(y, q.x, 9.6, Z + 0.02); digits(g, String(i + 1), q.x - 1, 15.4, Z + 0.02, 1.6, WHITE); }); dashes(y, -122, 116, -0.8, Z + 0.015, 0.4, 5, hex(0xd2b04a)); two((s) => line(g, [-115.4, s * 17.2], [118, s * 17.2], Z + 0.015, 0.25)); line(g, [-115, -7], [118, -7], Z + 0.015, 0.2); digits(g, '6', 120, 4, Z + 0.02, 7, WHITE);
  y.offset(-13, () => {
    const g = y.g, h = (x0: number, x1: number, a: number, b: number, z0: number, z1: number, o = {}) => house(y, slab(x0, x1, a, b, 0.8), Z + z0, Z + z1, o);
    h(-42, 36, 3.9, 3.7, 0, 5.2); h(-41, 28.5, 3.8, 3.6, 5.2, 8.6); h(-30, 20, 3.7, 3.6, 8.6, 11.8); glaze(y, slab(0, 20.05, 3.75, 3.65, 0.8), Z + 10, 12, 0.95, 1.2); h(2, 17, 3.5, 3.4, 11.8, 14.2); glaze(y, slab(2, 17.05, 3.55, 3.45, 0.8), Z + 12.5, 8, 0.9, 1.2); two((s) => g.box(15, s * 4.3, Z + 11.7, 5, 1.6, 0.16, S, p.roof, K.GRATE));
    stack(y, -1.6, 0, Z + 11.6, Z + 18.4, 3, 2.5, 2); stack(y, -25.6, 0, Z + 11.4, Z + 17.8, 3.4, 2.5, 2);
    // Foremast with the surface search and beacon aerials; mainmast with the height finder on its head.
    tower4(y, [7.4, 11.4, 1.8], Z + 14.2, [8.4, 10.4, 0.9], Z + 25, 5); y.mast(9.4, Z + 25, Z + 35, [[Z + 27.4, 4.8], [Z + 30, 3.2]]); platform(y, 11.6, 0, Z + 20.4, 3.6, 3.4); y.fit('sps67', 12.2, 0, Z + 20.6); y.fit('urn20', 9.4, 0, Z + 35); platform(y, 11.8, 0, Z + 25, 4, 2.8); y.fit('spq9b', 12.6, 0, Z + 25.2);
    tower4(y, [-16.6, -12, 1.9], Z + 11.8, [-15.8, -12.8, 1.1], Z + 22, 4); g.box(-14.3, 0, Z + 22, 4, 4, 0.25, S, p.roof, K.GRATE); y.fit('sps48', -14.3, 0, Z + 22.25); g.cyl(-33.4, 0, Z + 8.6, Z + 13.6, 1.1, 0.8, S, p.roof, K.STEEL, 0.9); y.fit('sps49', -33.4, 0, Z + 13.6);
    y.fit('mk95', 14.8, 0, Z + 14.2); y.fit('mk95', -29, 0, Z + 11.8, Math.PI); two((s) => { y.fit('slq32', 5, s * 3.5, Z + 14.2, s * 1.5708); y.fit('srboc', 21.6, s * 2.4, Z + 8.6, s * 0.8); }); y.fit('spn35', -39.6, 0, Z + 13.8, Math.PI); g.cyl(-39.6, 0, Z + 8.6, Z + 13.8, 1.5, 1.7, S, p.roof, K.STEEL, 1, 20); y.fit('wsc6', -20.6, 0, Z + 11.8);
    two((s) => { sideDigits(g, '6', -32.2, () => s * 3.9, Z + 1.15, 3.4, DK); sideDigits(g, '6', -32, () => s * 3.96, Z + 1.3, 3.4, WHITE); }); y.crane(-49, 0, Z, 4.6, -64, 0, Z + 5); raise(y, -49, 0, Z, 3, 3, 1); y.flag('USA', 7, Z + 27, 2.8);
  });
  sideNo(y, '6', 101, 11.4, 3.4); y.anchors(110, 119, 1.6, 2.4, 0.9); return y;
}
function ocean(c: ShipClass) {
  const { y, g, p, Z } = big(c, 'rn80', RN, [9, 2]), S = p.steel;
  g.prism(slab(-91.6, 66, 13.6, 13.6, 1), 13, Z - 1.1, S, p.roof); g.prism(slab(-99.4, -91.4, 6.4, 6.4, 0.4), 13, Z - 1.1, S, p.roof); g.prism(mir([[66, 13.4], [82, 9.4], [94, 4], [96, 2]]), 13, Z - 1.1, S, p.roof, K.STEEL, mir([[66, 13.6], [83, 11.2], [93, 6.6], [95, 4]]));
  // The bow gun sits on the forecastle below the lip of the flight deck, as do the ones aft.
  g.cyl(98, 0, 13.8, 15.2, 1.7, 1.7, S, p.roof, K.DECK); two((s) => { g.prism(quad(-97.5, s * 9.8, 3.4, 3), 12.8, 13.9, S, p.roof, K.DECK); y.coam(quad(-97.5, s * 9.8, 3.4, 3), 13.9, 0.8); for (const x of [58, -72]) { g.prism(quad(x, s * 14.6, 2.8, 1.5), 10.6, 13.6, S, p.roof, K.DECK, quad(x, s * 15.3, 2.8, 2)); y.coam(quad(x, s * 15.3, 2.8, 2), 13.6, 0.9); } });
  // Alcoves for the landing craft, open to the side.
  two((s) => { const w = y.hb(-42); g.box(-42, s * (w - 0.1), 6.4, 32, 0.4, 5.8, shade(S, 0.3), p.dark, K.DARK); g.box(-42, s * (w + 0.7), 6.2, 32, 1.6, 0.3, S, p.roof, K.DECK); for (const x of [-58.2, -42, -25.8]) g.box(x, s * (w + 0.4), 6.2, 0.6, 1.4, 6.4, S, S); for (const x of [-74, 4, 34]) g.box(x, s * (y.hb(x) + 0.02), 8.6, 6, 0.2, 2.6, shade(S, 0.5), S, K.SLAT); for (const d of AMPH.ocean.davits) if (Math.sign(d.y) === s) for (const k of [-1, 1]) g.box(d.x + k * 3.7, s * (w + 0.5), 11.8, 0.4, 2.6, 0.4, S); });
  g.box(-101.4, 0, 1.6, 0.5, 9, 6.6, shade(S, 0.75), S, K.SLAT); catwalk(y, -90, 60, 14.6, Z - 1.7, [[-60, -24, 1], [-60, -24, -1], [54, 62, 1], [54, 62, -1], [-76, -68, 1], [-76, -68, -1]]); for (const x of [72, 46, 20, -6, -32, -58, -84]) spotMark(y, x, 4.4, Z + 0.02, 4.4); two((s) => line(g, [-91, s * 14.2], [65, s * 14.2], Z + 0.015, 0.25)); dashes(y, -96, 90, 4.4, Z + 0.015, 0.25, 5); digits(g, '12', -95.6, 0, Z + 0.02, 5, WHITE);
  y.offset(-11.2, () => {
    const g = y.g, h = (x0: number, x1: number, a: number, b: number, z0: number, z1: number, o = {}) => house(y, slab(x0, x1, a, b, 0.7), Z + z0, Z + z1, o);
    h(-25, 37, 3.3, 3.2, 0, 3.4); h(-20, 33, 3.2, 3, 3.4, 6.6); h(10, 31, 3.1, 2.9, 6.6, 9.6); glaze(y, slab(10, 31.05, 3.15, 2.95, 0.7), Z + 8, 18, 0.95, 1.15); stack(y, -4, 0, Z + 6.4, Z + 14.6, 5, 2.5, 3); stack(y, -16.6, 0, Z + 6.4, Z + 9.4, 2.2, 2, 1);
    g.tube([18, 0, Z + 9.6], [18, 0, Z + 21], 1, 0.5, S, 12); y.mast(18, Z + 20, Z + 27, [[Z + 22, 3.4], [Z + 24.4, 2.2]]); platform(y, 18, 0, Z + 17, 4, 4.4); y.fit('t1006', 20.6, 0, Z + 12.4); g.box(19.6, 0, Z + 12.2, 2.6, 1.4, 0.2, S); y.fit('t996', 18, 0, Z + 27); two((s) => { y.fit('scot', 12, s * 1.9, Z + 9.6); y.fit('uaa1', 18, s * 1.9, Z + 17.2); y.fit('corvus', 35, s * 1.8, Z + 3.4, s * 0.7); }); y.crane(61.6, 0, Z, 4.6, 74.6, 0, Z + 4.8); y.flag('Britain', 15.8, Z + 20, 2.4);
  });
  y.anchors(86, 93.6, 1.3, 2, 0.8); return y;
}

/* ---- Dock ships ---- */
function whidbey(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [12, 1.9], flare: 1.3 }), S = p.steel, F = 12.1;
  // The long flight deck over the dock stands a little above the hull and is carried right out to the sides.
  const fd: P2[] = mir([[-92.6, 12.1], [-90, 12.7], [-22, 12.8]]); g.prism(fd, d(-60) - 0.1, F, S, FD, K.DECK); for (const x of [-72, -44]) spotMark(y, x, 0, F + 0.02, 6); two((s) => { line(g, [-90, s * 11.9], [-24, s * 11.9], F + 0.02, 0.25); line(g, [-90, s * 11.9], [-90, 0], F + 0.02, 0.25); }); dashes(y, -90, -24, 0, F + 0.015, 0.3, 5); gate(y, 1.9, 1); net(y, -90, -26, F); digits(g, '41', -84, 8, F + 0.02, 5, WHITE);
  // After casing and crane, then the block that fills the forward half from side to side.
  house(y, slab(-21, -13, 6, 6, 0.8), F - 0.5, 17.6); g.prism(slab(-22, 16, 12.2, 12.4, 1), d(0) - 0.2, 12.4, S, p.roof, K.DECK); const cr = (x: number, yy: number, tx: number) => { raise(y, x, yy, 12.4, 3.4, 3.4, 3.6); y.crane(x, yy, 16, 4.4, tx, yy, 22); }; cr(-8.6, -7.6, 13); cr(7.6, 8, -13);
  const A = slab(15, 67, 11.9, 10.4, 1.4); house(y, A, d(40) - 0.4, 17.2, { rail: 'open' }); house(y, slab(16, 63, 11.2, 9.8, 1.2), 17.2, 20.4); house(y, slab(20, 60, 10.4, 9, 1.2), 20.4, 23.8); glaze(y, slab(20, 60.05, 10.45, 9.05, 1.2), 22, 48, 1, 1.3); house(y, slab(34, 57, 6.6, 6, 1), 23.8, 26.4); platform(y, 60.6, 0, 20.3, 2, 19);
  house(y, slab(17.6, 25, 4, 4, 0.8), 23.6, 27.4); g.cyl(65, 0, 17.2, 20.4, 2, 2, S, p.roof, K.DECK, 1, 24); y.coam(slab(62.6, 67, 3, 2.6, 0.8), 20.4, 0.01); two((s) => { stack(y, 28.4, s * 5.6, 23.6, 29.6, 3, 1.9, 2); g.cyl(59, s * 11.2, d(59), 17.4, 1.3, 1.3, S, p.roof, K.DECK); y.g.ring(59, s * 11.2, 17.3, 18.3, 1.3, 0.1, S); });
  tower4(y, [37.4, 42, 2], 26.4, [39, 41, 0.9], 39, 6); y.mast(40, 39, 47, [[40.6, 4.8], [43, 3]]); platform(y, 42.4, 0, 33, 3.6, 3.6); y.fit('sps67', 42.8, 0, 33.2); g.cyl(33, 0, 26, 31.4, 1.1, 0.9, S, p.roof, K.STEEL, 0.9); raise(y, 33.4, 0, 23.8, 3, 4, 2.4); y.fit('sps49', 33, 0, 31.4); y.fit('urn20', 40, 0, 47); two((s) => { y.fit('slq32', 47, s * 7, 23.9, s * 1.5708); y.fit('wsc3', 52, s * 4, 26.4); y.fit('srboc', 56, s * 7.4, 23.8, s * 0.7); }); y.fit('sps64', 55.6, 2, 26.4);
  two((s) => { for (const x of [23, 34]) { g.box(x, s * 11.75, 13.4, 9.6, 0.4, 3.2, shade(S, 0.3), p.dark, K.DARK); y.boat(x, s * 12.2, 14, 8.6, 2.5); two((q) => g.tube([x + q * 3.2, s * 11.3, 17.2], [x + q * 3.2, s * 12.6, 17.8], 0.18, 0.14, S, 6)); } canisters(y, [4, 5.5, 7, -2, -3.5], 11.4, 12.4); whip(y, 57, s * 8.4, 23.8, 9); });
  sideNo(y, '41', 72, 8.6, 3.6); return finish(y, [38, 42, 2.4], { water: 75, n: 24, keep: [[-60, 0, 34], [0, 0, 20]] });
}
function austin(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [10, 1.9], flare: 1.4 }), S = p.steel, F = 9.86;
  g.prism(mir([[-86, 11.6], [-83, 12.3], [-24, 12.7], [-14, 12.7]]), 9.5, F, S, FD, K.DECK); for (const x of [-70, -40]) spotMark(y, x, 0, F + 0.02, 5.4); dashes(y, -84, -26, 0, F + 0.015, 0.3, 5); two((s) => line(g, [-84, s * 11.4], [-26, s * 11.6], F + 0.02, 0.25)); gate(y, 1.9, 0.6); net(y, -84, -30, F);
  // Telescoping hangar, gun platforms on each side of it, and the cranes that serve the boats.
  house(y, slab(-24, -3, 5.4, 5.4, 0.6), F, 18.4); doorsAft(y, -24.05, 0, F + 0.1, 8.4, 6); two((s) => { house(y, quad(-26.6, s * 10.2, 3.6, 2.2), F, 12.6, { rail: 'none' }); y.coam(quad(-27.2, s * 10.2, 3, 2.5), 12.6, 1); }); house(y, slab(-20, 11, 10.6, 10.8, 1), F, 13.4); raise(y, 1.4, 0, 13.4, 3.6, 3.6, 3); y.crane(1.4, 0, 16.4, 4, -14, 6, 24); 
  y.offset(5.4, () => stack(y, -11.6, 0, 13.2, 28, 2.5, 1.7, 2)); y.offset(-5.4, () => stack(y, 8, 0, 13.2, 28, 2.5, 1.7, 2));
  house(y, slab(11, 57, 11.6, 9.4, 1.2), d(30) - 0.2, 15.6); house(y, slab(12, 56, 10.8, 8.8, 1.2), 15.6, 18.6); house(y, slab(24, 55, 9.4, 8.2, 1.2), 18.6, 21.6); house(y, slab(40, 54.4, 7.8, 7, 1), 21.6, 24.6); glaze(y, slab(40, 54.45, 7.85, 7.05, 1), 22.8, 42, 1, 1.25); platform(y, 55, 0, 21.5, 2, 15.6);
  y.mast(33, 21.6, 50, [[42, 5], [46, 3]], 5); platform(y, 35, 0, 35.6, 5.6, 4.4); g.cyl(36.4, 0, 35.7, 36.4, 0.8, 0.72, S, S, K.STEEL, 1, 16); y.fit('sps40', 36.4, 0, 36.4); platform(y, 34.6, 0, 30.4, 4, 3.4); y.fit('sps10', 35.4, 0, 30.6); two((s) => { y.fit('mk51', 48, s * 5, 24.6, s * 0.3); y.fit('wlr1', 33, s * 3.8, 41.9, s * 1.5708); y.fit('srboc', 43, s * 5.6, 24.6, s * 0.8); }); y.fit('mk56', 27.4, 0, 21.6, Math.PI); y.fit('urn20', 33, 0, 50);
  // Forward three-inch twins on a shared platform behind the breakwater.
  g.prism(slab(58, 66.4, 9, 7.6, 1.6), d(62) - 0.4, 14.4, S, p.roof, K.DECK); y.coam(slab(57.2, 66.4, 9, 7.6, 1.6), 14.4, 1.1); two((s) => { for (const x of [-6, 5.4]) { y.boat(x, s * 11.4, 13.8, 9.4, 2.8); two((q) => { g.tube([x + q * 3.6, s * 10, 13.4], [x + q * 3.6, s * 11.2, 17], 0.22, 0.17, S, 6); }); } for (const x of [16, 24, 32]) { g.box(x, s * (y.hb(x) + 0.02), 6.4, 4, 0.16, 2, shade(S, 0.5), S, K.SLAT); } canisters(y, [14, 15.6, 17.2, 18.8], 9.8, 18.6); whip(y, 53, s * 6.4, 24.6, 9); whip(y, 20, s * 9.6, 18.6, 10); });
  sideNo(y, '4', 72, 8.4, 3.4); return finish(y, [31, 44, 2.4], { water: 70, n: 24, keep: [[-60, 0, 34], [62, 0, 11]] });
}
function sanantonio(c: ShipClass) {
  if (c.id === 'sanantoniobmd') return missileShip(c); const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [12, 2.2], flare: 1.2 }), S = p.steel, F = 11.1, tilt = (x0: number, x1: number, a: number, b: number, z0: number, z1: number, t: number, ch = 2.4) => { const lo = slab(x0, x1, a, b, ch), hi = slab(x0 + 0.5, x1 - 1.4, a - t, b - t, ch); g.prism(lo, z0, z1, S, p.roof, K.DECK, hi); hi.forEach((q, i) => { const r = hi[(i + 1) % hi.length]; g.tube([q[0], q[1], z1 - 0.05], [r[0], r[1], z1 - 0.05], 0.08, 0.08, shade(S, 1.12), 4, K.STEEL, false); }); openRail(y, hi, z1); return hi; };
  g.prism(mir([[-103.6, 14.4], [-101, 15], [-40, 15.7]]), 10.8, F, S, FD, K.DECK); { for (const x of [-84, -56]) spotMark(y, x, 0, F + 0.02, 6.4); dashes(y, -102, -42, 0, F + 0.015, 0.3, 5); two((s) => line(g, [-101, s * 14], [-42, s * 14.6], F + 0.02, 0.25)); gate(y, 2.2, 0.8); } net(y, -101, -42, F);
  // Hangar, midships boat deck, and the bridge block, every wall leaning in.
  tilt(-40, -21, 15.2, 15.2, F - 0.2, 17.6, 0.9, 1.6); doorsAft(y, -39.9, 0, F + 0.1, 10, 5.4); tilt(-38, -20, 11, 11, 17.6, 21.4, 0.6, 1.4); g.cyl(-29, 0, 21.4, 24.8, 1.8, 1.6, S, p.roof, K.STEEL, 0.92); tilt(-21, 20, 15.2, 15.3, d(0) - 0.3, 14.8, 0.5, 1.4); tilt(-12, 14, 9, 9, 14.8, 18.8, 0.7, 1.4);
  const A = tilt(20, 60, 15.2, 11.4, d(30) - 0.4, 18, 1, 3), B = tilt(24, 55, 13.6, 11, 18, 21.2, 0.7, 2.6), C = tilt(30, 53, 12.4, 10.6, 21.2, 24.8, 0.6, 2.4); void A; void B; around(slab(30.3, 52.2, 12.1, 10.3, 2.4), 1.35, (x, yy, a) => { if (Math.cos(a) > -0.3 && x > 40) g.box(x + Math.cos(a) * 0.12, yy + Math.sin(a) * 0.12, 22.6, 0.14, 1.12, 1.05, hex(0x1b252b), hex(0x1b252b), K.GLASS, a); }); void C;
  g.cyl(57, 0, 17.6, 21.2, 1.9, 1.7, S, p.roof, K.STEEL, 0.94); g.cyl(-36.5, 0, 21.2, 21.4, 1.9, 1.9, S, p.roof); g.cyl(66, 0, d(66) - 0.1, 16.6, 1.7, 1.6, S, p.roof, K.STEEL, 0.94);
  // Two enclosed masts, eight-sided, waisted at the foot.
  const oct = (x: number, r: number): P2[] => Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * 6.28319; return [x + Math.cos(a) * r, Math.sin(a) * r]; }), mast = (x: number, z0: number, h: number, r: number) => { g.prism(oct(x, r * 0.86), z0, z0 + h * 0.42, S, S, K.STEEL, oct(x, r * 1.12)); g.prism(oct(x, r * 1.12), z0 + h * 0.42, z0 + h * 0.46, shade(S, 0.75), S); g.prism(oct(x, r * 1.12), z0 + h * 0.46, z0 + h, shade(S, 1.05), p.roof, K.STEEL, oct(x, r * 0.6)); g.tube([x, 0, z0 + h], [x, 0, z0 + h + 5], 0.14, 0.05, S, 5); };
  mast(36.6, 24.8, 19, 4.7); mast(-1, 18.8, 23, 4.7); y.fit('spq9b', 47, 0, 24.8); y.fit('sps67', 44.4, 4, 24.8); two((s) => { stack(y, 17.4, s * 7.6, 14.6, 24.4, 2.6, 2, 2, 0.8); stack(y, -16.6, s * 7.6, 14.6, 24.4, 2.6, 2, 2, 0.8); y.fit('slq32', 28, s * 12, 21.3, s * 1.5708); y.fit('srboc', 50, s * 9, 24.8, s * 0.7); y.fit('nulka', 46, s * 9.6, 24.8, s * 0.9); y.fit('wsc6', 31.4, s * 8.6, 24.8); g.box(-5, s * 14.95, F + 0.6, 24, 0.24, 2.8, shade(S, 0.86), S, K.SLAT); });
  raise(y, 9, -6.4, 14.6, 2.6, 2.6, 4); y.crane(9, -6.4, 18.6, 3, -10, -9.6, 20); two((s) => { y.boat(-14, s * 12, 15.1, 10.6, 3); canisters(y, [3, 4.6, 6.2], 12.6, 14.8); });
  sideNo(y, '17', 78, 9, 4); return finish(y, [-2, 38, 2.4], { water: 84, n: 20, keep: [[-70, 0, 38], [66, 0, 5]] });
}
/** The missile defence proposal, after the builder's model: one long raised deck from bridge to hangar, cells along the edges of both decks. */
function missileShip(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [12, 2.2], flare: 1.2 }), S = p.steel, F = 11.1, U = 17.2; const lean = (lo: P2[], hi: P2[], z0: number, z1: number) => { g.prism(lo, z0, z1, S, p.roof, K.DECK, hi); openRail(y, hi, z1); };
  g.prism(mir([[-103.6, 14.4], [-101, 15], [-40, 15.7]]), 10.8, F, S, FD, K.DECK); for (const x of [-84, -56]) spotMark(y, x, 0, F + 0.02, 6.4); dashes(y, -102, -42, 0, F + 0.015, 0.3, 5); two((s) => line(g, [-101, s * 10.6], [-42, s * 10.6], F + 0.02, 0.25)); net(y, -101, -42, F);
  // The long house stands flush with the ship's side; the hangar takes its after end.
  lean(mir([[-40, 15.5], [30, 15.5], [52, 13.2], [62, 9.4]]), mir([[-39.6, 15], [30, 14.9], [51, 12.5], [59.6, 8.6]]), d(20) - 1.6, U); doorsAft(y, -39.95, 0, F + 0.1, 10, 5.4);
  two((s) => { for (const x of [-30, -20, 14, 22]) g.box(x, s * 15.3, 13.4, 4, 0.2, 1.9, shade(S, 0.62), S, K.SLAT); });
  // Bridge block: wheelhouse across the front, open wings, and the radar house on its roof.
  lean(mir([[22, 12.6], [50, 12.4], [57.4, 8.2]]), mir([[22.4, 12], [49.4, 11.8], [55.6, 7.8]]), U, 21.2); lean(mir([[25, 11.4], [49, 11.2], [54.6, 7.4]]), mir([[25.4, 11], [48.6, 10.8], [53.6, 7]]), 21.2, 24.8);
  around(mir([[44, 11.25], [48.9, 11.1], [54.3, 7.3]]), 1.35, (x, yy, a) => { if (Math.cos(a) > -0.3 && x > 44.4) g.box(x + Math.cos(a) * 0.02, yy + Math.sin(a) * 0.02, 22.6, 0.14, 1.12, 1.05, hex(0x1b252b), hex(0x1b252b), K.GLASS, a); });
  two((s) => { g.box(46.6, s * 12.6, 21, 4, 3.6, 0.22, S, p.roof, K.GRATE); y.coam(quad(46.6, s * 12.6, 2, 1.8), 21.2, 1.05); }); g.cyl(57.4, 0, U - 0.1, 21.4, 1.9, 1.7, S, p.roof, K.STEEL, 0.94);
  radarHouse(y);
  // Funnels one behind the other, port and starboard, the after one on a tall casing over the hangar.
  lean(slab(-38, -17, 7.2, 7.2, 1.2), slab(-37.6, -17.4, 6.6, 6.6, 1.2), U, 22.5); g.cyl(-35.4, 0, 22.4, 22.7, 1.9, 1.9, S, p.roof);
  const funnel = (x: number, s: number, z: number, h: number) => { y.offset(s, () => { lean(slab(x - 5, x + 5, 3.2, 3.2, 0.9), slab(x - 3.6, x + 3, 2.2, 2.2, 0.7), z, z + h); stack(y, x - 0.4, 0, z + h - 0.2, z + h + 2.6, 2.6, 1.9, 2, 0.4); }); }; funnel(-24, -3, 22.4, 7); funnel(12.4, 4.6, U, 9.4);
  y.fit('spq9b', 38, 0, 38.2); g.cyl(17.6, -7.6, U, 19.4, 0.9, 0.8, S, p.roof, K.STEEL, 1, 14); y.fit('wsc6', 17.6, -7.6, 19.4); two((s) => { y.fit('slq32', 34, s * 11.9, 21.3, s * 1.5708); y.fit('srboc', 27, s * 9.6, 24.9, s * 0.7); y.fit('nulka', 23.4, s * 10.4, 21.3, s * 0.9); canisters(y, [16, 17.6, 19.2], 13.2, U); });
  y.boat(-28, -11.6, U + 0.3, 10, 3); y.boat(-28, 11.6, U + 0.3, 10, 3); raise(y, -19.4, 10, U, 2.2, 2.2, 1.6); y.crane(-19.4, 10, U + 1.6, 2.4, -34, 10.6, 21.6);
  sideNo(y, '26', 78, 9, 4); return finish(y, [36.4, 45, 2.4], { water: 84, n: 20, keep: [[-70, 0, 38], [73, 0, 6]] });
}
/** Deckhouse of the missile ship: four walls leaning in over the bridge, each with one big eight-sided radar face. */
function radarHouse(y: Yard) {
  const g = y.g, S = y.p.steel, z0 = 24.7, z1 = 38.2, o: P2[] = [[49.6, 7], [46.4, 9.6], [31.4, 9.6], [28.4, 7]], t: P2[] = [[46.6, 5], [44, 7], [33.4, 7], [31, 5]]; g.prism(mir(o), z0, z1, S, y.p.roof, K.DECK, mir(t)); openRail(y, mir(t), z1);
  const face = (a: P2, b: P2, ta: P2, tb: P2, r: number) => { const m = (p: P2, q: P2, z: number): V3 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z], lo = m(a, b, z0), hi = m(ta, tb, z1), w = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w, 0], h = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), V: V3 = [(hi[0] - lo[0]) / h, (hi[1] - lo[1]) / h, (hi[2] - lo[2]) / h], N: V3 = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], out = N[0] * (lo[0] - 39) + N[1] * lo[1] > 0 ? 1 : -1, c = h * 0.52;
    const at = (u: number, v: number, k: number): V3 => [0, 1, 2].map((i) => lo[i] + V[i] * (c + v) + U[i] * u + N[i] * out * k) as V3, ring = (q: number, k: number) => Array.from({ length: 8 }, (_, i) => { const e = ((i + 0.5) / 8) * 6.28319; return at((Math.cos(e) * q) / 0.924, (Math.sin(e) * q) / 0.924, k); }), tri = (p: V3, q: V3, s: V3, col: V3) => (out > 0 ? g.tri(p, q, s, col, K.STEEL) : g.tri(s, q, p, col, K.STEEL));
    for (const [q, k, col] of [[r + 0.35, 0.1, shade(S, 0.8)], [r, 0.2, shade(S, 1.12)]] as const) { const l = ring(q, k), b0 = ring(q, -0.1), mid = at(0, 0, k); l.forEach((v, i) => { const n = (i + 1) % 8; tri(mid, v, l[n], col); tri(v, b0[i], b0[n], shade(S, 0.7)); tri(v, b0[n], l[n], shade(S, 0.7)); }); } };
  const n = (q: P2): P2 => [q[0], -q[1]]; face(o[0], n(o[0]), t[0], n(t[0]), 4.4); face(o[3], n(o[3]), t[3], n(t[3]), 4.4); for (const s of [1, -1]) face([o[1][0], s * o[1][1]], [o[2][0], s * o[2][1]], [t[1][0], s * t[1][1]], [t[2][0], s * t[2][1]], 5.2);
  g.tube([38, 0, z1], [36, 0, z1 + 9], 0.3, 0.12, S, 8); for (const [z, w] of [[z1 + 4, 3.4], [z1 + 6.4, 2.4]]) g.tube([37, -w, z], [37, w, z], 0.09, 0.09, S, 5); y.fit('sps73', 41.6, 2.6, z1); for (const s of [1, -1]) y.fit('wsc6', 33.6, s * 4.4, z1);
}
function fearless(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [8.4, 1.75], flare: 1.3 }), S = p.steel, F = 9;
  g.prism(mir([[-61, 11.5], [-58, 11.9], [-8, 12.1]]), 8.2, F, S, FD, K.DECK); for (const x of [-48, -24]) spotMark(y, x, 0, F + 0.02, 5); dashes(y, -60, -10, 0, F + 0.015, 0.3, 5); two((s) => line(g, [-60, s * 11], [-10, s * 11.2], F + 0.02, 0.25)); gate(y, 1.75, 0.8); net(y, -60, -12, F);
  // Open quarterdeck over the gate machinery, with the capstans.
  two((s) => { house(y, quad(-72, s * 8.6, 4, 2.4), d(-72), 9.6, { rail: 'none' }); g.cyl(-67, s * 5, d(-67), d(-67) + 1, 0.8, 0.8, S, p.roof); });
  house(y, slab(-8, 54, 10.4, 9, 1.4), d(10) - 0.2, 12.4); house(y, slab(-7.4, 51.4, 9.6, 7.9, 1.2), 12.4, 14.6); house(y, slab(-7, 44, 8, 7.4, 1), 14.6, 17.2); house(y, slab(24, 43.6, 6.8, 6.4, 1), 17.2, 19.8); house(y, slab(33, 42.8, 6.2, 5.8, 1), 19.8, 22.4); glaze(y, slab(33, 42.85, 6.25, 5.85, 1), 20.8, 35, 0.95, 1.2); platform(y, 43.4, 0, 19.7, 1.8, 13); two((s) => g.box(39.4, s * 7, 19.7, 5, 2, 0.16, S, p.roof, K.GRATE));
  y.offset(-5.2, () => stack(y, -3.4, 0, 14.4, 22.4, 2.3, 1.7, 2)); y.offset(5.2, () => stack(y, 12.6, 0, 17, 22.4, 2.3, 1.7, 2));
  lattice(y, 16.4, 0, 17.2, 33, 1.8, 0.8, 5); y.mast(16.4, 33, 38.6, [[34, 3.6]]); platform(y, 18.7, 0, 27.4, 4, 3.4); y.fit('t993', 19.6, 0, 27.6); y.mast(36.4, 22.4, 31, [[27, 3.6]], 2.4); platform(y, 37.6, 0, 25, 3, 2.4); stand(y, 't1006', 38.4, 0, 25.2); two((s) => { y.fit('scot', 25.4, s * 4.8, 19.8); y.fit('corvus', 30, s * 5, 19.8, s * 0.6); y.fit('uaa1', 16.4, s * 2.9, 34.1); y.director(9.6, s * 6.2, 17.2, 19.4, 0.9, 0.9); y.director(45.8, s * 4.4, 14.6, 16.8, 0.9, 0.9); });
  // Platforms for launchers and guns, boats at the davits.
  two((s) => { g.box(5.6, s * 8.6, 14.6, 5, 4.4, 2.8, S, p.roof, K.DECK); y.coam(quad(5.6, s * 8.6, 2.5, 2.2), 17.4, 0.7); g.box(48.6, s * 6.6, 14.6, 4.2, 3.8, 0.8, S, p.roof, K.DECK); y.coam(quad(48.6, s * 6.6, 2.1, 1.9), 15.4, 0.7); g.box(40, s * 8.4, 14.6, 3.6, 3.2, 2.6, S, p.roof, K.DECK); y.boat(27.5, s * 10.8, 12.7, 9.6, 2.8); two((q) => g.tube([27.5 + q * 3.6, s * 9, 12.4], [27.5 + q * 3.6, s * 10.8, 15.8], 0.2, 0.16, S, 6)); canisters(y, [20, 21.6, 23.2], 8.9, 14.6); }); falls(y, (x) => (Math.abs(x) < 60 ? 8.6 : 8.6));
  sideNo(y, 'L10'.replace('L', ''), 62, 6.6, 2.8); return finish(y, [14.6, 34, 2.4], { water: 62, n: 20, keep: [[-34, 0, 30]] });
}
function rogov(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [4.6, 2], flare: 1.3 }), S = p.steel;
  // After landing deck, green like the forward spot, over the dock; the hull drops to the long tank deck ahead of the bridge.
  g.prism(mir([[-78.6, 11.2], [-76, 11.6], [-49, 11.9]]), d(-60) - 0.6, 11.2, S, GRN, K.DECK); spotMark(y, -64, 0, 11.22, 6); gate(y, 2, 0.8); net(y, -77, -50, 11.2);
  house(y, slab(-49, 0, 11.7, 11.7, 1), d(-30) - 0.4, 18.9, { rail: 'none' }); g.prism([[0, 11.6], [0, -11.6], [2.6, -10.8], [2.6, 10.8]], d(1) - 0.2, 12, S, S, K.STEEL, [[0, 11.6], [0, -11.6], [0.4, -11.2], [0.4, 11.2]]); two((s) => doorsAft(y, -49.05, s * 4.6, 11.3, 7, 6)); 
  house(y, slab(0, 14.4, 8.2, 7.4, 1), d(8) - 0.2, 9.4); house(y, slab(0, 13.6, 7.8, 7, 1), 9.4, 12.2); house(y, slab(0, 12.6, 7.4, 6.6, 1), 12.2, 15); raise(y, 11, 0, 15, 4, 4, 2.4); 
  // Helicopter ramp down to the forward spot, side galleries, and the bridge standing right across the ship.
  g.prism([[14.4, -3], [22, -3], [22, 3], [14.4, 3]], d(18), d(18) + 0.2, S, S, K.GRATE); g.quad([14.4, -3, 12], [22, -3, 6.6], [22, 3, 6.6], [14.4, 3, 12], shade(S, 0.8), K.GRATE); two((s) => { g.box(-25, s * 11.72, 8, 25, 0.24, 3, shade(S, 0.3), p.dark, K.DARK); for (const x of [-34, -29, -24, -19, -14]) g.box(x, s * 11.8, 8, 0.4, 0.3, 3, S); y.boat(-32, s * 12.1, 8.6, 9, 2.6); g.box(-14.8, s * 11.74, 13.4, 5.6, 0.2, 1.9, shade(S, 0.4), S, K.SLAT); });
  house(y, slab(-37, -0.4, 10.4, 10.4, 1), 18.9, 21.6); house(y, slab(-35, -3, 9, 8.8, 1), 21.6, 25); glaze(y, slab(-35, -2.95, 9.05, 8.85, 1), 23.2, -14, 1, 1.3); platform(y, -1.8, 0, 21.4, 2.4, 22.6); two((s) => g.box(-9.6, s * 9.6, 21.5, 16, 2.4, 3.9, S, p.roof, K.DECK));
  y.offset(0, () => { two((s) => stack(y, -26.4, s * 5, 24.8, 32, 3.8, 2.2, 3)); });
  g.prism(quad(-17, 0, 1.7, 1.7), 25, 42, S, p.roof, K.STEEL, quad(-17, 0, 1, 1)); platform(y, -15.4, 0, 37, 4, 4); g.cyl(-17, 0, 41.9, 42.25, 0.9, 0.75, S, p.roof, K.STEEL, 1, 16); y.fit('headnetc', -17, 0, 42.2); platform(y, -19.2, 0, 36.8, 3.6, 2.6); y.mast(-20.8, 37, 49, [[43, 2.4]]); platform(y, -15.4, 0, 32.4, 3.6, 3.4); y.fit('donkay', -14.8, 0, 32.6); platform(y, -15.4, 0, 28.6, 3.4, 3.2); y.fit('donkay', -14.8, 0, 28.8); tower4(y, [-34.4, -30.4, 1.6], 25, [-33.4, -31.6, 0.7], 37, 5); y.mast(-32.4, 37, 41, [[38, 2.6]]);
  y.fit('popgroup', -40.6, 0, 18.9, Math.PI); g.cyl(-6.6, 0, 25, 27.6, 1.5, 1.4, S, p.roof); y.fit('owlscreech', -6.6, 0, 27.6); two((s) => { y.fit('basstilt', -10, s * 6.4, 25, s * 1.2); y.fit('bellseries', -21, s * 6.8, 25, s * 1.5708); y.fit('pk2', -43.6, s * 7.4, 18.9, s * 1.6); });
  // Rocket launcher for the beach on the starboard side of the forecastle break, gun on the forecastle.
  raise(y, 8.6, 5, 15, 3, 3, 1.6); g.box(8.6, 5, 16.6, 2.6, 2.6, 1.6, S, shade(S, 1.1)); for (let i = 0; i < 20; i++) g.tube([9.9, 4 + (i % 5) * 0.5, 16.9 + Math.floor(i / 5) * 0.33], [10.1, 4 + (i % 5) * 0.5, 16.95 + Math.floor(i / 5) * 0.33], 0.14, 0.14, DK, 7, K.DARK);
  spotMark(y, 33.5, 0, d(33) + 0.04, 5.4); g.box(34, 0, d(33) - 0.02, 22, 15, 0.04, GRN, GRN, K.DECK); two((s) => net(y, 18, 50, d(30))); y.mast(58.6, d(58), d(58) + 14, [[d(58) + 11, 1.6]]); doors2(y); sideNo(y, '050', 52, 4.6, 2.4); return finish(y, [-19.8, 40, 2.2], { water: 61, n: 18, keep: [[-62, 0, 18], [34, 0, 16], [65, 0, 6]] });
}
/** Bow doors shown closed, on ships that use the stern dock for their craft. */
function doors2(y: Yard) { const g = y.g, c = shade(y.p.steel, 0.5), L = y.c.L; two((s) => { const p = (x: number, z: number): V3 => { const a = y.hb(x), b = y.wl(x), zd = y.z(x); return [x, s * (b + (a - b) * Math.min(1, Math.max(0, z / zd)) + 0.1), z]; }; const x = L * 0.42; g.tube(p(x, 1), p(x + 1.4, 7.6), 0.09, 0.09, c, 4); g.tube(p(x + 1.4, 7.6), p(L * 0.475, 8), 0.09, 0.09, c, 4); }); }
function type071(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'plan', side: PLA, deck: hex(0x565f64), rake: [11, 2], flare: 1.2 }), S = p.steel, F = 11.1;
  g.prism(mir([[-104.6, 13.2], [-102, 13.6], [-37, 13.9]]), 10.7, F, S, hex(0x3c4449), K.DECK); for (const x of [-86, -56]) spotMark(y, x, 0, F + 0.02, 6.4); dashes(y, -102, -39, 0, F + 0.015, 0.3, 5); two((s) => line(g, [-102, s * 12.6], [-39, s * 13], F + 0.02, 0.25)); gate(y, 2, 0.8); net(y, -102, -40, F);
  // One long house: twin hangar aft, funnels at its edges, bridge block forward, two masts.
  g.prism(slab(-37, 60, 13.6, 11.2, 1.6), d(0) - 0.4, 17, S, p.roof, K.DECK, slab(-36.6, 58.6, 12.9, 10.4, 1.6)); two((s) => doorsAft(y, -36.95, s * 5, F + 0.1, 7.4, 5.8)); house(y, slab(-35, -14, 12.4, 12.4, 1), 17, 20.6); two((s) => { g.cyl(-30, s * 10.4, 20.6, 21.4, 1.5, 1.5, S, p.roof, K.DECK); }); house(y, slab(-14, 14, 8.6, 8.6, 1), 17, 19.6); house(y, slab(14, 56, 11.4, 9.6, 1.4), 17, 20.4); house(y, slab(20, 52, 10, 8.8, 1.4), 20.4, 23.6); glaze(y, slab(20, 52.05, 10.05, 8.85, 1.4), 21.9, 36, 1, 1.3); house(y, slab(24, 42, 6.4, 6, 1), 23.6, 26);
  two((s) => { stack(y, -8, s * 9.6, 16.8, 26.4, 4.2, 2.2, 3); g.box(47, s * 11.7, 20.1, 4.2, 4.4, 0.5, S, p.roof, K.DECK); g.prism(quad(47, s * 10.4, 1.9, 1.4), 17.4, 20.1, S, S, K.STEEL, quad(47, s * 11.6, 1.9, 2.1)); for (const x of [2, 11]) y.boat(x, s * 11.4, 17.3, 7.4, 2.4); g.box(6, s * 13.4, 12.4, 22, 0.24, 2.8, shade(S, 0.35), S, K.DARK); });
  g.prism(quad(30, 0, 3, 3), 26, 40, S, p.roof, K.STEEL, quad(30, 0, 1.3, 1.3)); g.cyl(30, 0, 39.9, 40.25, 0.9, 0.75, S, p.roof, K.STEEL, 1, 16); y.fit('t382', 30, 0, 40.2); y.mast(27.4, 34, 45, [[41, 3], [43, 1.8]]); g.prism(quad(-20, 0, 2.6, 2.6), 20.6, 34, S, p.roof, K.STEEL, quad(-20, 0, 1.2, 1.2)); y.fit('sps64', -20, 0, 34); y.fit('t344', 38.6, 0, 26); y.fit('t344', -28, 0, 20.6, Math.PI); platform(y, 33.6, 0, 33.4, 3, 3); y.fit('donkay', 34, 0, 33.6); two((s) => { y.fit('wsc6', 22.4, s * 6.8, 23.6); y.fit('srboc', 54, s * 7.4, 20.4, s * 0.7); whip(y, 44, s * 8, 23.6, 9); canisters(y, [16.6, 18.2, 19.8], 10.4, 20.4); }); raise(y, 0, 0, 19.6, 3, 3, 2); y.crane(0, 0, 21.6, 3.4, 10, 9.4, 25);
  g.cyl(72, 0, d(72) - 0.1, 14.4, 2.2, 2.2, S, p.roof, K.STEEL, 1, 24); sideNo(y, '998', 80, 9.4, 3.6); return finish(y, [26.8, 38, 2.4], { water: 80, n: 22, keep: [[-70, 0, 36], [72, 0, 6]] });
}

/* ---- Tank landing ships and transports ---- */
function newport(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [9, 1.6], flare: 1.4 }), S = p.steel, F = d(-60);
  spotMark(y, -62, 0, F + 0.03, 5); dashes(y, -78, -46, 0, F + 0.02, 0.25, 4); gate(y, 1.6, 0.4);
  // Causeway sections hung flat against the sides aft.
  two((s) => { for (const x of [-64, -36.5]) { const w = y.hb(x); g.box(x, s * (w + 0.75), 2, 27, 1.4, 6.4, hex(0x6f787c), hex(0x4b5255)); for (let i = -2; i <= 2; i++) g.box(x + i * 5.4, s * (w + 1.48), 2, 0.3, 0.1, 6.4, DK); g.box(x, s * w, 8.4, 25, 1, 0.5, S, p.roof); } });
  house(y, slab(-34, 6, 7.6, 7.8, 0.9), F, 11.4); two((s) => { raise(y, -24.6, s * 5.4, 11.4, 3, 3, 1.6); y.crane(-24.6, s * 5.4, 13, 3.4, -40, s * 6.4, 18); });
  // The funnels differ: a narrow one to port, a long one to starboard.
  y.offset(5, () => stack(y, -30.6, 0, 11.2, 21, 1.3, 1.1, 1)); y.offset(-5, () => stack(y, -19.8, 0, 11.2, 21, 3.8, 1.3, 3)); 
  house(y, slab(4.6, 30.4, 8.6, 8, 1.1), d(10) - 0.1, 11.4); house(y, slab(5, 29.4, 8.4, 7.6, 1.1), 11.4, 14); house(y, slab(6, 28.6, 9, 7.4, 1.1), 14, 16.6); two((s) => y.coam(quad(9.2, s * 7.6, 2.6, 2.2), 16.6, 1)); house(y, slab(17, 27.6, 6, 5.6, 0.9), 16.6, 19.8); glaze(y, slab(17, 27.65, 6.05, 5.65, 0.9), 18, 18.4, 0.95, 1.2); platform(y, 27.4, 0, 16.5, 2.8, 15);
  y.mast(15.6, 16.6, 37, [[29, 4], [32.4, 2.6]], 2.8); platform(y, 16.8, 0, 26, 3.4, 3.2); y.fit('sps10', 17.2, 0, 26.2); y.fit('sps64', 22, 0, 19.8); two((s) => { y.fit('mk51', 20, s * 4, 19.8, s * 0.6); y.fit('srboc', 12.8, s * 3, 16.6, s * 0.8); }); falls(y, (x) => d(x)); canisters(y, [-12, -10.4, -8.8, 1], 5.4, 11.4);
  // Bow: ramp on its rails between the derrick arms that reach out ahead of the stem.
  for (let i = 0; i < 9; i++) g.box(39 + i * 3.7, 0, d(39 + i * 3.7) - 0.05, 0.4, 5, 0.3, S); two((s) => { g.tube([62, s * 5.9, d(62) - 0.3], [89, s * 4.4, 19.4], 0.85, 0.6, S, 10); g.tube([75.6, s * 4.8, d(75) - 0.2], [79, s * 5, 15.8], 0.5, 0.42, S, 8); g.tube([66, s * 5.6, 12.6], [60, s * 5.2, d(60)], 0.3, 0.3, S, 6); g.tube([88.6, s * 4.4, 19.2], [88.6, s * 4.4, 16.4], 0.06, 0.06, DK, 4); g.cyl(58, s * 6.2, d(58), d(58) + 1.4, 0.9, 0.9, S, p.roof); }); g.tube([88.8, -4.4, 19.4], [88.8, 4.4, 19.4], 0.5, 0.5, S, 8); g.tube([77, -5, 14.6], [77, 5, 14.6], 0.3, 0.3, S, 6);
  sideNo(y, '1179', 56, 6.6, 2.8); y.anchors(66, 72, 1.6, 2.2, 0.6); y.flag('USA', 14.2, 31, 2.2); y.clutter(-76, 40, 18, [[-62, 0, 14], [-12, 0, 22], [17, 0, 16]]); return y;
}
function lst2(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'USA', side: HAZE, deck: hex(0x53616d), rake: [3.4, 0.6], flare: 1 }), S = p.steel;
  // Everything lives aft: crew house, wheelhouse, open conning tower.
  house(y, slab(-43, -20, 5, 5.2, 0.8), d(-30), 8.4, { rail: 'open' }); house(y, slab(-35.6, -27, 3.6, 3.2, 0.7), 8.4, 10.8); g.prism(slab(-34.6, -29.2, 2.4, 2.2, 0.6), 10.8, 12.9, S, p.roof, K.DECK); y.coam(slab(-34.8, -29, 2.6, 2.4, 0.6), 12.9, 1); for (const yy of [-1.6, 0, 1.6]) g.box(-26.98, yy, 9.6, 0.08, 0.9, 0.5, DK, DK, K.GLASS); y.tub(-46.5, 0, d(-46), 9.2, 2.3); g.box(-42, 0, 8.4, 7, 2.2, 0.3, S, p.roof);
  y.mast(-32, 8.4, 24.6, [[19.4, 2.6], [22, 1.4]]); platform(y, -31.6, 0, 20.6, 1.8, 1.8); y.fit('sg', -31.4, 0, 20.8); two((s) => { g.tube([-38, s * 2.2, 8.4], [-38.4, s * 2.2, 11.6], 0.36, 0.34, DK, 9, K.DARK); y.light(-30, s * 1.7, 12.9); });
  // Main deck: vehicle hatch, ramp down to the tank deck, ventilators in two rows, king posts, lashing rails.
  y.hatch(26, d(26), 6.6, 3.6); g.box(4, 0, d(4), 7, 4.4, 0.35, S, hex(0x6f6a58), K.CANVAS); two((s) => { for (let i = 0; i < 8; i++) { const x = -14 + i * 6; g.cyl(x, s * 6.4, d(x), d(x) + 1.7, 0.42, 0.42, S, shade(S, 1.1)); g.cyl(x, s * 6.4, d(x) + 1.7, d(x) + 2.1, 0.62, 0.62, S, shade(S, 1.1)); } for (const x of [-12, -4, 12, 18]) line(g, [x, s * 4.8], [x, s * 1], d(x) + 0.03, 0.12, DK); y.raft(-22, s * 4.2, 8.5); y.raft(-10, s * 6.6, d(-10)); y.raft(16, s * 6.6, d(16)); }); g.box(-14.6, 0, d(-14), 1.6, 1.6, 2, S, p.roof);
  // Forecastle: gun tubs, anchor windlass house and the doors.
  y.tub(43.4, 0, d(43) - 0.2, 9.6, 2.3); g.box(36.2, 0, d(36), 3.4, 3, 2, S, p.roof); y.mast(48.6, d(48), d(48) + 5.4, []); two((s) => { for (const x of [37.5, 31.5]) g.cyl(x, s * (x > 34 ? 4.7 : 5.6), d(x) - 0.4, x > 34 ? 8.8 : 8.1, 0.5, 0.5, S, p.roof); }); doors(y); falls(y, (x) => d(x)); sideNo(y, '325', 33, 4.2, 1.7, hex(0xd8dad6));
  // Stern anchor and its winch, used to haul her off the beach.
  g.box(-48.2, 0, d(-48), 1.6, 2, 1, S, p.roof); g.tube([-50.3, 0, d(-49.8)], [-50.3, 0, 3.4], 0.12, 0.12, DK, 5); g.box(-50.4, 0, 3, 0.4, 2.2, 0.6, DK); y.flag('USA', -33, 21, 1.6); return y;
}
function haskell(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'USA', side: HAZE, deck: hex(0x53616d), rake: [5.4, 5], flare: 1.4 }), S = p.steel;
  // Superstructure amidships in three steps, with the bridge at its forward end.
  house(y, slab(-16.6, 7.4, 8.4, 8.2, 1), d(0), 10.6); house(y, slab(-15.6, 7, 8, 7.8, 1), 10.6, 13.4); house(y, slab(-7.6, 6.8, 5.6, 5.2, 0.9), 13.4, 16); y.coam(slab(1.6, 6.8, 5.4, 5.2, 0.8), 16, 1.1); for (let i = -3; i <= 3; i++) g.box(6.84, i * 1.4, 14.6, 0.08, 0.95, 0.65, DK, DK, K.GLASS); two((s) => { g.box(4.6, s * 6.6, 13.4, 3.4, 2.6, 0.16, S, p.roof); y.coam(quad(4.6, s * 6.8, 1.7, 1.3), 13.5, 1); });
  y.funnel(-3, 13.4, 21.4, 2.5, 2.1, 0.3, 1); two((s) => { for (const x of [-8.6, 2]) { g.cyl(x, s * 4.4, 13.4, 15.6, 0.5, 0.5, S, null); g.tube([x - 0.3, s * 4.4, 15.8], [x + 0.9, s * 4.4, 16], 0.62, 0.78, S, 9); } });
  // Holds, king posts with booms, and the masts.
  for (const [x, l] of [[-27, 9], [-42, 8], [21, 9], [37, 8]]) y.hatch(x, d(x), l, 6.2); y.derricks(-35.6, d(-35), 13, 3.6, [-8, 9]); y.derricks(28.4, d(28), 13, 3.6, [9, -8]); y.derricks(-16.8, d(-16), 10, 4.6, [-8]); y.mast(-35.6, d(-35) + 12, 34, [[27, 3]]); y.mast(28.4, d(28) + 12, 34, [[27, 3.2], [30.4, 1.8]]); platform(y, 29.4, 0, 28.6, 2.2, 2.2); y.fit('sg', 29.8, 0, 28.8); platform(y, 28.4, 0, 33.9, 1.6, 1.6); y.fit('sc2', 28.4, 0, 34.1);
  // Guns: five-inch right aft, forties in tubs above it and on the bow, twenties along the boat deck.
  g.cyl(-62.4, 0, d(-62) - 0.3, 10.4, 2.6, 2.6, S, p.roof, K.DECK); house(y, slab(-57, -45.4, 4.6, 4.6, 0.8), d(-50), 11.4); y.tub(-54, 0, 11.4, 13, 2.8); y.tub(-48.4, 0, 11.4, 11.8, 2.3); two((s) => { y.tub(54, s * 4, d(54) - 0.3, 12.6, 2.3); }); g.cyl(59.5, 0, d(59), 14.2, 1.4, 1.4, S, p.roof); y.tub(59.5, 0, 13.6, 14.2, 2.4); y.fit('mk51', 56.6, 0, 13); g.cyl(56.6, 0, d(56), 13, 0.7, 0.7, S, p.roof); y.fit('mk51', -50.8, 2.6, 11.4, Math.PI);
  two((s) => { for (const x of [-40, 14, 30]) y.raft(x, s * 7.6, d(x)); for (const x of [-38, -10, 12, 32]) { const w = y.hb(x); for (let i = 0; i < 7; i++) g.tube([x - 3 + i, s * (w + 0.12), d(x) + 0.6], [x - 3 + i, s * (y.wl(x) + (w - y.wl(x)) * 0.35 + 0.18), 1.2], 0.03, 0.03, hex(0x8a7c5c), 3); } }); falls(y, (x) => d(x)); sideNo(y, '117', 50, 6.2, 2.6, hex(0xd8dad6)); return finish(y, [-35.95, 27, 2], { n: 16, keep: [[-62, 0, 5], [55, 0, 9], [-50, 0, 8], ...AMPH.haskell.davits.map((q): [number, number, number] => [q.x, q.y, 7])] });
}
function ropucha(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [3, 1], flare: 1 }), S = p.steel;
  // After gun on a low house, director tower, twin funnels, mast, bridge; the forward gun stands on the end of the long house.
  house(y, slab(-43, -34, 5, 5.4, 0.8), d(-40), 8); g.cyl(-40, 0, 7.8, 8, 2.1, 2.1, S, p.roof, K.DECK, 1, 24); house(y, slab(-34, 18, 6.4, 6.2, 1), d(-20) - 0.3, 9.2); g.cyl(14.6, 0, 9, 9.2, 2.1, 2.1, S, p.roof, K.DECK, 1, 24); house(y, slab(-34, 4, 5.4, 5.2, 0.9), 9.2, 11.8); 
  g.cyl(-32, 0, 11.8, 14.8, 1.6, 1.2, S, p.roof, K.STEEL, 0.9); platform(y, -32, 0, 14.6, 3.4, 3.4); y.fit('muffcob', -32, 0, 14.8, Math.PI); two((s) => stack(y, -25.6, s * 3.2, 11.6, 16.4, 2.6, 1.5, 2, 0.4)); house(y, slab(-8, 2, 5.6, 5.2, 1), 11.8, 14.4); glaze(y, slab(-8, 2.05, 5.65, 5.25, 1), 12.7, -5, 0.9, 1.15); two((s) => g.box(-2.6, s * 5.8, 11.7, 4.6, 1.4, 0.16, S, p.roof, K.GRATE));
  tower4(y, [-19.6, -16, 1.4], 11.8, [-18.6, -17, 0.6], 22, 6); y.mast(-17.8, 22, 26.4, [[22.8, 2.8]]); y.fit('strutcurve', -17.8, 0, 26.4); platform(y, -15.6, 0, 18, 2.4, 2.4); y.fit('donkay', -15.2, 0, 18.2); g.box(-13.4, 0, 14.2, 0.2, 0.2, 0.2, S); y.fit('palmfrond', -2, 0, 14.4); two((s) => { y.boat(-13, s * 6.2, 12.1, 7.4, 2.3); two((q) => g.tube([-13 + q * 2.6, s * 4.9, 11.8], [-13 + q * 2.6, s * 6.2, 14.4], 0.16, 0.13, S, 6)); y.raft(8, s * 4.8, 9.3); y.raft(5.6, s * 4.8, 9.3); whip(y, 0.6, s * 4.6, 14.4, 7); g.box(11, s * 3.4, 9.2, 2, 1.4, 1.2, S, p.roof); });
  // Loading hatch and windlass forward, ramp housing aft, seams of the bow doors.
  g.box(28, 0, d(28), 14, 5.4, 0.5, S, shade(p.roof, 0.9), K.DECK); for (let i = 0; i < 5; i++) g.box(23 + i * 2.6, 0, d(28) + 0.5, 0.2, 5.4, 0.12, S); two((s) => { for (const x of [22, 40]) g.cyl(x, s * 4.6, d(x), d(x) + 1.2, 0.6, 0.6, S, p.roof); }); g.box(-56.3, 0, 0.9, 0.3, 5.4, 3.7, shade(S, 0.75), S, K.SLAT); two((s) => g.box(-54.6, s * 3.4, d(-54), 3, 0.7, 1.6, S)); doors(y); sideNo(y, '127', 38, 4.4, 1.9); for (const z of [21.4, 23]) g.tube([-19.6, 0, z], [-17.8, 0, z], 0.07, 0.07, S, 5); return finish(y, [-19.6, 23, 1.6], { n: 14, keep: [[28, 0, 9], [14, 0, 6]] });
}
function alligator(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [4, 1.6], flare: 1.4 }), S = p.steel;
  // Machinery and bridge aft over the raised after deck, as in a coaster.
  house(y, slab(-34, -11.6, 6.4, 6, 1), d(-30), 12); house(y, slab(-32, -12, 5.8, 5.6, 1), 12, 14.8); house(y, slab(-26, -12.6, 5.4, 5.2, 1), 14.8, 17.6); house(y, slab(-21, -13, 5, 4.8, 0.9), 17.6, 20.4); glaze(y, slab(-21, -12.95, 5.05, 4.85, 0.9), 18.8, -20, 0.95, 1.15); two((s) => g.box(-15, s * 6, 17.5, 4, 2.2, 0.16, S, p.roof, K.GRATE)); stack(y, -28.6, 0, 14.6, 22, 3, 2, 2, 0.4);
  y.mast(-19.4, 20.4, 33, [[27, 3], [30, 1.8]], 1.8); platform(y, -18.2, 0, 24.4, 2.6, 2.4); y.fit('donkay', -17.8, 0, 24.6); y.fit('palmfrond', -14.6, 0, 20.4); g.prism(slab(-11.6, -4.6, 3, 2.8, 0.8), d(-8), 11.6, S, p.roof, K.DECK); y.coam(slab(-11, -4.6, 3, 2.8, 0.8), 11.6, 1);
  // Two hatches worked by a goalpost and by cranes, then the rocket launcher on the forecastle.
  for (const x of [1.6, 19]) { g.box(x, 0, d(x), 13, 7.4, 1, S, shade(p.roof, 0.95), K.DECK); for (let i = 1; i < 5; i++) g.box(x - 6.5 + i * 2.6, 0, d(x) + 1, 0.18, 7.4, 0.1, S); } two((s) => { g.tube([10.2, s * 4.6, d(10)], [10.2, s * 4.6, 21], 0.45, 0.32, S, 9); for (const r of [-9, 9]) g.tube([10.2 + Math.sign(r) * 0.5, s * 4.4, d(10) + 1.6], [10.2 + r, s * 2.2, d(10) + 5.4], 0.2, 0.14, S, 6); y.boat(-24, s * 7, 12.4, 7.6, 2.4); two((q) => g.tube([-24 + q * 2.8, s * 5.8, 12], [-24 + q * 2.8, s * 7, 15], 0.17, 0.13, S, 6)); y.raft(-30, s * 4.6, 14.9); }); g.tube([10.2, -4.6, 20.6], [10.2, 4.6, 20.6], 0.32, 0.32, S, 8);
  raise(y, 42.6, 0, d(42), 4, 4, 1.4); g.cyl(42.6, 0, d(42) + 1.4, d(42) + 2.2, 0.8, 0.7, S, p.roof); g.box(42.6, 0, d(42) + 2.2, 2.6, 2.8, 1.5, S, shade(S, 1.1)); for (let i = 0; i < 20; i++) g.tube([43.9, -1.1 + (i % 5) * 0.55, d(42) + 2.45 + Math.floor(i / 5) * 0.33], [44, -1.1 + (i % 5) * 0.55, d(42) + 2.45 + Math.floor(i / 5) * 0.33], 0.14, 0.14, DK, 7, K.DARK);
  g.box(-55.9, 0, 1.2, 0.3, 5, 5, shade(S, 0.75), S, K.SLAT); two((s) => y.crane(-41, s * 4, d(-41), 4, -34, s * 5.4, d(-41) + 6)); y.mast(50.4, d(50), d(50) + 5, []); doors(y); sideNo(y, '148', 34, 5.4, 2); for (const z of [26.8, 28.6]) g.tube([-21.4, 0, z], [-19.4, 0, z], 0.07, 0.07, S, 5); return finish(y, [-21.4, 28.6, 1.7], { water: 38, n: 12, keep: [[10, 0, 17], [42, 0, 5]] });
}

const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const HULLS_AMPH: Record<string, Entry> = {
  tarawa: e(tarawa, 'usn80', [[-18, -11.2, 38.6], [3.2, -12, 38.6]]), wasp: e(wasp, 'usn80', [[1, -12.4, 37.6], [-27, -12.4, 36.6]]), america: e(america, 'usn80', [[-1.6, -13, 37.4], [-25.6, -13, 36.8]]), ocean: e(ocean, 'rn80', [[-4, -11.2, 31]]),
  whidbey: e(whidbey, 'usn80', [[28.4, 5.6, 29.6], [28.4, -5.6, 29.6]]), austin: e(austin, 'usn80', [[-11.6, 5.4, 28], [8, -5.4, 28]]), sanantonio: e(sanantonio, 'usn80', [[16.6, 7.6, 24.4], [-17.4, -7.6, 24.4]]), sanantoniobmd: e(sanantonio, 'usn80', [[16.6, 7.6, 24.4], [-17.4, -7.6, 24.4]]), fearless: e(fearless, 'rn80', [[-3.4, -5.2, 22.4], [12.6, 5.2, 22.4]]), rogov: e(rogov, 'ussr', [[-26.4, 5, 32], [-26.4, -5, 32]]), type071: e(type071, 'plan', [[-8, 9.6, 26.4], [-8, -9.6, 26.4]]),
  newport: e(newport, 'usn80', [[-30.6, 5, 21], [-19.8, -5, 21]]), lst2: e(lst2, 'USA', [[-38, 2.2, 11.6]]), haskell: e(haskell, 'USA', [[-3.3, 0, 21.4]]), ropucha: e(ropucha, 'ussr', [[-26, 3.2, 16.4], [-26, -3.2, 16.4]]), alligator: e(alligator, 'ussr', [[-29, 0, 22]]),
};
