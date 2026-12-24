import test from 'node:test';
import assert from 'node:assert/strict';
import { FLAGS } from '../render/flags.ts';
import { ensign, paint, spread } from '../render/flagcloth.ts';
import { buildHull } from '../render/hulls.ts';
import { SHIPS } from '../sim/ships.ts';

test('every nation at sea has an ensign of her own', () => { for (const c of Object.values(SHIPS)) { assert.ok(FLAGS[c.nation], `${c.id}: ${c.nation}`); assert.ok(ensign(c.nation, c.year).length > 0); } });
test('the cloth is painted from edge to edge and differs between nations', () => {
  const seen = new Set<string>(); for (const [n, l] of Object.entries(FLAGS)) { const d = paint(l); let bare = 0; for (let i = 0; i < d.length; i += 4) { assert.equal(d[i + 3], 255); if (d[i] === 255 && d[i + 1] === 255 && d[i + 2] === 255) bare++; } assert.ok(bare < 140, `${n}: ${bare} bare points`); seen.add(d.join()); }
  assert.ok(seen.size > Object.keys(FLAGS).length * 0.85);
});
test('ensigns follow the time', () => { assert.notDeepEqual(ensign('Germany', 1941), ensign('Germany', 1995)); assert.deepEqual(ensign('USA', 1944), ensign('USA', 1990)); });
test('a flag hangs in a calm and stands out in a gale', () => { assert.equal(spread(0), 0); assert.ok(spread(3) < 0.4); assert.ok(spread(8) > spread(4)); assert.equal(spread(20), 1); });
test('ships carry their staffs and hand the cloth over', () => { for (const id of ['fletcher', 'iowa', 'bismarck', 'nimitz', 'gato']) { const h = buildHull(SHIPS[id]); assert.ok(h.flags.length > 0, id); for (const f of h.flags) assert.ok(f.z > 0 && Math.abs(f.x) < SHIPS[id].L * 0.6, id); } });
test('the cloth hangs beside its staff, on the island too', () => { for (const id of ['wasp7', 'lexington', 'kaga', 'essex43', 'alaska', 'montana']) { const h = buildHull(SHIPS[id]), p = h.geo.p; for (const f of h.flags) { let d = 99; for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i + 2] - f.z) < f.s * 1.5) d = Math.min(d, Math.hypot(p[i] - f.x, p[i + 1] - (f.y ?? 0))); assert.ok(d < 0.3, `${id}: flag ${d.toFixed(1)} m from anything`); } } });
