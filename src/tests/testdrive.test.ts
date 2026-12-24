import test from 'node:test';
import assert from 'node:assert/strict';
import { testDrive } from '../sim/testdrive.ts';
import { World } from '../sim/world.ts';
import { SHIPS } from '../sim/ships.ts';

test('every ship can be taken for a test drive among a dozen targets, submarines too', () => {
  for (const id of Object.keys(SHIPS)) {
    const s = testDrive(id, 7), t = s.ships.slice(1); assert.ok(t.length >= 12, `${id}: ${t.length} targets`); assert.ok(new Set(t.map((q) => SHIPS[q.cls].type)).size >= 4, `${id}: too much alike`);
    if (SHIPS[id].year >= 1914) assert.ok(t.filter((q) => SHIPS[q.cls].type === 'SS').length >= 2, `${id}: submarines`);
    for (const a of s.ships) for (const b of s.ships) if (a !== b) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > (SHIPS[a.cls].L + SHIPS[b.cls].L) / 2 + 100, `${id}: ${a.cls} on top of ${b.cls}`);
  }
});
test('targets lie still, never shoot, send up no aircraft and fire no chaff', () => {
  for (const id of ['bunkerhill', 'fletcher', 'nimitz', 'iowa']) {
    const w = new World(testDrive(id, 11)), at = w.ships.map((s) => [s.x, s.y]), me = w.ships[0]; me.throttle = 0;
    me.bats.forEach((b) => (b.auto = true)); // she fires at whatever she can reach
    for (let i = 0; i < 9000 && w.over < 0; i++) w.step();
    for (const s of w.ships.slice(1)) { assert.ok(Math.hypot(s.x - at[s.id][0], s.y - at[s.id][1]) < 60, `${id}: ${s.name} moved`); assert.equal(s.shots, 0, `${id}: ${s.name} fired`); assert.ok(s.chaffT < 0, `${id}: ${s.name} fired chaff`); }
    assert.equal(w.planes.filter((p) => p.side === 1).length, 0); assert.equal(w.missiles.filter((m) => m.side === 1).length, 0); assert.equal(me.hits + me.hp > 0 && me.hp === me.maxHp, true, `${id}: hurt`);
    assert.ok(id === 'nimitz' || me.shots > 0, `${id} found nothing to shoot at`);
  }
});
