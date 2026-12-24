import type { Plan } from './shipplan.ts';

/** Smaller European navies: Sweden, the Netherlands and others with a few plans each. */
export const PLANS_EUROPE: Plan[] = [
  {
    id: 'sverige', name: 'HSwMS Sverige', cls: 'Sverige class', nation: 'Sweden', type: 'BB', role: 'Coast defence ship', year: 1917, dim: [121.6, 18.6, 6.2], t: [7125, 7633], kts: 22.5, power: '25,400 shp, 4 shafts', crew: 427, range: '2,720 nm at 14 kts', arm: [200, 45, 200],
    blurb: 'Paid for by public subscription when a government fell over building her. A pocket battleship for the skerries, quick enough to choose her fights.',
    hull: { z: [0, 5, 24, 4, 70, 4.1, 100, 5.6], rake: 0.8, bow: 'ram', stern: 'round', ports: 1, sd: 0.3, plank: true },
    parts: [['h', 28.6, 73.6, 0.5, 2.4, { deck: 1 }], ['h', 59.6, 68, 0.44, 2.4, { deck: 1 }], ['b', 60.6, 67.4, 0.4, 'open', 1], ['g', 'brrange9', 66.4, 0, 0.8], ['h', 29.8, 32.4, 0.24, 2.4], ['b', 29.6, 32.6, 0.24, 'open', 1], ['f', 47.5, 17.2, 4, 3.5, { base: 1 }], ['f', 57.4, 17.2, 4, 3.5, { base: 1 }], ['m', 60.4, 46, 'tripod', { at: 27, r: 1.5, legs: 2, yards: [26.4, 3.6] }], ['m', 32.5, 47, 'pole', { at: 13, r: 1.4, yards: [26.6, 2.4], gaff: 6 }], ['o', [36.6, 52], 0.76, 8.5, 0.6], ['k', 45.2, 0.5, 6, -6, 0.6], ['l', [54, 34.6], 0.3, 1.4], ['v', [44.4, 50.6], 0.26, 0.45], ['w', 86, 0.7]],
    guns: [['se283_45', [77.6, 24.2], 0, 0.5], ['se152_50t', 70.6, 0, 0.6], ['se152_50', [62, 48.6, 41], 0.82, 0.2, { z: 4.4 }], ['ru75_50', [38, 41.6], 0.3], ['uk47mm', [58, 33.4], 0.42], ['uk18t', 70, 0.6]],
  },
  {
    id: 'deruyter', name: 'HNLMS De Ruyter', cls: 'De Ruyter', nation: 'Netherlands', type: 'CL', year: 1936, dim: [170.8, 15.7, 5.1], t: [6000, 7548], kts: 32, power: '66,000 shp, 2 shafts', crew: 435, range: '6,800 nm at 12 kts', arm: [50, 30, 30],
    blurb: 'Built down to a price, but with the best anti-aircraft fire control of 1936. Doorman\'s flagship, lost with him in the Java Sea on 27 February 1942.',
    hull: { z: [0, 4.2, 21, 4.4, 21, 7.2, 100, 7.9], rake: 2.4, sd: 0.38, plank: true, ports: 3 },
    parts: [['h', 23, 60, 0.46, 2.5, { deck: 1 }], ['h', 28.4, 44, 0.46, 2.4], ['h', 61.4, 76.6, 0.46, 2.6, { r: 1 }], ['h', 61.8, 70.6, 0.52, 2.6, { r: 1 }], ['b', 62.6, 69, 0.4, 'tower', 6, { top: 27.5, r: 1 }], ['g', 'nldct', 65.4, 0, 1], ['g', 'nldct', 68.6, 0.26, 4], ['f', 53.8, 22.6, 6.8, 4, { base: 1.6 }], ['m', 63.4, 33, 'pole', { yards: [31, 2.6] }], ['g', 'nldct', 32.6, 0, 0.8], ['c', 47.4, 0, 17, 0], ['k', 56.6, 0.4, 14, 5, 0.6], ['o', [58.6], 0.76, 9.5, 0.7], ['l', [51.4], 0.3, 5], ['v', [49.4, 58], 0.28, 0.45], ['w', 88, 0.8]],
    guns: [['nl15_50', 78.4, 0, 0.1], ['nl15_50t', [73, 19.4, 13], 0, [0.6, 3.2, 0.5]], ['uk40h', [42.6, 38.8, 35.4], 0.34, 0.1], ['uk40h', 29.8, 0.3, 0.1], ['us50t', [67.4, 25], 0.5]], fix: {},
  },
];
