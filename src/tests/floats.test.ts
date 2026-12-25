import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { launch, recall } from '../sim/air.ts';
import { SHIPS } from '../sim/ships.ts';
import { PLANES } from '../sim/planedefs.ts';
import { GEAR } from '../sim/floatgear.ts';
import { SHEDS } from '../sim/sheds.ts';
import { specOf } from '../sim/deck.ts';
import { buildHull } from '../render/hulls.ts';

const alone = (cls: string, speed = 12) => new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 3, Math.PI), depth: 4000, ships: [{ cls, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed }] });
test('catapults and cranes in the rules stand where the hull models have them', () => {
  for (const c of Object.values(SHIPS)) {
    if (!c.air?.some(([t]) => PLANES[t].float)) continue; const h = buildHull(c), k = h.spins.filter((s) => s.kind === 'cat'), r = h.spins.filter((s) => s.kind === 'crane'), g = GEAR[c.id]; assert.ok(g, c.id); /* a ship without catapults has places on deck instead */ if (!g.wet || k.length) assert.equal(g.cats.filter((q) => q.on === undefined).length, k.length, c.id); assert.equal(g.cranes.length, r.length, c.id);
    k.forEach((s, i) => assert.ok(Math.hypot(s.x - g.cats[i].x, s.y - g.cats[i].y, s.z + 1.13 - g.cats[i].z) < 0.05, c.id)); r.forEach((s, i) => assert.ok(Math.hypot(s.x - g.cranes[i].x, s.y - g.cranes[i].y, s.z - g.cranes[i].z) < 0.05, c.id));
    for (const q of g.cats) if (q.on !== undefined) { const m = c.mounts[q.on]; assert.ok(Math.hypot(m.x - q.x, m.y - q.y) < 0.05 && q.z > m.z + 3, c.id + ' turret catapult'); assert.ok(h.spins.some((s) => s.kind === 'ride' && s.on === q.on), c.id + ' beam on the turret'); }
  }
});
test('floatplanes are shot off a trained catapult and hoisted back aboard', () => {
  for (const id of ['iowa', 'bismarck', 'grafspee', 'baltimore', 'scharnhorst', 'yamato', 'nagato', 'kirishima', 'atago', 'mogami', 'belfast', 'konigsberg', 'rodney', 'princewales', 'h44', 'hipper39', 'deutsch39']) {
    const w = alone(id), s = w.ships[0], f = s.floats!, had = s.air.reduce((a, g) => a + (PLANES[g.type].float ? g.ready : 0), 0); assert.ok(f, id); assert.equal(launch(w, s, s.air[0].type, 'scout', 1, { x: 6000, y: 6000 }), null, id);
    let up = 0, wet = 0, swung = 0, down = 0; for (let i = 0; i < 9000; i++) { w.over = -1; w.step(); for (const e of w.events) if (e.k === 'takeoff') up++; else if (e.k === 'landed') down++; w.events.length = 0; f.cats.forEach((c, k) => { swung = Math.max(swung, Math.abs(c.a - f.gear.cats[k].rot)); }); if (f.planes.some((p) => p.st === 'water' && p.z < 0)) wet++; if (w.flights[0]?.left === 0 && w.flights[0].phase !== 'home') recall(w, w.flights[0]); }
    assert.equal(up, 1, id); assert.equal(down, 1, id); assert.ok(wet > 10, id + ' water'); if (!['bismarck', 'belfast', 'princewales'].includes(id)) assert.ok(swung > (f.gear.cats[0].to ?? 1.15) * 0.65, id + ' swing'); assert.equal(f.planes.filter((p) => p.st === 'cat').length + Object.values(f.below).reduce((a, b) => a + b, 0), had, id); assert.ok(f.planes.every((p) => p.st === 'cat'), id);
  }
});
test('a catapult that lies along the ship swings outboard, clear of the superstructure, before it fires', () => {
  for (const c of Object.values(SHIPS)) {
    if (c.type === 'SS' || !c.air?.some(([t]) => PLANES[t].float) || !GEAR[c.id]?.cats.length) continue; const w = alone(c.id), s = w.ships[0], f = s.floats!, t = s.air.find((g) => PLANES[g.type].float)!; if (launch(w, s, t.type, PLANES[t.type].loads[0].id, 1, { x: 6000, y: 6000 }) !== null) continue;
    let aim = 0, n = 0; for (let i = 0; i < 1400 && !n; i++) { w.over = -1; w.step(); w.events.length = 0; for (const p of f.planes) if (p.st === 'shot') { n++; aim = Math.abs(Math.sin(f.cats[p.cat].a)); } } if (n) assert.ok(aim > 0.45, `${c.id} fires at ${aim}`);
  }
});
test('escort helicopters come out of the hangar, fly, land and go back in', () => {
  for (const id of Object.keys(SHEDS)) {
    const c = SHIPS[id]; assert.ok(c?.air && specOf(id), id); const w = alone(id, 18), s = w.ships[0], d = s.deck!; assert.ok(d.planes.every((p) => p.st === 'hangar'), id); const t = PLANES[s.air[0].type]; assert.equal(launch(w, s, t.id, t.loads[0].id, 1, { x: 6000, y: 6000 }), null, id);
    let up = 0, down = 0; for (let i = 0; i < 6000; i++) { w.over = -1; w.step(); for (const e of w.events) if (e.k === 'takeoff') up++; else if (e.k === 'landed') down++; w.events.length = 0; const f = w.flights[0]; if (f?.left === 0 && f.phase !== 'home') recall(w, f); }
    assert.equal(up, 1, id); assert.equal(down, 1, id); assert.ok(d.planes.every((p) => p.st === 'hangar'), id + ' ' + d.planes.map((p) => p.st).join());
  }
});
test('submarines bring a floatplane out of the hangar, fly it only on the surface, and stow it again', () => {
  const boats = Object.values(SHIPS).filter((c) => c.type === 'SS' && c.air?.length); assert.ok(boats.length); const steps = (w: World, n: number, each?: () => void) => { for (let i = 0; i < n; i++) { w.over = -1; w.step(); each?.(); w.events.length = 0; } };
  for (const c of boats) {
    const id = c.id, w = alone(id, 6), s = w.ships[0], f = s.floats!, type = s.air[0].type, had = s.air[0].ready; assert.ok(f && f.gear.shed, id); assert.equal(f.planes.length, 0, id);
    s.orderDepth = 20; steps(w, 600); assert.equal(launch(w, s, type, 'none', 1, { x: 6000, y: 6000 }), null, id); steps(w, 1500); assert.equal(w.planes.length + f.planes.length, 0, id + ' flew under water');
    s.orderDepth = 0; let up = 0, down = 0, wet = 0, open = 0; steps(w, 13000, () => { for (const e of w.events) if (e.k === 'takeoff') up++; else if (e.k === 'landed') down++; open = Math.max(open, f.door); if (f.planes.some((p) => p.st === 'water' && p.z < 0)) wet++; for (const p of f.planes) assert.ok([p.x, p.y, p.z, p.r].every(Number.isFinite), id); if (w.flights[0]?.left === 0 && w.flights[0].phase !== 'home') recall(w, w.flights[0]); });
    assert.equal(up, 1, id); assert.equal(down, 1, id); assert.ok(wet > 10 && open > 0.99, id); assert.equal(f.planes.length, 0, id + ' ' + f.planes.map((p) => p.st).join()); assert.equal(f.below[type], had, id); assert.ok(f.door < 0.01, id + ' hangar left open');
    // Caught on deck when the boat dives.
    const v = alone(id, 4), b = v.ships[0]; launch(v, b, type, 'none', 1, { x: 6000, y: 6000 }); steps(v, 200); assert.equal(b.floats!.planes.length, 1, id); b.orderDepth = 20; steps(v, 400); assert.equal(b.floats!.planes.length, 0, id); assert.equal(v.planes.length, 0, id); assert.equal(b.air[0].ready + b.air[0].turn.length, had - 1, id);
  }
});
const flying = Object.values(SHIPS).filter((c) => c.type === 'SS' && c.air?.length), scouts = flying.filter((c) => c.air!.some(([t]) => PLANES[t].loads.some((l) => l.role === 'scout')));
for (const c of scouts) test(`${c.id} under the computer comes up to fly her aircraft off and to take it back, and dives in between`, () => {
  const w = new World({ title: '', seed: 5, hour: 9, moon: 0.5, weather: makeWeather('clear', 3, Math.PI), depth: 4000, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: 0, ai: true, speed: 6 }] }), s = w.ships[0]; let up = 0, down = 0, deep = 0;
  for (let i = 0; i < 60000 && !(down && s.depth > 5); i++) { w.over = -1; w.step(); for (const e of w.events) if (e.k === 'takeoff') up++; else if (e.k === 'landed') down++; w.events.length = 0; if (w.planes.length) deep = Math.max(deep, s.depth); }
  assert.equal(up, 1); assert.equal(down, 1); assert.ok(deep > 8, 'stayed up'); assert.ok(s.depth > 5, 'did not dive again'); assert.ok(s.floats!.door < 0.01, 'hangar left open'); assert.equal(s.floats!.planes.length, 0);
});
test('four boats scout by air, and the two with only attack aircraft do not come up to look round', () => {
  assert.deepEqual(scouts.map((c) => c.id).sort(), ['hms_m2', 'i19', 'i9', 'sm_surcouf']);
  for (const c of flying.filter((q) => !scouts.includes(q))) { const w = new World({ title: '', seed: 5, hour: 9, moon: 0.5, weather: makeWeather('clear', 3, Math.PI), depth: 4000, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: 0, ai: true, speed: 6 }] }), s = w.ships[0]; for (let i = 0; i < 6000; i++) { w.over = -1; w.step(); w.events.length = 0; } assert.ok(s.depth > 5, c.id + ' on the surface'); assert.equal(w.planes.length, 0); }
});
