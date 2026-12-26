import type { World } from './world.ts';
import type { Flight, Plane } from './air.ts';
import { PLANES } from './planedefs.ts';
import { bearing, clamp } from './math.ts';

/* Parachute troops: who carries them, the run over the drop zone, and the way down. */
const MEN: Record<string, number> = { c47: 24, c46: 36, c54: 42, c119: 62, c124: 110, c130: 64, c141: 120, c17: 100, c5: 73, caribou: 26, an26: 38, an22: 150, il14: 24, y7: 38, y9: 90, y20: 110, l2d: 20, ki57: 11, bombay: 20, whitley: 10, stirling: 20, halifax: 10, ju52: 17, sm75: 16, sm81: 14, sm82: 28, ca133: 14, g5n: 20, mv22: 24, ch46: 17, ch47: 33, ch53d: 30, ch53e: 30, ch53k: 30, uh1n: 8, uh1h: 8, uh1y: 8, mh60s: 11, wessexhu5: 14, puma: 16, mi8: 24, mi6: 60, mi26: 80, z8: 27, z20: 12, superfrelon: 27, merlin: 24, nh90: 20, b17: 8, he111: 8 };
/** How many parachutists an aircraft takes, 0 for one that never dropped any. */
export const jumpers = (id: string) => MEN[id] ?? 0;
const WINGS: Record<string, [number, string, number][]> = { USA: [[1942, 'c47', 9], [1949, 'c119', 6], [1957, 'c130', 6], [1995, 'c17', 4]], Britain: [[1941, 'whitley', 9], [1942, 'c47', 9], [1967, 'c130', 6]], Germany: [[1936, 'ju52', 12]], Japan: [[1941, 'l2d', 9]], USSR: [[1955, 'il14', 9], [1970, 'an26', 8]], Italy: [[1940, 'sm82', 6]], France: [[1947, 'c47', 9], [1987, 'c130', 5]], China: [[1984, 'y7', 6], [2012, 'y9', 5]], other: [[1946, 'c47', 6], [1965, 'c130', 4]] };
export interface Para { type: string; ready: number; men: number }
/** One man on his way down, and the stick he belongs to. */
export interface Chute { x: number; y: number; z: number; vx: number; vy: number; t: number; side: number; stick: Stick }
export interface Stick { men: number; up: number; x: number; y: number; hdg: number }
/** The parachute troops a landing force can call for. */
export function paraWing(w: World, side: number): Para | null {
  const g = w.ground; if (!g || g.side !== side || (w.strip && !w.strip.still)) return null; if (g.para === undefined) { const s = w.ships.find((q) => q.side === side), y = s?.cls.year ?? 0, n = s?.cls.nation === 'Russia' ? 'USSR' : s?.cls.nation ?? '', l = (WINGS[n] ?? WINGS.other).filter((q) => q[0] <= y + (y < 1946 ? 3 : 0)).pop(); g.para = l ? { type: l[1], ready: l[2], men: jumpers(l[1]) } : null; } return g.para;
}
/** Send transports from the airfield behind the fleet to drop their men on a place. */
export function sendPara(w: World, side: number, n: number, x: number, y: number, make: (w: World, f: Flight, slot: number, x: number, y: number, z: number, h: number) => Plane): string | null {
  const p = paraWing(w, side), s = w.ships.find((q) => q.side === side && !q.sunk && !q.out); if (!p || !s) return 'No parachute troops'; if (p.ready < 1) return 'All have jumped'; if (w.weather.wind > 6) return 'Too much wind to jump'; n = Math.min(n, p.ready); p.ready -= n;
  const t = PLANES[p.type], b = w.fields[side], h = bearing(b.x, b.y, x, y), near = 45000, base = { x: x - Math.sin(h) * near, y: y - Math.cos(h) * near }, f: Flight = { id: w.uid++, side, home: s.id, type: p.type, load: { ...t.loads[0], label: 'Parachute drop', role: 'scout', stores: [] }, targetId: -1, area: { x, y }, phase: 'out', size: n, left: 0, t0: w.t, lost: 0, base: { x: b.x, y: b.y }, flag: { nation: s.cls.nation, year: s.cls.year }, lift: { x, y, men: n * p.men, per: p.men, down: 0, para: true, hdg: h } }; w.flights.push(f);
  for (let i = 0; i < n; i++) { const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1, sp = t.span * 3; const q = make(w, f, i, base.x - Math.sin(h) * row * sp + Math.cos(h) * side * row * sp, base.y - Math.cos(h) * row * sp - Math.sin(h) * side * row * sp, 700, h); q.men = q.men0 = p.men; w.planes.push(q); }
  w.msg(side, `${n} × ${t.name} with ${n * p.men} parachute troops on the way, ${Math.max(1, Math.round(near / t.cruise / 60))} min out`, 1); return null;
}
/** Over the drop zone: level, slow, and the men go out in a string. */
export function dropTick(w: World, f: Flight, p: Plane, go: (p: Plane, x: number, y: number, z: number, v: number) => void) {
  const q = f.lift!, h = q.hdg!, sn = Math.sin(h), cs = Math.cos(h); if (!p.men) { if (!w.ground?.chutes?.some((c) => c.stick === p.stick)) q.down++; p.mode = 'land'; return; }
  const row = Math.ceil(p.slot / 2), side = p.slot % 2 ? 1 : -1, off = side * row * Math.min(130, p.type.span * 3), v = clamp(p.type.cruise * 0.6, 50, 65), rate = 2, len = (p.men0! / rate) * v, ax = q.x + cs * off, ay = q.y - sn * off, along = (p.x - ax) * sn + (p.y - ay) * cs, drift = v * 1.6; if (p.passes ? along > -6000 : along > len * 0.6 + 400) { /* overshot: round again */ p.passes = 1; go(p, ax - sn * 7000, ay - cs * 7000, 450, p.type.cruise); return; } p.passes = 0; go(p, ax + sn * 4000, ay + cs * 4000, 240, along > -3500 ? v : p.type.cruise * 0.9);
  if (along > -len * 0.5 - drift && p.z < 420) { const g = w.ground; if (!g) return; const k = Math.min(p.men, rate); p.stick ??= { men: 0, up: 0, x: 0, y: 0, hdg: h }; p.men -= k; for (let i = 0; i < k; i++) { p.stick.up++; (g.chutes ??= []).push({ x: p.x - sn * i * v * 0.5, y: p.y - cs * i * v * 0.5, z: p.z - 3, vx: sn * p.v * 0.5 + w.rng.gauss(), vy: cs * p.v * 0.5 + w.rng.gauss(), t: 0, side: p.side, stick: p.stick }); } if (p.slot === 0 && p.men + k === p.men0) w.msg(p.side, `${p.type.name}: green light, troops jumping`, 1); }
}
/** Every step: men under their canopies. The last one down gathers his stick. */
export function chuteStep(w: World, dt: number, dry: (x: number, y: number) => boolean, land: (s: Stick, side: number) => void) {
  const l = w.ground?.chutes; if (!l?.length) return; const wd = clamp(w.weather.wind, 0, 6) * 0.45, wx = Math.sin(w.weather.dir + Math.PI) * wd, wy = Math.cos(w.weather.dir + Math.PI) * wd; let j = 0;
  for (const c of l) { c.t += dt; const k = Math.min(1, dt * (c.t < 1.2 ? 0.5 : 1.6)); c.vx += (wx - c.vx) * k; c.vy += (wy - c.vy) * k; c.x += c.vx * dt; c.y += c.vy * dt; c.z -= (c.t < 1.5 ? 4 + c.t * 9 : Math.max(5.5, 17.5 - (c.t - 1.5) * 12)) * dt; if (c.z > 0) { l[j++] = c; continue; } const s = c.stick; s.up--; if (dry(c.x, c.y)) { s.men++; s.x += c.x; s.y += c.y; } else w.drowned[c.side]++; if (s.up <= 0 && s.men > 0) { s.x /= s.men; s.y /= s.men; land(s, c.side); s.men = 0; s.x = s.y = 0; } } l.length = j;
}
/** Men under canopies, and those down who wait for the rest of their stick. */
export const falling = (g: { chutes?: Chute[] }) => { const l = g.chutes ?? []; let n = l.length; for (const s of new Set(l.map((c) => c.stick))) n += s.men; return n; };
