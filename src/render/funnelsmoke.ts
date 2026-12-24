import { exhaust, plume } from '../sim/exhaust.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { clamp } from '../sim/math.ts';
import { PK, type Particles } from './particles.ts';

export interface Draught { run: number; ask: number; /** air moving past the funnel, m/s */ over: number; /** speed of the smoke as it leaves, along world x and y */ vx: number; vy: number; /** metres to a pixel */ mpp: number; /** 0.4 to 1.3, by the effects setting */ rich: number }
/** Puffs from every funnel for one step. They leave with the ship's way on them and are then carried off by the wind. Returns what is left of the clock. */
export function funnelSmoke(P: Particles, c: ShipClass, funnels: number[][], at: (x: number, y: number) => { x: number; y: number }, acc: number, dt: number, d: Draught): number {
  const e = exhaust(c); if (!e || !funnels.length) return 0; const { smoke, steam } = plume(e, d.run, d.ask, d.over), R = Math.random, far = clamp(1.3 / d.mpp, 0.12, 1), s = clamp(c.B * 0.09, 0.35, 2.4) * (funnels.length > 2 ? 0.8 : 1), grow = 1 / Math.sqrt(far);
  // Enough of them that the plume hangs together, however fast the air goes by.
  acc += dt * clamp(d.over / (s * 1.5), 1.5, 7) * far * d.rich; let n = Math.min(4, Math.floor(acc)); acc %= 1;
  for (; n > 0; n--) for (const f of funnels) {
    const p = at(f[0] + (R() - 0.5) * s, f[1] + (R() - 0.5) * s), o = () => ({ z: f[2] ?? 0, vx: d.vx + (R() - 0.5) * 1.2, vy: d.vy + (R() - 0.5) * 1.2, vz: 2.2 + R() * 1.8, drag: 0.75, spin: (R() - 0.5) * 0.5 }), k = 0.75 + R() * 0.5;
    if (smoke > 0.012) P.add(PK.SMOKE, p.x, p.y, s * 0.8 * grow, s * (4.5 + smoke * 11) * k * grow, 5 + smoke * 24 + R() * 5, e.col.map((q) => q * (0.85 + R() * 0.3)) as [number, number, number], smoke * k, o());
    // Steam is thick as it leaves and gone within a few lengths of the funnel.
    if (steam > 0.02) P.add(PK.SMOKE, p.x, p.y, s * 0.7 * grow, s * 4.2 * k * grow, 2.6 + steam * 4 + R() * 1.6, [0.56, 0.57, 0.585], steam * 0.8 * k, o());
  }
  return acc;
}
