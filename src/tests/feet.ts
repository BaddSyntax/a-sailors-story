/* Prints where the wheels of every carrier aircraft touch the deck, for src/sim/wheels.ts: node src/tests/feet.ts [types] */
import { plane } from '../render/planes.ts';
import { AIRWINGS } from '../sim/footprint.ts';
/** Rearmost and foremost point on the ground, and half the track, m. */
export function touch(id: string): [number, number, number] {
  const p = plane(id, 'folded').p; let z = 1e9; for (let i = 2; i < p.length; i += 3) z = Math.min(z, p[i]); let a = 1e9, b = -1e9, t = 0; for (let i = 0; i < p.length; i += 3) if (p[i + 2] < z + 0.1) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); t = Math.max(t, Math.abs(p[i + 1])); }
  return [a, b, t].map((q) => Math.round(q * 100) / 100) as [number, number, number];
}
if (process.argv[1]?.endsWith('feet.ts')) for (const id of process.argv.length > 2 ? process.argv.slice(2) : AIRWINGS) console.log(`  ${id}: [${touch(id).join(', ')}],`);
