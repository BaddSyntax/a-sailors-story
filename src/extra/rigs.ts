import type { Matrix4 } from 'three';
import type { Geo } from '../render/geo.ts';

/** One leg of a machine that walks. `x`, `y`, `z`: the hip. `ph`: where in its stride this leg is, 0 to 1. */
export interface Leg { g: Geo; x: number; y: number; z: number; ph: number; reach: number; pair?: boolean }
/** A machine that changes its shape. Shapes are numbered from 0, and `t` runs between them. */
export interface Shifter { shapes: string[]; pose(t: number): { g: Geo; m: Matrix4 }[]; /** lowest point at that moment, m */ lowest(t: number): number }
/** A bow that tips up over a ramp in several lengths. */
export interface Nose { hinge: [number, number]; n: number; l: number; x: number; z: number; cheeks(inside: boolean): Geo; door(): Geo; ramp(i: number): Geo }
export const NOSE: Nose | null = null;
export function walker(id: string, _crouch = false): { hull: Geo; legs: Leg[] } { throw new Error('no walker ' + id); }
/** How far a leg has swung forward and how high it is lifted, radians, `t` strides along; then for one of a pair its swing about the hip and its lift in m. */
export function stride(_l: Leg, _t: number, _amp: number): [number, number, number, number] { return [0, 0, 0, 0]; }
/** The machine an encyclopedia page can change, and the shape that page starts with. */
export const shifterOf = (_id: string): { s: Shifter; at: number } | undefined => undefined;
