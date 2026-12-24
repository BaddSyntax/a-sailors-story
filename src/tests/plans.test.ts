import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { PLANS } from '../sim/shipplan.ts';
import { SHIPS } from '../sim/ships.ts';
import { check } from './plancheck.ts';

test('ships built from plans stand up to inspection', () => {
  const wrong: string[] = []; let bytes = 0, n = 0;
  for (const id of Object.keys(PLANS)) { assert.ok(SHIPS[id], id); const r = check(id); n++; bytes += r.bytes; for (const f of r.faults) if (f.hard) wrong.push(`${id}: ${f.what}`); if (r.bytes > 2400) wrong.push(`${id}: plan is ${r.bytes} characters long`); }
  assert.deepEqual(wrong, []); assert.ok(bytes / n < 1700, `plans average ${Math.round(bytes / n)} characters`);
});
test('plans cost next to nothing until a ship is looked at', async () => {
  const { shipOf } = await import('../sim/shipplan.ts'), p = Object.values(PLANS)[0], t = performance.now(); for (let i = 0; i < 1000; i++) shipOf({ ...p, id: 'speed' }); const ms = performance.now() - t; delete PLANS.speed; assert.ok(ms < 400, `1000 plans took ${ms.toFixed(0)} ms`);
});
test('no two planned ships share an id', () => {
  const dir = new URL('../sim/', import.meta.url), ids = readdirSync(dir).filter((f) => /^plans_.*\.ts$/.test(f)).flatMap((f) => [...readFileSync(new URL(f, dir), 'utf8').matchAll(/^ *(?:\{ )?id: '(\w+)'/gm)].map((m) => m[1]));
  assert.ok(ids.length > 800); assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
});
