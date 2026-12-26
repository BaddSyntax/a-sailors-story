import type { Ship, World } from './world.ts';
import type { DeckPlane } from './deck.ts';
import { BOMBS, PLANES } from './planedefs.ts';
import { WEAPONS } from './weapons.ts';
import { hullAt } from './shipdef.ts';
import type { ShipClass } from './shipdef.ts';
import { clamp, wrap } from './math.ts';
import { windMs } from './weather.ts';

/* Fires burn at places in the ship. Each one feeds on what is around it, and grows as long as it gets more than
   the fire parties can take away. `s.fire` is always the sum of them, 0 to 10. */
export interface Fire { /** ship-local metres */ x: number; y: number; size: number; /** on deck and upper works, or in hangars, messes and machinery */ deck: 'open' | 'inside'; /** what is left to burn here */ fuel: number; /** when it broke out */ t0: number }
/** A place that has burned: scorched for good, and with little left to feed another fire. */
export interface Scorch { x: number; y: number; r: number; open: boolean }
/** Damage points of a bomb, torpedo or missile that goes off in a fire, handed in by damage.ts. */
export interface Blasts { bomb(kg: number): number; torpedo(kg: number): number; missile(kg: number): number; tear(s: Ship, x: number, side: number, vol: number): void }

export const MOST = 12;
const TOTAL = 10, APART = 6;
const big = (c: ShipClass) => c.type === 'CV';
/** Escort carriers and assault ships have a small spec only when they are escorts with a landing spot. */
const carrier = (s: Ship) => big(s.cls) && s.deck && !s.deck.spec.small ? s.deck : null;
const reachOf = (f: Fire) => 3 + f.size * 2.4;

/** Share of what lands on the flight deck that is kept out of the hangar. British and later American carriers had it of armor. */
export const deckArmor = (c: ShipClass) => (!big(c) ? 0 : c.nation === 'Britain' && c.year >= 1940 && c.year < 1955 && c.deck >= 50 ? 0.85 : c.id === 'taiho' || (c.year >= 1945 && c.full > 50000) ? 0.6 : 0);
/** How readily petrol vapour gathers and goes off, 1 for the carriers of 1942. Learned the hard way: drained and
 *  gas-filled lines from 1943, British cylinders in water jackets, and jet fuel that hardly gives off vapour. */
export const gasRisk = (c: ShipClass) => (c.year >= 1960 ? 0.08 : c.nation === 'Britain' ? 0.15 : c.year >= 1950 ? 0.3 : c.nation === 'Japan' ? 1.4 : c.year >= 1943 ? 0.35 : 1);
/** Bombs that sit in a fire: older ones cook off within minutes, those made since the 1980s mostly just burn. */
const touchy = (c: ShipClass) => (c.year >= 1985 ? 0.25 : c.nation === 'Britain' && c.year < 1950 ? 0.6 : c.nation === 'Japan' && c.year < 1946 ? 1.2 : 1);
/** Fire mains, pumps, trained men and foam. */
function parties(s: Ship, f: Fire) { const c = s.cls, men = clamp(Math.sqrt(c.crew / (0.9 * Math.pow(c.full, 0.7))) + (c.year > 1960 ? 0.25 : 0), 0.45, 1.2); return men * (s.engine < 0.1 ? 0.55 : 1) * (c.type === 'AK' ? 0.8 : c.nation === 'Japan' && c.year > 1935 && c.year < 1946 ? 0.8 : big(c) && c.nation === 'USA' && c.year < 1943 ? /* before the fire-fighting schools */ 0.88 : 1) * (f.deck === 'open' ? (big(c) && c.year >= 1969 ? 1.6 : 1.1) : c.year >= 1975 ? 1.15 : 1) * (Math.abs(s.list) > 0.25 ? 0.8 : 1); }

