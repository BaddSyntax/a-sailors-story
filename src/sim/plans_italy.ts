import type { Plan } from './shipplan.ts';

export const PLANS_ITALY: Plan[] = [
  {
    id: 'roma', name: 'Roma', cls: 'Littorio class', nation: 'Italy', type: 'BB', batch: ['littorio40', 'Roma', 'Longer, with a higher bow against the sea and twice the light guns.'], year: 1942, dim: [240.6, 32.8, 9.6], t: [40992, 45485], kts: 30, power: '128,200 shp, 4 shafts', crew: 1830, range: '4,700 nm at 14 kts', arm: [350, 162, 350, 0.55],
    blurb: 'Fastest and hardest-hitting battleship Italy built, with fifteen-inch guns that outranged every rival. Sunk by two German guided bombs on 9 September 1943, on her way to surrender.',
    hull: { z: [0, 4.6, 23, 4.8, 23, 6.6, 72, 6.8, 100, 10], rake: 4, bow: 'bulb', stern: 'transom', sd: 0.42, sw: 0.24 },
    parts: [['h', 33, 60.6, 0.5, 3, { deck: 1 }], ['h', 35, 60, 0.38, 2.6], ['h', 53.4, 60, 0.34, 2.4, { r: 1 }], ['b', 53.6, 59.4, 0.36, 'it', 6, { r: 2 }], ['g', 'itdct', 56.4, 0, 1.2], ['h', 36.4, 39.6, 0.22, 5.6, { r: 2 }], ['g', 'itdct', 38, 0, 0.8], ['m', 36.7, 32, 'pole', { yards: [26, 3.6] }], ['m', 53, 46, 'pole', { yards: [31, 4] }], ['f', 43.8, 21, 7.6, 5.4, { cap: 'slant', base: 1.6 }], ['f', 49.9, 23.2, 7.6, 5.4, { cap: 'slant', base: 1.6 }], ['g', 'itdct', 47, 0.24, 1.2], ['c', 7.5, 0, 22, 180], ['k', 1.6, 0.24, 6, 5, 0.1], ['o', [34.6], 0.3, 10, 0.4], ['l', [40.8], 0.3, 2], ['w', 81, 1.2]],
    guns: [['it381_50', [72.4, 64.6, 28.8], 0, [0.8, 4.4, 4.6]], ['it152_55tr', [61.6, 31.6], 0.7, 0.4], ['it90_50', [57, 53, 49, 45, 41, 37], 0.8, 0.1], ['it37t', [55, 51.4, 40.6, 34], 0.44], ['it37t', 20, 0.5], ['it20t', [58.6, 37], 0.34], ['it20t', [80, 83, 18], 0.4]],
  },
  {
    id: 'zara', name: 'Zara', cls: 'Zara class', nation: 'Italy', type: 'CA', role: 'Heavy cruiser', batch: ['zara', 'Zara', 'Bridge clear of the fore funnel.'], year: 1938, dim: [182.8, 20.6, 7.2], t: [11680, 14300], kts: 32, power: '95,000 shp, 2 shafts', crew: 841, range: '5,360 nm at 16 kts', arm: [150, 70, 150],
    blurb: 'The best protected of the treaty heavy cruisers. Zara, Fiume and Pola were caught at point-blank range by British battleships off Matapan and lost in one night.',
    hull: { z: [0, 5, 29.4, 5.3, 29.4, 7.4, 100, 8], rake: 2.6, sd: 0.36, plank: true },
    parts: [['h', 34, 44.6, 0.44, 2.6, { deck: 1 }], ['h', 50.2, 66, 0.46, 2.6, { deck: 1 }], ['h', 51.4, 63.6, 0.4, 2.7, { r: 1 }], ['b', 56.4, 62.8, 0.46, 'it', 3, { top: 19.6, r: 1 }], ['h', 57.6, 59.6, 0.18, 4.6], ['g', 'itdct', 58.6, 0, 0.6], ['f', 38.8, 18.8, 5.6, 4, { cap: 'cowl', base: 1.6 }], ['f', 52.8, 20.4, 5.6, 4, { cap: 'cowl', base: 0.6 }], ['m', 42.4, 41, 'tripod', { at: 24.6, r: 1.6, legs: 2.8, yards: [25, 3.4] }], ['g', 'itdct', 35.4, 0, 3], ['o', [47.4], 0.64, 10, 0.6], ['o', [44.8], 0.3, 9, 0.6], ['k', 45.8, 0, 9, 5], ['c', 87, 0, 20, 0], ['l', [41], 0.32, 3], ['v', [49, 45.6], 0.26, 0.45], ['w', 81, 0.9]],
    guns: [['it203_53', [72.2, 65.4, 31.6, 25], 0, [0.6, 1, 1.8, 0.6]], ['it100_47t', [57.8, 54, 40.2, 36], 0.74], ['it37t', [63.6, 34.8], 0.56], ['it20t', [61.4, 47], 0.4]],
  },
  {
    id: 'soldati', name: 'Camicia Nera', cls: 'Soldati class', nation: 'Italy', type: 'DD', year: 1938, dim: [106.7, 10.2, 3.5], t: [1690, 2250], kts: 38, power: '48,000 shp, 2 shafts', crew: 187, range: '2,340 nm at 14 kts',
    blurb: 'Last and largest class of Italian fleet destroyers: one great trunked funnel, twin 4.7-inch mounts fore and aft and six torpedo tubes. Ten of the nineteen were lost.',
    hull: { z: [0, 2.6, 57, 2.6, 57, 5, 100, 5.9], rake: 2.4, ports: 2, stern: 'cruiser' },
    parts: [['h', 11.8, 24.6, 0.52, 3], ['h', 31.6, 39, 0.44, 2.2], ['h', 43.6, 57, 0.46, 2.3], ['h', 57.4, 73.4, 0.64, 2.4, { r: 1 }], ['b', 60.4, 73, 0.54, 'it', 1, { top: 11, r: 1 }], ['g', 'itdct', 62.4, 0, 0.8], ['f', 54, 13.2, 5.2, 3, { cap: 'slant', rake: 0.6, base: 1 }], ['m', 59.4, 25, 'tripod', { legs: 1.4, rake: 0.6, yards: [21, 2] }], ['m', 23, 15.6, 'pole', { yards: [13, 1.4] }], ['l', [46], 0, 1.4], ['o', [49, 59.4], 0.74, 6.5, 0.6], ['v', [48.4, 41.4], 0.3, 0.35]],
    guns: [['it120_50t', [78.6, 18], 0, [0.3, 0.2]], ['it37t', 35.4], ['it533tr', [28.2, 41.6], 0], ['it20t', [66.4, 47], 0.5], ['it20t', 20.6, 0.62, 0.1, { z: 2.7 }], ['dcrail', 3, 0.4]],
  },
  {
    id: 'scipione', name: 'Scipione Africano', cls: 'Capitani Romani class', nation: 'Italy', type: 'CL', role: 'Scout cruiser', batch: ['scipione', 'As built', 'Scout with eight 135 mm guns and 40 knots.'], year: 1943, dim: [142.9, 14.4, 4.9], t: [3686, 5334], kts: 40, power: '110,000 shp, 2 shafts', crew: 418, range: '4,350 nm at 18 kts',
    blurb: 'An oversized destroyer built to catch the French super-destroyers. Scipione fought off British torpedo boats in the Strait of Messina at night, at over 40 knots.',
    hull: { z: [0, 4.2, 58.6, 4.3, 58.6, 6.7, 75, 6.8, 75, 5.6, 100, 7.4], rake: 2.8, stern: 'transom', sd: 0.5, sw: 0.3, ports: 2 },
    parts: [['h', 20.4, 36.6, 0.46, 2.4], ['h', 31.6, 36, 0.32, 3.2], ['h', 39, 50, 0.5, 2.2], ['h', 59, 73.6, 0.56, 2.5], ['b', 65.4, 73.4, 0.52, 'it', 2, { top: 15, r: 1 }], ['g', 'itdct', 69.4, 0, 1.6], ['f', 44.4, 16, 5.2, 3.4, { cap: 'hood', base: 1.4 }], ['f', 61.8, 16.4, 5.2, 3.4, { cap: 'hood', base: 0.8 }], ['m', 65.2, 30, 'tripod', { legs: 1.4, yards: [22, 2.6] }], ['m', 36, 18, 'pole', { yards: [16.6, 2] }], ['o', [54], 0.72, 8, 0.8], ['k', 51.2, 0.3, 4, 5, 0.6], ['l', [47.4], 0.3, 2.4], ['w', 88, 0.8]],
    guns: [['it135_45t', [84, 77.8, 22.4, 15.6], 0, [0.4, 2.6, 0.5, 0.4]], ['it533q', [27.8, 54], 0, [0.05, 0.05]], ['it37s', [42.2, 47], 0.42], ['it37s', [57.4, 38], 0.6], ['it20t', [66.8, 31, 60.4], 0.56]],
  },
];
