import type { ShipClass } from './shipdef.ts';
import { loaded } from './shiploads.ts';
import { asSister } from './sisters.ts';
import { wingsOf } from './wings.ts';

/** What can be chosen about a ship once her class is: which of the sisters, what she carries in her launchers, and which air group. */
export interface Outfit { /** full name of one of the class */ name?: string; load?: string; /** place in the list of `wingsOf` */ wing?: number }
export function outfit(c: ShipClass, o: Outfit = {}): ShipClass { let r = loaded(asSister(c, o.name), o.load); const w = o.wing ? wingsOf(c)[o.wing] : undefined; if (w) r = { ...r, air: w.air }; return r; }
