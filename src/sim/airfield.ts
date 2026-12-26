import type { Flight, Plane } from './air.ts';
import type { Shell, Ship, World } from './world.ts';
import type { Gun } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import type { SupportList } from './support.ts';
import { PLANES } from './planedefs.ts';
import type { PlaneType, Role } from './planedefs.ts';
import { callAir, callFire } from './ashore.ts';
import { bearing, clamp, wrap } from './math.ts';

/* An airstrip on an island that fights ships by itself: its aircraft take off from the strip, land on it again and are
   armed for the next flight. Shells and bombs tear up the runway, which is filled in again in time, and burn what is parked beside it. */
export interface StripDef { /** whose aircraft these are, and the year of their markings */ nation: string; year: number; air: SupportList; /** for practice: they stay where they are parked, and the battle does not end with them */ still?: boolean }
export interface Strip {
  /** nobody flies from here */ still?: boolean; side: number; flag: { nation: string; year: number }; /** middle of the runway and the way it runs, compass */ x: number; y: number; hdg: number; air: { type: string; ready: number; turn: number[] }[]; /** how many there were */ n0: number; burnt: number;
  /** how far the runway is torn up: closed above 0.5, beyond repair at 1.6 */ holes: number; closed: boolean; next: number; order: number; seen: number;
}
export const RUNWAY = { l: 940, w: 30 };
/** Turning round between flights, s. */
const TURN = 1500;
export function newStrip(w: World, d: StripDef): Strip {
  const g = w.ground!, q = g.goals[2], h = wrap(g.zone.hdg + Math.PI / 2);
  // Nobody digs in where the aircraft stand.
  for (const s of g.sites) { const dx = s.x - q.x, dy = s.y - q.y, a = dx * Math.sin(h) + dy * Math.cos(h), b = -dx * Math.cos(h) + dy * Math.sin(h); if (Math.abs(a) < 500 && Math.abs(b) < 95) { const m = (b < 0 ? -1 : 1) * (b < 0 ? 125 : 100) - b; s.x -= Math.cos(h) * m; s.y += Math.sin(h) * m; } }
  return { still: d.still, side: 1 - g.side, flag: { nation: d.nation, year: d.year }, x: q.x, y: q.y, hdg: h, air: d.air.map(([type, n]) => ({ type, ready: n, turn: [] })), n0: d.air.reduce((a, [, n]) => a + n, 0), burnt: 0, holes: 0, closed: false, next: 20, order: 30, seen: 0 };
}
/** From metres along the runway and to the left of it to the map. */
export const onStrip = (s: Strip, a: number, b: number) => ({ x: s.x + Math.sin(s.hdg) * a - Math.cos(s.hdg) * b, y: s.y + Math.cos(s.hdg) * a + Math.sin(s.hdg) * b });
const mine = (w: World, s: Strip) => w.flights.filter((f) => f.strip);
/** Aircraft of the field that still exist, on the ground and in the air. */
export const stripAir = (w: World, s: Strip) => s.air.reduce((a, g) => a + g.ready + g.turn.length, 0) + mine(w, s).reduce((a, f) => a + f.left, 0) + w.planes.filter((p) => p.flight.strip && !p.dead).length;
/** Where the aircraft on the ground stand: on both sides of the runway, noses towards it. */
export function parked(s: Strip): { type: string; x: number; y: number; r: number }[] {
  const out: { type: string; x: number; y: number; r: number }[] = [], at = [-410, -410]; for (const g of s.air) { const t = PLANES[g.type]; for (let i = 0; i < g.ready + g.turn.length; i++) { const k = at[0] <= at[1] ? 0 : 1; if (at[k] > 420) break; at[k] += t.span / 2 + 3; if (!k) for (const x of [-325, 85]) /* the ways to the sheds stay clear */ if (Math.abs(at[k] - x) < t.span / 2 + 9) at[k] = x + t.span / 2 + 9; const e = k ? 1 : -1, p = onStrip(s, at[k], e * (24 + t.len * 0.5)); out.push({ type: g.type, ...p, r: wrap(s.hdg + (e > 0 ? Math.PI / 2 : -Math.PI / 2)) }); at[k] += t.span / 2 + 3; } } return out;
}

