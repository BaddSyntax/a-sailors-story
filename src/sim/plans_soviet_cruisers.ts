import type { Plan } from './shipplan.ts';
import { PLANS_RUSSIA3 } from './plans_russia3.ts';

/* Soviet cruisers: the last with guns, their missile and command conversions, and the later nuclear ships of the Kirov class. */
const sver = PLANS_RUSSIA3.find((p) => p.id === 'sverdlov')!;
/** Everything of the Sverdlov from the after funnel forward. */
const fore: Plan['parts'] = [
  ['h', 41, 57.6, 0.34, 3.6], ['h', 56, 77, 0.46, 3.4, { r: 1 }], ['h', 54.8, 63, 0.4, 3], ['h', 60.8, 71, 0.48, 3, { r: 1 }], ['b', 61.6, 70, 0.46, 'late', 2, { top: 18.4, r: 1 }], ['h', 63.4, 68.8, 0.3, 3.2, { r: 2 }], ['h', 64, 68.4, 0.24, 2.8, { r: 2 }], ['g', 'sunvisor', 66.4, 0, 0.6],
  ['f', 43.4, 22.4, 6.6, 4.6, { cap: 'slant', base: 1.2 }], ['f', 59.2, 23.8, 6.6, 4.6, { cap: 'slant', base: 1.2 }], ['m', 63.2, 44, 'tripod', { at: 31, r: 1.3, legs: -1.6, yards: [34, 3.6, 38, 3] }], ['g', 'slimnet', 64.1, 0, 33.4], ['g', 'topbow', 64.2, 0, 37.6],
  ['k', 47.8, 0, 9, 12], ['o', [51.6], 0.42, 11, 0.6], ['o', [49, 54], 0.8, 9, 0.5], ['l', [57.8, 60.6], 0.5, 1.6], ['v', [48.6, 53], 0.3, 0.5], ['w', 90, 0.9],
];
const foreGuns: Plan['guns'] = [['ru152_57', [84.4, 76.6], 0, [0.5, 0.4]], ['ru100_70t', [56, 45.4, 36.6], 0.74], ['ru37t', [72.6, 74.4], 0.38], ['ru37t', [61.4, 65], 0.74], ['ru37t', 68, 0.66]];

