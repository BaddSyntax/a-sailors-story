import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { watchBattle } from '../sim/scenarios.ts';
import { describe, spotOf, step, subjects, under } from '../ui/look.ts';

test('every unit of a watched battle can be stepped to, tapped and read', () => {
  const kinds = new Set<string>(); for (const seed of [1, 2, 3, 5, 8, 13, 21, 34]) {
    const w = new World(watchBattle(seed)); for (let i = 0; i < 9000; i++) { w.step(); w.events.length = 0; if (i % 1500 !== 1499) continue;
      const l = subjects(w); assert.ok(l.length); let at = l[0]; const seen = new Set<string>(); for (let k = 0; k < l.length; k++) { seen.add(at.k + at.id); at = step(w, at, 1); } assert.equal(seen.size, l.length); assert.deepEqual(at, l[0]); assert.deepEqual(step(w, step(w, at, 1), -1), at);
      const all = [...l, ...w.planes.filter((p) => !p.dead).map((p) => ({ k: 'plane' as const, id: p.uid })), ...w.missiles.filter((p) => !p.dead).map((p) => ({ k: 'msl' as const, id: p.uid }))];
      for (const q of all) { kinds.add(q.k); const s = spotOf(w, q)!; assert.ok(s && Number.isFinite(s.x + s.y + s.z + s.size) && s.size > 0, q.k); const [n, h] = describe(w, q); assert.ok(n && !/undefined|NaN|Infinity/.test(n + h), `${q.k} ${n}: ${h.match(/.{40}(undefined|NaN|Infinity).{20}/)?.[0]}`); assert.ok(under(w, 0, 0, (x, y) => ({ x: x - s.x, y: y - s.y, mpp: 1 })), n); }
    } }
  for (const k of ['ship', 'flight', 'plane', 'strip', 'site']) assert.ok(kinds.has(k), `no ${k} met: ${[...kinds]}`);
});
