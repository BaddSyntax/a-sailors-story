import type { V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import type { Yard } from './yard.ts';

/* Ships of 1906 to 1918, set out from drawings. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
export const REFIT_WW1: Record<string, Entry> = {};
