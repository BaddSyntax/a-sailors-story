import test from 'node:test';
import assert from 'node:assert/strict';
import { GEARS } from '../sim/gear.ts';
import { SHIPS } from '../sim/ships.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { launchMissile } from '../sim/missiles.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { Missile } from '../sim/weapons.ts';
import { gearModel } from '../render/gearkit.ts';
import { buildHull } from '../render/hulls.ts';
import { aimsOf, blindOf, clearOf, headOf, share, speedOf, usesOf } from '../render/directors.ts';
import type { Aim, Tracker } from '../render/directors.ts';

const world = (a: string, b: string) => new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, 0), depth: 3000, ships: [{ cls: a, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 0 }, { cls: b, side: 1, x: 9000, y: 0, hdg: 0, ai: false, speed: 0 }] });
const track = (c: string): Tracker[] => { const h = buildHull(SHIPS[c]); return h.spins.filter((s) => s.kind === 'track' && usesOf(s.gear ?? '').length).map((s) => ({ s, blind: blindOf(s, h.geo.p) })); };

test('every director serves something, turns at a sensible speed and keeps its parts when it tips', () => {
  let n = 0; for (const g of Object.values(GEARS)) {
    if (g.move !== 'track') continue; if (g.kind === 'director' && g.id !== 'sirius') assert.ok(usesOf(g.id).length, g.id); assert.ok(speedOf(g.id) > 0.1 && speedOf(g.id) < 1.5, g.id);
    const m = gearModel(g.id, 'USA'), h = headOf(g.id, m); if (!h) continue; n++; assert.equal(h.body.p.length + h.head.p.length, m.top!.p.length, g.id); assert.equal(h.head.p.length, h.head.n.length); assert.equal(h.head.p.length, h.head.k.length * 3);
  }
  assert.ok(n > 65, `${n} sets tip`);
});
test('directors spread over their targets, and each keeps to its own work', () => {
  const aims: Aim[] = [{ use: 'sam', brg: 0.3, elev: 0.4, key: 'a1', w: 'sm2vls' }, { use: 'sam', brg: 0.9, elev: 0.2, key: 'a2', w: 'sm2vls' }, { use: 'main', brg: 1.6, elev: 0, key: 's1' }];
  const got = share(track('arleighburke'), aims).filter((a) => a), keys = new Set(got.map((a) => a!.key)); assert.ok(keys.has('a1') && keys.has('a2'), [...keys].join());
  const ds = track('iowa'), out = share(ds, [{ use: 'main', brg: 1.5, elev: 0, key: 's1' }, { use: 'aa', brg: -1.5, elev: 0.6, key: 'a1' }]); ds.forEach((d, i) => { const g = d.s.gear!; if (g === 'mk38') assert.equal(out[i]?.key, 's1'); if (g === 'mk51') assert.ok(!out[i] || out[i]!.key === 'a1'); });
  assert.ok(out.some((a) => a?.key === 'a1') && out.some((a) => a?.key === 's1'));
});
test('a set does not look through its own ship', () => {
  for (const id of ['iowa', 'belknap', 'sovremennyy']) for (const d of track(id)) { const seen = d.blind!.filter((b) => !b).length; assert.ok(seen >= 10, `${id} ${d.s.gear} sees ${seen}`); const c = clearOf(d.blind, 2.9); assert.ok(share([d], [{ use: usesOf(d.s.gear!)[0], brg: c, elev: 0, key: 'x' }])[0], `${id} ${d.s.gear}`); }
});
test('the aims are the targets of guns and of missiles that still need guiding', () => {
  const w = world('perry', 'kashin'), s = w.ships[0]; w.contacts[0].set(1, { id: 1, x: 9000, y: 0, vx: 0, vy: 0, t: 0, live: true, err: 0 } as never); for (const b of s.bats) b.targetId = 1;
  const a = aimsOf(w, s); assert.ok(a.some((q) => (q.use === 'main' || q.use === 'sec' || q.use === 'ssm') && Math.abs(q.brg - Math.PI / 2) < 0.01), JSON.stringify(a));
  const foe = launchMissile(w, w.ships[1], WEAPONS.harpoon as Missile, 0, 60000, 100, 3, { x: 0, y: 0, id: 0 }), sm = launchMissile(w, s, WEAPONS.sm1mr as Missile, 0, 0, 10, 0, { x: 0, y: 60000, id: foe.uid, air: true }); const lit = () => aimsOf(w, s).find((q) => q.use === 'sam');
  assert.ok(lit() && Math.abs(lit()!.brg) < 0.01); sm.w = WEAPONS.sm2vls as Missile; assert.ok(!lit(), 'SM-2 needs no light yet'); sm.y = 55000; assert.ok(lit(), 'but does at the end'); sm.dead = true; assert.ok(!lit());
});
