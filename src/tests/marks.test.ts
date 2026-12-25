import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { PLANES } from '../sim/planedefs.ts';
import { DRESS, markOf, wearing } from '../render/airmarks.ts';
import { plane } from '../render/planes.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { callSupport, defaultSupport, flagOf } from '../sim/support.ts';
import { World } from '../sim/world.ts';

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
  assert.equal(wearing('sh3', 'USA', 'Estonia', 1990), 'sh3@none'); assert.equal(wearing('sh3', 'USA'), 'sh3'); assert.equal(wearing('ka27', 'USSR', 'Russia', 2000), 'ka27');
  DRESS.used = []; plane('sh3@none', 'flying'); assert.deepEqual([...new Set(DRESS.used)], ['none']); DRESS.used = []; plane('sh3', 'flying'); assert.ok(DRESS.used.every((q) => q === 'star') && DRESS.used.length > 0);
});
test('shore-based aircraft wear the marking of the country they fly for', () => {
  const us = SHIPS.nimitz, uk = Object.values(SHIPS).find((c) => c.nation === 'Britain' && c.year > 1975)!, nl = Object.values(SHIPS).find((c) => c.nation === 'Netherlands' && c.year > 1975)!, skin = (l: { nation: string; year: number }[], t: string) => { const f = flagOf(l, t)!; return wearing(t, PLANES[t].nation, f.nation, f.year); };
  assert.equal(skin([nl], 'p3'), 'p3@dutch'); assert.equal(skin([nl, us], 'p3'), 'p3'); assert.equal(skin([uk, us], 'b52'), 'b52'); assert.equal(skin([uk], 'p8'), 'p8@raflow');
  const w = new World(BRIEFS.find((q) => q.id === 'reforger')!.make(1)), g = w.support.find((q) => q.type === 'p3')!, s = w.ships.find((q) => q.side === g.side)!; assert.ok(g.flag); assert.equal(callSupport(w, s, 'p3', 'asw', 1, { x: 20000, y: 0 }), null); assert.deepEqual(w.planes[w.planes.length - 1].flight.flag, g.flag);
  // every type a navy can usually count on has something to wear and can be built
  const seen = new Set<string>(); for (const c of Object.values(SHIPS)) for (const [t] of defaultSupport(c.nation, c.year)) { const f = flagOf([c], t)!, k = wearing(t, PLANES[t].nation, f.nation, f.year); if (k === t || seen.has(k)) continue; seen.add(k); const m = markOf(f.nation, f.year); assert.notEqual(m, 'none', `${c.id}: ${t}`); DRESS.used = []; const p = plane(k, 'flying'); assert.deepEqual([...new Set(DRESS.used)], [m], k); assert.ok(p.p.every((v) => Number.isFinite(v)), k); }
  assert.ok(seen.size > 8, `${[...seen]}`); assert.equal(DRESS.as, null);
});
