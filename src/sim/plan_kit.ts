/** Small helpers for plans of today's ships. */
import type { Part } from './shipplan.ts';

/** Radar panels let into the walls of a house. `box`: from, to and width of the house as in its plan, `z`: foot of the panels against the roof of that house, m, so below 0. `dirs`: bearings; those off the beam or the axis sit on the cut corners. */
export function faces(id: string, dim: [number, number, number], box: [number, number, number], z: number, o: { ch?: number; /** how far the leaning wall has come in at this height, m */ in?: number; dirs?: number[] } = {}): Part[] {
  const [L, B] = dim, [a, b, w] = box, ch = o.ch ?? 0, i = o.in ?? 0.4, x = (m: number) => Math.round((m / L) * 1e4) / 100, y = (m: number) => Math.round((w - m / (B / 2)) * 1000) / 1000, m = (a + b) / 2;
  return (o.dirs ?? [45, 135]).map((d): Part => d === 0 ? ['g', id, b - x(i), 0, z, 0] : d === 180 ? ['g', id, a + x(i), 0, z, 180] : d === 90 ? ['g', id, m, y(i), z, 90] : d < 90 ? ['g', id, b - x(ch / 2 + i), y(ch / 2 + i), z, d] : ['g', id, a + x(ch / 2 + i), y(ch / 2 + i), z, d]);
}
/** Canisters that fire over both sides, one battery on each beam a little way apart. */
export const abeam = (id: string, x: [number, number], y = 0.24, z = 0.05): [string, number, number, number, { side: 1 | -1; face: number }][] => [[id, x[0], y, z, { side: 1, face: 90 }], [id, x[1], y, z, { side: -1, face: 90 }]];
/** An upright launcher let into the deck. */
export const cells = (id: string, x: number, y = 0, z = 0.05): [string, number, number, number, { one: 1; face: number }] => [id, x, y, z, { one: 1, face: 0 }];
/** The usual layout of a smooth-sided escort, aft to forward: landing deck, hangar, low middle part, main house, a second level, bridge, tower, mast with its radar, funnel; then whatever else she carries. Widths are shares of the beam. */
export interface Escort { /** middle and radius */ deck?: [number, number]; /** from, to, height */ hang?: [number, number, number]; /** height of the part between hangar and main house */ mid?: number; /** from, to, height */ house: [number, number, number]; /** height of the second level */ tier?: number; /** from, to, roof above water */ br: [number, number, number]; /** from, to, width, height, corner */ tower?: [number, number, number, number, number]; /** position, top, height of the radar platform, radius, radar */ mast?: [number, number, number, number, string?]; /** position, top, length, width, distance from the middle line */ fun?: [number, number, number, number, number?]; /** share of the beam the houses take, 0.96 if absent */ w?: number }
export function escort(o: Escort, ...more: Part[]): Part[] {
  const w = o.w ?? 0.96, [a, b, h] = o.house, r: Part[] = [];
  if (o.deck) r.push(['p', o.deck[0], o.deck[1]]); if (o.hang) r.push(['h', o.hang[0], o.hang[1], w, o.hang[2], { lean: 0.8 }]);
  if (o.mid) r.push(['h', o.hang ? o.hang[1] : a - 18, a, w - 0.02, o.mid, { lean: 0.4 }]);
  r.push(['h', a, b, w, h, { lean: 0.9, ch: 1.8 }]); if (o.tier) r.push(['h', a + 0.8, b - 1.6, w - 0.13, o.tier, { lean: 0.4 }]);
  r.push(['b', o.br[0], o.br[1], w - 0.17, 'mod', 1, { top: o.br[2] }]);
  if (o.tower) r.push(['h', o.tower[0], o.tower[1], o.tower[2], o.tower[3], { ch: o.tower[4], lean: o.tower[3] * 0.12 }]);
  if (o.mast) { const [x, top, at, R, g] = o.mast; r.push(['m', x, top, 'tower', { r: R, at, yards: [at - 1.6, R * 1.9 + 0.6] }]); if (g) r.push(['g', g, x, 0, at + 0.2]); }
  if (o.fun) r.push(['f', o.fun[0], o.fun[1], o.fun[2], o.fun[3], { cap: 'box', ...(o.fun[4] ? { y: o.fun[4] } : {}) }]);
  return [...r, ...more];
}
