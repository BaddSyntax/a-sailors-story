import { BOMBS } from './planedefs.ts';
import { nukesLeft, spentNuke } from './nuclear.ts';
import { drag, newRigging, rigHit, rigTick, sailing, trimSails, type Rigging } from './rigging.ts';
import { felt } from './seaway.ts';
import { fired, struck } from './score.ts';
import type { Strike, Tally } from './score.ts';
import { addDrones } from './drones.ts';
import type { Drone } from './drones.ts';
import { approach, bearing, clamp, DEG, KTS, Rng, TAU, wrap } from './math.ts';
import { SHIPS, hullAt } from './ships.ts';
import type { ShipClass } from './ships.ts';
import { WEAPONS } from './weapons.ts';
import type { DepthCharge, Gun, Torpedo } from './weapons.ts';
import { flight, fly, lay, throwSalvo, gapOf } from './salvo.ts';
import { solve } from './ballistics.ts';
import type { Shot } from './ballistics.ts';
import { ambient, windMs } from './weather.ts';
import type { Weather } from './weather.ts';
import { sighted, updateContacts } from './sensors.ts';
import type { Fire, Scorch } from './fires.ts';
import { OLD, blast, damageTick, depthChargeHit, dudRate, hullPoints, nearMiss, shellHit, torpedoHit } from './damage.ts';
import { captain } from './ai.ts';
import { autoSam, autoSsm, homeTorpedo, missileBattery, moveMissiles } from './missiles.ts';
import type { AirObj, AirTrack, MslRun } from './missiles.ts';
import { airTick, movePlanes } from './air.ts';
import type { AirGroup, Buoy, Flight, Plane, Standing } from './air.ts';
import { newDeck } from './deck.ts';
import { aviation, burn, plant } from './stores.ts';
import { airfield, defaultSupport, flagOf } from './support.ts';
import type { Support, SupportList } from './support.ts';
import { admiral } from './command.ts';
import { ewTick, knows, relayErr, towLimit } from './ew.ts';
import type { Cloud } from './ew.ts';
import type { Order } from './command.ts';
import type { Aviation } from './stores.ts';
import type { Deck } from './deck.ts';
import { newFloats } from './floats.ts';
import type { Floats } from './floats.ts';
import { assignAA, fireAA } from './aa.ts';
import { outfit } from './outfit.ts';
import { autoStar, layField, mineTick, newMine, torpedoDefense } from './undersea.ts';
import type { FieldDef, Mine, Star } from './undersea.ts';
import { addWorks, groundHit, newGround } from './ashore.ts';
import { newStrip, stripOver, stripTick } from './airfield.ts';
import type { Strip, StripDef } from './airfield.ts';
import type { Ground } from './ashore.ts';
import { craftHit, landLimit, landingStep, newLanding, newZone, shelve, shootCraft } from './landing.ts';
import type { Craft, Landing, Zone, ZoneDef } from './landing.ts';
import { room, subLimit, subStep } from './subs.ts';

export interface MountState { /** relative bearing, rad clockwise from bow */ brg: number; elev: number; load: number; hp: number; ammo: number; recoil: number; onTarget: boolean; /** air object it is shooting at */ air: number; /** last launcher cell used */ cell: number; /** how far the hatch over that cell is open, 0 to 1 */ open: number }
export interface BatteryState {
  auto: boolean; targetId: number; /** an area aim point */ aim: { x: number; y: number } | null; salvo: number; ammo: 'AP' | 'HE' | 'N'; /** nuclear rounds fired */ hot?: number; airId: number; wait: number;
  /** current fire-control error, m */ errR: number; errD: number; solutionFor: number; lastFire: number; /** depth-charge salvo waiting for its launcher to turn: given up at this time */ due?: number; /** last launch announced */ saidT: number; nextSpot: number; spread: number; dcDepth: number; /** guns ordered to fire at the chosen aircraft until */ burst: number;
}
export interface Hole { x: number; side: number; /** sections per second */ rate: number; /** sections still to fill */ left: number }
export interface Ship {
  /** masts and sails, for the ships that had them */ rig: Rigging | null;
  id: number; cls: ShipClass; name: string; side: number; ai: boolean; /** practice target: no captain, guns, decoys or aircraft */ target: boolean; /** laying and ranging errors, times */ crew: number; /** at battle stations from this time on, s */ wake: number; x: number; y: number; hdg: number; spd: number; rudder: number;
  throttle: number; orderHdg: number | null; waypoint: { x: number; y: number } | null; helm: number | null; depth: number; orderDepth: number; energy: number; /** air left in a boat, 0 to 1 */ breath: number; /** snorkel ordered up */ snort: boolean; /** tonnes in the bunkers */ fuel: number; avn: Aviation | null; fuelSaid: number;
  hp: number; maxHp: number; flood: number[]; holes: Hole[]; list: number; /** water to port (+) or starboard (-), as a share of the hull */ moment: number; trim: number; /** all the fires together, 0 to 10 */ fire: number; fires: Fire[]; scorch: Scorch[]; /** last word about the fires */ fireSaid: number; /** aircraft burned since last told */ burnt: number; lostSaid: number; /** ordnance going over the side, and how much of it has gone */ dump: boolean; jet: number; /** upper works destroyed: afloat but finished */ out: boolean; outT: number; /** side she rolled over to, or 0 */ capsized: number; cfT: number;
  engine: number; steering: number; director: number; radarOk: boolean; /** radar switched on */ radarOn: boolean; /** where damage-control parties are sent */ dc: 'auto' | 'fire' | 'flood' | 'repair'; magFlooded: boolean; sunk: boolean; sinkT: number; smokeOn: boolean; lightOn: boolean;
  lastFired: number; mounts: MountState[]; bats: BatteryState[]; targetId: number;
  mind: { mode: string; until: number; zig: number; x: number; y: number; /** hold into the wind until */ wind: number; /** when a boat last sent her aircraft up */ flown?: number }; kills: number; hits: number; shots: number; /** rounds fired and hits, by weapon and by enemy */ tally: Map<string | number, Tally>; foes: Map<string | number, Tally>; order: Order | null; /** guns and missiles held unless she is attacked */ tight: boolean;
  /** the player has armed the nuclear weapons */ release?: boolean; air: AirGroup[]; deck: Deck | null; /** catapults, crane and floatplanes */ floats: Floats | null; std: Standing; airAuto: boolean; airPick: number; airKills: number; nextLaunch: number; nextLand: number; chaff: number; chaffT: number; /** jammers switched on by hand */ jamOn: boolean; /** last time missiles were seen coming */ alarmT: number; /** towed array ordered out, and how much of it is */ towOut: boolean; tow: number; decoys: number; /** sweep ordered out, and how much of it is */ /** mine racks running */ laying: boolean; sweepOut: boolean; swept: number; cleared: number; huntT: number; /** next hard-kill shot at a torpedo */ hardT: number; torpKills: number; starT: number; /** water to be mined */ lay: { x: number; y: number; r: number } | null; /** dock, boats and troops */ landing: Landing | null;
}
export interface Shell { gun: Gun; from: number; ap: boolean; x0: number; y0: number; x1: number; y1: number; t0: number; t1: number; shot: Shot; bat: number; seen: boolean; bomb?: boolean; /** ship it was meant for */ tgt?: number }
export interface Tracer { x0: number; y0: number; x1: number; y1: number; t0: number; t1: number; cal: number; /** heights of the gun and of the burst, when known */ z0?: number; z1?: number }
export interface TorpRun { w: Torpedo; from: number; x: number; y: number; hdg: number; run: number; aliveT: number; depth: number; tgt: number; spin: number; nuke?: boolean; /** missile that carried it */ as?: string }
export interface Charge { w: DepthCharge; from: number; x: number; y: number; vx: number; vy: number; air: number; depth: number; set: number; /** whole time of flight, s */ T?: number; /** seconds until it leaves its tube, and which round of how many from which mount */ wait?: number; mi?: number; k?: number; n?: number; /** where it will come down */ tx?: number; ty?: number; /** harms nothing: its effect is worked out elsewhere */ dud?: boolean }
export interface Smoke { x: number; y: number; r: number; age: number; life: number; op: number }
export interface Contact { id: number; x: number; y: number; vx: number; vy: number; err: number; t: number; src: 'visual' | 'radar' | 'sonar' | 'esm'; live: boolean; firstT: number; /** ships holding it on their own sensors */ own: number[]; /** when each ship last saw it herself or had it on her gun radar */ eyes: Record<number, number>; /** at least one of those can pass it on */ linked: boolean }
export type Ev =
  | { k: 'muzzle'; x: number; y: number; z: number; dir: number; gun: Gun; ship: number; mount: number; barrel: number; elev: number; aa?: boolean }
  | { k: 'splash'; x: number; y: number; cal: number; from: number } | { k: 'hit'; x: number; y: number; z: number; cal: number; ship: number; pen: boolean }
  | { k: 'explode'; x: number; y: number; size: number; ship: number; /** on deck: no water thrown up */ dry?: boolean } | { k: 'under'; x: number; y: number; depth: number; charge: number } | { k: 'launch'; x: number; y: number } | { k: 'rocket'; x: number; y: number; dir: number; ship: number; /** not the first of its salvo */ small: boolean } | { k: 'plop'; x: number; y: number; r: number } | { k: 'buoy'; x: number; y: number }
  | { k: 'mlaunch'; x: number; y: number; dir: number; len: number; ship: number; vls: boolean; sub: boolean } | { k: 'breach'; x: number; y: number; len: number } | { k: 'flak'; x: number; y: number; z: number; size: number } | { k: 'chaff'; x: number; y: number; ship: number } | { k: 'decoy'; x: number; y: number; z: number; hdg: number; v: number; heat: boolean; n: number }
  | { k: 'airkill'; x: number; y: number; z: number; hdg: number; v: number; plane: boolean; type: string } | { k: 'takeoff'; x: number; y: number; jet: boolean } | { k: 'plunge'; x: number; y: number; /** coming out of the water, not going in */ up: boolean } | { k: 'landed'; uid: number } | { k: 'nuke'; x: number; y: number; z: number; kt: number }
  | { k: 'dirt'; x: number; y: number; cal: number } | { k: 'craft'; x: number; y: number; len: number; dead: boolean } | { k: 'sunk'; ship: number } | { k: 'msg'; side: number; text: string; level: 0 | 1 | 2 } | { k: 'ping'; x: number; y: number; ship: number };

