import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bellFor, bells } from '../ui/helm.ts';
import { SHIPS } from '../sim/ships.ts';

test('every ship gets engine orders from her top speed down to astern', () => { for (const c of Object.values(SHIPS)) for (const top of [c.speed, c.subSpeed ?? c.speed]) { const l = bells(c.nation, top), k = l.map((b) => b.kts); assert.equal(k[0], top, c.id); assert.ok(k.every((v, i) => !i || v < k[i - 1]), `${c.id}: ${k}`); assert.ok(k[k.length - 1] >= -0.351 * top); assert.equal(k.filter((v) => v === 0).length, 1); l.forEach((b, i) => assert.equal(bellFor(l, b.kts), i)); } });
test('a fast American ship: thirds of fifteen knots, then full and flank', () => { assert.deepEqual(bells('USA', 33).slice(0, 6).map((b) => [b.name, b.kts]), [['Ahead flank', 33], ['Ahead full', 24], ['Ahead standard', 15], ['Ahead two-thirds', 10], ['Ahead one-third', 5], ['All stop', 0]]); assert.equal(bells('Britain', 30)[2].name, 'Half ahead'); });
