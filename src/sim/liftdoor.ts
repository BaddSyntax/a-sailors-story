import type { DeckSpec } from './deck.ts';

/** The opening in the ship's side at a lift on the edge: from x0 to x1, z0 to z1. `y` is how far out the edge of the deck is there, which is as far in as the lift comes. */
export function doorOf(s: DeckSpec, q: DeckSpec['lifts'][number]) {
  const x0 = q.x - q.l / 2 + 0.6, x1 = q.x + q.l / 2 - 0.6 - (q.cut ?? 0) * 0.4, z0 = s.hangar.z, top = roofOf(s); return { x0, x1, z0, z1: Math.min(top - 0.35, z0 + 7), y: Math.abs(q.y) - q.w / 2 };
}
/** Underside of the deck above the hangar. */
export const roofOf = (s: DeckSpec) => Math.min(s.z - 1.5, s.hangar.z + 7.4);
