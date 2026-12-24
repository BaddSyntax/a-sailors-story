import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { antrim, leander } from './hulls_nato.ts';
import { kashin, kronstadt } from './hulls_rus2.ts';
import { grisha } from './hulls_rus3.ts';
import { dome } from './mounts_mod.ts';
import { crt, digits, dish, heliDeck, lattice, panel, whip, windows } from './hulls_mod.ts';
import { DK, GLASS, WHITE, boats, bridge, finish, lay, two, vents } from './kit.ts';
import type { Entry } from './kit.ts';
import { hangar, stackGT } from './hulls_cw.ts';
import { mk34, mk37 } from './hulls_ww2b.ts';
import type { Yard } from './yard.ts';
import { face } from './hulls_late.ts';

const RNG = hex(0x727b7f), HSF = hex(0x7d8587), USN = hex(0x5e6d7c), USDECK = hex(0x46545f), RN = hex(0x737f84), WAP = hex(0xa9b4b2), KM = hex(0x8d9496), IJN = hex(0x62696c), USN8 = hex(0x808a8f), USD8 = hex(0x535b60), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GOLD = hex(0xc9b34a);
const pole = (y: Yard, x: number, z: number, top: number, w = 3) => { const g = y.g, p = y.p; g.tube([x, 0, z], [x, 0, top], 0.42, 0.15, p.steel, 9); g.tube([x, -w, z + (top - z) * 0.72], [x, w, z + (top - z) * 0.72], 0.1, 0.1, p.steel, 5); };
const crow = (y: Yard, x: number, z: number) => { y.g.cyl(x, 0, z, z + 1.4, 1.2, 1.3, y.p.steel, y.p.roof); };

// ---- First World War ---------------------------------------------------------------------

// ---- Second World War --------------------------------------------------------------------

// ---- Cold War ----------------------------------------------------------------------------
// ---- Cold War ----------------------------------------------------------------------------
// ---- The present day ---------------------------------------------------------------------

const e = (f: Entry['f'], paint: string, funnels: V3[] = []): Entry => ({ f, paint, funnels }); void ((g: Geo) => g);
export const HULLS_NEW: Record<string, Entry> = {
  antrim: e(antrim, 'rn80', [[13.7, 0, 18.3], [-11.9, 0, 17]]), leander: e(leander, 'rn80', [[-1.9, 0, 16.2]]), kashin: e(kashin, 'ussr', [[4.6, 3.4, 14], [4.6, -3.4, 14], [-27.4, 3.4, 12.2], [-27.4, -3.4, 12.2]]), kronstadt: e(kronstadt, 'ussr', [[-12.6, 0, 18]]), grisha: e(grisha, 'ussr', [[-4.6, 1, 6.6]]), 
};