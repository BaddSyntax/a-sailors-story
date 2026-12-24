import type { Plan } from './shipplan.ts';

/** South America in the Cold War. */
export const PLANS_LATIN2: Plan[] = [
  {
    id: 'abrown83', name: 'Almirante Brown', cls: 'Almirante Brown class, MEKO 360', nation: 'Argentina', type: 'DD', year: 1984, num: 'D10', dim: [125.9, 15, 4.6], t: [2900, 3360], kts: 30.5, power: '51,800 shp, 2 shafts', crew: 200, range: '4,500 nm at 18 kts',
    air: [['alouette3', 2]], blurb: 'Four German-built destroyers of the first modular MEKO design, delivered just after the Falklands War. Almirante Brown joined the coalition fleet in the Gulf in 1990, the only Latin American ship to do so with her corvette Spiro.',
    hull: { z: [0, 4.8, 60, 5, 100, 7], rake: 5, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['p', 9.4, 6.8], ['h', 18, 40, 0.8, 5.6, { rail: 1, lean: 0.4 }], ['h', 40, 63, 0.78, 5.4], ['h', 40.6, 45, 0.5, 4], ['g', 'stir', 41.2, 0, 0.1], ['m', 44.4, 18, 'tower', { at: 16.6, r: 1.1, yards: [] }], ['g', 'da08', 44.4, 0, 18.6], ['f', 50, 15.4, 7, 5, { cap: 'cowl' }], ['m', 54, 26.4, 'pole', { yards: [22, 3, 19, 2] }], ['h', 63, 80, 0.78, 3], ['h', 63, 73, 0.7, 2.8], ['h', 63, 72, 0.6, 2.6], ['m', 64.4, 19.4, 'tower', { at: 19, r: 1.6, yards: [16.4, 3] }], ['g', 'wm25', 64.4, 0, 19.4], ['m', 62.4, 29, 'pole', { yards: [] }], ['b', 66.6, 73, 0.66, 'late', 1, { top: 15.4 }], ['g', 'zw06', 68.6, 0, 1]],
    guns: [['it127_54', 84.4, 0, 0.1], ['aspide', 35.4, 0, 0.1], ['mm40', 57, 0.62, 0.1, { face: 40 }], ['it40t', [76.6, 20.6], 0.44, 0.1], ['mk32', 48, 0.9, 0.1]],
  },
  {
    id: 'espora', name: 'Espora', cls: 'Espora class, MEKO 140', nation: 'Argentina', type: 'PG', role: 'Corvette', year: 1986, num: 'P41', dim: [91.2, 11.1, 3.3], t: [1560, 1790], kts: 27, power: '22,600 bhp, 2 shafts, diesel', crew: 93, range: '4,000 nm at 18 kts',
    air: [['alouette3', 1]], blurb: 'Six corvettes built at Ensenada with German help, small sisters of the Almirante Brown class. The last two lay unfinished for years; Gómez Roca, the sixth, was not in service until 2004.',
    hull: { z: [0, 3.4, 30, 3.6, 75, 5.2, 100, 6.4], rake: 3.4, stern: 'transom', sd: 0.6, sw: 0.4 },
    parts: [['h', 18.6, 75, 0.74, 2.8, { rail: 1 }], ['p', 25, 5], ['h', 37, 66.6, 0.7, 2.8], ['h', 43, 47.6, 0.5, 2.4], ['g', 'da05', 45.4, 0, 1.2], ['h', 56, 66, 0.56, 2.6], ['m', 60, 18, 'tower', { at: 17.6, r: 1.3, yards: [14.6, 2.6] }], ['g', 'wm25', 60, 0, 18], ['m', 56.4, 26, 'pole', { yards: [24, 2, 20, 2], rake: 1 }], ['b', 62, 66.8, 0.6, 'late', 1, { top: 13.4 }]],
    guns: [['it76_62m', 80.8, 0, 0.1], ['it40t', [71.6, 7.4], 0, 0.1], ['exocet', 12.6, 0, 0.1, { face: -90 }], ['exocet', 17.3, 0, 0.1, { face: 90 }], ['mk32', 34, 0.88, 0.1]],
  },
  {
    id: 'nesparta', name: 'Nueva Esparta', cls: 'Nueva Esparta class', nation: 'Venezuela', type: 'DD', year: 1970, num: 'D11', dim: [122.5, 13.1, 3.9], t: [2600, 3300], kts: 34.5, power: '50,000 shp, 2 shafts', crew: 254, range: '5,000 nm at 11 kts',
    blurb: 'Three big destroyers built at Barrow with air conditioning throughout for the tropics, close cousins of the British Battle and Weapon classes. Two Sea Cat launchers were fitted in a refit at the end of the 1960s.',
    hull: { z: [0, 3.4, 49, 3.4, 53, 5.6, 100, 6.6], rake: 2.6, stern: 'transom', ports: 2, sd: 0.6 },
    parts: [['h', 8.4, 30, 0.56, 2.4, { rail: 1 }], ['h', 24.4, 29, 0.36, 2.2], ['m', 27.4, 13, 'pole', { yards: [] }], ['h', 34, 48.6, 0.56, 4.4], ['f', 50.8, 14, 5, 3.8, { cap: 'cowl' }], ['h', 55, 78, 0.64, 2.4], ['h', 58, 71, 0.56, 3.4], ['m', 56.6, 21, 'lattice', { at: 20.6, r: 1.9, yards: [] }], ['g', 'sps6', 56.6, 0, 21], ['m', 53.4, 29, 'pole', { yards: [27.4, 2] }], ['b', 60, 71, 0.52, 'late', 1, { top: 13 }], ['g', 'mrs3', 61.6, 0, 0.6], ['o', [42], 0.8, 8, 0.4]],
    guns: [['uk45_4t', [82, 74, 20], 0, 0.1], ['seacat', 35.6, 0.5, 0.1], ['uk40t', [41, 46], 0, 0.1], ['uk40t', 66, 0.7, 0.1], ['squid', 31.8, 0.3, 0.1]],
  },
  {
    id: 'clemente', name: 'General José Trinidad Morán', cls: 'Almirante Clemente class', nation: 'Venezuela', type: 'DD', role: 'Frigate', year: 1978, dim: [99.1, 10.8, 3.4], t: [1300, 1500], kts: 34, power: '24,000 shp, 2 shafts', crew: 162, range: '3,500 nm at 15 kts',
    blurb: 'Six very light, very fast ships built at Livorno in the 1950s, whose thin construction gave trouble in tropical seas. Two were rebuilt with modern Italian guns and later went to the coast guard with diesels.',
    hull: { z: [0, 3, 50, 2.9, 58, 5.2, 72, 5.4, 78, 4.6, 100, 5.4], rake: 3, stern: 'transom', ports: 1, sd: 0.55 },
    parts: [['h', 27.8, 34.4, 0.44, 2.4], ['h', 44, 54.6, 0.6, 2.6], ['h', 44.4, 48.6, 0.4, 2.8], ['h', 54.8, 73, 0.74, 2.6], ['h', 55.4, 73, 0.6, 2.4], ['f', 54.4, 13, 5.4, 4, { cap: 'slant' }], ['h', 58, 67, 0.5, 2.2], ['m', 59.8, 17.6, 'tower', { at: 17.2, r: 1.2, yards: [] }], ['g', 'aws1', 60.3, 0, 17.6], ['m', 57.6, 24, 'pole', { yards: [21, 2.4] }], ['b', 67.6, 73, 0.6, 'late', 1, { top: 12 }], ['g', 'rtn10', 65, 0, 0.6], ['o', [48], 0.84, 6, 0.4]],
    guns: [['it76_62m', [82, 24], 0, 0.1], ['it40t', 31, 0, 0.1], ['mk32', 40, 0.72, 0.1]],
  },
  {
    id: 'niteroi', name: 'Niterói', cls: 'Niterói class, Vosper Mk 10', nation: 'Brazil', type: 'DD', role: 'Frigate', year: 1978, num: 'F40', dim: [129.2, 13.5, 4.2], t: [3200, 3800], kts: 30, power: '56,000 shp, 2 shafts', crew: 200, range: '5,300 nm at 17 kts',
    air: [['lynx', 1]], blurb: 'Six British-designed frigates, two of them built in Rio, that brought the Brazilian navy into the missile age. Most carried the Ikara submarine-hunting missile, in a version made only for Brazil.',
    hull: { z: [0, 4.2, 10, 4.4, 17, 6.8, 80, 6.6, 100, 8], rake: 5, stern: 'transom', sd: 0.55, sw: 0.4 },
    parts: [['p', 21, 6.4], ['h', 28, 54, 0.66, 3], ['h', 37.4, 41.6, 0.36, 2.6], ['g', 'rtn10', 39.6, 0, 0.6], ['f', 44.6, 17.6, 9, 5.4, { cap: 'cowl', rake: 0.6 }], ['m', 52.6, 21, 'tower', { at: 20.6, r: 1.6, yards: [18, 3] }], ['g', 'zw06', 52.6, 0, 21], ['h', 57.6, 76, 0.76, 3.4], ['h', 58, 75.6, 0.64, 2.6], ['m', 60.4, 24, 'tower', { at: 23.6, r: 1.8, yards: [24, 3] }], ['g', 'aws4', 60.4, 0, 24], ['m', 59.6, 35, 'pole', { yards: [31, 2] }], ['h', 63, 67, 0.4, 4.6], ['g', 'rtn10', 65.6, 0, 0.4], ['b', 67.6, 75.4, 0.6, 'late', 1, { top: 15 }], ['o', [35], 0.84, 7, 0.4]],
    guns: [['uk45_55', 85, 0, 0.1], ['bofors375', 79, 0, 0.1], ['ikara', 9.4, 0, 0.1], ['seacat', 31.6, 0.4, 0.1], ['se40_70', 49, 0.82, 0.1], ['mk32', 56, 0.88, 0.1]],
  },
  {
    id: 'inhauma', name: 'Inhaúma', cls: 'Inhaúma class', nation: 'Brazil', type: 'PG', role: 'Corvette', year: 1990, num: 'V30', dim: [95.8, 11.4, 3.7], t: [1670, 1970], kts: 27, power: '23,000 shp, 2 shafts', crew: 162, range: '4,000 nm at 15 kts',
    air: [['lynx', 1]], blurb: 'Four corvettes designed in Brazil with German advice, carrying a frigate\'s gun, missiles and helicopter on a short hull. The load made them wet and lively in a seaway, and the class stopped at four of a planned sixteen.',
    hull: { z: [0, 3.4, 11.4, 3.6, 13, 6, 72, 5.4, 74, 4.6, 100, 6.6], rake: 5, stern: 'transom', sd: 0.6, sw: 0.4 },
    parts: [['p', 20, 5.4], ['h', 28.6, 53, 0.74, 4.8], ['f', 42.6, 15, 6, 4.4, { cap: 'slant', rake: 0.6 }], ['m', 47.6, 18, 'lattice', { at: 17.6, r: 1.6, yards: [18, 2.6] }], ['g', 'rtn10', 47.6, 0, 18], ['h', 58.8, 74.6, 0.78, 3.4, { r: 1 }], ['h', 59, 74, 0.7, 2.6], ['m', 62, 21, 'lattice', { at: 20.6, r: 2, yards: [20.6, 3] }], ['g', 'aws4', 62, 0, 21], ['m', 59, 29, 'pole', { yards: [24, 2] }], ['b', 66, 74, 0.64, 'late', 1, { top: 13.2 }], ['g', 'rtn10', 67.6, 0, 0.8]],
    guns: [['uk45_55', 82.6, 0, 0.1], ['mm40t', 57, 0.3, 0.05, { side: 1, face: 90 }], ['mm40t', 55.2, 0.3, 0.05, { side: -1, face: 90 }], ['se40_70', 34, 0.6, 0.1], ['mk32', 50, 0.88, 0.1]],
  },
  {
    id: 'riveros', name: 'Almirante Riveros', cls: 'Almirante class', nation: 'Chile', type: 'DD', year: 1961, num: '18', dim: [122.5, 13.1, 4], t: [2730, 3300], kts: 34.5, power: '54,000 shp, 2 shafts', crew: 266, range: '6,000 nm at 16 kts',
    blurb: 'Two elegant destroyers built at Barrow, armed with a four-inch automatic gun that no other navy used. They were later given Exocet missiles and stood ready for war with Argentina over the Beagle Channel in 1978.',
    hull: { z: [0, 3.4, 50, 3.4, 54, 6, 100, 6.8], rake: 2.6, stern: 'transom', ports: 2, sd: 0.6 },
    parts: [['h', 12, 28, 0.54, 2.6], ['h', 19.4, 27.6, 0.36, 2.4], ['g', 'mrs3', 22.4, 0, 0.6], ['m', 26.4, 15, 'pole', { yards: [] }], ['h', 36, 50, 0.54, 2.8, { rail: 1 }], ['f', 38.8, 14, 3.4, 3, { cap: 'flat' }], ['f', 52.8, 14.6, 3.6, 3.2, { cap: 'flat' }], ['h', 50.6, 80, 0.62, 2.6], ['h', 59, 73.6, 0.56, 4], ['m', 57.4, 21.4, 'tower', { at: 21, r: 1.4, yards: [] }], ['g', 'aws1', 57.4, 0, 21.4], ['b', 63, 73, 0.52, 'late', 1, { top: 14.4 }], ['g', 'mrs3', 61.6, 0, 1], ['o', [43], 0.72, 7, 0.4]],
    guns: [['uk4_62', [83, 75.6, 16.6, 8.6], 0, [0.1, 0.1, 0.1, 0.1]], ['ukt5', 32, 0, 0.1], ['uk40s', [48.4, 58, 68], 0.62, 0.1], ['squid', 4, 0.4, 0.1]],
  },
  {
    id: 'padilla', name: 'Almirante Padilla', cls: 'Almirante Padilla class, FS 1500', nation: 'Colombia', type: 'PG', role: 'Light frigate', year: 1984, dim: [90.4, 11.3, 3.3], t: [1500, 2100], kts: 27, power: '23,400 bhp, 2 shafts, diesel', crew: 90, range: '7,000 nm at 14 kts',
    air: [['bo105', 1]], blurb: 'Four small frigates built at Kiel, which became the backbone of the Colombian navy. They were ordered for quarrels over borders and islands but have spent their lives hunting smugglers in the Caribbean.',
    hull: { z: [0, 2.8, 12, 2.8, 14, 5, 68, 5.2, 70, 3.8, 84, 4.2, 100, 5.8], rake: 5, stern: 'transom', sd: 0.6, sw: 0.4 },
    parts: [['p', 21, 4.8], ['h', 28.6, 47.8, 0.74, 4.4], ['f', 43.6, 11.8, 7, 5, { cap: 'flat' }], ['h', 54.8, 67, 0.78, 3.4], ['m', 56.3, 16.4, 'tower', { at: 16, r: 1.2, yards: [14.4, 2.6] }], ['g', 'castor', 56.3, 0, 16.4], ['m', 57.4, 23.4, 'pole', { yards: [] }], ['b', 57, 66.8, 0.66, 'late', 1, { top: 10.8 }], ['g', 'nlv200', 62.6, 0, 0.5], ['o', [51.6], 0.86, 5, 0.3]],
    guns: [['it76_62m', 77.4, 0, 0.1], ['it40t', 9.4, 0, 0.1], ['mm40t', 52.7, 0.3, 0.05, { side: 1, face: 90 }], ['mm40t', 49.8, 0.3, 0.05, { side: -1, face: 90 }], ['mk32', 24, 0.86, 0.1]],
  },
];
