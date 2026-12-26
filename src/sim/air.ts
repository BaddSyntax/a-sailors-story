import { tankage } from './fits.ts';
import { shaken } from './aa.ts';
import type { Guard } from './airguard.ts';
import type { Stick } from './airborne.ts';
import { circle } from './drones.ts';
import { fired } from './score.ts';
import { missilePoints } from './damage.ts';
import type { Contact, Shell, Ship, World } from './world.ts';
import { DT } from './world.ts';
import { BOMBS, PLANES } from './planedefs.ts';
import type { Bomb, Load, PlaneType, Role, Store } from './planedefs.ts';
import type { AirObj } from './missiles.ts';
import { hurtAir, inFlight, launchMissile } from './missiles.ts';
import type { DepthCharge, Gun, Missile, Torpedo } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { approach, bearing, clamp, DEG, KTS, wrap } from './math.ts';
import { windMs } from './weather.ts';
import { swift, canLand, deckStep, deckTick, jumps, trap, railed } from './deck.ts';
import { deckBurns } from './fires.ts';
import type { DeckPlane } from './deck.ts';
import { fetch, floatStep, waterside } from './floats.ts';
import { canArm, draw, giveBack } from './stores.ts';
import { GIVE, goHome, refuel, supportTick } from './support.ts';

import { liftTick, seats, supportTickAir } from './ashore.ts';
export interface Flight { id: number; side: number; home: number; type: string; load: Load; targetId: number; area: { x: number; y: number }; phase: 'form' | 'out' | 'attack' | 'station' | 'home'; size: number; left: number; t0: number; lost: number; /** when a strike began searching for its target */ hunt?: number; /** strike flight these fighters guard */ escort?: number; /** seconds of briefing and arming before the first aircraft moves */ prep?: number; /** goes under water, and stays there: how deep, m */ deep?: number; /** a harmless practice target that only circles */ drone?: { x: number; y: number; r: number; z: number }; /** a place on land to bomb */ ground?: { x: number; y: number }; /** troops to a landing zone: how many, men in each aircraft, aircraft unloaded */ lift?: { x: number; y: number; men: number; per: number; down: number; /** by parachute, on this heading */ para?: boolean; hdg?: number }; /** airfield this shore-based flight came from */ base?: { x: number; y: number }; /** it flies from the airstrip on the island */ strip?: boolean; /** whose aircraft it is, when that is not the ship's own */ flag?: { nation: string; year: number }; /** sent up by a standing order */ std?: 'cap' | 'aew' | 'asw' | 'scout' | 'alert' | 'tank' }
/** Standing orders: what the ship keeps in the air or on deck without being asked. */
export interface Standing { /** fighters on station */ cap: number; /** fighters manned on deck, for launch in minutes */ alert: number; aew: boolean; asw: boolean; scout: boolean; tank: boolean; /** patrol station, metres east and north of the ship */ capX: number; capY: number; next: number; /** turn into the wind by itself whenever flying needs it */ wind: boolean; need: number; back: number | null }
export const PREP = 120;
export interface Plane extends AirObj { kind: 'plane'; /** how badly flak has shaken the crew, and when that was reckoned */ shake?: number; shakeT?: number; type: PlaneType; flight: Flight; slot: number; fuel: number; /** drop tanks still under the wings */ tanks?: boolean; stores: Store[]; mode: 'climb' | 'fly' | 'run' | 'dive' | 'egress' | 'land' | 'tank'; /** kg a tanker can still give */ gas?: number; tanker?: number; /** plugged in */ hose?: boolean; /** in the water, or just out of it and gathering speed */ wet?: boolean; /** rolling off the deck of this ship after missing the wires */ bolt?: number; until: number; gx: number; gy: number; gz: number; gv: number; dip: boolean; passes: number; /** seconds of gunfire left */ ammo: number; /** sonobuoys left */ buoys: number; /** troops aboard, and at the start */ men?: number; men0?: number; /** those who have jumped */ stick?: Stick; /** flares and foil left */ guard?: Guard; /** coming down on a runway ashore: 1 final approach, 2 on the ground */ down?: number }
/** `heard` is the last boat this buoy picked up, when, and how far off. */
export interface Buoy { n: number; x: number; y: number; side: number; t0: number; until: number; range: number; heard: { id: number; t: number; d: number } | null }
/** What a ship has in the hangar and on deck. */
export interface AirGroup { type: string; ready: number; turn: number[] }

export const air = (s: Ship, type: string) => s.air.find((a) => a.type === type);
export const flights = (w: World, s: Ship) => w.flights.filter((f) => f.home === s.id && !f.base);
const prop = (s: Ship) => s.cls.year < 1950;
/** Tankers and transports fly without drop tanks; everything else that can carry them takes them along. */
const tanked = (t: PlaneType, role: string) => tankage(t.id) > 0 && role !== 'tanker' && role !== 'para';
/** Share of the usual time in the air that full tanks add. A little is lost to their drag. */
const extra = (t: PlaneType) => Math.min(0.9, (tankage(t.id) * 0.78) / (t.gas ?? 3500) * 0.8);
/** Empty tanks, and all tanks once there is a fight, are let go. What was in them is lost. */
export function dropTanks(p: Plane) { if (!p.tanks) return; p.tanks = undefined; p.fuel = Math.min(p.fuel, p.type.endurance); }

/** Why nothing can fly right now, or null. */
export function deckState(w: World, s: Ship, t: PlaneType): string | null {
  const rail = railed(s.deck?.spec, t.id), deep = Math.max(0.5, rail?.deep ?? 0); if (!t.float && (s.depth > deep || s.orderDepth > deep)) return 'Submerged';
  if (s.fire > 0 && deckBurns(s)) return 'Deck on fire'; if (Math.abs(s.list) > 0.12) return 'List is too great'; if (w.weather.wind >= (t.kind === 'helo' ? 7 : 9) && !(s.depth > 20)) return 'Too rough to fly'; if (w.weather.vis < 900) return 'No visibility'; if (rail) return null;
  if (t.kind === 'helo' || jumps(s.deck, t.id)) return null; if (t.float) return s.depth > 0.5 || s.orderDepth > 0.5 ? 'Submerged' : w.weather.wind > 6 ? 'Sea too rough to recover it' : w.light < 0.4 ? 'Daylight only' : null;
  /* a deck as long as a runway ashore, and there was only ever one on paper, needs no wind */ if ((s.deck?.spec.launch[0]?.run ?? 0) > 400) return null;
  const wd = windMs(w.weather.wind), over = s.spd - Math.cos(wrap(w.weather.dir - s.hdg)) * wd; return over < (prop(s) ? 12 : 7) ? 'Needs wind over the deck: speed up or turn into the wind' : null;
}

