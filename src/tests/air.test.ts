import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';

test('escorted strikes get through to the enemy carriers', () => {
  const s = BRIEFS.find((b) => b.id === 'philsea')!.make(2); for (const q of s.ships) q.ai = true; const w = new World(s); let escorts = 0, attacked = false;
  while (w.t < 110 * 60 && !(escorts && attacked)) { w.step(); if (w.tick % 50 === 0) { escorts = Math.max(escorts, w.flights.filter((f) => f.escort !== undefined).length); attacked ||= w.ships.some((q) => q.air.length > 0 && q.hp < q.maxHp * 0.98); } }
  assert.ok(escorts > 0, 'strikes fly with escorts'); assert.ok(attacked, 'a carrier is hit');
});
