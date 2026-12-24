import type { P2 } from './geo.ts';

/** Outline of a lift, drawn in by a margin, counter-clockwise from above. Its inner fore corner may be cut off, as on American edge lifts. */
export function liftShape(q: { x: number; y: number; l: number; w: number; cut?: number }, m: number): P2[] {
  const s = Math.sign(q.y) || 1, a = q.x - q.l / 2 + m, b = q.x + q.l / 2 - m, i = s * (Math.abs(q.y) - q.w / 2 + m), o = s * (Math.abs(q.y) + q.w / 2 - m), c = q.cut ?? 0, k = m * 0.4;
  const r: P2[] = c ? [[a, i], [b - c + k, i], [b - c + k, i + (o - i) * 0.4], [b, i + (o - i) * 0.72], [b, o], [a, o]] : [[a, i], [b, i], [b, o], [a, o]];
  return s > 0 ? r : r.reverse();
}
