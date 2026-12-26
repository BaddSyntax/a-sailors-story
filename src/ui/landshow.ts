import * as THREE from 'three';
import type { ShipModel } from '../render/shipmodel.ts';
import { CraftSet, craftPose } from '../render/landinglayer.ts';
import { AMPH, CRAFT, along, fromShore, landTroops, recallCraft, settled, stays } from '../sim/landing.ts';
import { makeWeather } from '../sim/weather.ts';
import { DT, World } from '../sim/world.ts';
import { Shore, quiet, shoreOf } from './shore.ts';

/** A landing in the encyclopedia: she lies off a beach, opens up, and everything aboard goes ashore by the same rules as in a battle. Boats come back for the next time; fighting machines stay until they are called back. */
export class LandShow {
  w: World; m: ShipModel; set = new CraftSet(); root = new THREE.Group(); shore: Shore; private acc = 0; private wait = 9; auto = true; private men: number;
  static fits(id: string) { return id in AMPH; }
  constructor(m: ShipModel) {
    this.m = m; const c = m.c; this.w = new World({ title: '', seed: 11, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, Math.PI), depth: 400, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 0 }], beach: shoreOf(c) }); this.set.u.uWaterFx.value = 0; const l = this.w.ships[0].landing!; l.show = true; quiet(this.w, 0, 95);
    /* one load of everything she has */ this.men = Math.min(l.hold, l.stock.reduce((a, q) => a + q.n * CRAFT[q.type].troops, 0) + l.spec.davits.reduce((a, q) => a + CRAFT[q.craft].troops, 0)); l.hold = this.men; this.shore = new Shore(this.w.zones[0], true); this.root.add(this.set.root, this.shore.root);
  }
  /** Nobody above this height is shown, for a look inside. */ roof = Infinity;
  /** She is to go under, or is under: everything inside, and shut. */ under = false;
  /** Not yet tight. */ get open() { const l = this.w.ships[0].landing!; return l.gate > 0 || l.ramp > 0; }
  private shut() { const w = this.w, l = w.ships[0].landing!; w.craft.length = 0; w.ground!.squads.length = 0; l.stock.forEach((q, i) => { q.n = l.spec.stock[i][1]; }); l.davit.fill(true); if (l.st === 'idle' || l.st === 'close') return; l.lane = -1; l.type = ''; l.home = true; l.st = 'close'; }
  launch() { if (this.under) return; this.auto = false; this.go(); }
  recover() { this.auto = false; recallCraft(this.w, this.w.ships[0]); }
  /** those who came ashore and are staying there */ private get posted() { return this.w.craft.some((c) => settled(c) && stays(c.def)); }
  private go() { const w = this.w, s = w.ships[0], l = s.landing!; if (l.st !== 'idle' || (!l.stock.some((q) => q.n) && !l.davit.some(Boolean))) return; for (const q of l.stock) q.next = 0; l.davitNext.fill(0); const g = w.ground!; if (!this.posted) { g.squads.length = 0; g.slots = 0; } l.hold = this.men; const p = fromShore(g.zone, 0, 0); landTroops(w, s, p.x, p.y); this.wait = 26; }
  step(dt: number) {
    const w = this.w, s = w.ships[0], l = s.landing!; if (this.under) { this.shut(); this.wait = 12; } this.acc = Math.min(this.acc + dt * (this.under || (l.home && w.craft.length > 8) ? 5 : 2), 0.6); s.throttle = 0;
    while (this.acc >= DT) { this.acc -= DT; w.over = -1; w.step(); w.events.length = 0; s.fuel = Math.max(s.fuel, 1); if (this.auto && l.st === 'idle' && !this.posted && (this.wait -= DT) <= 0) this.go(); }
    this.m.root.position.z = -l.low; this.m.well!.pose(l); const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg); this.set.begin(dt * 2); this.shore.root.visible = !this.under; this.shore.step(w, dt * 2);
    for (const c of w.craft) { if (c.way ? along(c.way, c.way.s).z + 0.5 > this.roof : this.roof < 1e9 && (c.st === 'out' || c.st === 'dock')) continue; const dx = c.x - s.x, dy = c.y - s.y; this.set.put(c.uid, c.def.id, craftPose(w, c, dx * sn + dy * cs, -dx * cs + dy * sn, s.hdg - c.hdg), dt * 2); } this.set.end();
  }
  dispose() { this.set.dispose(); this.shore.dispose(); }
}
