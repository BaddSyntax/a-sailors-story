import { madeUp } from './unbuilt.ts';
import { SHIPS } from './ships.ts';
import type { ShipClass } from './shipdef.ts';
import { WEAPONS } from './weapons.ts';
import type { Setup } from './world.ts';
import { DEG, clamp } from './math.ts';
import { Rng } from './math.ts';
import { makeWeather } from './weather.ts';
import { PLANES } from './planedefs.ts';
import type { PlaneType } from './planedefs.ts';
import type { Drone } from './drones.ts';
import { AMPH, clearOf, fromShore, newZone, type ZoneDef } from './landing.ts';
import type { StripDef } from './airfield.ts';

/* A test drive: the chosen ship on a clear day among ships and submarines of her own time that lie still and shoot only at the weapons coming at them, with a few aircraft circling. A few miles off lies an island with an airfield, fuel tanks, bunkers and a garrison that defends itself against landings but never fires at a ship. */

/** What to put out there, nearest first. Whatever the period lacks is made up with something close to it. */
const MIX: ShipClass['type'][][] = [['PG', 'PT'], ['SS'], ['AK'], ['DD'], ['SS'], ['CL', 'CG'], ['PG', 'DD'], ['AK', 'PG'], ['SS'], ['CA', 'CG', 'CL'], ['DD'], ['CG', 'CL', 'CA'], ['CV', 'BB'], ['BB', 'CA', 'CG']];

