import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { carriesText } from '../sim/carry.ts';
import { madeUp } from '../sim/unbuilt.ts';
import { CARRIES } from '../sim/carries.ts';

test('the list of weapons by ship is up to date (node tools/carry.mjs)', () => { assert.ok(carriesText(Object.fromEntries(Object.entries(SHIPS).filter(([id]) => !madeUp(id)))).endsWith(CARRIES.replace(/\r/g, '') + '`;\n'), 'run node tools/carry.mjs'); });
