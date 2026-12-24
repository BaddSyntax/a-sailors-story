/* Finds rails, vents and walls that stand up through a place where a helicopter lands.
 *   node tools/pads.mjs [id ...]
 * prints the box of whatever rises more than 0.15 m above the deck there: x metres from amidships, y to port, height above the deck. */
import { SHIPS } from '../src/sim/ships.ts';
import { specOf } from '../src/sim/deck.ts';
import { buildHull } from '../src/render/hulls.ts';
const ids = process.argv.slice(2), L = 4.5, W = 2.2; let ships = 0, bad = 0;
for (const id of ids.length ? ids : Object.keys(SHIPS)) {
  const d = specOf(id); if (!SHIPS[id] || !d?.helo.length) continue; ships++; const p = buildHull(SHIPS[id]).geo.p;
  d.helo.forEach((q, n) => {
    const c = Math.cos(q.r), s = Math.sin(q.r), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; let k = 0;
    for (let i = 0; i < p.length; i += 9) for (const [a, b, e] of [[1 / 3, 1 / 3, 1 / 3], [1, 0, 0], [0, 1, 0], [0, 0, 1], [0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5]]) {
      const v = [0, 1, 2].map((j) => p[i + j] * a + p[i + 3 + j] * b + p[i + 6 + j] * e), x = (v[0] - q.x) * c + (v[1] - q.y) * s, y = (v[1] - q.y) * c - (v[0] - q.x) * s, z = v[2] - d.z;
      if (Math.abs(x) < L && Math.abs(y) < W && z > 0.15 && z < 2.5) { k++; [v[0], v[1], z].forEach((u, j) => { lo[j] = Math.min(lo[j], u); hi[j] = Math.max(hi[j], u); }); }
    }
    if (k) { bad++; console.log(`${id} spot ${n + 1}: ${lo.map((u, j) => `${'xyz'[j]} ${u.toFixed(1)}..${hi[j].toFixed(1)}`).join('  ')}`); }
  });
}
console.log(`${ships} ships with helicopters, ${bad} places not clear`);
