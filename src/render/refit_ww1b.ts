import { K, hex, shade } from './geo.ts';
import type { V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Slip, at, disc, oct, sym } from './slip.ts';
import { ARMS, HSF, RED, RNG, basis, boom, bridge, ground, pfahl, plate, ports, swan, top, tower, two } from './refit_ww1.ts';
import type { Entry } from './refit_ww1.ts';

/* Cruisers and torpedo craft of 1906 to 1918. */
void K; void Slip; void at; void disc; void sym; void HSF; void RED; void RNG; void ARMS; void basis; void boom; void bridge; void ground; void pfahl; void plate; void ports; void swan; void top; void tower; void two; void oct; void hex; void shade; type V = V3 | ShipClass; void (0 as unknown as V);
export const REFIT_WW1B: Record<string, Entry> = {};