/** Order a mission. Returns the reason if it cannot be flown. */
export function launch(w: World, s: Ship, type: string, loadId: string, n: number, tgt: { id?: number; x?: number; y?: number }): string | null {
  const g = air(s, type), t = PLANES[type]; if (!g || !t) return 'No such aircraft aboard'; n = Math.min(n, g.ready); if (n <= 0) return 'None ready';
  const load = t.loads.find((l) => l.id === loadId) ?? t.loads[0], c = tgt.id !== undefined && tgt.id >= 0 ? w.contact(s.side, tgt.id) : undefined, x = c?.x ?? tgt.x, y = c?.y ?? tgt.y; if (x === undefined || y === undefined) return 'Choose a target or an area';
  if (Math.hypot(x - s.x, y - s.y) > t.cruise * t.endurance * 0.4) return 'Out of range';
  if (load.nuke && !(s.ai ? w.release : s.release)) return 'Nuclear release needed'; const arm = canArm(s, t, load); if (arm.n < 1) return `Out of ${arm.short}`; n = Math.min(n, arm.n); draw(s, t, load, n);
  g.ready -= n; w.flights.push({ id: w.uid++, side: s.side, home: s.id, type, load, targetId: c ? tgt.id! : -1, area: { x, y }, phase: 'form', size: n, left: n, t0: w.t, lost: 0, prep: s.deck && !s.deck.spec.small ? PREP : 0 });
  w.msg(s.side, `${s.name}: ${n} × ${t.name}: ${load.label}`, 0); return null;
}
/** Strike with fighters flown off first to guard it. Returns the reason if the strike cannot be flown. */
export function launchStrike(w: World, s: Ship, type: string, loadId: string, n: number, tgt: { id?: number; x?: number; y?: number }, escorts: number): string | null {
  const err = launch(w, s, type, loadId, n, tgt); if (err || escorts < 1) return err; const f = w.flights[w.flights.length - 1], g = s.air.filter((q) => q.ready > 0 && PLANES[q.type].loads.some((l) => l.role === 'cap')).sort((a, b) => b.ready - a.ready)[0]; if (!g) return null;
  const t = PLANES[g.type], cl = t.loads.find((l) => l.role === 'cap')!, k = Math.min(escorts, g.ready, canArm(s, t, cl).n); if (k < 1) return null; draw(s, t, cl, k); g.ready -= k; w.flights.splice(w.flights.indexOf(f), 0, { id: w.uid++, side: s.side, home: s.id, type: g.type, load: { ...t.loads.find((l) => l.role === 'cap')!, label: 'Strike escort' }, targetId: -1, area: { ...f.area }, phase: 'form', size: k, left: k, t0: w.t, lost: 0, escort: f.id, prep: f.prep }); w.msg(s.side, `${s.name}: ${k} × ${t.name}: Strike escort`, 0); return null;
}
/** Send a flight somewhere else, or at something else. */
export function redirect(w: World, f: Flight, tgt: { id?: number; x: number; y: number }) { if (f.phase === 'home') return; f.targetId = tgt.id ?? -1; f.area = { x: tgt.x, y: tgt.y }; f.hunt = undefined; if (f.phase !== 'form') f.phase = 'out'; void w; }
/** Sends a flight of a kind that can do it under the water, or brings it up again. Below, nobody sees it from the air, and it can neither shoot nor be shot at. */
export function submerge(w: World, f: Flight, deep = 40) { const t = PLANES[f.type].dives; if (!t) return; f.deep = f.deep === undefined && f.phase !== 'home' ? Math.min(deep, t[0]) : undefined; w.msg(f.side, `${PLANES[f.type].name.replace(/^\S+ /, '')} flight ${f.deep === undefined ? 'coming up' : `going under water, to ${f.deep} m`}`, 1); }
export function recall(w: World, f: Flight) { f.phase = 'home'; f.deep = undefined; if (f.left > 0 && !f.strip) { const l = w.ships[f.home].landing; if (f.lift && l) { const n = Math.max(0, f.lift.men - f.lift.per * (f.size - f.left)); l.hold += n; f.lift.men -= n; } const g = air(w.ships[f.home], f.type); if (g) { g.ready += f.left; giveBack(w.ships[f.home], PLANES[f.type], 1, f.load.stores, f.left); } f.left = 0; } }

function spawn(w: World, s: Ship, f: Flight, q?: { x: number; y: number; r: number; h: number; v: number }, base = s.deck?.spec.z ?? 0) {
  const t = PLANES[f.type], helo = t.kind === 'helo', p = q ? w.toWorld(s, q.x, q.y) : w.toWorld(s, helo ? -s.cls.L * 0.42 : t.float ? -s.cls.L * 0.3 : s.cls.L * 0.35, 0), slot = f.size - f.left; f.left--; if (!s.deck || !swift(s.deck)) s.nextLaunch = w.t + (helo ? 25 : prop(s) ? 14 : 11);
  w.planes.push({ uid: w.uid++, kind: 'plane', side: s.side, x: p.x, y: p.y, z: q && (q.h > 2 || q.h < -2) ? base + q.h - s.depth : helo ? 10 : 18, hdg: wrap(s.hdg - (q ? q.r : 0)), v: q && (q.h > 2 || q.h < -2) ? q.v + s.spd : helo ? 5 : prop(s) ? 45 : 75, vz: 0, hp: t.hp, rcs: t.rcs, dead: false, type: t, flight: f, slot, fuel: t.endurance * (1 + (tanked(t, f.load.role) ? extra(t) : 0)), tanks: tanked(t, f.load.role) || undefined, stores: f.load.stores.map((q) => ({ ...q })), mode: 'climb', until: w.t + (helo ? 6 : 14), gx: 0, gy: 0, gz: 0, gv: 0, dip: false, passes: 0, ammo: t.kind === 'jet' ? 8 : 18, buoys: t.buoys ?? 0, gas: f.load.role === 'tanker' ? GIVE[t.id] ?? 0 : 0, men: f.lift ? seats(f.lift, slot) : undefined });
  w.events.push({ k: 'takeoff', x: p.x, y: p.y, jet: t.kind === 'jet' });
}

/** Once a second. */
export function airTick(w: World) {
  for (const s of w.ships) {
    if (!s.air.length || s.sunk || s.out || s.target) continue;
    for (const g of s.air) { const n = g.turn.filter((q) => q <= w.t).length; if (n) { g.ready += n; g.turn = g.turn.filter((q) => q > w.t); } }
    if (s.deck) deckTick(w, s, (type) => !!deckState(w, s, PLANES[type])); else if (!s.floats) { const f = w.flights.find((q) => q.home === s.id && q.left > 0 && !deckState(w, s, PLANES[q.type])); if (f && w.t >= s.nextLaunch) spawn(w, s, f); }
    if (w.tick % 50 === s.id % 5 * 10) standing(w, s); if (!s.ai && s.std.wind) intoWind(w, s);
    if ((s.ai || s.airAuto) && w.tick % 100 === s.id % 10 * 10) airBoss(w, s);
  }
  for (const f of w.flights) { const ps = w.planes.filter((p) => p.flight === f && !p.dead); if (w.ships[f.home].sunk || w.ships[f.home].out) { if (f.base) f.home = w.ships.find((q) => q.side === f.side && !q.sunk && !q.out)?.id ?? f.home; if (!f.strip) f.left = 0; } brain(w, f, ps); }
  w.flights = w.flights.filter((f) => f.left > 0 || w.planes.some((p) => p.flight === f && !p.dead));
  w.buoys = w.buoys.filter((b) => b.until > w.t); supportTick(w);
}

const contactAt = (w: World, c: Contact) => { const a = Math.min(w.t - c.t, 300); return { x: c.x + c.vx * a, y: c.y + c.vy * a }; };
const has = (p: Plane, f: (w: string) => boolean) => p.stores.some((s) => s.n > 0 && f(s.w));
const take = (p: Plane, f: (w: string) => boolean) => { const s = p.stores.find((q) => q.n > 0 && f(q.w)); if (s) s.n--; return s?.w; };
const isAew = (t: PlaneType) => t.job === 'Airborne early warning';
const isMsl = (id: string) => WEAPONS[id]?.kind === 'msl', isAAM = (id: string) => isMsl(id) && (WEAPONS[id] as Missile).role === 'aam', isASM = (id: string) => isMsl(id) && (WEAPONS[id] as Missile).role !== 'aam', isTorp = (id: string) => WEAPONS[id]?.kind === 'torp', isBomb = (id: string) => !!BOMBS[id], isDC = (id: string) => WEAPONS[id]?.kind === 'dc';
const go = (p: Plane, x: number, y: number, z: number, v: number) => { p.gx = x; p.gy = y; p.gz = z; p.gv = v; };

