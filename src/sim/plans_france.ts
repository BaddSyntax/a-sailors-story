import type { Plan } from './shipplan.ts';

export const PLANS_FRANCE: Plan[] = [
  {
    id: 'fantasque', name: 'Le Fantasque', cls: 'Le Fantasque class', nation: 'France', type: 'DD', role: 'Large destroyer', year: 1936, dim: [132.4, 12.45, 5], t: [2569, 3400], kts: 40, power: '74,000 shp, 2 shafts', crew: 210, range: '4,000 nm at 15 kts',
    blurb: 'Ordered as contre-torpilleurs to outrun every cruiser afloat. Le Terrible touched 45 knots on trials, still the record for a ship with a displacement hull.',
    hull: { z: [0, 3.6, 62, 4, 62, 6.2, 82, 6.5, 100, 7.6], bow: 'raked', rake: 5.5, stern: 'cruiser' },
    parts: [['h', 68, 78, 0.62, 2.5, { r: 1 }], ['b', 68.8, 76.5, 0.52, 'fr', 3], ['g', 'jprange6', 71.5, 0, 0.6], ['f', 63.5, 15.5, 5.2, 2.8, { rake: 0.6, cap: 'slant', base: 1.4 }], ['h', 34, 45.5, 0.42, 2.2], ['f', 40.5, 14.8, 5.2, 2.8, { rake: 0.6, cap: 'slant' }], ['h', 13.5, 27, 0.44, 2.4], ['m', 67.6, 25, 'tripod', { legs: 1.6 }], ['m', 20.5, 14, 'pole'], ['o', [57.5], 0.6, 7.5], ['o', [47.5], 0.62, 6.5], ['l', [35.8], 0, 1.4], ['v', [59.5, 45.8], 0.3, 0.4], ['w', 90, 0.6]],
    guns: [['fr138_50', [86, 80.5, 25, 16.5, 9.5], 0, [0.1, 2.5, 0.1, 0.1, 0.1]], ['fr55tr', 56, 0.6], ['fr55tr', 31, 0], ['fr37t', 30, 0.55], ['fr13q', 66.5, 0.72]],
  },
];
