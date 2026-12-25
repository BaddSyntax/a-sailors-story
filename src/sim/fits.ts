import { FITS_US } from './fits_us.ts';
import { FITS_ROW } from './fits_row.ts';

/** Guns on an aircraft. x is metres aft of the nose, y to one side (both sides if `both`), z up from the body axis. */
export interface AirGun { name: string; n: number; x: number; y: number; z: number; both?: boolean; /** fwd fixed ahead, turret, side out of the side, aft, down */ aim: 'fwd' | 'turret' | 'side' | 'aft' | 'down'; /** guards the aircraft instead of attacking with it */ def?: boolean }
/** Weapons bay: from x to x aft of the nose, half its width, and how many side by side. */
export interface Bay { x0: number; x1: number; w: number; n?: number; /** weapons sit on a turning launcher */ rotary?: boolean }
/** What an aircraft is fitted with besides its loads. */
export interface Fit { guns?: AirGun[]; bays?: Bay[]; /** drop tanks: distance from the middle (both sides unless 0) and litres in each */ tanks?: [number, number][]; /** men jump from the sides, or walk out over a ramp in the tail */ doors?: { side?: number; ramp?: boolean } }
export const FITS: Record<string, Fit> = { ...FITS_ROW, ...FITS_US };
/** Litres of fuel in all the drop tanks together. */
export const tankage = (id: string) => (FITS[id]?.tanks ?? []).reduce((s, [y, l]) => s + l * (y ? 2 : 1), 0);