export interface Setup {
  title: string; seed: number; hour: number; moon: number; weather: Weather; depth: number;
  /** The side of ship `id` wins if that ship is still afloat after this many minutes. */ survive?: { id: number; minutes: number };
  /** The ships that matter, by number, of either side or both: a side that has lost all of its own loses the battle. */ prize?: number[];
  /** Daylight never gets above this, for the polar night. */ dim?: number;
  /** Ships that each side has a report of when the battle opens, by number. */ known?: [number[], number[]];
  /** Shore-based aircraft for each side. Left out: the usual ones for the player's navy, none for the enemy. */ support?: [SupportList | undefined, SupportList | undefined];
  /** Senior ship of each side, by number. */ flag?: [number, number];
  /** Computer-commanded ships may use their nuclear weapons. */ nukes?: boolean;
  /** Minefields already in the water. */ mines?: FieldDef[];
  /** A shore, and troops to be put on it. */ beach?: ZoneDef;
  /** Aircraft on the airstrip of the island, held by the side that does not land there. That side needs at least one ship. */ strip?: StripDef;
  /** Harmless aircraft going round in circles, to practise on. */ drones?: Drone[];
  ships: { cls: string; name?: string; side: number; x: number; y: number; hdg: number; speed?: number; /** share of full bunkers at the start */ fuel?: number; /** share of the usual air group aboard */ air?: number; /** the battle was fought before she had any */ radar?: false; /** how wild the shooting is: 1 is a trained crew, more is worse */ crew?: number; /** not at battle stations for this many minutes, or until somebody hits her or a ship near her */ asleep?: number; ai?: boolean; /** practice target: lies still and never fights back */ target?: boolean; depth?: number; lay?: Ship['lay']; /** what is in her launchers or torpedo room, if not the usual: see shiploads.ts */ load?: string; /** air group, as numbered in wings.ts */ wing?: number }[];
}
export const DT = 0.1;

/** Standard deviation of one mount's elevation error, degrees. */
const LAYING = 0.2;
export class World {
  vampT = [-99, -99]; quiet = 0; t = 0; tick = 0; hour: number; /** when the battle began */ hour0: number; moon: number; weather: Weather; baseDepth: number; title: string;
  ships: Ship[] = []; shells: Shell[] = []; torps: TorpRun[] = []; charges: Charge[] = []; smoke: Smoke[] = [];
  contacts: Map<number, Contact>[] = [new Map(), new Map()];
  clouds: Cloud[] = []; support: Support[] = []; fields = [{ x: 0, y: 0 }, { x: 0, y: 0 }]; aiSupport = [false, false]; flag: [number, number] = [-1, -1]; /** ship whose orders the player is under, or -1 */ boss = -1; duty = { done: 0, failed: 0 }; /** why the battle ended, if not by gunfire */ why = ''; refuels = 0;
  /** computer commanders may use nuclear weapons */ release = false;
  uid = 1; missiles: MslRun[] = []; planes: Plane[] = []; flights: Flight[] = []; buoys: Buoy[] = []; tracers: Tracer[] = []; airTracks: Map<number, AirTrack>[] = [new Map(), new Map()];
  /** latest hits on every ship */ strikes: Strike[] = []; blows = 0; /** ship whose shot is being scored */ scoring = -1;
  mines: Mine[] = []; stars: Star[] = []; mineSaid = [-99, -99]; events: Ev[] = []; rng: Rng; light = 1; over = -1; /** targets keep their names to themselves until seen */ veiled = false; survive: Setup['survive']; prize: number[]; dim: number;
  /** the fight for an island */ ground: Ground | null = null; /** its airfield, when that is what the battle is about */ strip: Strip | null = null; craft: Craft[] = []; zones: Zone[] = []; /** men ashore, lost, and taken off sinking ships, by side */ landed = [0, 0]; drowned = [0, 0]; saved = [0, 0]; landGoal: { side: number; need: number; minutes?: number } | null = null;

