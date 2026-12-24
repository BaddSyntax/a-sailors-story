import type { Plan } from './shipplan.ts';

/* The armoured cruiser Rurik of 1908, and small Soviet ships of the later Cold War. */
export const PLANS_RUSSIA7: Plan[] = [
  {
    id: 'rurik08', name: 'Rurik (1908)', cls: 'Rurik (1908)', nation: 'Russia', type: 'CA', role: 'Armoured cruiser', year: 1908, dim: [161.2, 22.9, 7.9], t: [15190, 16930], kts: 21, power: '19,700 ihp, 2 shafts, triple expansion', crew: 899, range: '6,100 nm at 10 kts', arm: [152, 38, 203, 0.04],
    blurb: 'Bought from Vickers after Tsushima, and among the best armoured cruisers ever built. As flagship of the Baltic cruisers she laid mines off the German coast and fought at Gotland in 1915.',
    flush: 1, hull: { z: [0, 4.9, 39.4, 4.9, 40, 7.1, 100, 7.7], rake: 1, bow: 'plumb', stern: 'cruiser', ports: 2, plank: true },
    parts: [['h', 29.6, 39.6, 0.3, 3], ['h', 32.4, 35.4, 0.22, 2.4], ['h', 44, 62, 0.5, 1.6], ['h', 61.8, 69.4, 0.3, 3.4], ['b', 64, 68.4, 0.36, 'fly', 1, { top: 12.6 }], ['f', 47.8, 18, 4.4, 3.6], ['f', 53.7, 18, 4.4, 3.6], ['f', 59.6, 18, 4.4, 3.6], ['m', 37.2, 45, 'pole', { at: 28, r: 1.4, yards: [26.4, 9, 34.8, 4.6] }], ['m', 63.8, 24, 'pole'], ['o', [43, 51.6], 0.56, 10, 1], ['o', [13], 0.5, 9, 1.6], ['v', [50.6, 56.6], 0.4, 0.5]],
    guns: [['ru254_45t', 73.8, 0, 0.6], ['ru254_45t', 23.2, 0, 0.6], ['ru203_50t', 66, 0.76, 0.4], ['ru203_50t', 34.6, 0.72, 0.4, { z: 5.3 }], ['ru120_50c', [61, 56, 51.6, 47, 43], 0, 0], ['ru120_50c', [83, 8], 0, -0.6], ['uk47mm', 64, 0.6, 0.1], ['uk18b', 88, 0.33, -7.4], ['uk18b', 13, 0.6, -7.4]],
  },
  {
    id: 'yurka', name: 'Semyon Roshal', cls: 'Yurka class, Project 266', nation: 'USSR', type: 'PG', role: 'Ocean minesweeper', year: 1963, dim: [52, 9.4, 2.6], t: [520, 560], kts: 16, power: '5,000 bhp diesel, 2 shafts', crew: 56, range: '1,500 nm at 12 kts',
    blurb: 'Built of low-magnetic steel, with every engine on soft mountings to keep it from talking to a mine. About forty were made, and Egypt and Vietnam were given a few.',
    hull: { z: [0, 2.5, 26.6, 2.5, 29.4, 3.6, 78, 3.9, 100, 5.2], rake: 2, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.2 },
    parts: [['h', 21.6, 27.8, 0.5, 2], ['h', 36, 42, 0.5, 1.6], ['h', 43, 52, 0.4, 2], ['h', 57, 76.6, 0.62, 2.1, { ch: 1.2 }], ['h', 59, 74.4, 0.54, 2.1, { ch: 1.3 }], ['b', 64, 72.6, 0.5, 'late', 1, { top: 10 }], ['f', 47.2, 8.6, 2.6, 2.4], ['m', 64.4, 20, 'lattice', { at: 14.6, r: 1, yards: [12.4, 1.8] }], ['g', 'don2', 64.4, 0, 15], ['g', 'drumtilt', 68.6, 0, 0.7], ['k', 1.6, 0.5, 3, 4], ['t', 10, 0, 1.2, 1], ['o', [51.4], 0.8, 5.5, 0.4], ['v', [39.6, 55], 0.4, 0.35]],
    guns: [['ru30t', [84, 32], 0, 0.1], ['rbu1200', 79.6, 0.4], ['minekb', 5, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'gorya', name: 'Zheleznyakov', cls: 'Gorya class, Project 1260', nation: 'USSR', type: 'PG', role: 'Minehunter', year: 1988, dim: [70, 11, 3], t: [900, 1100], kts: 16, power: '5,000 bhp diesel, 2 shafts', crew: 60, range: '1,500 nm at 12 kts',
    blurb: 'A deep-water minehunter that sent down its own small robots, and was too dear to build in number. Twenty were planned and two were finished.',
    smooth: 1, hull: { z: [0, 1.4, 9, 1.4, 9.6, 3.7, 40, 4, 75, 4.6, 100, 5.2], rake: 3.4, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.3 },
    parts: [['h', 19, 30, 0.8, 2.2], ['h', 30, 77.6, 0.8, 2], ['h', 38, 60, 0.6, 2.7], ['h', 59.6, 75.6, 0.6, 2.7, { ch: 2, lean: 0.4 }], ['b', 65.4, 74.6, 0.54, 'late', 1, { top: 13 }], ['g', 'basstilt', 69.6, 0, 0.6], ['f', 46, 12.2, 5.4, 3.6], ['m', 62.2, 22, 'lattice', { at: 20, r: 1.4, yards: [16.6, 2.6] }], ['g', 'palmfrond', 62.2, 0, 20.2], ['m', 58, 26, 'pole'], ['k', 4.6, 0, 4, 5], ['o', [53], 0.86, 6, 0.4], ['v', [34], 0.4, 0.4]],
    guns: [['ru76_59', 86.4, 0, 0.2], ['ak630', 29, 0, 0.1]],
  },
  {
    id: 'pauk', name: 'MPK-124', cls: 'Pauk class, Project 1241.2', nation: 'USSR', type: 'PG', role: 'Anti-submarine corvette', year: 1979, dim: [58, 9.4, 2], t: [500, 580], kts: 32, power: '20,000 bhp diesel, 2 shafts', crew: 40, range: '2,400 nm at 14 kts',
    blurb: 'The Tarantul missile boat turned into a coastal submarine hunter, with a dipping sonar hung over a square stern. Cuba, India and Bulgaria took some, and Soviet border guards ran many of the rest.',
    smooth: 1, hull: { z: [0, 2.9, 62, 3, 68, 4.1, 100, 4.4], form: 'dd', rake: 3.4, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8, bilge: 0.65 },
    parts: [['h', 0.8, 6, 0.4, 2], ['h', 17.6, 25, 0.5, 3.8], ['h', 25, 68.4, 0.5, 2.5], ['h', 27, 39, 0.5, 3], ['h', 42.6, 47, 0.36, 4.4], ['b', 48.6, 58.6, 0.54, 'late', 1, { top: 7.8 }], ['g', 'basstilt', 44.8, 0, 0.2], ['m', 32.4, 15, 'lattice', { at: 14.4, r: 1, yards: [12, 1.8] }], ['g', 'peelcone', 32.4, 0, 14.6], ['g', 'pk16', 14, 0.5, 0.05], ['v', [30], 0.4, 0.4]],
    guns: [['ru76_59', 78, 0, 0.1], ['ak630', 21, 0, 0.1], ['rbu1200', 70.6, 0.34, 0.05], ['ru400t', 63, 0.84, 0, { z: 3.2 }], ['ru400t', 36, 0.84, 0, { z: 3.1 }], ['rurail', 3.4, 0.7]],
  },
  {
    id: 'parchim2', name: 'MPK-67', cls: 'Parchim II class, Project 1331M', nation: 'USSR', type: 'PG', role: 'Anti-submarine corvette', year: 1986, dim: [72.5, 9.4, 3], t: [800, 950], kts: 28, power: '14,250 bhp diesel, 3 shafts', crew: 60, range: '2,100 nm at 14 kts',
    blurb: 'An East German design improved for the Soviet Baltic Fleet and built for it at Wolgast. Its older half-sisters were sold to Indonesia after German reunification.',
    hull: { z: [0, 2.7, 36, 2.6, 60, 3, 84, 4.4, 100, 5.4], rake: 4.4, bow: 'raked', stern: 'transom', ports: 1, sd: 0.78, bilge: 0.25 },
    parts: [['h', 21, 31, 0.5, 2.2], ['h', 26.6, 31, 0.4, 4.2], ['h', 36, 74, 0.64, 2.7], ['h', 47, 50, 0.4, 2], ['h', 50, 63.6, 0.54, 2.2], ['h', 75, 82, 0.42, 1.7], ['b', 54, 63, 0.54, 'late', 1, { top: 9.8 }], ['g', 'muffcob', 58.8, 0, 0.6], ['g', 'basstilt', 28.6, 0, 0.2], ['m', 51.6, 15, 'lattice', { at: 14.8, r: 1.3, yards: [13.8, 2] }], ['g', 'crossdome', 51.6, 0, 15], ['g', 'spintrough', 53.7, 0, 12], ['m', 47.4, 22, 'pole'], ['g', 'pk16', 37.9, 0.6, 0.3], ['o', [43], 0.82, 5, 0.4], ['v', [34], 0.4, 0.4]],
    guns: [['ru76_59', 78.4, 0, 0.1], ['ak630', 12, 0, 0.6], ['ru533t2', 18.6, 0.66], ['rbu6000', 70.6, 0.3, 0.6], ['rurail', 2.6, 0.7]],
  },
  {
    id: 'alesha', name: 'Pripyat', cls: 'Alesha class, Project 317', nation: 'USSR', type: 'PG', role: 'Minelayer', year: 1967, dim: [97, 14, 4.6], t: [2900, 3500], kts: 17, power: '8,000 bhp diesel, 2 shafts', crew: 190, range: '4,000 nm at 16 kts',
    blurb: 'Minelayers that could also set harbour nets and mother a flock of small sweepers. Three were built, and mines went over a ramp in the stern.',
    hull: { z: [0, 2.4, 13, 2.4, 14.4, 4.6, 62, 4.4, 80, 5.6, 100, 7.3], rake: 4, bow: 'raked', stern: 'transom', ports: 2, bilge: 0.65 },
    parts: [['h', 38, 62.6, 0.76, 2.1], ['h', 40, 50, 0.56, 1.9], ['h', 54, 61.6, 0.56, 3], ['h', 77, 83, 0.4, 0.9], ['b', 54, 61.4, 0.54, 'late', 1, { top: 11.2 }], ['g', 'muffcob', 56.6, 0, 0.6], ['f', 43.6, 14, 5, 3.6, { cap: 'slant' }], ['m', 47.8, 24, 'lattice', { at: 23.6, r: 1.4, yards: [18, 3] }], ['g', 'strutcurve', 47.8, 0, 24], ['g', 'don2', 49.6, 0, 18], ['m', 45, 29, 'pole'], ['k', 38.4, 0, 9, 9], ['k', 72.6, 0, 3, 10, 0.4], ['o', [51], 0.84, 7, 0.4], ['v', [36, 66], 0.4, 0.45]],
    guns: [['ru57_70q', 79.8, 0, 0.1], ['minekb', [18.4, 23.2, 28], 0.6]], labels: { mine: 'Mine rails' },
  },
];
