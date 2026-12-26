import { test } from 'node:test';
import assert from 'node:assert/strict';
import { World, DT } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { SHIPS } from '../sim/ships.ts';
import { launch, recall } from '../sim/air.ts';
import { aboard, BOLT, DECKS, newDeck, SHARE, TUG } from '../sim/deck.ts';
import { SHEDS } from '../sim/sheds.ts';
import { DeckShow } from '../ui/deckshow.ts';
import { PLANES } from '../sim/planedefs.ts';
import { box, foot, meets, work } from '../sim/footprint.ts';

const JUMP = new Set(['yak38', 'sharrier', 'av8b', 'f35b', 'harriergr', 'harriergr3']);
/** Launch and recover for 25 minutes and look at every pair of aircraft on deck once a second. */
function fly(id: string, secs: number) {
  const w = new World({ title: '', seed: 11, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, Math.PI), depth: 4000, ships: [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 20 }] }), s = w.ships[0], d = s.deck!, touch: string[] = [], offPad: string[] = [], over: string[] = [], off: string[] = []; let up = 0, down = 0, hovering = 0;
  const kinds = s.air.filter((g) => g.ready > 0).slice(0, 4); for (const g of kinds) { const t = PLANES[g.type]; launch(w, s, g.type, (t.loads.find((l) => l.role === 'cap') ?? t.loads[0]).id, /* a ship with one type of aircraft sends four of it */ kinds.length > 1 ? 2 : 4, { x: 9000, y: 9000 }); } for (const f of w.flights) f.prep = 4;
  for (let i = 0; i < secs / DT; i++) {
    w.over = -1; w.step(); for (const e of w.events) { if (e.k === 'takeoff') up++; if (e.k === 'landed') down++; } w.events.length = 0; if (i % 10) continue; if (w.t > 600) for (const f of w.flights) if (f.phase !== 'home') recall(w, f);
    const l = d.planes.filter((p) => p.low < 0.5 && p.st !== 'hangar' && p.h < 6.5); for (let a = 0; a < l.length; a++) for (let b = a + 1; b < l.length; b++) if (meets(foot(l[a].type, !l[a].folded), l[a].x, l[a].y, l[a].r, foot(l[b].type, !l[b].folded), l[b].x, l[b].y, l[b].r)) touch.push(`${w.t.toFixed(0)} ${l[a].type} ${l[b].type}`);
    // Helicopters and jump jets keep clear of everything below them, and nobody rolls over the side.
    for (const p of d.planes) { if (p.low > 0.5 || p.st === 'hangar') continue; if (p.h < 0.5 && p.st === 'move' && !aboard(d.spec, p.type, p.x, p.y, p.r)) off.push(`${p.type} ${p.x.toFixed(0)},${p.y.toFixed(0)}`); if (p.h < 1 || !(PLANES[p.type].kind === 'helo' || JUMP.has(p.type))) continue; const A = foot(p.type, true); for (const q of d.planes) if (q !== p && q.low < 0.5 && q.st !== 'hangar' && meets(A, p.x, p.y, p.r, foot(q.type, !q.folded), q.x, q.y, q.r)) over.push(`${p.type} over ${q.type}`); for (const q of d.spec.walls ?? []) if (meets(A, p.x, p.y, p.r, box(q.l / 2, q.w / 2), q.x, q.y, 0)) over.push(`${p.type} over the island`); }
    for (const p of d.planes) if (d.spec.pads && JUMP.has(p.type)) { if (p.h > 1 && p.h < 7) hovering++; if (p.st === 'ready' && ![...d.spec.pads, ...(d.spec.sto && p.track >= 100 ? d.spec.launch : [])].some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 0.5)) offPad.push(`${p.type} ${p.x},${p.y}`); }
  }
  return { touch, offPad, over, off, up, down, hovering };
}
for (const id of Object.keys(DECKS)) test(`${id}: aircraft never touch on deck, and they come back`, () => {
  assert.ok(SHIPS[id]); const r = fly(id, 1500); assert.deepEqual(r.touch, []); assert.deepEqual(r.offPad, []); assert.deepEqual(r.over, []); assert.deepEqual(r.off, []); assert.ok(r.up >= 4, `up ${r.up}`); assert.ok(r.down > 0, `down ${r.down}`); if (DECKS[id].pads) assert.ok(r.hovering > 5, 'jump jets rise and settle vertically');
});
test('parked aircraft have room on every deck', () => {
  for (const [id, s] of Object.entries(DECKS)) for (const l of [s.park, s.helo]) for (let a = 0; a < l.length; a++) for (let b = a + 1; b < l.length; b++) assert.ok(!meets(foot(l[a].t, false), l[a].x, l[a].y, l[a].r, foot(l[b].t, false), l[b].x, l[b].y, l[b].r, 0.3), `${id} ${a} ${b}`);
});
test('no tractor starts inside an aircraft, the island or another tractor', () => {
  const T = box(TUG.l / 2, TUG.w / 2), bad: string[] = []; for (const id of Object.keys(DECKS)) { if (!SHIPS[id]?.air) continue; const d = newDeck(id, SHIPS[id].air)!; d.tugs.forEach((t, k) => {
    for (const p of d.planes) if (p.low < 0.5 && meets(T, t.x, t.y, t.r, foot(p.type, !p.folded), p.x, p.y, p.r, 0.3)) bad.push(`${id}: tractor ${k} in ${p.type} at ${p.x},${p.y}`); for (const q of d.spec.walls ?? []) if (meets(T, t.x, t.y, t.r, box(q.l / 2, q.w / 2), q.x, q.y, 0)) bad.push(`${id}: tractor ${k} in the island`); for (const o of d.tugs.slice(k + 1)) if (meets(T, t.x, t.y, t.r, T, o.x, o.y, o.r)) bad.push(`${id}: two tractors`);
  }); } assert.deepEqual(bad, []);
});
/** The encyclopedia's own flying display, without a picture. */
const show = (id: string) => new DeckShow({ c: SHIPS[id], deck: null, floats: null } as unknown as ConstructorParameters<typeof DeckShow>[0]);
test('nimitz: deflectors, wires and tractors', () => {
  const D = show('nimitz'), d = D.w.ships[0].deck!, bad: string[] = [], was = new Map<number, string>(), caught = new Set<number>(), cats = new Set<number>(); let jets = 0, worked = 0, pull = 0;
  for (let i = 0; i < 6000; i++) {
    D.step(0.1); const at = (s: string) => bad.push(`${D.w.t.toFixed(1)} ${s}`);
    d.jbd.forEach((v, k) => { if (v < 0 || v > 1) at('deflector travel'); if (v > 0 && was.get(-1 - k) !== 'up') { const p = d.planes.find((q) => q.track === k && ['spread', 'ready', 'roll'].includes(q.st)); if (!p || PLANES[p.type].kind !== 'jet') at(`deflector ${k} up for ${p?.type ?? 'nobody'}`); } was.set(-1 - k, v > 0 ? 'up' : ''); });
    for (const p of d.planes) { if (p.st === 'roll' && was.get(p.id) === 'ready' && d.spec.launch[p.track]?.cat && PLANES[p.type].kind === 'jet') { jets++; cats.add(p.track); if (d.jbd[p.track] < 1) at(`${p.type} went with the deflector at ${d.jbd[p.track]}`); if (!p.full) at(`${p.type} went without full power`); } if (p.wire >= 0) { caught.add(p.id); pull = Math.max(pull, d.wires[p.wire]); } was.set(p.id, p.st); }
    const T = box(TUG.l / 2, TUG.w / 2); d.tugs.forEach((t, k) => { if (t.st === 'on') worked++; for (const p of d.planes) if (p.low < 0.5 && p.st !== 'hangar' && p.h < 3 && !(t.st === 'on' && t.job === p.id) && meets(T, t.x, t.y, t.r, /* one that sees no other way home slips through under the wings */ t.st === 'idle' ? { b: foot(p.type, !p.folded).b.map(([x, l, v]) => [x, l, Math.min(v, 1.3)]), R: 99 } : foot(p.type, !p.folded), p.x, p.y, p.r)) at(`tractor ${k} in ${p.type}`); for (const o of d.tugs.slice(k + 1)) if (meets(T, t.x, t.y, t.r, T, o.x, o.y, o.r)) at('two tractors'); for (const q of d.spec.walls ?? []) if (meets(T, t.x, t.y, t.r, box(q.l / 2, q.w / 2), q.x, q.y, 0)) at(`tractor ${k} in the island`); });
  }
  assert.deepEqual(bad.slice(0, 5), []); assert.ok(jets >= 4, `jets ${jets}`); assert.ok(cats.size >= 2, 'more than one catapult in use'); assert.ok(caught.size > 0 && pull > 40, `wires ${caught.size} ${pull}`); assert.ok(worked > 100, `towing ${worked}`); assert.ok(d.wires.every((v, k) => v === 0 || d.planes.some((p) => p.wire === k) || v < pull), 'wires go back');
});
test('every ship with a flight deck or hangar puts on a show', () => {
  for (const id of [...Object.keys(DECKS), ...Object.keys(SHEDS).filter((k) => SHIPS[k] && DeckShow.fits(k))]) {
    const D = show(id), d = D.w.ships[0].deck!, seen = new Set<string>(), at = new Map<number, string>(); let first = 99, lift = false;
    for (let i = 0; i < /* a big straight deck moves its whole park forward first, and on an angled one the landing area is cleared */ 6000; i++) { D.step(0.1); for (const p of d.planes) { const k = `${p.x} ${p.y} ${p.h} ${p.low} ${p.running}`; if (at.has(p.id) && at.get(p.id) !== k) first = Math.min(first, i / 10); at.set(p.id, k); seen.add(p.st); } if (d.tugs.some((t) => t.plan)) first = Math.min(first, i / 10); if (d.lifts.some((l) => l.who >= 0)) { lift = true; /* the doors are opening */ first = Math.min(first, i / 10); } if (first < 99 && lift && seen.has('roll') && seen.has('trap') && i > 100) break; }
    assert.ok(first < 5, `${id}: first movement after ${first} s`); assert.ok(lift || /* Audacity had neither lift nor hangar */ !d.spec.lifts.length, `${id}: nothing goes to or from the hangar`); assert.ok(seen.has('roll') && seen.has('trap'), `${id}: takes off and lands`);
  }
});
test('nimitz: an aircraft that misses the wires flies off the angled deck and lands at the next try', () => {
  const share = BOLT.share, D = show('nimitz'), w = D.w, s = w.ships[0], d = s.deck!; let uid = -1, off = false, back = false, full = true, h = 0; BOLT.share = 100;
  try {
    for (let i = 0; i < 15000 && !back; i++) {
      D.step(0.1); const p = d.planes.find((q) => q.bolt >= 0); if (p && uid < 0) { uid = p.bolt; BOLT.share = 0; assert.ok(w.planes.some((q) => q.uid === uid), 'still the same aircraft'); }
      if (p) { assert.equal(p.wire, -1); if (p.touch >= 0 && w.t > p.touch + 0.2) full &&= p.full; if (p.plan && w.t > p.touch) h = Math.max(h, p.h); for (const q of d.planes) if (q !== p && q.low < 0.5 && q.st !== 'hangar' && p.h < 6) assert.ok(!meets(foot(p.type, true), p.x, p.y, p.r, foot(q.type, !q.folded), q.x, q.y, q.r), 'clear of ' + q.type); }
      const a = w.planes.find((q) => q.uid === uid); if (uid >= 0 && !p && a && !a.dead) off = true; if (off && (!a || a.dead)) back = true;
    }
  } finally { BOLT.share = share; }
  assert.ok(uid >= 0, 'one missed'); assert.ok(full, 'full power from the first touch'); assert.ok(off, 'in the air again'); assert.ok(h > 0, 'climbs away'); assert.ok(back, 'and lands');
});
test('working out ways on deck is spread over many steps', () => {
  for (const id of Object.keys(DECKS)) {
    const D = show(id), w = D.w, step = w.step.bind(w); let most = 0, sum = 0, n = 0; w.step = () => { const a = work.n; step(); most = Math.max(most, work.n - a); sum += work.n - a; n++; };
    for (let i = 0; i < 1800; i++) D.step(0.1); assert.ok(most < SHARE * 8, `${id}: ${most} comparisons in one step`); assert.ok(sum / n < /* four times as many on deck as there used to be */ SHARE * 1.5, `${id}: ${(sum / n).toFixed(0)} on average`);
  }
});
test('the show on a carrier is never quiet for long', () => {
  for (const id of Object.keys(DECKS)) {
    const D = show(id), w = D.w, s = w.ships[0], d = s.deck!, at = new Map<number, string>(); let still = 0, most = 0;
    for (let i = 0; i < 3000; i++) { D.step(0.1); let moved = w.planes.some((p) => !p.dead && Math.hypot(p.x - s.x, p.y - s.y) < 900) || d.tugs.some((t) => t.plan); for (const p of d.planes) { if (p.low > 0.98) continue; const k = `${p.x} ${p.y} ${p.r} ${p.h} ${p.low}`; if (at.get(p.id) !== k) moved = true; at.set(p.id, k); } still = moved ? 0 : still + 0.1; most = Math.max(most, still); }
    assert.ok(most <= 20.05, `${id}: ${most.toFixed(0)} s with nothing moving`);
  }
});
