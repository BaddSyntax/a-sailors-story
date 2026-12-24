import { hex, shade } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { boats, finish, lay, two, vents } from './kit.ts';
import type { Entry } from './kit.ts';
import type { Yard } from './yard.ts';

const RNG = hex(0x727b7f), HSF = hex(0x7d8587), HSFL = hex(0x8f9798);
/** Slim German pole mast with a small spotting top and searchlight platform. */
function pole(y: Yard, x: number, z: number, top: number) { const g = y.g, p = y.p; g.tube([x, 0, z], [x, 0, top], 0.5, 0.18, p.steel, 9); g.cyl(x, 0, z + (top - z) * 0.55, z + (top - z) * 0.55 + 1.4, 1.5, 1.6, p.steel, p.roof); g.tube([x, -4.4, z + (top - z) * 0.74], [x, 4.4, z + (top - z) * 0.74], 0.11, 0.11, p.steel, 5); }
const lights = (y: Yard, xs: number[], yy: number, z: number) => { for (const x of xs) two((s) => y.light(x, s * yy, z)); };
/** Net shelf and coaling scuttles along a battleship's side deck. */
const scuttles = (y: Yard, x0: number, x1: number) => { for (let x = x0; x < x1; x += 5.2) two((s) => { const yy = s * (y.hb(x) - 2.6); if (!y.c.mounts.some((m) => m.z > 0 && Math.hypot(m.x - x, m.y - yy) < 4.6)) y.g.cyl(x, yy, y.z(x), y.z(x) + 0.09, 0.42, 0.42, y.p.dark, shade(y.p.roof, 0.65)); }); };

export function german(c: ShipClass, o: { block: [number, number]; aft: [number, number]; f: [number, number][]; wide: [number, number]; mast: [number, number]; water: number; boats: number[] }) {
  const { y, g, p, d } = lay(c, { paint: 'HSF', side: HSF, rake: [-1.5, 3] }), z = d(0), [a, b] = o.block;
  if (o.wide[1] > o.wide[0]) y.tier(o.wide[0], o.wide[1], 11.4, 9.6, z, z + 2.6, { ch: 3.4, deck: true }); else y.tier(a - 14, b, 6.6, 5.4, z, z + 2.6, { ch: 1.8, deck: true });
  y.tier(a, b, 5.4, 4.4, z + 2.6, z + 5.4, { ch: 1.4 }); g.cyl(b - 3.4, 0, z + 2.6, z + 9.4, 2.7, 2.5, p.steel, p.roof); y.director(b - 3.4, 0, z + 9.2, z + 11.4, 1.5, 3.2); y.tier(a + 0.6, b - 5.5, 4.6, 4.2, z + 5.4, z + 8, { ch: 1 }); y.coam([[a + 0.6, -5.4], [b - 5.5, -5], [b - 5.5, 5], [a + 0.6, 5.4]], z + 8, 1.1);
  for (const [x, r] of o.f) { y.funnel(x, z + 2.4, 24.5, r, r * 0.78, 0, 1.2); g.cyl(x, 0, z + 2.4, z + 7, r * 1.15, r * 0.95, p.steel, p.roof); two((s) => { y.light(x + r * 0.5, s * (r * 0.78 + 1.6), z + 11); g.box(x + r * 0.5, s * (r * 0.78 + 0.9), z + 10.8, 1.8, 2.6, 0.2, p.steel, p.roof); }); }
  pole(y, o.mast[0], z + 5, 41); pole(y, o.mast[1], z + 2, 38); y.tier(o.aft[0], o.aft[1], 5, 5, z, z + 2.6, { ch: 1.4, deck: true }); g.cyl(o.aft[0] + 4, 0, z + 2.6, z + 5.4, 1.9, 1.8, p.steel, p.roof); y.director(o.aft[0] + 4, 0, z + 5.2, z + 7.2, 1.2, 2.4);
  boats(y, o.boats, 6, z + 2.6, 10); vents(y, o.f.map(([x, r]) => x - r - 1.6), 3, z + 2.6); y.crane(o.f[1][0] + 5.5, 4.4, z + 2.4, 5.5, o.f[1][0] + 12, 7, z + 10); scuttles(y, -60, 50);
  return finish(y, [-c.L * 0.48, 12, 3.4], { water: o.water });
}

export const HULLS_WW1: Record<string, Entry> = {
};
