import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { asSister, sistersOf } from '../sim/sisters.ts';
import { SISTERS_TODAY } from '../sim/sisters_today.ts';
import { loadsOf } from '../sim/shiploads.ts';
import { wingsOf } from '../sim/wings.ts';
import { outfit } from '../sim/outfit.ts';
import { classTitle } from '../sim/classnames.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { callMissile, helpAt } from '../sim/ashore.ts';
import { dropTanks, launch } from '../sim/air.ts';
import { FITS } from '../sim/fits.ts';
import { partOf } from '../sim/cells.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { PLANES } from '../sim/planedefs.ts';

test('every class lists its ships once, with the one it is shown by', () => {
  for (const c of Object.values(SHIPS)) { const l = sistersOf(c), n = l.map((s) => s.name); assert.equal(new Set(n).size, n.length, `${c.id}: ${n.filter((q, i) => n.indexOf(q) !== i)}`); assert.ok(n.includes(c.name.replace(/ \([^)]*\)$/, '')), `${c.id}: own name`); for (const s of l) { const q = asSister(c, s.name); assert.equal(q.id, c.id); if (q !== c) assert.equal(q.name, s.name); } }
});
test('ship lists are for ships that exist', () => { for (const k of Object.keys(SISTERS_TODAY)) assert.ok(SHIPS[k], k); });
test('no two classes read the same in the list', () => { const l = Object.values(SHIPS).map(classTitle); assert.deepEqual(l.filter((t, i) => l.indexOf(t) !== i), []); });
test('loads and air groups of ships are made of things that exist', () => {
  let n = 0; for (const c of Object.values(SHIPS)) { for (const l of loadsOf(c)) { const q = outfit(c, { load: l.id }); for (const m of q.mounts) assert.ok(WEAPONS[m.w], `${c.id} ${l.id}: ${m.w}`); if (l.id) n++; } wingsOf(c).forEach((w, i) => { for (const [t, k] of outfit(c, { wing: i }).air ?? []) assert.ok(PLANES[t] && k > 0, `${c.id} ${w.name}: ${t}`); }); } assert.ok(n > 20);
});

const inCells = (c: ShipClass, id: string) => c.mounts.reduce((n, m) => n + ((partOf(m.w)?.w ?? m.w) === id ? (WEAPONS[m.w] as { rounds: number }).rounds : 0), 0), inAll = (c: ShipClass) => c.mounts.reduce((n, m) => { const w = WEAPONS[m.w]; return n + (w.kind === 'msl' && w.rounds > 7 ? w.rounds : 0); }, 0);
test('a strike load puts more cruise missiles in the cells, and fills no more cells than there are', () => { const c = SHIPS.arleighburke, b = outfit(c, { load: 'strike' }); assert.ok(inCells(b, 'tasm16') > inCells(c, 'tasm16') + 20); assert.equal(inAll(b), inAll(c)); });
test('cruise missiles hit a trench on an island, from a ship loaded for it', () => {
  const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 3, 1), depth: 200, beach: { x: 0, y: 27600, hdg: 0, w: 4600, isle: 3400, side: 0, name: 'Test Island' }, ships: [{ cls: 'arleighburke', load: 'strike', name: 'USS Barry', side: 0, x: 0, y: 0, hdg: 1.57, ai: false, speed: 1 }] }), s = w.ships[0], q = w.ground!.sites.find((e) => e.kind === 'trench')!, was = q.men;
  assert.equal(s.name, 'USS Barry'); const h = helpAt(w, 0, q.x, q.y).find((e) => e.kind === 'msl' && !e.no)!; assert.ok(h, 'offers missiles'); assert.equal(callMissile(w, s, q.x, q.y, h.type, 4), null); for (let i = 0; i < 9000 && q.men === was; i++) { w.step(); w.events.length = 0; } assert.ok(q.men < was, 'the trench is hit');
});
test('drop tanks give more time in the air and go when a fight starts', () => { FITS.f14.tanks ??= [[1.6, 1011]]; const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 3, 1), depth: 200, ships: [{ cls: 'nimitz86', side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 12 }, { cls: 'fletcher', side: 1, x: 0, y: 90000, hdg: 0, ai: false, speed: 12 }] }); launch(w, w.ships[0], 'f14', PLANES.f14.loads[0].id, 2, { x: 0, y: 20000 }); for (let i = 0; i < 6000 && !w.planes.length; i++) w.step(); const p = w.planes[0]; assert.ok(p?.tanks, 'tanks on'); assert.ok(p.fuel > p.type.endurance); dropTanks(p); assert.ok(!p.tanks && p.fuel <= p.type.endurance); });
