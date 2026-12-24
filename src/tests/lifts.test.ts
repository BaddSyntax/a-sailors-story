import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DeckShow } from '../ui/deckshow.ts';
import { DECKS, overSide } from '../sim/deck.ts';
import { doorOf } from '../sim/liftdoor.ts';
import { SHIPS } from '../sim/ships.ts';
import { foot } from '../sim/footprint.ts';

/** The encyclopedia's own flying display, without a picture. */
const show = (id: string) => new DeckShow({ c: SHIPS[id], deck: null, floats: null } as unknown as ConstructorParameters<typeof DeckShow>[0]);
/** Corners and edges of an aircraft, wings folded, in the ship's axes. */
const outline = (t: string, x: number, y: number, r: number) => foot(t, false).b.flatMap(([m, l, w]) => [-1, 0, 1].flatMap((i) => [-1, 1].map((j) => [x + (m + i * l) * Math.cos(r) - j * w * Math.sin(r), y + (m + i * l) * Math.sin(r) + j * w * Math.cos(r)])));
for (const id of Object.keys(DECKS)) test(`${id}: aircraft go between lift and hangar through the door, never through the side`, () => {
  const D = show(id), d = D.w.ships[0].deck!, h = d.spec.hangar, bad = new Set<string>(), /* the plating is a little outside the clear width */ WALL = h.half + 0.6; let rides = 0;
  for (let i = 0; i < 3000; i++) {
    D.step(0.1); for (const p of d.planes) {
      if (p.st === 'hangar' || p.low < 0.02 || p.lift < 0) continue; const q = d.spec.lifts[p.lift]; if (q.door !== undefined) continue; rides++; const s = Math.sign(q.y), at = (w: string) => bad.add(`${p.type} ${w} at ${p.x.toFixed(1)},${p.y.toFixed(1)} low ${p.low.toFixed(2)}`), out = outline(p.type, p.x, p.y, p.r);
      if (!overSide(d.spec, q)) continue; const g = doorOf(d.spec, q);
      // On its way up or down it stays outside the edge of the deck and between the ends of the lift.
      if (p.low < 0.98) { if (out.some(([x, y]) => y * s < g.y || Math.abs(x - q.x) > q.l / 2)) at('touches the deck edge'); continue; }
      // Below, whatever is between the hangar wall and the lift is within the door.
      if (out.some(([x, y]) => y * s > WALL && (x < g.x0 || x > g.x1))) at('goes through the side'); if (out.some(([, y]) => -y * s > WALL)) at('goes through the far wall');
    }
  }
  assert.ok(rides > 0 || /* Audacity had neither lift nor hangar */ !d.spec.lifts.length, 'nobody used a lift'); assert.deepEqual([...bad].slice(0, 5), []);
});
test('no lift overlaps another', () => { for (const [id, s] of Object.entries(DECKS)) s.lifts.forEach((a, i) => s.lifts.slice(i + 1).forEach((b) => assert.ok(Math.abs(a.x - b.x) > (a.l + b.l) / 2 || Math.abs(a.y - b.y) > (a.w + b.w) / 2, id))); });
