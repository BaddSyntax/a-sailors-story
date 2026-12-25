import test from 'node:test';
import assert from 'node:assert/strict';
import { BowSea, felt, motion, seaway, surface } from '../sim/seaway.ts';
import { SHIPS, hullAt } from '../sim/ships.ts';

/** Ten minutes at sea: the wind blows toward 180, so heading 0 is straight into it. */
function sail(id: string, force: number, hdg: number, kts: number) {
  const c = SHIPS[id], s = seaway(force, Math.PI), v = kts * 0.5144, b = new BowSea(), free = hullAt(c, c.L * 0.46).z, o = { pitch: 0, roll: 0, heave: 0, spray: 0, green: 0, free }; let x = 0, y = 0, n = 0;
  for (let t = 0; t < 600; t += 0.1) { x += Math.sin(hdg) * v * 0.1; y += Math.cos(hdg) * v * 0.1; const m = motion(s, c, x, y, hdg, v, t); o.pitch += m.pitch ** 2; o.roll += m.roll ** 2; o.heave += m.heave ** 2; if (b.step(0.1, m.bow, free, v, c.L) > 0.05) o.spray++; n++; assert.ok(b.run <= c.L * 0.5 + 0.01 && b.level < 3.3); }
  for (const k of ['pitch', 'roll', 'heave'] as const) o[k] = Math.sqrt(o[k] / n) * (k === 'heave' ? 1 : 57.3); o.green = b.shipped; return o;
}
const show = (n: string, o: ReturnType<typeof sail>) => { if (process.env.SHOW) console.log(n, Object.entries(o).map(([k, v]) => `${k} ${v.toFixed(2)}`).join('  ')); return o; };

test('waves grow with the wind, and a calm is flat', () => {
  for (let f = 1; f <= 12; f++) { const a = seaway(f - 1, 0), b = seaway(f, 0); assert.ok(b.hs > a.hs && b.len > a.len); } const calm = seaway(0, 1); for (let i = 0; i < 50; i++) assert.equal(Math.abs(surface(calm, i * 7, i, i)), 0);
  const s = seaway(8, 0.7); let q = 0, n = 0; for (let i = 0; i < 20000; i++) { const h = surface(s, i * 13.7, i * 5.1, i); q += h * h; n++; } assert.ok(Math.abs(4 * Math.sqrt(q / n) - s.hs) < 0.5, 'height as named');
});
test('a destroyer is buried in force 8, a battleship pushes through, a carrier barely notices', () => {
  const dd = show('fletcher', sail('fletcher', 8, 0, 25)), bb = show('iowa', sail('iowa', 8, 0, 25)), cv = show('nimitz', sail('nimitz', 8, 0, 25)), kv = show('krivak', sail('krivak', 8, 0, 25));
  assert.ok(dd.green >= 8 && kv.spray > 10); assert.ok(bb.green < dd.green / 3 && bb.spray > 4); assert.equal(cv.green, 0); assert.ok(dd.pitch > 2 * bb.pitch && bb.pitch > cv.pitch && cv.pitch < 0.8);
});
test('heading and speed matter', () => {
  const into = show('into', sail('fletcher', 8, 0, 25)), slow = show('slow', sail('fletcher', 8, 0, 8)), away = show('away', sail('fletcher', 8, Math.PI, 25)), side = show('beam', sail('fletcher', 8, Math.PI / 2, 15));
  assert.ok(slow.green < into.green / 2 && slow.spray < into.spray); assert.ok(away.green < into.green / 2); assert.ok(side.roll > 1.5 * into.roll && side.roll < 20 && side.pitch < into.pitch);
});
test('in fair weather nothing comes aboard and she lies still', () => {
  for (const id of ['fletcher', 'iowa', 'spruance', 'nimitz']) for (const f of [0, 2, 3]) { const o = show(`${id} ${f}`, sail(id, f, 0, 28)); assert.equal(o.green, 0, id); assert.ok(o.pitch < 0.6 && o.roll < 1, id); if (!f) assert.ok(o.spray <= 1 && o.pitch < 1e-9); }
});
test('no ship is thrown about beyond belief', () => { for (const c of Object.values(SHIPS)) for (const h of [0, 0.8, 1.6, 2.4, 3.1]) { const s = seaway(9, Math.PI); for (let t = 0; t < 120; t += 0.7) { const m = motion(s, c, 0, t * 6, h, 8, t); assert.ok(Number.isFinite(m.bow) && Math.abs(m.pitch) <= 0.3 && Math.abs(m.roll) <= 0.7 && Math.abs(m.heave) < 9, c.id); } } });
test('a boat well down feels little of it', () => { const s = seaway(9, 0), c = SHIPS.losangeles; let a = 0, b = 0; for (let t = 0; t < 100; t++) { a = Math.max(a, Math.abs(motion(s, c, 0, 0, 1, 5, t).roll)); b = Math.max(b, Math.abs(motion(s, c, 0, 0, 1, 5, t, 120).roll)); } assert.ok(b < a * 0.05); });
test('the wind aboard is the true wind less her own way', () => {
  const near = (a: number[], b: number[]) => a.forEach((q, i) => assert.ok(Math.abs(q - b[i]) < 1e-6)); near(felt(10, Math.PI, 0, 5), [-15, 0]); near(felt(5, 0, 0, 5), [0, 0]); near(felt(8, Math.PI / 2, 0, 0), [0, -8]); near(felt(0, 1, 2, 12), [-12, 0]);
});