  constructor(s: Setup) {
    this.rng = new Rng(s.seed); this.hour = this.hour0 = s.hour; this.moon = s.moon; this.weather = s.weather; this.baseDepth = s.depth; this.title = s.title; this.survive = s.survive; this.prize = s.prize ?? []; this.dim = s.dim ?? 1;
    s.ships.forEach((d, i) => {
      const c0 = outfit(SHIPS[d.cls], d), c = d.radar === false ? { ...c0, radar: [] } : c0, maxHp = hullPoints(c.std), wing = d.air === undefined ? c.air : c.air?.map(([t, n]) => [t, Math.round(n * d.air!)] as [string, number]).filter((q) => q[1] > 0);
      this.ships.push({
        rig: newRigging(c), id: i, cls: c, name: d.name ?? c.name, side: d.side, ai: d.ai ?? true, target: !!d.target, crew: d.crew ?? 1, wake: (d.asleep ?? 0) * 60, x: d.x, y: d.y, hdg: d.hdg, spd: (d.speed ?? c.speed * 0.6) * KTS, rudder: 0,
        throttle: (d.speed ?? c.speed * 0.6) / c.speed, orderHdg: d.hdg, waypoint: null, helm: null, depth: d.depth ?? 0, orderDepth: d.depth ?? 0, energy: 1, breath: 1, snort: false, fuel: plant(c).bunkers * (d.fuel ?? 0.85), avn: aviation(c), fuelSaid: 1,
        hp: maxHp, maxHp, flood: Array(10).fill(0), holes: [], list: 0, moment: 0, trim: 0, fire: 0, fires: [], scorch: [], fireSaid: -999, burnt: 0, lostSaid: -999, dump: false, jet: 0, out: false, outT: 0, capsized: 0, cfT: 0, engine: 1, steering: 1, director: 1, radarOk: c.radar.length > 0, radarOn: true, dc: 'auto', magFlooded: false,
        sunk: false, sinkT: 0, smokeOn: false, lightOn: false, lastFired: -999, targetId: -1,
        mounts: c.mounts.map((m) => ({ brg: (m.stow ?? m.face) * DEG, elev: 0, load: this.rng.next() * 2, hp: 1, ammo: m.rounds ?? WEAPONS[m.w].rounds, recoil: 0, onTarget: false, air: -1, cell: -1, open: 0 })),
        bats: c.batteries.map(() => ({ auto: d.ai ?? true, targetId: -1, aim: null, salvo: 0, ammo: 'AP', airId: -1, wait: 0, errR: 0, errD: 0, solutionFor: -1, lastFire: -99, saidT: -99, nextSpot: 0, spread: 0, dcDepth: 60, burst: -1 })),
        mind: { mode: 'patrol', until: 0, zig: 0, x: 0, y: 0, wind: 0 }, kills: 0, hits: 0, shots: 0, tally: new Map(), foes: new Map(), order: null, tight: false,
        air: (wing ?? []).map(([type, n]) => ({ type, ready: n, turn: [] })), deck: newDeck(c.id, wing), floats: newFloats(c.id, wing), std: { cap: 0, alert: 0, aew: false, asw: false, scout: false, tank: false, capX: 0, capY: 0, next: 0, wind: true, need: 0, back: null }, airAuto: false, airPick: -1, airKills: 0, nextLaunch: 0, nextLand: 0, chaff: c.chaff ?? 0, chaffT: -999, jamOn: false, alarmT: -999, towOut: false, tow: 0, decoys: c.decoys ?? 0, laying: false, sweepOut: false, swept: 0, cleared: 0, huntT: 0, hardT: 0, torpKills: 0, starT: 0, lay: d.lay ?? null, landing: newLanding(c.id),
      });
    });
    if (s.beach) { this.zones.push(newZone(s.beach)); if (s.beach.isle) { this.ground = newGround(this, this.zones[0]); if (s.beach.drill) addWorks(this.ground, s.beach.drill); if (s.strip) this.strip = newStrip(this, s.strip); } if (s.beach.need) this.landGoal = { side: s.beach.side, need: s.beach.need, minutes: s.beach.minutes }; }
    if (s.flag) this.flag = s.flag; for (const k of [0, 1]) { this.fields[k] = airfield(this, k); const mine = this.ships.filter((q) => q.side === k), me = mine.find((q) => !q.ai), l = s.support?.[k] ?? (me ? defaultSupport(me.cls.nation, me.cls.year) : []); this.aiSupport[k] = !!s.support?.[k]; for (const [type, n] of l) this.support.push({ side: k, type, ready: n, turn: [], flag: flagOf((s.support?.[k] || !me ? mine : [me]).map((q) => q.cls), type) }); }
    this.release = !!s.nukes; if (s.nukes) for (const q of this.ships) if (q.ai) q.bats.forEach((b, i) => { const k = WEAPONS[q.cls.mounts[q.cls.batteries[i].mounts[0]].w]; if (k.kind === 'msl' && nukesLeft(q, i) > 0) b.ammo = 'N'; });
    for (const q of s.drones ?? []) addDrones(this, q);
    for (const f of s.mines ?? []) layField(this, f); this.light = Math.min(this.dim, ambient(this.hour, this.moon, this.weather.cloud));
    updateContacts(this);
    for (const side of [0, 1]) for (const id of s.known?.[side] ?? []) { const o = this.ships[id]; if (!this.contacts[side].has(id)) this.contacts[side].set(id, { id, x: o.x + this.rng.gauss() * 5000, y: o.y + this.rng.gauss() * 5000, vx: Math.sin(o.hdg) * o.spd, vy: Math.cos(o.hdg) * o.spd, err: 7000, t: 0, src: 'visual', live: false, firstT: 0, own: [], eyes: {}, linked: true }); }
  }

  /** Sea depth: a smooth, deterministic bottom around the scenario's base depth. */
  bottom(x: number, y: number) {
    const u = x / 9000, v = y / 9000;
    const n = Math.sin(u + 1.3 * Math.sin(v * 0.7)) * 0.5 + Math.sin(v * 1.7 + 0.8 * Math.sin(u * 1.3)) * 0.3 + Math.sin((u + v) * 3.1) * 0.12;
    const d = Math.max(12, this.baseDepth * (1 + 0.35 * n)); return this.zones.length ? shelve(this, x, y, d) : d;
  }
  msg(side: number, text: string, level: 0 | 1 | 2 = 0) { this.events.push({ k: 'msg', side, text, level }); }
  contact(side: number, id: number) { return this.contacts[side].get(id); }
  air(uid: number): AirObj | null { return this.missiles.find((m) => m.uid === uid) ?? this.planes.find((p) => p.uid === uid) ?? null; }
  enemies(s: Ship) { return this.ships.filter((o) => o.side !== s.side && !o.sunk && !o.out); }

