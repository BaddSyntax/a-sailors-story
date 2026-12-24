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
const far = (w: World, a: number, b: number) => Math.hypot(w.ships[a].x - w.ships[b].x, w.ships[a].y - w.ships[b].y);
const near = (w: World, sub = false) => w.ships.slice(1).filter((s) => !s.sunk && !s.out && (s.cls.type === 'SS') === sub).sort((a, b) => far(w, 0, a.id) - far(w, 0, b.id))[0];
test('she starts stopped, and the targets lie still and never fire at her', () => {
  for (const id of ['bunkerhill', 'fletcher', 'nimitz', 'iowa']) {
    const w = new World(testDrive(id, 11)), at = w.ships.map((s) => [s.x, s.y]), me = w.ships[0]; assert.equal(me.spd, 0); assert.equal(me.throttle, 0);
    me.bats.forEach((b) => (b.auto = true));
    for (let i = 0; i < 9000 && w.over < 0; i++) { if (i % 50 === 0) { const t = w.ships[me.targetId]; if (!t || t.sunk || t.out) me.targetId = near(w)?.id ?? -1; } w.step(); assert.ok(!w.shells.some((q) => w.ships[q.from].side === 1), `${id}: shot at`); assert.ok(!w.missiles.some((m) => m.side === 1 && !m.air), `${id}: missile sent at her`); }
    for (const s of w.ships.slice(1)) assert.ok(Math.hypot(s.x - at[s.id][0], s.y - at[s.id][1]) < 60, `${id}: ${s.name} moved`);
    assert.ok(w.planes.filter((p) => p.side === 1).every((p) => p.flight.drone), `${id}: a target sent up an aircraft`); assert.equal(me.hp, me.maxHp, `${id}: hurt`);
    if (id !== 'nimitz') { assert.ok(me.shots > 0, `${id} fired nothing`); const all = [...me.foes.values()].reduce((a, q) => a + q.fired, 0); assert.ok(all > 0); assert.ok(w.strikes.some((k) => k.by === 0), `${id} hit nothing in fifteen minutes`); }
  }
});
test('on automatic, only the chosen target is engaged, and nothing at all without one', () => {
  const w = new World(testDrive('iowa', 3)), me = w.ships[0], t = near(w); me.bats.forEach((b) => (b.auto = true)); me.targetId = -1;
  for (let i = 0; i < 600; i++) w.step(); assert.equal(me.shots, 0, 'fired without a target'); assert.equal(w.planes.length, w.flights.reduce((a, f) => a + f.size, 0), 'shot at an aircraft nobody chose');
  me.targetId = t.id; for (let i = 0; i < 1500; i++) w.step(); assert.ok(me.shots > 0); assert.deepEqual([...me.foes.keys()].filter((k) => me.foes.get(k)!.fired), [t.id]);
  const seen = [...w.airTracks[0].keys()].map((u) => w.planes.find((p) => p.uid === u)!).filter(Boolean).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0]; me.targetId = -1; me.airPick = seen.uid; const flew = w.planes.length; let shot = false;
  for (let i = 0; i < 4000 && !shot; i++) { w.step(); shot = w.tracers.length > 0; } assert.ok(shot, 'the chosen aircraft was left alone'); void flew;
});
test('targets defend themselves against missiles', () => {
  let stopped = 0, chaff = 0; for (const seed of [1, 2, 3]) { const w = new World(testDrive('bunkerhill', seed)), me = w.ships[0]; w.ships.slice(1).forEach((s) => { if (s.cls.type === 'CG' || s.cls.type === 'DD') { me.targetId = s.id; } });
    const t = w.ships[me.targetId]; me.x = t.x + 20000; me.y = t.y; me.bats.forEach((b) => (b.auto = true)); for (let i = 0; i < 3000; i++) w.step(); stopped += w.ships.slice(1).reduce((a, s) => a + s.airKills, 0); chaff += w.ships.slice(1).filter((s) => s.chaffT > 0).length; }
  assert.ok(chaff > 0, 'nobody fired chaff'); assert.ok(stopped > 0, 'no missile was ever shot down');
});
test('every ship since the 1920s has aircraft to practise on, and they keep circling', () => {
  for (const id of Object.keys(SHIPS)) if (SHIPS[id].year >= 1925) assert.ok(testDrive(id, 5).drones!.length >= 2, `${id}: ${testDrive(id, 5).drones!.length} kinds of aircraft`);
  const w = new World(testDrive('fletcher', 5)), n = w.planes.length; for (let i = 0; i < 12000; i++) w.step(); assert.equal(w.planes.length, n); for (const p of w.planes) { const d = p.flight.drone!; assert.ok(Math.hypot(p.x - d.x, p.y - d.y) < d.r * 2.2, `${p.type.name} strayed`); }
});
