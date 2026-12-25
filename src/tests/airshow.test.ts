import test from 'node:test';
import assert from 'node:assert/strict';
import { PLANES } from '../sim/planedefs.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { hang, drawHung, nextOff } from '../render/hung.ts';
import { selfDefence } from '../sim/airguard.ts';
import { World } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { launchMissile } from '../sim/missiles.ts';
import { jumpers } from '../sim/airborne.ts';
import { meansOf, sendTroops, strength } from '../sim/ashore.ts';
import { makeWeather } from '../sim/weather.ts';
import { fromShore } from '../sim/landing.ts';

const L = Object.values(PLANES);
for (let part = 0; part < 4; part++) test(`every load hangs on its aircraft, and goes piece by piece (${part + 1})`, () => {
  L.forEach((t, i) => { if (i % 4 !== part) return; for (const l of t.loads) { const h = hang(t.id, l.stores); for (const s of l.stores) { const n = h.filter((q) => q.w === s.w).reduce((a, q) => a + (q.pod ?? 1), 0); assert.equal(n, s.n, `${t.id} ${l.id} ${s.w}`); assert.ok(nextOff(t.id, l.stores, s.w, s.n - 1), `${t.id} ${s.w}: last one`); assert.equal(nextOff(t.id, l.stores, s.w, s.n), undefined); } for (const q of h) assert.ok(Number.isFinite(q.x + q.y + q.z) && Math.abs(q.y) <= t.span * 0.52 && Math.abs(q.x) < t.len, `${t.id} ${l.id} ${q.w} at ${q.x},${q.y},${q.z}`); } });
});
test('a fired missile is gone from the wing', () => { const s = PLANES.f16.loads.find((l) => l.stores.length)!.stores, all = drawHung('f16', s, {}).p.length, w = s[0].w; assert.ok(drawHung('f16', s, { [w]: 1 }).p.length < all); assert.ok(drawHung('f16', s, Object.fromEntries(s.map((q) => [q.w, q.n]))).p.length < all / 2); });
test('jets of today carry flares, fighters of 1943 do not, and bombers threw foil', () => { assert.ok(selfDefence(PLANES.f16).flares); assert.equal(selfDefence(PLANES.hellcat).flares, 0); assert.ok(selfDefence(PLANES.lancaster).chaff); assert.ok(selfDefence(PLANES.fa18).chaff); });
test('an aircraft under attack throws out decoys, and some missiles go for them', () => {
  const w = new World(BRIEFS.find((b) => b.id === 'duel')!.make(3)), s = w.ships[0], t = PLANES.fa18; let seen = 0, lost = 0; const N = 160, f = { id: 1, side: 1, home: 1, type: t.id, load: t.loads[0], targetId: -1, area: { x: 0, y: 0 }, phase: 'out', size: 1, left: 0, t0: 0, lost: 0 };
  for (let i = 0; i < N; i++) { const p = { uid: w.uid++, kind: 'plane', side: 1, x: s.x, y: s.y + 9000, z: 3000, hdg: 0, v: 250, vz: 0, hp: t.hp, rcs: t.rcs, dead: false, type: t, flight: f, slot: 0, fuel: 9999, stores: [], mode: 'fly', until: 0, gx: 0, gy: 1e6, gz: 3000, gv: 250, dip: false, passes: 0, ammo: 0, buoys: 0 }; w.planes = [p as never]; w.missiles = []; w.events = []; const m = launchMissile(w, s, WEAPONS.essm as never, s.x, s.y, 10, 0, { x: p.x, y: p.y, id: p.uid, air: true }, false); for (let k = 0; k < 400 && !m.dead; k++) { w.step(); if (w.events.some((e) => e.k === 'decoy')) seen++; w.events = []; if (p.dead) { lost++; break; } } }
  assert.ok(seen > N * 0.5, `${seen} decoys`); assert.ok(lost > N * 0.2 && lost < N * 0.97, `${lost} lost`);
});
test('parachute troops jump over the island and form up', () => {
  const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 3, 1), depth: 200, beach: { x: 0, y: 7600, hdg: 0, w: 4600, isle: 3400, side: 0, name: 'Test Island' }, ships: [{ cls: 'iowa', side: 0, x: 0, y: 0, hdg: 1.57, ai: false, speed: 1 }] }), side = w.ground!.side; const m = meansOf(w, side).find((q) => q.para)!; assert.ok(m, 'parachute troops to be had'); assert.ok(jumpers(m.type)); const p = fromShore(w.zones[0], 0, -900); for (const q of w.ground!.sites) if (q.goal < 3) q.men = 0;
  assert.match(sendTroops(w, m, 3, p.x, 4000)!, /dry land/); assert.equal(sendTroops(w, m, 3, p.x, p.y), null); let most = 0, ashore = 0; for (let i = 0; i < 9000 && (!most || w.ground!.chutes!.length || w.planes.some((q) => q.men)); i++) { w.step(); most = Math.max(most, w.ground!.chutes?.length ?? 0); ashore = Math.max(ashore, strength(w.ground!)); } assert.ok(most > 20, `${most} in the air`); assert.ok(ashore > m.men * 1.5, `${ashore} on the ground`);
});
