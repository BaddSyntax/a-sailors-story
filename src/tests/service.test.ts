import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { listed, service, serviceText } from '../sim/service.ts';
import { ENTRIES, matches } from '../ui/filters.ts';

const base = { kind: 'Ships', era: '', nation: '', type: '', q: '' }, ids = (o: object) => new Set(matches({ ...base, ...o }).map((e) => e.id));
test('years in commission belong to ships that exist and hold the year each is shown in', () => { assert.deepEqual(listed().filter((i) => !SHIPS[i]), []); assert.equal(new Set(listed()).size, listed().length); assert.deepEqual(Object.values(SHIPS).filter((c) => { const [a, b] = service(c); return a > c.year || b < c.year; }).map((c) => c.id), []); assert.equal(serviceText(SHIPS.hood), '1920 to 1941'); assert.equal(serviceText(SHIPS.virginia), '2004 to the present'); });
test('start and end year find what was in commission between them', () => { const y44 = ids({ from: 1944, to: 1944 }); for (const i of ['iowa', 'warspite', 'yamato', 'essex', 'tirpitz']) assert.ok(y44.has(i), i); for (const i of ['hood', 'bismarck', 'nautilus', 'akagi']) assert.ok(!y44.has(i), i); const now = ids({ from: 2024, nation: 'USA' }); for (const i of ['virginia', 'seawolf97', 'ohio_ssgn', 'ohio_d5', 'la_sanjuan', 'va_block3', 'jimmycarter', 'arleighburke']) assert.ok(now.has(i), i); assert.ok(!now.has('spruance')); });
test('hypothetical ships and aircraft can be picked alone or left out', () => { const h = ids({ more: { fate: 'Hypothetical only' } }), r = ids({ more: { fate: 'Real only' } }); const f = ids({ more: { fate: 'Fiction' } }); for (const i of f) assert.ok(!h.has(i) && !r.has(i) && !ids({}).has(i), i); assert.ok(!f.has('iowa') && !h.has('iowa') && r.has('iowa')); assert.equal(h.size + r.size + f.size, ENTRIES.filter((e) => e.kind === 'Ships').length); assert.ok(matches({ ...base, kind: 'Aircraft', more: { fate: 'Hypothetical only' } }).length > 3); });