/** How far the ship's main weapons carry: guns and torpedoes, and missiles against ships. */
function reach(c: ShipClass) {
  let near = 0, far = 0;
  for (const m of c.mounts) { const w = WEAPONS[m.w]; if (w.kind === 'gun' && w.cal >= 37) near = Math.max(near, w.engage); else if (w.kind === 'torp') near = Math.max(near, w.range * 0.6); else if (w.kind === 'msl' && w.role === 'ssm') far = Math.max(far, w.range); }
  return { near: near || 6000, far };
}
/** Fighters, bombers and patrol aircraft of the time, going round in circles out of reach and in it. */
function planes(me: ShipClass, rng: Rng, near: number): Drone[] {
  if (me.year < 1914) return []; const all = Object.values(PLANES).filter((p) => !p.float && !madeUp(p.id, true)), was = (p: PlaneType) => p.year ?? (p.kind === 'prop' ? 1942 : 1975), sam = Math.max(0, ...me.mounts.map((m) => { const q = WEAPONS[m.w]; return q.kind === 'msl' && q.role === 'sam' ? q.range : 0; })), used = new Set<string>(), out: Drone[] = [];
  const kinds: [(p: PlaneType) => boolean, number, number][] = [[(p) => p.guns > 0 && p.hp <= 1.4 && p.kind !== 'helo', 3, 2500], [(p) => p.kind === 'helo', 1, 300], [(p) => !!p.heavy, 1, 4200], [(p) => p.loads.some((l) => l.role === 'strike') && p.kind !== 'helo' && !p.heavy, 3, 1200], [(p) => p.loads.some((l) => l.role === 'asw' || l.role === 'scout') && p.kind !== 'helo', 1, 700]];
  kinds.forEach(([ok, n, z], i) => {
    for (const span of [5, 10, 20]) { const l = all.filter((p) => ok(p) && !used.has(p.id) && Math.abs(was(p) - me.year) <= span), o = l.filter((p) => (p.nation as string) !== me.nation), q = o.length ? o : l; if (!q.length) continue; const p = q[Math.floor(rng.next() * q.length)], a = rng.next() * 6.283, d = i < 3 ? 3000 + i * 1800 : Math.max(9000, Math.min(sam * 0.6, 45000), near * 0.5); used.add(p.id); out.push({ type: p.id, n, x: Math.sin(a) * d, y: Math.cos(a) * d, r: p.kind === 'jet' ? 2600 : p.kind === 'helo' ? 500 : 1300, z }); return; }
  });
  return out;
}
/** What stands on the airfield: fighters and bombers of the time, of one nation. */
function field(me: ShipClass, foe: string, rng: Rng): StripDef | undefined {
  if (me.year < 1914) return undefined; const all = Object.values(PLANES).filter((p) => !p.float && p.kind !== 'helo' && !p.heavy && p.span < 24 && !madeUp(p.id, true)), was = (p: PlaneType) => p.year ?? (p.kind === 'prop' ? 1942 : 1975);
  for (const span of [6, 12, 25, 60]) { const l = all.filter((p) => Math.abs(was(p) - me.year) <= span), by = (n: string) => l.filter((p) => (p.nation as string) === n), nations = [...new Set(l.map((p) => p.nation as string))].filter((n) => n !== me.nation || l.every((p) => p.nation === me.nation)).sort((a, b) => Number(b === foe) - Number(a === foe) || by(b).length - by(a).length); if (!nations.length) continue; const own = by(nations[0]), pick = (q: PlaneType[]) => q[Math.floor(rng.next() * q.length)], one = pick(own.filter((p) => p.guns > 0).length ? own.filter((p) => p.guns > 0) : own), rest = own.filter((p) => p !== one && p.loads.some((q) => q.role === 'strike')), two = rest.length ? pick(rest) : null; return { nation: nations[0], year: me.year, still: true, air: two ? [[one.id, 10], [two.id, 7]] : [[one.id, 14]] }; }
  return undefined;
}
/** A landing ship of the time for those that carry no troops themselves, own nation first. */
function lander(me: ShipClass) { if (me.year < 1914 || AMPH[me.id]) return null; const l = Object.keys(AMPH).map((k) => SHIPS[k]).filter((c) => c && !madeUp(c.id) && c.L > 90 && Math.abs(c.year - me.year) <= 30); return l.sort((a, b) => Math.abs(a.year - me.year) + (a.nation === me.nation ? 0 : 12) - Math.abs(b.year - me.year) - (b.nation === me.nation ? 0 : 12))[0] ?? null; }
export function testDrive(id: string, seed: number): Setup {
  const me = SHIPS[id], rng = new Rng(seed), sub = me.type === 'SS', { near, far } = reach(me), lo = sub ? 2200 : clamp(near * 0.2, 1500, 4000), hi = sub ? 9000 : clamp(near * 0.85, 5000, 24000);
  const all = Object.values(SHIPS).filter((c) => !madeUp(c.id)), used = new Set([id]), ships: Setup['ships'] = [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, speed: 0, ai: false, fuel: 1 }];
  const find = (types: ShipClass['type'][]) => {
    for (const span of [8, 16, 30, 60]) for (const t of types) { const ok = all.filter((c) => c.type === t && !used.has(c.id) && Math.abs(c.year - me.year) <= span), other = ok.filter((c) => c.nation !== me.nation), l = other.length ? other : ok; if (l.length) return l[Math.floor(rng.next() * l.length)]; }
    return null;
  };
  const start = rng.next() * 360; let subs = 0;
  // The island lies ahead to one side, its beach towards the ship: near enough for her guns to reach the airfield, far enough not to be in the way.
  // A ship that carries troops lies close in: with doors in the bow right in front of the beach, else a short run off it.
  const amph = AMPH[id], bow = amph?.dock?.at === 'bow', side0 = rng.next() < 0.5 ? 40 : -40, way = bow ? 0 : side0 * DEG, ZW = 4600, lie = bow ? me.L / 2 + 220 + (amph.dock!.run ?? 0) : 1400, off = amph ? lie - clearOf(newZone({ x: 0, y: 0, hdg: way, w: ZW, isle: 3400, side: 0 }), -Math.sin(way) * 4000, -Math.cos(way) * 4000) + 4000 : clamp(near * 0.4, 5500, 9000), beach: ZoneDef = { x: Math.sin(way) * off, y: Math.cos(way) * off, hdg: way, w: ZW, isle: 3400, side: 0, name: 'Practice Island', drill: me.year }, zone = newZone(beach), help = lander(me), by = help && fromShore(zone, way > 0 ? -1500 : 1500, 4300);
  MIX.forEach((types, i) => {
    const c = find(types); if (!c) return; used.add(c.id);
    // The golden angle spreads them round the compass. The last three lie far off if the ship has missiles to reach them.
    const wet = c.type === 'SS', f = i / (MIX.length - 1), d0 = far > hi * 1.3 && i >= MIX.length - 3 ? Math.min(far * 0.7, 34000 + (i - MIX.length + 3) * 9000) : wet ? 2500 + subs * 2300 : lo + (hi - lo) * f, a0 = (start + i * 137.5) * DEG; let a = a0, d = d0;
    // Clear water all round, and nobody on the island or in the way of the landing craft.
    for (let k = 0; k < 60; k++) { a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 11 * DEG; d = d0 + Math.floor(k / 32) * 1500; const x = Math.sin(a) * d, y = Math.cos(a) * d, o = fromShore(zone, 0, 3000); if (clearOf(zone, x, y) > (wet ? 3200 : 1300) && Math.hypot(x - o.x, y - o.y) > 1500 && (!by || Math.hypot(x - by.x, y - by.y) > 900) && ships.every((s) => Math.hypot(s.x - x, s.y - y) > 700)) break; }
    ships.push({ cls: c.id, side: 1, x: Math.sin(a) * d, y: Math.cos(a) * d, hdg: rng.next() * 360 * DEG, speed: 0, target: true, depth: wet ? [0, 25, Math.min(80, (c.maxDepth ?? 80) * 0.5)][subs++ % 3] : 0 });
  });
  if (help && by) ships.push({ cls: help.id, side: 0, x: by.x, y: by.y, hdg: way, speed: 0, target: true, depth: 0 });
  return { title: `Test drive: ${me.name}`, seed, hour: 11, moon: 0.6, weather: makeWeather('clear', 2, rng.next() * 6), depth: 1800, ships, drones: planes(me, rng, near), beach, strip: field(me, SHIPS[ships[1].cls].nation, rng) };
}
