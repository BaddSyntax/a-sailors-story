import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { PLANES } from '../sim/planedefs.ts';
import { GUESSED_AIR, WINGS } from '../sim/wings.ts';

test('every air group belongs to a ship with aircraft and is made of aircraft we have', () => {
  const bad: string[] = [];
  for (const [id, l] of Object.entries(WINGS)) { if (!SHIPS[id]?.air?.length) bad.push(`${id}: no such carrier`); const seen = new Set<string>(); for (const w of l) { const key = `${w.name} ${w.year}`; if (seen.has(key)) bad.push(`${id}: ${key} twice`); seen.add(key); if (!w.air.length) bad.push(`${id}: ${key} is empty`); for (const [t, n] of w.air) if (!PLANES[t] || !(n > 0)) bad.push(`${id}: ${key}: ${t} ${n}`); } }
  for (const id of GUESSED_AIR) if (!SHIPS[id]?.air?.length) bad.push(`${id}: guessed, but no carrier`);
  assert.deepEqual(bad, []);
});