function brain(w: World, f: Flight, ps: Plane[]) {
  if (!ps.length) return; if (f.drone) { circle(f, ps); return; } const t = PLANES[f.type], home = w.ships[f.home], hb = f.base ?? home, lead = ps[0], helo = t.kind === 'helo', c = f.targetId >= 0 ? w.contact(f.side, f.targetId) : undefined;
  if (c) f.area = contactAt(w, c); if (f.targetId >= 0 && (w.ships[f.targetId].sunk || w.ships[f.targetId].out)) { f.targetId = -1; if (f.load.role === 'strike') f.phase = 'home'; }
  const cruiseZ = f.lift?.para ? 450 : helo ? 300 : f.load.role === 'strike' && has(lead, isTorp) ? 1200 : t.kind === 'jet' ? (f.load.role === 'cap' ? 9000 : f.load.role === 'asw' ? 600 : 6000) : f.load.role === 'asw' ? 450 : isAew(t) ? 7500 : f.load.role === 'tanker' ? 6500 : 3600;
  if (f.phase === 'form' && f.escort === undefined && (f.left === 0 || w.t - f.t0 > (w.ships[f.home].deck ? 1100 : 420)) && w.t - f.t0 > 20 && w.planes.some((p) => p.flight === f)) f.phase = 'out';
  if (f.base && f.phase !== 'home' && ps.every((p) => p.mode === 'land')) f.phase = 'home';
  if (f.escort !== undefined) { const q = w.flights.find((o) => o.id === f.escort), head = q && w.planes.find((p) => p.flight === q && !p.dead); if (!q || q.phase === 'home' || (!head && q.phase !== 'form')) f.phase = 'home'; else if (f.phase !== 'home') { f.phase = q.phase === 'form' ? 'form' : 'station'; if (head) f.area = { x: head.x + Math.sin(head.hdg) * 1800, y: head.y + Math.cos(head.hdg) * 1800 }; } }
  const dist = Math.hypot(f.area.x - lead.x, f.area.y - lead.y);
  if (f.phase === 'out' && f.load.role !== 'strike' && dist < 4000) { f.phase = 'station'; if (f.load.role === 'asw') lead.until = 0; }
  if (f.ground && f.phase === 'out' && dist < 12000) f.phase = 'attack'; if (f.lift && f.phase === 'station') f.phase = 'attack';
  if (!f.ground && f.load.role === 'strike' && f.phase === 'out' && dist < Math.max(60000, t.heavy ? strikeRange(lead) + 15000 : 0) && (f.targetId < 0 || !c)) { let b: Contact | null = null, bs = 55000; for (const q of w.contacts[f.side].values()) { const o = w.ships[q.id]; if (o.sunk || o.out || o.depth > 3 || w.t - q.t > 400) continue; const v = Math.hypot(q.x - f.area.x, q.y - f.area.y) - Math.sqrt(o.cls.full) * 60; if (v < bs) { bs = v; b = q; } } if (b) { f.targetId = b.id; f.hunt = undefined; f.area = contactAt(w, b); w.msg(f.side, `${t.name.replace(/^\S+ /, '')} strike: target in sight, ${b.src === 'visual' ? w.ships[b.id].cls.cls : 'radar contact'}`, 1); } }
  if (f.load.role === 'strike' && f.phase === 'out' && !c && dist < 9000) { f.hunt ??= w.t; if (w.t - f.hunt > 1200) { f.phase = 'home'; w.msg(f.side, `${t.name.replace(/^\S+ /, '')} strike: nothing found, returning`, 1); } }
  if (f.phase === 'station' && f.load.role === 'scout' && t.job !== 'Airborne early warning') { f.hunt ??= w.t; if (w.t - f.hunt > 2100) { f.phase = 'home'; if (f.std === undefined) w.msg(f.side, `${t.name.replace(/^\S+ /, '')} search: sector clear, returning`, 0); } }
  if (f.phase === 'out' && f.load.role === 'strike' && (c || f.hunt === undefined && f.targetId >= 0)) { const far = strikeRange(lead); if (dist < far + 800) { f.phase = 'attack'; } }
  for (const p of ps) {
    const back = Math.hypot(hb.x - p.x, hb.y - p.y) / t.cruise, need = back * 1.2 + (home.deck ? (home.deck.spec.small ? 600 : 1000) : 420); if (refuel(w, p, need)) continue; if (p.fuel < need && p.mode !== 'land') p.mode = 'land'; if (f.load.role === 'tanker' && f.phase === 'station' && (p.gas ?? 0) < 500) p.mode = 'land'; if (f.phase === 'home' && p.mode !== 'land' && p.mode !== 'dive') p.mode = 'land';
    if (f.deep !== undefined && p.mode !== 'land' && t.dives) { const deep = Math.max(3, Math.min(f.deep, w.bottom(p.x, p.y) - 6)), k = p.slot - (f.size - 1) / 2, h = bearing(p.x, p.y, f.area.x, f.area.y), near = dist < 1500; go(p, near ? f.area.x + Math.sin(w.t / 90 + p.slot) * 700 : f.area.x + Math.cos(h) * k * 60, near ? f.area.y + Math.cos(w.t / 90 + p.slot) * 700 : f.area.y - Math.sin(h) * k * 60, p.z > 60 ? 25 : -deep, p.z > 60 ? (p.z > 900 ? t.cruise : 90) : t.dives[1]); if (p.mode === 'climb') p.mode = 'fly'; continue; }
    if (p.z < 0 && p.mode === 'land') { go(p, p.x + Math.sin(p.hdg) * 5000, p.y + Math.cos(p.hdg) * 5000, 200, t.cruise); continue; }
    if (p.mode === 'climb') { go(p, p.x + Math.sin(p.hdg) * 5000, p.y + Math.cos(p.hdg) * 5000, 200, t.cruise); if (w.t > p.until) p.mode = 'fly'; continue; }
    if (p.mode === 'land') { land(w, p, home); continue; }
    if (p.ammo <= 0 && f.load.role === 'cap' && !has(p, isAAM)) { p.mode = 'land'; continue; }
    if (f.load.role === 'cap' && intercept(w, p)) continue;
    if (f.phase === 'form') { const a = w.t / 45 + p.slot * 0.25, r = helo ? 1200 : t.kind === 'jet' ? 6000 : 2600; go(p, hb.x + Math.sin(a) * r, hb.y + Math.cos(a) * r, Math.min(cruiseZ, 900), t.cruise * 0.85); continue; }
    if (f.lift && f.phase === 'attack') { liftTick(w, f, p, go); continue; }
    if (f.ground && f.phase === 'attack') { supportTickAir(w, f, p, go, (id, x, y, d, tof) => drop(w, p, BOMBS[id], x, y, d, 0, tof)); continue; }
    if (f.phase === 'attack' && p.mode !== 'fly' || (f.phase === 'attack' && w.t > p.until)) { attack(w, p, f, c); continue; }
    if (f.phase === 'station') { station(w, p, f); continue; }
    if (p === lead) { const a = w.t / 150, r = f.hunt === undefined ? 0 : 14000 + (w.t - f.hunt) * 12; go(p, f.area.x + Math.sin(a) * r, f.area.y + Math.cos(a) * r, cruiseZ, t.cruise); } else { const i = ps.indexOf(p), row = Math.ceil(i / 2), side = i % 2 ? 1 : -1, sp = t.span * (t.kind === 'jet' ? 4 : 2.6), lx = -row * sp, ly = side * row * sp, sn = Math.sin(lead.hdg), cs = Math.cos(lead.hdg), ax = lead.x + lx * sn + ly * cs, ay = lead.y + lx * cs - ly * sn, ahead = (ax - p.x) * sn + (ay - p.y) * cs; go(p, ax + sn * 1500, ay + cs * 1500, lead.z, clamp(lead.v + ahead * 0.08, t.cruise * 0.7, t.max * 0.95)); }
    if (f.phase === 'attack' && p.mode === 'fly' && p.until < w.t - 60) p.until = w.t + p.slot * 2.5;
  }
}
const strikeRange = (p: Plane) => { const s = p.stores.find((q) => q.n > 0); if (!s) return 3000; if (isMsl(s.w)) return p.type.heavy ? (WEAPONS[s.w] as Missile).range * 0.8 : Math.min((WEAPONS[s.w] as Missile).range * 0.75, 95000); if (isTorp(s.w)) return 9000; return BOMBS[s.w]?.guided ? 13000 : 7000; };