/** A shell or bomb on the field. `R`: its deadly radius, m. */
export function stripHit(w: World, p: Shell, R: number) {
  const s = w.strip!; const dx = p.x1 - s.x, dy = p.y1 - s.y, a = dx * Math.sin(s.hdg) + dy * Math.cos(s.hdg), b = Math.abs(-dx * Math.cos(s.hdg) + dy * Math.sin(s.hdg)); if (Math.abs(a) > RUNWAY.l / 2 + 40 || b > 140) return;
  if (b < RUNWAY.w / 2 + R * 0.12 && R > 6) s.holes = Math.min(2, s.holes + 0.0011 * R);
  const l = parked(s); for (const q of l) { const d = Math.hypot(q.x - p.x1, q.y - p.y1); if (d > R * 0.75 || !w.rng.chance(clamp(0.95 - d / (R * 0.8), 0.05, 0.9))) continue; const g = s.air.find((k) => k.type === q.type)!; if (g.ready > 0) g.ready--; else if (g.turn.length) g.turn.pop(); else continue; s.burnt++; w.events.push({ k: 'dirt', x: q.x, y: q.y, cal: 220 }); w.msg(1 - s.side, `${PLANES[q.type].name.replace(/^\S+ /, '')} burning on the airstrip`, 1); }
}

function launch(w: World, s: Strip, g: Strip['air'][number], role: Role, n: number, o: { id?: number; x: number; y: number }, escort?: number) {
  const t = PLANES[g.type], home = w.ships.find((q) => q.side === s.side), load = t.loads.find((l) => l.role === role); if (!home || !load) return null; n = Math.min(n, g.ready); if (n < 1) return null; g.ready -= n;
  const f: Flight = { id: w.uid++, side: s.side, home: home.id, flag: s.flag, type: g.type, load: escort === undefined ? load : { ...load, label: 'Strike escort' }, targetId: o.id ?? -1, area: { x: o.x, y: o.y }, phase: 'form', size: n, left: n, t0: w.t, lost: 0, base: { x: s.x, y: s.y }, strip: true, ...(escort === undefined ? {} : { escort }) }; w.flights.push(f); return f;
}
function takeOff(w: World, s: Strip, f: Flight) {
  const t = PLANES[f.type], p = onStrip(s, -RUNWAY.l * 0.3, 0), slot = f.size - f.left; f.left--; s.next = w.t + (t.heavy ? 16 : 9);
  w.planes.push({ uid: w.uid++, kind: 'plane', side: s.side, x: p.x, y: p.y, z: 5, hdg: s.hdg, v: t.kind === 'jet' ? 70 : 42, vz: 0, hp: t.hp, rcs: t.rcs, dead: false, type: t, flight: f, slot, fuel: t.endurance, stores: f.load.stores.map((q) => ({ ...q })), mode: 'climb', until: w.t + 16, gx: 0, gy: 0, gz: 0, gv: 0, dip: false, passes: 0, ammo: t.kind === 'jet' ? 8 : 18, buoys: 0, gas: 0 }); w.events.push({ k: 'takeoff', x: p.x, y: p.y, jet: t.kind === 'jet' });
}
/** Round to the end of the runway, down, and off it at the far end. Once a second. */
export function landOn(w: World, p: Plane) {
  const s = w.strip!, t = p.type, jet = t.kind === 'jet', far = jet ? 9000 : 4200, dx = p.x - s.x, dy = p.y - s.y, a = dx * Math.sin(s.hdg) + dy * Math.cos(s.hdg), b = -dx * Math.cos(s.hdg) + dy * Math.sin(s.hdg), to = (x: number, y: number, z: number, v: number) => { p.gx = x; p.gy = y; p.gz = z; p.gv = v; };
  if (s.closed && !p.down) { const q = onStrip(s, 0, 9000); if (Math.hypot(dx, dy) > 14000 || p.fuel > 900) { const r = w.t / 90 + p.slot; to(Math.hypot(dx, dy) > 14000 ? s.x : q.x + Math.sin(r) * 3000, Math.hypot(dx, dy) > 14000 ? s.y : q.y + Math.cos(r) * 3000, 900, t.cruise * 0.8); return; } p.dead = true; w.msg(p.side, `${t.name.replace(/^\S+ /, '')} lost: nowhere to land`, 1); return; }
  if (!p.down) { const q = onStrip(s, -far, 0); if (Math.hypot(p.x - q.x, p.y - q.y) < (jet ? 1400 : 700)) p.down = 1; else to(q.x, q.y, jet ? 600 : 300, t.cruise * (Math.hypot(dx, dy) > 20000 ? 1 : 0.7)); return; }
  if (p.down === 1) { const k = clamp((-a - RUNWAY.l * 0.4) / far, 0, 1), q = onStrip(s, a + 900, 0); to(q.x, q.y, Math.max(3, k * (jet ? 600 : 300)), jet ? 70 : 42); if (a > -RUNWAY.l * 0.4 && Math.abs(b) > 60) { p.down = undefined; return; } if (a > -RUNWAY.l * 0.1) p.down = 2; return; }
  if (a > RUNWAY.l * 0.3 || p.v < 45) { p.dead = true; const g = s.air.find((q) => q.type === t.id); if (g) g.turn.push(w.t + TURN); w.events.push({ k: 'landed', uid: p.uid }); }
}

