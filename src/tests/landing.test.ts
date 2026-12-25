import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import type { Setup, Shell } from '../sim/world.ts';
import { AMPH, CRAFT, clearOf, craftHit, drill, landTroops, recallCraft } from '../sim/landing.ts';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { Gun } from '../sim/weapons.ts';
import { makeWeather } from '../sim/weather.ts';

const BEACH = { x: 0, y: 5000, hdg: 0, side: 0, name: 'Red' };
const at = (ships: Setup['ships'], beach: Setup['beach'] | null = BEACH, seed = 5) => new World({ title: '', seed, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, 1), depth: 200, beach: beach ?? undefined, ships });
const alone = (cls: string, beach: Setup['beach'] | null = BEACH, seed = 5) => { const w = at([{ cls, side: 0, x: 200, y: 0, hdg: 1, ai: false, speed: 1 }], beach, seed); w.ships[0].throttle = Math.min(0.05, 1.5 / SHIPS[cls].speed); return w; };
const total = (w: World, side = 0) => w.ships.reduce((a, s) => a + (s.side === side ? s.landing?.hold ?? 0 : 0), 0) + w.craft.reduce((a, c) => a + (c.side === side ? c.troops : 0), 0) + w.landed[side] + w.drowned[side] + w.saved[side];
const count = (w: World) => { const l = w.ships[0].landing!; return l.stock.reduce((a, q) => a + q.n, 0) + l.davit.filter(Boolean).length + w.craft.length; };
const run = (w: World, s: number, stop: () => boolean = () => false) => { for (let i = 0; i < s * 10; i++) { w.over = -1; w.step(); w.events.length = 0; if (stop()) return; } };

