import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import type { Ship, Shell } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { BOMBS, PLANES } from '../sim/planedefs.ts';
import { damageTick, shellHit } from '../sim/damage.ts';
import { MOST, deckBurns, ignite } from '../sim/fires.ts';
import { canLand, deckTick } from '../sim/deck.ts';
import { launch } from '../sim/air.ts';

const alone = (cls: string, seed = 1): [World, Ship] => { const q = BRIEFS.find((q) => q.id === 'duel')!.make(seed); q.ships = [{ ...q.ships[0], cls, ai: false }, { ...q.ships[1], x: 90000, y: 90000, ai: false }]; const w = new World(q); return [w, w.ships[0]]; };
const sum = (s: Ship) => s.fires.reduce((a, f) => a + f.size, 0);
const told: string[] = [];
/** Damage control alone, a second at a time. */
const burn = (w: World, s: Ship, sec: number, each?: (t: number) => void) => { for (let t = 0; t < sec && !s.sunk; t++) { each?.(t); w.t += 1; damageTick(w, s, 1); for (const e of w.events) if (e.k === 'msg' && e.side === s.side) told.push(e.text); w.events.length = 0; assert.ok(s.fires.length <= MOST && s.fire <= 10.001 && Math.abs(s.fire - sum(s)) < 1e-6); assert.ok(s.fires.every((f) => Math.abs(f.x) < s.cls.L / 2 && Math.abs(f.y) <= s.cls.B)); } };
const strike = (w: World, s: Ship) => { for (const g of s.air) { const l = PLANES[g.type].loads.find((q) => q.role === 'strike'); if (l) launch(w, s, g.type, l.id, 18, { x: s.x + 60000, y: s.y }); } };
/** How many of a dozen ships are finished half an hour after these hits, spread along the deck. */
const wrecks = (cls: string, what: string, n: number, every: number) => {
  let lost = 0; for (let seed = 1; seed <= 12; seed++) { const [w, s] = alone(cls, seed), b = BOMBS[what], g = b ?? WEAPONS[what]; strike(w, s); burn(w, s, 1800, (t) => { if (t % every || t / every >= n) return; const p = { gun: g, ap: !!b?.ap, bomb: !!b, shot: { v: b ? b.v : 450, fall: b ? 1.1 : 0.4 } } as unknown as Shell, top = !b && w.rng.chance(0.5); shellHit(w, s, p, (w.rng.next() - 0.5) * s.cls.L * 0.8, (w.rng.next() - 0.5) * s.cls.B * 0.7, 12, top, !b && !top, 1.2); }); lost += +(s.out || s.sunk); } return lost;
};

