import type { P2 } from './geo.ts';
import { clamp, smooth } from '../sim/math.ts';

/** The conning tower as the sea meets it: front and back edges as [height, x], half width, and where the attack periscope stands. */
export interface SailLine { lead: P2[]; trail: P2[]; w: number; scope: number; /** periscopes and masts drawn raised: x and height of the tip */ tips?: P2[] }
/** What breaks the surface, and how strongly, 0 to 1. */
export interface Breaks { hull: number; /** sail, or mast once the sail is under */ k: number; mast: boolean; /** leading edge, chord and half width at the water */ x: number; c: number; b: number; /** height the periscope must reach above the water, 0 when it is down */ scope: number }

const at = (p: P2[], z: number) => { if (z <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (z <= p[i][0]) return p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * (z - p[i - 1][0])) / (p[i][0] - p[i - 1][0]); return p[p.length - 1][1]; };
/** Deepest at which a periscope still reaches the air: the same figure the lookouts use. */
export const SCOPE_DEPTH = 14;
/** As a boat goes down her bow wave fades while the casing is awash, the sail takes over, and last a periscope trails its feather. */
export function breaks(s: SailLine, depth: number): Breaks {
  const deck = Math.max(0.8, s.lead[0][0]), top = Math.max(s.lead[s.lead.length - 1][0], s.trail[s.trail.length - 1][0]), z = clamp(depth, deck, top);
  const hull = 1 - smooth(deck * 0.4, deck + 0.35, depth), sail = smooth(deck * 0.4, deck + 0.35, depth) * (1 - 0.6 * smooth(top - 1, top, depth));
  const scope = depth > top - 0.6 && depth < SCOPE_DEPTH ? 0.9 * (1 - smooth(SCOPE_DEPTH - 0.8, SCOPE_DEPTH, depth)) : 0;
  if (depth < top) { const x = at(s.lead, z); return { hull, k: sail, mast: false, x, c: Math.max(0.6, x - at(s.trail, z)), b: s.w * (1 - 0.3 * smooth(top - 0.8, top, depth)), scope }; }
  const m = (s.tips ?? []).filter((t) => t[1] > depth + 0.05).sort((a, b) => b[0] - a[0])[0], x = scope && (!m || s.scope > m[0]) ? s.scope : m ? m[0] : s.scope;
  return { hull: 0, k: 0.4 * Math.max(scope / 0.9, ...(s.tips ?? []).map((t) => clamp((t[1] - depth) / 0.6, 0, 1))), mast: true, x: x + 0.25, c: 0.5, b: 0.2, scope };
}
