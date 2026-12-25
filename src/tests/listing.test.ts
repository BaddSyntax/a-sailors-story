import { listed, shipFate } from '../sim/unbuilt.ts';
import { PLANES } from '../sim/planedefs.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { byName, hullNo, listName } from '../sim/listing.ts';

const all = Object.values(SHIPS);
test('ships are shown with the year first, and no two alike', () => { assert.equal(listName(SHIPS.iowa), '1944 USS Iowa (BB-61)'); assert.match(listName(SHIPS.warspite), /^\d{4} HMS Warspite$/); const seen = new Map<string, string>(); for (const c of all) { const n = listName(c); assert.match(n, /^\d{4} \S/); assert.ok(!seen.has(n), `${n}: ${seen.get(n)} and ${c.id}`); seen.set(n, c.id); } });
test('American ships run by hull number, the rest by name', () => {
  const cv = all.filter((c) => /^CV/.test(hullNo(c) ?? '') && !/^CVE/.test(hullNo(c)!)).sort(byName).map((c) => +hullNo(c)!.split('-')[1]); assert.deepEqual(cv, [...cv].sort((a, b) => a - b)); assert.ok(cv.length > 15);
  const uk = all.filter((c) => c.nation === 'Britain').sort(byName).map((c) => c.name.replace(/^HMS /, '')); assert.ok(uk.indexOf('Ark Royal') < uk.indexOf('Hood') && uk.indexOf('Hood') < uk.indexOf('Warspite'));
});
test('American ships built since 1920 have their numbers', () => { const no = all.filter((c) => c.nation === 'USA' && c.year >= 1920 && /^USS /.test(c.name) && !hullNo(c) && !/\d/.test(c.name)); assert.deepEqual(no.map((c) => c.id), []); });
test('units that never served are in the game and say so', () => {
  const l = listed(); for (const id of l.ships) { assert.ok(SHIPS[id], id); assert.match(listName(SHIPS[id]), /, (never built|never finished|prototype only|from fiction)$/); } for (const id of l.planes) assert.ok(PLANES[id], id); assert.equal(shipFate('iowa'), undefined);
});
