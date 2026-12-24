import test from 'node:test';
import assert from 'node:assert/strict';
import { seated } from './fitcheck.ts';

test('mounts stand on something and are not sunk into the ship, half 1', () => assert.deepEqual(seated(0), []));
