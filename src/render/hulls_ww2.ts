import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard } from './yard.ts';

const BOOT = hex(0x1a1c1f), RED = hex(0x6a3029);
const both = (f: (s: number) => void) => { f(1); f(-1); };





function gato(c: ShipClass) {
  const p = PAINT.ussub, y = new Yard(c, p, hex(0x3c3f3e), K.SLAT), g = y.g, slat = hex(0x3c3f3e);
  y.hull(hex(0x59646b), hex(0x3a4145), hex(0x2c3134), 0.16, 3.4, 2.5);
  // Rounded casing over the ballast tanks.
  both((s) => { const n = 26; for (let i = 0; i < n; i++) { const f = (t: number) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 2.8)), 0.7), X = (t: number) => -34 + 68 * t; g.tube([X(i / n), s * 2.1, -0.9], [X((i + 1) / n), s * 2.1, -0.9], 0.3 + 1.75 * f(i / n), 0.3 + 1.75 * f((i + 1) / n), hex(0x4c565c), 12, K.HULL, false); } });
  const tw: P2[] = [[12.2, 0], [11.9, 0.9], [10.4, 1.45], [6.4, 1.5], [5.6, 1.3]], t = [...tw, ...tw.slice(1).map(([a, b]): P2 => [a, -b]).reverse()];
  g.prism(t, 2.2, 6.4, p.steel, slat, K.SLAT); y.coam(t, 6.4, 1.1); y.tier(11, 15.4, 1.35, 1.2, 4.7, 5.05, { ch: 0.7, rail: false, kind: K.SLAT, col: slat }); y.tier(2.6, 6.5, 1.3, 1.5, 4.7, 5.05, { ch: 0.8, rail: false, kind: K.SLAT, col: slat }); g.cyl(13.4, 0, 2.4, 4.7, 0.9, 0.7, p.steel, null); g.cyl(4.6, 0, 2.4, 4.7, 0.7, 0.6, p.steel, null); g.ring(14.2, 0, 5.9, 5.98, 1.3, 0.06, p.steel, 14, -1.9, 1.9); g.ring(4.4, 0, 5.9, 5.98, 1.4, 0.06, p.steel, 14, 1.3, 4.98);
  for (const [x, r, h] of [[9.6, 0.42, 9.2], [8.3, 0.42, 9.2], [7.0, 0.28, 10]]) { g.tube([x, 0, 6.4], [x, 0, h], r, r * 0.7, p.steel, 10); g.tube([x, 0, h], [x, 0, h + 1.1], 0.12, 0.09, p.dark, 6); } g.box(7.0, 0, 10, 0.3, 1.5, 0.7, p.steel, shade(p.roof, 1.5), K.GRATE); g.box(11.2, 0, 6.4, 0.6, 0.8, 1.3, p.steel, p.dark); both((s) => g.box(8.9, s * 0.65, 6.4, 3.4, 0.3, 1.2, p.steel, p.roof));
  g.cyl(-2.6, 0, 2.3, 2.55, 1.3, 1.3, p.steel, p.roof, K.DECK); for (const x of [-32, -22, -12, 19, 28, 34]) { g.cyl(x, 0, y.z(x), y.z(x) + 0.12, 0.42, 0.42, p.steel, shade(p.roof, 1.35)); g.box(x + 3, 0, y.z(x + 3), 1.4, 0.9, 0.06, p.dark, shade(slat, 0.7)); }
  both((s) => { for (let x = -38; x < 42; x += 10) for (const d of [-0.3, 0.3]) g.cyl(x + d, s * (y.hb(x) - 0.25), y.z(x), y.z(x) + 0.35, 0.12, 0.12, p.dark, p.steel); g.prism([[37, s * 1.1], [39, s * 1.1], [38.7, s * 3.7], [37.4, s * 3.7]], 2.0, 2.2, hex(0x465056), hex(0x465056)); g.prism([[-43, s * 0.3], [-40.8, s * 0.5], [-41.1, s * 3.7], [-42.5, s * 3.7]], -2.3, -2.1, hex(0x343a3d), hex(0x343a3d)); g.tube([12, s * 0.5, 7.6], [44, s * 0.06, 4.1], 0.025, 0.025, p.dark, 4); g.tube([6, s * 0.5, 7.6], [-44, s * 0.06, 1.3], 0.025, 0.025, p.dark, 4); });
  y.flag('USA', 5.6, 8.6, 0.9); y.sail = { lead: [[2.2, 12.8], [4.6, 12.2], [7.5, 12.2]], trail: [[2.2, 5.6], [7.5, 5.6]], w: 1.45, scope: 9.6, tips: [[9.6, 10.3], [8.3, 10.3], [7, 11.1]] }; return y;
}







type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
export const FLEET: Record<string, Entry> = {
  gato: { f: gato, paint: 'ussub', funnels: [[-30, 2, 0.6], [-30, -2, 0.6]] }, 
};