/** The commander of the field. Once a second. */
export function stripTick(w: World) {
  const s = w.strip; if (!s || w.over >= 0) return; for (const g of s.air) { const n = g.turn.filter((t) => t <= w.t).length; if (n) { g.ready += n; g.turn = g.turn.filter((t) => t > w.t); } }
  if (s.holes < 1.6) s.holes = Math.max(0, s.holes - 0.00025); const shut = s.holes > (s.closed ? 0.3 : 0.5); if (shut !== s.closed) { s.closed = shut; w.msg(1 - s.side, shut ? 'The runway is cratered: nothing can fly from the airstrip' : 'The airstrip is working again', 2); w.msg(s.side, shut ? 'Runway out of action' : 'Runway repaired', 2); }
  const l = mine(w, s); if (!s.closed && w.t >= s.next && w.weather.vis > 900 && w.weather.wind < 9 && !w.planes.some((p) => p.flight.strip && p.down === 1 && Math.hypot(p.x - s.x, p.y - s.y) < 2500)) { const f = l.find((q) => q.left > 0); if (f) takeOff(w, s, f); }
  if (s.still || s.closed || w.t < s.order || l.some((f) => f.left > 0)) return; s.order = w.t + 12;
  const foes = [...w.contacts[s.side].values()].filter((c) => !w.ships[c.id].sunk && !w.ships[c.id].out && w.ships[c.id].depth < 3 && w.t - c.t < 500).sort((a, b) => w.ships[b.id].cls.full - w.ships[a.id].cls.full), up = (r: Role) => l.filter((f) => f.load.role === r && f.phase !== 'home'), dark = w.light < 0.35;
  const have = (r: Role, ok: (t: PlaneType) => boolean = () => true) => s.air.filter((g) => g.ready > 0 && ok(PLANES[g.type]) && PLANES[g.type].loads.some((q) => q.role === r)).sort((a, b) => b.ready - a.ready)[0], jet = PLANES[s.air[0].type].kind === 'jet';
  const cap = have('cap', (t) => t.job.includes('ighter')), foe = w.enemies(w.ships.find((q) => q.side === s.side)!)[0], way = foe ? bearing(s.x, s.y, foe.x, foe.y) : 0;
  if (cap && !dark && !up('cap').some((f) => f.escort === undefined)) { launch(w, s, cap, 'cap', jet ? 2 : 4, { x: s.x + Math.sin(way) * (jet ? 30000 : 6000), y: s.y + Math.cos(way) * (jet ? 30000 : 6000) }); return; }
  // Bombers of the day do not find ships in the dark; heavy aircraft with torpedoes and jets with radar do.
  const hit = have('strike', (t) => !dark || !!t.radar || !!t.heavy); if (foes.length && hit && up('strike').length < 2) { const c = foes[0], f = launch(w, s, hit, 'strike', jet ? 4 : 9, { id: c.id, x: c.x, y: c.y }), e = have('cap', (t) => t.job.includes('ighter')); if (f && e && !dark && e.type !== f.type && e.ready > 2) launch(w, s, e, 'cap', Math.min(4, e.ready), f.area, f.id); return; }
  if (!foes.length && up('scout').length < 2 && w.t > s.seen) { s.seen = w.t + 420; const g = have('scout') ?? have('strike') ?? cap; if (g && foe) { const role = PLANES[g.type].loads.some((q) => q.role === 'scout') ? 'scout' : 'strike', a = way + w.rng.gauss() * 0.4, d = Math.hypot(foe.x - s.x, foe.y - s.y) * w.rng.range(0.8, 1.1); launch(w, s, g, role as Role, role === 'scout' ? 1 : 2, { x: s.x + Math.sin(a) * d, y: s.y + Math.cos(a) * d }); } }
}
/** Has one side had enough? */
export function stripOver(w: World) {
  const s = w.strip; if (!s || s.still || w.over >= 0) return; const foes = w.ships.filter((q) => q.side !== s.side), left = stripAir(w, s), name = w.ground!.zone.name;
  if (s.holes >= 1.6) { w.over = 1 - s.side; w.why = `The airstrip on ${name} is destroyed`; } else if (!left) { w.over = 1 - s.side; w.why = `No aircraft left on ${name}`; } else if (foes.every((q) => q.sunk || q.out)) { w.over = s.side; w.why = `${name} has driven off the enemy`; }
  else if (w.t > 7200 && foes.every((q) => q.ai)) { const a = left / s.n0, b = foes.reduce((n, q) => n + (q.sunk || q.out ? 0 : (q.cls.full * q.hp) / q.maxHp), 0) / foes.reduce((n, q) => n + q.cls.full, 0); w.over = a > b ? s.side : 1 - s.side; w.why = a > b ? `${name} is still flying` : `${name} has lost too many aircraft`; }
}