function attack(w: World, p: Plane, f: Flight, c?: Contact) {
  const t = p.type, tgt = f.targetId >= 0 ? w.ships[f.targetId] : null, armed = has(p, (s) => !isAAM(s));
  if (p.mode === 'egress') { if (w.t > p.until) { p.mode = armed && p.passes < 3 ? 'run' : 'land'; } return; }
  if (!armed || !tgt || tgt.sunk || !c || w.t - c.t > 240) { if (tgt && !tgt.sunk && armed && c) { go(p, f.area.x, f.area.y, 1500, t.cruise); return; } p.mode = 'land'; return; }
  const a = contactAt(w, c), vis = c.live, X = vis ? tgt.x : a.x, Y = vis ? tgt.y : a.y, d = Math.hypot(X - p.x, Y - p.y), vx = Math.sin(tgt.hdg) * tgt.spd, vy = Math.cos(tgt.hdg) * tgt.spd; if (p.mode === 'fly') p.mode = 'run';
  if (has(p, isASM)) {
    go(p, X, Y, has(p, (s) => s === 'agm88') ? 7000 : t.heavy ? (has(p, (s) => s === 'mxy7') ? 6000 : has(p, (s) => s === 'kh22') ? 10000 : has(p, (s) => s === 'fritzx') ? 5900 : 1200) : 300, t.cruise * 1.1); const id = p.stores.find((s) => s.n > 0 && isASM(s.w))!.w, m = WEAPONS[id] as Missile;
    if (d < m.range * 0.8 && (m.id !== 'mxy7' || p.z > 3300 || d < 20000) && w.t > p.until && Math.abs(wrap(bearing(p.x, p.y, X, Y) - p.hdg)) < 0.6) { const need = Math.ceil(tgt.maxHp / missilePoints(m.warhead) * 0.6 + (tgt.cls.defense ?? 0) * 1.3); if (m.role === 'arm' && !tgt.radarOk || (m.role === 'ssm' && inFlight(w, p.side, tgt.id, false) > need)) { p.mode = 'land'; return; } take(p, (s) => s === id); const r = launchMissile(w, w.ships[f.home], m, p.x, p.y, p.z, p.hdg, { x: X + vx * d / m.speed, y: Y + vy * d / m.speed, id: tgt.id }, false, p.v); r.side = p.side; p.until = w.t + 3; if (m.command) guide(w, r, p, tgt); w.msg(p.side, `${t.name.replace(/^\S+ /, '')}: ${m.name} away`, 0); if (!has(p, isASM)) { p.mode = 'land'; } }
    return;
  }
  if (has(p, isTorp)) {
    // Split either side of the bow and drop on a converging track.
    const w0 = WEAPONS[p.stores.find((s) => isTorp(s.w) && s.n > 0)!.w] as Torpedo, side = p.slot % 2 ? 1 : -1, rel = Math.abs(wrap(bearing(X, Y, p.x, p.y) - tgt.hdg)), lead = d / t.cruise, ox = X + vx * lead + Math.sin(tgt.hdg + side * 1.0) * 3200, oy = Y + vy * lead + Math.cos(tgt.hdg + side * 1.0) * 3200;
    if (p.passes === 0 && d > 3600 && rel > 0.5 + 0.8) { go(p, ox, oy, 150, t.max * 0.9); return; } p.passes = Math.max(p.passes, 1);
    const v = w0.speed * KTS, run = d / v, ax = X + vx * run, ay = Y + vy * run; go(p, ax, ay, 60, 105); if (d < 1150 + 700 * shaken(w, p) && p.z < 120) { take(p, isTorp); const h = bearing(p.x, p.y, ax, ay) + w.rng.gauss() * 0.045 * (1 + shaken(w, p)); w.torps.push({ w: w0, from: f.home, x: p.x, y: p.y, hdg: h, run: 0, aliveT: -1, depth: 3, tgt: -1, spin: 0 }); fired(w.ships[f.home], w0.id, tgt.id); w.events.push({ k: 'launch', x: p.x, y: p.y }); away(w, p, tgt); }
    return;
  }
  if (p.mode === 'dive') {
    const id = p.stores.find((s) => s.n > 0 && isBomb(s.w))?.w; if (!id) { away(w, p, tgt); return; } const b = BOMBS[id], rocket = !!b.rocket, rel = b.guided ? 1e9 : rocket ? 1300 : t.kind === 'jet' ? 1900 : 800; go(p, X + vx * 3, Y + vy * 3, rocket ? 250 : 400, t.kind === 'prop' ? 125 : 230);
    if (b.nuke ? d < 5500 : rocket ? d < rel : p.z < rel || d < 250) { const n = p.stores.reduce((q, s) => q + (isBomb(s.w) ? s.n : 0), 0), k = rocket ? n : t.kind === 'prop' ? n : Math.min(n, 4), jolt = 1 + shaken(w, p), ex = w.rng.gauss() * b.cep * 0.85 * jolt, ey = w.rng.gauss() * b.cep * 0.85 * jolt, miss = Math.abs(tgt.rudder) * tgt.spd * 1.6; for (let i = 0; i < k; i++) { take(p, isBomb); drop(w, p, b, X + vx * 3.5 + ex + w.rng.gauss() * (b.cep * 0.45 + miss) + (i - (k - 1) / 2) * 14 * Math.sin(p.hdg), Y + vy * 3.5 + ey + w.rng.gauss() * (b.cep * 0.45 + miss) + (i - (k - 1) / 2) * 14 * Math.cos(p.hdg), d, i * 0.12); } away(w, p, tgt); /* tossed ahead, then round and away */ if (b.nuke) go(p, p.x - Math.sin(p.hdg + 0.3) * 20000, p.y - Math.cos(p.hdg + 0.3) * 20000, 300, t.max); }
    return;
  }
  const id = p.stores.find((s) => s.n > 0 && isBomb(s.w))!.w, b = BOMBS[id]; if (t.heavy) { level(w, p, b, tgt, X, Y, vx, vy, d); return; } const z = b.guided ? 5500 : b.rocket ? 1500 : t.kind === 'jet' ? 5000 : 3400; go(p, X, Y, z, t.cruise * 1.1);
  if (b.guided) { if (d < 9000 && w.t > p.until && c.live) { take(p, isBomb); p.until = w.t + 20; drop(w, p, b, X + vx * 32 + w.rng.gauss() * b.cep * (w.weather.cloud > 0.8 ? 6 : 1), Y + vy * 32 + w.rng.gauss() * b.cep * (w.weather.cloud > 0.8 ? 6 : 1), 9000, 0, 32); if (!has(p, isBomb)) away(w, p, tgt); } }
  else if (d < (b.rocket ? 3500 : z * 0.55)) p.mode = 'dive';
}
/** The bomb aimer steers by eye with a joystick. From 1944 most Allied escorts could jam the radio link. */
function guide(w: World, r: ReturnType<typeof launchMissile>, p: Plane, tgt: Ship) {
  const jam = w.ships.some((s) => s.side !== p.side && !s.sunk && !s.out && s.cls.year >= 1944 && s.cls.year < 1950 && s.cls.full > 1200 && Math.hypot(s.x - r.x, s.y - r.y) < 16000) && w.rng.chance(0.6), cep = jam ? 320 : r.w.plunge ? 44 : 46; r.phase = 'term'; r.ctl = p.uid; r.ex = w.rng.gauss() * cep; r.ey = w.rng.gauss() * cep; p.until = w.t + 45; if (jam) w.msg(tgt.side, 'Radio-guided bomb jammed', 1);
}
/** Big bombers fly straight over the target and drop a stick along their track: a wide pattern from high up, a tight one from low level. */
function level(w: World, p: Plane, b: Bomb, tgt: Ship, X: number, Y: number, vx: number, vy: number, d: number) {
  const t = p.type, jet = t.kind === 'jet', z = jet ? 180 : 2600, fall = jet ? 7 : 24, lead = d / t.cruise + fall; go(p, X + vx * lead, Y + vy * lead, z, t.cruise * 1.05); if (d > p.v * fall * 1.15 || Math.abs(wrap(bearing(p.x, p.y, X + vx * fall, Y + vy * fall) - p.hdg)) > 0.25 || p.z > z * 1.6) return;
  const s = p.stores.find((q) => q.w === b.id)!, n = Math.min(s.n, jet ? 28 : 8), gap = jet ? 16 : 26, cep = (jet ? 26 : 95) * (1 + shaken(w, p) * 0.6), ex = w.rng.gauss() * cep, ey = w.rng.gauss() * cep, miss = Math.abs(tgt.rudder) * tgt.spd * fall * 0.25; s.n -= n;
  for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * gap; drop(w, p, b, X + vx * fall + ex + w.rng.gauss() * (6 + miss) + Math.sin(p.hdg) * a, Y + vy * fall + ey + w.rng.gauss() * (6 + miss) + Math.cos(p.hdg) * a, d, i * 0.09, fall); } w.msg(p.side, `${t.name.replace(/^\S+ /, '')}: bombs away`, 1); away(w, p, tgt);
}
/** Fighters get away flat out just over the waves, where missiles and guns see them last. Not near an island. */
const skims = (w: World, p: Plane) => p.type.kind === 'jet' && !p.type.heavy && !w.zones.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 20000);
function away(w: World, p: Plane, tgt: Ship) { p.mode = 'egress'; p.passes++; p.until = w.t + 50; const a = bearing(tgt.x, tgt.y, p.x, p.y) + (p.mode ? 0.4 : 0); go(p, p.x + Math.sin(p.hdg + 0.5 * (p.slot % 2 ? 1 : -1)) * 14000, p.y + Math.cos(p.hdg + 0.5 * (p.slot % 2 ? 1 : -1)) * 14000, p.type.kind === 'jet' ? (skims(w, p) ? 8 : 150) : 60, p.type.max); void a; if (p.type.strafe) strafe(w, p, tgt); }
function strafe(w: World, p: Plane, tgt: Ship) { if (Math.hypot(tgt.x - p.x, tgt.y - p.y) > 2500) return; for (const [i, m] of tgt.mounts.entries()) if (WEAPONS[tgt.cls.mounts[i].w].icon === 'aa' && w.rng.chance(0.03 * p.type.strafe)) m.hp -= 0.6; tgt.hp -= 5.5 * p.type.strafe * Math.min(1, 6000 / tgt.cls.full); }
/** Bombs and rockets reuse shell impact code. */
function drop(w: World, p: Plane, b: Bomb, x: number, y: number, d: number, delay: number, tof = 0) {
  // A nuclear bomb is tossed or comes down by parachute, so that the aircraft can get clear.
  if (b.nuke) { const o = w.ships[p.flight.targetId]; tof = 34; if (o) { x += Math.sin(o.hdg) * o.spd * 28; y += Math.cos(o.hdg) * o.spd * 28; } }
  const g: Gun = { kind: 'gun', id: b.id, name: b.name, cal: b.cal, len: 1, mass: b.mass * (b.rocket ? 1 : 1.5), v0: b.v, maxElev: 0, maxRange: 1e5, rof: 1, barrels: 1, train: 0, casing: false, ap: b.ap, engage: 0, rounds: 1, icon: '', size: 0, armor: 0 }, fall = b.rocket ? 20 * DEG : 62 * DEG, t = tof || (b.rocket ? d / 400 : Math.max(2.5, p.z / 190));
  const s: Shell = { gun: g, from: p.flight.home, ap: b.ap, x0: p.x, y0: p.y, x1: x, y1: y, t0: w.t + delay, t1: w.t + delay + t, shot: { range: d, elev: 0, tof: t, v: b.v, fall, apex: p.z }, bat: -1, seen: false, bomb: true, tgt: p.flight.targetId }; w.shells.push(s); if (!p.flight.ground) fired(w.ships[p.flight.home], b.id, p.flight.targetId);
}

