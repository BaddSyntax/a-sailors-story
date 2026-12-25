import { madeUp } from '../sim/unbuilt.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { ENTRIES, KINDS, matches } from '../ui/filters.ts';
import { ARMS, extent, figures, holes, infoOf, roundsOf, standOf } from '../ui/arms.ts';
import { gearNamed } from '../ui/ency.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { BOMBS, PLANES } from '../sim/planedefs.ts';
import { GEARS } from '../sim/gear.ts';
import { SHIPS } from '../sim/ships.ts';
import { CRAFT } from '../sim/landing.ts';
import { VEHICLES } from '../sim/vehicles.ts';

const none = { era: '', nation: '', type: '', q: '' };
test('every ship, aircraft, weapon and piece of gear has one entry, in a known section', () => {
  const ids = ENTRIES.map((e) => e.id); assert.equal(new Set(ids).size, ids.length, 'ids are unique'); const has = new Set(ids);
  for (const k in SHIPS) assert.ok(has.has(k), k); for (const k in PLANES) assert.ok(has.has('p:' + k), k); for (const k of [...Object.keys(WEAPONS), ...Object.keys(BOMBS)]) assert.ok(has.has('w:' + k), k); for (const k in GEARS) assert.ok(has.has('g:' + k), k); for (const k in CRAFT) assert.ok(has.has('c:' + k), k);
  assert.equal(ids.length, Object.keys(SHIPS).length + Object.keys(PLANES).length + Object.keys(WEAPONS).length + Object.keys(BOMBS).length + Object.keys(GEARS).length + Object.keys(CRAFT).length, 'no weapon and bomb share an id');
  for (const e of ENTRIES) assert.ok(KINDS[e.kind] && e.name && e.era && e.nation && e.type, e.id);
});
test('each entry is found by its own filters and by typing its name', () => {
  for (const e of ENTRIES) { const more = (e.kind === 'Vehicles' ? VEHICLES[e.id.slice(2)].fiction : madeUp(e.id.replace(/^p:/, ''), e.kind === 'Aircraft') && e.kind !== 'Weapons') ? { fate: 'Fiction' } : undefined, f = { kind: e.kind, era: e.era, nation: e.nation, type: e.type, q: '', more }; assert.ok(matches(f).includes(e), e.id); if (more) assert.ok(!matches({ ...none, kind: e.kind, q: e.name }).includes(e), `${e.id} shows without asking for fiction`); assert.ok(matches({ ...none, more, kind: e.kind, q: e.name }).includes(e), `${e.id}: search for ${e.name}`); }
  for (const k in KINDS) assert.ok(matches({ ...none, kind: k }).length, k);
});
test('every weapon page has something to show', () => {
  for (const id in ARMS) {
    const q = ARMS[id], r = roundsOf(id), m = standOf(id); assert.ok(r.length || (q.kind === 'gun' && q.beam), `${id} fires something`); assert.ok(r.length || m, id); assert.ok(infoOf(id).designation && figures(id).length > 2, id);
    for (const x of r) { assert.ok(x.name && x.mass > 0, id); const e = extent(x.model); for (let i = 0; i < 3; i++) assert.ok(Number.isFinite(e.a[i]) && e.b[i] - e.a[i] > 0.005 && e.b[i] - e.a[i] < 17, `${id}: ${x.name} is ${e.b[i] - e.a[i]} m`); }
    if (m) assert.ok(m.base.p.length > 0, id); if (q.kind === 'gun') { const h = holes(q); for (let i = 1; i < h.length; i++) assert.ok(h[i].deck > h[i - 1].deck, `${id}: plunging fire`); }
  }
});
test('sensors on the data sheets lead to the right set', () => {
  for (const [t, n, id] of [['SG surface search', 'USA', 'sg'], ['SPS-67 surface search', 'USA', 'sps67'], ['SPG-49 fire control', 'USA', 'spg49'], ['Type 22 surface search', 'Japan', 't22'], ['FuMO 23 Seetakt', 'Germany', 'fumo23'], ['Type 284 gunnery', 'Britain', 't284'], ['SQR-19 towed array', 'USA', 'sqr19']]) assert.equal(gearNamed(t, n)?.id, id, t);
});