const frunze: Plan = {
  id: 'frunze', name: 'Frunze', cls: 'Kirov class, Project 1144.2', batch: ['kirov', 'Frunze', 'One twin 130 mm gun aft in place of two single 100 mm, and no anti-submarine missiles on the bow.'], nation: 'USSR', type: 'CG', role: 'Nuclear missile cruiser', year: 1984, dim: [252, 28.5, 9.1], t: [24300, 28000], kts: 31, power: '150,000 shp, 2 reactors with oil-fired superheat, 2 shafts', crew: 727, range: '14,000 nm at 30 kts', arm: [60, 40, 10, 0.35], air: [['ka27', 3]],
  blurb: 'The second of the class went east round Africa in 1985 and served in the Pacific. After the end of the Union she was renamed Admiral Lazarev, lay idle at her buoy for twenty years and was broken up in 2021.',
  smooth: 1, hull: { z: [0, 6.2, 15.4, 6.3, 16.4, 8.4, 60, 8.7, 78, 8.9, 80, 10, 90, 11.6, 100, 14], rake: 16, bow: 'raked', stern: 'transom', ports: 2, over: 3, sd: 0.8 },
  parts: [
    ['p', 5.2, 8], ['h', 20, 25, 0.4, 2.6, { r: 1 }], ['h', 24.6, 38, 0.5, 5, { ch: 1.6 }], ['h', 25, 36.6, 0.46, 3.4, { ch: 1.2 }], ['h', 38, 61.6, 0.6, 3], ['h', 41, 46.8, 0.52, 3], ['h', 47, 57, 0.62, 5.4, { ch: 1 }],
    ['b', 47.4, 56, 0.62, 'late', 1, { top: 21.8 }], ['h', 56.8, 62, 0.5, 3.4, { ch: 1 }], ['h', 57.4, 61, 0.3, 3], ['h', 62, 68.4, 0.84, 1.8], ['h', 68.4, 78.6, 0.72, 1], ['h', 82.6, 88.6, 0.44, 1.4],
    ['h', 28.8, 32, 0.28, 2.6, { r: 1 }], ['g', 'topdome', 30.4, 0, 0.1], ['h', 50, 53.4, 0.3, 1.6, { r: 1 }], ['g', 'topdome', 51.8, 0, 0.1], ['g', 'kitescreech', 27, 0, 0.1],
    ['m', 34.4, 30.4, 'tower', { at: 30, r: 2.4, yards: [28, 5] }], ['g', 'topsteer', 34.4, 0, 30.8], ['f', 42.6, 34, 10, 9.4, { cap: 'mack', base: 0.7 }], ['m', 45.3, 38.4, 'tower', { at: 38, r: 3.4, yards: [31, 5.6, 35, 4.6] }], ['g', 'toppair', 45.3, 0, 38.8], ['g', 'palmfrond', 55, 0.34, 0.6],
    ['g', 'popgroup', 59, 0.5, 0.1], ['g', 'basstilt', 60, 0.2, 0.1], ['g', 'basstilt', 26, 0.42, 0.1], ['g', 'sideglobe', 46, 0.66, 3], ['g', 'sideglobe', 48.6, 0.72, 4], ['g', 'roundhouse', 36, 0.34, 0.1], ['g', 'punchbowl', 48.8, 0.34, 0.3], ['g', 'pk2', 73.6, 0.8, 0.1],
    ['k', 39, 0.4, 14, -10, 0.6], ['o', [43.4, 50.6], 0.86, 11, 1.4], ['v', [39.4, 57], 0.6, 0.6], ['w', 95, 1.2],
  ],
  guns: [['ssn19', 65.2, 0, 0.05], ['san6', 73.6, 0, 0.05], ['san4', 56.8, 0.72, 0.1], ['ru130_70', 21.8, 0, 0.1], ['rbu6000', 90.4, 0, 0.1], ['rbu1000', 25.4, 0.74, 0.1], ['ak630', [64.6, 67.4], 0.78, 0.2], ['ak630', [10.4, 13], 0.7, 1.2], ['ru533t5', 30, 0.82, 0.05]],
};

