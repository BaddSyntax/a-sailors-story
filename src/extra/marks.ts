import type { V3 } from '../render/geo.ts';
import type { Tri } from '../render/airmarks.ts';

/** What a marking is drawn with. */
export interface BadgeKit { ring: (o: Tri[], r0: number, r1: number, c: V3, lay?: number) => void; star: (o: Tri[], r: number, c: V3, lay?: number, k?: number, n?: number) => void; rect: (o: Tri[], x0: number, x1: number, y0: number, y1: number, c: V3, lay?: number) => void }
export type ExtraBadge = never;
export const badges = (_: BadgeKit): Record<ExtraBadge, (o: Tri[]) => void> => ({});
export const MARKS_X: Record<string, () => ExtraBadge> = {};
export const FLAGS_X: Record<string, [number, number, number, number, number][]> = {};
