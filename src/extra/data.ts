import type { Amph, CraftRow } from '../sim/landing.ts';
import type { Vehicle } from '../sim/vehicles.ts';

/* A place to add units of your own. The files in this folder add nothing. A folder `private` beside `src`, with files of the same names and exports, takes their place when the game is built, run or tested with the condition `private` (see tools/build.mjs). That folder is not part of this repository. */
export type ExtraNation = never;
/** As SLBM in sim/hatches.ts. */
export const SLBM_X: Record<string, string> = {};
/** Ids of added ships and aircraft that come out of stories. They are only listed under Fiction. */
export const MADE_UP = { ships: '', planes: '' };
export const CRAFTS_X: CraftRow[] = [];
export const AMPH_X: Record<string, Amph> = {};
export const VEHICLES_X: Record<string, Vehicle> = {};
/** As WHEELS in sim/wheels.ts. */
export const WHEELS_X: Record<string, [number, number, number]> = {};
/** As CAPS in sim/deckcaps.ts. */
export const CAPS_X: Record<string, [number, number]> = {
};
/** Deck outlines, as in footprint.ts. */
export const SLICES_X: Record<string, [number[], number[]]> = {};
/** Weapons by ship, as in carries.ts. */
export const CARRIES_X = '';
/** Number of propeller shafts, where it cannot be told from the text. */
export const SHAFTS_X: Record<string, number> = {};
