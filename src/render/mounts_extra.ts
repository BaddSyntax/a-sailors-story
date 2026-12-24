import { Geo } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { barrel } from './mounts.ts';
import { WEAPONS } from '../sim/weapons.ts';

/** A plain stand-in for any weapon that has no drawing of its own. */
export function plain(id: string, p: Paint): MountModel {
  const w = WEAPONS[id], g = new Geo(), r = w?.size ?? 1; g.cyl(0, 0, 0, r * 0.15, r * 0.7, r * 0.7, p.steel, p.roof); g.box(-r * 0.1, 0, r * 0.15, r * 1.1, r * 0.9, r * 0.6, p.steel, p.roof);
  if (w?.kind !== 'gun') return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 };
  const l = (w.cal * w.len) / 1000, k = w.cal / 1000, n = Math.min(w.barrels, 4); return { base: g, barrel: barrel(l * 0.8, k * 1.4, k * 0.9, p.steel), ys: Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * k * 6), tx: r * 0.3, tz: r * 0.5, muzzle: l * 0.8 };
}
