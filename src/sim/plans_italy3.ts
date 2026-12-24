import type { Plan } from './shipplan.ts';

/** Italy: the first dreadnoughts, and the missile ships of the Cold War. */
export const PLANS_ITALY3: Plan[] = [
  {
    id: 'dante', name: 'Dante Alighieri', cls: 'Dante Alighieri', nation: 'Italy', type: 'BB', year: 1915, dim: [168.1, 26.6, 8.8], t: [19552, 21600], kts: 22.8, power: '32,190 shp, 4 shafts', crew: 981, range: '4,800 nm at 10 kts', arm: [254, 38, 254, 0.2],
    blurb: 'Italy\'s first dreadnought and the first battleship anywhere designed with triple turrets. She spent the war guarding the mouth of the Adriatic and bombarded Durazzo in October 1918.',
    hull: { z: [0, 6, 26.6, 6, 26.6, 7.6, 36, 7.6, 36, 6, 63, 6, 63, 7.6, 100, 7.9], rake: -0.6, bow: 'ram', stern: 'round', ports: 2, sd: 0.3, plank: true, full: 2.4 },
    parts: [['h', 28.4, 35.4, 0.4, 0.8, { deck: 1 }], ['f', 30.1, 19.2, 3.8, 4, { cap: 'band' }], ['f', 33.8, 19.2, 3.8, 4, { cap: 'band' }], ['m', 32, 50, 'pole', { at: 27, r: 0.9, yards: [27, 5] }], ['h', 63.2, 69.4, 0.4, 0.8, { deck: 1 }], ['f', 64.4, 22, 3.8, 4, { cap: 'band' }], ['f', 68.3, 22, 3.6, 4, { cap: 'band' }], ['b', 70, 73.8, 0.4, 'open', 3, { top: 17 }], ['m', 71.4, 50, 'tripod', { at: 29, legs: 4, r: 1, yards: [30, 5] }], ['g', 'itdct', 71.8, 0, 0.3], ['k', 36.2, 0.4, 10, 10, 0.3], ['o', [31.8, 67], 0.62, 9, 0.6], ['o', [47.6], 0.56, 9, 0.5], ['l', [32, 70.6], 0.3, 1.4], ['v', [27.4, 48.8, 61.6], 0.24, 0.5], ['n', 26, 74]],
    guns: [['it305_46tr', [77, 21.6], 0], ['it305_46tr', [41.8, 53.8], 0, 0.2], ['it120_50c', [83, 71, 68.4, 65.8, 34.6, 31.8, 29], 0, -0.6], ['it120_45t', [74.4, 24.8], 0.8, 0], ['it76_50', [70, 63.8, 58, 35, 28], 0.5], ['uk18b', 62, 0.6]],
  },
  {
    id: 'cavour', name: 'Leonardo da Vinci', cls: 'Conte di Cavour class', nation: 'Italy', type: 'BB', year: 1915, dim: [176, 28, 9.3], t: [23087, 24677], kts: 21.6, power: '32,300 shp, 4 shafts', crew: 1235, range: '4,800 nm at 10 kts', arm: [254, 111, 254, 0.2],
    blurb: 'Thirteen twelve-inch guns in five turrets, triple below and twin above, gave these three the heaviest broadside of their size. Leonardo da Vinci blew up in Taranto harbour in August 1916 and was raised, still upside down, three years later.',
    hull: { z: [0, 5, 29, 5.2, 29, 7.3, 100, 7.6], rake: -0.6, bow: 'ram', stern: 'round', ports: 2, sd: 0.3, plank: true, full: 2.4 },
    parts: [['h', 32.4, 40.6, 0.42, 3.4, { deck: 1 }], ['h', 33, 36, 0.32, 3], ['f', 38, 22.4, 5.6, 4.6, { cap: 'band', base: 1.4 }], ['m', 41.6, 57, 'tripod', { at: 32.4, legs: 4, r: 1.1, yards: [44, 5] }], ['h', 54.8, 64.4, 0.42, 3.4, { deck: 1 }], ['m', 55.6, 57, 'tripod', { at: 32.4, legs: 4, r: 1.1, yards: [44, 5] }], ['f', 58.4, 23.6, 5.6, 4.6, { cap: 'band', base: 1.4 }], ['b', 60.8, 64.4, 0.4, 'open', 2, { top: 17.4 }], ['g', 'itdct', 62.6, 0, 0.3], ['g', 'brrange9', 34.4, 0, 0.3], ['k', 44, 0.34, 11, 10, 0.3], ['o', [43, 54], 0.6, 10, 0.6], ['l', [61.4, 35], 0.28, 1.6], ['v', [44, 53], 0.2, 0.6], ['n', 24, 78]],
    guns: [['it305_46tr', [76.6, 20], 0], ['it305_46tr', 47.8, 0, 0.4], ['it305_46t', [68, 28.4], 0, [3.6, 2.6]], ['it120_50c', [66, 63.4, 58, 55.2, 52.4, 43.4, 40.6, 37.8, 32.6], 0, -0.5], ['it76_50', [71.6, 59.6, 51.6, 42.4, 25], 0.5], ['uk18b', 62, 0.6]],
  },
];