test('every craft fits the ship that carries it', () => {
  for (const [id, a] of Object.entries(AMPH)) { const c = SHIPS[id]; assert.ok(c, id); for (const [t] of a.stock) { assert.ok(a.dock, id); assert.ok(CRAFT[t].beam < a.dock.half * 2, `${id}: ${t} is too wide for the dock`); assert.ok(CRAFT[t].len < a.dock.deep, `${id}: ${t} is too long`); } for (const d of a.davits) assert.ok(CRAFT[d.craft], id); if (a.dock) assert.ok(Math.abs(a.dock.x) < c.L / 2 && a.dock.half < c.B / 2, id); }
});
/** America was built with no dock and carries no craft: her Marines fly. */
test('america has no craft to send and says so', () => { const w = alone('america'), s = w.ships[0], men = s.landing!.hold; assert.equal(count(w), 0); assert.equal(typeof landTroops(w, s, 100, 5000), 'string'); assert.equal(s.landing!.hold, men); });
for (const id of Object.keys(AMPH).filter((k) => k !== 'america')) test(`${id}: craft land the troops, come back and are taken in`, () => {
  const w = alone(id), s = w.ships[0], l = s.landing!, men = l.hold, boats = count(w); l.hold = Math.min(men, l.spec.dock || l.spec.davits.length > 6 ? 500 : 250); w.saved[0] = men - l.hold; const part = l.hold; assert.equal(landTroops(w, s, 100, 5000), null); let most = 0;
  run(w, 3 * 3600, () => { most = Math.max(most, w.craft.length); if (w.tick % 50 === 0) { assert.equal(total(w), men, 'men have to add up'); assert.equal(count(w), boats, 'craft have to add up'); for (const c of w.craft) { assert.ok(Number.isFinite(c.x + c.y + c.v) && c.fuel > 0); if (c.st === 'form' || c.st === 'run' || c.st === 'back') { const p = w.local(s, c.x, c.y); assert.ok(Math.abs(p.x) > s.cls.L * 0.46 || Math.abs(p.y) > s.cls.B * 0.45, `${c.def.id} inside the ship while ${c.st}`); } } } return l.st === 'idle'; });
  assert.ok(most >= Math.min(4, boats), `only ${most} craft out`); assert.equal(w.landed[0], part); assert.equal(l.st, 'idle', `still ${l.st}: ${w.craft.map((c) => c.def.id + ' ' + c.st)}`); assert.equal(w.craft.length, 0); assert.ok(l.gate === 0 && l.low < 0.02); assert.ok(clearOf(w.zones[0], s.x, s.y) > 0);
});
test('the exercise puts nobody ashore and brings everything home', () => { for (const id of ['tarawa', 'lst2', 'haskell']) { const w = alone(id, null), s = w.ships[0], n = count(w), men = s.landing!.hold; drill(s); let most = 0; run(w, 2700, () => { most = Math.max(most, w.craft.length); return s.landing!.st === 'idle'; }); assert.ok(most > 3); assert.equal(s.landing!.st, 'idle', id); assert.equal(count(w), n); assert.equal(s.landing!.hold, men); assert.equal(w.landed[0], 0); assert.equal(w.zones.length, 0); } });
test('the same seed gives the same landing', () => { const go = () => { const w = alone('austin'); landTroops(w, w.ships[0], 0, 5000); run(w, 1500); return JSON.stringify([w.landed, w.craft.map((c) => [c.def.id, c.x, c.y, c.st, c.troops])]); }; assert.equal(go(), go()); });
test('the dock stays shut until the ship has slowed', () => { const w = alone('austin'), s = w.ships[0]; s.spd = 9; s.throttle = 1; assert.equal(landTroops(w, s, 0, 5000), null); run(w, 5); assert.equal(s.landing!.gate, 0); run(w, 400); assert.ok(s.spd < 2.6); assert.equal(s.landing!.gate, 1); });
test('with no shore a zone is marked, and bad spots are refused', () => { const w = alone('whidbey', null), s = w.ships[0]; assert.ok(landTroops(w, s, s.x + 500, s.y)); assert.ok(landTroops(w, s, 90000, 0)); assert.equal(w.zones.length, 0); assert.equal(landTroops(w, s, 0, 6000), null); assert.equal(w.zones.length, 1); assert.ok(landTroops(alone('spruance'), alone('spruance').ships[0], 0, 5000)); assert.ok(w.bottom(0, 5800) < 60); });
test('recalled craft come home with their men', () => { const w = alone('austin'), s = w.ships[0], men = s.landing!.hold; landTroops(w, s, 0, 5000); run(w, 700); assert.ok(w.craft.length > 2); recallCraft(w, s); run(w, 5400, () => s.landing!.st === 'idle'); assert.equal(s.landing!.st, 'idle'); assert.equal(s.landing!.hold + w.landed[0], men); });
test('shells sink craft, and their men are counted', () => {
  const w = alone('austin'), s = w.ships[0], men = total(w); landTroops(w, s, 0, 5000); run(w, 700); const c = w.craft.find((q) => q.troops > 0 && q.z < 1)!, gun = WEAPONS.us5_54 as Gun, sh = { x1: c.x, y1: c.y, gun } as unknown as Shell, n = w.craft.length, on = c.troops; assert.ok(!craftHit(w, { ...sh, x1: c.x + 400 }));
  for (let i = 0; i < 6 && w.craft.includes(c); i++) assert.ok(craftHit(w, { ...sh, x1: c.x, y1: c.y })); assert.ok(!w.craft.includes(c)); assert.ok(w.craft.length < n); assert.ok(w.drowned[0] >= on); assert.equal(total(w), men);
});
test('an enemy ship in range opens fire on the boats, and spends ammunition on it', () => {
  const w = at([{ cls: 'haskell', side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 1 }, { cls: 'fubuki', side: 1, x: 9000, y: 3000, hdg: 0, ai: false, speed: 4 }]), s = w.ships[0], e = w.ships[1]; s.throttle = 0.05; s.targetId = -1; landTroops(w, s, 0, 5000); e.throttle = 0.1; for (const b of e.bats) b.auto = true; const shots = e.shots; run(w, 1500, () => { s.hp = s.maxHp; s.fire = 0; s.flood.fill(0); s.sunk = false; return w.drowned[0] > 0; }); assert.ok(e.shots > shots + 10, `${e.shots} rounds`);
});
test('a computer-commanded landing ship goes in by herself', () => { const w = at([{ cls: 'lst2', side: 0, x: 0, y: -2500, hdg: 0, speed: 9 }]); run(w, 5400, () => w.landed[0] > 0); assert.ok(w.landed[0] > 0); assert.ok(clearOf(w.zones[0], w.ships[0].x, w.ships[0].y) > 200); });
test('troops ashore win the battle, and a sunken landing force loses it', () => {
  const g = { ...BEACH, need: 300, minutes: 300 }, w = alone('whidbey', g), s = w.ships[0]; landTroops(w, s, 0, 5000); for (let i = 0; i < 36000 && w.over < 0; i++) { w.step(); w.events.length = 0; } assert.equal(w.over, 0); assert.ok(w.landed[0] >= 300); const v = alone('whidbey', g); v.ships[0].sunk = true; for (let i = 0; i < 30; i++) v.step(); assert.equal(v.over, 1);
});
test('Newport runs her bow ramp out in the exercise and close to a beach when stopped, and takes it in again', () => {
  const w = new World({ title: '', seed: 3, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 1), depth: 200, ships: [{ cls: 'newport', side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 0 }] }), l = w.ships[0].landing!, run = (n: number) => { for (let i = 0; i < n; i++) { w.over = -1; w.step(); w.events.length = 0; } };
  run(600); assert.equal(l.ramp, 0); l.show = true; l.st = 'open'; run(600); assert.ok(l.ramp > 0.9); l.st = 'close'; run(700); assert.equal(l.ramp, 0);
});
