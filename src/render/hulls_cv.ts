import { kievIsland } from './hulls_soviet.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { circle, crt, lattice, panel, pit, whip, windows } from './hulls_mod.ts';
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
function kiev(c: ShipClass) {
  const deck = hex(0x566b66), { y, g, p, Z } = flat(c, { paint: 'ussr', side: hex(0x8697a0), deck, fore: hex(0x74483c), kind: K.DECK, box: [[-128, 50, 15.2, 15]], edge: [[-134, -13], [-128, -16.2], [48, -16.2], [60, -9], [62, 14], [48, 22.6], [-104, 22.6], [-134, 13.4]] });
  dashes(y, -112, 56, 5.4, Z + 0.01, 0.5, 0.08, 9); for (const k of [-6.4, 6.4]) dashes(y, -112, 52, 5.4 + k, Z + 0.01, 0.2, 0.08, 4); for (const x of [-100, -76, -52, -28, -4, 20]) circle(g, x, 5.4 + (x + 112) * 0.08, Z + 0.01, 4.6, 0.35);
  // Overhang and its supports on the port side.
  for (let x = -96; x < 46; x += 11.8) g.tube([x, 15, Z - 4.6], [x, 21.4, Z - 1.1], 0.4, 0.34, p.steel, 6);
  y.offset(-10.8, () => { kievIsland(y, Z); y.flag('USSR', -13, Z + 24, 2.8);
  }); lattice(y, 48, -8, Z, Z + 6, 1.6, 1, 2); two((s) => { for (const x of [-60, -30]) y.boat(x, s * 15.8, 9, 9, 2.6); }); y.breakwater(108, 5, 1.2); y.anchors(114, 125, 1.6, 2, 0.9); return y;
}
const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const HULLS_CV: Record<string, Entry> = { invincible: e(invincible, 'rn80', [[13.4, -12.2, 27.4], [-22, -12.2, 27.4]]), kiev: e(kiev, 'ussr', [[-6, -10.8, 38]]) };
