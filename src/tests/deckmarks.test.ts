import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { DECKS } from '../sim/deck.ts';
import { SHEDS } from '../sim/sheds.ts';
import { loose } from './markcheck.ts';

/** White things that are not paint: rafts along the hull, lids of domes and aerials. */
const OTHER = new Set(['kiev', 'udaloy', 'sovremennyy', 'knox', 'roark', 'sachsen', 'dezeven']);
/* Landing circles and lines lie on the deck and end where it ends. */
test('no deck mark of an aviation ship hangs over the side', () => {
  const bad: string[] = []; for (const c of Object.values(SHIPS)) { if (!DECKS[c.id] && !SHEDS[c.id] && !/^(yacht|LSL|LST|LPD|LSD|LPH|LHA|LHD)/i.test(c.type)) continue; const l = OTHER.has(c.id) ? [] : loose(c); if (l.length) bad.push(`${c.id} ${l.length} at ${l[0].x.toFixed(1)} ${l[0].y.toFixed(1)} ${l[0].z.toFixed(1)}`); }
  assert.deepEqual(bad, []);
});
