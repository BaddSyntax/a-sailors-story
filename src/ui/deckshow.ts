import * as THREE from 'three';
import type { ShipModel } from '../render/shipmodel.ts';
import { plane, planeMaterial, rotor, rotorX } from '../render/planes.ts';
import { launch, recall } from '../sim/air.ts';
import { DECKS } from '../sim/deck.ts';
import { PLANES } from '../sim/planedefs.ts';
import { makeWeather } from '../sim/weather.ts';
import { DT, World } from '../sim/world.ts';

/** Flying stations in the encyclopedia: a carrier alone at sea, working her deck by the same rules as in a battle. */
export class DeckShow {
  w: World; m: ShipModel; root = new THREE.Group(); private pool = new Map<number, { g: THREE.Group; r: THREE.Mesh | null }>(); private geo = new Map<string, THREE.BufferGeometry>(); private mat = planeMaterial(); private acc = 0; private turn = 0; private up = -1;
  static fits(id: string) { return id in DECKS; }
  constructor(m: ShipModel) {
    this.m = m; const c = m.c; this.w = new World({ title: '', seed: 7, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, Math.PI), depth: 4000, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: c.speed * 0.9 }] });
  }
  /** Send up the next flight once the last is down. */
  private order() {
    const w = this.w, s = w.ships[0]; if (w.flights.length) { const f = w.flights[0]; if (f.left === 0 && this.up < 0 && f.phase !== 'home') this.up = w.t; if (this.up >= 0 && w.t - this.up > 25) { for (const q of w.flights) recall(w, q); this.up = -1; } return; }
    const t = s.air.filter((g) => g.ready > 0); if (!t.length) return; const g = t[this.turn++ % t.length], p = PLANES[g.type], l = p.loads.find((q) => q.role === 'cap') ?? p.loads[0]; this.up = -1;
    if (!launch(w, s, g.type, l.id, p.kind === 'helo' ? 1 : 3, { x: s.x + 5000, y: s.y + 4000 })) for (const f of w.flights) f.prep = 4;
  }
  step(dt: number) {
    const w = this.w, s = w.ships[0]; this.acc = Math.min(this.acc + dt * 2, 0.6); while (this.acc >= DT) { this.acc -= DT; w.over = -1; w.step(); w.events.length = 0; s.fuel = Math.max(s.fuel, 1); if (w.tick % 10 === 0) this.order(); }
    if (s.deck) this.m.deck?.pose(s.deck, dt); const seen = new Set<number>(), ch = Math.cos(s.hdg), sh = Math.sin(s.hdg), floor = (s.deck?.spec.z ?? 10) + 2.4;
    for (const p of w.planes) {
      const dx = p.x - s.x, dy = p.y - s.y; if (p.dead || Math.hypot(dx, dy) > 900) continue; seen.add(p.uid); let v = this.pool.get(p.uid);
      if (!v) { const id = p.type.id, get = (k: string, f: () => THREE.BufferGeometry) => { let q = this.geo.get(k); if (!q) this.geo.set(k, (q = f())); return q; }, g = new THREE.Group(), b = new THREE.Mesh(get(id, () => plane(id, 'flying').build()), this.mat); b.castShadow = true; g.add(b); let r: THREE.Mesh | null = null; if (p.type.kind === 'helo') { r = new THREE.Mesh(get('r' + id, () => rotor(id)!.build()), this.mat); r.position.x = rotorX(id); g.add(r); } this.root.add(g); this.pool.set(p.uid, (v = { g, r })); }
      v.g.position.set(dx * sh + dy * ch, -dx * ch + dy * sh, Math.max(p.z, floor)); v.g.rotation.set(0, 0, s.hdg - p.hdg); if (v.r) v.r.rotation.z += dt * 18;
    }
    for (const [k, v] of this.pool) if (!seen.has(k)) { this.root.remove(v.g); this.pool.delete(k); }
  }
  dispose() { for (const g of this.geo.values()) g.dispose(); this.mat.dispose(); }
}