/** Aircraft standing about, which can be lost without upsetting the lifts and the tractors. */
const still = (p: DeckPlane) => !p.plan && p.bolt < 0 && (p.st === 'spot' || p.st === 'hangar' || p.st === 'ready' || p.st === 'spread' || p.st === 'wait') && (p.low === 0 || p.low === 1);
const beside = (s: Ship, x: number, y: number, low: number, r: number) => { const d = carrier(s); return d ? d.planes.filter((p) => still(p) && p.low === low && Math.hypot(p.x - x, (p.y - y) * (low ? 0.6 : 1)) < r) : []; };
/** On a crowded deck the men push the nearest ones clear and strip the bombs off the rest, so that a full park is little more dangerous than a loose one. */
const thin = (s: Ship, low: number) => (low ? 1 : Math.min(1, CROWD / Math.max(1, s.deck!.planes.filter((p) => p.low < 0.5).length))), CROWD = 7;
/** Kilograms of bombs, torpedoes or missiles hanging under it. Aircraft being got ready in the hangar are armed as well. */
export function warload(w: World, s: Ship, p: DeckPlane) {
  const f = p.flight >= 0 ? w.flights.find((q) => q.id === p.flight) : undefined, l = f?.load ?? (p.busy > w.t && s.cls.year < 1960 ? PLANES[p.type].loads.find((q) => q.role === 'strike') : w.flights.find((q) => q.home === s.id && q.type === p.type && q.left > 0)?.load);
  let kg = 0; for (const q of l?.stores ?? []) { const b = BOMBS[q.w], m = WEAPONS[q.w]; kg += q.n * (b ? b.mass : m && 'warhead' in m ? m.warhead : 40); } return kg;
}
/** Strike an aircraft off the ship's books. */
function lose(w: World, s: Ship, p: DeckPlane) {
  const d = s.deck!, g = s.air.find((a) => a.type === p.type); if (!g) return false; const own = p.flight >= 0 ? w.flights.find((f) => f.id === p.flight && f.left > 0) : undefined;
  if (own) own.left--; else if (p.busy > w.t && g.turn.length) g.turn.splice(g.turn.indexOf(Math.min(...g.turn)), 1); else if (g.ready > 0) g.ready--; else { const f = w.flights.find((q) => q.home === s.id && q.type === p.type && q.left > 0); if (f) f.left--; else if (g.turn.length) g.turn.shift(); else return false; }
  d.planes.splice(d.planes.indexOf(p), 1); return true;
}

const zone = (s: Ship, x: number) => (x > s.cls.L * 0.17 ? 'forward' : x < -s.cls.L * 0.17 ? 'aft' : 'amidships');
export function placeName(s: Ship, f: Pick<Fire, 'x' | 'deck'>) {
  const d = carrier(s), z = zone(s, f.x); if (!d) return z; const h = d.spec.hangar; return f.deck === 'open' ? `on the flight deck ${z}` : f.x > h.x0 - 4 && f.x < h.x1 + 4 ? `on the hangar deck ${z}` : `below decks ${z}`;
}
const total = (s: Ship) => { let t = 0; for (const f of s.fires) t += f.size; return t; };
const say = (w: World, s: Ship, t: string, level: 1 | 2) => { s.fireSaid = w.t; w.msg(s.side, `${s.name}: ${t}`, level); };

/** What there is to burn: 0.7 for an ordinary warship, 1.35 for a merchantman, 3 among parked aircraft. */
function risk(w: World, s: Ship, x: number, y: number, deck: Fire['deck']) {
  const c = s.cls, d = carrier(s); let k = c.type === 'AK' ? 1.35 : c.type === 'SS' ? 0.6 : c.year > 1960 && c.year < 1986 && c.full < 10000 ? 0.95 : 0.7;
  if (d) { const h = d.spec.hangar, n = beside(s, x, y, deck === 'open' ? 0 : 1, 15).length, v = s.avn, full = v && v.gasMax ? v.gas / v.gasMax : 0; if (deck === 'inside' && x > h.x0 - 4 && x < h.x1 + 4) k += (/* closed in, with no side to throw anything over */ c.nation === 'Japan' && c.year < 1946 ? 0.8 : 0.35) + 0.5 * Math.sqrt(gasRisk(c)) * full; k += Math.min(2.4, n * 0.4) * (c.nation === 'Britain' && c.year < 1950 ? 0.7 : 1); }
  else for (const [i, m] of c.mounts.entries()) if (m.z > 0 && s.mounts[i].ammo > 0 && Math.hypot(m.x - x, m.y - y) < 7 && WEAPONS[m.w].kind !== 'dc') { k += 0.25; break; }
  return k;
}
const cap = (s: Ship, k: number) => Math.min(4, (0.5 + 0.9 * k) * Math.pow(s.cls.full / 3000, 0.12));

