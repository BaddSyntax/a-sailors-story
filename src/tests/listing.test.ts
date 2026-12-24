import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { byName, hullNo, listName } from '../sim/listing.ts';

const all = Object.values(SHIPS);
test('ships are listed by name and year', () => { assert.equal(listName(SHIPS.iowa), 'USS Iowa (BB-61), 1944'); assert.match(listName(SHIPS.warspite), /^HMS Warspite, \d{4}$/); for (const c of all) assert.match(listName(c), /, \d{4}$/); });
test('American ships run by hull number, the rest by name', () => {
  const cv = all.filter((c) => /^CV/.test(hullNo(c) ?? '') && !/^CVE/.test(hullNo(c)!)).sort(byName).map((c) => +hullNo(c)!.split('-')[1]); assert.deepEqual(cv, [...cv].sort((a, b) => a - b)); assert.ok(cv.length > 15);
  const uk = all.filter((c) => c.nation === 'Britain').sort(byName).map((c) => c.name.replace(/^HMS /, '')); assert.ok(uk.indexOf('Ark Royal') < uk.indexOf('Hood') && uk.indexOf('Hood') < uk.indexOf('Warspite'));
});
test('American ships built since 1920 have their numbers', () => { const no = all.filter((c) => c.nation === 'USA' && c.year >= 1920 && /^USS /.test(c.name) && !hullNo(c) && !/\d/.test(c.name)); assert.deepEqual(no.map((c) => c.id), []); });
