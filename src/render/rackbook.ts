import type { V3 } from './geo.ts';
/** A place under an aircraft where a weapon hangs, as its drawing has it: middle of the weapon, half its thickness and its length, and the missile drawn there. */
export interface Peg { x: number; y: number; z: number; l: number; r: number; f?: string }
/** While `on`, the builders leave weapons off and note where they would have hung. Tanks and pods stay. */
export const RACK = { on: false, pegs: [] as Peg[], /** length and radius of what the aircraft can carry */ own: [] as [number, number][], /** it has drop tanks in the table of fits, so those in its drawing are left off too */ tanks: false };
/** Whether something in the table of stores is a weapon, and so comes and goes with the load. */
export function isArm(l: number, r: number, f?: string): boolean { return f === 'b' ? false : !!f || r < 0.13 || (l < 2.7 && r < 0.24) || (RACK.tanks && l >= 2.5 && r >= 0.2) || RACK.own.some(([a, b]) => Math.abs(l / a - 1) < 0.14 && Math.abs(r / b - 1) < 0.3); }
/** Notes a weapon instead of drawing it. True if it is to be left out. */
export function peg(at: V3, l: number, r: number, f?: string): boolean { if (!RACK.on || !isArm(l, r, f)) return false; RACK.pegs.push({ x: at[0], y: at[1], z: at[2], l, r, f: f === 'b' ? undefined : f }); return true; }
