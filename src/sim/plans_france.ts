import type { Plan } from './shipplan.ts';

export const PLANS_FRANCE: Plan[] = [
  {
    id: 'fantasque', name: 'Le Fantasque', cls: 'Le Fantasque class', nation: 'France', type: 'DD', role: 'Large destroyer', year: 1936, dim: [132.4, 12.45, 5], t: [2569, 3400], kts: 40, power: '74,000 shp, 2 shafts', crew: 210, range: '4,000 nm at 15 kts',
    blurb: 'Ordered as contre-torpilleurs to outrun every cruiser afloat. Le Terrible touched 45 knots on trials, still the record for a ship with a displacement hull.',
    hull: { z: [0, 3.6, 62, 4, 62, 6.2, 82, 6.5, 100, 7.6], rake: 5.5, stern: 'cruiser', sd: 0.42, sw: 0.24 },
    parts: [['h', 68, 78, 0.62, 2.4, { r: 1 }], ['b', 68.8, 76.5, 0.52, 'fr', 2, { top: 12.6 }], ['g', 'frdct5', 71.5, 0, 0.6], ['f', 63.4, 14.6, 5, 2.8, { rake: 0.6, cap: 'slant', base: 1.4 }], ['h', 34, 45.5, 0.42, 2.2], ['f', 41, 13.8, 5, 2.8, { rake: 0.6, cap: 'slant' }], ['h', 13.5, 27, 0.44, 2.4], ['m', 67.2, 25, 'tripod', { legs: 1.6 }], ['m', 20.7, 14, 'pole'], ['o', [57.5], 0.6, 7.5], ['o', [47.5], 0.62, 6.5], ['l', [35.8], 0, 1.4], ['v', [59.5, 45.8], 0.3, 0.4], ['w', 90, 0.6]],
    guns: [['fr138_50', [86, 80.8, 25, 16.5, 9.5], 0, [0.1, 2.4, 0.1, 0.1, 0.1]], ['fr55tr', 53, 0.56], ['fr55tr', 30.4, 0], ['fr37t', 36.6, 0.3], ['fr13q', 66.4, 0.7]],
  },
  {
    id: 'richelieu', name: 'Richelieu', cls: 'Richelieu class', nation: 'France', type: 'BB', batch: ['richelieu40', '1943', 'Refitted at New York: fifty-six 40 mm guns, radar, no aircraft.'], year: 1943, dim: [247.9, 33, 9.7], t: [38500, 47548], kts: 30, power: '150,000 shp, 4 shafts', crew: 1670, range: '5,500 nm at 18 kts', arm: [330, 170, 430, 0.7],
    blurb: 'Eight 15-inch guns in two quadruple turrets, both forward. Refitted in New York in 1943 with American light guns, she fought beside the British Eastern Fleet.',
    hull: { z: [0, 6.5, 15.5, 6.5, 15.5, 8.6, 59.8, 8.4, 59.8, 6.3, 80, 6.7, 100, 8.6], rake: 5.5, stern: 'transom', sd: 0.42, sw: 0.24 },
    parts: [['h', 19.8, 53.2, 0.52, 3.2, { deck: 1 }], ['h', 28.4, 51.6, 0.4, 2.7], ['h', 53, 59.6, 0.46, 2.2], ['b', 44.2, 52.2, 0.42, 'turm', 8, { top: 32.5, r: 2 }], ['g', 'frdct', 46.8, 0, 1.4], ['f', 34.6, 25.4, 8, 5, { rake: 5.5, cap: 'slant', base: 2 }], ['h', 36.8, 39.2, 0.3, 11], ['g', 'frdct5', 38, 0, 0.8], ['m', 37, 38, 'pole', { yards: [33, 3.4] }], ['m', 44.8, 42, 'pole', { yards: [38, 4] }], ['g', 'frdct5', 50.8, 0, 0.8], ['g', 'frdct5', 30.4, 0, 1], ['o', [42], 0.32, 12, 0.4], ['k', 40.4, 0.5, 11, 3, 0.8], ['l', [43.6], 0.5, 1.6], ['w', 80, 1.2]],
    guns: [['fr380_45', [69.6, 57], 0, [0.8, 1]], ['fr152_55', 25.6, 0, 0.6], ['fr152_55', 22.6, 0.72, 0.5], ['fr100_45t', [47.6, 41.6, 35.6], 0.82], ['us40q', [31, 52], 0.62], ['us40q', [10.6, 6.6], 0.3], ['us40q', 63.4, 0.66], ['us20', [85, 83, 81, 19, 17.4, 55.6, 57.4], 0.8]],
  },
  {
    id: 'dunkerque', name: 'Dunkerque', cls: 'Dunkerque class', nation: 'France', type: 'BB', role: 'Fast battleship', batch: ['dunkerque', 'Dunkerque', 'The first ship, with a thinner belt.'], year: 1937, dim: [214.5, 31.1, 8.7], t: [26500, 35500], kts: 29.5, power: '112,500 shp, 4 shafts', crew: 1431, range: '7,500 nm at 15 kts', arm: [229, 140, 330, 0.7],
    blurb: 'The French answer to the German pocket battleships, with all eight 13-inch guns forward and a hangar aft. Crippled at Mers-el-Kebir, she was scuttled at Toulon.',
    hull: { z: [0, 6.8, 17.8, 6.8, 17.8, 8.6, 57.4, 8.4, 57.4, 6, 100, 7.7], rake: 5.5, stern: 'transom', sd: 0.42, sw: 0.24 },
    parts: [['h', 14.6, 22.6, 0.42, 4.6], ['h', 22.8, 56, 0.5, 3, { deck: 1 }], ['h', 24.8, 32.4, 0.34, 2.4], ['h', 46.4, 56.4, 0.44, 2.5, { r: 1 }], ['b', 46.8, 53.6, 0.4, 'turm', 8, { top: 34.5, r: 2 }], ['g', 'frdct', 49.8, 0, 1.6], ['g', 'frdct5', 54.8, 0, 2], ['m', 47.7, 48, 'pole', { yards: [42, 3.6] }], ['f', 39.4, 24, 8, 5.6, { cap: 'hood', base: 2.6 }], ['h', 26.8, 29, 0.2, 7], ['g', 'frdct', 27.9, 0, 1], ['m', 25.2, 38, 'pole', { yards: [32, 4] }], ['c', 8.4, 0, 22, 180], ['k', 16, 0.6, 9, -6, 0.3], ['o', [44], 0.4, 11, 0.4], ['l', [42.6], 0.4, 3], ['w', 84, 1.1]],
    guns: [['fr330_50', [72.8, 60.6], 0, [0.8, 3.6]], ['fr130_45q', 20.4, 0, 0.4], ['fr130_45q', 24.6, 0.76, 0.4], ['fr130_45t', 45, 0.8, 0.4], ['fr37t', [31.4, 34], 0.42], ['fr37t', [54.4], 0.4], ['fr13q', [58, 36.8], 0.66], ['fr13q', 64.6, 0.6]],
  },
];