/** Start a fire, or feed the one that already burns there. */
export function ignite(w: World, s: Ship, x: number, y: number, size: number, deck: Fire['deck'], quiet = false) {
  sync(w, s); size = Math.min(size, TOTAL - s.fire); if (size <= 0.02 || s.sunk || s.depth > 3) return;
  const hb = Math.max(1, hullAt(s.cls, clamp(x, -s.cls.L * 0.47, s.cls.L * 0.47)).hb - 1.5); x = clamp(x, -s.cls.L * 0.47, s.cls.L * 0.47); y = clamp(y, -hb, hb) * (deck === 'inside' ? 0.7 : 1);
  // The nearest first: a big blaze takes in the places next to it.
  const go = x > 0 ? -1 : 1; for (let step = 0; size > 0.02 && step < 8; step++) {
    const l = s.fires.filter((f) => f.deck === deck).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)); let f = l[0] && (Math.hypot(l[0].x - x, l[0].y - y) < APART || s.fires.length >= MOST) ? l[0] : undefined;
    if (!f && s.fires.length >= MOST) f = s.fires[0]; const most = 4.5;
    if (!f) { f = { x, y, size: 0, deck, t0: w.t, fuel: (150 + 450 * risk(w, s, x, y, deck)) * Math.pow(s.cls.full / 3000, 0.1) }; const at = placeName(s, f), known = s.fires.some((q) => placeName(s, q) === at); s.fires.push(f); if (!quiet && !known && (size > 0.25 || w.t - s.fireSaid > 20)) say(w, s, `fire ${at}`, 2); }
    const k = Math.min(size, Math.max(0, most - f.size)); f.size += k; size -= k; mark(s, f); if (s.fires.length >= MOST && k < 0.01) break; if (size > 0.02) x = clamp(x + go * (APART + 1.5), -s.cls.L * 0.47, s.cls.L * 0.47);
  }
  s.fire = total(s);
}
/** Other parts of the game may set `s.fire` outright: bring the places into line with it. */
export function sync(w: World, s: Ship) {
  const t = total(s), want = clamp(s.fire, 0, TOTAL); if (Math.abs(want - t) < 1e-6) { s.fire = t; return; } if (want <= 0) { s.fires.length = 0; s.fire = 0; return; }
  if (want < t) { for (const f of s.fires) f.size *= want / t; s.fire = want; return; }
  s.fire = t; let left = want - t; for (let i = 0; left > 0.02 && i < 20; i++) { const n = Math.min(1.6, left), o = s.fires[i % Math.max(1, s.fires.length)], q = ((s.id * 37 + i) * 0.618034) % 1; left -= n; ignite(w, s, o ? o.x + (q - 0.5) * 24 : (q - 0.5) * s.cls.L * 0.6, o ? o.y * 0.5 : 0, n, i % 2 ? 'inside' : 'open', true); }
  s.fire = total(s);
}
function mark(s: Ship, f: Fire) {
  const r = 1.8 + f.size * 2.1, o = s.scorch.find((q) => q.open === (f.deck === 'open') && Math.hypot(q.x - f.x, q.y - f.y) < 3.5); if (o) { o.r = Math.max(o.r, r); return; }
  if (f.size > 0.2) { s.scorch.push({ x: f.x, y: f.y, r, open: f.deck === 'open' }); if (s.scorch.length > 16) s.scorch.splice(s.scorch.reduce((m, q, i, a) => (q.r < a[m].r ? i : m), 0), 1); }
}

/** Where a fire below shows itself: the nearest lift, the edge of the flight deck, or the ship's side. */
export function vent(s: Ship, x: number, y: number): [number, number] {
  const d = carrier(s), side = y >= 0 ? 1 : -1; if (!d) return [x, side * hullAt(s.cls, x).hb * 0.72]; const l = d.spec.lifts.find((q) => q.door === undefined && Math.hypot(q.x - x, (q.y - y) * 0.5) < 14); if (l) return [l.x, l.y];
  let m = 0; const e = d.spec.edge; for (let i = 0; i < e.length; i++) { const a = e[i], b = e[(i + 1) % e.length]; if (a[0] <= x !== b[0] <= x) m = Math.max(m, side * (a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1]))); } return [x, side * (m > 2 ? m : hullAt(s.cls, x).hb)];
}

