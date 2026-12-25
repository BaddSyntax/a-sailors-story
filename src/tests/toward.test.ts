import test from 'node:test';
import assert from 'node:assert/strict';
import { toward } from '../ui/toward.ts';

test('a machine that changes its shape reaches every shape it is sent to', () => {
  for (const from of [0, 1, 2]) for (const to of [0, 1, 2]) { let at = from; for (let i = 0; i < 60; i++) at = toward(at, to, 0.05); assert.equal(at, to, `${from} to ${to}`); }
});
