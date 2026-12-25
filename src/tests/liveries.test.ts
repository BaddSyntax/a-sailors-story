import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLANES } from '../sim/planedefs.ts';
import { DRESS } from '../render/airmarks.ts';
import { plane } from '../render/planes.ts';
import { flownAbroad, liveriesOf, liveryOf } from '../render/liveries.ts';

test('every livery is listed once and draws in its own marking', () => {
  let n = 0, k = 0; const seen = new Set<string>();
  for (const id of flownAbroad()) {
    const l = liveriesOf(id); assert.equal(l[0].key, ''); assert.equal(new Set(l.map((q) => q.key)).size, l.length, id); assert.equal(new Set(l.map((q) => q.name)).size, l.length, `${id}: two of one name`);
    for (const q of l.slice(1)) {
      n++; const v = liveryOf(id, q.key)!; assert.ok(v && q.name, `${id}@${q.key}`); if (seen.has(q.key) && k++ % 12) continue; seen.add(q.key); // one of each marking, and a twelfth of the rest
      const g = plane(`${id}@${q.key}`, 'flying'); assert.ok(DRESS.used.length > 0, `${id}@${q.key} has no marking`); assert.deepEqual([...new Set(DRESS.used)], [v.badge], `${id}@${q.key}`); assert.ok(g.p.every((x) => Number.isFinite(x)));
    }
  }
  assert.ok(n > 1500, `${n}`); assert.equal(DRESS.as, null); assert.equal(liveriesOf('f16').length > 15, true); assert.equal(liveriesOf('nosuch').length, 0); assert.ok(Object.keys(PLANES).every((id) => liveriesOf(id).length > 0));
});
