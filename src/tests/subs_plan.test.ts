import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBPLANS, nuclear } from '../sim/subplan.ts';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { World } from '../sim/world.ts';
import type { Setup } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { check } from './subcheck.ts';

type S = Setup['ships'][number];
const sea = (cls: string, o: Partial<S> = {}) => { const w = new World({ title: 'Test', seed: 3, hour: 12, moon: 0.1, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls, side: 0, x: 0, y: 0, hdg: 0, speed: 3, ...o }, { cls: 'liberty', side: 1, x: 200000, y: 200000, hdg: 0, speed: 5 }] }), s = w.ships[0]; s.ai = false; s.orderHdg = 0; s.throttle = 0.4; s.bats.forEach((b) => (b.auto = false)); return w; };
const run = (w: World, sec: number) => { for (let i = 0; i < sec * 10; i++) { w.events.length = 0; w.step(); } };

test('submarines built from plans stand up to inspection', () => { const wrong: string[] = []; for (const id of Object.keys(SUBPLANS)) for (const f of check(id).faults) wrong.push(`${id}: ${f}`); assert.deepEqual(wrong, []); });
test('every one of them dives, and a battery boat uses up her battery and charges it again on the surface', () => {
  for (const [id, p] of Object.entries(SUBPLANS)) {
    const w = sea(id), s = w.ships[0]; s.orderDepth = 30; run(w, 90); assert.ok(s.depth > 25, `${id} is at ${s.depth.toFixed(0)} m`); assert.ok(s.spd > 0.5 && s.spd < p.kts[1] * 0.5145 * 1.05, `${id} makes ${s.spd}`); assert.ok(!s.sunk, id);
    if (nuclear(p)) assert.ok(s.energy > 0.9999, id); else { const e = s.energy; assert.ok(e < 1, `${id} uses no battery`); s.energy = 0.5; s.orderDepth = 0; run(w, 110); assert.ok(s.depth < 1 && s.energy > 0.5, `${id} does not charge`); }
  }
});
test('minelaying boats sow a field under water as well as on top, and stop when they are empty', () => {
  const boats = Object.values(SUBPLANS).filter((p) => p.mines); assert.ok(boats.length >= 6);
  for (const p of boats) for (const depth of [0, 14]) { const w = sea(p.id, { depth, speed: 6 }), s = w.ships[0], i = SHIPS[p.id].batteries.findIndex((b) => b.id === 'mine'); s.orderDepth = depth; s.throttle = 0.8; assert.ok(i >= 0, p.id); run(w, 20); assert.equal(w.mines.length, 0, p.id); s.laying = true; run(w, 200); assert.ok(w.mines.length > 3 || w.mines.length === p.mines!.n, `${p.id} laid ${w.mines.length} at ${depth} m`); for (const j of SHIPS[p.id].batteries[i].mounts) s.mounts[j].ammo = 0; const n = w.mines.length; run(w, 60); assert.equal(w.mines.length, n, p.id); assert.ok(!s.sunk, p.id + ' struck her own mine'); }
});
test('every one of them can fire every kind of weapon she carries', () => {
  for (const id of Object.keys(SUBPLANS)) SHIPS[id].batteries.forEach((def, i) => {
    const k = WEAPONS[SHIPS[id].mounts[def.mounts[0]].w], m = SHIPS[id].mounts[def.mounts[0]], w = sea(id, { depth: k.kind === 'gun' || /^(ssn3|regulus|r11fm|r13)/.test(k.id) || (k.kind === 'msl' && k.launcher !== 'tube' && !/tube|sub/i.test(k.name) && m.z > 0) ? 0 : 12 }), s = w.ships[0], b = s.bats[i], a = (m.face * Math.PI) / 180 + 0.1, r = k.kind === 'gun' ? 1500 : k.kind === 'msl' ? Math.max(12000, k.min * 1.5) : k.kind === 'torp' ? Math.min(2000, k.range * 0.8) : 2000; s.orderDepth = s.depth;
    const ammo = def.mounts.reduce((q, j) => q + s.mounts[j].ammo, 0); b.aim = { x: Math.sin(a) * r, y: Math.cos(a) * r }; if ((k.kind === 'msl' || k.kind === 'torp') && k.only) b.ammo = 'N'; for (let t = 0; t < 40; t++) { w.fire(s, i); run(w, 1); } assert.ok(def.mounts.reduce((q, j) => q + s.mounts[j].ammo, 0) < ammo, `${id}: ${def.id} (${k.id}) did not fire`);
  });
});
