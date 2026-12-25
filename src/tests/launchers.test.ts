import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS, type Missile } from '../sim/weapons.ts';
import { mountModel } from '../render/mounts.ts';
import { boreOf } from '../render/mouths.ts';
import { hasBooster, missileGeo } from '../render/missile_shapes.ts';
import { approachOf, engineOf, surfaceReach } from '../sim/flightpath.ts';
import { cellOf, lidOf } from '../sim/cells.ts';
import { launchMissile } from '../sim/missiles.ts';

const used = new Set(Object.values(SHIPS).filter((c) => !c.maxDepth).flatMap((c) => c.mounts.map((m) => m.w)));
/** Two hostile ships and nothing else to disturb them, `gap` metres apart. */
const pair = (a: string, b: string, gap: number) => { const q = BRIEFS.find((q) => q.id === 'duel')!.make(3), w = new World({ ...q, ships: [{ ...q.ships[0], cls: a, x: 0, y: 0, hdg: 0, speed: 0 }, { ...q.ships[1], cls: b, x: gap, y: 0, hdg: 0, speed: 0 }] }); for (const s of w.ships) { s.ai = false; s.throttle = 0; s.bats.forEach((q) => (q.auto = false)); } return w; };
const path = (id: string, gap: number, each?: (w: World) => void) => { const w = pair('ticonderoga', 'liberty', gap), m = WEAPONS[id] as Missile, [a, b] = w.ships; launchMissile(w, a, m, a.x, a.y, m.alt > 1000 ? m.alt : 20, Math.PI / 2, { x: b.x, y: b.y, id: b.id }, false, m.speed); const o: [number, number][] = []; for (let i = 0; i < 6000 && w.missiles.length; i++) { each?.(w); w.step(); w.events.length = 0; const q = w.missiles[0]; if (q) o.push([Math.hypot(b.x - q.x, b.y - q.y), q.z]); } return { o, w }; };

test('missiles and torpedoes leave from the tubes that are drawn, not from the middle', () => {
  for (const id of used) { const w = WEAPONS[id]; if ((w.kind !== 'msl' && w.kind !== 'torp') || (w.kind === 'msl' && w.launcher === 'vls') || w.tubes < 2) continue; const m = mountModel(id, 'USA'); if (!m.barrel && !m.base.p.length) continue;
    const at = new Set<string>(); for (let k = 0; k < w.tubes; k++) { const b = boreOf(m, w, k, 0); assert.ok([b.x, b.y, b.z, b.up].every(Number.isFinite), id); at.add(`${b.y.toFixed(2)},${b.z.toFixed(2)}`); } if (/^(it533q|us18tt|fr45d|subroc|sealance|ssn3s)$/.test(id)) continue; /* drawn as one outlet */ assert.ok(at.size > 1, `${id}: ${w.tubes} tubes, all rounds from one place`); }
});
test('every cell gets its turn, and four Evolved Sea Sparrows share one', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((k) => lidOf('essm', k)), [0, 0, 0, 0, 1]); assert.equal(new Set([0, 1, 2, 3].map((k) => cellOf('essm', k).join())).size, 4); assert.notEqual(lidOf('sm2c', 0), lidOf('sm2c', 1));
});
test('what falls away and what flies on make up the whole missile', () => {
  for (const id of ['tasm', 'harpoon', 'terrier', 'sm6', 'ssn2', 'asroc', 'uran']) { assert.ok(hasBooster(id) || id === 'asroc', id); if (!hasBooster(id)) continue; const n = (s: 'boost' | 'cruise' | 'booster') => missileGeo(id, s).p.length; assert.ok(n('booster') > 0 && n('cruise') > 0 && n('booster') < n('boost'), id); }
  assert.equal(engineOf('tasm61'), 'jet'); assert.equal(engineOf('exocet'), 'rocket');
});
test('each anti-ship missile comes in its own way', () => {
  const near = (o: [number, number][], r: number) => o.reduce((a, q) => (Math.abs(q[0] - r) < Math.abs(a[0] - r) ? q : a))[1];
  const sk = path('exocet', 30000).o; assert.ok(near(sk, 8000) < 15 && near(sk, 1500) < 8, 'Exocet skims'); const pop = path('harpoon', 40000).o; assert.ok(near(pop, 8000) < 35 && Math.max(...pop.filter((q) => q[0] < 3500).map((q) => q[1])) > 200, 'Harpoon climbs close in'); assert.ok(pop.at(-1)![1] < 90, `and dives on the ship: ${pop.at(-1)}`);
  const hi = path('oniks', 150000).o; assert.ok(near(hi, 90000) > 8000 && near(hi, 5000) < 60, `high, then low: ${near(hi, 90000)} ${near(hi, 5000)}`); const dv = path('kh22', 200000).o; assert.ok(near(dv, 40000) > 10000 && near(dv, 12000) > 4000, 'Kh-22 stays high until the dive'); assert.ok(dv.at(-1)![1] < 700, `and ends at the ship: ${dv.at(-1)}`);
  for (const w of Object.values(WEAPONS)) if (w.kind === 'msl') assert.ok(approachOf(w));
});
test('an anti-radiation missile needs a radar that is switched on', () => {
  let hit = 0, miss = 0; for (const off of [false, true]) { const w = pair('ticonderoga', 'ticonderoga', 40000), [a, b] = w.ships, m = WEAPONS.agm88 as Missile; if (off) b.radarOn = false; const h = b.hp; launchMissile(w, a, m, a.x, a.y, 6000, Math.PI / 2, { x: b.x, y: b.y, id: b.id }, false, m.speed); for (let i = 0; i < 3000 && w.missiles.length; i++) { w.step(); w.events.length = 0; } if (off) miss = h - b.hp; else hit = h - b.hp; } assert.ok(hit > 0, 'hits a ship that radiates'); assert.equal(miss, 0, 'and finds nothing on a silent one');
});
test('Standard missiles can be sent at a ship in sight, Aster cannot', () => {
  assert.ok(surfaceReach(WEAPONS.sm2c as Missile) > 20000 && surfaceReach(WEAPONS.sm6 as Missile) > 200000 && !surfaceReach(WEAPONS.aster15 as Missile));
  const w = pair('arleighburke', 'liberty', 15000), [a, b] = w.ships; for (let i = 0; i < 300; i++) { w.step(); w.events.length = 0; } const bi = a.cls.batteries.findIndex((d) => (WEAPONS[a.cls.mounts[d.mounts[0]].w] as Missile).launcher === 'vls' && surfaceReach(WEAPONS[a.cls.mounts[d.mounts[0]].w] as Missile) > 0), q = a.bats[bi], h = b.hp; q.airId = -1; q.targetId = b.id; q.salvo = 2; let lid = 0, early = false; const n = a.shots;
  for (let i = 0; i < 900; i++) { w.step(); w.events.length = 0; if (a.shots === n) lid = Math.max(lid, ...a.cls.batteries[bi].mounts.map((k) => a.mounts[k].open)); else if (lid < 0.8) early = true; } assert.ok(a.shots > n, 'fired'); assert.ok(!early, 'the lid was open first'); assert.ok(b.hp < h, 'and hit');
});
