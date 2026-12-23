import { kievIsland } from './hulls_soviet.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { circle, crt, dish, lattice, panel, pit, tower, whip, windows } from './hulls_mod.ts';
import { BOOT, DK, RED, WHITE, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { DECKS } from '../sim/deck.ts';
import { Yard } from './yard.ts';

interface Flat { paint: string; side: V3; deck: V3; kind: number; /** deck outline from stern to bow and back, counter-clockwise */ edge: P2[]; /** hangar walls: from, to, half-width aft and forward */ box: [number, number, number, number][]; roof?: V3; /** weather deck forward */ fore?: V3 }
const mirror = (h: P2[]): P2[] => [...h.map(([a, b]): P2 => [a, -b]), ...[...h].reverse()];
/** Hull, hangar sides, flight deck and lifts. The rest of the ship goes on top. */
function flat(c: ShipClass, o: Flat) {
  const p = o.roof ? { ...PAINT[o.paint], roof: o.roof } : PAINT[o.paint], y = new Yard(c, p, o.fore ?? o.deck, K.DECK), g = y.g, Z = DECKS[c.id].z; y.hull(o.side, BOOT, RED, 0.4, c.L * 0.026, c.L * 0.016); y.rails(c.L * 0.42, c.L * 0.485, 2.2);
  for (const [a, b, w0, w1] of o.box) y.tier(a, b, w0, w1, y.z((a + b) / 2) - 0.4, Z - 1, { ch: 1.4, rail: false }); g.prism(o.edge, Z - 1.1, Z, shade(p.steel, 0.9), o.deck, o.kind);
  for (const l of DECKS[c.id].lifts) { const k = 0.14; g.box(l.x, l.y, Z + 0.004, l.l, l.w, 0.02, p.dark, shade(o.deck, 0.5)); g.box(l.x, l.y, Z + 0.006, l.l - k * 2, l.w - k * 2, 0.03, p.steel, shade(o.deck, 0.93), o.kind); }
  // Shutters and vents along the hangar, and the sponsons under the guns.
  for (const [a, b, w] of o.box) for (let x = a + 5; x < b - 5; x += 8.4) two((s) => g.box(x, s * (w + 0.02), Z - 4.4, 4.2, 0.12, 2.2, shade(p.steel, 0.6), shade(p.steel, 0.8), K.DARK));
  for (const m of c.mounts) if (Math.abs(m.y) > c.B * 0.44 && m.z < Z + 1 && c.type === 'CV') { const r = m.w === 'us20' ? 1.5 : m.w.startsWith('uk45') ? 3.6 : m.w === 'us5_38o' ? 3.7 : 2.7; g.cyl(m.x, m.y, m.z - 0.7, m.z, r, r, p.steel, p.roof, K.DECK); g.box(m.x, m.y * 0.84, m.z - 0.8, r * 1.8, Math.abs(m.y) * 0.34, 0.75, p.steel, p.roof, K.DECK); if (!m.w.startsWith('uk45')) g.ring(m.x, m.y, m.z - 0.1, m.z + 0.95, r, 0.1, p.steel); g.cyl(m.x, m.y * 0.9, m.z - 3.6, m.z - 0.7, r * 0.35, r * 0.35, p.steel, null, K.STEEL, 1.9); }
  return { y, g, p, Z };
}
const dashes = (y: Yard, x0: number, x1: number, yy: number, z: number, w = 0.3, r = 0, step = 7.2) => { for (let x = x0; x < x1; x += step) { const a = yy + (x - x0) * Math.tan(r), b = yy + (x + step * 0.5 - x0) * Math.tan(r); y.g.prism([[x, a - w / 2], [x + step * 0.5, b - w / 2], [x + step * 0.5, b + w / 2], [x, a + w / 2]], z, z + 0.03, WHITE, WHITE, K.CANVAS); } };
const wires = (y: Yard, xs: number[], w: number, z: number) => { for (const x of xs) { y.g.box(x, 0, z + 0.03, 0.09, w * 2, 0.04, DK, DK); two((s) => y.g.box(x, s * (w + 0.4), z, 0.7, 0.5, 0.18, y.p.steel, y.p.dark)); } };

function enterprise(c: ShipClass) {
  const wood = hex(0x4f5d69), { y, g, p, Z } = flat(c, { paint: 'USA', side: hex(0x4f5f70), deck: wood, kind: K.FLIGHT, roof: hex(0x5f6e7d), box: [[-106, 92, 11.6, 11.8]], edge: mirror([[-121, 11], [-118, 13], [-96, 14.4], [92, 14.4], [108, 12.6], [120, 10.6]]) });
  dashes(y, -112, 112, 0, Z); two((s) => dashes(y, -112, 104, s * 10.4, Z, 0.16, 0, 9)); wires(y, [-104, -98, -92, -86, -80, -74, -68, 74, 81, 88], 12, Z); for (const x of [-119.6, 118.6]) g.box(x, 0, Z - 0.02, 2, 21, 0.05, p.steel, p.roof); for (const x of [98, 106, 113, -112]) two((s) => g.tube([x, s * 4.6, y.z(x)], [x, s * 7, Z - 1], 0.42, 0.34, p.steel, 8));
  for (const [a, b] of [[-78, -46], [-42, 36], [50, 74]] as const) two((s) => { if (s < 0 && a === -42) return; g.box((a + b) / 2, s * 15.6, Z - 1.8, b - a, 2, 0.3, p.steel, p.roof, K.GRATE); g.box((a + b) / 2, s * 16.6, Z - 1.5, b - a, 0.1, 0.95, p.steel, shade(p.steel, 1.2)); });
  g.box(12, -14.6, Z - 1.4, 56, 5.4, 1.4, p.steel, p.roof, K.DECK); y.offset(-13.6, () => {
    const g = y.g;
    y.tier(-13, 38, 3, 2.8, Z, Z + 2.9, { ch: 1 }); y.tier(8, 30, 2.8, 2.4, Z + 2.9, Z + 5.8, { ch: 1 }); y.tier(12, 28, 2.6, 2.2, Z + 5.8, Z + 8.6, { ch: 1 }); y.tier(14, 27, 3, 2.4, Z + 8.6, Z + 11.2, { ch: 1 }); windows(y, 17, 27, 2.3, Z + 9.4); y.coam([[15, -2.6], [26, -2.2], [26, 2.2], [15, 2.6]], Z + 11.2, 1);
    y.funnel(-1.5, Z + 2.6, Z + 15.4, 7.4, 2.3, 0.2, 1.1); y.director(24, 0, Z + 11.2, Z + 14.6, 1.5, 2, true); y.director(-10, 0, Z + 5, Z + 8.6, 1.5, 2, true); y.tub(34, 0, Z, Z + 2.9, 2.7); y.tub(-9, 0, Z, Z + 2.9, 2.7);
    two((s) => { g.tube([18, s * 1.6, Z + 11], [16, 0, Z + 22], 0.28, 0.22, p.steel, 7); y.light(10, s * 2.2, Z + 5.9); }); y.mast(16, Z + 11, Z + 27, [[Z + 18, 3.6], [Z + 22, 2.4]], 0); y.turn('search', 17, 0, Z + 20, 4.8, () => y.g.box(17, 0, Z + 20, 0.4, 4.8, 4.4, shade(p.steel, 0.85), shade(p.steel, 1.25), K.GRATE)); y.flag('USA', 14.6, Z + 24, 2.4);
  }); y.crane(-20, -13, Z, 7, 8, 0, Z + 9); y.anchors(104, 113, 1.4, 2, 0.8); return y;
}
function illustrious(c: ShipClass) {
  const { y, g, p, Z } = flat(c, { paint: 'Britain', side: hex(0x747f84), deck: hex(0x5b6365), kind: K.DECK, box: [[-104, 92, 12.8, 12.4]], edge: mirror([[-114, 7.6], [-108, 11.6], [-92, 14], [84, 14], [98, 11], [108, 7.4]]) });
  dashes(y, -104, 100, 0, Z); two((s) => dashes(y, -90, 82, s * 9.6, Z, 0.18, 0, 8)); wires(y, [-100, -93, -86, -60, -53, -46, 20, 27], 11.6, Z); g.prism([[-114, -7.5], [-107, -11.6], [-107, 11.6], [-114, 7.5]], Z - 0.05, Z + 0.03, p.steel, shade(p.roof, 0.9)); circle(g, 30, 0, Z, 4, 0.35);
  g.box(18, -14.6, Z - 1.3, 72, 5, 1.3, p.steel, p.roof, K.DECK); y.offset(-13, () => {
    const g = y.g;
    y.tier(-18, 49, 2.9, 2.7, Z, Z + 2.8, { ch: 1 }); y.tier(12, 43, 2.8, 2.5, Z + 2.8, Z + 5.4, { ch: 1 }); y.tier(18, 37, 2.7, 2.3, Z + 5.4, Z + 8, { ch: 1 }); y.tier(20, 35, 2.9, 2.4, Z + 8, Z + 10.4, { ch: 1 }); windows(y, 24, 35, 2.4, Z + 8.8); y.coam([[21, -2.6], [34, -2.2], [34, 2.2], [21, 2.6]], Z + 10.4, 1);
    y.funnel(4, Z + 2.6, Z + 13.4, 5.6, 2.3, 0.3, 1.1); y.director(29, 0, Z + 10.4, Z + 13.4, 1.4, 1.8, false); y.director(-10, 0, Z + 2.8, Z + 6, 1.3, 1.7, false); y.tub(45, 0, Z, Z + 2.8, 2.6); y.tub(40, 0, Z + 2.8, Z + 5.4, 2.6); y.tub(-14, 0, Z, Z + 2.8, 2.6);
    two((s) => { g.tube([17.4, s * 1.8, Z + 5], [16, 0, Z + 18], 0.3, 0.22, p.steel, 7); y.light(14, s * 2, Z + 5.5); }); y.mast(16, Z + 5, Z + 27, [[Z + 16, 4], [Z + 21, 2.6]], 0); g.cyl(16, 0, Z + 13, Z + 14.6, 1.3, 1.3, p.steel, p.roof); y.flag('Britain', 14.4, Z + 22, 2.4); for (let i = 0; i < 3; i++) y.raft(-4 + i * 3, 2.4, Z + 2.9);
  }); y.crane(-22, -13, Z, 6, -10, 0, Z + 8); two((s) => { for (const x of [-20, 6, 20]) y.boat(x, s * 15.2, 8.4, 9, 2.6); }); y.anchors(96, 105, 1.3, 1.8, 0.8); return y;
}
function invincible(c: ShipClass) {
  const deck = hex(0x4c5553), { y, g, p, Z } = flat(c, { paint: 'rn80', side: hex(0x7d878c), deck, kind: K.DECK, box: [[-100, 74, 12.9, 11.4]], edge: [[-103, -13], [-98, -15.4], [62, -15.4], [76, -8], [84, 1], [84, 13.4], [70, 15.4], [-98, 15.4], [-103, 13]] });
  // The ramp: a curved wedge at the port bow.
  const n = 9, x0 = 56, x1 = 84, rise = (k: number) => 2.4 * k * k; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, za = Z + rise(a) + 0.02, zb = Z + rise(b) + 0.02, L0 = 1.4, L1 = 12.6; g.quad([xa, L0, za], [xb, L0, zb], [xb, L1, zb], [xa, L1, za], shade(deck, 1.06), K.DECK); g.quad([xa, L1, za], [xb, L1, zb], [xb, L1, Z], [xa, L1, Z], p.steel, K.STEEL); g.quad([xa, L0, Z], [xb, L0, Z], [xb, L0, zb], [xa, L0, za], p.steel, K.STEEL); } g.quad([x1, 1.4, Z], [x1, 12.6, Z], [x1, 12.6, Z + 2.42], [x1, 1.4, Z + 2.42], shade(p.steel, 0.85), K.STEEL);
  dashes(y, -96, 54, 6.4, Z + 0.01, 0.5, 0, 9); for (const yy of [0.6, 12.4]) dashes(y, -96, 56, yy, Z + 0.01, 0.2, 0, 4); for (const x of [-84, -66, -48, -30, -12, 6]) circle(g, x, 6.4, Z + 0.01, 4.2, 0.35);
  y.offset(-12.2, () => {
    const g = y.g;
    y.tier(-50, 40, 2.9, 2.8, Z, Z + 3, { ch: 0.8 }); y.tier(-46, 37, 2.9, 2.7, Z + 3, Z + 6, { ch: 0.8 }); y.tier(20, 36, 2.8, 2.4, Z + 6, Z + 9.4, { ch: 0.8 }); windows(y, 25, 36, 2.4, Z + 7.6); y.tier(-10, 10, 2.6, 2.6, Z + 6, Z + 8.4, { ch: 0.7 }); y.tier(-44, -32, 2.6, 2.4, Z + 6, Z + 8.4, { ch: 0.7 });
    for (const x of [13.4, -22]) { g.prism(quad(x, 0, 3.6, 2.1), Z + 6, Z + 13.2, p.steel, shade(p.roof, 0.6), K.STEEL, quad(x, 0, 3.2, 1.8)); for (const q of [-1.5, 1.5]) pit(y, x + q, 0, Z + 13.1, 1); }
    for (const x of [30, -38]) { const z = x > 0 ? Z + 9.4 : Z + 8.4; g.cyl(x, 0, z, z + 1.6, 1.6, 1.7, p.steel, null); dome(g, x, 0, z + 1.5, 1.9, 2.4, WHITE); } g.tube([19, 0, Z + 6], [19, 0, Z + 25], 1.2, 0.5, p.steel, 12); y.mast(19, Z + 23, Z + 32, [[Z + 26, 3.6]], 0); panel(y, 20.4, 0, Z + 19, 4.6, 1.8, 0.1, 0.4); g.tube([-4, 0, Z + 8], [-4, 0, Z + 22], 1.1, 0.4, y.p.steel, 11); y.mast(-4, Z + 20, Z + 29, [[Z + 24, 3]], 0); panel(y, -34, 0, Z + 11.4, 9, 3, 0.15, 0.4); g.cyl(-34, 0, Z + 8.4, Z + 11.4, 0.8, 0.6, p.steel, p.roof);
    for (const x of [6, -14, -28]) crt(y, x, 1.4, Z + 6); whip(y, 34, 1.8, Z + 9.4, 9); y.flag('Britain', -5.4, Z + 24, 2.4);
  }); two((s) => { for (const x of [-60, -30, 20]) y.boat(x, s * 14.4, 9.4, 8, 2.5); }); g.cyl(82, -5, Z - 3, Z + 0.8, 3, 3, p.steel, p.roof, K.DECK); y.anchors(90, 98, 1.3, 2, 0.8); return y;
}
function tarawa(c: ShipClass) {
  const deck = hex(0x474d50), { y, g, p, Z } = flat(c, { paint: 'usn80', side: hex(0x7d868b), deck, kind: K.DECK, box: [[-124, 112, 16.1, 15.4]], edge: [[-116, -17.4], [-114, -17.9], [108, -17.9], [112, -16.4], [112, -7], [126, -6.4], [126, 6.4], [112, 7], [112, 16.4], [108, 17.9], [-116, 17.9], [-127, 8.6], [-127, -8.6]] });
  // Slab sides all the way up, a gate in the stern for the landing craft, vents and boat pockets along the sides.
  g.box(-126.6, 0, 3, 0.5, 21, 9.4, shade(p.steel, 0.82), p.roof, K.SLAT); two((s) => { g.box(-126.2, s * 11.6, 2, 1.4, 1.6, 12, p.steel, p.roof); for (const x of [-34, 30, 58]) { g.box(x, s * 15.7, 9.4, 15, 0.3, 4.6, shade(p.steel, 0.4), p.dark, K.DARK); y.boat(x, s * 16.2, 10.2, 10, 2.8); } });
  g.box(-60, 17.6, Z - 7.6, 15.6, 0.4, 7.2, shade(p.steel, 0.35), p.dark, K.DARK); for (const x of [-67.4, -52.6]) g.box(x, 22.8, Z - 1.6, 0.7, 10.6, 1.4, p.steel, p.roof); g.box(112, 0, 12.2, 8, 12, Z - 13.3, p.steel, p.roof);
  // Landing spots, the tram line that wheels follow, and the foul line along the island.
  for (const x of [-79, -42, -4, 31, 60, 88]) { circle(g, x, 9.6, Z + 0.01, 5.2, 0.35); g.box(x, 9.6, Z + 0.012, 0.35, 5, 0.03, WHITE, WHITE, K.CANVAS); g.box(x + 9, 9.6, Z + 0.012, 5, 0.35, 0.03, WHITE, WHITE, K.CANVAS); } dashes(y, -108, 106, 9.6, Z + 0.005, 0.25, 0, 5); dashes(y, -108, 106, -1.4, Z + 0.01, 0.3, 0, 4); two((s) => g.box(-4, s * 17.2, Z + 0.01, 220, 0.25, 0.03, WHITE, WHITE, K.CANVAS));
  y.offset(-9.6, () => {
    const g = y.g; y.tier(-38, 37, 7, 6.6, Z, Z + 3.2, { ch: 1 }); y.tier(-37, 36, 6.8, 6.4, Z + 3.2, Z + 6.4, { ch: 1 }); y.tier(-34, 34.6, 6.4, 6.2, Z + 6.4, Z + 9.2, { ch: 1 }); y.tier(8, 34, 6.2, 5.8, Z + 9.2, Z + 12.2, { ch: 1 }); windows(y, 20, 34, 5.8, Z + 10.4); y.tier(10, 32, 5.4, 5, Z + 12.2, Z + 14.8, { ch: 1 }); windows(y, 20, 32, 5, Z + 13.2); y.tier(-31, -12, 5.6, 5.6, Z + 9.2, Z + 12, { ch: 1 }); g.box(-46.4, 0, Z, 6, 5, 2.6, p.steel, p.roof);
    // Two square uptakes, black at the lip.
    for (const x of [2.5, -22]) { g.prism(quad(x, 0, 4, 3.4), Z + 9, Z + 17, p.steel, DK, K.STEEL, quad(x, 0, 3.6, 3)); g.prism(quad(x, 0, 3.7, 3.1), Z + 17, Z + 18.2, DK, DK, K.DARK); for (const q of [-1.6, 1.6]) pit(y, x + q, 0, Z + 18.2, 1.1); two((s) => g.box(x, s * 3.5, Z + 12.4, 5, 0.2, 2.6, shade(p.steel, 0.55), p.steel, K.SLAT)); }
    lattice(y, 13, 0, Z + 14.8, Z + 28, 1.9, 1, 4); y.mast(13, Z + 27, Z + 36.5, [[Z + 29.4, 4.6], [Z + 32, 3.2]], 0); g.box(13.6, 0, Z + 26, 4.4, 5, 0.3, p.steel, p.roof, K.GRATE); lattice(y, -11, 0, Z + 9.2, Z + 26, 1.8, 0.9, 5); y.mast(-11, Z + 25, Z + 34, [[Z + 28, 3.6]], 0);
    panel(y, 25, 0, Z + 17.2, 5.4, 5, 0.25, 0.4); panel(y, -11, 0, Z + 27, 7.6, 2.6, 0.1, 0.3); panel(y, 15.6, 0, Z + 27.4, 3.4, 1.2, 0.1, 0.8); dome(g, 18.6, 3.6, Z + 14.8, 1.5, 2.6, WHITE); dish(y, 29, -2.6, Z + 14.8, 1.3, 0, 1.4); two((s) => { dome(g, -28, s * 3.6, Z + 12, 1.1, 1.5, WHITE); whip(y, 34, s * 5.6, Z + 9.2, 9); crt(y, -34, s * 5, Z + 6.4); });
    y.flag('USA', -14, Z + 28, 2.8);
  }); y.crane(-45, -13, Z, 8, -58, -13, Z + 9); for (let x = 46; x < 108; x += 15) whip(y, x, -18.2, Z - 0.6, 9); for (let x = -112; x < -56; x += 14) whip(y, x, -18.2, Z - 0.6, 9); y.anchors(108, 118, 1.6, 2, 0.9); return y;
}
function kiev(c: ShipClass) {
  const deck = hex(0x566b66), { y, g, p, Z } = flat(c, { paint: 'ussr', side: hex(0x8697a0), deck, fore: hex(0x74483c), kind: K.DECK, box: [[-128, 50, 15.2, 15]], edge: [[-134, -13], [-128, -16.2], [48, -16.2], [60, -9], [62, 14], [48, 22.6], [-104, 22.6], [-134, 13.4]] });
  dashes(y, -112, 56, 5.4, Z + 0.01, 0.5, 0.08, 9); for (const k of [-6.4, 6.4]) dashes(y, -112, 52, 5.4 + k, Z + 0.01, 0.2, 0.08, 4); for (const x of [-100, -76, -52, -28, -4, 20]) circle(g, x, 5.4 + (x + 112) * 0.08, Z + 0.01, 4.6, 0.35);
  // Overhang and its supports on the port side.
  for (let x = -96; x < 46; x += 11.8) g.tube([x, 15, Z - 4.6], [x, 21.4, Z - 1.1], 0.4, 0.34, p.steel, 6);
  y.offset(-10.8, () => { kievIsland(y, Z); y.flag('USSR', -13, Z + 24, 2.8);
  }); lattice(y, 48, -8, Z, Z + 6, 1.6, 1, 2); two((s) => { for (const x of [-60, -30]) y.boat(x, s * 15.8, 9, 9, 2.6); }); y.breakwater(108, 5, 1.2); y.anchors(114, 125, 1.6, 2, 0.9); return y;
}
const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const HULLS_CV: Record<string, Entry> = { enterprise: e(enterprise, 'USA', [[-1.5, -13.6, 32]]), illustrious: e(illustrious, 'Britain', [[4, -13, 26.2]]), invincible: e(invincible, 'rn80', [[13.4, -12.2, 27.4], [-22, -12.2, 27.4]]), tarawa: e(tarawa, 'usn80', [[2.5, -9.6, 35], [-22, -9.6, 35]]), kiev: e(kiev, 'ussr', [[-6, -10.8, 38]]) };