/** Does it burn where aircraft have to go? Launching and landing stop. */
export function deckBurns(s: Ship): boolean {
  const d = s.deck; if (!d || !s.fires.length) return s.fire > 1.5; if (d.spec.small) { const h = d.spec.helo[0] ?? d.spec.land; return s.fire > 3 || s.fires.some((f) => f.size > 0.4 && Math.hypot(f.x - h.x, f.y - h.y) < 22); }
  let a = 0, b = 0; for (const f of s.fires) if (f.deck === 'open') a += f.size; else b += f.size; return a > 1.2 || b > 4 || a + b > 4.5;
}
/** Metres clear of flames along a strip of deck. */
export const strewn = (s: Ship, t: { x: number; y: number; r: number }, from: number, to: number, half: number) => s.fires.some((f) => { if (f.deck !== 'open' || f.size < 0.15) return false; const dx = f.x - t.x, dy = f.y - t.y, a = dx * Math.cos(t.r) + dy * Math.sin(t.r), b = -dx * Math.sin(t.r) + dy * Math.cos(t.r), r = 1 + f.size * 2; return a > from - r && a < to + r && Math.abs(b) < half + r; });

/** A shell, bomb or missile bursts among aircraft. `kg` is the weight of what burst. */
export function amongAircraft(w: World, s: Ship, x: number, y: number, low: number, r: number, kg: number, B: Blasts) {
  let n = 0; const near = beside(s, x, y, low, r), p0 = clamp(0.12 + kg / 500, 0.12, 0.5) * thin(s, low); for (const p of near) if (w.rng.chance(p0)) { const load = warload(w, s, p), at = { x: p.x, y: p.y }; if (!lose(w, s, p)) continue; n++; ignite(w, s, at.x, at.y, 0.35, low ? 'inside' : 'open', true); if (load > 60 && w.rng.chance(0.3 * thin(s, low) * touchy(s.cls))) burst(w, s, at.x, at.y, low, load, B); }
  if (n) w.msg(s.side, `${s.name}: ${n} aircraft destroyed ${low ? 'in the hangar' : 'on deck'}`, 2);
}
/** Its bombs go off: more damage, a hole in the deck, and burning fuel thrown over the neighbours. */
function burst(w: World, s: Ship, x: number, y: number, low: number, kg: number, B: Blasts) {
  const q = w.toWorld(s, x, y), e = Math.min(kg, 700); w.events.push({ k: 'explode', x: q.x, y: q.y, size: 1.6 + Math.pow(e / 450, 0.4), ship: s.id, dry: true }); s.hp -= B.bomb(e) * (low ? 0.5 : 0.32) * w.rng.range(0.6, 1.3);
  ignite(w, s, x + w.rng.range(-7, 7), y + w.rng.range(-5, 5), 0.5, low ? 'inside' : 'open', true); if (!low && w.rng.chance(0.3 * (1 - deckArmor(s.cls)))) ignite(w, s, x, y, 0.5, 'inside'); if (low && w.rng.chance(0.15)) s.engine = Math.max(0.1, s.engine - 0.15);
}

