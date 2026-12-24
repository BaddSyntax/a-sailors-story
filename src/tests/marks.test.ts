import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { PLANES } from '../sim/planedefs.ts';
import { DRESS, markOf, wearing } from '../render/airmarks.ts';
import { plane } from '../render/planes.ts';

const same = (a: string, b: string) => a === b || (a === 'Russia' && b === 'USSR') || (a === 'USSR' && b === 'Russia');
test('aircraft aboard a ship wear the marking of its navy', () => {
  const seen = new Set<string>(); let away = 0;
  for (const c of Object.values(SHIPS)) for (const [t] of c.air ?? []) {
    const own = same(PLANES[t].nation, c.nation), skin = wearing(t, PLANES[t].nation, c.nation, c.year); assert.equal(skin, own ? t : `${t}@${markOf(c.nation, c.year)}`, `${c.id}: ${t}`);
    if (own) continue; away++; const m = markOf(c.nation, c.year); assert.notEqual(m, 'none', `${c.id}: no marking for ${c.nation}`);
    for (const st of ['flying', 'folded'] as const) { if (seen.has(skin + st)) continue; seen.add(skin + st); DRESS.used = []; const g = plane(skin, st); assert.ok(DRESS.used.length > 0 || st === 'folded', `${skin} ${st} has no marking`); assert.deepEqual([...new Set(DRESS.used)].filter((q) => q !== m), [], `${skin} ${st}`); assert.ok(g.p.every((v) => Number.isFinite(v))); }
  }
  assert.ok(away > 60, `${away}`); assert.equal(DRESS.as, null);
});
test('a nation without a marking of its own gets none, and types at home stay as they are', () => {
  assert.equal(wearing('sh3', 'USA', 'Chile', 1990), 'sh3@none'); assert.equal(wearing('sh3', 'USA'), 'sh3'); assert.equal(wearing('ka27', 'USSR', 'Russia', 2000), 'ka27');
  DRESS.used = []; plane('sh3@none', 'flying'); assert.deepEqual([...new Set(DRESS.used)], ['none']); DRESS.used = []; plane('sh3', 'flying'); assert.ok(DRESS.used.every((q) => q === 'star') && DRESS.used.length > 0);
});
