import '../sim/weapons_unbuilt.ts';
import { rowOf } from './mountkit.ts';
import { MEDIUM } from './mounts_medium.ts';
import { turret } from './mounts_turret.ts';
import type { Turret } from './mounts_turret.ts';
import type { MountModel, Paint } from './mounts.ts';

/* Turrets of capital ships that were never finished. Data in sim/weapons_unbuilt.ts. Shapes follow the turret drawings of the designs where the books have one, otherwise the nearest turret of the same maker, scaled to the gun. */
const T = (o: Turret) => (p: Paint) => turret(p, o);
const de: Partial<Turret> = { nose: 0.55, roof: 0.76, lean: 0.35, sill: 0.12, back: 0.7, port: 0.9 }, hsf: Partial<Turret> = { nose: 0.6, fc: 1.8, bc: 3, tail: 0.42, cut: 1.8, sill: 0.25, roof: 0.8, lean: 0.4, back: 0.9 }, ijn: Partial<Turret> = { nose: 0.62, roof: 0.92, lean: 0.6, sill: 0.35 };
const us: Partial<Turret> = { nose: 0.62, cut: 1.6, sill: 0.3, fc: 1.7, bc: 2.8, tail: 0.55, roof: 0.96, tube: { bag: 1.2 } };
Object.assign(MEDIUM, {
  uk16_45m2: T({ f: 6.4, b: 9.4, w: 6.0, h: 3.7, cal: 0.406, l: 14.6, ys: rowOf(3, 2.44), nose: 0.76, cut: 0.9, sill: 0.35, fc: 1.7, bc: 2.8, tail: 0.68, roof: 0.96, lean: 0.8, ear: [-6.6, 1.2, 0.95], hoods: [[1.4, 4.4], [1.4, -4.4]], tube: { bag: 0.9 } }),
  uk18_45tr: T({ f: 7.2, b: 10.4, w: 6.8, h: 4.1, cal: 0.457, l: 16.8, ys: rowOf(3, 2.8), nose: 0.7, cut: 0.4, sill: 0.4, fc: 2.1, bc: 3.3, tail: 0.62, roof: 0.93, lean: 0.75, fall: 0.6, ear: [-7.4, 1.1, 1.05], hoods: [[1.3, 5], [1.3, -5]], tube: { bag: 0.9 } }),
  uk20_42t: T({ f: 5.9, b: 9.0, w: 5.7, h: 4.3, cal: 0.508, l: 16.2, ys: rowOf(2, 3.3), nose: 0.58, cut: 0.9, sill: 0.3, fc: 2.4, bc: 3.6, tail: 0.5, roof: 0.96, lean: 0.8, fall: 0.6, hoods: [[0.2, 3.4], [0.2, -3.4]], over: [-6.4, 2.8, 0.8], tube: { k: [0.25, 0.5, 0.75] } }),
  us16_50t: T({ ...us, f: 5.2, b: 7.6, w: 4.7, h: 3.4, cal: 0.406, l: 15.8, ys: rowOf(2, 2.7), ear: [-4.8, 1.2, 0.85], sides: [[1.9, 1.5]] }),
  us16_50o: T({ ...us, f: 5.9, b: 8.6, w: 5.9, h: 3.5, cal: 0.406, l: 15.8, ys: rowOf(3, 2.6), nose: 0.7, tail: 0.62, ear: [-5.6, 1.2, 0.9], sides: [[2.2, 1.6]] }),
  us18_50tr: T({ ...us, f: 6.8, b: 9.8, w: 6.8, h: 4.0, cal: 0.457, l: 17.8, ys: rowOf(3, 3.0), nose: 0.7, tail: 0.62, cut: 1.9, ear: [-6.6, 1.3, 1.0], sides: [[2.6, 1.8]] }),
  jp46_45t: T({ ...ijn, f: 6.1, b: 9.0, w: 5.7, h: 4.1, cal: 0.46, l: 16.2, ys: rowOf(2, 3.0), cut: 1.9, fc: 2.2, bc: 3.1, tail: 0.58, ear: [-6.2, 1.4, 1.05], hoods: [[1.6, 3.6], [1.6, -3.6]], tube: { bag: 1.7 } }),
  jp51_45t: T({ ...ijn, f: 7.4, b: 10.4, w: 7.1, h: 4.6, cal: 0.51, l: 18, ys: rowOf(2, 4.2), nose: 0.66, cut: 2.3, fc: 2.4, bc: 3.5, tail: 0.66, ear: [-7.4, 1.4, 1.15], hoods: [[2.2, 4.9], [2.2, -4.9], [-3.9, 0]], tube: { bag: 1.9, k: [0.25, 0.45, 0.7] } }),
  de406_52t: T({ ...de, f: 6.0, b: 8.8, w: 5.7, h: 4.1, cal: 0.406, l: 16.4, ys: rowOf(2, 2.95), fc: 1.8, bc: 3.4, tail: 0.58, cut: 2.4, ear: [-5.6, 1.2, 1.0], hoods: [[1, 2.9], [1, -2.9]], tube: { bag: 1.5, k: [0.28, 0.5] } }),
  de42_45t: T({ ...hsf, f: 5.9, b: 8.1, w: 5.5, h: 3.7, cal: 0.42, l: 14.8, ys: rowOf(2, 3.0), hoods: [[1.1, 3.2], [1.1, -3.2]], over: [-4, 2.2, 0.55] }),
  fr340_45q: T({ f: 5.6, b: 7.6, w: 5.9, h: 3.3, cal: 0.34, l: 12.1, ys: [2.95, 1.05, -1.05, -2.95], nose: 0.72, fc: 1.9, bc: 3.2, tail: 0.5, cut: 0.6, sill: 0.2, roof: 0.95, lean: 0.8, hoods: [[1, 3.6], [1, -3.6], [-3.2, 0]] }),
  fr380_45tr: T({ f: 6.0, b: 9.4, w: 6.2, h: 3.9, cal: 0.38, l: 15.2, ys: rowOf(3, 2.45), nose: 0.74, cut: 0.8, sill: 0.3, fc: 1.7, bc: 3.2, tail: 0.6, roof: 0.92, lean: 0.7, ear: [-6.4, 1.2, 0.95], hoods: [[1.4, 4.2], [1.4, -4.2]], tube: { bag: 0.9 } }),
  it381_40t: T({ f: 5.2, b: 7.4, w: 4.8, h: 3.5, cal: 0.381, l: 12.4, ys: rowOf(2, 2.5), nose: 0.56, cut: 1.6, sill: 0.2, fc: 2.2, bc: 3.2, tail: 0.48, roof: 0.86, lean: 0.5, hoods: [[0.6, 2.9], [0.6, -2.9]], over: [-3.6, 2.2, 0.6] }),
  ru406_45q: T({ f: 6.6, b: 9.6, w: 7.6, h: 3.9, cal: 0.406, l: 14.4, ys: rowOf(4, 2.7), nose: 0.74, cut: 1.6, sill: 0.35, fc: 1.8, bc: 3.0, tail: 0.66, roof: 0.92, lean: 0.4, ear: [-6.2, 1.2, 1.0], hoods: [[1.4, 5.2], [1.4, -5.2]] }),
  ru406_50tr: T({ f: 7.0, b: 10.2, w: 6.6, h: 4.1, cal: 0.406, l: 16.4, ys: rowOf(3, 2.8), nose: 0.7, cut: 2.1, sill: 0.3, fc: 2.0, bc: 3.2, tail: 0.66, roof: 0.9, lean: 0.55, ear: [-6.8, 1.3, 1.0], hoods: [[1.7, 4.4], [1.7, -4.4]], tube: { bag: 1.1 } }),
  ru305_54tr: T({ f: 5.8, b: 8.4, w: 5.3, h: 3.5, cal: 0.305, l: 13.4, ys: rowOf(3, 2.24), nose: 0.7, cut: 1.8, sill: 0.3, fc: 1.7, bc: 2.8, tail: 0.66, roof: 0.9, lean: 0.55, ear: [-5.6, 1.1, 0.85], hoods: [[1.4, 3.5], [1.4, -3.5]], tube: { bag: 0.9 } }),
  ru305_61tr: T({ f: 6.2, b: 9.2, w: 5.8, h: 3.8, cal: 0.305, l: 15.6, ys: rowOf(3, 2.4), nose: 0.7, cut: 2.2, sill: 0.3, fc: 1.7, bc: 2.8, tail: 0.7, roof: 0.88, lean: 0.5, over: [-5.6, 5.3, 0.9], tube: { bag: 1.2 } }),
  ru152_57t: T({ f: 3.2, b: 4.6, w: 2.8, h: 2.7, cal: 0.152, l: 7.2, ys: rowOf(2, 1.6), nose: 0.7, cut: 1.3, sill: 0.3, fc: 1.0, bc: 1.6, tail: 0.66, roof: 0.9, lean: 0.55, ear: [-2.7, 0.7, 0.5], tube: { bag: 0.6 } }),
  ru100_56t: T({ f: 2.3, b: 2.9, w: 2.15, h: 2.45, cal: 0.1, l: 4.5, ys: rowOf(2, 0.9), nose: 0.7, cut: 1.0, sill: 0.35, fc: 0.7, bc: 0.9, tail: 0.7, roof: 0.88, lean: 0.5, port: 1.6, hoods: [[-0.6, 1.0]], tube: { bag: 0.4 }, doors: 'side' }),
  ru37q: T({ f: 1.6, b: 1.9, w: 1.6, h: 2.0, cal: 0.037, l: 1.9, ys: rowOf(4, 0.42), nose: 0.75, cut: 0.8, sill: 0.35, fc: 0.4, bc: 0.5, tail: 0.75, roof: 0.88, lean: 0.5, port: 1.8, tube: { fat: 1.2, brake: 'cone' }, vents: 0, doors: 'side' }),
  nl120_45t: T({ f: 2.3, b: 2.9, w: 2.15, h: 2.5, cal: 0.12, l: 4.3, ys: rowOf(2, 0.9), nose: 0.7, cut: 1.0, sill: 0.35, fc: 0.7, bc: 0.9, tail: 0.7, roof: 0.88, lean: 0.5, port: 1.5, hoods: [[-0.6, 1.0]], doors: 'side' }),
} satisfies Record<string, (p: Paint) => MountModel>);