/** Once a second. `hands` is the part of the damage-control effort that goes to fires, 0 to 3. */
export function burnTick(w: World, s: Ship, hands: number, dt: number, B: Blasts) {
  const R = w.rng, c = s.cls, d = carrier(s); sync(w, s); if (s.depth > 3) { s.fires.length = 0; s.fire = 0; } if (!s.fires.length) { s.dump = false; return; }
  const was = s.fire, wd = windMs(w.weather.wind), a = wrap(w.weather.dir - s.hdg), vx = Math.cos(a) * wd - s.spd, vy = -Math.sin(a) * wd, air = Math.hypot(vx, vy); let share = 0; for (const f of s.fires) share += Math.sqrt(f.size);
  const over: { x: number; y: number; deck: Fire['deck']; from: Fire }[] = [];
  for (const f of s.fires) {
    const k = risk(w, s, f.x, f.y, f.deck), open = f.deck === 'open', wet = s.flood[clamp(Math.floor((f.x / c.L + 0.5) * 10), 0, 9)], most = cap(s, k);
    let g = 0.0065 * k * f.size * (1 - f.size / most) * (open ? 1 + Math.min(0.5, air * 0.02) : s.magFlooded ? 0.8 : 1) + (R.next() - 0.5) * 0.012 * Math.min(1, f.size * 2) + 0.001; if (f.fuel <= 0) g = -0.004 - 0.004 * f.size;
    g -= (0.0095 * hands * parties(s, f) * /* it takes a while to find it, close the doors and lay out the hoses */ clamp(0.25 + (w.t - f.t0) / 130, 0.25, 1) * Math.sqrt(f.size)) / share; if (open) g -= 0.006 * w.weather.rain; else if (wet > 0.3) g -= 0.02 * wet;
    f.size = Math.max(0, f.size + g * dt); f.fuel -= f.size * dt * 0.6; if (R.chance(0.05)) mark(s, f);
    // To the next compartment, or with the wind over the deck, or through the deck.
    if (f.size > 0.3 + most * 0.4 && R.chance(0.0016 * k * (f.size - 0.3) * dt)) { const up = R.chance(open ? 0.12 * (1 - deckArmor(c)) : 0.25), r = APART + 1.5 + R.next() * 6, u = air > 1 ? vx / air : 0, dir = open ? (R.chance(0.5 + 0.4 * u) ? 1 : -1) : R.chance(0.5) ? 1 : -1; over.push(up ? { x: f.x + R.range(-4, 4), y: f.y, deck: open ? 'inside' : 'open', from: f } : { x: f.x + dir * r, y: open && air > 1 ? f.y + (vy / air) * 4 + R.range(-3, 3) : R.range(-0.4, 0.4) * c.B, deck: f.deck, from: f }); }
  }
  for (const o of over) { if (Math.abs(o.x) > c.L * 0.47 || s.scorch.some((q) => q.open === (o.deck === 'open') && q.r > 3 && Math.hypot(q.x - o.x, q.y - o.y) < 4 && !s.fires.some((f) => Math.hypot(f.x - q.x, f.y - q.y) < 4)) || (s.fires.length >= MOST && !s.fires.some((f) => f.deck === o.deck && Math.hypot(f.x - o.x, f.y - o.y) < APART))) continue; const n = s.fires.length, dir = o.x > o.from.x + 2 ? 'spreading forward' : o.x < o.from.x - 2 ? 'spreading aft' : ''; ignite(w, s, o.x, o.y, 0.3, o.deck, true); if (s.fires.length > n && w.t - s.fireSaid > 12) say(w, s, o.deck !== o.from.deck ? `fire has spread ${o.deck === 'open' ? (d ? 'up to the flight deck' : 'to the upper deck') : d ? 'down to the hangar' : 'below'}, ${zone(s, o.x)}` : `fire ${placeName(s, o.from)}, ${dir || 'spreading'}`, 2); }
  jettison(w, s, dt);
  // What stands in the flames: aircraft with their fuel and bombs, ready ammunition, torpedoes and missiles in their launchers.
  const calm = 1 - 0.8 * Math.min(1, s.jet); let gone = 0, low = 0; for (const f of [...s.fires]) {
    const near = d ? beside(s, f.x, f.y, f.deck === 'open' ? 0 : 1, reachOf(f) + 2) : [], share = d ? thin(s, f.deck === 'open' ? 0 : 1) : 1; for (const p of near) { if (!R.chance(0.011 * share * Math.min(2.5, f.size) * dt)) continue; const load = warload(w, s, p), x = p.x, y = p.y, l = p.low; if (!lose(w, s, p)) continue; gone++; low += l; ignite(w, s, x, y, 0.35, f.deck, true); f.fuel += 60; if (load > 60 && R.chance(0.75 * share * touchy(c) * calm)) burst(w, s, x, y, l, load, B); }
    if (f.deck === 'open' && !s.magFlooded) for (const [i, m] of c.mounts.entries()) { const t = s.mounts[i], q = WEAPONS[m.w]; if (m.z <= 0 || t.ammo <= 0 || t.hp <= -1 || q.kind === 'dc' || Math.hypot(m.x - f.x, m.y - f.y) > reachOf(f)) continue; if (!R.chance((q.kind === 'torp' ? 0.0007 : 0.0004) * f.size * calm * dt)) continue; cook(w, s, i, f, B); }
  }
  s.burnt += gone; if (gone && (s.burnt >= 4 || w.t - s.lostSaid > 40)) { s.lostSaid = w.t; w.msg(s.side, `${s.name}: ${s.burnt} aircraft ${low ? 'in the hangar' : 'on deck'} caught fire`, 2); s.burnt = 0; }
  // Petrol vapour between decks, looking for a spark.
  if (d && s.avn && s.avn.gas > 5) for (const f of s.fires) if (f.deck === 'inside' && f.size > 0.8 && R.chance(0.00022 * gasRisk(c) * f.size * (0.3 + 0.7 * (s.avn.gas / s.avn.gasMax)) * dt)) { vapour(w, s, f); break; }
  const names = s.fires.filter((f) => f.size < 0.05).map((f) => placeName(s, f)); if (names.length) { s.fires = s.fires.filter((f) => f.size >= 0.05); if (!s.fires.length) { s.dump = false; s.jet = s.burnt = 0; } if (!s.fires.length) say(w, s, s.scorch.length > 2 ? 'all fires are out' : `fire ${names[0]} is out`, 1); else { const n = names.find((q) => !s.fires.some((f) => placeName(s, f) === q)); if (n && w.t - s.fireSaid > 5) say(w, s, `fire ${n} is out`, 1); } }
  let t = total(s); if (t > TOTAL) { for (const f of s.fires) f.size *= TOTAL / t; t = TOTAL; } s.fire = t; if (was <= 5 && t > 5 && !s.out) say(w, s, 'the fires are getting out of hand', 2);
}
/** Ammunition standing by a mount, or what is in its tubes and rails. */
function cook(w: World, s: Ship, i: number, f: Fire, B: Blasts) {
  const m = s.cls.mounts[i], q = WEAPONS[m.w], t = s.mounts[i], at = w.toWorld(s, m.x, m.y), name = s.cls.batteries.find((b) => b.mounts.includes(i))!.label; let hurt = 0;
  if (q.kind === 'gun') { hurt = 10 + Math.min(60, q.cal * 0.35); w.msg(s.side, `${s.name}: ready ammunition exploding, ${name}`, 2); }
  else if (q.kind === 'torp') { hurt = B.torpedo(q.warhead) * 0.42; B.tear(s, m.x, Math.sign(m.y) || 1, 0.25); w.msg(s.side, `${s.name}: TORPEDOES EXPLODED IN THEIR TUBES`, 2); } else if (q.kind === 'msl') { hurt = B.missile(q.warhead) * 0.5; w.msg(s.side, `${s.name}: missile blew up on its launcher, ${name}`, 2); }
  w.events.push({ k: 'explode', x: at.x, y: at.y, size: q.kind === 'gun' ? 1 : 2.4, ship: s.id, dry: true }); t.hp = -1; t.ammo = 0; s.hp -= hurt * w.rng.range(0.7, 1.2); ignite(w, s, m.x, m.y, q.kind === 'gun' ? 0.3 : 1, 'open', true); f.fuel += 100;
}
/** Lexington, Taiho, Wasp: the fire was in hand, and then the petrol went. */
function vapour(w: World, s: Ship, f: Fire) {
  const q = w.toWorld(s, f.x, 0), v = s.avn!; w.events.push({ k: 'explode', x: q.x, y: q.y, size: 5.5, ship: s.id, dry: true }); s.hp -= s.maxHp * w.rng.range(0.12, 0.32); s.engine = Math.max(0, s.engine - w.rng.range(0.15, 0.5)); v.gas *= 0.65; w.msg(s.side, `${s.name}: AVIATION FUEL EXPLOSION`, 2);
  for (let i = 0; i < 3; i++) ignite(w, s, f.x + w.rng.range(-0.16, 0.16) * s.cls.L, 0, 0.9, i === 2 ? 'open' : 'inside', true);
}
/** Over the side with whatever could go off: aircraft next to the flames, bombs from the racks, torpedoes from their tubes. */
function jettison(w: World, s: Ship, dt: number) {
  if (s.ai && !s.out) s.dump = s.fire > 3.5 || (s.dump && s.fire > 1); if (!s.dump || s.out) return; const was = s.jet; s.jet = Math.min(1, s.jet + dt / 150);
  if (was < 0.3 && s.jet >= 0.3) { let n = 0; s.cls.mounts.forEach((m, i) => { if (m.z > 0 && s.cls.type !== 'SS' && WEAPONS[m.w].kind === 'torp' && s.mounts[i].ammo > 0) { s.mounts[i].ammo = 0; n++; } }); if (n) w.msg(s.side, `${s.name}: torpedoes jettisoned`, 1); }
  if (carrier(s) && Math.floor(w.t / 12) !== Math.floor((w.t - dt) / 12)) for (const f of s.fires) if (f.deck === 'open') { const p = beside(s, f.x, f.y, 0, reachOf(f) + 14)[0]; if (p && lose(w, s, p)) { w.msg(s.side, `${s.name}: ${PLANES[p.type].name} pushed over the side`, 1); break; } }
}