/** Fighters: shoot at anything hostile the side can see, then close for a gun fight. */
function intercept(w: World, p: Plane): boolean {
  const f = p.flight, t = p.type, reach = t.kind === 'jet' ? 220000 : f.escort !== undefined ? 7000 : 32000; let best: AirObj | null = null, bs = 1e12;
  for (const c of w.airTracks[p.side].values()) { const o = w.air(c.uid); if (!o || !c.live || (o.kind === 'msl' && (o.z > 20000 || !has(p, isAAM)))) continue; const d = Math.hypot(o.x - p.x, o.y - p.y), dh = Math.hypot(o.x - f.area.x, o.y - f.area.y); if (dh > reach) continue; const have = inFlight(w, p.side, o.uid, true) + w.planes.filter((q) => q !== p && q.side === p.side && q.gx === -o.uid).length; const v = d + have * 40000 - (o.kind === 'msl' ? 20000 : 0); if (v < bs) { bs = v; best = o; } }
  if (!best) { if (f.phase === 'attack') f.phase = 'station'; return false; } const o = best, d = Math.hypot(o.x - p.x, o.y - p.y), tof = d / Math.max(t.max, 1), px = o.x + Math.sin(o.hdg) * o.v * Math.min(tof, 90), py = o.y + Math.cos(o.hdg) * o.v * Math.min(tof, 90), off = Math.abs(wrap(bearing(p.x, p.y, o.x, o.y) - p.hdg));
  go(p, px, py, Math.max(60, o.z), d > 60000 ? t.cruise * 1.2 : t.max);
  if (w.t > p.until && off < 0.9) { for (const id of p.stores.filter((s) => s.n > 0 && isAAM(s.w)).sort((a, b) => (WEAPONS[b.w] as Missile).range - (WEAPONS[a.w] as Missile).range).map((s) => s.w)) { const m = WEAPONS[id] as Missile; if (!has(p, (s) => s === id) || d > m.range * 0.8 || d < m.min) continue; if (inFlight(w, p.side, o.uid, true) >= (o.kind === 'msl' ? 1 : 2)) break; take(p, (s) => s === id); const r = launchMissile(w, w.ships[f.home], m, p.x, p.y, p.z, p.hdg, { x: o.x, y: o.y, id: o.uid, air: true }, false, p.v); r.side = p.side; p.until = w.t + 5; break; } }
  if (d < 600 && Math.abs(o.z - p.z) < 900 && t.guns && p.ammo > 0 && o.kind === 'plane') { p.ammo--; dropTanks(p); dropTanks(o as Plane); const v = o as Plane, hc = w.ships[f.home].cls, /* radar plots and fighter directors made each sortie count, and only the US Navy had them working well, from 1943 */ fd = hc.year > 1950 || (hc.nation === 'USA' && hc.year >= 1943) ? 1 : 0.42, k = t.guns * fd * (v.type.guns > 0.02 ? 0.8 : 1.5) * clamp(p.v / 120, 0.6, 1.2); if (w.rng.chance(k * 1.5)) hurtAir(w, o, w.rng.range(0.4, 1.6), f.home); else if (v.type.guns && w.rng.chance(v.type.guns * 0.35)) hurtAir(w, p, w.rng.range(0.3, 1.2), v.flight.home); w.tracers.push({ x0: p.x, y0: p.y, x1: o.x, y1: o.y, t0: w.t, t1: w.t + 0.5, cal: 13 }); }
  if (t.kind === 'jet' && !has(p, isAAM) && d > 20000) p.mode = 'land';
  return true;
}

const short = (t: PlaneType) => t.name.replace(/^\S+ /, '');
/** One sonobuoy over the side. */
function dropBuoy(w: World, p: Plane) {
  if (p.buoys <= 0) return; p.buoys--; const n = 1 + w.buoys.reduce((m, b) => (b.side === p.side ? Math.max(m, b.n) : m), 0), t = p.type;
  w.buoys.push({ n, x: p.x, y: p.y, side: p.side, t0: w.t, until: w.t + 3600, range: t.sonar ? t.sonar * 0.7 : 1500, heard: null }); w.events.push({ k: 'buoy', x: p.x, y: p.y }); w.msg(p.side, `${short(t)}: sonobuoy ${n} away`, 0);
}

