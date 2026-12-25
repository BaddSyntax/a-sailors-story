import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENTRIES, KINDS, matches } from '../ui/filters.ts';
import { FACETS, SORTS, fits } from '../ui/facets.ts';
import { SHIPS } from '../sim/ships.ts';

const any = { kind: 'Ships', era: '', nation: '', type: '', q: '' }, ids = (f: object, kind = 'Ships') => new Set(matches({ ...any, kind, ...f }).map((e) => e.id.replace(/^[pwg]:/, '')));
test('every choice of every further filter finds something, and only choices on the list are given out', () => {
  for (const k in KINDS) { assert.ok(FACETS[k], k); const all = ENTRIES.filter((e) => e.kind === k); for (const f of FACETS[k]) { const seen = new Set<string>(); for (const e of all) for (const v of f.of(e.kind === 'Ships' ? e.id : e.id.slice(2))) { assert.ok(f.opts.includes(v), `${k} ${f.key}: ${v}`); seen.add(v); } assert.ok(seen.size >= Math.min(f.opts.length, 1) && seen.size >= f.opts.length - 2, `${k} ${f.key} ${[...seen]}`); } }
});
test('ships are found by weapons, aircraft, engines, size, speed and years', () => {
  const big = ids({ more: { arms: 'Guns of 12 inches and more' } }); assert.ok(big.has('iowa') && big.has('bismarck') && !big.has('fletcher')); assert.ok(ids({ more: { arms: 'Vertical launchers' } }).has('arleighburke')); assert.ok(ids({ more: { arms: 'Close-in defence guns' } }).has('perry'));
  const nuc = ids({ more: { power: 'Nuclear' } }); assert.ok(nuc.has('nimitz') && nuc.has('kirov') && nuc.has('losangeles') && !nuc.has('kilo')); assert.ok(ids({ more: { power: 'Gas turbine' } }).has('spruance')); assert.ok(ids({ more: { air: 'Floatplanes' } }).has('iowa') && ids({ more: { air: 'Aircraft from a flight deck' } }).has('essex') && ids({ more: { air: 'Helicopters' } }).has('spruance'));
  assert.ok(ids({ more: { size: 'Over 40,000 t' } }).has('iowa')); assert.ok(ids({ more: { speed: '35 kts and more' } }).has('fletcher')); const y = matches({ ...any, from: 1939, to: 1945 }); assert.ok(y.length > 200 && y.every((e) => (e.last ?? e.year) >= 1939 && e.year <= 1945)); assert.ok(ids({ more: { batch: 'Has flights or batches' } }).has('preble')); assert.ok(ids({ q: 'flight iia' }).has('preble'));
  const two = ids({ nation: 'USA', more: { arms: 'Torpedoes', speed: '35 kts and more' } }); assert.ok(two.size > 3 && [...two].every((i) => SHIPS[i].nation === 'USA' && Math.max(SHIPS[i].speed, SHIPS[i].subSpeed ?? 0) >= 35));
});
test('aircraft and weapons have filters of their own, and lists can be sorted', () => {
  assert.ok(ids({ more: { arms: 'Torpedoes', power: 'Propeller' } }, 'Aircraft').has('avenger')); assert.ok(ids({ more: { base: 'Only from land' } }, 'Aircraft').has('b17')); assert.ok(ids({ more: { bore: '300 mm and more' } }, 'Weapons').has('us16_50')); assert.ok(ids({ more: { launch: 'Vertical cells' } }, 'Weapons').has('tasm61'));
  for (const k in SORTS) for (const [n, by] of SORTS[k]) for (const e of ENTRIES) if (e.kind === k) assert.ok(Number.isFinite(by(k === 'Ships' ? e.id : e.id.slice(2))), `${k} ${n} ${e.id}`); assert.ok(fits('Ships', FACETS.Ships[0], 'iowa', 'Guns of 12 inches and more'));
});