const reachOf = (s: Ship) => Math.max(0, ...s.cls.mounts.map((m, i) => { const g = WEAPONS[m.w]; return g.kind === 'gun' && g.cal >= 76 && s.mounts[i].hp > 0 && s.mounts[i].ammo > 0 ? (g as Gun).maxRange : 0; }));
/** Course of a computer-commanded ship that attacks the field: gun ships close in and steam round it, carriers keep away. True if it has decided. */
export function besiege(w: World, s: Ship, steer: (s: Ship, hdg: number, throttle: number) => void): boolean {
  const f = w.strip; if (!f || s.cls.maxDepth) return false;
  if (s.side === f.side) { // the guard boat stays off its island unless somebody comes for it
    if ([...w.contacts[s.side].values()].some((c) => c.live && !w.ships[c.id].sunk && !w.ships[c.id].out && Math.hypot(c.x - s.x, c.y - s.y) < 14000)) return false; const d = Math.hypot(f.x - s.x, f.y - s.y); steer(s, bearing(s.x, s.y, f.x, f.y) + (1 - clamp((d - 4500) / 1500, -1, 1)) * (Math.PI / 2), 0.35); return true;
  }
  if ([...w.contacts[s.side].values()].some((c) => c.live && !w.ships[c.id].sunk && !w.ships[c.id].out && w.ships[c.id].cls.full > 900 && Math.hypot(c.x - s.x, c.y - s.y) < 20000)) return false;
  const d = Math.hypot(f.x - s.x, f.y - s.y), b = bearing(s.x, s.y, f.x, f.y), big = s.cls.type === 'CV' || s.cls.type === 'AK', want = big ? 70000 : clamp(reachOf(s) * 0.72, 7500, 17000), e = clamp((d - want) / 5000, -1, 1); steer(s, b + (1 - e) * (Math.PI / 2) * (s.side ? 1 : -1), big ? 0.7 : d > want + 6000 ? 0.9 : 0.6); return true;
}
/** Fire orders of a side nobody commands: at the runway, the parked aircraft and the flak. Every half minute. */
export function siegeStaff(w: World) {
  const f = w.strip!, g = w.ground!; if (w.ships.some((s) => s.side === g.side && !s.ai)) return; const l = parked(f), flak = g.sites.filter((s) => s.kind === 'aa' && s.men > 0), R = w.rng;
  const aim = () => { const k = R.next(); if (l.length && k < 0.4) return l[Math.floor(R.next() * l.length)]; if (flak.length && k < 0.55) return flak[Math.floor(R.next() * flak.length)]; return onStrip(f, R.range(-380, 380), 0); };
  for (const s of w.ships) { if (s.side !== g.side || s.sunk || s.out || s.target) continue; if (!g.missions.some((m) => m.ship === s.id) && Math.hypot(f.x - s.x, f.y - s.y) < reachOf(s) * 0.97) { const q = aim(); callFire(w, s, q.x, q.y); } if (w.t > 90 && w.flights.filter((k) => k.home === s.id && k.ground).length < 3) for (const a of s.air) if (a.ready > 3) { const q = aim(); if (!callAir(w, s, a.type, PLANES[a.type].kind === 'jet' ? 4 : 8, q.x, q.y)) break; } }
}
/** What lookouts and radar on the island see of a ship at sea, m. */
export function coastWatch(w: World, s: Strip, x: number, y: number, top: number) { const d = Math.hypot(x - s.x, y - s.y), eye = 3570 * (Math.sqrt(45) + Math.sqrt(top)), radar = 4120 * (Math.sqrt(45) + Math.sqrt(top)); return s.flag.year >= 1942 && d < Math.min(radar, s.flag.year < 1950 ? 32000 : 60000) ? 'radar' : d < Math.min(eye, w.weather.vis) * clamp(w.light * 1.3, 0.12, 1) ? 'visual' : null; }