  step() {
    this.t += DT; this.tick++; this.hour = (this.hour + DT / 3600) % 24;
    if (this.tick % 10 === 0) {
      this.light = Math.min(this.dim, ambient(this.hour, this.moon, this.weather.cloud));
      updateContacts(this);
      for (const s of this.ships) { if (s.sunk) continue; damageTick(this, s, 1); if (s.out) continue; if (s.rig) rigTick(this, s); this.fuelTick(s); if (this.t < s.wake) { this.rouse(s); continue; } if (s.target) { autoSam(this, s); assignAA(this, s); torpedoDefense(this, s); continue; } if (s.ai && !s.sunk) captain(this, s); this.autoBatteries(s); autoSam(this, s); assignAA(this, s); torpedoDefense(this, s); if (s.ai) autoStar(this, s); }
      airTick(this); ewTick(this); mineTick(this); this.stars = this.stars.filter((q) => q.until > this.t); if (this.tick % 100 === 0) admiral(this); this.smokeTick(1); this.tracers = this.tracers.filter((q) => q.t1 > this.t - 1);
      if (this.strip) { stripTick(this); stripOver(this); }
      if (this.over < 0) for (const side of [0, 1]) if (this.ships.some((s) => s.side === side) && !this.ships.some((s) => s.side === side && !s.sunk && !s.out) && this.landGoal?.side !== 1 - side && this.ground?.side !== 1 - side) this.over = 1 - side; // a landing is not won until the troops are ashore
      // A battle with nobody aboard to decide it is over once both sides have stopped shooting for a long while: most tonnage left wins.
      if (this.over < 0 && !this.landGoal && !this.ground && this.t - this.quiet > 1500 && this.ships.every((s) => s.ai)) { const left = [0, 1].map((k) => this.ships.filter((s) => s.side === k).reduce((a, s) => a + (s.sunk ? 0 : (s.cls.full * s.hp) / s.maxHp), 0) / this.ships.filter((s) => s.side === k).reduce((a, s) => a + s.cls.full, 0)); this.over = left[0] >= left[1] ? 0 : 1; }
      if (this.ships.some((s) => this.t - s.lastFired < 5) || this.planes.some((p) => p.flight.phase === 'attack') || !this.ships.some((s) => s.lastFired > 0)) this.quiet = this.t;
      if (this.over < 0 && this.prize.length) for (const side of [0, 1]) { const l = this.prize.filter((i) => this.ships[i].side === side).map((i) => this.ships[i]); if (l.length && l.every((q) => q.sunk || q.out)) { this.over = 1 - side; this.why = l.length > 1 ? `${l.slice(0, -1).map((q) => q.name).join(', ')} and ${l[l.length - 1].name} are lost` : `${l[0].name} is lost`; } }
      if (this.over < 0 && this.survive) { const v = this.ships[this.survive.id]; if (v.sunk || v.out) this.over = 1 - v.side; else if (this.t > this.survive.minutes * 60) this.over = v.side; }
    }
    for (const s of this.ships) { if (s.sunk) { s.sinkT += DT; s.spd *= 0.995; s.x += Math.sin(s.hdg) * s.spd * DT; s.y += Math.cos(s.hdg) * s.spd * DT; } else { this.move(s); this.weapons(s); } }
    movePlanes(this); moveMissiles(this); landingStep(this, DT); this.projectiles();
  }

  /** Bunkers go down with every hour under way. */
  private fuelTick(s: Ship) {
    const b = plant(s.cls).bunkers; if (!b) return; s.fuel = Math.max(0, s.fuel - burn(s) / 3600); const f = s.fuel / b; for (const q of [0.25, 0.1, 0]) if (f <= q && s.fuelSaid > q) { s.fuelSaid = q; this.msg(s.side, q ? `${s.name}: fuel down to ${q * 100}%` : `${s.name}: OUT OF FUEL`, q > 0.2 ? 1 : 2); }
  }
  maxSpeed(s: Ship) {
    const c = s.cls, under = s.depth > 3 && c.subSpeed;
    const flooded = s.flood.reduce((a, b) => a + b, 0) / 10;
    let v = under ? c.subSpeed! * (s.energy > 0.02 ? 1 : 0.2) : c.speed * (1 - Math.max(0, this.weather.wind - 4) * (c.full > 20000 ? 0.012 : c.full < 200 ? 0.09 : 0.035));
    if (!under && s.fuel <= 0 && plant(c).bunkers) v = c.battery ? 3 : 0;
    v *= Math.sqrt(clamp(s.engine, 0, 1)) * (1 - 0.7 * flooded);
    return Math.min(v, towLimit(s), landLimit(s), subLimit(s)) * KTS;
  }

  private move(s: Ship) {
    const c = s.cls, vmax = this.maxSpeed(s); if (c.hover) { s.spd = s.rudder = 0; s.waypoint = null; s.hdg = wrap(s.hdg + c.hover * s.steering * DT); return; }
    if (s.waypoint) {
      if (Math.hypot(s.waypoint.x - s.x, s.waypoint.y - s.y) < Math.max(80, c.L * 0.8)) { s.waypoint = null; s.orderHdg = s.hdg; } else s.orderHdg = bearing(s.x, s.y, s.waypoint.x, s.waypoint.y);
    }
    let want = 0;
    if (s.helm !== null) want = s.helm; else if (s.orderHdg !== null) { const d = wrap(s.orderHdg - s.hdg); want = clamp(d * 4 - (s.rudder * s.spd) / (c.turn / 2) * 6, -1, 1); }
    want = clamp(want, -s.steering, s.steering);
    s.rudder = approach(s.rudder, want, DT * 0.12 * (c.full < 200 ? 5 : c.full < 5000 ? 1.6 : 1));
    let target = vmax * clamp(s.throttle, -0.35, 1) * (1 - 0.3 * Math.abs(s.rudder));
    if (s.rig) { trimSails(c, s.rig, DT, ...felt(windMs(this.weather.wind), this.weather.dir, s.hdg, s.spd)); /* a captain keeping station takes the wind's help in coal, not in speed */ const v = sailing(s.rig, target); target = s.ai ? Math.min(target, v) : v; s.hdg = wrap(s.hdg + drag(s.rig) * s.spd * 0.0006 * DT); }
    s.spd += clamp((target - s.spd) * 0.03, -c.accel * 1.6, c.accel) * DT;
    s.hdg = wrap(s.hdg + (s.spd / (c.turn / 2)) * s.rudder * DT);
    s.x += Math.sin(s.hdg) * s.spd * DT; s.y += Math.cos(s.hdg) * s.spd * DT;
    if (c.maxDepth) {
      s.orderDepth = clamp(s.orderDepth, 0, Math.min(c.maxDepth, room(c, this.bottom(s.x, s.y))));
      const rate = (s.depth < 12 ? 0.42 : 0.5 + s.spd * 0.12) * DT;
      s.depth = approach(s.depth, /* not with an aircraft rolling or the doors open */ s.depth < 0.3 && (s.deck?.planes.some((p) => p.st === 'roll' || p.st === 'trap') || (s.landing && (s.landing.st !== 'idle' || s.landing.gate > 0))) ? 0 : s.orderDepth, rate);
      subStep(this, s);
    }
    for (const o of this.ships) if (o.id > s.id && !o.sunk && !o.cls.hover && Math.abs(o.depth - s.depth) < 12) this.collide(s, o);
  }