test('a fire starts where the shell went in, and the men put a small one out', () => {
  let n = 0; for (let seed = 1; seed < 12; seed++) { const [w, s] = alone('fletcher', seed); shellHit(w, s, { gun: WEAPONS.us5_38s, ap: false, shot: { v: 450, fall: 0.3 } } as unknown as Shell, 31, 2, 8, true, true, 1.2); for (const f of s.fires) { n++; assert.ok(Math.abs(f.x - 31) < 0.1 && Math.abs(f.y - 2) < 0.1); } }
  assert.ok(n >= 2, `${n} fires`);
  told.length = 0; const [w, s] = alone('fletcher'); ignite(w, s, 30, 0, 0.8, 'inside'); assert.ok(told.length === 0 && s.fires.length === 1); burn(w, s, 600); assert.equal(s.fires.length, 0); assert.equal(s.fire, 0); assert.ok(s.scorch.some((q) => Math.abs(q.x - 30) < 1), 'the mark stays'); assert.ok(told.some((t) => /fire forward is out/.test(t)), told.join('; '));
});
test('without hands to fight it a fire grows and spreads next door, then burns itself out', () => {
  const [w, s] = alone('bismarck'); s.ai = false; ignite(w, s, 20, 0, 1.2, 'inside'); s.dc = 'flood'; s.flood[1] = 0.6; told.length = 0; let most = 0, places = 0, wide = 0; burn(w, s, 900, () => { most = Math.max(most, s.fire); places = Math.max(places, s.fires.length); for (const f of s.fires) wide = Math.max(wide, Math.abs(f.x - 20)); });
  assert.ok(most > 2, `grew to ${most}`); assert.ok(places > 1 && wide > 7, `${places} places, ${wide} m along`); assert.ok(told.some((t) => /spread/.test(t)), told.join('; '));
  const [v, a] = alone('bismarck'); ignite(v, a, 20, 0, 1.2, 'inside'); let big = 0; burn(v, a, 900, () => (big = Math.max(big, a.fire))); assert.ok(big < most * 0.8 && a.fire === 0, `fought at once it stays at ${big}`);
});
test('the total set from outside is shared out over places, and the same battle burns the same way', () => {
  const run = () => { const [w, s] = alone('essex', 5); s.fire = 6; burn(w, s, 1); assert.ok(s.fires.length > 2); burn(w, s, 400); return JSON.stringify([s.fires, s.hp, s.scorch]); }; assert.equal(run(), run());
  const [v, a] = alone('essex'); for (let i = 0; i < 8; i++) ignite(v, a, 3, 0, 4, 'open'); assert.ok(a.fire <= 10 && a.fires.length > 1, 'one spot can only hold so much');
  const [w, s] = alone('fletcher'); s.fire = 3; damageTick(w, s, 1); s.fire = 0; damageTick(w, s, 1); assert.equal(s.fires.length, 0);
});
test('bombs among armed aircraft wreck a carrier of 1942; a destroyer with 5-inch guns does not', () => {
  const bombs = wrecks('enterprise', 'gp1000', 4, 40), shells = wrecks('enterprise', 'us5_38s', 15, 6), nimitz = wrecks('nimitz', 'gp1000', 4, 40), casa = wrecks('casablanca', 'gp500', 2, 40);
  assert.ok(bombs >= 7, `Enterprise lost ${bombs} of 12 to bombs`); assert.ok(shells <= 3, `and ${shells} to shells`); assert.ok(nimitz <= 2, `Nimitz ${nimitz}`); assert.ok(casa >= 6, `an escort carrier ${casa} to two 500 lb bombs`);
});
test('an armored flight deck keeps bombs out of the hangar', () => {
  const inside = (cls: string) => { let n = 0; for (let seed = 1; seed <= 40; seed++) { const [w, s] = alone(cls, seed); shellHit(w, s, { gun: BOMBS.gp500, ap: false, bomb: true, shot: { v: 170, fall: 1.1 } } as unknown as Shell, 10, 0, 12, false, false, 1.2); n += +s.fires.some((f) => f.deck === 'inside'); } return n; };
  assert.ok(inside('illustrious') < inside('casablanca') * 0.5, `${inside('illustrious')} against ${inside('casablanca')}`);
});
test('nothing takes off or lands through flames', () => {
  const [w, s] = alone('nimitz'), d = s.deck!, t = d.spec.launch[0], held = () => false; deckTick(w, s, held); assert.ok(!d.burning[0]); ignite(w, s, t.x + Math.cos(t.r) * 40, t.y + Math.sin(t.r) * 40, 0.5, 'open'); deckTick(w, s, held); assert.ok(d.burning[0]); assert.ok(!deckBurns(s), 'other catapults still work');
  const l = d.spec.land; ignite(w, s, l.x, l.y, 0.5, 'open'); deckTick(w, s, held); assert.ok(d.shut && !canLand(d)); ignite(w, s, 0, 0, 2, 'open'); assert.ok(deckBurns(s));
  s.fire = 0; damageTick(w, s, 1); deckTick(w, s, held); assert.ok(!d.shut && !d.burning[0]);
});
test('dumping ordnance costs aircraft and torpedoes, and only happens while something burns', () => {
  const [w, s] = alone('fletcher'); s.dump = true; damageTick(w, s, 1); const tubes = s.cls.mounts.map((m, i) => (WEAPONS[m.w].kind === 'torp' ? s.mounts[i].ammo : 0)).reduce((a, b) => a + b, 0); assert.ok(tubes > 0);
  ignite(w, s, -30, 0, 3, 'open'); s.dump = true; s.dc = 'flood'; s.flood[1] = 0.5; burn(w, s, 60); assert.equal(s.cls.mounts.map((m, i) => (WEAPONS[m.w].kind === 'torp' ? s.mounts[i].ammo : 0)).reduce((a, b) => a + b, 0), 0);
});
