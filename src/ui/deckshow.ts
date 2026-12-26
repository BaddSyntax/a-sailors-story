import { skinFor } from '../render/tailcode.ts';
import { wearing } from '../render/airmarks.ts';
import * as THREE from 'three';
import type { ShipModel } from '../render/shipmodel.ts';
import { plane, planeMaterial } from '../render/planes.ts';
import { Movers } from '../render/movers.ts';
import { deckState, launch, recall } from '../sim/air.ts';
import { specOf, free0, newDeck, railed } from '../sim/deck.ts';
import { GEAR } from '../sim/floatgear.ts';
import { AMPH, clearOf, fromShore } from '../sim/landing.ts';
import { LIFT, flyTroops } from '../sim/ashore.ts';
import type { Flight } from '../sim/air.ts';
import { Shore, quiet, shoreOf } from './shore.ts';
import { SHIPS } from '../sim/ships.ts';
import { PLANES } from '../sim/planedefs.ts';
import { makeWeather } from '../sim/weather.ts';
import { DT, World } from '../sim/world.ts';

/** Flying stations in the encyclopedia: a ship alone at sea, working her aircraft by the same rules as in a battle. */
export class DeckShow {
  w: World; m: ShipModel; root = new THREE.Group(); private pool = new Map<number, { g: THREE.Group; mv: Movers }>(); private geo = new Map<string, THREE.BufferGeometry>(); private mat = planeMaterial(); private acc = 0; private turn = 0; private up = -1; private near = new Set<number>(); /** since when nothing has moved */ private still = 0; /** the show goes on by itself until someone gives an order */ auto = true;
  static fits(id: string) { return !!SHIPS[id].air?.length && (!!specOf(id) || id in GEAR); }
  constructor(m: ShipModel) {
    this.m = m; if (m.deck) m.deck.stocked = true; const c = m.c; this.w = new World({ title: '', seed: 7, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, Math.PI), depth: 4000, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: c.id in AMPH ? 0 : specOf(c.id) ? c.speed * 0.9 : c.speed * 0.4 }], beach: c.id in AMPH ? shoreOf(c) : undefined }); if (this.w.ground) { const z = this.w.zones[0]; this.at = fromShore(z, -z.w * 0.3, -70); quiet(this.w, -z.w * 0.3, 210); this.shore = new Shore(z, false); this.root.add(this.shore.root); this.hold = this.w.ships[0].landing!.hold; /* she stays where she is */ this.w.ships[0].std.wind = false; } const d = this.w.ships[0].deck; if (d && !d.spec.small) d.rota = d.tugs.length ? 40 : 55;
  }
  get speed() { return this.w.ships[0].spd; }
  /** how far down she is on show, m. Everybody goes below first; when she is up again the deck is as it was */ private deep = 0;
  set under(m: number) { const s = this.w.ships[0]; if (s.deck && this.deep > 0.4 && m <= 0.4) { this.w.planes.length = 0; this.w.flights.length = 0; for (const g of s.air) { g.ready += g.turn.length; g.turn.length = 0; } for (const [t, n] of this.m.c.air!) { const g = s.air.find((q) => q.type === t); if (g) g.ready = n; } s.deck = newDeck(s.cls.id, s.cls.air); } this.deep = m; }
  /** where the troops land that go by air, off a landing ship */ private at: { x: number; y: number } | null = null; private shore: Shore | null = null; private hold = 0;
  /** Is this flight still on its way to land men, or doing so? */
  private lifting(f: Flight) { return !!f.lift && f.phase !== 'home' && (f.left > 0 || this.w.planes.some((p) => p.flight === f && !p.dead && p.mode !== 'land')); }
  private send(type: string, n: number) { const w = this.w, s = w.ships[0], p = PLANES[type], l = p.loads.find((q) => q.role === 'cap') ?? p.loads[0]; if (this.at && LIFT[type]) { const q = w.ground!.squads; if (q.length > 9) q.splice(0, q.length - 9); s.landing!.hold = this.hold; if (!flyTroops(w, s, type, n, this.at.x, this.at.y)) { w.flights[w.flights.length - 1].prep = 3; return; } } if (!launch(w, s, type, l.id, n, { x: s.x + 5000, y: s.y + 4000 })) w.flights[w.flights.length - 1].prep = 3; }
  /** Sends up the next flight now, whatever is in the air. */
  launch() { this.auto = false; const w = this.w; if (w.flights.some((f) => f.left > 0)) return; const f = w.flights.splice(0); this.order(); w.flights.unshift(...f); this.up = -1; }
  /** Calls everybody home. */
  recover() { this.auto = false; for (const f of this.w.flights) recall(this.w, f); }
  /** When nothing has moved for a while, an aircraft changes places with one in the hangar. */
  private liven() {
    const w = this.w, s = w.ships[0], d = s.deck; if (!d) { this.still = w.t; return; } const busy = d.planes.some((p) => (p.plan && p.low < 0.99) || p.st === 'spread' || (p.st === 'ready' && w.t - p.until < 6) || (p.st === 'lift' && /* not one that only waits on it */ p.low > 0.01 && p.low < 0.99)) || d.tugs.some((t) => t.plan) || w.planes.some((p) => !p.dead && Math.hypot(p.x - s.x, p.y - s.y) < 900);
    if (busy) this.still = w.t; else if (!d.spec.small && w.t - this.still > 8) { d.nextRota = 0; for (const p of d.planes) if (p.away >= 0 && w.t - p.away > 90) p.away = -1; }
  }
  /** A very large deck with many catapults never rests: while some take off others are already coming home. */
  private crowd() {
    const w = this.w, s = w.ships[0], d = s.deck!; for (const g of s.air) g.turn = g.turn.map((q) => Math.min(q, w.t + 25)); for (const p of d.planes) p.busy = Math.min(p.busy, w.t + 25);
    /* home again as soon as the last of them is off, as long as not too many circle overhead */ const down = w.planes.filter((p) => !p.dead && p.mode === 'land').length; let room = 5 - down; for (const f of w.flights) if (f.left === 0 && f.phase !== 'home') { const n = w.planes.filter((p) => p.flight === f && !p.dead).length; if (n > room && down > 0) continue; recall(w, f); room -= n; }
    const wait = w.flights.filter((f) => f.left > 0), has = (h: boolean) => wait.filter((f) => (PLANES[f.type].kind === 'helo') === h), top = (t: string) => d.planes.filter((p) => p.type === t && p.st === 'spot' && p.low < 0.5 && p.flight < 0).length, pick = (h: boolean) => { const l = s.air.filter((g) => g.ready > 0 && !deckState(w, s, PLANES[g.type]) && (PLANES[g.type].kind === 'helo') === h && !w.flights.some((f) => f.type === g.type && f.left > 0)); /* those that stand ready on deck, then everybody in turn */ return l.sort((a, b) => Number(top(b.type) > 0) - Number(top(a.type) > 0) || (this.sent.get(a.type) ?? 0) - (this.sent.get(b.type) ?? 0))[0]; };
    if (has(false).length < 4) { const g = pick(false); if (g) { this.sent.set(g.type, ++this.turn); this.send(g.type, 2); } } if (!has(true).length && w.t > this.whirl) { const g = pick(true); if (g) { this.whirl = w.t + 70; this.sent.set(g.type, ++this.turn); this.send(g.type, 1); } }
  }
  private sent = new Map<string, number>(); private whirl = 0;
  /** Send up the next flight once the last is down. */
  private order() {
    const w = this.w, s = w.ships[0]; if ((s.deck?.spec.launch.length ?? 0) >= 6) { this.crowd(); return; } if (w.flights.length) { /* one that cannot get out does not keep the others up for ever */ if (this.up < 0 && (w.flights.every((f) => f.left === 0) || (w.planes.some((p) => !p.dead) && w.t - Math.max(...w.flights.map((f) => f.t0)) > 170)) && w.flights.some((f) => f.phase !== 'home') && !w.flights.some((f) => this.lifting(f))) this.up = w.t; if (this.up >= 0 && w.t - this.up > 6) { for (const q of w.flights) recall(w, q); this.up = -1; } return; }
    // Turned round quickly here, so that the show goes on.
    for (const g of s.air) g.turn = g.turn.map((q) => Math.min(q, w.t + 40)); for (const p of s.deck?.planes ?? []) p.busy = Math.min(p.busy, w.t + 40);
    const t = s.air.filter((g) => g.ready > 0), k = this.turn++; this.up = -1; if (!t.length) return; const big = s.deck && !s.deck.spec.small, helo = t.filter((g) => PLANES[g.type].kind === 'helo'), fixed = t.filter((g) => PLANES[g.type].kind !== 'helo');
    if (!big) { this.send(t[k % t.length].type, 1); return; } if (k === 0 && s.deck!.spec.launch.length) { /* those parked at the front can go at once */ const x = s.deck!.spec.launch[free0(s.deck!)].x, on = s.deck!.planes.filter((p) => p.st === 'spot' && fixed.some((g) => g.type === p.type)), full = on.filter((p) => on.filter((o) => o.type === p.type).length > 2), q = (/* all of the flight, not just its leader */ full.length ? full : on).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; if (q) fixed.unshift(...fixed.splice(fixed.findIndex((g) => g.type === q.type), 1)); }
    const early = k === 0 && s.deck!.spec.wires ? fixed.find((g) => PLANES[g.type].kind === 'prop') : undefined; if (early) this.send(early.type, 1);
    if (fixed.length) this.send(fixed[k % fixed.length].type, s.deck!.spec.pads ? 4 : /* one catapult takes its time */ s.deck!.spec.wires && s.deck!.spec.launch.length < 2 ? 2 : 3); if (helo.length && (k % 2 === 0 || !fixed.length)) this.send(helo[(k >> 1) % helo.length].type, 1);
  }
  step(dt: number) {
    const w = this.w, s = w.ships[0]; /* time runs faster while there is nothing to see, up to the moment something moves */ const quick = w.t - this.still > 9 ? 6 : 1; this.acc = Math.min(this.acc + dt * 2 * quick, 0.6 * quick); while (this.acc >= DT) { this.acc -= DT; w.over = -1; s.depth = s.orderDepth = this.deep; w.step(); s.depth = this.deep; if (quick > 1 && w.t - this.still < 2) this.acc = 0; w.events.length = 0; s.fuel = Math.max(s.fuel, 1); if (w.tick % 10 === 0) { if (this.auto) this.order(); this.liven(); } }
    if (s.deck) this.m.deck?.pose(s.deck, dt * 2); if (s.floats) this.m.floats?.pose(s.floats, dt * 2); this.shore?.step(w, dt * 2); const seen = new Set<number>(), ch = Math.cos(s.hdg), sh = Math.sin(s.hdg), floor = s.floats ? 2 : (s.deck?.spec.z ?? 10) + 2.4;
    for (const p of w.planes) {
      const dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy); if (p.dead || p.bolt !== undefined) continue;
      // Out of sight, the way home is cut short: nobody wants to wait for that.
      if (p.mode === 'land' && d > 900 && !this.near.has(p.uid)) { this.near.add(p.uid); const q = w.toWorld(s, -1500 - this.near.size % 4 * 250, 0); p.x = q.x; p.y = q.y; p.z = 120; p.hdg = s.hdg; p.v = Math.min(p.v, p.type.cruise * 0.6); }
      if (d > 900) continue; seen.add(p.uid); let v = this.pool.get(p.uid);
      if (!v) { const id = p.type.id, g = new THREE.Group(); const c = this.m.c, skin = skinFor(id, c); let q = this.geo.get(skin); if (!q) this.geo.set(skin, (q = plane(skin, 'flying').build())); const b = new THREE.Mesh(q, this.mat); b.castShadow = true; g.add(b); this.root.add(g); this.pool.set(p.uid, (v = { g, mv: new Movers(skin, g, this.mat) })); }
      v.g.position.set(dx * sh + dy * ch, -dx * ch + dy * sh, Math.max(p.z, p.z < 0 ? p.z : /* over the beach it goes right down */ this.shore && clearOf(w.zones[0], p.x, p.y) < 20 ? 0 : railed(s.deck?.spec, p.type.id) ? 3 : floor)); v.g.rotation.set(0, 0, s.hdg - p.hdg); v.mv.turn(dt * 2);
    }
    for (const [k, v] of this.pool) if (!seen.has(k)) { this.root.remove(v.g); this.pool.delete(k); }
  }
  dispose() { this.shore?.dispose(); for (const g of this.geo.values()) g.dispose(); this.mat.dispose(); }
}
