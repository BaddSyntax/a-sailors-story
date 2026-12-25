import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { World } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { PLANES } from '../sim/planedefs.ts';
import { buildHull } from '../render/hulls.ts';
import { fixedMount } from '../render/shipmodel.ts';
import { ENTRIES, matches } from '../ui/filters.ts';

test('Seahawks lay sonobuoys, never dip, and the field hears the boat', () => {
  const q = BRIEFS.find((b) => b.id === 'seahawk')!.make(1); for (const s of q.ships) s.ai = true; const w = new World(q); let dropped = 0, heard = false;
  for (let i = 0; i < 20000 && !heard; i++) { w.step(); dropped += w.events.filter((e) => e.k === 'buoy').length; w.events.length = 0; heard = w.buoys.some((b) => !!b.heard); for (const p of w.planes) { assert.ok(!(p.type.id === 'sh60' && p.dip)); assert.ok(p.buoys >= 0); } }
  assert.ok(dropped >= 4, `${dropped} dropped`); assert.ok(heard, 'a buoy heard the submarine');
});

test('helicopters carry the sonar gear the real ones did', () => {
  for (const id of ['sh60', 'sh2', 's3', 'p3']) assert.ok(PLANES[id].buoys && !PLANES[id].dips, id); for (const id of ['sh3', 'seaking', 'ka27', 'lynx']) assert.ok(PLANES[id].dips, id);
});

test('launch cells and deck canisters are fixed, guns and launch arms train', () => {
  for (const w of ['ssn19', 'san6', 'tasm', 'harpoon', 'sm2vls']) assert.ok(fixedMount(w), w); for (const w of ['us16_50', 'phalanx', 'san4']) assert.ok(!fixedMount(w), w);
});

test('ships with a turning search radar have an aerial that turns', () => {
  const flat = new Set(['zumwalt']); let n = 0; for (const c of Object.values(SHIPS)) if (c.year >= 1950 && c.year < 1992 && !c.maxDepth && c.radar.length && c.L > 100 && !flat.has(c.id)) { n++; assert.ok(buildHull(c).spins.some((s) => s.kind === 'search') || c.id === 'arleighburke', c.id); } assert.ok(n > 15);
});

test('encyclopedia filters narrow the list and reach everything', () => {
  const all = { kind: '', era: '', nation: '', type: '', q: '' }; const story = matches({ ...all, more: { fate: 'Fiction' } }); assert.ok(story.length >= 2); assert.equal(matches(all).length, ENTRIES.length - story.length); assert.equal(ENTRIES.filter((e) => e.kind === 'Ships' || e.kind === 'Aircraft').length, Object.keys(SHIPS).length + Object.keys(PLANES).length);
  assert.ok(matches({ ...all, kind: 'Ships', q: 'kirov' }).some((e) => e.id === 'kirov')); const subs = matches({ ...all, kind: 'Ships', nation: 'USSR', type: 'Submarine' }); assert.ok(subs.length > 3 && subs.every((e) => !!SHIPS[e.id].maxDepth));
});
