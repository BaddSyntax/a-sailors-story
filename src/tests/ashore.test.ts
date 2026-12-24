import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import type { Setup } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { clearOf, coast, fromShore, landTroops } from '../sim/landing.ts';
import { LIFT, callAir, callFire, coming, disembark, flyTroops, garrison, helpAt, meansOf, sendTroops, strength } from '../sim/ashore.ts';
import { PLANES } from '../sim/planedefs.ts';
import { makeWeather } from '../sim/weather.ts';
import { blank, toSetup } from '../ui/editor.ts';

const ISLE = { x: 0, y: 7600, hdg: 0, w: 4600, isle: 3400, side: 0, name: 'Test Island' };
const isle = (ships: Setup['ships'], wind = 3, seed = 5) => { const w = new World({ title: '', seed, hour: 12, moon: 0.5, weather: makeWeather('clear', wind, 1), depth: 200, beach: ISLE, ships }); for (const s of w.ships) if (!s.ai) s.throttle = 0.02; return w; };
const own = (cls: string, x = 0, y = 0) => ({ cls, side: 0, x, y, hdg: Math.PI / 2, ai: false, speed: 1 });
const run = (w: World, s: number, stop: () => boolean = () => false) => { for (let i = 0; i < s * 10; i++) { w.step(); w.events.length = 0; if (stop()) return; } };
const men = (w: World) => w.ships.reduce((a, s) => a + (s.landing?.hold ?? 0), 0) + w.craft.reduce((a, c) => a + c.troops, 0) + w.planes.reduce((a, p) => a + (p.men ?? 0), 0) + w.landed[0] + w.drowned[0] + w.flights.reduce((a, f) => a + (f.lift ? Math.max(0, f.lift.men - f.lift.per * (f.size - f.left)) : 0), 0);

