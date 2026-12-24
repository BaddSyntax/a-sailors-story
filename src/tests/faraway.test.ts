import test from 'node:test';
import assert from 'node:assert/strict';
import { WEAPONS } from '../sim/weapons.ts';
import { mountModel } from '../render/mounts.ts';
import { farBarrel } from '../render/coarse.ts';

/** The squares of a grid of `s` metres that a shape covers, seen from above. */
const cover = (p: number[], s: number) => {
  const S = new Set<number>();
  for (let i = 0; i < p.length; i += 9) {
    const X = [p[i], p[i + 3], p[i + 6]], Y = [p[i + 1], p[i + 4], p[i + 7]];
    for (let a = Math.floor(Math.min(...X) / s); a <= Math.max(...X) / s + 1; a++) for (let b = Math.floor(Math.min(...Y) / s); b <= Math.max(...Y) / s + 1; b++) {
      const x = a * s, y = b * s; let q = 0; for (let k = 0; k < 3; k++) { const l = (k + 1) % 3, c = (X[l] - X[k]) * (y - Y[k]) - (Y[l] - Y[k]) * (x - X[k]); q |= c > 1e-9 ? 1 : c < -1e-9 ? 2 : 0; } if (q !== 3) S.add(a * 10000 + b);
    }
  }
  return S;
};
test('missiles and rockets on their launchers keep their outline when seen from far off', () => {
  const bad: string[] = []; let n = 0;
  for (const id of Object.keys(WEAPONS)) {
    const w = WEAPONS[id]; if (w.kind !== 'msl' && !['lcrocket', 'ukup', 'bm14'].includes(id)) continue; const m = mountModel(id, 'USA'); if (!m.barrel) continue; n++;
    const f = farBarrel(m.barrel, w.kind === 'gun'), A = cover(m.barrel.p, 0.06), B = cover(f.p, 0.06); let both = 0; for (const k of A) if (B.has(k)) both++;
    const like = both / (A.size + B.size - both); if (like < 0.75) bad.push(`${id} ${like.toFixed(2)}`); assert.ok(f.p.length / 9 < 2500, `${id} has ${f.p.length / 9} triangles far off`);
  }
  assert.ok(n > 40, String(n)); assert.deepEqual(bad, []);
});
