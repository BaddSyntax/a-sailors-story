import type { ShipModel } from '../render/shipmodel.ts';
import { CraftSet, craftPose } from '../render/landinglayer.ts';
import { AMPH, along, drill, recallCraft } from '../sim/landing.ts';
import { makeWeather } from '../sim/weather.ts';
import { DT, World } from '../sim/world.ts';

/** The landing exercise in the encyclopedia: gate down, craft out, once round, and home, by the same rules as in a battle. */
export class LandShow {
  w: World; m: ShipModel; set = new CraftSet(); private acc = 0; private wait = 12; auto = true;
  static fits(id: string) { return id in AMPH; }
  /** Way a ship keeps on while she works her boats. */ static readonly SPEED = 2.4;
  constructor(m: ShipModel) { this.m = m; this.w = new World({ title: '', seed: 11, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, Math.PI), depth: 400, ships: [{ cls: m.c.id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: LandShow.SPEED }] }); this.set.u.uWaterFx.value = 0; this.w.ships[0].landing!.show = true; }
  /** Nobody above this height is shown, for a look inside. */ roof = Infinity;
  /** She is to go under, or is under: everything inside, and shut. */ under = false;
  /** Not yet tight. */ get open() { const l = this.w.ships[0].landing!; return l.gate > 0 || l.ramp > 0; }
  private shut() { const w = this.w, l = w.ships[0].landing!; if (l.st === 'idle' || l.st === 'close') return; w.craft.length = 0; l.stock.forEach((q, i) => { q.n = l.spec.stock[i][1]; }); l.davit.fill(true); l.lane = -1; l.type = ''; l.home = true; l.st = 'close'; }
  launch() { if (this.under) return; this.auto = false; this.go(); }
  recover() { this.auto = false; recallCraft(this.w, this.w.ships[0]); }
  private go() { const s = this.w.ships[0], l = s.landing!; if (l.st !== 'idle') return; for (const q of l.stock) q.next = 0; l.davitNext.fill(0); drill(s); this.wait = 26; }
  get root() { return this.set.root; }
  /** Craft are out or about to go, so she has to creep along. */
  get busy() { const l = this.w.ships[0].landing!; return l.st !== 'idle' || l.ramp > 0 || this.w.craft.length > 0 || (this.auto && this.wait < 5); }
  get speed() { return this.w.ships[0].spd; }
  step(dt: number) {
    const w = this.w, s = w.ships[0], l = s.landing!; if (this.under) { this.shut(); this.wait = 12; } this.acc = Math.min(this.acc + dt * (this.under ? 5 : 2), 0.6); s.throttle = LandShow.SPEED / s.cls.speed;
    while (this.acc >= DT) { this.acc -= DT; w.over = -1; w.step(); w.events.length = 0; s.fuel = Math.max(s.fuel, 1); if (this.auto && l.st === 'idle' && (this.wait -= DT) <= 0) this.go(); }
    this.m.root.position.z = -l.low; this.m.well!.pose(l); const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg); this.set.begin(dt * 2);
    for (const c of w.craft) { if (c.way ? along(c.way, c.way.s).z + 0.5 > this.roof : this.roof < 1e9 && (c.st === 'out' || c.st === 'dock')) continue; const dx = c.x - s.x, dy = c.y - s.y; this.set.put(c.uid, c.def.id, craftPose(w, c, dx * sn + dy * cs, -dx * cs + dy * sn, s.hdg - c.hdg, true), dt * 2); } this.set.end();
  }
  dispose() { this.set.dispose(); }
}