test('an island has sea all round, land in the middle, and its garrison on dry land', () => {
  const w = isle([own('iowa')]), z = w.zones[0], g = w.ground!, mid = fromShore(z, 0, -1700); assert.ok(clearOf(z, mid.x, mid.y) < -1000); for (let a = 0; a < 6.28; a += 0.3) assert.ok(clearOf(z, mid.x + Math.cos(a) * 4000, mid.y + Math.sin(a) * 4000) > 500); assert.ok(coast(z).length > 100);
  for (const s of g.sites) assert.ok(clearOf(z, s.x, s.y) < -60, `${s.kind} in the water`); for (const q of g.goals.slice(1)) assert.ok(clearOf(z, q.ax, q.ay) < -60, q.name); assert.ok(garrison(g) > 300); assert.ok(w.bottom(0, 7500) < 12);
});
test('naval gunfire silences a trench, spares the hit rate, and gives the guns back', () => {
  const w = isle([own('iowa')]), s = w.ships[0], g = w.ground!, q = g.sites.find((e) => e.kind === 'trench')!; const was = s.bats.map((b) => [b.auto, b.ammo]); for (let i = 0; i < 6 && q.men > 0; i++) { assert.equal(callFire(w, s, q.x, q.y), null); run(w, 900, () => !g.missions.length); } assert.equal(q.men, 0); assert.ok(g.pits.length > 4); assert.equal(s.tally.size, 0); assert.deepEqual(s.bats.map((b) => [b.auto, b.ammo]), was); assert.ok(s.bats.every((b) => b.aim === null));
});
test('no fire close to own troops, and none out of range', () => {
  const w = isle([own('iowa'), own('fletcher', 0, -30000)]), g = w.ground!, q = g.sites[0]; disembark(w, 0, q.x, q.y - 150, 0, 26); assert.match(callFire(w, w.ships[0], q.x, q.y)!, /Own troops/); assert.match(callFire(w, w.ships[1], 0, 9500)!, /Out of range/); assert.ok(helpAt(w, 0, 0, 9500).some((h) => h.ship.id === 1 && h.no)); assert.ok(helpAt(w, 0, 0, 9500).some((h) => h.ship.id === 0 && !h.no));
});
test('helicopters set troops down, come back, and every man is counted', () => {
  const w = isle([own('wasp')]), s = w.ships[0], z = w.zones[0], all = s.landing!.hold; const g = w.ground!; for (const q of g.sites) if (q.kind === 'aa' || q.goal === 0) q.men = 0; const p = fromShore(z, 0, -260);
  assert.match(flyTroops(w, s, 'sh60', 4, 0, 3000)!, /dry land/); assert.equal(flyTroops(w, s, 'sh60', 4, p.x, p.y), null); assert.equal(s.landing!.hold, all - 20); run(w, 2400, () => { if (w.tick % 100 === 0) assert.equal(men(w), all); return w.landed[0] >= 20 && !w.planes.length; }); assert.equal(w.landed[0], 20); assert.ok(strength(g) > 0); assert.equal(w.planes.length, 0);
});
test('America has no landing craft, and lands her troops by Osprey and Super Stallion', () => {
  const w = isle([own('america')]), s = w.ships[0], z = w.zones[0], all = s.landing!.hold, part = 8 * LIFT.mv22 + 2 * LIFT.ch53e; for (const q of w.ground!.sites) if (q.kind === 'aa' || q.goal === 0) q.men = 0; const p = fromShore(z, 0, -260);
  assert.ok(landTroops(w, s, 0, 5000)); assert.equal(flyTroops(w, s, 'mv22', 8, p.x, p.y), null); assert.equal(flyTroops(w, s, 'ch53e', 2, p.x, p.y), null); assert.equal(s.landing!.hold, all - part);
  run(w, 3600, () => { if (w.tick % 100 === 0) assert.equal(men(w), all); return w.landed[0] >= part && !w.planes.length; }); assert.equal(w.landed[0], part); assert.equal(w.planes.length, 0);
});
test('tractors stay aboard in a heavy sea, air-cushion craft go', () => {
  const w = isle([own('wasp')], 5), s = w.ships[0], m = meansOf(w, 0); assert.match(m.find((q) => q.type === 'lvtp7')!.no!, /rough/); assert.equal(m.find((q) => q.type === 'lcac')!.no, null); assert.match(landTroops(w, s, 0, 7600, 'lvtp7')!, /rough/); assert.equal(sendTroops(w, m.find((q) => q.type === 'lcac')!, 1, 0, 7600), null); run(w, 900); assert.ok(w.craft.length > 0); assert.ok(w.craft.every((c) => c.def.id === 'lcac'));
});
test('troops line up at the assault position, attack, and take the island', () => {
  const w = isle([own('iowa')]), g = w.ground!; for (const q of g.sites) if (q.goal !== 1) q.men = 0; g.sites.filter((q) => q.goal === 1).forEach((q) => { q.men *= 0.4; }); for (let i = 0; i < 16; i++) disembark(w, 0, -400 + i * 50, 7720, 0, 26); const seen = new Set<string>(); let lined = 0;
  run(w, 9000, () => { seen.add(`${g.cur}${g.phase}`); if (g.phase === 'gather') lined = Math.max(lined, g.squads.filter((s) => s.st === 'ready').length); return w.over >= 0; }); assert.ok(seen.has('1gather') && seen.has('1assault'), [...seen].join()); assert.ok(lined > 8); assert.equal(w.over, 0); assert.match(w.why, /taken/);
});
test('told to hold, they wait at the assault position', () => { const w = isle([own('iowa')]), g = w.ground!; for (const q of g.sites) if (q.goal !== 1) q.men = 0; g.halt = true; for (let i = 0; i < 12; i++) disembark(w, 0, -300 + i * 50, 7720, 0, 26); run(w, 2400); assert.equal(g.cur, 1); assert.equal(g.phase, 'gather'); g.halt = false; run(w, 400, () => (g.phase as string) === 'assault'); assert.equal(g.phase, 'assault'); });
test('a strike aircraft bombs the place it was given', () => { const w = isle([own('wasp')]), s = w.ships[0], g = w.ground!, q = g.sites.find((e) => e.kind === 'mortar')!; for (const e of g.sites) if (e.kind === 'aa') e.men = 0; assert.equal(callAir(w, s, 'av8b', 2, q.x, q.y), null); run(w, 1500, () => g.pits.length > 0); assert.ok(g.pits.length > 0); assert.ok(g.pits.some((p) => Math.hypot(p.x - q.x, p.y - q.y) < 250)); });
test('a ship steered at the island is held off the shore', () => { const w = isle([{ cls: 'fletcher', side: 0, x: 300, y: 0, hdg: 0, ai: false, speed: 15 }]), s = w.ships[0]; s.orderHdg = 0; s.throttle = 0.5; run(w, 1500); assert.ok(clearOf(w.zones[0], s.x, s.y) > 0); });
test('lift table and scenarios are sound', () => { for (const t of Object.keys(LIFT)) assert.ok(PLANES[t], t); for (const id of ['ironisle', 'coralisle']) { const b = BRIEFS.find((q) => q.id === id)!, w = new World(b.make(3)); assert.ok(w.ground, id); assert.ok(coming(w, w.ground!) > 1000); for (const s of w.ships) assert.ok(clearOf(w.zones[0], s.x, s.y) > 1500, s.name); run(w, 60); assert.equal(w.over, -1); } });
test('the battle editor can put an island in a mission', () => { const m = blank(); m.isle = { x: 2000, y: 9000 }; const w = new World(toSetup(m, 4)); assert.ok(w.ground); assert.ok(clearOf(w.zones[0], w.ships[0].x, w.ships[0].y) > 1000); });
test('Ospreys lift Marines from America to a landing zone and come home', () => { const w = isle([own('america')]), s = w.ships[0], all = s.landing!.hold, p = fromShore(w.zones[0], 0, -260); for (const q of w.ground!.sites) if (q.kind === 'aa' || q.goal === 0) q.men = 0; assert.equal(flyTroops(w, s, 'mv22', 4, p.x, p.y), null); run(w, 2700, () => w.landed[0] >= 96 && !w.planes.length); assert.equal(w.landed[0], 96); assert.equal(men(w), all); assert.equal(w.planes.length, 0); });
