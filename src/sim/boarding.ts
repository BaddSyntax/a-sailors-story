/* Men going aboard a helicopter on deck and leaving it on land, one after another. */

/** Seconds between one man and the next through the door, and how fast they go, m/s. */
export const PACE = 0.65, TROT = 2.4;
/** Has a ramp at the tail; the others are left through the side doors. */
export const ramped = (id: string) => /^(mv22|ch53|ch46|ch47|merlin|nh90|superfrelon)/.test(id);
/** A stick of men on its way from a door of the ship to the helicopter: how many, since when, and the way, which ends inside it. */
export interface Stick { n: number; t0: number; way: [number, number][] }
const leg = (a: [number, number], b: [number, number]) => Math.hypot(b[0] - a[0], b[1] - a[1]);
/** Seconds until the last of them is in. */
export const allIn = (s: Stick) => s.n * PACE + s.way.slice(1).reduce((q, p, i) => q + leg(s.way[i], p), 0) / TROT;
/** Where one of them is, and which way he goes: nowhere before he comes out of the door, nor once he is in. */
export function walks(s: Stick, i: number, t: number): { x: number; y: number; r: number } | null {
  let d = (t - s.t0 - i * PACE) * TROT; if (d < 0) return null;
  for (let k = 1; k < s.way.length; k++) { const a = s.way[k - 1], b = s.way[k], l = leg(a, b); if (d < l) return { x: a[0] + ((b[0] - a[0]) * d) / l, y: a[1] + ((b[1] - a[1]) * d) / l, r: Math.atan2(b[1] - a[1], b[0] - a[0]) }; d -= l; } return null;
}
/** The way to a helicopter of this length standing at x, y and heading r: up the ramp from behind, or in at the side they come from. */
export function toHelo(door: [number, number], x: number, y: number, r: number, id: string, len: number): [number, number][] {
  const c = Math.cos(r), s = Math.sin(r); if (ramped(id)) return [door, [x - c * (len * 0.5 + 4), y - s * (len * 0.5 + 4)], [x - c * len * 0.3, y - s * len * 0.3]];
  const side = (door[0] - x) * -s + (door[1] - y) * c > 0 ? 1 : -1; return [door, [x - s * side * 5 + c, y + c * side * 5 + s], [x - s * side * 0.6 + c, y + c * side * 0.6 + s]];
}
