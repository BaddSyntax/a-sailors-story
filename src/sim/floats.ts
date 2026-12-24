import type { Ship, World } from './world.ts';
import { DT } from './world.ts';
import type { Flight, Plane } from './air.ts';
import { PLANES } from './planedefs.ts';
import { GEAR } from './floatgear.ts';
import type { Gear } from './floatgear.ts';
import { approach, clamp, wrap } from './math.ts';

/** Floatplanes of battleships and cruisers. The catapult trains outboard and fires; on return the aircraft comes down on the water, taxies under the crane and is hoisted aboard. Ship-local metres, +x bow, +y port. */
export interface FloatPlane { id: number; type: string; /** z is the bottom of the floats */ x: number; y: number; z: number; r: number; /** cat: on a catapult. water: coming alongside. hoist: on the hook. up: being brought up from the hangar */ /** roll: between hangar and catapult. lower: over the side by crane. skim: taking off from the water */ st: 'cat' | 'run' | 'shot' | 'water' | 'hoist' | 'roll' | 'lower' | 'skim'; /** wings folded back */ fold?: boolean; cat: number; flight: number; t: number; v: number; from: [number, number, number, number]; running: boolean; crane: number }
export interface Floats {
  gear: Gear; cats: { a: number; goal: number }[]; /** angle, reach of the boom and height of the hook */ cranes: { a: number; reach: number; hook: number; who: number }[];
  planes: FloatPlane[]; /** struck below or on the skids, not on show */ below: Record<string, number>; next: number; /** turrets asked to turn for a catapult on their roof: mount, relative bearing */ train: Record<number, number>; /** hangar door of a submarine, 1 open */ door: number;
}
const SWING = 0.2, SLEW = 0.22, ease = (f: number) => { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); };
const turnTo = (a: number, to: number, rate: number) => { const d = wrap(to - a); return wrap(a + clamp(d, -rate * DT, rate * DT)); };
export function newFloats(id: string, air?: [string, number][]): Floats | null {
  const gear = GEAR[id]; if (!gear?.cats.length || !air?.some(([t]) => PLANES[t].float)) return null;
  const f: Floats = { gear, cats: gear.cats.map((c) => ({ a: c.rot, goal: c.rot })), cranes: gear.cranes.map((c) => ({ a: c.rot, reach: c.l, hook: c.z + c.up - 2, who: -1 })), planes: [], below: {}, next: 0, train: {}, door: 0 };
  for (const [t, n] of air) if (PLANES[t].float) f.below[t] = n; if (gear.shed) return f; gear.cats.forEach((c, i) => { const t = nextUp(f); if (t) { f.below[t]--; f.planes.push(fresh(f, t, i, c.x, c.y, c.z, c.rot)); } }); return f;
}
/** What goes on a bare catapult next: a type that has none up yet, if there is one. */
const nextUp = (f: Floats) => { const k = Object.keys(f.below).filter((t) => f.below[t] > 0); return k.find((t) => !f.planes.some((p) => p.type === t && p.st === 'cat')) ?? k[0]; };
const fresh = (f: Floats, type: string, cat: number, x: number, y: number, z: number, r: number): FloatPlane => ({ id: f.next++, type, x, y, z, r, st: 'cat', cat, flight: -1, t: 0, v: 0, from: [x, y, z, r], running: false, crane: -1 });
/** The side the crane works on, and how far out the aircraft lies while it is hooked on. */
const craneSide = (f: Floats) => { const c = f.gear.cranes[0]; return !c ? 1 : Math.abs(c.y) > 1 ? Math.sign(c.y) : Math.sin(c.rot) >= 0 ? 1 : -1; };
export const waterside = (s: Ship) => craneSide(s.floats!) * (s.cls.B * 0.5 + 9);
const freeCat = (f: Floats) => f.gear.cats.findIndex((_, i) => !f.planes.some((p) => p.cat === i));
/** An aircraft has come down astern: from here on it is the ship's. Only one at a time. */
export function fetch(w: World, s: Ship, p: Plane): boolean {
  const f = s.floats!; if (s.depth > 0.5 || !f.gear.cranes.length || f.planes.some((q) => q.st === 'water' || q.st === 'hoist')) return false; const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), dx = p.x - s.x, dy = p.y - s.y, x = dx * sn + dy * cs, y = -dx * cs + dy * sn, q = fresh(f, p.type.id, -1, x, y, p.z, wrap(s.hdg - p.hdg));
  q.st = 'water'; q.t = w.t; q.running = true; q.v = Math.max(14, p.v - s.spd); q.crane = 0; f.cranes[0].who = q.id; f.planes.push(q); return true;
}
/** Move the hook over a point; true once it hangs there. */
function reachFor(f: Floats, i: number, x: number, y: number, hook: number): boolean {
  const g = f.gear.cranes[i], c = f.cranes[i], a = Math.atan2(y - g.y, x - g.x), l = Math.max(3, Math.hypot(x - g.x, y - g.y)); c.a = turnTo(c.a, a, SLEW); c.reach = approach(c.reach, l, 2.2 * DT); c.hook = approach(c.hook, hook, 2.4 * DT); return Math.abs(wrap(c.a - a)) < 0.01 && Math.abs(c.reach - l) < 0.05 && Math.abs(c.hook - hook) < 0.05;
}
/** Every step. `fly` puts an aircraft into the air at the end of the shot. */
export function floatStep(w: World, s: Ship, held: (type: string) => boolean, fly: (f: Flight, p: { x: number; y: number; r: number; h: number; v: number }) => void) {
  const f = s.floats!, G = f.gear; let gone = -1;
  if (G.shed) {
    // Whatever stands on deck when a boat goes down is lost.
    if (s.depth > 1.2) { for (const p of f.planes) { const q = w.flights.find((k) => k.home === s.id && k.type === p.type && k.left > 0), g = s.air.find((k) => k.type === p.type); if (q && p.st !== 'water' && p.st !== 'hoist') { q.left--; q.lost++; } else if (g) { if (g.turn.length) g.turn.pop(); else g.ready = Math.max(0, g.ready - 1); } w.msg(s.side, `${s.name}: dived with an aircraft on deck, it is lost`, 2); } f.planes = []; for (const c of f.cranes) c.who = -1; f.door = 0; return; }
    const q = w.t >= s.nextLaunch && w.flights.find((k) => k.home === s.id && !k.base && k.left > 0 && !held(k.type)), c = G.cats[0], coming = w.planes.some((p) => p.flight.home === s.id && p.mode === 'land' && Math.hypot(p.x - s.x, p.y - s.y) < 6000);
    if (q && !coming && !f.planes.length && (f.below[q.type] ?? 0) > 0) { f.below[q.type]--; const p = fresh(f, q.type, 0, G.shed.x, 0, c.z, c.rot); p.st = 'roll'; p.v = 1; p.fold = true; p.t = w.t; f.planes.push(p); }
    const p = f.planes[0]; if (p && p.st === 'cat' && p.cat === 0) { p.fold = p.fold && w.t - p.t < 25; if (!p.fold && w.t - p.t > 40 && !(q && q.type === p.type)) { p.st = 'roll'; p.v = -1; p.fold = true; p.t = w.t; } }
    f.door = approach(f.door, f.planes.some((k) => k.st === 'roll' || (k.st === 'cat' && k.fold)) ? 1 : 0, 0.12 * DT);
  }
  // Fire the next one: into the wind side if the catapult stands amidships, else over its own side.
  if (w.tick % 10 === 0 && w.t >= s.nextLaunch && !(G.shed && (G.wet || f.planes.some((p) => p.fold))) && !f.planes.some((p) => p.st === 'run' || p.st === 'shot')) {
    const q = w.flights.find((k) => k.home === s.id && !k.base && k.left > 0 && !held(k.type)), p = q && f.planes.find((k) => k.st === 'cat' && k.type === q.type && Math.abs(wrap(f.cats[k.cat].a - f.cats[k.cat].goal)) < 0.01);
    if (q && p) { const c = G.cats[p.cat], port = Math.abs(c.y) > 2 ? c.y > 0 : wrap(w.weather.dir - s.hdg) < 0; p.st = 'run'; p.flight = q.id; p.t = w.t; f.cats[p.cat].goal = c.l > 24 || Math.abs(Math.abs(c.rot) - Math.PI / 2) < 0.1 ? c.rot : (port ? 1 : -1) * (c.to ?? 1.15); }
    // Nothing on the catapults: bring one up from below. If there is no crane, it is simply rolled on.
    else if (q && !G.shed && (f.below[q.type] ?? 0) > 0) { const i = freeCat(f), idle = f.planes.every((k) => k.st === 'cat'); if (i >= 0 && idle) lift(w, f, q.type, i);
      // Every catapult holds another type: strike one of those below first.
      else if (idle && G.cranes.length) { const o = f.planes[0], a = f.cats[o.cat]; a.goal = G.cats[o.cat].rot; o.st = 'hoist'; o.cat = -1; o.t = 0; o.crane = 0; o.from = [o.x, o.y, o.z, o.r]; f.cranes[0].who = o.id; } }
  }
  f.train = {}; for (const [i, c] of f.cats.entries()) { const on = G.cats[i].on; if (on === undefined) { c.a = turnTo(c.a, c.goal, SWING); continue; } c.a = wrap(-s.mounts[on].brg); if (f.planes.some((p) => p.cat === i && p.st !== 'cat') || Math.abs(wrap(c.goal - G.cats[i].rot)) > 0.01) f.train[on] = wrap(-c.goal); }
  for (const p of f.planes) {
    const c = p.cat >= 0 ? G.cats[p.cat] : null, k = c ? f.cats[p.cat] : null;
    if (p.st === 'cat' && c && k) { p.x = c.x; p.y = c.y; p.z = c.z; p.r = k.a; p.running = false; if (G.wet && !p.fold && w.t >= s.nextLaunch && f.cranes[0].who < 0) { const q = w.flights.find((z) => z.home === s.id && z.left > 0 && z.type === p.type && !held(z.type)); if (q) { p.st = 'lower'; p.flight = q.id; p.t = 0; f.cranes[0].who = p.id; } } continue; }
    if (p.st === 'roll' && c) { const x0 = G.shed!.x; if (f.door > 0.98) p.x += clamp((p.v > 0 ? c.x : x0) - p.x, -0.9 * DT, 0.9 * DT); p.y = 0; p.r = c.rot; p.z = c.z + (c.slope ?? 0) * (p.x - c.x); if (p.v > 0 && Math.abs(p.x - c.x) < 0.01) { p.st = 'cat'; p.t = w.t; } else if (p.v < 0 && Math.abs(p.x - x0) < 0.01) { f.below[p.type]++; gone = p.id; } continue; }
    if (p.st === 'lower') {
      const g = G.cranes[0], Y = waterside(s), top = Math.max(c?.z ?? 0, g.z) + 7.5, to = G.cats[0]; if (p.t === 0) { if (reachFor(f, 0, to.x, to.y, to.z + 4.2)) p.t = 1; continue; } if (p.t === 1) { if (reachFor(f, 0, to.x, to.y, top)) p.t = 2; } else if (p.t === 2) { if (reachFor(f, 0, g.x + 1, Y, top)) p.t = 3; } else if (reachFor(f, 0, g.x + 1, Y, 3.7)) { p.st = 'skim'; p.v = 0; p.running = true; f.cranes[0].who = -1; p.t = 0; }
      const k0 = f.cranes[0]; p.x = g.x + Math.cos(k0.a) * k0.reach; p.y = g.y + Math.sin(k0.a) * k0.reach; p.z = k0.hook - 4.2; p.r = turnTo(p.r, 0, 0.25); p.cat = p.st === 'skim' ? -1 : p.cat; continue;
    }
    if (p.st === 'skim') { const q = w.flights.find((z) => z.id === p.flight); p.t += DT; if (p.t < 4) continue; p.v += 2.4 * DT; p.x += p.v * DT; p.y += Math.sign(p.y) * Math.min(1.5, p.v * 0.12) * DT; p.z = -0.5 + Math.max(0, p.v - 24) * 0.45; if (p.v > 29) { if (q && q.left > 0) fly(q, { x: p.x, y: p.y, r: 0, h: 2.2, v: p.v }); gone = p.id; } continue; }
    if (p.st === 'run' && c && k) {
      const q = w.flights.find((z) => z.id === p.flight); if (!q || q.left <= 0) { p.st = 'cat'; p.flight = -1; k.goal = c.rot; continue; } const back = (Math.abs(c.y) > 2 ? 0 : -c.l * 0.28) * ease((w.t - p.t) / 5), at = Math.abs(wrap(k.a - k.goal)) < 0.01; if (at) p.running = true; else p.t = Math.max(p.t, w.t - 5);
      p.r = k.a; p.x = c.x + Math.cos(k.a) * back; p.y = c.y + Math.sin(k.a) * back; p.z = c.z + (c.slope ?? 0) * back; if (at && w.t - p.t > 9 && !held(p.type)) { p.st = 'shot'; p.v = 0; p.t = back; } continue;
    }
    if (p.st === 'shot' && c && k) {
      p.v += 34 * DT; p.t += p.v * DT; p.x = c.x + Math.cos(k.a) * p.t; p.y = c.y + Math.sin(k.a) * p.t; p.z = c.z + (c.slope ?? 0) * p.t; if (p.t < c.l * 0.5) continue; const q = w.flights.find((z) => z.id === p.flight); if (q && q.left > 0) { fly(q, { x: p.x, y: p.y, r: p.r, h: c.z + 1.5, v: p.v }); }
      k.goal = c.rot; p.cat = -1; gone = p.id; continue;
    }
    const g = G.cranes[0], crane = f.cranes[0];
    if (p.st === 'water') {
      const side = craneSide(f), X = g.x + 1, Y = waterside(s), d = X - p.x; p.v = Math.max(d > 30 ? Math.min(p.v, 5 + d * 0.16) : d * 0.25, 0.35); p.x = Math.min(X, p.x + p.v * DT); p.y = approach(p.y, Y, (0.6 + p.v * 0.12) * DT); p.r = wrap(p.r + clamp(wrap(-p.r), -0.25 * DT, 0.25 * DT)); p.z = approach(p.z, -0.5, clamp((p.z + 0.6) * 0.35, 0.5, 6) * DT); void side;
      const there = Math.abs(d) < 0.05 && Math.abs(p.y - Y) < 0.1 && p.z <= -0.45; if (there) p.running = false; if (d < 60 && reachFor(f, 0, X, Y, there ? p.z + 4.2 : 9) && there) { p.st = 'hoist'; p.cat = freeCat(f); p.from = [p.x, p.y, p.z, p.r]; p.t = 0; } continue;
    }
    if (p.st === 'hoist') {
      // Up, across, down. The aircraft hangs from the hook all the way.
      const to = p.cat >= 0 ? G.cats[p.cat] : { x: g.x + (g.x > 0 ? -4 : 4), y: 0, z: g.z - 3, rot: 0 }, top = Math.max(to.z, g.z) + 7.5; if (p.t === 0) { if (reachFor(f, 0, p.from[0], p.from[1], top)) p.t = 1; } else if (p.t === 1) { if (reachFor(f, 0, to.x, to.y, top)) p.t = 2; } else if (reachFor(f, 0, to.x, to.y, to.z + 4.2)) { if (p.cat >= 0) { p.st = 'cat'; if (G.shed) p.t = w.t; } else { f.below[p.type] = (f.below[p.type] ?? 0) + 1; gone = p.id; } crane.who = -1; }
      p.x = g.x + Math.cos(crane.a) * crane.reach; p.y = g.y + Math.sin(crane.a) * crane.reach; p.z = crane.hook - 4.2; const end = p.cat >= 0 ? f.cats[p.cat].a : 0; if (p.t > 0 && p.st !== 'cat') p.r = turnTo(p.r, end, 0.25); if (p.st === 'cat') p.r = end; 
    }
  }
  if (gone >= 0) f.planes = f.planes.filter((p) => p.id !== gone);
  // Crane back to its rest; a bare catapult gets the next aircraft from below when nothing else is going on.
  f.cranes.forEach((c, i) => { if (c.who < 0) reachFor(f, i, G.cranes[i].x + Math.cos(G.cranes[i].rot) * G.cranes[i].l, G.cranes[i].y + Math.sin(G.cranes[i].rot) * G.cranes[i].l, G.cranes[i].z + G.cranes[i].up - 2); });
  if (!G.shed && w.tick % 50 === 0 && f.planes.every((p) => p.st === 'cat') && !w.planes.some((p) => p.flight.home === s.id && p.mode === 'land')) { const i = freeCat(f), t = nextUp(f); if (i >= 0 && t && Math.abs(wrap(f.cats[i].a - G.cats[i].rot)) < 0.01) lift(w, f, t, i); }
}
function lift(w: World, f: Floats, type: string, cat: number) {
  f.below[type]--; const c = f.gear.cats[cat], g = f.gear.cranes[0]; if (!g) { f.planes.push(fresh(f, type, cat, c.x, c.y, c.z, c.rot)); return; } const k = f.cranes[0], p = fresh(f, type, cat, g.x + Math.cos(k.a) * k.reach, g.y + Math.sin(k.a) * k.reach, g.z - 3, 0); p.st = 'hoist'; p.crane = 0; p.t = 0; p.from = [p.x, p.y, p.z, 0]; k.who = p.id; k.hook = p.z + 4.2; f.planes.push(p); void w;
}
