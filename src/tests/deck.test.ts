import { test } from 'node:test';
import assert from 'node:assert/strict';
import { World, DT } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { SHIPS } from '../sim/ships.ts';
import { launch, recall } from '../sim/air.ts';
import { aboard, DECKS } from '../sim/deck.ts';
import { PLANES } from '../sim/planedefs.ts';
import { box, foot, meets } from '../sim/footprint.ts';

const JUMP = new Set(['yak38', 'sharrier', 'av8b']);
/** Launch and recover for 25 minutes and look at every pair of aircraft on deck once a second. */
function fly(id: string, secs: number) {
  const w = new World({ title: '', seed: 11, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, Math.PI), depth: 4000, ships: [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 20 }] }), s = w.ships[0], d = s.deck!, touch: string[] = [], offPad: string[] = [], over: string[] = [], off: string[] = []; let up = 0, down = 0, hovering = 0;
  const kinds = s.air.filter((g) => g.ready > 0).slice(0, 4); for (const g of kinds) { const t = PLANES[g.type]; launch(w, s, g.type, (t.loads.find((l) => l.role === 'cap') ?? t.loads[0]).id, 2, { x: 9000, y: 9000 }); } for (const f of w.flights) f.prep = 4;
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
