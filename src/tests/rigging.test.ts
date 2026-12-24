import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { exhaust, plume } from '../sim/exhaust.ts';
import { KTS } from '../sim/math.ts';
import { canvas, fell, mastsOf, polar, rigHit } from '../sim/rigging.ts';
import { makeWeather } from '../sim/weather.ts';
import { World } from '../sim/world.ts';
import { buildHull } from '../render/hulls.ts';

const D = Math.PI / 180, alone = (id: string, wind: number, dir: number, ai = false) => { const w = new World({ title: '', seed: 3, hour: 12, moon: 0.5, weather: makeWeather('clear', wind, dir), depth: 3000, ships: [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, ai, speed: 0 }, { cls: 'liberty', side: 1, x: 90000, y: 0, hdg: 0, speed: 0, target: true, ai: false }] }); w.ships[0].throttle = 0; return { w, s: w.ships[0] }; };
const run = (w: World, t: number) => { for (let k = 0; k < t * 10; k++) { w.step(); w.events.length = 0; } };
test('a ship under sail alone goes well with the wind behind her beam, and not at all into it', () => {
  const at = (off: number, force = 5, order = 1) => { const { w, s } = alone('trenton', force, (180 - off) * D); s.rig!.order = order; run(w, 420); return s.spd / KTS; };
  const [ahead, beam, quarter, astern] = [20, 90, 130, 180].map((a) => at(a)); assert.ok(quarter > 6 && quarter < 13, `${quarter}`); assert.ok(beam > 4, `${beam}`); assert.ok(astern > 4 && astern < quarter, `${astern}`); assert.ok(ahead <= 0.1, `${ahead}`);
  assert.ok(at(130, 2) < quarter * 0.6); assert.ok(at(130, 5, 0.5) < quarter); assert.ok(Math.abs(at(130, 5, 0)) < 0.05); assert.ok(polar(30) < 0 && polar(120) === 1);
});
test('sails help the engines, save coal, and are taken in again', () => {
  const go = (order: number) => { const { w, s } = alone('warrior', 6, 50 * D); s.throttle = 0.6; s.rig!.order = order; run(w, 500); return { v: s.spd, fuel: s.fuel, s, w }; }, a = go(0), b = go(1); assert.ok(b.v > a.v * 1.05, `${a.v} ${b.v}`); assert.ok(b.fuel > a.fuel); assert.ok(b.s.rig!.set === 1); b.s.rig!.order = 0; run(b.w, 60); assert.equal(b.s.rig!.set, 0);
});
test('shot tears the sails and brings masts down, which costs speed', () => {
  const { w, s } = alone('trenton', 5, 50 * D), r = s.rig!, l = mastsOf(s.cls); r.order = 1; run(w, 300); const v = s.spd, c = canvas(s.cls, r); for (let i = 0; i < 60 && r.masts[1].fell < 0; i++) rigHit(w, s, l[1].x, 20, 203, true); assert.ok(r.masts[1].fell >= 0); assert.ok(canvas(s.cls, r) < c * 0.75); run(w, 60); assert.ok(s.spd < v * 0.85, `${v} ${s.spd}`); assert.ok(r.masts[1].held > 0); run(w, 60); assert.equal(r.masts[1].held, 0);
  for (let i = 0; i < l.length; i++) fell(r, i, 1); run(w, 30); assert.equal(r.drive, 0);
});
test('every rigged ship has as many masts drawn as she sails with, in the same places', () => {
  let n = 0; for (const c of Object.values(SHIPS)) { const l = mastsOf(c); if (!l.length) continue; n++; const h = buildHull(c); assert.equal(h.rigs.length, l.length, c.id); l.forEach((m, i) => assert.ok(Math.abs(m.x - h.rigs[i].x) < 0.6, `${c.id} ${m.x} ${h.rigs[i].x}`)); assert.equal(h.geo.p.length, h.geo.k.length * 3); } assert.ok(n > 100, `${n}`);
});
test('smoke goes by engine and age, and the wind thins it', () => {
  const dark = (id: string) => { const e = exhaust(SHIPS[id]); return e ? plume(e, 0.8, 0.8, 12) : { smoke: 0, steam: 0 }; }; assert.ok(dark('sovremennyy').smoke > dark('fletcher').smoke * 2); assert.ok(dark('arleighburke').smoke < 0.06); assert.equal(exhaust(SHIPS.nimitz), null); const old = dark('trenton'); assert.ok(old.steam > old.smoke);
  const e = exhaust(SHIPS.warrior)!; assert.ok(plume(e, 0.5, 0.5, 4).smoke > plume(e, 0.5, 0.5, 25).smoke); assert.ok(plume(e, 0.2, 1, 10).smoke > plume(e, 0.2, 0.2, 10).smoke);
});