function station(w: World, p: Plane, f: Flight) {
  const t = p.type, helo = t.kind === 'helo', home = w.ships[f.home];
  if (f.escort !== undefined) { const side = p.slot % 2 ? 1 : -1, wv = Math.sin(w.t / 25 + p.slot) * 500, h = bearing(p.x, p.y, f.area.x, f.area.y); go(p, f.area.x + Math.cos(h) * side * (500 + wv), f.area.y - Math.sin(h) * side * (500 + wv), 4200, clamp(Math.hypot(f.area.x - p.x, f.area.y - p.y) * 0.03, t.cruise * 0.7, t.max * 0.95)); return; }
  if (f.load.role === 'cap') { const a = w.t / (t.kind === 'jet' ? 90 : 60) + p.slot * 0.4, r = t.kind === 'jet' ? 9000 : 3000; go(p, f.area.x + Math.sin(a) * r, f.area.y + Math.cos(a) * r, t.kind === 'jet' ? 9000 : 3600, t.cruise * 0.9); if (Math.hypot(home.x - f.area.x, home.y - f.area.y) < 45000) { f.area.x += Math.sin(home.hdg) * home.spd / f.size; f.area.y += Math.cos(home.hdg) * home.spd / f.size; } return; }
  if (f.load.role === 'scout') { const a = w.t / 160 + p.slot * 1.6, r = isAew(t) ? 15000 : 12000 + 9000 * ((w.t / 900) % 2); go(p, f.area.x + Math.sin(a) * r, f.area.y + Math.cos(a) * r, isAew(t) ? 7500 : helo ? 1200 : 1500, t.cruise * 0.9); if (isAew(t)) { f.area.x += Math.sin(home.hdg) * home.spd / f.size; f.area.y += Math.cos(home.hdg) * home.spd / f.size; } return; }
  if (f.load.role === 'tanker') { const a = w.t / 200 + p.slot, r = 9000; go(p, f.area.x + Math.sin(a) * r, f.area.y + Math.cos(a) * r, 6500, Math.min(t.cruise, 200) * 0.85); return; }
  // Submarine hunt.
  let c: Contact | null = null, bd = 25000; for (const q of w.contacts[p.side].values()) { const o = w.ships[q.id]; if (o.sunk || !o.cls.maxDepth || w.t - q.t > 420) continue; const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; c = q; } }
  // Fix the boat first: buoys in a ring round the datum, unless enough are already there.
  if (c && p.buoys > 0 && bd < 7000) {
    const a = contactAt(w, c), near = w.buoys.filter((b) => b.side === p.side && Math.hypot(b.x - a.x, b.y - a.y) < 2600).length;
    if (near < 4) { p.dip = false; const q = near * 1.571 + 0.785 + (p.slot % 2) * 3.1416, x = a.x + Math.sin(q) * 1300, y = a.y + Math.cos(q) * 1300; go(p, x, y, helo ? 60 : 150, helo ? t.max : t.cruise); if (Math.hypot(x - p.x, y - p.y) < (helo ? 220 : 500)) dropBuoy(w, p); return; }
  }
  if (c && has(p, () => true)) {
    p.dip = false; const a = contactAt(w, c), o = w.ships[c.id], busy = w.torps.filter((q) => q.w.asw && Math.hypot(q.x - a.x, q.y - a.y) < 2500).length; if (busy >= 2) { go(p, a.x + Math.sin(w.t / 30 + p.slot) * 1500, a.y + Math.cos(w.t / 30 + p.slot) * 1500, 120, t.cruise * 0.8); return; }
    const run = bd / Math.max(20, p.v); go(p, a.x + c.vx * run, a.y + c.vy * run, 60, helo ? t.max : t.cruise * 1.1); if (bd < (helo ? 700 : 450) && w.t - c.t < 60 && w.t > p.until) {
      p.until = w.t + 25; const shallow = o.depth < 12, hot = p.stores.find((s) => s.n > 0 && isDC(s.w) && (WEAPONS[s.w] as DepthCharge).nuke); if (hot) { hot.n--; w.charges.push({ w: WEAPONS[hot.w] as DepthCharge, from: f.home, x: a.x + w.rng.gauss() * 60, y: a.y + w.rng.gauss() * 60, vx: 0, vy: 0, air: 6, depth: 0, set: clamp(o.depth, 90, 200) }); w.msg(p.side, `${short(t)}: nuclear depth bomb away`, 2); p.mode = 'land'; }
      else if (shallow && has(p, isDC)) { const dc = WEAPONS[p.stores.find((s) => isDC(s.w))!.w] as DepthCharge; for (let i = 0; i < 4 && take(p, isDC); i++) { const q = (i - 1.5) * 22; w.charges.push({ w: dc, from: f.home, x: o.x + Math.sin(p.hdg) * q + w.rng.gauss() * 16, y: o.y + Math.cos(p.hdg) * q + w.rng.gauss() * 16, vx: 0, vy: 0, air: 2.5, depth: 0, set: 8 }); } w.msg(p.side, `${t.name.replace(/^\S+ /, '')}: depth bombs away`, 1); }
      else if (has(p, isTorp)) { const id = take(p, isTorp)!; w.torps.push({ w: WEAPONS[id] as Torpedo, from: f.home, x: p.x, y: p.y, hdg: bearing(p.x, p.y, a.x, a.y), run: 160, aliveT: -3, depth: 30, tgt: -1, spin: p.slot % 2 ? 1 : -1 }); w.events.push({ k: 'launch', x: p.x, y: p.y }); w.msg(p.side, `${t.name.replace(/^\S+ /, '')}: torpedo in the water`, 1); }
    } return;
  }
  if (!has(p, () => true)) { p.mode = 'land'; return; }
  if (t.dips) { if (p.dip) { go(p, p.x, p.y, 20, 0); if (w.t > p.until) { p.dip = false; p.passes++; p.until = 0; if (p.passes % 2) dropBuoy(w, p); } } else { const a = p.passes * 2.4 + p.slot * 3.1, r = 2500 + p.passes * 1300, x = f.area.x + Math.sin(a) * r, y = f.area.y + Math.cos(a) * r; go(p, x, y, 60, t.cruise); if (Math.hypot(x - p.x, y - p.y) < 250) { p.dip = true; p.until = w.t + 150; w.msg(p.side, `${short(t)}: sonar in the dip`, 0); } } return; }
  const k = p.passes, a = k * 2.4 + p.slot, r = 1500 + 1100 * Math.sqrt(k) * 1.6, x = f.area.x + Math.sin(a) * r, y = f.area.y + Math.cos(a) * r; go(p, x, y, helo ? 90 : t.kind === 'jet' ? 300 : 250, t.cruise * (helo ? 1 : 0.85)); if (Math.hypot(x - p.x, y - p.y) < (helo ? 220 : 500)) { p.passes++; dropBuoy(w, p); }
}

const f0 = (p: Plane) => !!p.flight.lift;
function land(w: World, p: Plane, home: Ship) {
  if (p.bolt !== undefined) return;
  if (p.flight.base) { goHome(w, p); return; }
  const t = p.type; let h = home; if (h.sunk || h.out || Math.abs(h.list) > 0.15) { const o = w.ships.find((s) => !s.sunk && !s.out && s.side === p.side && s.air.length && (t.kind === 'helo' || s.cls.type === 'CV')); if (o) h = o; else { if (p.fuel < 60) { p.dead = true; w.msg(p.side, `${t.name.replace(/^\S+ /, '')} ditched`, 1); } go(p, home.x + Math.sin(w.t / 60) * 3000, home.y + Math.cos(w.t / 60) * 3000, 500, t.cruise * 0.7); return; } }
  /* in line with an angled deck, wherever it begins */ const L = h.deck?.spec.land, line = (x: number) => (L && L.r ? L.y + (x - L.x) * Math.tan(L.r) : 0), far = (q: number) => -h.cls.L * 0.5 - Math.min(q * 0.5, 2500);
  const afloat = !!t.float && !!h.floats, hover = afloat || !!h.deck && (t.kind === 'helo' || jumps(h.deck, t.id)), side = afloat ? waterside(h) : /* on the side where its landing spot is */ (t.kind === 'helo' && h.deck?.spec.store && h.deck.spec.helo.length && h.deck.spec.helo.every((q) => q.y < -6) ? -1 : 1) * (h.cls.B * 0.5 + 26), ast = hover ? w.toWorld(h, -h.cls.L * 0.5 - 30, side) : w.toWorld(h, -h.cls.L * 0.5 - (t.kind === 'helo' ? 5 : 40), t.kind === 'helo' ? 0 : line(-h.cls.L * 0.5 - 40)), d = Math.hypot(ast.x - p.x, ast.y - p.y);
  const queue = () => !h.deck || (!w.planes.some((q) => q !== p && !q.dead && q.mode === 'land' && q.until !== -1 && q.flight.home === p.flight.home && /* helicopters have spots of their own on a big deck */ (h.deck!.spec.small || (q.type.kind === 'helo') === (t.kind === 'helo')) && q.fuel < p.fuel && Math.hypot(q.x - h.x, q.y - h.y) < 9000) && (t.kind === 'helo' || /* a big deck clears itself while the next one is on its way in */ (swift(h.deck) && !h.deck.planes.some((q) => q.track >= 0 && h.deck!.spec.launch[q.track % 100]?.waist)) || canLand(h.deck, t.id, w.t, 15))), mine = d >= 9000 || p.until === -1 || (w.t >= h.nextLand && queue()); if (!mine) { const a = w.t / 40 + p.slot; go(p, h.x + Math.sin(a) * 3500, h.y + Math.cos(a) * 3500, 450 + p.slot * 30, t.cruise * 0.7); return; }
  if (d < 3500 && p.until !== -1) { p.until = -1; h.nextLand = w.t + (h.deck && swift(h.deck) ? 38 : t.kind === 'helo' ? 40 : 28); }
  const jump = jumps(h.deck, t.id), slow = t.kind === 'helo' ? 22 : jump ? 38 : t.kind === 'jet' ? 72 : 45; go(p, d > 600 ? w.toWorld(h, far(d), hover ? side : line(far(d))).x : ast.x, d > 600 ? w.toWorld(h, far(d), hover ? side : line(far(d))).y : ast.y, d > 9000 && p.passes > 0 && skims(w, p) ? 8 : d > 4000 ? 400 : 20 + d * 0.06, d > 5000 ? t.cruise : Math.max(slow, t.cruise * 0.5 * Math.min(1, d / 2500)));
  if (d < (hover ? 70 : 130) || (!hover && Math.hypot(h.x - p.x, h.y - p.y) < h.cls.L * 0.5)) {
    // Waved off when the deck is foul: once round again.
    const turn = w.t + (f0(p) ? 420 : t.kind === 'helo' ? 900 : 1200); if ((h.deck && ((t.kind !== 'helo' && !canLand(h.deck, t.id, w.t)) || !trap(w, h, p, turn))) || (afloat && !fetch(w, h, p))) { p.until = 0; h.nextLand = w.t + 20; go(p, h.x + Math.sin(h.hdg) * 3000, h.y + Math.cos(h.hdg) * 3000, 400, t.cruise * 0.7); return; }
    if (p.bolt !== undefined) { go(p, h.x + Math.sin(h.hdg) * 3000, h.y + Math.cos(h.hdg) * 3000, 400, t.cruise * 0.7); return; }
    p.dead = true; if (p.men && h.landing) { h.landing.hold += p.men; p.men = 0; } let g = air(h, t.id); if (!g) h.air.push((g = { type: t.id, ready: 0, turn: [] })); giveBack(h, t, clamp(p.fuel / t.endurance, 0, 1), p.stores); g.turn.push(turn); w.events.push({ k: 'landed', uid: p.uid });
  }
}

