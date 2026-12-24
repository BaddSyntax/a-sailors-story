import type { Plan } from './shipplan.ts';

/** Federal Germany: the escorts of the Bundesmarine. */
export const PLANS_GERMANY3: Plan[] = [
  {
    id: 'hamburg', name: 'Hamburg', cls: 'Hamburg class', nation: 'Germany', type: 'DD', year: 1979, num: 'D181', dim: [133.7, 13.4, 5.2], t: [3340, 4330], kts: 35, power: '72,000 shp, 2 shafts', crew: 284, range: '6,000 nm at 13 kts',
    blurb: 'The first destroyers West Germany built for itself after the war, armed with French guns and later French missiles. Four of them guarded the Baltic exits, their raked twin funnels making them easy to pick out.',
    hull: { z: [0, 4, 55, 4, 75, 4.8, 100, 7], rake: 3, stern: 'transom', ports: 1, sd: 0.55 },
    parts: [['h', 21.6, 34, 0.5, 2.4], ['h', 30, 60, 0.62, 4.6, { rail: 1 }], ['h', 30.6, 36.6, 0.44, 4], ['g', 'm45', 33, 0, 0.6], ['f', 40.4, 19, 4, 3.8, { cap: 'cowl' }], ['m', 44.4, 20.6, 'lattice', { at: 20.2, r: 2, yards: [] }], ['g', 'lw02', 44.4, 0, 20.6], ['f', 55.2, 20.6, 4, 3.8, { cap: 'cowl' }], ['h', 60, 77, 0.66, 5], ['h', 60.6, 73.4, 0.5, 4.6], ['m', 60, 25, 'lattice', { at: 24.6, r: 2.2, yards: [] }], ['g', 'da08', 60, 0, 25], ['m', 57.6, 32.6, 'pole', { yards: [29.6, 2.6] }], ['g', 'm45', 64, 0, 3.2], ['b', 65.8, 76, 0.52, 'late', 1, { top: 15 }], ['g', 'm45', 67.6, 0, 0.6], ['o', [48, 26], 0.8, 7, 0.4], ['h', 77, 84, 0.46, 2.8], ['w', 93, 0.6]],
    guns: [['fr100_55', [87.2, 81.4], 0, 0.1], ['fr100_55', 17, 0, 0.1], ['exocet', 23.7, 0.44, 0.1, { face: 40 }], ['us40t', [58.4, 38], 0.78, 0.1], ['bofors375q', 78, 0, 0.1], ['mk32', 70, 0.88, 0.1]],
  },
  {
    id: 'lutjens', name: 'Lütjens', cls: 'Lütjens class', nation: 'Germany', type: 'DD', role: 'Missile destroyer', year: 1986, num: 'D185', batch: ['lutjens', 'After the 1980s refit', 'Standard and Harpoon from the stern launcher, new gun radar and digital fire control.'], dim: [134.4, 14.3, 6.1], t: [3370, 4500], kts: 35, power: '70,000 shp, 2 shafts', crew: 337, range: '4,500 nm at 20 kts',
    blurb: 'Three American missile destroyers of the Charles F. Adams type, altered for Germany with combined masts and funnels. They were the main air defence of the German fleet for thirty years; Mölders is now a museum ship at Wilhelmshaven.',
    hull: { z: [0, 4.4, 45, 4.1, 65, 5, 100, 9.6], rake: 4.6, stern: 'transom', ports: 1, sd: 0.55, sw: 0.4 },
    parts: [['h', 11, 45.6, 0.5, 2.6], ['h', 30.6, 45.6, 0.44, 4.8], ['g', 'spg51', 33.4, 0, 0.5], ['g', 'spg51', 36.8, 0, 3.2], ['m', 41.6, 20.4, 'mack', { at: 20, r: 3, yards: [] }], ['g', 'sps52c', 42, 0, 20.6], ['m', 44.4, 34, 'pole', { yards: [31.6, 5] }], ['h', 54.4, 74, 0.68, 6], ['m', 57.4, 21.6, 'mack', { at: 21.2, r: 3, yards: [] }], ['m', 60.6, 31, 'lattice', { at: 29.4, r: 2.6, yards: [28.6, 4] }], ['g', 'sps40', 60.6, 0, 31], ['m', 56.4, 44, 'pole', { yards: [36, 3] }], ['b', 61.6, 72.4, 0.5, 'late', 1, { top: 15.4 }], ['g', 'spg60', 68, 0, 0.8], ['h', 74, 77, 0.44, 2.8], ['o', [52.4], 0.8, 7, 0.4], ['w', 89, 0.6]],
    guns: [['sm1mr', 14.4, 0, 0.1], ['us5_54rf', [81.2, 24.4], 0, 0.1], ['asroc', 50, 0, 0.1], ['ram', 75.4, 0, 0.1], ['mk32', 66, 0.84, 0.1]],
  },
  {
    id: 'koln61', name: 'Köln', cls: 'Köln class', nation: 'Germany', type: 'DD', role: 'Frigate', year: 1962, num: 'F220', dim: [109.8, 11, 4.6], t: [2090, 2750], kts: 32, power: '38,000 shp, 2 shafts', crew: 238, range: '3,450 nm at 12 kts',
    blurb: 'Six fast escorts, the first warships of size to combine diesels with gas turbines, and Germany\'s first new frigates after the war. Augsburg and her sisters ended up in the Turkish navy or as practice hulks.',
    hull: { z: [0, 3.1, 50, 3.3, 70, 4.4, 100, 6.8], rake: 4.4, stern: 'transom', ports: 1, sd: 0.55 },
    parts: [['h', 20, 41, 0.54, 2.6], ['h', 29, 41, 0.44, 2.6], ['g', 'm45', 31.8, 0, 0.4], ['h', 35.4, 40, 0.34, 2.4], ['g', 'm45', 36.4, 0, 0.8], ['h', 41, 62, 0.62, 5.2], ['f', 47.4, 15.4, 8.6, 4.4, { cap: 'flat' }], ['m', 56, 21, 'lattice', { at: 20.4, r: 2, yards: [16, 3] }], ['g', 'da08', 56, 0, 21], ['m', 52.6, 30, 'pole', { yards: [28, 2] }], ['h', 62, 74, 0.6, 3.6], ['b', 59.6, 68, 0.52, 'late', 1, { top: 12.6 }], ['g', 'm45', [61, 65], 0, 0.4], ['h', 74, 82, 0.46, 2.6], ['o', [38, 46], 0.82, 6, 0.4]],
    guns: [['fr100_55', [83.6, 17], 0, 0.1], ['us40t', 79, 0, 0.1], ['us40t', 25.6, 0, 0.1], ['bofors375q', 72, 0, 0.1], ['se40_70', 57, 0.8, 0.1], ['mk32', 53, 0.9, 0.1]],
  },
  {
    id: 'brandenburg', name: 'Brandenburg', cls: 'Brandenburg class, Type 123', nation: 'Germany', type: 'DD', role: 'Frigate', year: 1995, num: 'F215', dim: [138.9, 16.7, 5], t: [3660, 4490], kts: 29, power: '51,000 shp, 2 shafts', crew: 219, range: '4,000 nm at 18 kts',
    air: [['lynx', 2]], blurb: 'Four submarine hunters that took the place of the Hamburg class, built of steel throughout and packed with ready-made weapon and electronics containers. Their Sea Sparrows stand in upright cells ahead of the bridge.',
    hull: { z: [0, 5, 18, 5, 19.4, 7.4, 76, 7.6, 100, 8.4], rake: 7, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['p', 9.6, 7.6], ['h', 18.8, 34.6, 0.8, 3.2, { lean: 0.5 }], ['h', 28, 34.4, 0.5, 2.6], ['g', 'stir', 27, 0, 0.6], ['m', 31.6, 17.6, 'tower', { at: 17.2, r: 2.4, yards: [] }], ['g', 'lw08', 31.6, 0, 17.6], ['h', 39.6, 47.6, 0.7, 3.2], ['f', 43.4, 16, 9, 7, { cap: 'flat' }], ['h', 47.6, 56, 0.5, 1.2], ['h', 56, 77, 0.82, 3.2, { lean: 0.5 }], ['h', 56.6, 69, 0.56, 2.2], ['m', 58.6, 22, 'tower', { at: 21.6, r: 3.2, yards: [21.4, 4] }], ['g', 'smarts', 58.6, 0, 22], ['m', 57, 27, 'pole', { yards: [] }], ['g', 'stir', 63, 0, 1.2], ['b', 64, 69.8, 0.7, 'mod', 1, { top: 13.8 }], ['g', 'fl1800', 53, 0.4, 0.4], ['k', 37, 0.3, 6, 6, 0.4]],
    guns: [['it76_62m', 85.8, 0, 0.1], ['mk48vls', 73.4, 0, 0.1], ['ram', 80.2, 0, 0.1], ['ram', 22, 0, 0.1], ['exocet', 53.6, 0.3, 0.05, { side: 1, face: 90 }], ['exocet', 50.4, 0.3, 0.05, { side: -1, face: 90 }], ['mk32', 48.4, 0.86, 0.1]],
  },
  {
    id: 'thetis61', name: 'Thetis', cls: 'Thetis class, Type 420', nation: 'Germany', type: 'PG', role: 'Submarine hunter', year: 1974, num: 'P6052', dim: [69.8, 8.2, 2.7], t: [599, 732], kts: 24, power: '6,000 bhp, 2 shafts, diesel', crew: 68, range: '2,760 nm at 15 kts',
    blurb: 'Five little ships ordered to pick up practice torpedoes and turned, when that did not work, into submarine hunters for the Baltic. All five were handed to Greece in the early 1990s.',
    hull: { z: [0, 2.8, 38, 2.8, 53, 3.2, 58, 5.2, 72, 5.2, 74.6, 3.6, 100, 4.4], rake: 2.6, stern: 'transom', ports: 1, sd: 0.6 },
    parts: [['h', 10, 24, 0.56, 2.2], ['h', 19.4, 23.8, 0.36, 2.4], ['h', 40, 54, 0.62, 2.6], ['f', 45.6, 10, 5, 3.2, { cap: 'flat' }], ['h', 53, 70, 0.68, 1.7], ['m', 60, 16, 'lattice', { at: 15.6, r: 1.1, yards: [12, 2.6] }], ['g', 'zw06', 60.7, 0, 16.2], ['m', 58.4, 21, 'pole', { yards: [] }], ['b', 62, 69.6, 0.5, 'late', 1, { top: 9.8 }]],
    guns: [['us40t', 14, 0, 0.1], ['bofors375q', 82, 0, 0.1], ['ukt2', 35, 0.7, 0.1], ['dcrail', 2, 0.4]],
  },
  {
    id: 'niobe', name: 'Niobe', cls: 'Gazelle class, rebuilt', nation: 'Germany', type: 'CL', role: 'Anti-aircraft and escort cruiser', year: 1943, dim: [105, 12.2, 5], t: [2360, 2963], kts: 18, power: '8,000 ihp, 2 shafts, triple expansion', crew: 268, arm: [0, 25, 50],
    blurb: 'Built for the Kaiser in 1900, sold to Yugoslavia as Dalmacija, taken by Italy as Cattaro and seized by Germany under her first name in 1943. Aground off the island of Silba that December, she was torpedoed by British motor boats.',
    hull: { z: [0, 5.2, 80, 5.2, 100, 6.2], rake: 1, bow: 'raked', stern: 'round', sd: 0.36, ports: 2, plank: true },
    parts: [['m', 25, 21, 'pole', { yards: [16, 2.4] }], ['h', 28, 63, 0.36, 1.6, { deck: 1 }], ['f', 45.4, 14, 3.2, 2.8, { cap: 'slant' }], ['f', 59.2, 15.4, 3.2, 2.8, { cap: 'slant' }], ['h', 63.6, 72, 0.44, 2.6], ['b', 64.4, 69.6, 0.46, 'open', 1, { top: 11.6 }], ['m', 71, 25, 'tripod', { at: 19, legs: -3.4, r: 0.8, yards: [20.6, 2.6] }], ['g', 'derange4', 67.6, 0, 0.9], ['o', [35.4, 44.4, 58.6], 0.62, 8, 0.6], ['l', [23.6], 0, 0.8], ['v', [31, 52], 0.3, 0.5]],
    guns: [['de88_45', [83.6, 77, 12.8, 8], 0, 0.1], ['de88_45', [52, 71.6], 0.76, 0.1], ['de20', [87.4, 90.4, 20.8, 16], 0, 0.1]],
  },
];
