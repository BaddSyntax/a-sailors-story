import { SHIPS } from './ships.ts';
import type { ShipClass } from './shipdef.ts';
import { WEAPONS } from './weapons.ts';
import type { Setup } from './world.ts';
import { DEG, clamp } from './math.ts';
import { Rng } from './math.ts';
import { makeWeather } from './weather.ts';

/* A test drive: the chosen ship on a clear day among ships and submarines of her own time that lie still and never shoot back. */

/** What to put out there, nearest first. Whatever the period lacks is made up with something close to it. */
const MIX: ShipClass['type'][][] = [['PG', 'PT'], ['SS'], ['AK'], ['DD'], ['SS'], ['CL', 'CG'], ['PG', 'DD'], ['AK', 'PG'], ['SS'], ['CA', 'CG', 'CL'], ['DD'], ['CG', 'CL', 'CA'], ['CV', 'BB'], ['BB', 'CA', 'CG']];

/** How far the ship's main weapons carry: guns and torpedoes, and missiles against ships. */
function reach(c: ShipClass) {
  let near = 0, far = 0;
  for (const m of c.mounts) { const w = WEAPONS[m.w]; if (w.kind === 'gun' && w.cal >= 37) near = Math.max(near, w.engage); else if (w.kind === 'torp') near = Math.max(near, w.range * 0.6); else if (w.kind === 'msl' && w.role === 'ssm') far = Math.max(far, w.range); }
  return { near: near || 6000, far };
}
export function testDrive(id: string, seed: number): Setup {
  const me = SHIPS[id], rng = new Rng(seed), sub = me.type === 'SS', { near, far } = reach(me), lo = sub ? 2200 : clamp(near * 0.2, 1500, 4000), hi = sub ? 9000 : clamp(near * 0.85, 5000, 24000);
  const all = Object.values(SHIPS), used = new Set([id]), ships: Setup['ships'] = [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, speed: Math.min(me.speed * 0.5, 12), ai: false, fuel: 1 }];
  const find = (types: ShipClass['type'][]) => {
    for (const span of [8, 16, 30, 60]) for (const t of types) { const ok = all.filter((c) => c.type === t && !used.has(c.id) && Math.abs(c.year - me.year) <= span), other = ok.filter((c) => c.nation !== me.nation), l = other.length ? other : ok; if (l.length) return l[Math.floor(rng.next() * l.length)]; }
    return null;
  };
  const start = rng.next() * 360; let subs = 0;
  MIX.forEach((types, i) => {
    const c = find(types); if (!c) return; used.add(c.id);
    // The golden angle spreads them round the compass. The last three lie far off if the ship has missiles to reach them.
    const wet = c.type === 'SS', f = i / (MIX.length - 1), d = far > hi * 1.3 && i >= MIX.length - 3 ? Math.min(far * 0.7, 34000 + (i - MIX.length + 3) * 9000) : wet ? 2500 + subs * 2300 : lo + (hi - lo) * f, a = (start + i * 137.5) * DEG;
    ships.push({ cls: c.id, side: 1, x: Math.sin(a) * d, y: Math.cos(a) * d, hdg: rng.next() * 360 * DEG, speed: 0, target: true, depth: wet ? [0, 25, Math.min(80, (c.maxDepth ?? 80) * 0.5)][subs++ % 3] : 0 });
  });
  return { title: `Test drive: ${me.name}`, seed, hour: 11, moon: 0.6, weather: makeWeather('clear', 2, rng.next() * 6), depth: 1800, ships };
}
