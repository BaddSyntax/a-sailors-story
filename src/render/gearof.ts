import { SHIPS } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { buildHull } from './hulls.ts';

/** Which catalogue gear each class carries, read from the drawn ship. Hulls are built only when asked for. */
const seen = new Map<string, Map<string, number>>();
/** Gear aboard a class: catalogue id to how many. Pass a hull that is already built to save building it again. */
export function gearOf(c: ShipClass, hull?: { fitted: { id: string }[] }): Map<string, number> {
  let m = seen.get(c.id); if (m) return m; m = new Map(); for (const f of (hull ?? buildHull(c)).fitted) m.set(f.id, (m.get(f.id) ?? 0) + 1); seen.set(c.id, m); return m;
}
/** Look through ships not seen yet for up to `ms`; true once every class is done. Call it once a frame to fill the list without a hitch. */
export function scanGear(ms = 12): boolean { const t = performance.now(); for (const c of Object.values(SHIPS)) { if (seen.has(c.id)) continue; if (performance.now() - t > ms) return false; gearOf(c); } return true; }
/** Classes seen so far that carry this gear; complete once scanGear has said true. */
export const shipsWith = (id: string): string[] => [...seen].filter(([, m]) => m.has(id)).map(([s]) => s);
