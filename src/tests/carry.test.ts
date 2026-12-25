import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { carriesText } from '../sim/carry.ts';
import { CARRIES } from '../sim/carries.ts';

test('the list of weapons by ship is up to date (node tools/carry.mjs)', () => { assert.ok(carriesText(SHIPS).endsWith(CARRIES.replace(/\r/g, '') + '`;\n'), 'run node tools/carry.mjs'); });
