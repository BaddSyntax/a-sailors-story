import type { Geo, V3 } from '../render/geo.ts';

/** Something standing in a hold: a craft or walker, where, and which way it faces, rad. */
export interface Berth { kind: string; x: number; y: number; z: number; r?: number }
/** One level inside a ship. It is seen with everything above `top` taken away, and the boxes of `cuts` (two corners each) hollowed out below that. */
export interface Level { name: string; z: number; top: number; cuts: [V3, V3][]; draw(g: Geo): void; berths: Berth[] }
/** Ships whose inside is drawn level by level, topmost first. */
export interface Hold { x0: number; x1: number; levels: Level[]; /** what is seen through the open bow besides the craft lined up to leave */ front?: { draw(g: Geo): void; berths: Berth[] } }
export const HOLDS: Record<string, Hold> = {};
