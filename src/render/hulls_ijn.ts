import { hex } from './geo.ts';
import type { V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard } from './yard.ts';

const both = (f: (s: number) => void) => { f(1); f(-1); }, BOOT = hex(0x1f2022), RED = hex(0x6a2f2a), WHITE = hex(0xc6c8c2), CRIMSON = hex(0x97322c);



export const HULLS_IJN: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
};
