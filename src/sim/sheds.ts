import { AMPH_SHEDS } from './ships_amph.ts';

/** Landing spots of ships other than carriers. Metres from the middle of the ship, bow forward. */
export interface Shed { /** landing deck height */ z: number; /** middle of the spot */ pad: number; /** hangar door, with a hangar behind each of `ys` */ door?: number; ys: number[]; /** or a lift down to a hangar in the hull */ lift?: number; /** half the beam there */ hb: number; /** door size */ w?: number; h?: number }
const shed = (z: number, pad: number, door: number, ys: number[], hb: number, w = 5.2, h = 4.4): Shed => ({ z, pad, door, ys, hb, w, h });
export const SHEDS: Record<string, Shed> = {
  spruance: shed(9.56, -42.5, -31.1, [0], 8, 6.5, 5), bunkerhill: shed(9.7, -42, -30.5, [3.4, -3.4], 8, 5.4, 4.2), perry: shed(4.29, -53, -42.4, [3.1, -3.1], 6.5), knox: shed(6.86, -42.5, -31.5, [0], 6.2, 6.4, 4.4),
  preble: shed(6.3, -61, -49.8, [4.4, -4.4], 9, 5.2, 5), zumwalt: shed(7.54, -66, -49, [3.1, -3.1], 9.5, 5.4, 4.7),
  exeter: shed(5.36, -53, -44.1, [0], 6.8, 6, 3.9), broadsword: shed(4.16, -55.6, -46.4, [3.1, -3.1], 7, 5.2, 4.3), leander: shed(4.3, -32, -23.6, [0], 5.8, 6, 4), antrim: shed(8.26, -46, -36.5, [0], 7, 6, 3.2), daring: shed(7.24, -60, -46.4, [0], 9, 8, 5.2),
  bremen: shed(4.82, -50, -38.6, [3, -3], 7, 5, 4.6), sachsen: shed(5.77, -57, -42.9, [3.7, -3.7], 8, 5.4, 4.8), dezeven: shed(5.92, -57, -41.7, [0], 8.5, 7.4, 5.4),
  slava: shed(6.58, -86, -72.1, [0], 8.5, 6.6, 3.8), kara: shed(6.1, -78, -65.6, [0], 7.5, 6, 3.8), kronstadt: shed(4.35, -71.6, -58, [0], 7, 6, 3.8), sovremennyy: shed(6.63, -36, -29.5, [0], 7, 7, 4.4), udaloy: shed(6.57, -71.3, -61.5, [3.5, -3.5], 8.5, 5, 4.6), neustrashimy: shed(4.9, -47.4, -33.7, [0], 7, 6.4, 3.8), gorshkov: shed(5.88, -58, -44, [0], 7, 6.6, 5.3),
  nanchang: shed(6.55, -72, -57.7, [4, -4], 9, 5.8, 5.6), kirov: { z: 7.2, pad: -111.5, lift: -94, ys: [0], hb: 12 },
  sheffield82: shed(5.2, -54, -45.25, [0], 6.4, 6, 3.9), argonaut82: shed(4.5, -36.7, -24.95, [0], 5.8, 6, 4), plymouth82: shed(4.7, -32, -23.9, [0], 5.8, 5.4, 4), endurance82: shed(6.1, -36.3, -26.6, [0], 5.4, 5.4, 4.2), fortaustin: shed(11.8, -75.9, -58.5, [4, -4], 11, 6, 5.6),
  ...AMPH_SHEDS,
};
