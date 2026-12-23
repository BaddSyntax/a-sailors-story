import test from 'node:test';
import assert from 'node:assert/strict';
import { TRIALS, works } from './range.ts';
// A third of the firing range; the three files run side by side.
for (const [i, t] of TRIALS.entries()) if (i % 3 === 2) test(`${t.w} from ${t.ship} against ${t.target}`, () => assert.equal(works(t), 'ok'));
