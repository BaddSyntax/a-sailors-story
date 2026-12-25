import type { Shell, Tracer } from '../sim/world.ts';

/** Where a shell or a bomb is `t` seconds into its flight, and how fast it goes. */
export function shellAt(p: Shell, t: number) {
  const T = Math.max(0.01, p.t1 - p.t0), u = Math.max(0, Math.min(1, t / T)), vx = (p.x1 - p.x0) / T, vy = (p.y1 - p.y0) / T, s = u * T, x = p.x0 + vx * s, y = p.y0 + vy * s;
  return p.bomb ? { x, y, z: 4.905 * (T * T - s * s), vx, vy, vz: -9.81 * s } : { x, y, z: 4.905 * s * (T - s) + 9 * (1 - u), vx, vy, vz: 4.905 * (T - 2 * s) };
}
export const tracerZ = (p: Tracer, u: number) => (p.z0 ?? 12) + ((p.z1 ?? 0) - (p.z0 ?? 12)) * u;
