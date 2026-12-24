import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { BATCHES, batchOf, family } from '../sim/batches.ts';

test('flights and batches: the family is there, every version has its own name and says how it differs', () => {
  for (const id of Object.keys(BATCHES)) assert.ok(SHIPS[id], id); const seen = new Set<string>();
  for (const s of Object.values(SHIPS)) { const b = batchOf(s); if (!b) continue; const [f, n, d] = b; assert.ok(SHIPS[f], `${s.id}: no ship ${f}`); assert.equal(batchOf(SHIPS[f])?.[0], f, `${s.id}: ${f} is not the first of its family`); assert.ok(n && d.length > 12, s.id); assert.ok(!seen.has(f + '|' + n), `${s.id}: a second ${n}`); seen.add(f + '|' + n); assert.ok(family(s).length > 1, `${s.id} is alone`); assert.equal(family(s)[0].id, f); }
  assert.ok(seen.size > 30);
});
