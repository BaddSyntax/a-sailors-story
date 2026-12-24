import { PLANES } from './planedefs.ts';
import type { World } from './world.ts';
import type { Flight, Plane } from './air.ts';

/* Practice aircraft: they circle, attack nobody and never run out of fuel. */

export interface Drone { type: string; n: number; /** middle, radius and height of the circle, m */ x: number; y: number; r: number; z: number }
export function addDrones(w: World, d: Drone) {
  const t = PLANES[d.type], home = w.ships.find((s) => s.side === 1); if (!t || !home) return; const z = Math.min(d.z, t.ceil * 0.8);
  const f: Flight = { id: w.uid++, side: 1, home: home.id, type: t.id, load: { ...t.loads[0], stores: [] }, targetId: -1, area: { x: d.x, y: d.y }, phase: 'station', size: d.n, left: 0, t0: 0, lost: 0, base: { x: d.x, y: d.y }, drone: { x: d.x, y: d.y, r: d.r, z } }; w.flights.push(f);
  for (let i = 0; i < d.n; i++) { const a = (i / d.n) * 6.283; w.planes.push({ uid: w.uid++, kind: 'plane', side: 1, x: d.x + Math.sin(a) * d.r, y: d.y + Math.cos(a) * d.r, z, hdg: a + 1.571, v: t.cruise * 0.8, vz: 0, hp: t.hp, rcs: t.rcs, dead: false, type: t, flight: f, slot: i, fuel: 1e9, stores: [], mode: 'fly', until: 0, gx: 0, gy: 0, gz: z, gv: t.cruise * 0.8, dip: false, passes: 0, ammo: 0, buoys: 0 }); }
}
/** Steer each aircraft a little farther round its circle. */
export function circle(f: Flight, ps: Plane[]) { const d = f.drone!; for (const p of ps) { const a = Math.atan2(p.x - d.x, p.y - d.y) + Math.min(1.2, (p.v * 6) / d.r); p.gx = d.x + Math.sin(a) * d.r; p.gy = d.y + Math.cos(a) * d.r; p.gz = d.z; p.gv = p.type.cruise * 0.8; } }
