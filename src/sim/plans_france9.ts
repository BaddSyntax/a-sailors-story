import type { Plan } from './shipplan.ts';

/** French protected cruisers, 1887 to 1903. */
const COSMAO: Plan = {
  id: 'cosmao91', name: 'Lalande', cls: 'Troude class', nation: 'France', type: 'CL', role: 'Third-class cruiser', batch: ['cosmao91', 'Troude class', 'Three masts, the main one abaft both funnels, and the guns close together amidships.'], year: 1890, paint: 'white', dim: [96.5, 9, 4.8], t: [1968, 2050], kts: 20.5, power: '5,800 ihp, 2 shafts, compound', crew: 201, range: '2,400 nm at 10 kts', arm: [0, 40, 10],
  blurb: 'Bordeaux-built scouts ten times as long as broad, which could carry 150 mines, a new idea in 1890. Neither hull nor engines stood the shaking at full speed for long.',
  hull: { z: [0, 4.6, 40, 4.4, 100, 5.7], rake: 5, bow: 'ram', stern: 'round', sd: 0.24, ports: 2, tumble: 0.1, plank: true },
  parts: [['h', 46, 71, 0.34, 0.9, { deck: 1 }], ['f', 52, 13.6, 2.4, 1.8, { rake: 0.09, cap: 'flat' }], ['f', 63.4, 13.6, 1.2, 1.6, { rake: 0.09, cap: 'flat' }], ['m', 11.6, 31.4, 'pole', { at: 17.6, r: 0.8, yards: [17.4, 6.4], gaff: 6, rake: 0.08 }], ['m', 35.6, 32.4, 'pole', { at: 20.8, r: 0.9, yards: [20.6, 8], gaff: 7, rake: 0.08 }], ['m', 74.6, 32.4, 'pole', { at: 21.6, r: 0.9, yards: [21.4, 8], gaff: 7, rake: 0.08 }], ['b', 66.4, 70.6, 0.44, 'open', 1, { top: 8.6 }], ['o', [19, 31, 45, 58], 0.84, 7.5, 1.2], ['v', [43, 56.6], 0.2, 0.4]],
  guns: [['fr138_30c', [64, 49.6], 0, 0, { z: 2 }], ['uk47mm', [86, 6], 0, 0.1], ['uk47mm', [79, 25], 0.7, 0.1], ['fr38t', [78, 26], 0.5]],
};
const DAVOUT: Plan = {
  id: 'davout91', name: 'Davout (1891)', cls: 'Davout', nation: 'France', type: 'CL', role: 'Second-class cruiser', batch: ['davout91', 'Davout', 'As built with two heavy military masts.'], year: 1891, paint: 'white', dim: [88, 12, 6], t: [3031, 3100], kts: 20.7, power: '9,000 ihp, 2 shafts, triple expansion', crew: 329, range: '4,000 nm at 10 kts', arm: [0, 80, 10],
  blurb: 'A plough bow, sides that fall inward, and two iron towers for masts: everything the French liked in a cruiser in 1890, on three thousand tons.',
  hull: { z: [0, 5.4, 28.6, 5.4, 28.6, 4.8, 73, 4.8, 73, 5.4, 100, 6.1], rake: 4.4, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.16, plank: true },
  parts: [['h', 36, 72, 0.32, 0.9, { deck: 1 }], ['f', 44.8, 12.8, 2, 2.4, { cap: 'flat' }], ['f', 66, 12.8, 2.8, 2.6, { cap: 'flat' }], ['m', 23.6, 29.4, 'fight', { at: 17.4, r: 1.3, yards: [20, 4], gaff: 6 }], ['h', 77, 84, 0.46, 1.8, { deck: 1 }], ['m', 79.8, 29, 'fight', { at: 17, r: 1.3, yards: [19.6, 4] }], ['b', 80.6, 83.6, 0.44, 'open', 1, { top: 10 }], ['o', [24, 51], 0.82, 8.5, 1.4], ['o', [61], 0.82, 7, 1.2], ['v', [40, 74.8], 0.24, 0.5]],
  guns: [['fr164_28', [92.6, 7.6], 0, 0.1, { b: 'main' }], ['fr164_28c', [67.4, 32], 0, 0, { z: 2.9, b: 'main' }], ['us57_45', [56, 41], 0.74, 0.1], ['uk47mm', [13.6], 0.4, 0.1], ['uk47mm', [89], 0.24, 0.1], ['fr38t', [84, 74, 22], 0.5]], labels: { main: '6.4-inch guns' },
};
const BUGEAUD: Plan = {
  id: 'bugeaud96', name: 'Friant', cls: 'Friant class', nation: 'France', type: 'CL', role: 'Second-class cruiser', batch: ['bugeaud96', 'Friant class', 'Three squat funnels and a second bridge aft.'], year: 1895, paint: 'white', dim: [95.5, 13, 6.3], t: [3982, 4100], kts: 18.7, power: '9,500 ihp, 2 shafts, triple expansion', crew: 339, range: '4,000 nm at 10 kts', arm: [0, 60, 50],
  blurb: 'Six quick-firing 6.4-inch guns and three funnels. Friant took part in the Cameroons campaign in 1914 and finished as a floating workshop.',
  hull: { z: [0, 5.4, 70, 5.3, 100, 6.5], rake: 5.2, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.14, plank: true },
  parts: [['h', 34, 71, 0.32, 0.9, { deck: 1 }], ['f', 44.6, 13, 2.4, 2.6, { cap: 'flat' }], ['f', 59, 13, 2.4, 2.6, { cap: 'flat' }], ['f', 70, 13, 2.4, 2.6, { cap: 'flat' }], ['h', 17, 25, 0.36, 2.8, { deck: 1 }], ['m', 21.8, 31, 'pole', { at: 19, r: 0.9, yards: [22, 5] }], ['h', 73.6, 84.4, 0.42, 2.6, { deck: 1 }], ['m', 77.2, 31.4, 'pole', { at: 19, r: 1.1, yards: [21.8, 5] }], ['b', 78.6, 82.4, 0.46, 'open', 1, { top: 10.6 }], ['o', [41, 52.6, 14.6], 0.78, 8.5, 1.6], ['v', [27.6, 65], 0.3, 0.6]],
  guns: [['fr164_45s', [89.6, 9.4], 0, 0.1, { b: 'main' }], ['fr164_45c', [62.6, 31], 0, 0, { z: 2.9, b: 'main' }], ['fr100_45', [75.6, 20], 0.7, 0.1, { b: 'sec' }], ['uk47mm', [48, 36], 0.62, 0.1], ['uk47mm', [86, 5], 0.24, 0.1], ['fr38t', 70, 0.5]], labels: { main: '6.4-inch guns', sec: '3.9-inch guns' },
};
export const PLANS_FRANCE9: Plan[] = [
  {
    id: 'sfax87', name: 'Sfax', cls: 'Sfax', nation: 'France', type: 'CL', role: 'Protected cruiser', year: 1887, paint: 'victorian', dim: [95, 15, 6.85], t: [4561, 4800], kts: 16.7, power: '6,500 ihp, 2 shafts, compound', crew: 486, range: '5,000 nm at 10 kts', arm: [0, 60, 10],
    blurb: 'France\'s first cruiser with an armoured deck, rigged as a barque to save coal on a raid. In June 1899 she brought Captain Dreyfus home from Devil\'s Island.',
    hull: { z: [0, 7.4, 24, 7.2, 24, 6.1, 73.6, 6.1, 73.6, 8, 92, 8.4, 100, 9], rake: 2, bow: 'ram', stern: 'round', sd: 0.3, ports: 2, tumble: 0.06, plank: true },
    parts: [['m', 22, 33.4, 'pole', { at: 21, r: 1.4, yards: [25, 6.4], gaff: 8 }], ['m', 40.2, 38.6, 'pole', { at: 22, r: 1.6, yards: [27.4, 8.4], gaff: 8 }], ['m', 81.6, 39, 'pole', { at: 23, r: 1.5, yards: [28.4, 7.6], gaff: 8 }], ['h', 50, 72, 0.34, 1.2, { deck: 1 }], ['f', 56.4, 16.2, 2.2, 2.4, { base: 0.8 }], ['f', 69, 16.4, 2.2, 2.4, { base: 0.8 }], ['b', 60.6, 64.6, 0.5, 'open', 1, { top: 10.8 }], ['o', [11, 21, 52], 0.86, 8.4, 1.2], ['v', [47, 73], 0.26, 0.5]],
    guns: [['fr164_28', [66, 28], 0.9, 0.4, { b: 'main' }], ['fr164_28c', 83, 0, 0, { z: 5.2, b: 'main' }], ['fr138_30c', [59.4, 53.2, 47.2, 41, 35], 0, 0, { z: 1.7, b: 'sec' }], ['uk47mm', [87, 5], 0.24, 0.1], ['fr38t', [76, 30], 0.5]], labels: { main: '6.4-inch guns', sec: '5.5-inch battery' },
  },
  {
    id: 'tage90', name: 'Tage', cls: 'Tage', nation: 'France', type: 'CL', role: 'Protected cruiser', year: 1890, paint: 'victorian', dim: [124, 16.3, 7.7], t: [7469, 7700], kts: 19.2, power: '12,500 ihp, 2 shafts, triple expansion', crew: 538, range: '6,000 nm at 10 kts', arm: [0, 55, 10],
    blurb: 'A raider half as large again as Sfax, still with a full set of sails when she joined the fleet. New boilers in 1900 gave her ten more years.',
    hull: { z: [0, 8, 24, 7.6, 24, 7.1, 78, 7.1, 78, 8.6, 100, 9.6], rake: 5, bow: 'ram', stern: 'round', sd: 0.28, ports: 2, tumble: 0.14, plank: true },
    parts: [['m', 16.6, 38, 'pole', { at: 24, r: 1.1, yards: [], gaff: 9 }], ['m', 34, 50, 'rig', { r: 10.6 }], ['m', 76.4, 54, 'rig', { r: 12.4, sprit: 9 }], ['h', 42, 72, 0.32, 1.1, { deck: 1 }], ['f', 45.6, 16.6, 2.8, 2.6, { base: 0.6 }], ['f', 53.2, 16.6, 2.8, 2.6, { base: 0.6 }], ['f', 62.4, 17, 2.8, 2.6, { base: 0.6 }], ['b', 67, 70.6, 0.5, 'open', 1, { top: 12.6 }], ['o', [10, 28.6, 41], 0.88, 8.8, 1.3], ['v', [49.4, 58, 39], 0.26, 0.5]],
    guns: [['fr164_28', [69, 48.6, 22.4], 0.78, 0.3, { b: 'main' }], ['fr164_28c', 86, 0, 0, { z: 5.6, b: 'main' }], ['fr138_30c', [63.6, 58.6, 53.6, 43, 38], 0, 0, { z: 2.3, b: 'sec' }], ['uk47mm', [57], 0.4, 0.1], ['uk47mm', [90, 5], 0.24, 0.1], ['fr38t', [80, 50, 26], 0.5]], labels: { main: '6.4-inch guns', sec: '5.5-inch battery' },
  },
  {
    id: 'cecille90', name: 'Amiral Cécille', cls: 'Amiral Cécille', nation: 'France', type: 'CL', role: 'Protected cruiser', year: 1890, paint: 'white', dim: [119, 15, 6.8], t: [5839, 6000], kts: 19.4, power: '10,200 ihp, 2 shafts, compound', crew: 517, range: '5,500 nm at 10 kts', arm: [0, 80, 90],
    blurb: 'La Seyne\'s slimmer answer to Tage, with four engines on two shafts. She drew every eye in white with her three thin funnels, and ended as a school ship.',
    hull: { z: [0, 7, 12, 6.7, 40, 6.2, 78, 6.6, 92, 8.4, 100, 8.8], rake: 5.4, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.12, plank: true },
    parts: [['m', 18.8, 43, 'pole', { at: 25, r: 1.5, yards: [], gaff: 9 }], ['m', 40.4, 49, 'pole', { at: 27, r: 1.7, yards: [32.6, 9], gaff: 9 }], ['m', 80, 48, 'pole', { at: 27, r: 1.7, yards: [23.4, 10.6], gaff: 0 }], ['h', 43.6, 66, 0.32, 1, { deck: 1 }], ['f', 48.6, 14.8, 3, 2, { cap: 'flat' }], ['f', 56.8, 15, 3, 2, { cap: 'flat' }], ['f', 64.4, 15.2, 3, 2, { cap: 'flat' }], ['b', 68, 72, 0.5, 'open', 1, { top: 11.4 }], ['o', [9.6, 18, 32.6, 53.6], 0.86, 9, 1.4], ['v', [52, 61, 75], 0.22, 0.5]],
    guns: [['fr164_28', [70, 48, 25], 0.86, 0.1, { b: 'main' }], ['fr164_28', [94, 3.6], 0, 0.1, { b: 'main' }], ['fr138_30c', [64.6, 59.6, 55, 50.6, 44], 0, 0, { z: 2, b: 'sec' }], ['uk47mm', [60], 0.5, 0.1], ['uk47mm', [87, 11], 0.24, 0.1], ['fr38t', [74, 30], 0.5]], labels: { main: '6.4-inch guns', sec: '5.5-inch battery' },
  },
  DAVOUT,
  {
    ...DAVOUT, id: 'suchet94', name: 'Suchet', cls: 'Suchet', batch: ['davout91', 'Suchet', 'Nine metres longer, with 3.9-inch guns added and light pole masts.'], year: 1894, dim: [97, 12, 6.1], t: [3362, 3450], kts: 20.4, power: '9,500 ihp, 2 shafts, triple expansion', crew: 335,
    blurb: 'She was the ship that steamed into the roads of Saint-Pierre on Martinique in the afternoon of 8 May 1902, hours after Mont Pelée had destroyed the town, and took off the few left alive along the shore.',
    parts: [['h', 36, 72, 0.32, 0.9, { deck: 1 }], ['f', 45.6, 14.4, 2.2, 2.4, { cap: 'flat' }], ['f', 64.6, 14.6, 3, 2.6, { cap: 'flat' }], ['m', 24, 31, 'pole', { at: 18, r: 0.8, yards: [22, 5], gaff: 6 }], ['h', 77, 84, 0.46, 1.8, { deck: 1 }], ['m', 78.6, 33, 'pole', { at: 21, r: 1, yards: [23, 5] }], ['b', 80, 83.4, 0.46, 'open', 1, { top: 10 }], ['o', [23, 38, 53], 0.82, 8, 1.4], ['v', [41, 57, 74.8], 0.24, 0.5]],
    guns: [['fr164_28', [92.6, 7], 0, 0.1, { b: 'main' }], ['fr164_28c', [67.4, 32], 0, 0, { z: 2.9, b: 'main' }], ['fr100_45', [86.6, 14.6], 0.56, 0.1, { b: 'sec' }], ['uk47mm', [58, 49, 42, 27], 0.74, 0.1], ['fr38t', [84, 74, 22], 0.5]], labels: { main: '6.4-inch guns', sec: '3.9-inch guns' },
  },
  COSMAO,
  {
    ...COSMAO, id: 'forbin89', name: 'Surcouf (1890)', cls: 'Forbin class', batch: ['cosmao91', 'Forbin class', 'Two masts after refit, thin upright funnels wide apart and the guns nearer the ends.'], year: 1890, dim: [96.5, 9, 4.8], t: [1935, 2012], kts: 20.3, crew: 199,
    blurb: 'Six scouts of this kind were laid down in two yards\' patterns. Surcouf served longest, from the China coast to patrols off West Africa in the war, until 1921.',
    parts: [['h', 33, 62, 0.32, 0.9, { deck: 1 }], ['f', 38, 14.4, 1.7, 1.7, { cap: 'flat' }], ['f', 58, 15.6, 2.2, 1.9, { cap: 'flat' }], ['m', 23, 31, 'pole', { at: 17.4, r: 0.7, yards: [17, 3], gaff: 6 }], ['m', 73.4, 37, 'pole', { at: 24, r: 1, yards: [22, 3] }], ['b', 65.6, 70.6, 0.46, 'open', 1, { top: 8.8 }], ['o', [29.6, 47.6], 0.84, 7.5, 1.3], ['v', [44, 52.6, 63], 0.2, 0.5]],
    guns: [['fr138_30c', [67.6, 26], 0, 0, { z: 2 }], ['uk47mm', [90, 6], 0, 0.1], ['uk47mm', [80, 41], 0.72, 0.1], ['fr38t', [80, 18], 0.5]],
  },
  {
    id: 'isly93', name: 'Alger', cls: 'Alger class', nation: 'France', type: 'CL', role: 'Protected cruiser', year: 1891, paint: 'white', dim: [107, 13, 6.3], t: [4313, 4406], kts: 19.3, power: '8,000 ihp, 2 shafts, triple expansion', crew: 387, range: '4,500 nm at 10 kts', arm: [0, 80, 10],
    blurb: 'Belleville boilers in Alger pointed the way for the whole fleet. Jean Bart of this class was lost on the coast of the Sahara in February 1907, running in fog.',
    hull: { z: [0, 6.4, 34, 6.2, 34, 5.4, 78, 5.4, 78, 6.3, 100, 7.1], rake: 5, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.14, plank: true },
    parts: [['h', 45, 74, 0.32, 0.9, { deck: 1 }], ['f', 54.4, 14.6, 2.7, 2.6, { cap: 'flat' }], ['f', 67.4, 14.8, 2.9, 2.6, { cap: 'flat' }], ['m', 28.4, 35.6, 'fight', { at: 20.4, r: 1.7, yards: [], gaff: 7 }], ['m', 79.4, 35, 'fight', { at: 20.4, r: 1.7, yards: [], gaff: 0 }], ['b', 81.4, 85, 0.5, 'open', 1, { top: 10.4 }], ['o', [14, 34.6, 45.4, 74], 0.84, 8.6, 1.3], ['v', [41, 57.8, 71], 0.24, 0.6]],
    guns: [['fr164_28c', [68.4, 27.6], 0, 0, { z: 3.9, b: 'main' }], ['fr138_30c', [54, 46.2], 0, 0, { z: 3.4, b: 'sec' }], ['fr138_30', [93, 5.6], 0, 0.1, { b: 'sec' }], ['us57_45', 50.4, 0.74, 0.1], ['uk47mm', [62, 20, 15], 0.56, 0.1], ['uk47mm', [89], 0.24, 0.1], ['fr38t', [80, 24], 0.5]], labels: { main: '6.4-inch guns', sec: '5.5-inch guns' },
  },
  BUGEAUD,
  {
    ...BUGEAUD, id: 'assas98', name: 'Du Chayla', cls: 'D\'Assas class', batch: ['bugeaud96', 'D\'Assas class', 'Broader, a knot faster, with three tall thin funnels, high bridge and no bridge aft.'], year: 1898, dim: [97.6, 13.6, 6.25], t: [3962, 4100], kts: 20, power: '10,000 ihp, 2 shafts, triple expansion', crew: 370,
    blurb: 'Du Chayla was in the Morocco landings of 1907 and in the Black Sea in 1919, and sat as a fort at Beirut in between. Cassard became a gunnery school ship.',
    parts: [['h', 34, 71, 0.32, 0.9, { deck: 1 }], ['f', 44, 16, 2.1, 2.3, { cap: 'flat' }], ['f', 58, 16.4, 2.1, 2.3, { cap: 'flat' }], ['f', 69, 16.8, 2.1, 2.3, { cap: 'flat' }], ['m', 22, 32, 'pole', { at: 19, r: 0.8, yards: [24, 4] }], ['h', 73.4, 83.6, 0.42, 3.4, { deck: 1 }], ['m', 76.6, 34, 'pole', { at: 21, r: 1.1, yards: [23.6, 5] }], ['b', 78, 82.4, 0.5, 'fly', 1, { top: 12.4 }], ['o', [16, 40, 52.4], 0.78, 8.5, 1.5], ['v', [27.6, 49, 64], 0.3, 0.6]],
    guns: [['fr164_45s', [89.6, 9.4], 0, 0.1, { b: 'main' }], ['fr164_45c', [62.6, 31], 0, 0, { z: 2.9, b: 'main' }], ['fr100_45', [75.6, 21], 0.7, 0.1, { b: 'sec' }], ['uk47mm', [66, 47, 36], 0.62, 0.1], ['uk47mm', [86, 5], 0.24, 0.1], ['fr45t', 70, 0.5]],
  },
  {
    id: 'descartes96', name: 'Descartes', cls: 'Descartes class', nation: 'France', type: 'CL', role: 'Second-class cruiser', year: 1896, paint: 'white', dim: [98.5, 13, 6.5], t: [3960, 4100], kts: 19.5, power: '8,500 ihp, 2 shafts, triple expansion', crew: 383, range: '4,000 nm at 10 kts', arm: [0, 55, 50],
    blurb: 'A wood-sheathed cruiser for hot stations, with ten 3.9-inch guns besides her four 6.4-inch. She needed ballast to stand up properly and her magazines were like ovens.',
    hull: { z: [0, 5.6, 64, 5.4, 82, 6, 90, 6.4, 90, 7.7, 100, 8], rake: 5.4, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.14, plank: true },
    parts: [['h', 40, 68, 0.32, 0.9, { deck: 1 }], ['f', 46.4, 12, 3.8, 2.4, { cap: 'flat' }], ['f', 64.4, 12, 3.8, 2.4, { cap: 'flat' }], ['m', 19.4, 31, 'pole', { at: 18.6, r: 0.8, yards: [], gaff: 7 }], ['h', 70, 77.6, 0.42, 2.6, { deck: 1 }], ['m', 70.8, 32.4, 'pole', { at: 20.4, r: 0.9, yards: [], gaff: 6 }], ['b', 73, 77, 0.5, 'open', 1, { top: 10.6 }], ['o', [16.4, 33.6, 53], 0.8, 8, 1.3], ['v', [42, 55], 0.3, 0.7]],
    guns: [['fr164_45c', [60.6, 50], 0, 0, { z: 3.4, b: 'main' }], ['fr100_45', [81, 10.6], 0.4, 0.1, { b: 'sec' }], ['fr100_45c', [85, 72.4, 27], 0, 0, { z: 3.4, b: 'sec' }], ['uk47mm', [57, 38], 0.5, 0.1], ['uk47mm', [94, 6], 0.24, 0.1], ['fr45t', 70, 0.5]], labels: { main: '6.4-inch guns', sec: '3.9-inch guns' },
  },
  {
    id: 'catinat98', name: 'Catinat', cls: 'Catinat class', nation: 'France', type: 'CL', role: 'Second-class cruiser', year: 1898, paint: 'white', dim: [101, 13.6, 6.2], t: [4048, 4200], kts: 19.7, power: '9,500 ihp, 2 shafts, triple expansion', crew: 400, range: '4,000 nm at 10 kts', arm: [0, 55, 50],
    blurb: 'Descartes improved, with the heavy guns further aft. Mines were kept in the steering room and had to be carried through the captain\'s cabin to be dropped from a port in the stern.',
    hull: { z: [0, 5.7, 60, 5.6, 100, 7], rake: 6, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.14, plank: true },
    parts: [['h', 45, 66.6, 0.32, 0.9, { deck: 1 }], ['f', 50.2, 13.4, 3.9, 2.6, { cap: 'band' }], ['f', 64.6, 13.4, 3.9, 2.6, { cap: 'band' }], ['m', 23.4, 32.4, 'pole', { at: 19.6, r: 0.8, yards: [], gaff: 7 }], ['h', 68, 77.6, 0.42, 2.4, { deck: 1 }], ['m', 73.6, 33, 'pole', { at: 21.8, r: 1.1, yards: [], gaff: 7 }], ['b', 74.8, 77.4, 0.5, 'open', 1, { top: 10.4 }], ['o', [16.8, 31.4, 45, 58.4], 0.82, 9, 1.4], ['v', [47, 68], 0.3, 0.5]],
    guns: [['fr164_45c', [51.4, 38.4], 0, 0, { z: 3.6, b: 'main' }], ['fr100_45', [81, 11], 0.4, 0.1, { b: 'sec' }], ['fr100_45c', [82, 71.4, 23.8], 0, 0, { z: 3.6, b: 'sec' }], ['uk47mm', [61, 55, 27], 0.5, 0.1], ['uk47mm', [89, 5], 0.24, 0.1], ['fr38t', 70, 0.5]], labels: { main: '6.4-inch guns', sec: '3.9-inch guns' },
  },
  {
    id: 'lavoisier98', name: 'Lavoisier', cls: 'Linois class', nation: 'France', type: 'CL', role: 'Third-class cruiser', year: 1898, paint: 'white', dim: [103, 10.6, 4.45], t: [2318, 2400], kts: 20.5, power: '6,800 ihp, 2 shafts, triple expansion', crew: 250, range: '3,000 nm at 10 kts', arm: [0, 40, 75],
    blurb: 'Troudes with higher sides and quick-firing guns. For years Lavoisier looked after the French fishing fleets off Newfoundland and Iceland.',
    hull: { z: [0, 6, 34, 5.8, 34, 5, 62, 5.1, 68, 5.8, 84, 5.9, 84, 6.9, 100, 7.1], rake: 5, bow: 'ram', stern: 'round', sd: 0.24, ports: 2, tumble: 0.1, plank: true },
    parts: [['h', 46, 70, 0.32, 0.9, { deck: 1 }], ['f', 52.4, 13.6, 3.5, 2.2, { cap: 'flat' }], ['f', 67, 13.6, 3.5, 2.2, { cap: 'flat' }], ['m', 20.4, 31.2, 'pole', { at: 18.8, r: 0.8, yards: [], gaff: 7 }], ['h', 72.4, 77.4, 0.4, 2, { deck: 1 }], ['b', 73.6, 77.2, 0.62, 'fly', 1, { top: 11.4 }], ['m', 83, 31, 'pole', { at: 18.2, r: 0.7, yards: [] }], ['h', 11.6, 14, 0.4, 2.6], ['h', 34.6, 37, 0.34, 2.6], ['o', [24, 43.4, 58], 0.86, 7.8, 1.4], ['v', [48.6, 62], 0.2, 0.7]],
    guns: [['fr138_45c', [70.4, 32], 0, 0, { z: 3.6, b: 'main' }], ['fr100_45', [90.6, 5.6], 0, 0.1, { b: 'sec' }], ['uk47mm', [80, 63, 49, 28], 0.68, 0.1], ['fr45t', [64, 38], 0.5]], labels: { main: '5.5-inch guns', sec: '3.9-inch guns' },
  },
  {
    id: 'guichen99', name: 'Guichen', cls: 'Guichen', nation: 'France', type: 'CL', role: 'Commerce raider', year: 1899, paint: 'victorian', dim: [135, 17, 7.5], t: [8151, 8300], kts: 23.5, power: '25,000 ihp, 3 shafts, triple expansion', crew: 604, range: '7,500 nm at 12 kts', arm: [0, 55, 55],
    blurb: 'Built to run down liners, with eight guns on eight thousand tons. In September 1915 she and four others lifted over four thousand Armenians off the coast below Musa Dagh.',
    hull: { z: [0, 6.6, 18, 6.6, 18, 8, 72.6, 8.1, 72.6, 6.5, 100, 5.8], rake: 0, bow: 'plumb', stern: 'round', sd: 0.28, ports: 2, tumble: 0.03, plank: true },
    parts: [['f', 26.6, 16.4, 2.9, 3, { cap: 'band', base: 0.8 }], ['f', 34.8, 16.4, 2.9, 3, { cap: 'band', base: 0.8 }], ['f', 61, 16.4, 2.9, 3, { cap: 'band', base: 0.8 }], ['f', 69.6, 16.4, 2.9, 3, { cap: 'band', base: 0.8 }], ['m', 17, 42, 'pole', { at: 27, r: 0.7, yards: [], gaff: 9 }], ['h', 72.4, 84, 0.46, 3.4, { deck: 1 }], ['m', 74.6, 43.4, 'pole', { at: 28, r: 0.8, yards: [33, 2.6] }], ['h', 72.8, 76.8, 0.36, 2.4], ['b', 78, 83.6, 0.46, 'open', 1, { top: 12.4 }], ['o', [14, 31, 39.4, 51.6], 0.82, 9.4, 1.4], ['v', [30.6, 39, 57.4, 65.4], 0.24, 0.7]],
    guns: [['fr164_45s', [88, 9.4], 0, 0.1, { b: 'main' }], ['fr138_45c', [76.4, 58, 21.6], 0, 0, { z: 4.2, b: 'sec' }], ['uk47mm', [64, 45, 26], 0.62, 0.1], ['uk47mm', [93, 5], 0.24, 0.1], ['fr45t', 66, 0.5]], labels: { main: '6.4-inch guns', sec: '5.5-inch guns' },
  },
  {
    id: 'estrees99', name: 'D\'Estrées', cls: 'D\'Estrées class', nation: 'France', type: 'CL', role: 'Third-class cruiser', year: 1899, paint: 'white', dim: [97, 12, 4.5], t: [2428, 2560], kts: 20.4, power: '8,500 ihp, 2 shafts, triple expansion', crew: 235, range: '4,500 nm at 10 kts', arm: [0, 43, 55],
    blurb: 'A cruiser for the colonies with three masts for signals and awnings. D\'Estrées fought off the Syrian coast and in the Red Sea; Infernet stranded near Les Sables d\'Olonne in 1910.',
    hull: { z: [0, 5.3, 80, 5, 100, 6], rake: 0.6, bow: 'ram', stern: 'round', sd: 0.26, ports: 2, tumble: 0.04, plank: true },
    parts: [['f', 37.6, 11.8, 2.5, 2.4, { cap: 'band', base: 1 }], ['f', 66.8, 11.6, 2.5, 2.4, { cap: 'band', base: 1 }], ['m', 21.6, 27, 'pole', { at: 16, r: 0.7, yards: [16, 6], gaff: 7, rake: 0.08 }], ['m', 49.2, 32, 'pole', { at: 18.4, r: 0.7, yards: [17.8, 6.8], gaff: 7, rake: 0.08 }], ['m', 76.8, 30.6, 'pole', { at: 18, r: 0.9, yards: [16.8, 6.6], gaff: 7, rake: 0.08 }], ['h', 69, 75.4, 0.4, 2, { deck: 1 }], ['b', 70.6, 74.4, 0.54, 'fly', 1, { top: 9.8 }], ['o', [28, 55, 62], 0.84, 8, 1.3], ['v', [42.4, 44.6, 64], 0.2, 0.7]],
    guns: [['fr138_45o', [83.4, 13], 0, 0.1, { b: 'main' }], ['fr100_45c', [71, 35.4], 0, 0, { z: 2.7, b: 'sec' }], ['uk47mm', [58, 32], 0.6, 0.1], ['uk47mm', [89, 7], 0.24, 0.1]], labels: { main: '5.5-inch guns', sec: '3.9-inch guns' },
  },
  {
    id: 'chateaurenault', name: 'Châteaurenault', cls: 'Châteaurenault', nation: 'France', type: 'CL', role: 'Commerce raider', year: 1902, paint: 'victorian', dim: [140, 17, 7], t: [7898, 8200], kts: 24, power: '23,000 ihp, 3 shafts, triple expansion', crew: 604, range: '7,500 nm at 12 kts', arm: [0, 55, 55],
    blurb: 'Disguised from the keel up as an Atlantic liner, counter stern and four even funnels included. UC 38 torpedoed her off Corfu in December 1917 with a thousand soldiers aboard, nearly all saved, and was sunk in turn.',
    hull: { z: [0, 7.1, 50, 7.2, 100, 8.4], rake: 0.4, bow: 'plumb', stern: 'counter', sd: 0.24, ports: 2, plank: true },
    parts: [['h', 40, 77, 0.32, 0.9, { deck: 1 }], ['f', 45.6, 19.6, 3.3, 3, { cap: 'band', rake: 0.05 }], ['f', 54.8, 19.6, 3.3, 3, { cap: 'band', rake: 0.05 }], ['f', 63.8, 19.6, 3.3, 3, { cap: 'band', rake: 0.05 }], ['f', 72.8, 19.6, 3.3, 3, { cap: 'band', rake: 0.05 }], ['m', 23.8, 42, 'pole', { at: 26.4, r: 0.7, yards: [], gaff: 9, rake: 0.04 }], ['h', 17.4, 21.8, 0.5, 2.9, { deck: 1 }], ['h', 77, 83, 0.46, 3, { deck: 1 }], ['m', 78.4, 42, 'pole', { at: 24, r: 0.9, yards: [39.6, 2], rake: 0.04 }], ['b', 79.4, 82.4, 0.46, 'open', 1, { top: 14.4 }], ['o', [35, 45, 58, 70], 0.82, 9.6, 1.6], ['v', [50, 59, 68, 26.6], 0.26, 0.6]],
    guns: [['fr164_45s', [90, 12.4], 0, 0.1, { b: 'main' }], ['fr138_45c', [78.4, 52, 24], 0, 0, { z: 4.8, b: 'sec' }], ['uk47mm', [63, 40], 0.62, 0.1], ['uk47mm', [94, 86, 5], 0.24, 0.1]], labels: { main: '6.4-inch guns', sec: '5.5-inch guns' },
  },
  {
    id: 'jurien03', name: 'Jurien de la Gravière', cls: 'Jurien de la Gravière', nation: 'France', type: 'CL', role: 'Protected cruiser', year: 1903, paint: 'victorian', dim: [137.6, 15, 5.7], t: [5595, 5750], kts: 22.9, power: '17,400 ihp, 3 shafts, triple expansion', crew: 463, range: '6,000 nm at 10 kts', arm: [0, 60, 70],
    blurb: 'Long, light and quick to shake, and she needed a mile and a quarter to turn round. She fought in the Adriatic in 1914 and shelled the Turkish coast. France laid down no more light cruisers for twenty years.',
    hull: { z: [0, 4.5, 9, 4.5, 9, 6.6, 80, 6.6, 80, 7.6, 100, 8.1], rake: -0.4, bow: 'plumb', stern: 'round', sd: 0.26, ports: 2, tumble: 0.03, plank: true },
    parts: [['f', 30.2, 15.4, 2.9, 2.8, { cap: 'band', base: 0.8 }], ['f', 38.7, 15.4, 2.9, 2.8, { cap: 'band', base: 0.8 }], ['f', 63.7, 15.6, 2.9, 2.8, { cap: 'band', base: 0.8 }], ['f', 72.6, 15.8, 2.9, 2.8, { cap: 'band', base: 0.8 }], ['h', 22, 26.8, 0.44, 2.8, { deck: 1 }], ['m', 23.6, 35, 'pole', { at: 27, r: 0.7, yards: [], gaff: 8 }], ['h', 75.8, 82, 0.46, 3.2, { deck: 1 }], ['m', 78, 36, 'pole', { at: 20.6, r: 1.1, yards: [] }], ['b', 79, 81.6, 0.46, 'open', 1, { top: 13.8 }], ['o', [34.4, 44, 51.6, 68], 0.78, 9, 1.4], ['v', [34.4, 42.4, 60, 68], 0.24, 0.6]],
    guns: [['fr164_45s', [85.6, 16.6], 0, 0.1, { b: 'main' }], ['fr164_45c', [78.6, 58, 23.6], 0, 0, { z: 4.1, b: 'main' }], ['uk47mm', [62, 47, 28], 0.62, 0.1], ['uk47mm', [94, 5], 0.24, 0.1], ['fr45t', 68, 0.5]], labels: { main: '6.4-inch guns' },
  },
];
