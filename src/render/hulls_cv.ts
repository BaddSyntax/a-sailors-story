import { kiev } from './hulls_kiev.ts';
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
import { GLASS, around, house, pipe, platform } from './fittings.ts';
import { stack } from './hulls_nato.ts';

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

const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const HULLS_CV: Record<string, Entry> = { kiev: e(kiev, 'ussr', [[-5.5, -10.2, 37]]) };
