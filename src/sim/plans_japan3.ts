import type { Plan } from './shipplan.ts';

/* Imperial Japanese Navy: escort destroyers, torpedo boats, escorts, minelayers, minesweepers and submarine chasers. */
export const PLANS_JAPAN3: Plan[] = [
  {
    id: 'matsu', name: 'Matsu', cls: 'Matsu class', nation: 'Japan', type: 'DD', role: 'Escort destroyer', year: 1944, dim: [100, 9.4, 3.3], t: [1262, 1530], kts: 27.8, power: '19,000 shp, 2 shafts',
    blurb: 'A destroyer cut down for quick building, with boilers and engines set in alternate rooms so that one torpedo could not stop her. Matsu was sunk near Chichijima in August 1944 covering the escape of her convoy.',
    hull: { z: [0, 2.5, 66, 2.6, 70, 4.7, 88, 5, 100, 6.2], rake: 1.8, bow: 'raked', stern: 'transom', sd: 0.6, ports: 1, bilge: 0.5 },
    parts: [['h', 24, 35, 0.44, 2.3], ['h', 36.6, 42.4, 0.4, 2], ['h', 43.4, 46.2, 0.5, 2.4], ['h', 55, 60.6, 0.46, 2.2], ['h', 61.6, 73.4, 0.56, 2], ['b', 66.6, 73, 0.62, 'ijn', 1, { top: 8.8 }], ['g', 'jprange3', 68, 0, 1], ['f', 39.7, 9.6, 2, 2, { rake: 0.3 }], ['f', 58, 9.8, 2.1, 2, { rake: 0.3 }], ['m', 63.2, 19.4, 'tripod', { legs: 1.8, yards: [16.6, 2.2] }], ['g', 't22', 65.6, 0, 11.4], ['m', 31.4, 13.6, 'tripod', { legs: 1.2, yards: [12.6, 1.4] }], ['g', 't13', 32.8, 0, 8.2], ['l', [34], 0, 1], ['o', [37, 63.8], 0.86, 6.5, 0.4], ['v', [53.8], 0.4, 0.3]],
    guns: [['jp127s', 82.4, 0, 0.1], ['jp127hl', 18, 0, 0.3], ['t93q', 50.8, 0, 0.05], ['jp25tr', [28, 75.6], 0, [0.2, 1.4]], ['jp25tr', 44.8, 0.34], ['jp25s', [71.6, 78, 42, 13], 0.56], ['jpthrow', 11, 0.4], ['jprail', 3, 0.4]],
  },
  {
    id: 'otori', name: 'Kiji', cls: 'Otori class', nation: 'Japan', type: 'DD', role: 'Torpedo boat', year: 1944, dim: [88.5, 8.2, 2.8], t: [840, 1043], kts: 30.5, power: '19,000 shp, 2 shafts', crew: 113, range: '4,000 nm at 14 kts',
    blurb: 'Small destroyers under a treaty limit of 600 tons that nobody quite kept to. They spent the war on escort work and seven of the eight were sunk; Kiji went to the Soviet Navy.',
    hull: { z: [0, 2.6, 62.6, 2.4, 65, 4.2, 85, 4.7, 100, 5.4], rake: 1.8, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.55 },
    parts: [['h', 23.4, 29.2, 0.44, 2.3], ['h', 47, 53.4, 0.44, 2.4], ['h', 54.4, 61.4, 0.5, 2.7], ['h', 65.2, 76, 0.56, 2.1], ['b', 69, 75.6, 0.66, 'ijn', 1, { top: 8.8 }], ['g', 'jprange3', 70.4, 0, 0.7], ['f', 57.4, 10, 2.7, 2.4, { rake: 0.6 }], ['m', 65.4, 20.6, 'tripod', { legs: 2, rake: 0.4, yards: [16.2, 2.2] }], ['g', 't22', 66.6, 0, 16], ['g', 't13', 67.4, 0, 9.6], ['m', 26.8, 13, 'tripod', { legs: 1.4, yards: [10.6, 1.4] }], ['l', [51.6], 0, 1], ['o', [52, 62], 0.84, 6.5, 0.6], ['v', [55.4, 60.4], 0.4, 0.3]],
    guns: [['jp12_45', [84.4, 34.4], 0], ['jp53tr', 41.8, 0, 0.05], ['jp25tr', 24.8, 0], ['jp25t', 48.6, 0.24], ['jp25t', 77.8, 0, 1.8], ['jp25s', [73.6, 31], 0.7], ['jpthrow', [15, 10], 0.4], ['jprail', 3, 0.4]],
  },
  {
    id: 'shimushu', name: 'Shimushu', cls: 'Shimushu class, Type A', nation: 'Japan', type: 'PG', role: 'Escort', year: 1944, dim: [77.7, 9.1, 3.1], t: [860, 1004], kts: 19.7, power: '4,200 bhp, 2 shafts, diesel', crew: 150, range: '8,000 nm at 16 kts',
    blurb: 'Begun as fishery protection ships for the cold waters of the Kuriles, and the pattern for every Japanese ocean escort that followed. She outlasted the war and was handed to the Soviet Union in 1947.',
    hull: { z: [0, 2.2, 69, 2.2, 72.6, 4.1, 88, 4.4, 100, 5.1], rake: 1.6, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.35 },
    parts: [['h', 22.4, 44, 0.5, 2], ['h', 44, 70, 0.52, 2], ['h', 57, 70, 0.6, 2.1], ['b', 62.4, 69.2, 0.66, 'ijn', 1, { top: 8.4 }], ['g', 'jprange3', 64, 0, 0.9], ['f', 48.2, 8.6, 3.2, 2.2, { rake: 0.4 }], ['m', 58.4, 18, 'tripod', { legs: 1.6, yards: [15.4, 2] }], ['g', 't22', 59.8, 0, 11.4], ['m', 37.8, 12, 'tripod', { legs: 1, yards: [10.4, 1.4] }], ['g', 't13', 39, 0, 7.4], ['l', [54], 0, 1.4], ['o', [48.6, 57.4], 0.84, 6.5, 0.8], ['v', [45, 51.4], 0.36, 0.3]],
    guns: [['jp12_45', [81, 33, 17.6], 0], ['jp25tr', 73.4, 0, 1], ['jp25tr', [65, 41.4], 0.76], ['jpthrow', [12, 9], 0.45], ['jprail', 3, 0.4]],
  },
  {
    id: 'mikura', name: 'Nomi', cls: 'Mikura class, Type B', nation: 'Japan', type: 'PG', role: 'Escort', year: 1943, dim: [78.8, 9.1, 3.1], t: [940, 1020], kts: 19.5, power: '4,200 bhp, 2 shafts, diesel', crew: 150, range: '5,000 nm at 16 kts',
    blurb: 'The Type A escort redrawn for hunting submarines, with high-angle guns and 120 depth charges. Five of the eight, Nomi among them, were lost along the convoy routes.',
    hull: { z: [0, 2.1, 70, 2.2, 73, 4.2, 88, 4.5, 100, 5.2], rake: 1.6, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.35 },
    parts: [['h', 33, 46, 0.5, 2], ['h', 46, 71, 0.54, 2], ['h', 60, 70.8, 0.6, 1.8], ['b', 64.8, 70.8, 0.66, 'ijn', 2, { top: 8.8 }], ['g', 'jprange3', 66.4, 0, 0.6], ['f', 40.8, 8.8, 3, 2.2, { rake: 0.2 }], ['m', 59.6, 17.6, 'tripod', { legs: 1.6, rake: 0.4, yards: [15.2, 2] }], ['g', 't22', 61.2, 0, 10.8], ['m', 33.4, 14.8, 'tripod', { legs: 1.4, yards: [12, 1.4] }], ['l', [52.4], 0, 1.2], ['o', [48.6, 58], 0.86, 6.5, 0.6], ['v', [44.4, 38], 0.36, 0.3]],
    guns: [['jp12_45h', 82, 0, 0.1], ['jp12_45t', 26.4, 0, 0.2], ['jp25tr', 74.6, 0, 0.8], ['jp25t', [55.6, 37], 0.7], ['jpthrow', [18, 15.4, 12.8, 10.2, 7.6], 0.5], ['jprail', 3, 0.4]],
  },
  {
    id: 'kaibokan2', name: 'Escort No. 22', cls: 'Type D', nation: 'Japan', type: 'PG', role: 'Escort', year: 1944, dim: [69.5, 8.6, 3.1], t: [740, 940], kts: 17.5, power: '2,500 shp, 1 shaft', crew: 160, range: '4,500 nm at 14 kts',
    blurb: 'Built from flat sections in a few months, with one merchant turbine and as many depth charges as the stern would hold. Sixty-three were finished before the surrender, and they were sunk nearly as fast.',
    hull: { z: [0, 2.2, 67, 2.3, 70, 4.1, 100, 5.1], rake: 1.2, bow: 'raked', stern: 'transom', sd: 0.6, ports: 1, bilge: 0.55 },
    parts: [['h', 29.6, 43, 0.5, 1.9], ['h', 34.8, 42.8, 0.4, 0.9], ['h', 46.6, 71, 0.5, 1.9], ['h', 56.6, 70.4, 0.6, 1.7], ['b', 60, 67.6, 0.64, 'ijn', 1, { top: 8 }], ['g', 'jprange3', 62, 0, 0.4], ['f', 48.6, 7.9, 2.4, 2], ['m', 56.8, 16.2, 'pole', { yards: [13.6, 1.8] }], ['g', 't22', 58.6, 0, 9.8], ['m', 30.2, 10.2, 'tripod', { legs: 1.2, yards: [8.6, 1.2] }], ['l', [36.6], 0, 0.8], ['o', [52.6], 0.84, 6.5, 0.5], ['v', [45, 54], 0.36, 0.3]],
    guns: [['jp12_45h', [79.4, 25.6], 0, 0.1], ['jp25tr', 69, 0, 0.8], ['jp25tr', 40.6, 0.3], ['jpthrow', [20, 17, 14, 11, 8], 0.5], ['jprail', 3, 0]],
  },
  {
    id: 'itsukushima29', name: 'Itsukushima', cls: 'Itsukushima', nation: 'Japan', type: 'PG', role: 'Minelayer', year: 1935, dim: [104, 11.8, 3.2], t: [1970, 2080], kts: 17, power: '3,000 bhp, 3 shafts, diesel', crew: 235,
    blurb: 'The first diesel ship built for the Japanese fleet, with rails for 300 mines running out over her stern. She laid fields off the Philippines and the Indies until the Dutch submarine Zwaardvisch caught her in October 1944.',
    hull: { z: [0, 4.6, 50, 4.4, 88, 4.7, 100, 5.4], rake: 1.4, bow: 'raked', stern: 'round', sd: 0.55, ports: 2, bilge: 0.65 },
    parts: [['h', 22.8, 25.4, 0.3, 2.2], ['h', 34.8, 39, 0.5, 1.7], ['h', 43, 84, 0.54, 1.9], ['h', 63.4, 73.2, 0.6, 3.2, { r: 1 }], ['b', 64.6, 73, 0.6, 'ijn', 2, { top: 12.4 }], ['g', 'jprange3', 67.6, 0, 1], ['f', 40.8, 10.4, 3.3, 2.6], ['m', 64.4, 23, 'tripod', { legs: 2, yards: [18.6, 2.4] }], ['m', 26.2, 17, 'pole', { yards: [15, 1.8] }], ['l', [45.2, 49.6], 0, 1.4], ['o', [56, 61.4], 0.7, 8, 0.5], ['o', [32.8], 0.76, 6.5, 0.6], ['v', [46.8, 53], 0.36, 0.35]],
    guns: [['jp14_50', [79.6, 29.6, 19], 0], ['jp8_40', 52.6, 0.4], ['jpmine', [4.4, 8], 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'tsugaru', name: 'Tsugaru', cls: 'Tsugaru', nation: 'Japan', type: 'PG', role: 'Minelayer', year: 1941, dim: [124.5, 15.6, 4.9], t: [4000, 4400], kts: 20, power: '9,000 shp, 2 shafts',
    blurb: 'A small cruiser in all but armour, able to lay 600 mines and scout for them with her own floatplane. She served in the Solomons and New Guinea until the submarine Darter torpedoed her in June 1944.',
    hull: { z: [0, 4.5, 30, 4.1, 75, 4, 88, 4.3, 100, 5.2], rake: 2, bow: 'raked', stern: 'round', sd: 0.5, ports: 2, form: 'cr', bilge: 0.3 },
    parts: [['h', 18.6, 27.6, 0.5, 2.5], ['h', 13.6, 18.6, 0.4, 0.8], ['h', 43, 76, 0.56, 2.5], ['h', 63.4, 73.2, 0.56, 2.2], ['b', 65.4, 71.6, 0.54, 'ijn', 1, { top: 12 }], ['h', 65.4, 67.6, 0.24, 2.2], ['g', 't94', 66.4, 0, 0.7], ['h', 76, 81.4, 0.4, 2], ['f', 48.2, 13.2, 4, 3.2], ['m', 61.6, 24.8, 'tripod', { legs: 1.6, yards: [18, 2.8] }], ['m', 23.6, 27.6, 'tripod', { legs: 2.2, yards: [21, 3] }], ['k', 25.4, 0, 12, 12.4], ['t', 32, 0, 1.6, 2.6], ['c', 33.6, 0, 19, 0], ['o', [59.6], 0.76, 10, 0.5], ['o', [54.6, 45.4], 0.7, 8, 0.5], ['l', [45, 52.4], 0, 2], ['v', [50.6, 56], 0.36, 0.45]],
    guns: [['jp127hl', [78.8, 16.4], 0, 0.1], ['jp25t', [69, 49.6], 0.5], ['jpmine', [3.72, 7], 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'yaeyama', name: 'Yaeyama', cls: 'Yaeyama', nation: 'Japan', type: 'PG', role: 'Minelayer', year: 1941, dim: [93.5, 10.7, 2.8], t: [1135, 1384], kts: 20, power: '4,800 ihp, 2 shafts, triple expansion', crew: 150,
    blurb: 'The first all-welded warship in the Japanese Navy, meant to lay either mines or anti-submarine nets. Carrier aircraft sank her in the Philippines in September 1944.',
    hull: { z: [0, 2.5, 54, 2.5, 58.4, 3.9, 88, 4.1, 100, 4.8], rake: 2, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.5 },
    parts: [['h', 23, 35, 0.52, 1.3], ['h', 30, 35, 0.4, 1.4], ['h', 43, 52, 0.46, 2.3], ['h', 59, 70, 0.56, 2.7, { r: 1 }], ['b', 63.4, 69.8, 0.6, 'ijn', 2, { top: 10.6 }], ['g', 'jprange3', 65.6, 0, 0.8], ['f', 52.4, 10.4, 3.3, 2.7, { rake: -0.2, base: 1.2 }], ['m', 60.8, 23, 'tripod', { legs: 1.6, yards: [16.8, 2.4] }], ['m', 33.8, 15.8, 'tripod', { legs: -1.2, yards: [13, 1.8] }], ['l', [44.6], 0, 1.4], ['o', [47.4], 0.72, 8, 0.8], ['o', [64], 0.8, 7, 0.5], ['v', [48.6, 57], 0.36, 0.35]],
    guns: [['jp12_45h', [81.2, 28], 0, [0.1, 0.1]], ['jp13t', [71.6], 0.3, 1], ['jpthrow', 14, 0.5], ['jpmine', [4.93, 8.4], 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'w19', name: 'Minesweeper No. 19', cls: 'W19 class', nation: 'Japan', type: 'PG', role: 'Minesweeper', year: 1944, dim: [72.5, 7.9, 2.6], t: [648, 755], kts: 20, power: '3,850 shp, 2 shafts',
    blurb: 'Fleet minesweepers that did far more escort work than sweeping, and carried guns heavy enough to argue with an American PT boat or destroyer. Of the seventeen built only a handful saw the peace.',
    hull: { z: [0, 2.1, 60, 2.1, 65, 3.9, 88, 4.3, 100, 5], rake: 1.2, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.55 },
    parts: [['h', 24.6, 35, 0.46, 2.1], ['h', 45, 51.6, 0.46, 2.1], ['h', 52, 69.6, 0.5, 2.1], ['h', 60, 69.6, 0.6, 0.6], ['b', 63, 69.4, 0.68, 'ijn', 1, { top: 8.4 }], ['g', 'jprange3', 66.6, 0, 0.7], ['f', 54.8, 8.5, 3, 2, { rake: 0.3 }], ['m', 60.6, 17.8, 'tripod', { legs: 2, rake: 0.4, yards: [14.8, 2] }], ['g', 't22', 63, 0, 10], ['m', 30, 12, 'pole', { yards: [10.2, 1.2] }], ['l', [49.8], 0, 1], ['o', [55], 0.78, 6, 0.6], ['v', [58, 47.4], 0.36, 0.3]],
    guns: [['jp12_45', [79, 38.4], 0], ['jp25tr', [26.6, 33.4], 0], ['jp25t', 46.4, 0.24], ['jp25tr', 71.8, 0, 2], ['jpthrow', [15, 11.6], 0.5], ['jprail', 3, 0.4]],
  },
  {
    id: 'hashidate', name: 'Hashidate', cls: 'Hashidate class', nation: 'Japan', type: 'PG', role: 'Gunboat', year: 1940, dim: [80.5, 9.7, 2.5], t: [999, 1110], kts: 19.5, power: '4,600 shp, 2 shafts', crew: 170,
    blurb: 'Gunboats for the China coast, comfortable enough to house a flag officer and shallow enough for the big rivers. Hashidate was torpedoed in May 1944; her sister Uji changed flags twice and ended under Chinese communist colours.',
    hull: { z: [0, 2.2, 52, 2.2, 56, 4.2, 88, 4.6, 100, 5.7], rake: 0.8, bow: 'spoon', stern: 'cruiser', ports: 2 },
    parts: [['h', 17.4, 54, 0.6, 2], ['h', 23, 32.6, 0.42, 0.9], ['h', 56.4, 72, 0.64, 2, { r: 1 }], ['b', 58.6, 65.2, 0.68, 'ijn', 1, { top: 9.2 }], ['g', 'jprange3', 59.8, 0, 0.8], ['f', 48.6, 9.9, 3.4, 2.7, { rake: 0.5, base: 0.6 }], ['m', 56.4, 22, 'tripod', { legs: 2.6, yards: [16.4, 2.6] }], ['m', 29, 16, 'tripod', { legs: 1.4, yards: [12.6, 1.8] }], ['l', [40.4], 0, 0.8], ['o', [35.4, 46.4], 0.8, 8, 0.6], ['v', [43.6, 52.4], 0.36, 0.35]],
    guns: [['jp12_45t', 81.4, 0, 0.1], ['jp12_45', 13, 0], ['jp25t', 68.6, 0, 0.3], ['jp25t', 25, 0], ['jp13t', [57.6], 0.6]],
  },
  {
    id: 'ch28', name: 'Submarine Chaser No. 39', cls: 'Ch28 class', nation: 'Japan', type: 'PG', role: 'Submarine chaser', year: 1943, dim: [51, 6.7, 2.6], t: [420, 438], kts: 16, power: '1,700 bhp, 2 shafts, diesel',
    blurb: 'Small, slow and turned out in numbers for the island convoys, with thirty-six depth charges and one 3-inch gun. They were lost all over the Pacific, few of them to the submarines they were built to hunt.',
    hull: { z: [0, 1.7, 60, 2.3, 88, 3.1, 100, 3.7], rake: 2, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.5 },
    parts: [['h', 39.4, 66.4, 0.5, 2.2], ['b', 58.8, 66.2, 0.6, 'ijn', 1, { top: 7 }], ['g', 'jprange3', 61.4, 0, 0.6], ['f', 41.8, 6.4, 2, 1.6], ['m', 51.2, 14.6, 'tripod', { legs: 0.9, yards: [11.6, 1.6] }], ['g', 't22', 53.6, 0, 8.4], ['l', [55.4], 0, 1], ['o', [47.4], 0.72, 5.5, 0.8], ['v', [44.6], 0.36, 0.25]],
    guns: [['jp8_40', 76.4, 0], ['jp13t', 49.4, 0], ['jp25s', [68.6, 34], 0], ['jpthrow', [22, 16], 0.5], ['jprail', 4, 0.4]],
  },
];