/** The officer of the deck turns the ship for flying and brings her back to her course afterwards. */
function intoWind(w: World, s: Ship) {
  const o = s.std, fixed = (t: PlaneType) => t.kind !== 'helo' && !t.float && !jumps(s.deck, t.id); if (w.flights.some((f) => f.home === s.id && f.left > 0 && fixed(PLANES[f.type]) && w.t > f.t0 + (f.prep ?? 0) - 60) || w.planes.some((p) => p.flight.home === s.id && p.mode === 'land' && fixed(p.type) && Math.hypot(p.x - s.x, p.y - s.y) < 12000) || s.deck?.planes.some((p) => p.track >= 0 && !jumps(s.deck, p.type))) o.need = w.t;
  if (o.need > 0 && w.t - o.need < 45) { if (o.back === null) { o.back = s.orderHdg ?? s.hdg; w.msg(s.side, `${s.name}: turning into the wind for flight operations`, 1); } s.waypoint = null; s.helm = null; s.orderHdg = wrap(w.weather.dir + Math.PI); s.throttle = Math.max(s.throttle, 0.85); }
  else if (o.back !== null) { s.orderHdg = o.back; o.back = null; w.msg(s.side, `${s.name}: flight operations complete, resuming course`, 0); }
}
/** Keep the standing orders filled. Scrambles the ready fighters when hostile aircraft come close. */
function standing(w: World, s: Ship) {
  const o = s.std, jet = !prop(s), mine = flights(w, s); if (s.ai || s.airAuto) o.alert = s.cls.type === 'CV' ? (jet ? 2 : 4) : 0; if (w.t < o.next) return;
  const hold = (t: PlaneType) => { const q = deckState(w, s, t); if (q?.startsWith('Needs')) { o.need = w.t; return true; } return !!q; };
  const best = (r: Role, ok = (_: PlaneType) => true) => { let b: { g: AirGroup; t: PlaneType; l: Load } | null = null; for (const g of s.air) { const t = PLANES[g.type], l = t.loads.find((q) => q.role === r); if (l && ok(t) && g.ready > 0 && !hold(t) && canArm(s, t, l).n > 0 && (!b || g.ready > b.g.ready)) b = { g, t, l }; } return b; };
  const up = (std: Flight['std']) => mine.filter((f) => f.std === std && f.phase !== 'home').reduce((a, f) => a + f.left + w.planes.filter((p) => p.flight === f && p.mode !== 'land').length, 0);
  const send = (std: Flight['std'], r: Role, n: number, x: number, y: number, prep: number, ok?: (t: PlaneType) => boolean) => { const b = best(r, ok); if (!b || launch(w, s, b.t.id, b.l.id, n, { x, y })) return false; const f = w.flights[w.flights.length - 1]; f.std = std; f.prep = s.deck && !s.deck.spec.small ? prep : 0; o.next = w.t + 30; return true; };
  if (o.alert) { let raid: AirObj | null = null, rd = jet ? 260000 : 70000; for (const c of w.airTracks[s.side].values()) { const q = w.air(c.uid); if (!q || !c.live || q.kind !== 'plane') continue; const d = Math.hypot(q.x - s.x, q.y - s.y); if (d < rd) { rd = d; raid = q; } } if (raid && !up('alert')) { const a = bearing(s.x, s.y, raid.x, raid.y), r = Math.min(rd * 0.4, jet ? 60000 : 12000); if (send('alert', 'cap', o.alert, s.x + Math.sin(a) * r, s.y + Math.cos(a) * r, 0)) { w.msg(s.side, `${s.name}: Raid at ${Math.round(rd / 1000)} km. Ready fighters launching`, 2); return; } } }
  if (s.ai || s.airAuto) return;
  if (o.cap && up('cap') < o.cap && send('cap', 'cap', Math.min(o.cap - up('cap'), jet ? 2 : 4), s.x + o.capX, s.y + o.capY, PREP)) return;
  const h = s.hdg, at = (d: number): [number, number] => [s.x + Math.sin(h) * d, s.y + Math.cos(h) * d];
  if (o.aew && !up('aew') && send('aew', 'scout', 1, ...at(30000), PREP, (t) => t.job === 'Airborne early warning')) return;
  if (o.tank && !up('tank') && send('tank', 'tanker', 1, ...at(30000), PREP)) return;
  if (o.asw && !up('asw') && send('asw', 'asw', jet ? 1 : 2, ...at(12000), PREP)) return;
  if (o.scout && !up('scout')) { const a = h + (Math.floor(w.t / 600) % 8) * 0.785, d = jet ? 110000 : 130000; send('scout', 'scout', jet ? 1 : 2, s.x + Math.sin(a) * d, s.y + Math.cos(a) * d, PREP, (t) => t.job !== 'Airborne early warning'); }
}

/** Under water, or on the way in or out. The sea brakes hard down to the speed the engines can hold there; coming up they gather flying speed as soon as they are out. */
function wet(w: World, p: Plane, v: number, turn: number) {
  const top = p.type.dives![1], was = p.z; if (p.z < 0) { p.v += (Math.min(v, top) - p.v) * Math.min(1, DT * (p.v > top ? 1.6 : 0.5)); const up = p.gz > 0; p.vz = approach(p.vz, clamp((p.gz - p.z) * 0.25, -top * 0.5, up ? Math.max(6, top * 0.6) : top * 0.5), 9 * DT); } else { p.v = approach(p.v, p.gz < 0 ? 66 : Math.max(160, v), 22 * DT); p.vz = approach(p.vz, clamp((p.gz - p.z) * 0.2, -9, p.v * 0.5), 14 * DT); }
  p.wet = p.z < 0 || (p.gz > 0 && p.v < 140); p.z = Math.max(-p.type.dives![0], 2 - w.bottom(p.x, p.y), p.z + p.vz * DT); if (was > 0 !== p.z > 0) w.events.push({ k: 'plunge', x: p.x, y: p.y, up: p.z > 0 }); p.x += Math.sin(p.hdg) * p.v * DT; p.y += Math.cos(p.hdg) * p.v * DT; void turn;
}
/** Every simulation step. */
export function movePlanes(w: World) {
  for (const s of w.ships) if (s.deck && !s.sunk) deckStep(w, s, (type) => !!deckState(w, s, PLANES[type]), (f, p) => spawn(w, s, f, p)); else if (s.floats && !s.sunk) floatStep(w, s, (type) => !!deckState(w, s, PLANES[type]), (f, p) => spawn(w, s, f, p, 0));
  for (const p of w.planes) {
    if (p.dead) continue; if (p.bolt !== undefined) { if (w.ships[p.bolt].sunk) p.bolt = undefined; else continue; } p.fuel -= DT; if (p.tanks && (p.fuel < p.type.endurance || p.mode === 'run' || p.mode === 'dive' || p.mode === 'egress')) dropTanks(p); if (p.fuel <= 0) { p.dead = true; w.msg(p.side, `${p.type.name.replace(/^\S+ /, '')} ran out of fuel`, 1); continue; }
    const t = p.type, helo = t.kind === 'helo', L = Math.hypot(p.gx - p.x, p.gy - p.y), want = L > 1 ? bearing(p.x, p.y, p.gx, p.gy) : p.hdg, err = wrap(want - p.hdg), turn = t.turn * (t.kind === 'jet' ? 1 : clamp(90 / Math.max(40, p.v), 0.5, 1.4));
    p.hdg = wrap(p.hdg + clamp(err, -turn * DT, turn * DT)); const vmin = helo ? 0 : t.kind === 'jet' ? (p.mode === 'land' && p.until === -1 && jumps(w.ships[p.flight.home]?.deck, t.id) ? 32 : 65) : 40; let v = Math.max(vmin, p.gv); if (helo && L < 300) v = Math.min(v, L * 0.15 + (p.mode === 'land' ? w.ships[p.flight.home]?.spd ?? 0 : 0));
    if (t.dives && (p.z < 0 || p.wet || (p.gz < 0 && p.z < 60))) { wet(w, p, v, turn); continue; }
    p.v = approach(p.v, v, (helo ? 3 : t.kind === 'jet' ? 9 : 4) * DT); const steep = p.mode === 'dive' ? 110 : t.climb * (p.gz < p.z ? 2 : 1); p.vz = approach(p.vz, clamp((p.gz - p.z) * 0.2, -steep, steep), 40 * DT); p.z = Math.max(p.down || (p.flight.lift && p.gz < 3) ? 2 : 5, p.z + p.vz * DT); p.x += Math.sin(p.hdg) * p.v * DT; p.y += Math.cos(p.hdg) * p.v * DT;
  }
  for (const p of w.planes) if (p.dead && p.men) { w.drowned[p.side] += Math.round(p.men); w.msg(p.side, `${Math.round(p.men)} men lost with it`, 2); p.men = 0; }
  w.planes = w.planes.filter((p) => !p.dead);
}