  private collide(a: Ship, b: Ship) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d > (a.cls.L + b.cls.L) / 2) return;
    for (let i = -4; i <= 4; i++) {
      const px = a.x + Math.sin(a.hdg) * a.cls.L * 0.115 * i, py = a.y + Math.cos(a.hdg) * a.cls.L * 0.115 * i, l = this.local(b, px, py);
      if (Math.abs(l.y) < hullAt(b.cls, l.x).hb + a.cls.B * 0.35) {
        const rel = Math.hypot(Math.sin(a.hdg) * a.spd - Math.sin(b.hdg) * b.spd, Math.cos(a.hdg) * a.spd - Math.cos(b.hdg) * b.spd);
        const e = rel * rel * (a.side === b.side ? 0.006 : 0.02), m = a.cls.full / (a.cls.full + b.cls.full);
        a.hp -= e * (1 - m) * 6 * OLD; b.hp -= e * m * 6 * OLD; a.spd *= 0.9; b.spd *= 0.97;
        a.x -= (dx / (d || 1)) * 0.6 * (1 - m); a.y -= (dy / (d || 1)) * 0.6 * (1 - m); b.x += (dx / (d || 1)) * 0.6 * m; b.y += (dy / (d || 1)) * 0.6 * m;
        return;
      }
    }
  }

  /** World to ship-local: x toward the bow, y to port. */
  local(s: Ship, x: number, y: number) {
    const dx = x - s.x, dy = y - s.y, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg);
    return { x: dx * sn + dy * cs, y: -dx * cs + dy * sn };
  }
  toWorld(s: Ship, lx: number, ly: number) {
    const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg);
    return { x: s.x + lx * sn - ly * cs, y: s.y + lx * cs + ly * sn };
  }

  /** Where the ship believes a target is and how it is moving. */
  aimPoint(s: Ship, b: BatteryState): { x: number; y: number; vx: number; vy: number; id: number; err: number } | null {
    if (b.targetId >= 0) {
      const c = this.contact(s.side, b.targetId), o = this.ships[b.targetId];
      if (!c || o.sunk || this.t - c.t > 45 || !knows(s, c)) return null;
      const dt = this.t - c.t;
      return { x: c.x + c.vx * dt, y: c.y + c.vy * dt, vx: c.vx, vy: c.vy, id: b.targetId, err: (c.live ? c.err : c.err + 40) + relayErr(s, c) };
    }
    return b.aim ? { ...b.aim, vx: 0, vy: 0, id: -1, err: 0 } : null;
  }

  /** Order one salvo from a battery. */
  fire(s: Ship, bi: number) { s.bats[bi].salvo = Math.max(s.bats[bi].salvo, 1); }

  usable(s: Ship, w: { kind: string; id: string }) {
    if (s.depth > 2) return (w as { mine?: string }).mine ? s.depth < 45 : w.kind === 'torp' && (s.depth < 22 || s.cls.year > 1950);
    return true;
  }

  private autoBatteries(s: Ship) {
    s.cls.batteries.forEach((def, i) => {
      const b = s.bats[i], w = WEAPONS[s.cls.mounts[def.mounts[0]].w];
      if (w.kind === 'dc') { if (w.mine) { if (s.spd > 2 && (s.ai ? b.auto && !!s.lay && Math.hypot(s.lay.x - s.x, s.lay.y - s.y) < s.lay.r : s.laying)) b.salvo = 1; } else if (b.auto) this.autoDepthCharge(s, b); return; }
      if (s.tight && s.ai && s.hp > s.maxHp * 0.97 && !(w.kind === 'msl' && w.role === 'sam')) { b.targetId = -1; b.aim = null; b.salvo = 0; return; }
      if (w.kind === 'msl') { if (w.role === 'sam') return; if (b.auto) autoSsm(this, s, i, w); else if (b.targetId < 0 && !b.aim && s.targetId >= 0) b.targetId = s.targetId; return; }
      if (!b.auto) { if (b.targetId < 0 && !b.aim && s.targetId >= 0) b.targetId = s.targetId; return; }
      // Boats that live by not being seen keep their guns quiet until they have been.
      if (w.kind === 'gun' && (s.cls.type === 'SS' || s.cls.type === 'PT') && !this.contact(1 - s.side, s.id)?.live) { b.targetId = -1; return; }
      let best = -1, bs = -1e9;
      for (const c of this.contacts[s.side].values()) {
        const o = this.ships[c.id]; if (!s.ai && c.id !== s.targetId) continue; // the player's guns take nothing but the chosen target
        if (o.sunk || o.out || !c.live || !knows(s, c) || (o.depth > 2 && !(w.kind === 'torp' && w.asw)) || (w.kind === 'gun' && o.cls.type === 'SS' && o.depth > 1)) continue;
        const d = Math.hypot(c.x - s.x, c.y - s.y);
        if (d > w.engage) continue;
        let score = -d / w.engage - (w.kind === 'gun' && !sighted(this, s, c) ? 3 : 0) + (c.id === s.targetId ? 0.6 : 0) + (c.id === b.targetId ? 0.2 : 0);
        if (w.kind === 'torp') { if ((o.cls.type === 'SS' && !w.asw) || o.cls.T < 2.2) continue; if (w.homing && this.torps.filter((q) => q.w.homing && this.ships[q.from].side === s.side && Math.hypot(q.x - c.x, q.y - c.y) < d + 500).length >= 2) continue; score += o.cls.full / 60000; }
        const rel = wrap(bearing(s.x, s.y, c.x, c.y) - s.hdg);
        if (!def.mounts.some((m) => Math.abs(wrap(rel - s.cls.mounts[m].face * DEG)) < s.cls.mounts[m].arc * DEG)) score -= 1.5;
        if (score > bs) { bs = score; best = c.id; }
      }
      b.targetId = best; b.aim = null;
      if (best < 0) { if (w.kind === 'gun' && this.craft.length) shootCraft(this, s, b, def.mounts, w); return; }
      const o = this.ships[best], c = this.contact(s.side, best)!;
      if (w.kind === 'gun') { b.ammo = o.cls.belt > 60 && w.ap ? 'AP' : 'HE'; b.salvo = 1; } else if (w.only && b.ammo !== w.only) return;
      else {
        const d = Math.hypot(c.x - s.x, c.y - s.y), sp = Math.hypot(c.vx, c.vy);
        const good = w.nuke && b.ammo === 'N' ? w.engage * 0.8 : w.speed > 100 ? w.engage * 0.75 : w.homing ? w.engage * 0.9 : s.cls.type === 'SS' ? 2600 : s.cls.type === 'PT' ? 1500 : Math.min(6000, w.engage * 0.84);
        if (d < good && d > 350 && (sp < 18 || w.homing) && (w.homing || this.t - c.firstT > 40) && this.t - b.lastFire > 60) b.salvo = 1;
      }
    });
  }

  private autoDepthCharge(s: Ship, b: BatteryState) {
    if (this.t - b.lastFire < 9) return; const bi = s.bats.indexOf(b), dw = WEAPONS[s.cls.mounts[s.cls.batteries[bi].mounts[0]].w] as DepthCharge;
    for (const c of this.contacts[s.side].values()) {
      if (!knows(s, c) || (!s.ai && c.id !== s.targetId)) continue;
      const o = this.ships[c.id];
      if (o.sunk || !o.cls.maxDepth || (c.src === 'visual' && o.depth < 4) || this.t - c.t > 40) continue;
      if (dw.fwd) { const d = Math.hypot(c.x - s.x, c.y - s.y); if (o.depth > 2 && d < dw.engage && d > (dw.near ?? (dw.engage < 300 ? 60 : 250)) && (!dw.near || s.cls.batteries[bi].mounts.some((m) => Math.abs(wrap(bearing(s.x, s.y, c.x, c.y) - s.hdg - s.cls.mounts[m].face * DEG)) < s.cls.mounts[m].arc * DEG))) { b.dcDepth = clamp(o.depth + this.rng.gauss() * 12, 15, 400); b.salvo = 1; b.targetId = o.id; b.aim = null; return; } continue; }
      const dt = this.t - c.t + o.depth / 2.6, l = this.local(s, c.x + c.vx * dt, c.y + c.vy * dt);
      if (l.x < 10 && l.x > -110 && Math.abs(l.y) < 90) { b.dcDepth = clamp(o.depth + this.rng.gauss() * 14, 15, 200); b.salvo = 1; b.targetId = o.id; return; }
    }
  }

  private weapons(s: Ship) {
    const c = s.cls;
    for (let i = 0; i < c.batteries.length; i++) {
      const def = c.batteries[i], b = s.bats[i], w = WEAPONS[c.mounts[def.mounts[0]].w];
      if (w.kind === 'dc') { this.dropCharges(s, i, w); continue; }
      if (w.kind === 'msl') { missileBattery(this, s, i); continue; }
      let a = this.aimPoint(s, b);
      if (a && a.id >= 0 && this.ships[a.id].depth > 2 && !(w.kind === 'torp' && w.asw)) a = null; // neither shells nor straight-running torpedoes reach a submerged boat
      const blind = !!a && a.id >= 0 && w.kind === 'gun' && !sighted(this, s, this.contact(s.side, a.id)!); // the turrets follow, but nobody has the target in sight
      let fired = false;
      for (const mi of def.mounts) {
        const m = s.mounts[mi], md = c.mounts[mi];
        m.load = s.magFlooded ? Math.max(1, m.load) : Math.max(0, m.load - DT); m.recoil = Math.max(0, m.recoil - DT * 1.4);
        if (m.hp <= 0) { m.onTarget = false; continue; }
        const mw = WEAPONS[md.w] as Gun | Torpedo;
        if (m.air >= 0 && mw.kind === 'gun' && fireAA(this, s, mi, mw)) continue;
        let wantRel = s.floats?.train[mi] ?? (md.stow ?? md.face) * DEG, wantEl = 0, shot: Shot | null = null, ax = 0, ay = 0, inRange = false;
        const pos = this.toWorld(s, md.x, md.y);
        if (a && this.usable(s, mw)) {
          if (mw.kind === 'gun') {
            ax = a.x; ay = a.y;
            for (let k = 0; k < 3; k++) {
              const r = Math.hypot(ax - pos.x, ay - pos.y); shot = solve(mw, r); if (!shot) break;
              ax = a.x + a.vx * shot.tof; ay = a.y + a.vy * shot.tof;
            }
            inRange = !!shot && !blind; if (shot) wantEl = shot.elev;
          } else {
            const v = mw.speed * KTS, dx = a.x - pos.x, dy = a.y - pos.y, A = a.vx * a.vx + a.vy * a.vy - v * v, B = 2 * (dx * a.vx + dy * a.vy), C = dx * dx + dy * dy, D = B * B - 4 * A * C;
            if (D > 0) { const t = (-B - Math.sqrt(D)) / (2 * A); if (t > 0 && t * v < mw.range) { inRange = true; ax = a.x + a.vx * t; ay = a.y + a.vy * t; } }
          }
          wantRel = wrap((inRange ? bearing(pos.x, pos.y, ax, ay) : bearing(pos.x, pos.y, a.x, a.y)) - s.hdg);
        }
        const face = md.face * DEG, off = wrap(wantRel - face), lim = md.arc * DEG, bears = Math.abs(off) <= lim, aimOff = clamp(off, -lim, lim);
        let cur = wrap(m.brg - face);
        cur = mw.train === 0 ? aimOff : approach(cur, aimOff, mw.train * DEG * DT);
        m.brg = wrap(face + cur);
        m.elev = approach(m.elev, wantEl, 10 * DT);
        m.onTarget = !!a && inRange && bears && Math.abs(cur - aimOff) < 0.03 && (mw.kind !== 'gun' || Math.abs(m.elev - wantEl) < 0.5);
        if (b.salvo > 0 && m.onTarget && m.load <= 0 && m.ammo > 0) {
          if (mw.kind === 'gun') this.fireGun(s, i, mi, mw, pos, a!, ax, ay); else this.fireTorps(s, mi, mw, pos, ax, ay);
          fired = true;
        }
      }
      if (fired) { b.lastFire = this.t; if (!b.auto && w.kind === 'gun' && w.cal < 60) { b.salvo -= DT / 4; } }
      if (b.salvo > 0 && !b.auto && w.kind === 'gun' && w.rocket) { /* a barrage of some seconds, not one shot */ if (this.t - b.lastFire < 60 / w.rof + 1 && b.lastFire > 0) b.salvo -= DT / 9; if (b.salvo < 0) b.salvo = 0; continue; }
      // Heavy guns fire as a salvo: the order lapses once every bearing mount has had its chance.
      if (b.salvo > 0 && this.t - b.lastFire > 1.5 && b.lastFire > 0 && this.t - b.lastFire < 1.7 && !b.auto) b.salvo = 0;
    }
  }

  /** The first hit brings a ship to battle stations, and the noise of it her neighbours. */
  private rouse(s: Ship) {
    if (s.hp > s.maxHp - 0.5 && !s.holes.length) return; if (s.wake > this.t + 45) { s.wake = this.t + 45; this.msg(s.side, `${s.name}: battle stations`, 2); } for (const o of this.ships) if (o !== s && o.side === s.side && o.wake > this.t + 150 && Math.hypot(o.x - s.x, o.y - s.y) < 7000) o.wake = this.t + 150;
  }
  private fireGun(s: Ship, bi: number, mi: number, g: Gun, pos: { x: number; y: number }, a: { id: number; err: number }, ax: number, ay: number) {
    const b = s.bats[bi], m = s.mounts[mi], md = s.cls.mounts[mi], R = this.rng, w = s.crew;
    const range = Math.hypot(ax - pos.x, ay - pos.y), light = g.cal < 60;
    if (b.solutionFor !== a.id || a.id < 0) {
      const radar = s.radarOk && s.radarOn && s.cls.radar.some((r) => r.fc), k = (radar ? 0.007 : light ? 0.03 : s.cls.year < 1920 ? 0.026 : 0.018) * (2 - s.director) * w;
      if (a.id !== b.solutionFor || this.t - b.lastFire > 60) { b.errR = R.gauss() * range * k; b.errD = R.gauss() * range * k * 0.35; }
      b.solutionFor = a.id;
    } else if (this.t > b.nextSpot) {
      // Spotting: the fall of the previous salvo corrects the next.
      b.errR = b.errR * Math.min(0.92, 0.65 * w) + R.gauss() * range * 0.004 * w; b.errD = b.errD * Math.min(0.9, 0.6 * w) + R.gauss() * range * 0.0014 * w;
      b.nextSpot = this.t + Math.max(5, (solve(g, range)?.tof ?? 5) * 0.8);
    }
    const sea = (g.cal > 60 && g.cal < 160 ? 1.4 : 1) + Math.max(0, this.weather.wind - 3) * (s.cls.full > 20000 ? 0.07 : 0.16);
    const nx = (ax - pos.x) / range, ny = (ay - pos.y) / range;
    const n = light ? 1 : Math.min(g.barrels, m.ammo);
    // Roll and laying error is an angle: on a flat trajectory a tenth of a degree is worth hundreds of metres.
    const here = light ? null : solve(g, range), on = light ? null : solve(g, range * 1.02), slope = here && on ? Math.min(3500, (range * 0.02) / Math.max(1e-3, on.elev - here.elev)) : 0;
    const lay = R.gauss() * slope * LAYING * (s.cls.year > 1950 ? 0.35 : s.cls.year < 1920 ? 1.35 : 1) * sea * w;
    for (let k = 0; k < n; k++) {
      const dr = lay + b.errR + R.gauss() * (25 + range * (light ? 0.02 : 0.0075)) * sea, dd = b.errD + R.gauss() * (3 + range * (light ? 0.006 : 0.0026)) * sea;
      const x1 = ax + nx * dr + ny * dd, y1 = ay + ny * dr - nx * dd, sh = solve(g, Math.hypot(x1 - pos.x, y1 - pos.y));
      if (!sh) continue;
      const t0 = this.t + (light ? 0 : k * (g.rocket ? gapOf(g) : 0.06));
      this.shells.push({ gun: g, from: s.id, ap: b.ammo === 'AP' && g.ap, x0: pos.x, y0: pos.y, x1, y1, t0, t1: t0 + sh.tof, shot: sh, bat: bi, seen: false, tgt: a.id }); if (a.id >= 0 || !this.ground) fired(s, g.id, a.id); // fire for the troops is not scored
      this.events.push({ k: 'muzzle', x: pos.x, y: pos.y, z: md.z, dir: m.brg + s.hdg, gun: g, ship: s.id, mount: mi, barrel: light ? Math.floor(R.next() * g.barrels) : k, elev: m.elev });
      s.shots++;
    }
    m.ammo -= n; m.recoil = 1;
    // Until computers and shell-tracking radar, controlled fire waited to see the last salvo land.
    m.load = light ? Math.max(0.1, 60 / (g.rof * g.barrels)) : Math.max(60 / g.rof, s.cls.year < 1950 && g.cal > 60 && !g.rocket ? (here?.tof ?? 0) + 13 : 0) * R.range(0.97, 1.08);
    s.lastFired = Math.max(s.lastFired, light ? s.lastFired : this.t);
    if (light) s.lastFired = Math.max(s.lastFired, this.t - 8);
  }

  private fireTorps(s: Ship, mi: number, w: Torpedo, pos: { x: number; y: number }, ax: number, ay: number) {
    if (w.only && s.bats[s.cls.batteries.findIndex((q) => q.mounts.includes(mi))].ammo !== w.only) { this.msg(s.side, `${s.name}: ${w.name}, nuclear release needed`, 1); return; }
    const bi = s.cls.batteries.findIndex((q) => q.mounts.includes(mi)), nk = !!w.nuke && s.bats[bi].ammo === 'N' && nukesLeft(s, bi) > 0, m = s.mounts[mi], n = nk ? 1 : Math.min(w.homing ? (w.asw && w.warhead < 100 ? 1 : 2) : s.cls.mounts[mi].tubes ?? w.tubes, m.ammo), tg = this.ships[s.bats[s.cls.batteries.findIndex((q) => q.mounts.includes(mi))].targetId];
    // The solution is a guess at course and speed; the faster the target, the worse the guess.
    const guess = w.homing ? 0 : 0.37 * (1 + 0.28 * ((tg?.spd ?? 8) / KTS)) * DEG, h = bearing(pos.x, pos.y, ax, ay) + this.rng.gauss() * guess * 0.9;
    for (let k = 0; k < n; k++) {
      const off = (k - (n - 1) / 2) * (s.cls.type === 'SS' ? 1.6 : 1.3) * DEG;
      this.torps.push({ w, from: s.id, x: pos.x, y: pos.y, hdg: h + off + this.rng.gauss() * (0.004 + guess * 0.4), run: 0, aliveT: -k * 1.2, depth: w.asw && !w.homing && tg ? Math.max(3, tg.depth) : Math.max(3, s.depth), tgt: -1, spin: 0, nuke: nk });
    }
    m.ammo -= n; if (nk) spentNuke(s, bi); m.load = w.reload || 1e9; fired(s, w.id, tg?.id ?? -1, n);
    this.events.push({ k: 'launch', x: pos.x, y: pos.y });
    this.msg(s.side, `${s.name}: ${n} torpedo${n > 1 ? 'es' : ''} away${nk ? ', NUCLEAR' : ''}`, nk ? 2 : 1);
  }

  /** Rocket launchers follow the target while they wait for the word. */
  private followTarget(s: Ship, bi: number) {
    const b = s.bats[bi], own = b.targetId < 0 && !b.aim ? { ...b, targetId: s.targetId } : b, a = this.aimPoint(s, own), sub = !!a && (a.id < 0 || !!this.ships[a.id].cls.maxDepth);
    for (const mi of s.cls.batteries[bi].mounts) { const md = s.cls.mounts[mi], q = WEAPONS[md.w] as DepthCharge; if (s.mounts[mi].hp <= 0 || !q.fwd) continue; const p = this.toWorld(s, md.x, md.y), rest = (md.stow ?? md.face) * DEG, to = a && sub && Math.hypot(a.x - p.x, a.y - p.y) < q.fwd * 1.3 ? wrap(bearing(p.x, p.y, a.x, a.y) - s.hdg) : rest; lay(s, mi, q, q.near && Math.abs(wrap(to - md.face * DEG)) > md.arc * DEG ? rest : to, DT); }
  }
  private dropCharges(s: Ship, bi: number, w: DepthCharge) {
    const b = s.bats[bi];
    for (const mi of s.cls.batteries[bi].mounts) { const m = s.mounts[mi]; m.load = Math.max(0, m.load - DT); m.recoil = Math.max(0, m.recoil - DT * 2.5); }
    if (b.salvo <= 0) { b.due = undefined; if (w.fwd && w.train) this.followTarget(s, bi); return; }
    b.salvo = 0; b.due ??= this.t + 12;
    let any = false, late = false, why = '';
    for (const mi of s.cls.batteries[bi].mounts) {
      const m = s.mounts[mi], md = s.cls.mounts[mi], mw = WEAPONS[md.w] as DepthCharge;
      if (m.hp <= 0 || m.ammo <= 0 || m.load > 0) { why ||= m.hp <= 0 ? 'the launcher is out of action' : m.ammo <= 0 ? 'no rounds left' : `loading, ${Math.ceil(m.load)} s`; continue; }
      const p = this.toWorld(s, md.x, md.y), side = Math.sign(md.y) || 1, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), air = mw.throw ? 2.8 : 0, v = mw.throw / 2.8;
      if (mw.mine) { this.mines.push(newMine(mw, s.id, s.side, p.x, p.y, this.t + 90)); this.events.push({ k: 'launch', x: p.x, y: p.y }); m.ammo--; m.load = mw.reload * this.rng.range(0.9, 1.2); if (this.t - b.saidT > 60) { b.saidT = this.t; this.msg(s.side, `${s.name}: laying mines`, 0); } continue; }
      if (mw.fwd) {
        const a = this.aimPoint(s, b); if (!a) { why = 'no target, or the contact is lost'; continue; } const t0 = flight(Math.hypot(a.x - s.x, a.y - s.y)), lead = t0 + b.dcDepth / mw.sink, ax = a.x + a.vx * lead, ay = a.y + a.vy * lead; const far = Math.hypot(ax - s.x, ay - s.y), to = wrap(bearing(p.x, p.y, ax, ay) - s.hdg); why = far > mw.fwd ? `out of range, ${(far / 1000).toFixed(1)} km off and they reach ${(mw.fwd / 1000).toFixed(1)} km` : mw.near && far < mw.near * 0.8 ? `too close, they need ${mw.near} m` : mw.near && Math.abs(wrap(to - md.face * DEG)) > md.arc * DEG ? 'the launcher does not bear, turn the ship' : ''; if (why) continue;
        if (!lay(s, mi, mw, to, DT)) { late = true; continue; } const n = Math.min(mw.tubes, m.ammo); throwSalvo(this, s, mi, mw, n, ax, ay, b.dcDepth, mw.scatter ?? 38); m.ammo -= n; m.load = mw.reload; any = true; fired(s, mw.id, b.targetId, n); continue;
      }
      this.charges.push({ w: mw, from: s.id, x: p.x, y: p.y, vx: -cs * side * v + (air ? sn * s.spd * 0.6 : 0), vy: sn * side * v + (air ? cs * s.spd * 0.6 : 0), air, T: air, depth: 0, set: b.dcDepth + this.rng.gauss() * 4 }); if (!air) this.events.push({ k: 'plop', x: p.x, y: p.y, r: Math.sqrt(mw.charge) });
      m.ammo--; m.load = mw.reload; any = true; fired(s, mw.id, b.targetId);
    }
    if (late && this.t < b.due) b.salvo = 1; else b.due = undefined;
    if (any) { b.lastFire = this.t; this.msg(s.side, `${s.name}: ${w.fwd ? `${w.name}, salvo away` : 'depth charges'}, set ${Math.round(b.dcDepth)} m`, 0); } else if (!late && why && !b.auto && !w.mine) this.msg(s.side, `${w.name}: ${why}`, 1);
    void w;
  }

  private projectiles() {
    const keep: Shell[] = [];
    for (const p of this.shells) { if (p.bomb && p.t0 <= this.t && !p.seen) p.seen = true; if (this.t < p.t1) keep.push(p); else this.land(p); }
    this.shells = keep;
    for (const p of this.torps) {
      p.aliveT += DT; if (p.aliveT < 0) continue; homeTorpedo(this, p);
      const v = p.w.speed * KTS * DT; p.x += Math.sin(p.hdg) * v; p.y += Math.cos(p.hdg) * v; p.run += v;
      if (p.run < 180) continue;
      if (p.nuke) { const o = this.ships.find((s) => !s.sunk && s.side !== this.ships[p.from].side && Math.hypot(s.x - p.x, s.y - p.y) < 250); if (o) { p.run = 1e9; blast(this, p.x, p.y, -10, p.w.nuke!, p.from); continue; } }
      for (const s of this.ships) {
        if (s.sunk || (p.w.homing || p.w.asw ? Math.abs(s.depth - p.depth) > (p.w.homing ? 9 : 14) || s.id === p.from : s.depth > 9) || s.cls.T < 2.2 || Math.hypot(s.x - p.x, s.y - p.y) > s.cls.L * 0.55) continue;
        const l = this.local(s, p.x, p.y);
        if (Math.abs(l.y) <= hullAt(s.cls, l.x, true).hb) {
          const from = this.ships[p.from]; if (from && this.rng.chance(dudRate(from.cls.nation, from.cls.year))) { p.run = 1e9; this.msg(from.side, `Torpedo hit ${s.name} and failed to explode`, 1); break; }
          p.run = 1e9; if (p.nuke) { blast(this, p.x, p.y, -10, p.w.nuke!, p.from); break; } this.events.push({ k: 'explode', x: p.x, y: p.y, size: 3, ship: s.id });
          this.credit(p.from, s, () => torpedoHit(this, s, p.w, l.x, Math.sign(l.y) || 1), p.as ?? p.w.id); break;
        }
      }
    }
    this.torps = this.torps.filter((p) => p.run < p.w.range);
    for (const c of this.charges) {
      if (fly(this, c, DT)) continue;
      c.depth += c.w.sink * DT;
      if (c.depth < c.set && c.depth < this.bottom(c.x, c.y)) continue;
      if (c.w.nuke) { c.set = -1; blast(this, c.x, c.y, -c.depth, c.w.nuke, c.from); continue; }
      this.events.push({ k: 'under', x: c.x, y: c.y, depth: c.depth, charge: c.w.charge });
      if (!c.dud) for (const s of this.ships) {
        if (s.sunk || (s.depth < 1 && !s.cls.maxDepth)) continue;
        const l = this.local(s, c.x, c.y), ox = Math.max(0, Math.abs(l.x) - s.cls.L * 0.42), oy = Math.max(0, Math.abs(l.y) - s.cls.B / 2), d = Math.hypot(ox, oy, c.depth - s.depth);
        if (d < 60) this.credit(c.from, s, () => depthChargeHit(this, s, c.w, d, l.x), c.w.id);
      }
      c.set = -1;
    }
    this.charges = this.charges.filter((c) => c.set >= 0);
  }

  /** Do the damage and give the ship that fired its due. With a weapon named, only what really struck counts. */
  credit(from: number, s: Ship, f: () => void, weapon = '') {
    const was = s.sunk || s.out, n = this.blows; this.scoring = from; f(); this.scoring = -1; const a = this.ships[from], hit = !weapon || this.blows > n;
    if (a && a.side !== s.side) { if (hit) { a.hits++; if (weapon) struck(a, weapon, s.id); } if (!was && (s.sunk || s.out)) a.kills++; }
  }

  /** Follow the last stretch of the trajectory down and see whether it meets a ship first. */
  private land(p: Shell) {
    const nk = p.bomb ? BOMBS[p.gun.id]?.nuke : 0; if (nk) { blast(this, p.x1, p.y1, 30, nk, p.from); return; }
    const d = Math.hypot(p.x1 - p.x0, p.y1 - p.y0) || 1, nx = (p.x1 - p.x0) / d, ny = (p.y1 - p.y0) / d, tan = Math.max(0.01, Math.tan(p.shot.fall));
    for (const s of this.ships) {
      if (s.sunk || s.id === p.from || s.depth > 1.5) continue;
      const back = Math.min(22 / tan, 900);
      if (Math.hypot(s.x - p.x1, s.y - p.y1) > back + s.cls.L) continue;
      const step = Math.max(1.2, back / 150);
      let holed = !s.rig; for (let q = Math.min(back, d); q >= -2; q -= step) {
        const wx = p.x1 - nx * q, wy = p.y1 - ny * q, h = Math.max(0, q * tan), l = this.local(s, wx, wy);
        if (Math.abs(l.x) > s.cls.L / 2) continue;
        if (!holed && h > 5 && Math.abs(l.y) < s.cls.B * 0.6) { holed = true; rigHit(this, s, l.x, h, p.gun.cal); }
        const e = hullAt(s.cls, l.x), ss = s.cls.superstr, inSup = l.x > ss[0] && l.x < ss[1] && Math.abs(l.y) < ss[2];
        if (Math.abs(l.y) <= e.hb && h <= Math.max(e.z, inSup ? ss[3] * 0.75 : 0)) {
          const rel = wrap(Math.atan2(nx, ny) - s.hdg);
          this.credit(p.from, s, () => shellHit(this, s, p, l.x, l.y, h, h > e.z, h < e.z - step * tan * 1.05 && Math.abs(l.y) > e.hb * 0.7, rel), p.gun.id); if (s.rig && h > e.z - 1 && p.gun.cal > 75) rigHit(this, s, l.x, h, p.gun.cal, true);
          return;
        }
      }
    }
    // A heavy bomb close alongside stoves in the side below the waterline.
    if (p.bomb && p.gun.mass > 150) for (const s of this.ships) { if (s.sunk || s.depth > 12) continue; const l = this.local(s, p.x1, p.y1), gap = Math.abs(l.y) - s.cls.B / 2; if (Math.abs(l.x) < s.cls.L / 2 && gap < 9) this.credit(p.from, s, () => nearMiss(this, s, p.gun.mass / 1.5, l.x, Math.sign(l.y) || 1, Math.max(1, gap)), p.gun.id); }
    if (this.craft.length && craftHit(this, p)) return; if (this.ground && groundHit(this, p)) return;
    this.events.push({ k: 'splash', x: p.x1, y: p.y1, cal: p.gun.cal, from: p.from });
  }

  private smokeTick(dt: number) {
    const w = windMs(this.weather.wind) * 0.6, dx = Math.sin(this.weather.dir) * w, dy = Math.cos(this.weather.dir) * w;
    for (const s of this.ships) if (s.smokeOn && !s.sunk && s.depth < 1) {
      const p = this.toWorld(s, -s.cls.L * 0.3, 0);
      this.smoke.push({ x: p.x, y: p.y, r: 14, age: 0, life: 420 / (1 + this.weather.wind * 0.12), op: 1 });
    }
    for (const p of this.smoke) { p.age += dt; p.x += dx * dt; p.y += dy * dt; p.r = 14 + 9 * Math.sqrt(p.age); p.op = 1 - p.age / p.life; }
    this.smoke = this.smoke.filter((p) => p.age < p.life);
  }
}
export const relBearing = (s: Ship, x: number, y: number) => (wrap(bearing(s.x, s.y, x, y) - s.hdg) + TAU) % TAU;
