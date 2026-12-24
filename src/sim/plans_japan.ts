import type { Plan } from './shipplan.ts';

export const PLANS_JAPAN: Plan[] = [
  {
    id: 'mikasa', name: 'Mikasa', cls: 'Mikasa', nation: 'Japan', type: 'BB', year: 1902, dim: [131.7, 23.2, 8.3], t: [15140, 15179], kts: 18, power: '15,000 ihp, 2 shafts, triple expansion', crew: 830, range: '9,000 nm at 10 kts', arm: [229, 76, 254],
    blurb: 'Togo\'s flagship at Tsushima, where she led the line that destroyed the Russian Baltic Fleet. Built at Barrow, she is the last pre-dreadnought battleship left in the world.',
    flush: 1, hull: { z: [0, 5, 29, 4.9, 29, 6.9, 67.6, 6.9, 67.6, 4.9, 100, 5.4], rake: 2.4, stern: 'counter', ports: 1 },
    parts: [['h', 29.4, 35.6, 0.44, 2.6, { deck: 1 }], ['h', 61.4, 67, 0.44, 2.6, { deck: 1 }], ['h', 42, 60, 0.3, 1.2], ['b', 62.4, 67, 0.34, 'open', 2], ['h', 30.6, 34, 0.28, 2.4], ['f', 48, 21.2, 4, 3.7, { cap: 'flat', base: 1.4 }], ['f', 55, 21.2, 4, 3.7, { cap: 'flat', base: 1.4 }], ['m', 36.2, 47, 'fight', { at: 19, r: 1.8, yards: [26.6, 5.6, 34.4, 3.4] }], ['m', 60.8, 47, 'fight', { at: 18.8, r: 1.8, yards: [26, 5.6, 34, 3.4] }], ['g', 'brrange9', 65.4, 0, 0.6], ['o', [40.4, 48.6, 56.8], 0.6, 9, 1.6], ['o', [11], 0.6, 8, 1.4], ['v', [44.6, 51.5, 58], 0.3, 0.55], ['l', [32.4, 64], 0.24, 0.8], ['n', 12, 84]],
    guns: [['uk12_40t', [72.8, 24.4], 0, 0.5], ['uk6_40c', [66, 56.4, 47.6, 39.8, 31.6], 0, -2.1], ['uk6_40c', [60.4, 36.6], 0, 0], ['uk12pdr', [53.4, 50, 46.4, 43], 0.92], ['uk12pdr', [80, 86, 14, 7], 0.6], ['uk47mm', [31, 63.6], 0.4], ['uk18t', [70, 28], 0.6]],
  },
  {
    id: 'myoko', name: 'Myoko', cls: 'Myoko class', nation: 'Japan', type: 'CA', role: 'Heavy cruiser', year: 1941, dim: [203.8, 19.5, 6.4], t: [13000, 15933], kts: 33.8, power: '130,000 shp, 4 shafts', crew: 891, range: '7,000 nm at 14 kts', arm: [102, 35, 25],
    blurb: 'Ten 8-inch guns and sixteen Long Lances. The four sisters fought at the Java Sea, Komandorski Islands, Empress Augusta Bay and Surigao Strait.',
    hull: { z: [0, 3.6, 24, 5.2, 56, 5.3, 74, 5.4, 100, 8.4], rake: 5, sd: 0.4, bow: 'spoon' },
    parts: [['h', 29, 67.4, 0.5, 2.6], ['h', 36.6, 42.6, 0.3, 4], ['h', 43, 59, 0.3, 1.4], ['b', 59.8, 66.8, 0.6, 'ijn', 5], ['g', 't94', 60.6, 0, 3.4], ['g', 't22', 59.2, 0.4, 0.3], ['g', 'jprange6', 63.4, 0, 0.8], ['f', 45, 17.4, 6, 3.8, { rake: 1.6 }], ['f', 53, 20, 8, 4, { rake: 2.4, to: [56.6] }], ['m', 58.6, 29, 'tripod', { legs: 2.6, yards: [27, 4] }], ['g', 't21', 58.6, 0, 29], ['m', 41.2, 37, 'tripod', { legs: -3, yards: [24, 3.4] }], ['k', 40.4, 0, 9, -9], ['g', 'jprange6', 38, 0, 0.6], ['c', 32.4, 0.72, 19, 176], ['o', [61.6], 0.76, 9, 0.5], ['o', [48.8], 0.42, 9, 0.6], ['l', [49.4, 56.8], 0.34, 3], ['v', [47.8, 50.6], 0.26, 0.45]],
    guns: [['jp20_50', [79, 74.8, 70.4, 26, 21.2], 0, [0.5, 3.2, 0.5, 3.2, 0.5], {}], ['jp127hl', [54.8, 43], 0.7, 2.4], ['t93q', [48.6, 39.8], 0.8, [0.05, -0.75]], ['jp25t', [50.6, 38.6], 0.62], ['jp13t', 65.8, 0.72], ['jprail', 3, 0.3]],
  },
  {
    id: 'aoba', name: 'Aoba', cls: 'Aoba class', nation: 'Japan', type: 'CA', role: 'Heavy cruiser', year: 1940, dim: [185.2, 17.6, 5.7], t: [9000, 10651], kts: 33, power: '102,000 shp, 4 shafts', crew: 657, range: '8,000 nm at 14 kts', arm: [76, 36, 25],
    blurb: 'Six 8-inch guns on the lightest hull Hiraga could contrive. Flagship at Savo Island and wrecked at Cape Esperance, Aoba came back again and again until she settled at Kure in 1945.',
    hull: { z: [0, 3.6, 22, 4, 45, 5.2, 76, 6, 100, 7.6], rake: 5, sd: 0.4, bow: 'spoon' },
    parts: [['h', 31.6, 49, 0.6, 3.4], ['h', 50, 72, 0.6, 2.4], ['h', 61.6, 69, 0.6, 2.4, { r: 1 }], ['b', 62, 67.6, 0.58, 'ijn', 4], ['g', 't94', 62.6, 0, 1.6], ['g', 'jprange6', 66, 0, 1.2], ['f', 47.2, 18, 6, 3.6, { rake: 1.8 }], ['f', 55.6, 19, 7.4, 3.8, { rake: 2.4, to: [59.2] }], ['m', 60.4, 34, 'tripod', { legs: 2.4, yards: [27.6, 3.6] }], ['g', 't21', 60.4, 0, 34], ['m', 36.8, 36, 'tripod', { legs: -2.6, yards: [26, 3] }], ['k', 35.6, 0, 9, -8], ['g', 'jprange6', 40.8, 0, 1.4], ['c', 27.6, 0, 19, 170], ['o', [67, 38.43], 0.82, 8.5, 0.4], ['l', [51.4], 0.3, 3], ['v', [52, 44], 0.28, 0.45]],
    guns: [['jp20_50', [82.2, 76.8, 19.6], 0, [0.5, 3.2, 1.3]], ['jp12_45h', [53.8, 44.6], 0.84], ['t93q', [57.8, 39.84], 0.87, [0.3, 0.05]], ['jp25t', [50.6, 42.4], 0.44], ['jp13t', 67.4, 0.72], ['jprail', 3, 0.3]],
  },
  {
    id: 'yubari', name: 'Yubari', cls: 'Yubari', nation: 'Japan', type: 'CL', role: 'Light cruiser', year: 1943, dim: [138.9, 12, 3.6], t: [3560, 4447], kts: 34.8, power: '57,900 shp, 3 shafts', crew: 340, range: '3,310 nm at 14 kts', arm: [58, 25, 25],
    blurb: 'Hiraga\'s experiment: the broadside of a 5,500-ton cruiser on little more than half the weight. Her single trunked funnel set the style for a generation of Japanese warships.',
    hull: { z: [0, 2.6, 61, 2.8, 61, 5, 100, 6.8], rake: 3, sd: 0.4, bow: 'spoon', ports: 1 },
    parts: [['h', 17.4, 28, 0.5, 2.5], ['h', 34.8, 39, 0.44, 2.2], ['h', 45.6, 60.8, 0.44, 2.4], ['h', 61.2, 80, 0.5, 2.3], ['b', 60.8, 69, 0.56, 'ijn', 4, { top: 14.4 }], ['g', 'jprange6', 63, 0, 1], ['f', 52, 13.6, 7, 3.2, { rake: 1, to: [58.6] }], ['m', 60.2, 25, 'tripod', { legs: 1.6, rake: 1.2, yards: [20, 2.4] }], ['m', 28.4, 20, 'pole', { rake: 1, yards: [17, 2] }], ['l', [47.4], 0, 1.6], ['o', [57.4], 0.76, 8, 1], ['v', [50, 55.8], 0.4, 0.35], ['w', 87, 0.7]],
    guns: [['jp14_50t', [76.2, 22.4], 0, [0.3, 0.2]], ['jp61t', [32, 42.4], 0, 0.1], ['jp25tr', 36.8, 0], ['jp25t', [47.8, 67.4], 0.36], ['jp25t', 27.2, 0.3], ['jp25s', [54, 83.6, 14], 0.5], ['jprail', 3, 0.4]],
  },
];
