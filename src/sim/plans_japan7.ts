import type { Plan } from './shipplan.ts';

/* Small Japanese ships: gunboats, minelayers, sweepers and a submarine chaser, and the post-war minelayer Souya. */
export const PLANS_JAPAN7: Plan[] = [
  {
    id: 'saga', name: 'Saga', cls: 'Saga', nation: 'Japan', type: 'PG', role: 'Gunboat', year: 1912, dim: [69, 9, 2.3], t: [785, 885], kts: 15, power: '1,600 ihp, 3 shafts, triple expansion', crew: 98, range: '1,600 nm at 14 kts',
    blurb: 'A gunboat for the treaty ports of China, busy there for thirty years. She guarded convoys through most of the Pacific war until aircraft caught her at Hong Kong in January 1945.',
    hull: { z: [0, 2.4, 22.8, 2.4, 23.4, 4.4, 30, 4.4, 33, 3.3, 69, 3.4, 71, 4.4, 100, 4.8], rake: 0.8, form: 'cr', bow: 'plumb', stern: 'round', ports: 2 },
    parts: [['h', 34, 67, 0.44, 1.3], ['h', 28, 30.6, 0.36, 2.2], ['b', 72, 78, 0.66, 'fly', 1, { top: 8.8 }], ['f', 50.4, 10.9, 2.1, 1.8], ['m', 23.4, 19.4, 'pole', { gaff: 1 }], ['m', 71.3, 26, 'pole', { at: 18, r: 0.7, yards: [16, 2] }], ['l', [29.2], 0, 0.2], ['o', [38, 62], 0.8, 7, 1.6], ['v', [36, 46, 56, 66], 0.24, 0.35]],
    guns: [['jp12_45', 83, 0, 0.05], ['jp8_40', 17.4, 0], ['jp8_40', 52.6, 0.84, 0.05], ['jp13t', 26, 0.5]],
  },
  {
    id: 'ataka', name: 'Ataka', cls: 'Ataka', nation: 'Japan', type: 'PG', role: 'Gunboat', year: 1922, dim: [67.7, 9.8, 2.3], t: [880, 1094], kts: 16, power: '1,700 ihp, 2 shafts, triple expansion', crew: 118, range: '2,500 nm at 10 kts',
    blurb: 'Ordered as a tug and tender for submarines and finished as flagship of the Yangtze flotilla. She outlived the war and was given to China, who named her Antung.',
    hull: { z: [0, 4.3, 30, 4.3, 32, 3.2, 69.6, 3.2, 71, 4.3, 100, 4.6], rake: 0.6, form: 'cr', bow: 'plumb', stern: 'round', ports: 2, full: 3.95, sw: 0.34 },
    parts: [['h', 34, 66, 0.44, 1.3], ['h', 28, 31, 0.4, 2.4], ['b', 71, 77.4, 0.66, 'fly', 1, { top: 9.6 }], ['f', 50.4, 9.9, 2, 1.8], ['m', 24.4, 15, 'pole'], ['m', 68.6, 22, 'tripod', { at: 11.2, r: 1.2, legs: -1.4, yards: [15, 2] }], ['l', [29.6], 0, 0.2], ['o', [38.4, 60.6], 0.8, 7, 1.8], ['v', [46, 55], 0.24, 0.35]],
    guns: [['jp12_45', [81.4, 17.6], 0, 0.05], ['jp8_40', [57.6, 43.6], 0, 0.6], ['jp13t', 66.4, 0.7, 0.2]],
  },
  {
    id: 'katsuriki', name: 'Katsuriki', cls: 'Katsuriki', nation: 'Japan', type: 'PG', role: 'Minelayer', year: 1917, dim: [73.2, 11.9, 4.1], t: [1540, 2000], kts: 13, power: '1,800 ihp, 2 shafts, triple expansion', crew: 134, range: '1,800 nm at 10 kts',
    blurb: 'Japan\'s first purpose-built minelayer, with tall hoops over her decks for hoisting mines and sweeps. She later charted the Pacific as a survey ship and fell to an American submarine off Manila in 1944.',
    hull: { z: [0, 4.1, 8, 4, 12, 3.5, 72, 3.5, 74.4, 5.6, 100, 6.2], rake: 1.8, form: 'cr', bow: 'raked', stern: 'counter', ports: 2, bilge: 0.7 },
    parts: [['h', 13, 22, 0.5, 2.6], ['h', 29.4, 45, 0.5, 2], ['h', 46.6, 58, 0.5, 2], ['h', 59.6, 67.6, 0.6, 5, { glass: 1 }], ['h', 60, 64, 0.4, 1.2], ['f', 53, 12.8, 1.9, 1.8], ['m', 21.6, 19, 'pole'], ['m', 75.8, 31, 'pole', { rake: 2, at: 21.6, r: 0.8, yards: [16, 3] }], ['g', 'jprange3', 61.6, 0, 0.4], ['o', [38, 50], 0.8, 8, 2], ['k', 25.6, 0, 3.4, 6], ['k', 71, 0, 3.4, 6], ['v', [49, 28], 0.3, 0.4]],
    guns: [['jp8_40', [83, 16.6], 0, 0.05], ['jp8_40', 91.4, 0], ['jpmine', [6.41, 11], 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'kurokami', name: 'Kurokami', cls: 'Natsushima class', nation: 'Japan', type: 'PG', role: 'Coastal minelayer', year: 1917, dim: [45.7, 7.6, 2.2], t: [405, 420], kts: 12.8, power: '600 ihp, 2 shafts, triple expansion', crew: 60, range: '600 nm at 10 kts',
    blurb: 'Little minelayers of the Natsushima class for harbour defence, used as sweepers and tenders in between. Most were still at work around the home islands in 1945.',
    hull: { z: [0, 1.9, 60, 1.9, 100, 2.9], rake: 0.8, form: 'cr', bow: 'raked', stern: 'counter', ports: 1, bilge: 0.65 },
    parts: [['h', 36.6, 46.6, 0.56, 1.9], ['h', 56, 66.6, 0.5, 2.2], ['h', 69, 75.4, 0.56, 2.9, { glass: 1 }], ['f', 50.4, 8.6, 1.5, 1.4, { rake: 0.4 }], ['m', 10, 9, 'pole', { yards: [7.4, 1] }], ['m', 68, 20.4, 'pole', { rake: 1.2, at: 13.6, r: 0.5 }], ['k', 97, 0, 2.4, 4], ['o', [60], 0.72, 4.6, 0.6], ['v', [40, 44, 58], 0.24, 0.3]],
    guns: [['jp8_40', [83, 25.4], 0, 0.05], ['jpmine', [10.16, 17], 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'shirataka', name: 'Shirataka', cls: 'Shirataka', nation: 'Japan', type: 'PG', role: 'Minelayer', year: 1929, dim: [84, 11.55, 3.1], t: [1345, 1516], kts: 16, power: '2,000 ihp, 2 shafts, triple expansion', crew: 148, range: '2,200 nm at 10 kts',
    blurb: 'Built to lay anti-submarine nets as well as mines, with a long derrick over the working deck. She spent the war escorting convoys, and a submarine sank her on the last day of August 1944.',
    hull: { z: [0, 4.3, 20, 3.8, 60, 3.8, 70, 5, 100, 5.9], rake: 2.4, bow: 'raked', stern: 'cruiser', ports: 2, bilge: 0.5 },
    parts: [['h', 29, 48, 0.5, 1.4], ['h', 48, 60, 0.6, 1.6], ['h', 63, 71, 0.6, 1.8, { r: 1 }], ['b', 63.4, 70.6, 0.62, 'ijn', 1, { top: 10.2 }], ['g', 'jprange3', 65.2, 0, 0.6], ['f', 54.8, 12.4, 3, 2.4, { rake: 0.6 }], ['m', 21.4, 17.6, 'pole', { rake: 0.8 }], ['k', 21, 0, 4, 10, 0.4], ['m', 61.6, 23.4, 'tripod', { legs: 1.4, yards: [17, 2.6] }], ['l', [49.4], 0, 2.6], ['o', [35, 45], 0.84, 7, 1], ['v', [51.6, 58], 0.4, 0.35]],
    guns: [['jp12_45', 81.6, 0, 0.05], ['jp12_45', [39.4, 31], 0, 0.05], ['jp13t', 74.4, 0, 0.5], ['jpmine', [5.48, 11], 0.6], ['jprail', 1.8, 0.35]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'kamome', name: 'Tsubame', cls: 'Tsubame class', nation: 'Japan', type: 'PG', role: 'Light minelayer', year: 1929, dim: [65.5, 7.2, 2.1], t: [450, 502], kts: 19, power: '2,500 ihp, 2 shafts, triple expansion', crew: 56, range: '1,500 nm at 10 kts',
    blurb: 'A pair of cheap netlayers and minelayers whose shape was repeated in half a dozen later classes. They guarded coastal convoys, and both were sunk, one by a submarine and one by aircraft.',
    hull: { z: [0, 2.7, 84, 2.8, 93, 4.1, 100, 4.5], rake: 1.6, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.55 },
    parts: [['h', 34.6, 42, 0.5, 2.1], ['h', 51.6, 63, 0.5, 1.7], ['h', 62.6, 69.2, 0.6, 2.6, { r: 1 }], ['b', 63, 69, 0.68, 'ijn', 1, { top: 8.4 }], ['g', 'jprange3', 64.4, 0, 0.6], ['f', 53.4, 9.4, 2.2, 1.8, { rake: 0.3 }], ['m', 37.4, 15.4, 'pole', { rake: 0.6 }], ['m', 60.6, 19.4, 'pole', { rake: 1, yards: [14.6, 1.8] }], ['o', [45.4], 0.7, 7.5, 0.8], ['t', 74.6, 0, 1.4, 1], ['v', [49, 57], 0.36, 0.3]],
    guns: [['jp8_40', 74.6, 0, 0.05], ['jp13t', 34.8, 0, 0.1], ['jpthrow', 22, 0.5], ['jpmine', [7.14, 12], 0.5], ['jprail', 2, 0]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'nasami', name: 'Natsushima', cls: 'Natsushima class (1933)', nation: 'Japan', type: 'PG', role: 'Light minelayer', year: 1933, dim: [70, 7.5, 1.9], t: [450, 502], kts: 19, power: '2,300 ihp, 2 shafts, triple expansion', crew: 74, range: '1,600 nm at 10 kts',
    blurb: 'An improved Tsubame with a gun at each end and a hold full of mines. The two of the class were lost within weeks of each other early in 1944 in the fighting round the Bismarcks.',
    hull: { z: [0, 2.6, 76, 2.6, 82, 4, 100, 4.7], rake: 1.4, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.5 },
    parts: [['h', 23, 38, 0.76, 1.5], ['h', 47, 60, 0.5, 2], ['h', 64.6, 72.6, 0.6, 3.2, { r: 1 }], ['b', 64.8, 72, 0.68, 'ijn', 1, { top: 8.8 }], ['g', 'jprange3', 68.4, 0, 0.7], ['f', 55.7, 9.6, 2.2, 1.8, { rake: 0.4 }], ['m', 33, 14.6, 'tripod', { legs: 1, yards: [11, 1.6] }], ['m', 62.6, 19.6, 'tripod', { legs: 1.5, yards: [14.6, 2] }], ['l', [49.8], 0, 0.6], ['l', [65.6], 0, 0.6], ['o', [44, 54], 0.8, 7, 1], ['v', [58.4], 0.36, 0.3]],
    guns: [['jp8_40', [83, 28.4], 0, 0.1], ['jp13t', 36.6, 0, 0.05], ['jpthrow', 20, 0.5], ['jpmine', [6.71, 12], 0.5], ['jprail', 2, 0]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'kamishima', name: 'Kamishima', cls: 'Kamishima class', nation: 'Japan', type: 'PG', role: 'Light minelayer', year: 1945, dim: [74.5, 7.85, 2.5], t: [766, 787], kts: 16.5, power: '1,900 bhp diesel, 2 shafts', crew: 110, range: '5,000 nm at 14 kts',
    blurb: 'The last Japanese minelayers, drawn in straight lines so that any small yard could build them. Two were ready in the final month of the war and never laid a mine in anger.',
    hull: { z: [0, 1.9, 67, 1.9, 69.4, 3.7, 88, 4.1, 100, 4.8], rake: 0.8, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.65 },
    parts: [['h', 20, 23, 0.4, 2], ['h', 31, 35, 0.4, 2], ['h', 42, 48, 0.5, 1.4], ['h', 48.4, 52.4, 0.5, 1.6], ['b', 69.8, 76.4, 0.66, 'ijn', 1, { top: 8 }], ['g', 'jprange3', 70.5, 0, 0.6], ['f', 50.4, 8.2, 2.5, 1.9], ['m', 36.4, 13.4, 'tripod', { legs: 1, yards: [11.2, 1.8] }], ['m', 68, 19, 'tripod', { legs: 2, yards: [13.8, 2] }], ['g', 't22', 74, 0, 0.3], ['g', 't13', 36.4, 0, 9, 180], ['o', [58.6], 0.8, 8, 1.4], ['v', [40], 0.36, 0.3]],
    guns: [['jp40t', [85, 11.6], 0, 0.05], ['jp25tr', [21.4, 32.6, 45], 0], ['jp25tr', 79.8, 0.4, 0.05], ['jp25s', 27, 0.6], ['jpthrow', [17, 14.6], 0.6], ['jpmine', [6.22, 11], 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'w1', name: 'Minesweeper No. 1', cls: 'W1 class', nation: 'Japan', type: 'PG', role: 'Minesweeper', year: 1923, dim: [74, 8, 2.3], t: [615, 691], kts: 20, power: '4,000 ihp, 2 shafts, triple expansion', crew: 92, range: '2,000 nm at 14 kts',
    blurb: 'Big, fast sweepers that could keep up with a landing force and shell a beach for it. They swept ahead of the invasions of the Philippines and the Indies.',
    hull: { z: [0, 2.1, 63, 2, 66.6, 3.7, 100, 4.4], rake: 1.2, bow: 'raked', stern: 'round', ports: 2, bilge: 0.55 },
    parts: [['h', 27, 31, 0.4, 1.7], ['h', 37, 42.6, 0.5, 2.1], ['h', 43.6, 51, 0.5, 2.4], ['h', 51.6, 55.8, 0.5, 2.1], ['h', 56, 61.4, 0.5, 1.4], ['b', 67, 74.6, 0.68, 'ijn', 1, { top: 8.4 }], ['g', 'jprange3', 68, 0, 1], ['f', 45.2, 7.8, 1.7, 1.6], ['f', 58.9, 10, 3, 2.1], ['m', 30.4, 14.8, 'pole'], ['m', 65.8, 21.2, 'pole', { yards: [14.6, 2] }], ['l', [40.6], 0, 0.2], ['o', [47, 62], 0.8, 7, 1.4], ['v', [34.6, 54.4], 0.34, 0.35]],
    guns: [['jp12_45', [80.4, 22], 0, 0.05], ['jp8_40', [53.6, 29], 0, 0.05], ['jpthrow', [14.4, 10.6], 0.5], ['jprail', 3, 0.3]],
  },
  {
    id: 'w13', name: 'Minesweeper No. 13', cls: 'W13 class', nation: 'Japan', type: 'PG', role: 'Minesweeper', year: 1933, dim: [74, 8.2, 2.1], t: [500, 551], kts: 20, power: '3,200 ihp, 2 shafts, triple expansion', crew: 100, range: '2,600 nm at 12 kts',
    blurb: 'A cut-price successor to No. 1, found to be so tender that her bridge and funnel had to be cut down. Two of the four were sunk by Dutch coast guns at Tarakan in January 1942.',
    hull: { z: [0, 2.2, 56, 2.2, 60, 3.8, 100, 5.1], rake: 1.4, bow: 'raked', stern: 'round', ports: 2, bilge: 0.25 },
    parts: [['h', 17.6, 24, 0.4, 1.4], ['h', 29, 43.6, 0.46, 1.6], ['h', 44.6, 51, 0.5, 2.1], ['h', 52, 56, 0.5, 1.4], ['h', 60, 71.6, 0.6, 1.9, { r: 1 }], ['b', 60.4, 67, 0.66, 'ijn', 1, { top: 9.8 }], ['g', 'jprange3', 62, 0, 0.6], ['f', 51.4, 10.2, 2.8, 2.1, { rake: 0.4 }], ['m', 27.6, 12.4, 'tripod', { legs: 0.9, yards: [10, 1.4] }], ['m', 58.4, 22.4, 'tripod', { legs: 1.6, yards: [16, 2.2] }], ['l', [46], 0, 0.4], ['o', [38, 55], 0.8, 7, 1.4], ['v', [49], 0.36, 0.3]],
    guns: [['jp12_45', [79.2, 22.6], 0, 0.05], ['jp13t', 69.8, 0, 0.05], ['jpthrow', [14, 11], 0.5], ['jprail', 3, 0.3]],
  },
  {
    id: 'ch1', name: 'Submarine Chaser No. 1', cls: 'Ch1 class', nation: 'Japan', type: 'PG', role: 'Submarine chaser', year: 1934, dim: [65, 5.9, 1.5], t: [266, 276], kts: 24, power: '3,400 bhp diesel, 2 shafts', crew: 45, range: '1,500 nm at 14 kts',
    blurb: 'The first Japanese submarine chasers, long, low and so light that they rolled badly until they were rebuilt. Their diesels and layout led to the scores of No. 13 type boats of the war.',
    hull: { z: [0, 1.6, 60, 2, 100, 2.7], rake: 1, bow: 'raked', stern: 'round', ports: 1, bilge: 0.45 },
    parts: [['h', 33, 52, 0.5, 1.9], ['h', 53, 58, 0.36, 0.7], ['h', 68, 78, 0.6, 2.2, { r: 1 }], ['b', 72.6, 78, 0.62, 'ijn', 1, { top: 6.2 }], ['g', 'jprange3', 70.6, 0, 1.2], ['f', 46.6, 6.3, 1.4, 1.1, { rake: -0.6 }], ['m', 66, 15.6, 'tripod', { legs: 1.4, yards: [9.4, 1.4] }], ['l', [69.2], 0, 0.8], ['o', [41], 0.68, 6, 1.8], ['v', [50], 0.3, 0.25]],
    guns: [['jp40t', 82.6, 0, 0.3], ['jp40t', 27.6, 0, 0.05], ['jpthrow', [20, 14.6], 0.5], ['jprail', 3, 0.3]],
  },
  {
    id: 'souya', name: 'Souya', cls: 'Souya', nation: 'Japan', type: 'PG', role: 'Minelayer', year: 1971, dim: [99, 15, 4.2], t: [2150, 3250], kts: 18, power: '6,400 bhp diesel, 2 shafts', crew: 185, range: '7,500 nm at 14 kts',
    blurb: 'A minelayer and headquarters ship for minesweepers, with six mine tracks and a platform aft for a sweeping helicopter. The tracks run out through doors in the stern beneath the flight deck.',
    num: '951', smooth: 1, hull: { z: [0, 4.2, 63.6, 4.2, 66, 6.2, 100, 7], rake: 3.6, bow: 'raked', stern: 'transom', ports: 2, bilge: 0.5 },
    parts: [['p', 13, 4.6], ['h', 27.6, 46, 0.6, 3.4], ['h', 48, 62, 0.5, 2.4], ['h', 62, 76.6, 0.7, 2.8], ['b', 65.6, 75.6, 0.6, 'late', 1, { top: 11.6 }], ['g', 'mk63', 70.6, 0, 1.4], ['f', 40, 11.8, 5, 3, { cap: 'slant' }], ['m', 43.4, 18, 'pole'], ['m', 60, 23, 'lattice', { at: 18, r: 1.6, yards: [17, 2.6] }], ['g', 'ops14', 63.1, 0, 16.6], ['g', 'ops16', 60, 0, 20.4], ['k', 34, 0.3, 4, 6], ['o', [52], 0.8, 8, 0.6], ['v', [37, 56], 0.4, 0.4]],
    guns: [['us3_50t', 84.6, 0, 0.05], ['us20', 29.4, 0.44, 0.05], ['mk32', 56.6, 0.8], ['jpmine', [3, 7, 11], 0.7]], labels: { mine: 'Mine rails' },
  },
];
