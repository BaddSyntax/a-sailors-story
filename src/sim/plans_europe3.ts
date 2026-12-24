import type { Plan } from './shipplan.ts';

/** The Netherlands, Belgium, Spain and the northern navies in the Cold War. */
export const PLANS_EUROPE3: Plan[] = [
  {
    id: 'friesland', name: 'Friesland', cls: 'Friesland class', nation: 'Netherlands', type: 'DD', year: 1965, num: 'D812', dim: [116, 11.7, 5.2], t: [2497, 3070], kts: 36, power: '60,000 shp, 2 shafts', crew: 284, range: '4,000 nm at 18 kts',
    blurb: 'Eight submarine-hunting destroyers without torpedo tubes, relying on rocket launchers and quick automatic 12 cm guns. Seven were sold to Peru around 1980 and went on serving there for years.',
    hull: { z: [0, 3.2, 58, 3.1, 60, 5.7, 80, 6, 100, 7.4], rake: 2, stern: 'transom', ports: 1, sd: 0.6 },
    parts: [['h', 8.6, 58, 0.64, 2.5, { rail: 1 }], ['h', 28, 37.4, 0.46, 2.6], ['g', 'm45', 30, 0, 0.6], ['m', 35.2, 15, 'lattice', { at: 14.6, r: 2.2, yards: [] }], ['g', 'lw02', 35.2, 0, 15], ['f', 42.4, 15, 5, 4.6, { cap: 'cowl' }], ['h', 57.6, 81, 0.62, 2.6], ['h', 62.4, 72.4, 0.52, 3.6], ['m', 60.4, 20, 'lattice', { at: 19.6, r: 1.9, yards: [] }], ['g', 'da02', 60.4, 0, 20], ['m', 57.2, 31, 'pole', { yards: [26, 3], rake: 0 }], ['b', 63, 70.4, 0.5, 'late', 1, { top: 15 }], ['g', 'm45', 65, 0, 0.6], ['o', [49], 0.72, 7, 0.4], ['w', 92, 0.6]],
    guns: [['nl120_50t', [83.4, 17], 0, 0.1], ['bofors375q', [75.4, 79.4], 0, 0.1], ['se40_70', [47.6, 40, 27], 0.7, 0.1], ['dcrail', 1.4, 0.4]],
  },
  {
    id: 'speijk', name: 'Van Speijk', cls: 'Van Speijk class', nation: 'Netherlands', type: 'DD', role: 'Frigate', year: 1970, num: 'F802', dim: [113.4, 12.5, 4.8], t: [2200, 2850], kts: 28.5, power: '30,000 shp, 2 shafts', crew: 251, range: '4,500 nm at 12 kts',
    air: [['wasp', 1]], blurb: 'Six frigates of the British Leander design fitted with Dutch radar and two Sea Cat launchers. All were sold to Indonesia between 1986 and 1989 and formed the core of its fleet.',
    hull: { z: [0, 4.6, 76, 4.8, 80, 6.4, 100, 7.4], rake: 2, stern: 'transom', ports: 1, sd: 0.6 },
    parts: [['p', 19.6, 6], ['h', 26.4, 40, 0.68, 4.8], ['h', 35, 39.8, 0.4, 2.2], ['m', 38, 17, 'tower', { at: 16.6, r: 1.6, yards: [] }], ['g', 'lw02', 38, 0, 17], ['h', 40, 68.6, 0.66, 2.4], ['f', 48.6, 16.4, 5, 4.6, { cap: 'flat' }], ['h', 53, 68.4, 0.6, 2.6], ['m', 56.4, 22.6, 'tower', { at: 22.2, r: 1.5, yards: [22.4, 4], arms: [16, 2.2] }], ['g', 'da02', 56.4, 0, 22.6], ['m', 54, 34, 'pole', { yards: [27, 2] }], ['b', 61, 68.4, 0.6, 'late', 1, { top: 11.6 }], ['g', 'm45', 63.4, 0, 0.8], ['o', [50.4], 0.82, 7, 1]],
    guns: [['uk45_6', 73, 0, 0.1], ['seacat', 30, 0.36, 0.1], ['limbo', 11, 0, 0.1], ['mk32', 42.6, 0.84, 0.1]],
  },
  {
    id: 'tromp', name: 'Tromp', cls: 'Tromp class', nation: 'Netherlands', type: 'DD', role: 'Missile frigate', year: 1977, num: 'F801', dim: [138.2, 14.8, 5.2], t: [3665, 4308], kts: 28, power: '44,000 shp, 2 shafts', crew: 306, range: '5,000 nm at 18 kts',
    air: [['lynx', 1]], blurb: 'Two flagships built to replace the old Dutch cruisers, with a giant plastic dome over a radar that did the work of four. The ball gave Tromp the nickname Kojak, after the bald television detective.',
    hull: { z: [0, 5.8, 60, 5.6, 80, 7, 100, 8.4], rake: 3, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['p', 7.4, 6], ['h', 14, 29.4, 0.66, 2.6], ['h', 14, 21.8, 0.5, 2], ['h', 32, 50.4, 0.7, 5], ['g', 'spg51', 34.2, 0, 0.6], ['g', 'spg51', 38.4, 0, 3.4], ['m', 43.4, 22.4, 'tower', { at: 22, r: 2.4, yards: [22.6, 4] }], ['m', 43.4, 31, 'pole', { yards: [27, 1.6] }], ['h', 50.4, 60, 0.6, 3.2], ['f', 51.6, 14.4, 7, 5, { cap: 'flat' }], ['h', 60, 70.4, 0.72, 7], ['h', 60, 66, 0.6, 4.4], ['g', 'sps01', 62.6, 0, 0.1], ['b', 65.8, 69.6, 0.64, 'late', 1, { top: 16.4 }], ['h', 70.4, 78.6, 0.5, 3.8], ['g', 'wm25', 73, 0, 0.8], ['o', [47], 0.88, 7, 0.4], ['w', 90, 0.5]],
    guns: [['nl120_50t', 81.8, 0, 0.1], ['ssparrow', 76.8, 0, 0.1], ['sm1mr', 24.6, 0, 0.1], ['harpoon', 56, 0.5, 0.1, { face: 58 }], ['mk32', 30.6, 0.84, 0.1]],
  },
  {
    id: 'kortenaer', name: 'Kortenaer', cls: 'Kortenaer class', nation: 'Netherlands', type: 'DD', role: 'Frigate', year: 1979, num: 'F807', dim: [130.2, 14.4, 4.4], t: [3000, 3785], kts: 30, power: '51,600 shp, 2 shafts', crew: 200, range: '4,700 nm at 16 kts',
    air: [['lynx', 2]], blurb: 'Ten standard frigates for the Atlantic convoys, which also gave Germany the hull of its Bremen class. Greece bought the whole Dutch run in the end, apart from two that went to the United Arab Emirates.',
    hull: { z: [0, 5, 54, 5.2, 75, 6.6, 100, 7.6], rake: 5.4, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['p', 9.8, 6.6], ['h', 19.8, 34, 0.8, 5.6], ['m', 32.4, 15.6, 'lattice', { at: 15.2, r: 1.9, yards: [] }], ['g', 'lw08', 32.4, 0, 15.6], ['h', 34, 60, 0.62, 2.8], ['h', 38, 43, 0.5, 2.8], ['f', 45.4, 15, 8, 5.4, { cap: 'flat' }], ['m', 48.4, 25, 'pole', { yards: [23.6, 1] }], ['h', 50, 55, 0.4, 5], ['h', 60, 76, 0.74, 5], ['m', 62, 21, 'tower', { at: 20.6, r: 2.2, yards: [16.6, 4] }], ['g', 'wm25', 62, 0, 21], ['m', 60.2, 29.4, 'pole', { yards: [] }], ['h', 64.4, 72.6, 0.5, 2.2], ['g', 'zw06', 65.5, 0, 2.2], ['b', 66.6, 72.6, 0.64, 'late', 1, { top: 14.8 }], ['g', 'stir', 68.6, 0, 0.6], ['h', 76, 80, 0.46, 2], ['w', 91, 0.5]],
    guns: [['it76_62m', 84, 0, 0.1], ['ssparrow', 78, 0, 0.1], ['it76_62m', 27.4, 0, 0.1], ['harpoon', 59.2, 0.3, 0.05, { side: 1, face: 90 }], ['harpoon', 57.2, 0.3, 0.05, { side: -1, face: 90 }], ['mk32', 37, 0.86, 0.1]],
  },
  {
    id: 'heemskerck', name: 'Jacob van Heemskerck', cls: 'Jacob van Heemskerck class', nation: 'Netherlands', type: 'DD', role: 'Air defence frigate', year: 1989, num: 'F812', dim: [130.2, 14.4, 4.4], t: [3000, 3750], kts: 30, power: '51,600 shp, 2 shafts', crew: 197, range: '4,700 nm at 16 kts',
    blurb: 'Two Kortenaers finished as air defence ships, with a Standard launcher where the hangar would have been. Jacob van Heemskerck and Witte de With were later sold to Chile together.',
    hull: { z: [0, 5, 54, 5.2, 75, 6.6, 100, 7.6], rake: 5.4, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['h', 6, 60, 0.66, 2.6], ['h', 26, 34, 0.5, 2.6], ['g', 'stir240', 27.6, 0, 0.8], ['m', 32.8, 14.4, 'lattice', { at: 14, r: 1.9, yards: [] }], ['g', 'lw08', 32.8, 0, 14.4], ['h', 38, 43, 0.5, 4], ['f', 45, 14.8, 8, 5.4, { cap: 'flat' }], ['m', 48.4, 25, 'pole', { yards: [23.6, 1] }], ['h', 50, 55, 0.4, 5], ['h', 59.6, 75, 0.76, 5.6], ['h', 60, 66, 0.44, 2.6], ['m', 61.8, 24, 'tower', { at: 23.6, r: 2.2, yards: [20, 4] }], ['g', 'da08', 61.8, 0, 24], ['m', 59.4, 34, 'pole', { yards: [29.8, 3] }], ['b', 66.4, 72.6, 0.62, 'late', 1, { top: 14.4 }], ['g', 'stir240', 68.4, 0, 0.6], ['h', 75, 79.6, 0.46, 2], ['w', 91, 0.5]],
    guns: [['sm1mr', 21.4, 0, 0.1], ['ssparrow', 77.6, 0, 0.1], ['goalkeeper', 9, 0, 0.1], ['harpoon', 58.6, 0.3, 0.05, { side: 1, face: 90 }], ['harpoon', 56.6, 0.3, 0.05, { side: -1, face: 90 }], ['mk32', 37, 0.86, 0.1]],
  },
  {
    id: 'doorman', name: 'Karel Doorman', cls: 'Karel Doorman class', nation: 'Netherlands', type: 'DD', role: 'Frigate', year: 1992, num: 'F827', dim: [122.3, 14.4, 4.3], t: [2800, 3320], kts: 30, power: '37,550 shp, 2 shafts', crew: 154, range: '5,000 nm at 18 kts',
    air: [['lynx', 1]], blurb: 'Eight general-purpose frigates with sloping sides to blunt radar echoes and a crew of only about 150. After the Cold War they were too many for the Dutch budget; Belgium, Chile and Portugal bought six.',
    hull: { z: [0, 4.6, 40, 4.8, 75, 6.4, 100, 8.4], rake: 5.4, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['p', 10, 6.4], ['h', 21.4, 39.6, 0.82, 5.6, { lean: 0.4 }], ['g', 'stir', 24, 0, 0.6], ['m', 34, 15, 'lattice', { at: 14.6, r: 1.9, yards: [] }], ['g', 'lw08', 34, 0, 15], ['h', 39.6, 57, 0.6, 2.2], ['f', 48.4, 13.6, 8, 6, { cap: 'flat' }], ['h', 55, 77, 0.8, 5, { lean: 0.4 }], ['m', 59.8, 24.6, 'tower', { at: 24.2, r: 2, yards: [23.6, 3] }], ['m', 58, 30, 'pole', { yards: [] }], ['h', 62, 66.6, 0.4, 4.4], ['g', 'smarts', 64.4, 0, 1], ['b', 66.6, 73.4, 0.68, 'mod', 1, { top: 14.6 }], ['g', 'stir', 68, 0, 0.6], ['w', 91, 0.5]],
    guns: [['it76_62m', 84.4, 0, 0.1], ['goalkeeper', 29.4, 0, 0.1], ['harpoon', 43.4, 0.3, 0.05, { side: 1, face: 90 }], ['harpoon', 41.4, 0.3, 0.05, { side: -1, face: 90 }], ['mk48vls', 36.6, 0.86, 0.1], ['mk32', 53, 0.88, 0.1]],
  },
  {
    id: 'baleares73', name: 'Baleares', cls: 'Baleares class', nation: 'Spain', type: 'DD', role: 'Missile frigate', year: 1992, num: 'F71', dim: [133.5, 14.3, 4.7], t: [3015, 4177], kts: 28, power: '35,000 shp, 1 shaft', crew: 256, range: '4,500 nm at 20 kts',
    blurb: 'Five frigates built at Ferrol to the American Knox design, with a missile launcher aft instead of a helicopter hangar. They were the backbone of the Spanish escort force until the 2000s.',
    hull: { z: [0, 5, 60, 5, 75, 5.4, 100, 7.2], rake: 5, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['h', 11.4, 24.4, 0.5, 2.2], ['h', 24.4, 70, 0.62, 4.4], ['g', 'spg51', 27.4, 0, 1.6], ['h', 45, 70, 0.56, 2.4], ['m', 50.6, 20, 'mack', { at: 19.6, r: 3.4, yards: [] }], ['m', 48.6, 27.6, 'lattice', { at: 27.2, r: 1.2, yards: [] }], ['g', 'sps52c', 48.6, 0, 27.6], ['m', 45.8, 34, 'pole', { yards: [] }], ['b', 64.6, 70, 0.56, 'late', 1, { top: 13.2 }], ['g', 'spg53', 64.2, 0, 1.6], ['o', [41.4], 0.8, 7, 0.4], ['w', 92, 0.5]],
    guns: [['us5_54rf', 84.2, 0, 0.1], ['asroc', 73.6, 0, 0.1], ['sm1mk22', 15.6, 0, 0.1], ['harpoon', 35.4, 0.3, 0.05, { side: 1, face: 90 }], ['harpoon', 33.4, 0.3, 0.05, { side: -1, face: 90 }], ['meroka', 56, 0.74, 0.1], ['mk32', 21, 0.84, 0.1]],
  },
  {
    id: 'descubierta', name: 'Descubierta', cls: 'Descubierta class', nation: 'Spain', type: 'PG', role: 'Corvette', year: 1980, num: 'F31', dim: [88.8, 10.4, 3.3], t: [1233, 1482], kts: 25, power: '16,000 bhp, 2 shafts, diesel', crew: 118, range: '4,000 nm at 18 kts',
    blurb: 'Six small escorts grown from a Portuguese design, with a funnel split in a V so that smoke clears the radar. Two more went to Egypt before completion, and Morocco ordered one of its own.',
    hull: { z: [0, 3.3, 48, 3.3, 50, 6, 100, 6.5], rake: 3, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['h', 14, 49, 0.7, 2.5, { rail: 1 }], ['h', 34.4, 49, 0.46, 2.2], ['m', 37.6, 13.4, 'tower', { at: 13, r: 1.2, yards: [] }], ['g', 'da05', 37.6, 0, 13.4], ['f', 45, 13, 3.6, 2.2, { y: 0.4, cap: 'flat' }], ['h', 56, 69, 0.72, 2.8, { r: 1 }], ['m', 59.6, 18, 'tower', { at: 17.6, r: 1.4, yards: [17.4, 3] }], ['g', 'wm25', 59.6, 0, 18], ['m', 56.8, 26, 'pole', { yards: [] }], ['b', 60.6, 69, 0.6, 'late', 1, { top: 11.4 }], ['g', 'zw06', 65, 0, 1], ['w', 92, 0.4]],
    guns: [['it76_62m', 80.4, 0, 0.1], ['bofors375', 73.4, 0, 0.1], ['ssparrow', 10, 0, 0.1], ['se40_70', [29.6, 23.6], 0, 0.1], ['harpoon', 52.8, 0.6, 0.1, { face: 45 }], ['mk32', 27, 0.84, 0.1]],
  },
  {
    id: 'atrevida', name: 'Atrevida', cls: 'Atrevida class', nation: 'Spain', type: 'PG', role: 'Corvette', year: 1960, num: 'F61', dim: [75.5, 10.2, 2.7], t: [997, 1135], kts: 18.5, power: '3,000 bhp, 2 shafts, diesel', crew: 132, range: '8,000 nm at 10 kts',
    blurb: 'Six diesel corvettes without a funnel, their exhausts led out through the side. Rebuilt with American sonar and mortars around 1960, they patrolled the Spanish coast and the Sahara for some forty years.',
    hull: { z: [0, 3, 46, 3, 48, 5, 80, 5.4, 100, 6.4], rake: 3, stern: 'transom', ports: 1, sd: 0.55 },
    parts: [['h', 19, 46, 0.6, 2.2, { rail: 1 }], ['h', 45.6, 49.8, 0.44, 4], ['h', 50, 57, 0.6, 1.8], ['h', 57, 77, 0.66, 2.6], ['m', 57.6, 16.6, 'lattice', { at: 16.2, r: 1.2, yards: [] }], ['g', 'sps5', 57.8, 0, 16.6], ['m', 56.2, 24, 'pole', { yards: [20.6, 2] }], ['b', 58.6, 66.6, 0.52, 'late', 1, { top: 11 }], ['g', 'mk51', 62, 0, 0.6], ['o', [40], 0.72, 6, 0.4]],
    guns: [['us3_50', 73, 0, 0.1], ['se40_70', [47.8, 33, 24.6], 0, 0.1], ['hedgehog', 80.6, 0.36, 0.1], ['kgun', [12, 15.6], 0.7], ['dcrail', 3, 0.4]],
  },
  {
    id: 'holland', name: 'Holland', cls: 'Holland class', nation: 'Netherlands', type: 'DD', year: 1955, num: 'D808', dim: [113.1, 11.4, 4.4], t: [2215, 2765], kts: 32, power: '45,000 shp, 2 shafts', crew: 247, range: '4,000 nm at 18 kts',
    blurb: 'Four submarine-hunting destroyers built around turbines meant for destroyers of 1940, some of which had spent the war in German hands. Two automatic 12 cm turrets gave them the firepower of a much larger ship.',
    hull: { z: [0, 2.8, 52, 3, 57.6, 5.6, 80, 5.8, 100, 7.8], rake: 2, stern: 'transom', ports: 1, sd: 0.6 },
    parts: [['h', 7.6, 48, 0.6, 2.6, { rail: 1 }], ['h', 28, 36, 0.42, 3], ['h', 28.4, 31.6, 0.3, 1.6], ['m', 33.6, 22, 'pole', { yards: [17.4, 2.4] }], ['f', 41, 13, 4.4, 3.8, { cap: 'band', rake: 0.6 }], ['h', 56, 79, 0.62, 2.4], ['h', 57, 71, 0.56, 2.2], ['m', 58, 18.4, 'lattice', { at: 18, r: 2, yards: [] }], ['g', 'zw06', 58, 0, 18.4], ['m', 55.4, 28, 'pole', { yards: [26.4, 1.6] }], ['b', 60.6, 70.6, 0.5, 'late', 1, { top: 13.2 }], ['g', 'm45', 62.6, 0, 0.3], ['o', [52], 0.74, 8, 0.5], ['w', 92, 0.6]],
    guns: [['nl120_50t', [84, 15.6], 0, 0.1], ['bofors375q', [73, 76.8], 0, 0.1], ['se40_70', 46.4, 0, 0.1], ['dcrail', 1.6, 0.4]],
  },
];
