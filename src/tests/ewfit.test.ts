import test from 'node:test'; import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
test('missile-age warships have something against missiles, and nobody before them does by default', () => {
  for (const id of ['kongo', 'sejong', 'gleygues', 'kunming', 'nimitz']) { const c = SHIPS[id]; assert.ok(c.ecm! > 0.3 && c.chaff! >= 16, id); }
  assert.equal(SHIPS.saar3.ecm, 0.6, 'a value given in the plan wins'); assert.equal(SHIPS.kirov.ecm, 0.42, 'and one given by hand');
  for (const id of ['yamato', 'fletcher', 'komar', 'hamilton67']) assert.equal(SHIPS[id].ecm, undefined, id);
});
