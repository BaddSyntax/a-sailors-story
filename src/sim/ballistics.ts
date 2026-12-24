import type { Gun } from './weapons.ts';
import { DEG } from './math.ts';

/** Point-mass exterior ballistics. A form factor is fitted per gun so the
 *  computed maximum range agrees with the historical one. */
export interface Shot { range: number; elev: number; tof: number; v: number; fall: number; apex: number }

function cd(m: number) {
  if (m < 0.85) return 0.16;
  if (m < 1.1) return 0.16 + ((m - 0.85) / 0.25) * 0.22;
  return 0.38 - Math.min(0.15, (m - 1.1) * 0.075);
}

export function fly(g: Gun, elevDeg: number, form: number): Shot {
  const area = Math.PI * (g.cal / 2000) ** 2, k = (0.5 * 1.225 * area * form) / g.mass;
  let x = 0, z = 0, vx = g.v0 * Math.cos(elevDeg * DEG), vz = g.v0 * Math.sin(elevDeg * DEG), t = 0, apex = 0;
  const dt = 0.1;
  for (;;) {
    const v = Math.hypot(vx, vz), c = Math.max(295, 340 - z * 0.0041);
    const a = k * Math.exp(-z / 9000) * cd(v / c) * v;
    const nx = vx - a * vx * dt, nz = vz - (9.81 + a * vz) * dt;
    const z2 = z + ((vz + nz) / 2) * dt, x2 = x + ((vx + nx) / 2) * dt;
    if (z2 <= 0) {
      const f = z / (z - z2 || 1);
      return { range: x + (x2 - x) * f, elev: elevDeg, tof: t + dt * f, v: Math.hypot(nx, nz), fall: Math.atan2(-nz, nx), apex };
    }
    x = x2; z = z2; vx = nx; vz = nz; t += dt; if (z > apex) apex = z;
  }
}

const cache = new Map<string, Shot[]>();
export function rangeTable(g: Gun): Shot[] {
  let t = cache.get(g.id);
  if (t) return t;
  let lo = 0.02, hi = 6; const best = g.maxElev > 50 ? [42, 45, 48] : [g.maxElev]; // a mount that points higher still throws furthest at about 45 degrees
  for (let i = 0; i < 16; i++) { const mid = (lo + hi) / 2; if (Math.max(...best.map((e) => fly(g, e, mid).range)) > g.maxRange) lo = mid; else hi = mid; }
  t = [{ range: 0, elev: 0, tof: 0, v: g.v0, fall: 0, apex: 0 }];
  for (let e = 0.25; e <= g.maxElev + 1e-6; e += e < 5 ? 0.25 : 1) {
    const s = fly(g, e, lo);
    if (s.range > t[t.length - 1].range) t.push(s);
  }
  cache.set(g.id, t);
  return t;
}

export function solve(g: Gun, range: number): Shot | null {
  const t = rangeTable(g);
  if (range > t[t.length - 1].range) return null;
  let a = 0, b = t.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; if (t[m].range < range) a = m; else b = m; }
  const p = t[a], q = t[b], f = (range - p.range) / (q.range - p.range || 1), l = (u: number, v: number) => u + (v - u) * f;
  return { range, elev: l(p.elev, q.elev), tof: l(p.tof, q.tof), v: l(p.v, q.v), fall: l(p.fall, q.fall), apex: l(p.apex, q.apex) };
}

/** US Navy empirical formula: mm of face-hardened armor holed at normal impact. */
export function penetration(g: Gun, v: number) {
  const inches = 0.000469 * Math.pow(g.mass * 2.20462, 0.5506) * Math.pow(g.cal / 25.4, -0.6521) * Math.pow(v * 3.28084, 1.1001);
  return inches * 25.4 * (g.ap ? 1 : 0.35);
}
