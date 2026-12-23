import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';

/** Plays 15 minutes of every fourth scenario, starting at `k`, and checks that nothing goes off to infinity. Split over four files so they run side by side. */
export function sane(k: number) {
  for (const b of BRIEFS.filter((_, i) => i % 4 === k)) {
    const w = new World(b.make(3)); for (const s of w.ships) { s.ai = true; for (const q of s.bats) q.auto = true; }
    for (let i = 0; i < 9000; i++) { w.step(); w.events.length = 0; }
    for (const s of w.ships) assert.ok([s.x, s.y, s.hdg, s.spd, s.hp, s.depth, s.fuel, s.list].every(Number.isFinite), `${b.id} ${s.name}`);
  }
}
