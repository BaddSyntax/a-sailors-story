import type { Plan } from './shipplan.ts';
import { PLANS_BRITAIN_WW2 } from './plans_britain_ww2.ts';
import { PLANS_BRITAIN_WW1 } from './plans_britain_ww1.ts';
import { PLANS_BRITAIN_OLD } from './plans_britain_old.ts';
import { PLANS_BRITAIN_COLD } from './plans_britain_cold.ts';
import { PLANS_BRITAIN_82 } from './plans_britain_82.ts';
import { PLANS_BRITAIN_CV } from './plans_britain_cv.ts';

export const PLANS_BRITAIN: Plan[] = [
  {
    id: 'warrior', name: 'HMS Warrior', cls: 'Warrior class', nation: 'Britain', type: 'BB', role: 'Broadside ironclad', year: 1861, paint: 'victorian', dim: [115.9, 17.8, 7.9], t: [9137, 9250], kts: 14.1, power: '5,267 ihp, 1 shaft, horizontal single expansion', crew: 707, range: '2,100 nm at 11 kts', arm: [114, 0, 114],
    blurb: 'First ocean-going iron-hulled armoured warship, and faster than anything that could hurt her. She never fired a shot in anger and is afloat at Portsmouth today.',
    hull: { z: [0, 6.6, 100, 6.8], bow: 'clipper', rake: 6.5, stern: 'counter', over: 5, form: 'pre', ent: 0.44, sd: 0.3, ports: 0, plank: true },
    parts: [['m', 15.8, 42, 'rig', { r: 8.5, gaff: 9 }], ['m', 39.7, 52, 'rig', { r: 12.6 }], ['m', 75.8, 50.6, 'rig', { r: 12.2 }], ['f', 51.8, 13.2, 2.2, 2.2], ['f', 61.4, 13.2, 2.2, 2.2], ['h', 45, 47, 0.2, 1.1], ['h', 55.4, 58.2, 0.62, 2.2], ['o', [17, 24.6], 0.96, 8, 0.7], ['o', [44], 0.6, 11, 0.5], ['v', [49, 53.4, 59.6, 63.6], 0.24, 0.45]],
    guns: [['uk68c', [23, 26.8, 30.6, 34.4, 38.2, 42, 45.8, 49.6, 53.4, 57.2, 61, 64.8, 68.6], 0, -0.6, { b: 'main' }], ['uk110c', [72.4, 19.2, 76.2, 15.4], 0, -0.6, { b: 'sec' }]], labels: { main: '68 pounders', sec: '110 pounders' },
  },
  {
    id: 'renown16', name: 'HMS Renown', cls: 'Renown class', nation: 'Britain', type: 'BB', role: 'Battlecruiser', year: 1917, dim: [242, 27.4, 7.8], t: [27650, 30835], kts: 30, power: '112,000 shp, 4 shafts', crew: 967, range: '3,650 nm at 10 kts', arm: [152, 64, 279],
    blurb: 'Fisher\'s last battlecruisers with Repulse: six 15-inch guns, thirty knots and an armoured cruiser\'s belt. Seen here in the Grand Fleet.',
    hull: { z: [0, 5, 29.6, 4.8, 29.6, 6.9, 100, 8], rake: 1.2, sd: 0.26 },
    parts: [['h', 21, 69.4, 0.39, 2.6, { deck: 1 }], ['h', 24.4, 33.4, 0.36, 2.8, { deck: 1 }], ['h', 44, 64.3, 0.44, 2.6, { deck: 1 }], ['h', 57, 64.6, 0.36, 2.3, { r: 1 }], ['b', 57.4, 62.6, 0.32, 'step', 1, { top: 15 }], ['f', 46.7, 24.2, 7.2, 5.4, { cap: 'clinker', base: 2.6 }], ['f', 54.5, 26, 8, 5.4, { cap: 'clinker', base: 1.8 }], ['m', 59.8, 41, 'tripod', { at: 32.4, r: 2.9, legs: 4, yards: [30.5, 5] }], ['g', 'crow', 59.6, 0, 36.4], ['g', 'brrange9', 63.6, 0, 0.8], ['m', 34.8, 49, 'tripod', { at: 18.6, r: 2.2, legs: 3.2, yards: [29.6, 4] }], ['l', [48.8, 51.6, 33.4], 0.36, 3], ['o', [40.6], 0.36, 13, 0.4], ['o', [36.6, 42.4], 0.82, 10, 1.6], ['v', [43, 50.8], 0.28, 0.6], ['w', 87, 1.1]],
    guns: [['uk15_42', [74.6, 67.2, 17.6], 0, [0.8, 3.6, 0.8]], ['uk4_40', [28, 25.6, 31], 0.2, 0.05], ['uk4_40', [40, 65], 0.44], ['uk4_40', [47, 55.8], 0.62], ['uk12pdr', [43.6], 0.44], ['ukt1b', 80, 0.6]],
  },
  {
    id: 'canada', name: 'HMS Canada', cls: 'Almirante Latorre class', nation: 'Britain', type: 'BB', year: 1915, dim: [201.5, 28, 8.8], t: [28600, 32120], kts: 22.75, power: '37,000 shp, 4 shafts', crew: 1167, range: '4,400 nm at 10 kts', arm: [229, 102, 254, 0.15],
    blurb: 'Ordered by Chile, bought by Britain in 1914 and at Jutland with ten 14-inch guns. Returned in 1920, she served as Almirante Latorre until 1958.',
    hull: { z: [0, 4.9, 48.4, 4.9, 48.4, 7, 100, 7.8], rake: 0.8, sd: 0.26 },
    parts: [['h', 25.6, 37.4, 0.5, 5.4, { deck: 1 }], ['h', 48.6, 74, 0.5, 2.8, { deck: 1 }], ['h', 61.4, 69, 0.4, 2.5, { r: 1 }], ['b', 62.4, 68.4, 0.36, 'step', 2], ['f', 50.6, 27.8, 7.8, 5, { cap: 'clinker', base: 1.6 }], ['f', 61, 27.8, 5.4, 5, { cap: 'clinker', base: 1.6 }], ['m', 64.6, 47, 'tripod', { at: 34.4, r: 3, legs: -3.8, yards: [37, 5.5] }], ['m', 35.8, 36, 'pole', { at: 22.4, r: 1.6, yards: [22, 3.6] }], ['g', 'brrange9', 67.8, 0, 0.8], ['g', 'brrange9', 33.4, 0, 0.8], ['l', [48.8, 63.4], 0.4, 4.4], ['o', [55.6, 57], 0.36, 12, 0.4], ['o', [40, 46], 0.86, 9, 1.6], ['k', 58, 0, 17, -9], ['v', [54.4, 59], 0.3, 0.55], ['w', 88, 1]],
    guns: [['uk14_45o', [79, 71.6, 43.4, 28.6, 21.4], 0, [0.8, 1.6, 0.8, 1, 0.8], {}], ['uk6_45c', [72.6, 68.4, 64.2, 60, 55.8, 51.6]], ['uk6_45c', [31, 35], 0.44, 2.7], ['uk12pdr', 33.4, 0.36], ['ukt1b', 80, 0.6]],
  },
  {
    id: 'kent26', name: 'HMS Kent', cls: 'Kent class', nation: 'Britain', type: 'CA', role: 'Heavy cruiser', year: 1938, dim: [192.9, 20.8, 6.3], t: [10570, 14490], kts: 31.5, power: '80,000 shp, 4 shafts', crew: 710, range: '10,400 nm at 14 kts', arm: [114, 35, 25],
    blurb: 'High-sided, long-legged and three-funnelled: the County class cruisers patrolled the sea lanes of the empire. Kent helped screen the Arctic convoys.',
    hull: { z: [0, 7.9, 100, 8.6], rake: 1.4, sd: 0.34, ports: 2, plank: true },
    parts: [['h', 21.4, 41, 0.42, 2.8, { deck: 1 }], ['h', 45.6, 79.6, 0.42, 2.6, { deck: 1 }], ['h', 32.4, 37.4, 0.3, 2.3], ['h', 62.8, 71.6, 0.5, 2.5, { r: 1 }], ['b', 64.6, 71.4, 0.46, 'slab', 2, { top: 18 }], ['g', 't284', 69.2, 0, 0.7], ['g', 't285', 66, 0, 0.8], ['f', 48.2, 23.8, 3.8, 3.2, { rake: 1.9, base: 0.8 }], ['f', 54.4, 23.8, 5.4, 3.4, { rake: 1.9, base: 0.8 }], ['f', 60.6, 23.8, 3.8, 3.2, { rake: 1.9, base: 0.8 }], ['m', 63.9, 37.4, 'tripod', { legs: -2.6, yards: [26, 3.6, 32, 1.6] }], ['m', 30, 37.4, 'tripod', { legs: -2.6, yards: [26, 3.6] }], ['g', 't284', 35.4, 0, 1.6], ['c', 43.4, 0, 18, 90], ['k', 52, 0.4, 7, 7, 0.4], ['o', [40, 50.4, 57.6], 0.84, 9, 0.8], ['l', [36.8, 57.6], 0.34, 2], ['v', [46.4, 51.2, 58], 0.24, 0.5], ['w', 90, 0.9]],
    guns: [['uk8_50', [82.8, 75.4, 24.6, 17.4], 0, [0.6, 0.6, 0.6, 0.6]], ['uk4', [47, 53.4], 0.68], ['ukpom', [34], 0.42, 0.1], ['uk05q', [65.6, 29], 0.44], ['uk20t', [6, 60], 0.47]],
  },
  {
    id: 'leander33', name: 'HMS Leander', cls: 'Leander class', nation: 'Britain', type: 'CL', year: 1942, dim: [169, 17, 5.8], t: [7270, 9740], kts: 32.5, power: '72,000 shp, 4 shafts', crew: 570, range: '5,730 nm at 13 kts', arm: [102, 32, 25],
    blurb: 'Single-funnelled light cruiser of the class that fought Graf Spee off the River Plate. Leander served with New Zealand and was torpedoed at Kolombangara.',
    hull: { z: [0, 4.8, 50, 4.4, 50, 6.8, 100, 8.2], rake: 1.6, sd: 0.36, plank: true, ports: 2 },
    parts: [['h', 20, 36, 0.42, 2.7, { deck: 1 }], ['h', 26.2, 32.4, 0.3, 2.5], ['h', 50.4, 79, 0.44, 2.6, { deck: 1 }], ['h', 61.4, 72.6, 0.52, 2.6, { r: 1 }], ['b', 62.4, 72.4, 0.48, 'slab', 1, { top: 16 }], ['g', 't284', 66.4, 0, 2.15], ['g', 't285', 62.8, 0, 1.6], ['f', 52.8, 18.6, 8.4, 3.8, { base: 1.2 }], ['m', 60.8, 37, 'tripod', { legs: 2.8, yards: [28, 3.4] }], ['g', 't279', 60.8, 0, 37], ['m', 30.2, 34, 'tripod', { legs: -2.6, yards: [25, 3.4] }], ['g', 't284', 27, 0, 1.4], ['c', 42.4, 0, 16, 80], ['k', 36.8, 0.42, 7, 8, 0.4], ['o', [46], 0.72, 9.5, 0.6], ['o', [56.6], 0.82, 8, 0.6], ['l', [57.4], 0.36, 1.6], ['v', [48.6, 58.6], 0.3, 0.45], ['w', 90, 0.9]],
    guns: [['uk6_50l', [82.4, 75.8, 23.6, 17], 0, [0.6, 0.6, 0.6, 0.6]], ['uk4', [55.4, 50.6], 0.64], ['ukt4', 37.6, 0.72], ['ukpom4', 34.2, 0.24, 0.1], ['us20', [64, 33.6, 78], 0.4], ['us20', 7, 0.4]],
  },
  {
    id: 'dido', name: 'HMS Dido', cls: 'Dido class', nation: 'Britain', type: 'CL', role: 'Anti-aircraft cruiser', year: 1940, dim: [156.1, 15.4, 5.1], t: [5600, 7210], kts: 32.2, power: '62,000 shp, 4 shafts', crew: 480, range: '5,500 nm at 16 kts', arm: [76, 51, 38],
    blurb: 'Ten dual-purpose 5.25-inch guns on a small hull, three turrets stepped up forward. The class carried Cunningham\'s and Vian\'s fights in the Mediterranean.',
    hull: { z: [0, 4.1, 58.6, 4.3, 58.6, 6.6, 100, 8.2], rake: 1.8, sd: 0.38 },
    parts: [['h', 16.6, 34.4, 0.46, 2.6, { deck: 1 }], ['h', 28.4, 33.6, 0.32, 2.3], ['h', 35, 57.6, 0.4, 2.2], ['h', 59, 82.4, 0.46, 2.5, { deck: 1 }], ['h', 59.4, 76.6, 0.46, 2.6, { r: 1 }], ['b', 60, 69.4, 0.46, 'slab', 1, { top: 14.8 }], ['g', 't284', 65, 0, 1.3], ['g', 't285', 61.2, 0, 1.6], ['g', 't285', 30, 0, 1], ['f', 38.6, 17.4, 4.8, 3.3, { rake: 1.2, base: 1 }], ['f', 53, 17.8, 4.8, 3.3, { rake: 1.2, base: 1 }], ['m', 57, 37, 'tripod', { legs: -2.4, yards: [30, 3.2] }], ['m', 32.8, 30, 'tripod', { legs: -2.2, yards: [20, 3.2] }], ['g', 't279', 32.6, 0, 30], ['o', [48.4], 0.62, 9, 1], ['k', 43.2, 0, 6, 6], ['l', [41.8], 0.36, 1.4], ['v', [45.6, 50], 0.26, 0.4], ['w', 91, 0.8]],
    guns: [['uk525d', [86, 79, 72.4, 19.4, 12], 0, [0.5, 0.5, 0.5, 0.5, 0.5]], ['ukt3', 45, 0.74], ['ukpom4', 41.6, 0.3, 0.1], ['ukpom4', 60, 0.62], ['uk05q', 30.6, 0.42], ['uk05q', 56.4, 0.42], ['us20', [36.4, 7], 0.56]],
  },
  {
    id: 'hunt2', name: 'HMS Blankney', cls: 'Hunt class, Type II', nation: 'Britain', type: 'DD', role: 'Escort destroyer', year: 1941, dim: [85.3, 9.6, 3.8], t: [1050, 1610], kts: 27, power: '19,000 shp, 2 shafts', crew: 168, range: '3,600 nm at 14 kts',
    blurb: 'Small, tough escort with six 4-inch guns and no torpedoes. The Hunts bore the east coast and Malta convoys, and nineteen of the eighty-six were sunk.',
    hull: { z: [0, 2.6, 57, 2.7, 57, 5.1, 100, 6.6], rake: 2, ports: 1, stern: 'transom', plank: false },
    parts: [['h', 18.4, 31.4, 0.52, 3.2, { r: 2 }], ['h', 34, 39.4, 0.44, 3.4], ['h', 48, 53, 0.5, 1.6], ['h', 61.4, 74.6, 0.62, 2.2], ['b', 62, 72.4, 0.6, 'slab', 1, { top: 11 }], ['g', 't285', 63.8, 0, 0.4], ['f', 54, 11, 3.2, 2.5, { rake: 0.7, base: 0.6 }], ['m', 57.6, 22.6, 'tripod', { legs: 1.8, yards: [19, 2.4], rake: 0.8 }], ['o', [44.4], 0.66, 7, 1.4], ['r', [67, 25], 0.7], ['l', [51], 0, 1.4], ['v', [47, 58.8], 0.36, 0.3]],
    guns: [['uk4', [79.4, 24.6, 13.6], 0, [1.2, 0.2, 1]], ['ukpom4', 36.6, 0, 0.2], ['us20', [73.4], 0.66], ['dcrail', 3.4, 0.36], ['kgun', [9, 17.4], 0.78]],
  },
  {
    id: 'riverff', name: 'HMS Fal', cls: 'River class', nation: 'Britain', type: 'DD', role: 'Frigate', year: 1943, dim: [91.8, 11.2, 3.6], t: [1460, 1920], kts: 20, power: '5,500 ihp, 2 shafts, triple expansion', crew: 140, range: '7,200 nm at 12 kts',
    blurb: 'A twin-screw corvette long enough for the open Atlantic, and the ship that brought back the word frigate. Over 150 were built in Britain, Canada and Australia.',
    hull: { z: [0, 2.6, 35, 2.7, 35, 4.9, 60, 4.8, 100, 6.2], rake: 1.6, ports: 1, stern: 'transom', sd: 0.6, plank: false },
    parts: [['h', 21, 33.4, 0.5, 2.7], ['h', 46, 55.6, 0.36, 1.2], ['h', 57.4, 83, 0.52, 2.8], ['h', 58, 69, 0.56, 2.3], ['b', 60, 67, 0.54, 'slab', 1, { top: 12.4 }], ['g', 't271', 59.4, 0, 1.4], ['f', 51.6, 10.8, 3.2, 2.7], ['m', 57.4, 26, 'tripod', { legs: 2.4, yards: [20, 2] }], ['g', 'ffo', 57.4, 0, 26], ['m', 35.4, 11.6, 'pole'], ['o', [44.6], 0.72, 7.5, 0.8], ['v', [42.6, 46.4, 48.8], 0.3, 0.4], ['r', [28, 56], 0.7]],
    guns: [['uk4_40', [76, 25.4], 0, [0.1, 0.1]], ['hedgehog', 88], ['uk20t', [38, 65.4], 0.55, [1.8, 0.1]], ['dcrail', 4, 0.36], ['kgun', [13, 16, 10, 7], 0.8]],
  },
  ...PLANS_BRITAIN_WW2, ...PLANS_BRITAIN_WW1, ...PLANS_BRITAIN_COLD, ...PLANS_BRITAIN_82, ...PLANS_BRITAIN_CV, ...PLANS_BRITAIN_OLD,
];