/** The AI air officer: patrol, search, strike and hunt submarines. */
/** Should this boat be on the surface for her aircraft: to send it up, or to take it back? */
export function scoutUp(w: World, s: Ship) {
  if (!s.air.length || w.weather.wind > 6 || w.light < 0.4 || [...w.contacts[s.side].values()].some((c) => { const o = w.ships[c.id]; return !o.sunk && !o.out && w.t - c.t < 300 && Math.hypot(c.x - s.x, c.y - s.y) < 12000; })) return false;
  const f = flights(w, s); if (f.length) return f.some((q) => q.left > 0 || q.phase === 'home'); return s.air.some((a) => a.ready > 0 && PLANES[a.type].loads.some((l) => l.role === 'scout')) && !w.contacts[s.side].size && w.t - (s.mind.flown ?? -1e9) > 5400;
}
function airBoss(w: World, s: Ship) {
  if (s.cls.type === 'SS') { // one look round, when nobody is near; the boat dives while it is away
    if (!s.ai || !scoutUp(w, s)) return; const g = s.air.find((a) => a.ready > 0 && PLANES[a.type].loads.some((l) => l.role === 'scout')); if (!g || flights(w, s).length || deckState(w, s, PLANES[g.type])) return;
    const t = PLANES[g.type], r = Math.min(60000, t.cruise * t.endurance * 0.2), b = (s.mind.x || s.mind.y ? bearing(s.x, s.y, s.mind.x, s.mind.y) : s.hdg) + w.rng.gauss() * 0.3; if (!launch(w, s, g.type, t.loads.find((l) => l.role === 'scout')!.id, 1, { x: s.x + Math.sin(b) * r, y: s.y + Math.cos(b) * r })) s.mind.flown = w.t; return;
  }
  const mine = flights(w, s), up = (r: Role) => mine.filter((f) => f.load.role === r), ready = (r: Role, pred = (_: PlaneType, l: Load) => !!l) => { let best: { g: AirGroup; t: PlaneType; l: Load } | null = null; for (const g of s.air) { const t = PLANES[g.type]; if (g.ready < 1 || deckState(w, s, t)) continue; for (const l of t.loads) if (l.role === r && nuke(t, l) && pred(t, l) && canArm(s, t, l).n > 0 && (!best || g.ready > best.g.ready)) best = { g, t, l }; } return best; };
  /* now and then, once released */ const hot = w.release && w.rng.chance(0.3), nuke = (t: PlaneType, l: Load) => (!!l.nuke === (hot && t.loads.some((q) => q.nuke && q.role === l.role && canArm(s, t, q).n > 0)));
  s.mind.wind = s.cls.type === 'CV' && s.air.some((g) => g.ready > 0 && PLANES[g.type].kind !== 'helo' && deckState(w, s, PLANES[g.type])?.startsWith('Needs')) ? w.t + 300 : s.mind.wind;
  if (mine.some((f) => f.left > 0)) { s.mind.wind = w.t + 60; return; } const foes = [...w.contacts[s.side].values()].filter((c) => !w.ships[c.id].sunk && !w.ships[c.id].out && w.t - c.t < 300), ships = foes.filter((c) => w.ships[c.id].depth < 3 && w.ships[c.id].cls.type !== 'SS'), subs = foes.filter((c) => w.ships[c.id].cls.maxDepth); const threat = foes.length ? bearing(s.x, s.y, foes[0].x, foes[0].y) : s.mind.x || s.mind.y ? bearing(s.x, s.y, s.mind.x, s.mind.y) : s.hdg;
  const near = (d: number) => ({ x: s.x + Math.sin(threat) * d, y: s.y + Math.cos(threat) * d });
  if (s.cls.type === 'CV') { const c = ready('cap'); if (c && up('cap').filter((f) => f.escort === undefined).length < 2) { launch(w, s, c.g.type, c.l.id, prop(s) ? 6 : 2, near(prop(s) ? 6000 : 90000)); return; } const k = ready('tanker'); if (k && up('cap').length && !up('tanker').length) { launch(w, s, k.g.type, k.l.id, 1, near(40000)); return; } }
  const sc = ready('scout'), aew = up('scout').length; if (sc && aew < (prop(s) && s.cls.type === 'CV' && !ships.length ? 3 : 1)) { const e = w.enemies(s), o = e.length ? e[Math.floor(w.rng.next() * e.length)] : null, far = prop(s) && s.cls.type === 'CV' ? Math.min((o ? Math.hypot(o.x - s.x, o.y - s.y) : 90000) * w.rng.range(0.8, 1.2), sc.t.cruise * sc.t.endurance * 0.3) / 0.6 : Math.min(sc.t.cruise * 1500, prop(s) ? 90000 : 120000), b = o ? bearing(s.x, s.y, o.x, o.y) + w.rng.gauss() * (prop(s) ? 0.35 : 0.5) : threat; launch(w, s, sc.g.type, sc.l.id, sc.t.id === 'e2' ? 1 : prop(s) ? 2 : 1, sc.t.id === 'e2' ? near(30000) : { x: s.x + Math.sin(b) * far * 0.6, y: s.y + Math.cos(b) * far * 0.6 }); return; }
  if (subs.length || (up('asw').length === 0 && w.enemies(s).some((o) => o.cls.type === 'SS'))) { const a = ready('asw'); if (a && up('asw').length < (subs.length ? 3 : 1)) { const c = subs[0]; launch(w, s, a.g.type, a.l.id, prop(s) ? 4 : 1, c ? { id: c.id } : near(a.t.kind === 'helo' ? 9000 : 16000)); return; } }
  if (ships.length && up('strike').length < 4) { const c = ships.sort((a, b) => w.ships[b.id].cls.full - w.ships[a.id].cls.full)[0]; const jam = ready('strike', (t) => !!t.jam), a = ready('strike', (t, l) => !t.jam && (w.ships[c.id].cls.belt < 100 || !/rocket/.test(l.id)) && !(l.id === 'gp' || (l.id === 'bomb' && prop(s)))); if (jam && !prop(s) && !mine.some((f) => f.type === jam.g.type)) { launch(w, s, jam.g.type, jam.l.id, 1, { id: c.id }); return; } if (a && a.g.ready >= (prop(s) ? 4 : 2)) launchStrike(w, s, a.g.type, a.l.id, Math.min(a.g.ready, prop(s) ? 9 : 4), { id: c.id }, prop(s) ? 6 : 0); }
}

