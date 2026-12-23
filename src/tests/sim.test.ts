import test from 'node:test';
import assert from 'node:assert/strict';
import { WEAPONS } from '../sim/weapons.ts';
import type { Gun } from '../sim/weapons.ts';
import { rangeTable, solve, penetration } from '../sim/ballistics.ts';
import { SHIPS, hullAt } from '../sim/ships.ts';
import { hullPoints, shellPoints, torpedoPoints } from '../sim/damage.ts';
import { World } from '../sim/world.ts';
import { BRIEFS, watchBattle } from '../sim/scenarios.ts';
import { buildHull } from '../render/hulls.ts';
import { mountModel } from '../render/mounts.ts';
import { sun, ambient } from '../sim/weather.ts';

test('every gun reaches its historical range', () => {
  for (const w of Object.values(WEAPONS)) if (w.kind === 'gun') {
    const t = rangeTable(w), max = t[t.length - 1].range;
    assert.ok(Math.abs(max - w.maxRange) / w.maxRange < 0.02, `${w.id}: ${max.toFixed(0)} vs ${w.maxRange}`);
  }
});
test('16"/50 behaves like the real gun', () => {
  const g = WEAPONS.us16_50 as Gun, s = solve(g, 27432)!; // 30,000 yd
  assert.ok(s.tof > 42 && s.tof < 58, `tof ${s.tof}`);
  assert.ok(s.v > 420 && s.v < 540, `v ${s.v}`);
  assert.ok(Math.abs(penetration(g, 762) - 829) < 40, `pen ${penetration(g, 762)}`);
});
test('all mounts sit on their ship', () => {
  for (const c of Object.values(SHIPS)) for (const m of c.mounts) assert.ok(Math.abs(m.y) <= Math.max(hullAt(c, m.x).hb + 0.6, c.deckBeam ?? 0), `${c.id} ${m.w} at ${m.x},${m.y} hb ${hullAt(c, m.x).hb.toFixed(1)}`);
});
test('sun is up at noon and down at midnight', () => { assert.ok(sun(12).alt > 0.8 && sun(0).alt < -0.5); assert.ok(ambient(0, 0, 1) < 0.1 && ambient(12, 0, 0) > 0.95); });
test('same seed gives the same battle', () => {
  const run = () => { const w = new World(watchBattle(7)); for (let i = 0; i < 4000; i++) w.step(); return w.ships.map((s) => [s.x, s.y, s.hp]).flat(); };
  assert.deepEqual(run(), run());
});
test('scenarios stay numerically sane', () => {
  for (const b of BRIEFS) {
    const w = new World(b.make(3)); for (const s of w.ships) { s.ai = true; for (const q of s.bats) q.auto = true; }
    for (let i = 0; i < 9000; i++) { w.step(); w.events.length = 0; }
    for (const s of w.ships) assert.ok([s.x, s.y, s.hdg, s.spd, s.hp, s.depth].every(Number.isFinite), `${b.id} ${s.name}`);
  }
});
test('a manual battery holds fire until ordered, then fires one salvo', () => {
  const w = new World(BRIEFS[0].make(1)), s = w.ships[0], e = w.ships[1]; e.ai = false; e.bats.forEach((b) => (b.auto = false)); e.x = 9000; e.y = 9000; s.bats[0].targetId = 1;
  for (let i = 0; i < 900; i++) w.step();
  assert.equal(s.shots, 0); w.fire(s, 0);
  for (let i = 0; i < 700; i++) w.step();
  assert.ok(s.shots > 0 && s.shots <= 9, `shots ${s.shots}`);
});
test('guns hold fire on a submerged submarine', () => {
  const w = new World(BRIEFS[2].make(1)), s = w.ships[0], u = w.ships[1]; u.ai = false; u.bats.forEach((b) => (b.auto = false)); u.x = 0; u.y = 1500; s.bats.forEach((b) => { b.auto = false; b.targetId = 1; b.salvo = 1; });
  for (let i = 0; i < 300; i++) w.step();
  assert.equal(s.shots, 0); assert.equal(w.torps.length, 0);
});
test('every ship builds a clean model and every weapon has one', () => {
  for (const c of Object.values(SHIPS)) {
    const h = buildHull(c); assert.ok(h.geo.p.length > 9000, c.id); assert.ok(h.geo.p.every(Number.isFinite), `${c.id} geometry`); assert.equal(h.geo.p.length / 3, h.geo.k.length);
    for (const m of c.mounts) if (m.z > 0) assert.ok(mountModel(m.w, h.paint).base.p.length > 0, `${c.id}: no model for ${m.w}`);
  }
});
test('escorted strikes get through to the enemy carriers', () => {
  const s = BRIEFS.find((b) => b.id === 'philsea')!.make(2); for (const q of s.ships) q.ai = true; const w = new World(s); let escorts = 0, attacked = false;
  while (w.t < 110 * 60 && !(escorts && attacked)) { w.step(); if (w.tick % 50 === 0) { escorts = Math.max(escorts, w.flights.filter((f) => f.escort !== undefined).length); attacked ||= w.ships.some((q) => q.air.length > 0 && q.hp < q.maxHp * 0.98); } }
  assert.ok(escorts > 0, 'strikes fly with escorts'); assert.ok(attacked, 'a carrier is hit');
});
test('damage scale: hits needed to wreck a ship', () => {
  const dd = hullPoints(2050) / shellPoints(25, false).burst, bb = hullPoints(45000) / shellPoints(1225, true).burst, fish = torpedoPoints(374) / hullPoints(2050);
  assert.ok(dd > 11 && dd < 17, `5-inch hits on a destroyer ${dd}`); assert.ok(bb > 11 && bb < 17, `16-inch penetrations on a battleship ${bb}`); assert.ok(fish > 1, `one torpedo on a destroyer ${fish}`);
});