export const PLANS_SOVIET_CRUISERS: Plan[] = [
  frunze,
  {
    ...frunze, id: 'pyotrvelikiy', name: 'Pyotr Velikiy', cls: 'Kirov class, Project 1144.2 (Pyotr Velikiy)', batch: ['kirov', 'Pyotr Velikiy', 'Kortik guns with missiles of their own for the Gatlings, Kinzhal aft for the Osa launchers, a phased-array director forward and rockets that kill torpedoes.'], nation: 'Russia', year: 1998, t: [24610, 28200], crew: 840, num: '099',
    blurb: 'Laid down as Yuriy Andropov in 1986 and finished twelve years later by a yard that could hardly pay its workers. She has been flagship of the Northern Fleet for most of the years since.',
    parts: frunze.parts.flatMap((p): Plan['parts'] => (p[0] === 'g' && p[1] === 'topdome' && p[2] === 51.8 ? [['g', 'tombstone', 51.8, 0, 0.1]] : p[0] === 'g' && p[1] === 'popgroup' ? [['g', 'pk10', 59, 0.44, 0.1]] : p[0] === 'g' && p[1] === 'topsteer' ? [['g', 'topplate', 34.4, 0, 30.8]] : p[0] === 'g' && p[1] === 'basstilt' ? (p[2] === 26 ? [['g', 'crosssword', 28.2, 0.36, 0.1]] : []) : [p])),
    guns: [['ssn19', 65.2, 0, 0.05], ['san6', 73.6, 0, 0.05], ['san9', 18, 0.62, 0.05, { face: 180, rounds: 32 }], ['ru130_70', 21.8, 0, 0.1], ['rbu12000', 90.4, 0, 0.1], ['rbu1000', 25.4, 0.74, 0.1], ['kashtan', 66, 0.78, 0.1], ['kashtan', 38, 0.8, 0.8], ['kashtan', 12.4, 0.72, 0.8], ['ru533t5', 30, 0.82, 0.05]],
  },
  {
    ...sver, id: 'dzerzhinski', name: 'Dzerzhinskiy', cls: 'Sverdlov class, Project 70E (missile trials cruiser)', batch: ['sverdlov', 'Dzerzhinskiy, 70E', 'A big twin launcher for the M-2 missile aft, with its Fan Song director, for one triple turret.'], role: 'Missile cruiser', type: 'CG', year: 1962, t: [13500, 16500], crew: 1200,
    blurb: 'The first Soviet ship with an anti-aircraft missile, taken from the army: the same one that brought down Gary Powers. It was ten metres long, burned acid and took its time to load, and no other ship was given it.',
    parts: [['h', 21.6, 29, 0.42, 5.8, { r: 2 }], ['h', 29, 29.8, 0.72, 7.4], ['h', 29.8, 36, 0.46, 5.6, { ch: 0.6 }], ['h', 36, 40.4, 0.36, 7], ['g', 'fansong', 38, 0, 0.1], ['m', 46.6, 43, 'tripod', { at: 31, r: 1.3, legs: 2, yards: [28.4, 3.2] }], ['g', 'bignet', 47.8, 0, 32], ...fore],
    guns: [['san2', 25, 0, 0.1], ['ru152_57', 18.8, 0, 0.5], ...foreGuns, ['minekb', 5.5, 0.33]], labels: { mine: 'Mine rails' },
  },
  {
    ...sver, id: 'zhdanov', name: 'Zhdanov', cls: 'Sverdlov class, Project 68U1 (command cruiser)', batch: ['sverdlov', 'Zhdanov, 68U1', 'A staff and signals ship: a long house and a third mast replaced the upper after turret, with an Osa missile launcher on the roof.'], role: 'Command cruiser', year: 1972, t: [14100, 17000], crew: 1190,
    blurb: 'Rebuilt so that an admiral in the Mediterranean could talk to Moscow by satellite. Seventeen transmitters and sixty receivers took the place of the turret, and her sister Admiral Senyavin got a hangar as well.',
    parts: [['h', 23.4, 28.8, 0.62, 6.6, { ch: 0.4 }], ['h', 28.8, 45.6, 0.5, 3], ['h', 30, 33, 0.24, 7], ['g', 'popgroup', 31.4, 0, 0.1], ['m', 34.4, 30.4, 'lattice', { at: 28, r: 2, yards: [26, 3, 22, 2.6] }], ['g', 'veecone', 34.4, 0, 30.6], ['h', 36, 40.4, 0.36, 2.4], ['m', 46.6, 40, 'tripod', { at: 31, r: 1.3, legs: 2, yards: [28.4, 3.2] }], ['g', 'highsieve', 47.6, 0, 32], ...fore],
    guns: [['ru152_57', 18.8, 0, 0.5], ['san4', 26.8, 0, 0.1], ...foreGuns, ['ru37t', [38.6, 40.4], 0.34], ['ru30t', [56, 58.6], 0.5]],
  },
  {
    ...sver, id: 'senyavin', name: 'Admiral Senyavin', cls: 'Sverdlov class, Project 68U2 (command cruiser)', batch: ['sverdlov', 'Senyavin, 68U2', 'Command ship with a hangar and flight deck for a Ka-25 where both after turrets had stood.'], role: 'Command cruiser', year: 1972, t: [14100, 17000], crew: 1190, air: [['ka25', 1]],
    blurb: 'Flagship of the Pacific Fleet, meant to lose one turret like Zhdanov until the fleet noticed that by taking the second too it could have a helicopter. In 1978 a charge went off in a forward turret on exercise and killed 37 men.',
    parts: [['p', 14.6, 8], ['h', 22.6, 30, 0.8, 8.8, { ch: 0.4 }], ['h', 30, 45.6, 0.5, 3], ['g', 'popgroup', 29.2, 0, 0.8], ['m', 34, 30.4, 'lattice', { at: 28, r: 2, yards: [26, 3, 22, 2.6] }], ['g', 'veecone', 34, 0, 30.6], ['h', 36, 40.4, 0.36, 2.4], ['g', 'bigball', 40.4, 0.34, 2.4], ['m', 46.6, 40, 'tripod', { at: 31, r: 1.3, legs: 2, yards: [28.4, 3.2] }], ['g', 'highsieve', 47.6, 0, 32], ...fore],
    guns: [['san4', 27, 0, 0.1], ...foreGuns, ['ru30t', [24, 28.6], 0.56], ['ru37t', 37.4, 0.32], ['ru30t', [56, 58.6], 0.5]],
  },
  {
    id: 'chapayev', name: 'Chapayev', cls: 'Chapayev class, Project 68K', nation: 'USSR', type: 'CL', role: 'Cruiser', year: 1950, dim: [199, 18.7, 6.9], t: [11130, 14100], kts: 33.5, power: '124,600 shp, 2 shafts', crew: 1184, range: '5,400 nm at 16 kts', arm: [100, 50, 175],
    blurb: 'Seven were laid down before the war and five of them were finished after it, with radar, new flak and engines partly from German makers. The Sverdlovs are the same ship drawn again with a longer hull.',
    hull: { z: [0, 3.4, 26, 3.5, 54, 3.6, 57.4, 5.8, 70, 5.8, 100, 6.8], rake: 3, bow: 'raked', stern: 'cruiser', plank: true, ports: 2 },
    parts: [
      ['h', 23, 28, 0.36, 3.4, { r: 2 }], ['h', 28, 47, 0.5, 5.6, { ch: 1 }], ['h', 28.4, 37, 0.4, 1.6], ['h', 32.4, 36, 0.36, 2.4], ['g', 'sunvisor', 34.2, 0, 0.6], ['f', 40, 18.6, 6, 4.2, { cap: 'slant', base: 1.2 }], ['m', 43.2, 35, 'tripod', { at: 24, r: 1.2, legs: 2, yards: [23, 3] }], ['g', 'seagull', 44.2, 0, 25], ['m', 31, 20.6, 'pole', { yards: [18, 2] }],
      ['h', 55.6, 71.4, 0.5, 4.8, { r: 1 }], ['h', 60, 71, 0.52, 3, { r: 1 }], ['b', 62.6, 70.6, 0.46, 'late', 2, { top: 17, r: 1 }], ['h', 66, 70.4, 0.28, 6, { r: 2 }], ['g', 'sunvisor', 68.4, 0, 0.6], ['f', 60.4, 19.6, 6.4, 4.4, { cap: 'slant', base: 1.2 }], ['m', 65, 35, 'tripod', { at: 27, r: 1.1, legs: -1.4, yards: [30, 3] }], ['g', 'topbow', 65.9, 0, 28.6],
      ['k', 46.6, 0, 8, 12], ['o', [50.6], 0.4, 11, 0.6], ['l', [57, 61], 0.5, 1.6], ['v', [45.6], 0.3, 0.5], ['w', 91, 0.9],
    ],
    guns: [['ru152_57', [81.6, 74.8, 24.8, 18.6], 0, [0.5, 0.3, 0.1, 0.5]], ['ru100_70t', [36.4, 44.6], 0.76], ['ru100_70t', [57, 65], 0.76], ['ru37t', [29.6, 31.6], 0.26], ['ru37t', 38, 0.3], ['ru37t', [62.6, 68.6], 0.6, 0.3], ['ru37t', 47.8, 0.7], ['minekb', 7, 0.4]], labels: { mine: 'Mine rails' },
  },
];
