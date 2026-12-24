import type { Plan } from './shipplan.ts';

/* Soviet minesweepers and landing craft, and small warships of Finland and Romania. */
export const PLANS_SOVIET_SMALL: Plan[] = [
  {
    id: 'natya', name: 'Vitse-Admiral Zhukov', cls: 'Natya class, Project 266M', nation: 'USSR', type: 'PG', role: 'Ocean minesweeper', year: 1970, dim: [61, 10.2, 2.9], t: [735, 790], kts: 17, power: '5,000 bhp diesel, 2 shafts', crew: 68, range: '2,700 nm at 10 kts',
    blurb: 'A longer Yurka that sweeps moored, magnetic and sound mines and can hunt a submarine in between. She was the usual face of the Soviet navy in distant seas, and India and Libya bought the type.',
    hull: { z: [0, 2.7, 25, 2.3, 29.6, 3.6, 62, 3.7, 100, 5.4], rake: 2.8, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [
      ['h', 22, 28.6, 0.5, 1.5], ['h', 28.8, 33, 0.4, 1], ['h', 42.6, 49, 0.42, 1.4], ['h', 55.4, 79, 0.62, 2.4, { ch: 0.8 }], ['h', 60, 66, 0.5, 1.6], ['b', 66, 78, 0.56, 'late', 1, { top: 8.8 }], ['f', 46, 8.6, 3.4, 2.6, { cap: 'slant' }],
      ['m', 63.8, 14.4, 'lattice', { at: 14, r: 1, yards: [12.8, 2.2] }], ['g', 'drumtilt', 63.8, 0, 14.6], ['g', 'don2', 74.6, 0, 0.6], ['m', 61.6, 18.6, 'pole'], ['t', 11, 0, 1.2, 1], ['t', 19.4, 0, 1.1, 1], ['k', 2, 0.5, 3.6, 4], ['o', [50], 0.78, 5.4, 0.5], ['v', [40, 52], 0.24, 0.35], ['w', 93, 0.6],
    ],
    guns: [['ru30t', [84.6, 30.8], 0, 0.1], ['ru25t', 53.4, 0.5, 0.05], ['rbu1200', 81, 0.62, 0.1], ['minekb', 6, 0.7]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'polnocnya', name: 'SDK-1', cls: 'Polnocny A class, Project 770', batch: ['polnocnya', 'Polnocny A', 'The first form: a short house, a funnel standing well aft and one gun mount.'], nation: 'USSR', type: 'AK', role: 'Medium landing ship', year: 1963, dim: [73, 8.6, 2], t: [625, 800], kts: 18, power: '4,400 bhp diesel, 2 shafts', crew: 35, range: '1,000 nm at 18 kts',
    blurb: 'Named after the northern shipyard in Gdansk where they were built. India, Egypt and Iraq were given some, and Polish sailors sailed the same ship as the Lenino class.',
    hull: { z: [0, 2.4, 66, 2.6, 100, 4.7], rake: 0.8, bow: 'plumb', stern: 'transom', ports: 1, full: 5, sw: 0.8 },
    parts: [['h', 5, 11, 0.6, 0.9], ['h', 11, 36, 0.84, 2.3], ['h', 14, 32, 0.56, 1], ['b', 23.4, 31, 0.6, 'open', 1, { top: 8.6 }], ['f', 17.4, 8.2, 3, 2.8, { cap: 'cowl' }], ['m', 24.2, 17.4, 'tripod', { at: 13, r: 0.7, legs: 0.7, yards: [12, 1.4] }], ['g', 'don2', 24.9, 0, 13.4], ['g', 'drumtilt', 27.6, 0, 0.8], ['h', 40, 46, 0.5, 0.5], ['o', [19], 0.8, 5, 0.4]],
    guns: [['ru30t', 34.2, 0, 0.05], ['bm14', 62.8, 0.66, 0.05]],
  },
  {
    id: 'polnocnyc', name: 'SDK-47', cls: 'Polnocny C class, Project 773', batch: ['polnocnya', 'Polnocny C', 'Longer, broader and heavier, with a lattice mast and room for eight tanks.'], nation: 'USSR', type: 'AK', role: 'Medium landing ship', year: 1972, dim: [81.3, 9.7, 2.4], t: [920, 1192], kts: 17.5, power: '5,000 bhp diesel, 2 shafts', crew: 41, range: '3,000 nm at 14 kts',
    blurb: 'The largest and last of the Gdansk landing ships. Iraq had four, and in 1986 and 1991 three of them were sunk by air attack.',
    hull: { z: [0, 2.9, 62, 3, 100, 5.3], rake: 1.4, bow: 'raked', stern: 'transom', ports: 1, full: 5, sw: 0.8 },
    parts: [['h', 10, 40.6, 0.9, 2.5], ['h', 13.6, 30, 0.66, 1.6], ['b', 21, 29.4, 0.62, 'open', 1, { top: 9.2 }], ['f', 15.6, 8.4, 3.4, 3.2, { cap: 'cowl' }], ['m', 21.4, 17.6, 'lattice', { at: 17.2, r: 0.9, yards: [16, 1.8] }], ['g', 'don2', 21.4, 0, 18], ['g', 'drumtilt', 25.6, 0, 1.4], ['m', 36.4, 11.6, 'pole', { yards: [] }], ['h', 66, 71.6, 0.44, 0.35], ['h', 72.2, 77.6, 0.44, 0.35], ['h', 78.2, 83.6, 0.42, 0.35], ['h', 84.2, 89, 0.38, 0.35], ['o', [6], 0.7, 4.6, 0.6], ['v', [33], 0.5, 0.35]],
    guns: [['ru30t', [38.6, 7.6], 0, 0.05], ['bm14', 61.8, 0.7, 0.05]],
  },
  {
    id: 'turunmaa', name: 'Turunmaa', cls: 'Turunmaa class', nation: 'Finland', type: 'PG', role: 'Corvette', year: 1968, dim: [74.1, 7.8, 2.4], t: [650, 770], kts: 35, power: '16,180 shp gas turbine and diesels, 3 shafts', crew: 70, range: '2,500 nm at 14 kts',
    blurb: 'A small fast gunboat with a cruiser\'s tricks: she could creep along on the thrust of her own exhaust, with the propellers still. Karjala is a museum ship at Turku.',
    smooth: 1, hull: { z: [0, 2.2, 16, 2.3, 18.6, 3.9, 68, 4, 72.6, 3, 100, 4.4], rake: 2.8, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [['h', 18.8, 36, 0.5, 1], ['h', 36, 70, 0.76, 1.7, { ch: 0.8 }], ['h', 37, 42, 0.44, 1.2], ['b', 60, 69.4, 0.66, 'late', 1, { top: 8.2 }], ['h', 42, 60, 0.5, 1.2], ['h', 2, 9, 0.2, 1.5, { y: 0.6 }], ['h', 10.4, 15.6, 0.3, 1], ['m', 45.4, 18, 'pole', { yards: [] }], ['m', 47.8, 15.4, 'lattice', { at: 14.6, r: 1, yards: [12.6, 1.8] }], ['g', 'scanter', 47.8, 0, 15], ['g', 'm20', 58, 0, 0.8], ['o', [29], 0.7, 5, 0.4], ['v', [44, 53], 0.3, 0.35], ['w', 92, 0.6]],
    guns: [['se120_46', 82, 0, 0.05], ['uk40s', 20.4, 0, 0.1], ['uk40s', 39.4, 0, 0.1], ['ru25t', 27, 0, 0.1], ['rbu1200', 73.8, 0.4, 0.1]],
  },
  {
    id: 'pohjanmaa', name: 'Pohjanmaa', cls: 'Pohjanmaa', nation: 'Finland', type: 'PG', role: 'Minelayer', year: 1979, dim: [78, 11.5, 3], t: [1000, 1100], kts: 19, power: '5,800 bhp diesel, 2 shafts', crew: 80, range: '3,500 nm at 17 kts',
    blurb: 'Fifty Finnish cadets at a time learned the sea in her, and in war she was to close the coast with 120 mines. In 2011 she caught pirates off Somalia.',
    smooth: 1, num: '01', hull: { z: [0, 4, 60, 3.9, 74, 4.4, 100, 6.2], rake: 4.6, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [['h', 26.6, 74, 0.8, 1.9, { ch: 1 }], ['h', 35.6, 66, 0.72, 3, { ch: 0.8 }], ['b', 56.6, 65.6, 0.72, 'late', 1, { top: 11 }], ['h', 36.4, 47, 0.4, 1.4], ['f', 40.4, 12.6, 5, 3.4, { cap: 'cowl' }], ['m', 44.4, 15.4, 'lattice', { at: 14.4, r: 1, yards: [13, 2] }], ['g', 'nlv200', 62.4, 0, 0.4], ['g', 'scanter', 44.4, 0, 14.8], ['m', 55, 20, 'pole', { yards: [15.4, 1.8] }], ['k', 23, 0, 6, -6], ['o', [51], 0.76, 6, 0.4], ['v', [33, 53], 0.3, 0.45], ['w', 93, 0.6]],
    guns: [['se120_46', 82.4, 0, 0.05], ['uk40s', 48.8, 0.5, 0.1], ['ru25t', [70, 17.4], 0.4, 0.1], ['rbu1200', 76.6, 0.5, 0.1], ['minekb', 6, 0.7]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'murgescu', name: 'Amiral Murgescu', cls: 'Amiral Murgescu', nation: 'Romania', type: 'PG', role: 'Minelayer and escort', year: 1941, dim: [77, 9.1, 2.5], t: [812, 1068], kts: 16, power: '2,100 bhp diesel, 2 shafts', crew: 135, range: '3,400 nm at 12 kts',
    blurb: 'The largest warship ever built in Romania at the time, with engines from Krupp. Her mines round Constanta sank a string of Soviet submarines, and the Soviets thought enough of her to take her away and keep her until the 1980s.',
    hull: { z: [0, 3, 61, 3, 62.6, 5, 100, 5.6], rake: 1.6, bow: 'raked', stern: 'cruiser', ports: 2 },
    parts: [['h', 29, 61.8, 0.66, 1.9, { deck: 1 }], ['b', 60, 74.6, 0.6, 'open', 1, { top: 8.6 }], ['h', 61.6, 71, 0.46, 2, { glass: 1 }], ['h', 43, 52, 0.36, 1], ['f', 48.4, 9, 4.6, 3, { rake: 0.4, cap: 'slant' }], ['m', 38.4, 17, 'pole', { yards: [13, 2] }], ['m', 61, 25, 'pole', { at: 15, r: 0.5, yards: [18, 2.4] }], ['k', 57.4, 0, 4, 5], ['o', [56], 0.76, 6, 0.6], ['o', [42], 0.8, 5.4, 0.6], ['v', [41, 54], 0.3, 0.4], ['w', 92, 0.6]],
    guns: [['de105_65s', [79.8, 34], 0, [0.2, 0.1]], ['de37', 66, 0.7, 0.3], ['de20', [30.4, 50], 0.7, 0.3], ['minekb', 8, 0.6]], labels: { mine: 'Mine rails' },
  },
];
