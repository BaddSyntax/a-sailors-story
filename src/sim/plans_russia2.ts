import type { Plan } from './shipplan.ts';

/* Soviet Navy of the Second World War: cruisers, leaders, destroyers, guard ships and minesweepers. */
export const PLANS_RUSSIA2: Plan[] = [
  {
    id: 'krasnykrym', name: 'Krasny Krym', cls: 'Svetlana class', nation: 'USSR', type: 'CL', role: 'Light cruiser', year: 1936, dim: [158.4, 15.4, 5.7], t: [6833, 8000], kts: 29, power: '46,300 shp, 2 shafts', crew: 684, arm: [76, 25, 25],
    blurb: 'Laid down for the Tsar in 1913 and finished for the Soviets in 1928, with fifteen guns spread along her sides in the old style. She ran into besieged Sevastopol again and again with troops and shells.',
    flush: 1, hull: { z: [0, 3.4, 31, 3.5, 31, 4.9, 62, 5, 62, 7.5, 100, 7.7], rake: 1.2, bow: 'plumb', stern: 'cruiser', ports: 2, sd: 0.4, bilge: 0.75 },
    parts: [['h', 17, 31, 0.72, 2.2], ['h', 25, 30.4, 0.4, 3.4], ['h', 43.6, 49, 0.4, 1.4], ['h', 54.8, 61.6, 0.5, 1.4], ['h', 71.6, 79, 0.44, 2.4, { r: 1 }], ['b', 71.8, 78.6, 0.56, 'open', 2, { top: 15 }], ['f', 46.4, 15.8, 4.6, 4], ['f', 58.5, 15.9, 5.8, 4.4], ['f', 69.6, 16.4, 4.4, 4.2], ['m', 74.2, 33, 'tripod', { at: 28.6, r: 2.2, legs: 5.6, yards: [29.4, 5] }], ['g', 'brrange9', 77, 0, 0.6], ['g', 'brrange9', 27.4, 0, 0.6], ['m', 30.8, 27.6, 'pole', { yards: [22, 3] }], ['k', 32, 0, 11, 6.4], ['o', [38, 52.6], 0.66, 9, 1], ['l', [48.6, 65], 0.3, 1.6], ['v', [43.6, 51.4, 55.6, 64], 0.3, 0.5]],
    guns: [['ru130_55', [90, 20.4, 12], 0, 0], ['ru130_55', 82.6, 0.62], ['ru130_55', 67, 0.84], ['ru130_55c', [75.6, 71, 64.6], 0, -0.2], ['ru130_55c', 33, 0, 0.2], ['ru533tr', 41, 0.78, 0.05], ['it100_47t', 49.6, 0.76], ['ru127t', [79.6], 0.3], ['minekb', 3.6, 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'krasnykavkaz', name: 'Krasny Kavkaz', cls: 'Krasny Kavkaz', nation: 'USSR', type: 'CL', role: 'Cruiser', year: 1943, dim: [169.5, 15.7, 6.2], t: [7650, 9030], kts: 29, power: '55,000 shp, 2 shafts', crew: 850, range: '3,500 nm at 15 kts', arm: [76, 38, 76],
    blurb: 'A half-built Tsarist hull completed to a new plan, with four long 180 mm guns each in its own turret. In December 1941 she went alongside the mole at Feodosiya under fire to put troops ashore, and paid for it.',
    hull: { z: [0, 3.3, 46, 3.4, 46, 5.9, 82, 6, 100, 6.7], rake: 1.8, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.4, bilge: 0.65 },
    parts: [['h', 21, 46, 0.56, 2.7], ['h', 25.6, 31, 0.4, 2.2], ['h', 63, 76.2, 0.42, 2.7, { deck: 1 }], ['h', 64.4, 72, 0.56, 2.6], ['b', 64.6, 71.6, 0.52, 'late', 3, { top: 18 }], ['g', 'kdp', 69.6, 0, 0.8], ['f', 44.2, 19, 5.6, 4.6, { cap: 'flat' }], ['f', 56.2, 18.8, 6, 4.6, { base: 1.4, cap: 'flat' }], ['m', 66.4, 37, 'tripod', { at: 30.6, r: 2.4, legs: 6, yards: [31.4, 5.6] }], ['m', 30.6, 36, 'tripod', { at: 20.6, r: 2.2, legs: 3.6, yards: [21, 6] }], ['k', 32.4, 0, 10, 7], ['g', 'brrange9', 27, 0, 0.6], ['o', [54.6], 0.76, 9, 0.6], ['o', [38.4], 0.36, 10, 0.5], ['l', [48.4, 58.8], 0.3, 1.8], ['v', [50.4, 60], 0.3, 0.5]],
    guns: [['ru180_60', [79.2, 73.6, 23.4, 18], 0, [0.4, 0.4, 0.4, 0.4]], ['it100_47t', [58.6, 50.6, 30.2], 0.6, [-0.5, 0, 0]], ['ru533tr', [41.4, 35], 0.78, 0.05], ['ru37s', [47.8, 62.2], 0.72], ['ru37s', 76, 0.5], ['ru37s', [28.6, 45.4], 0.4], ['ru127t', [70.6], 0.6], ['minekb', 3.6, 0.5]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'molotov', name: 'Molotov', cls: 'Maksim Gorky class, Project 26bis', nation: 'USSR', type: 'CL', role: 'Cruiser', year: 1941, dim: [191.4, 17.7, 6.3], t: [8177, 9792], kts: 35, power: '129,500 shp, 2 shafts', crew: 963, arm: [70, 50, 70],
    blurb: 'The Kirov design with thicker armour and a tower bridge in place of the Italian one. Molotov carried the first radar set in a Soviet warship, and it gave Sevastopol its earliest warning of German bombers.',
    hull: { z: [0, 4.9, 54.6, 5.1, 57.4, 7.7, 100, 8.1], rake: 2, bow: 'raked', stern: 'cruiser', plank: true, ports: 2, sd: 0.4, bilge: 0.3 },
    parts: [['h', 24, 55, 0.62, 2.7], ['h', 27.4, 43.6, 0.4, 1.8], ['h', 57.6, 79, 0.42, 2.6, { r: 1 }], ['h', 63.4, 73.6, 0.56, 2.6, { r: 1 }], ['b', 64.6, 73, 0.5, 'late', 2, { top: 17.4 }], ['b', 68.8, 72.6, 0.3, 'tower', 2, { top: 21.4 }], ['g', 'kdp', 70.6, 0, 0.6], ['f', 40.4, 20.4, 7, 3.8, { rake: 2, cap: 'slant' }], ['f', 59.2, 22, 7, 3.8, { rake: 2, cap: 'slant' }], ['m', 64, 31, 'pole', { yards: [20.4, 3] }], ['g', 't281', 64, 0, 31], ['m', 35.8, 35.4, 'tripod', { legs: -3.4, yards: [25.6, 3.4] }], ['g', 'kdp', 29.6, 0, 0.8], ['t', 48.4, 0, 1.6, 1.4], ['c', 48.4, 0, 22, 0], ['k', 56.4, 0.4, 9, -4.6, 0.4], ['o', [33.4], 0.3, 10, 0.8], ['o', [53, 61], 0.78, 8, 0.5], ['l', [38, 62.6], 0.34, 2], ['v', [44, 46], 0.24, 0.45], ['w', 89, 0.9]],
    guns: [['ru180_57', [81.8, 75.2, 21], 0, [0.6, 0.6, 0.6]], ['ru100_56', [38, 33.4, 28.8], 0.79], ['ru533tr', 50.6, 0.86, 0.05], ['ru45_46', [63.6, 57.4, 25], 0.5], ['ru37s', [68, 43], 0.7], ['ru127t', [72], 0.6], ['bmb', 7, 0.5], ['rurail', 3, 0.3]],
  },
  {
    id: 'baku', name: 'Baku', cls: 'Leningrad class, Project 38', nation: 'USSR', type: 'DD', role: 'Flotilla leader', year: 1945, dim: [127.5, 11.7, 4.1], t: [2350, 2680], kts: 40, power: '66,000 shp, 3 shafts', crew: 311, range: '2,100 nm at 20 kts',
    blurb: 'The first large ships designed under Soviet rule, very fast and very tender. Baku came from the Pacific to the Arctic by the Siberian sea route in 1942 and earned the Red Banner there.',
    hull: { z: [0, 2.8, 64.4, 2.9, 67, 5.5, 90, 5.8, 100, 6.3], rake: 2.2, bow: 'raked', stern: 'cruiser', ports: 2, bilge: 0.25 },
    parts: [['h', 13.4, 25.6, 0.5, 3.4], ['h', 33.8, 43, 0.42, 2.5], ['h', 51, 62.6, 0.46, 2.7], ['h', 68, 84.6, 0.52, 2.7, { r: 1 }], ['b', 68.6, 78, 0.6, 'late', 2, { top: 14.2 }], ['g', 'kdp', 73, 0, 0.8], ['f', 37.8, 15.2, 4.2, 3.2, { rake: 0.6, base: 0.8 }], ['f', 58.2, 16, 4.6, 3.4, { rake: 0.6, base: 0.8 }], ['m', 69, 25.6, 'pole', { rake: 0.8, yards: [21, 2.4] }], ['l', [51.8, 24.4], 0, 2.2], ['o', [60], 0.78, 7.5, 1], ['v', [44.6, 34.8, 54], 0.36, 0.4]],
    guns: [['ru130_50', [88.2, 81, 65.2, 17, 10.6], 0, 0.05], ['ru533t4', [30, 47], 0, 0.05], ['ru76_55', 21.6, 0, 0.1], ['ru37s', [42.4, 35.6, 53.2], 0.3], ['ru37s', [79.6], 0.5], ['ru127t', 70, 0.7], ['bmb', 7, 0.5], ['rurail', 3, 0.4]],
  },
  {
    id: 'tashkent', name: 'Tashkent', cls: 'Tashkent, Project 20I', nation: 'USSR', type: 'DD', role: 'Flotilla leader', year: 1941, dim: [139.8, 13.7, 3.7], t: [2893, 3216], kts: 42, power: '110,000 shp, 2 shafts', crew: 250, range: '5,000 nm at 20 kts',
    blurb: 'Built at Livorno, painted pale blue and loved as the Blue Cruiser. On her last run out of Sevastopol in June 1942 she carried over two thousand wounded and refugees through a day of bombing.',
    hull: { z: [0, 2.8, 60, 3, 64.4, 5.6, 88, 6.1, 100, 7], rake: 2.6, bow: 'raked', stern: 'cruiser', ports: 2, bilge: 0.3 },
    parts: [['h', 19.8, 59, 0.5, 2.7], ['h', 19.8, 23.4, 0.36, 2.2], ['h', 30, 32.6, 0.34, 2.4], ['h', 39, 49.4, 0.4, 2.1], ['h', 62.4, 78, 0.5, 2.7, { r: 1 }], ['b', 64, 73.4, 0.6, 'it', 2, { top: 12.6, r: 1 }], ['h', 64.4, 67, 0.28, 3.6], ['g', 'kdp', 71.2, 0, 0.6], ['f', 44.4, 13.8, 5, 3.4, { rake: 0.9 }], ['f', 60, 14.8, 5.4, 3.4, { rake: 1.2, to: [63] }], ['m', 65, 27, 'pole', { rake: 2.4, yards: [21, 2.6] }], ['m', 22.6, 19.4, 'pole', { rake: 1.6, yards: [15, 2] }], ['l', [31.2], 0, 1.2], ['o', [57], 0.78, 7.5, 0.6], ['v', [51.4, 37.4], 0.36, 0.4]],
    guns: [['ru130_50t', [82, 75.4, 17], 0, [0.2, 0.2, 0.2]], ['ru533tr', [26.8, 35.6, 54.2], 0, 0.05], ['ru76_55', 20.8, 0, 0.1], ['ru37s', [40, 48.4], 0.36], ['ru37s', 63.4, 0.62], ['ru127t', [69], 0.68], ['bmb', 9, 0.5], ['rurail', 3, 0.4]],
  },
  {
    id: 'storozhevoy', name: 'Stoyky', cls: 'Storozhevoy class, Project 7U', nation: 'USSR', type: 'DD', year: 1941, dim: [112.8, 10.2, 4], t: [2192, 2404], kts: 36, power: '54,000 shp, 2 shafts', crew: 271, range: '1,380 nm at 20 kts',
    blurb: 'The Gnevny type with its machinery split into two units, a lesson learned when a sister was sunk by one mine off Spain. Stoyky brought out the garrison of Hanko and shelled the Germans round Leningrad.',
    hull: { z: [0, 2.4, 69, 2.5, 73, 4.7, 88, 5, 100, 5.5], rake: 2.4, bow: 'raked', stern: 'cruiser', ports: 2, bilge: 0.6 },
    parts: [['h', 19, 29.6, 0.52, 2.6], ['h', 37.6, 48, 0.44, 2.4], ['h', 49, 51, 0.4, 2.3], ['h', 57.6, 68.6, 0.46, 2.5], ['h', 70.6, 82.6, 0.56, 2.4, { r: 1 }], ['b', 70.8, 78, 0.62, 'it', 2, { top: 11.2, r: 1 }], ['g', 'kdp', 73, 0, 0.7], ['f', 44, 10.8, 4.6, 2.7, { rake: 1, cap: 'slant' }], ['f', 64.4, 11.4, 4.8, 2.8, { rake: 1, cap: 'slant' }], ['m', 69.6, 26.6, 'pole', { rake: 3, yards: [21, 2.4] }], ['m', 47, 17.6, 'pole', { rake: 1.2, yards: [15, 1.8] }], ['l', [59.4], 0, 1.8], ['o', [66], 0.76, 7, 0.5], ['v', [57, 40], 0.36, 0.35]],
    guns: [['ru130_50', [86.2, 80.6, 21.2, 15.4], 0, 0.05], ['ru533tr', [34, 54.6], 0, 0.05], ['ru76_55', 27, 0, 0.1], ['ru37s', [38.4, 50], 0.24], ['ru37s', 72, 0.76], ['ru127t', 76.4, 0.56], ['bmb', 9, 0.5], ['rurail', 3, 0.4]],
  },
  {
    id: 'ognevoy', name: 'Ognevoy', cls: 'Ognevoy class, Project 30', nation: 'USSR', type: 'DD', year: 1945, dim: [117, 11, 4.2], t: [2240, 2950], kts: 37, power: '54,000 shp, 2 shafts', crew: 250,
    blurb: 'Two twin turrets in place of open single mounts, on a hull begun before the war and mostly finished after it. Ognevoy was the only one to join the fleet before the fighting stopped in Europe.',
    hull: { z: [0, 2.9, 64.6, 3, 68, 5, 88, 5.6, 100, 6.4], rake: 2.4, bow: 'raked', stern: 'cruiser', ports: 2, bilge: 0.7 },
    parts: [['h', 21.4, 31.8, 0.56, 2.7], ['h', 40, 45.6, 0.46, 2.6], ['h', 46.6, 49.4, 0.4, 2.4], ['h', 57, 66, 0.46, 2.8], ['h', 68.6, 81, 0.56, 2.6], ['b', 69, 80.6, 0.6, 'it', 2, { top: 11.6, r: 1 }], ['g', 'kdp', 72.2, 0, 0.7], ['g', 'cylhead', 30.2, 0, 0.6], ['f', 42.4, 11, 4.6, 2.8, { rake: 0.9, cap: 'slant' }], ['f', 63.6, 11.2, 4.8, 2.9, { rake: 0.9, cap: 'slant' }], ['m', 67.8, 20.6, 'pole', { rake: 1.2, yards: [17, 2] }], ['g', 't291', 66.8, 0, 20.8], ['l', [48.6], 0, 1.6], ['o', [66.4], 0.8, 7, 0.6], ['v', [51, 58.4], 0.36, 0.35]],
    guns: [['ru130_50t', [84, 18], 0, [0.2, 0.2]], ['ru85_52t', 25.6, 0, 0.1], ['ru533tr', [36, 54], 0, 0.05], ['ru37s', [47.4, 57.8], 0.26], ['ru37s', 75, 0.8], ['ru127t', 69.6, 0.7], ['bmb', 8, 0.5], ['rurail', 3, 0.4]],
  },
  {
    id: 'uragan', name: 'Metel', cls: 'Uragan class, Project 2', nation: 'USSR', type: 'PG', role: 'Guard ship', year: 1934, dim: [71.5, 7.4, 2.6], t: [450, 619], kts: 23, power: '6,300 shp, 2 shafts', crew: 108,
    blurb: 'The first warships the Soviet Union designed and built for itself, named after storms and known to their crews as the bad weather flotilla. Metel landed troops on the Korean coast in August 1945.',
    hull: { z: [0, 2.3, 52, 2.3, 57, 3.9, 100, 4.2], rake: 1.2, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.3 },
    parts: [['h', 30.4, 34.4, 0.4, 2.8], ['h', 36.8, 41, 0.42, 1.6], ['h', 58, 66, 0.44, 1.5], ['h', 67, 76.4, 0.6, 2.4, { r: 1 }], ['b', 66.6, 77.4, 0.7, 'late', 1, { top: 8 }], ['g', 'jprange3', 71.4, 0, 0.7], ['f', 39, 7.9, 2.4, 2, { rake: 0.3 }], ['f', 59.6, 8.8, 2.4, 2, { rake: 0.2 }], ['m', 68.8, 20.4, 'pole', { rake: 1, yards: [15, 1.8] }], ['l', [32.4, 67.4], 0, 0.9], ['o', [62.4], 0.76, 5.5, 0.4], ['v', [36, 57], 0.36, 0.3]],
    guns: [['ru102_60', [83.4, 21.6], 0], ['ru450tr', 47, 0, 0.05], ['ru45_46', [54, 28.4], 0], ['ru45_46', 64.6, 0.5], ['ru127t', 75.4, 0.5], ['minekb', 10, 0.55], ['rurail', 3, 0.4]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'yastreb', name: 'Yastreb', cls: 'Yastreb class, Project 29', nation: 'USSR', type: 'PG', role: 'Guard ship', year: 1945, dim: [85, 8.3, 3], t: [906, 1059], kts: 31, power: '23,000 shp, 2 shafts', crew: 148,
    blurb: 'Small fast escorts of 1940, almost torpedo boats, delayed for years by the siege of Leningrad. Yastreb herself was towed away unfinished and joined the fleet only in 1945.',
    hull: { z: [0, 2, 62.4, 2.1, 65.4, 3.8, 100, 4.3], rake: 1.4, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.5 },
    parts: [['h', 26.6, 30.6, 0.46, 3], ['h', 32.6, 48.6, 0.46, 2.4], ['h', 59, 77, 0.5, 3], ['b', 67, 74.6, 0.6, 'it', 1, { top: 9.6, r: 1 }], ['g', 'cylhead', 69.6, 0, 0.6], ['f', 40.2, 9.2, 3, 2.2, { rake: 0.6, cap: 'slant' }], ['f', 60.2, 10.2, 3, 2.2, { rake: 0.6, cap: 'slant' }], ['m', 63.4, 20.6, 'tripod', { legs: 1.4, rake: 0.6, yards: [15.6, 2] }], ['g', 't291', 62.8, 0, 16.4], ['m', 29, 11.8, 'pole', { rake: 0.4 }], ['l', [65.4], 0, 0.9], ['o', [62], 0.8, 6, 0.5], ['v', [36, 58], 0.36, 0.3]],
    guns: [['ru100_56', [86.6, 20.6, 14.4], 0], ['ru450tr', 53.6, 0, 0.05], ['ru37s', [34, 47.4], 0], ['ru37s', 75.6, 0.56], ['ru127t', [44, 72], 0.5], ['bmb', 7.4, 0.5], ['rurail', 3, 0.4]],
  },
  {
    id: 'polukhin', name: 'Vladimir Polukhin', cls: 'Polukhin class, Project 59', nation: 'USSR', type: 'PG', role: 'Fleet minesweeper', year: 1943, dim: [76, 8, 2.4], t: [700, 879], kts: 24, power: '8,000 shp, 2 shafts', crew: 120,
    blurb: 'Turbine-driven fleet sweepers with the guns of an escort. Vladimir Polukhin was finished inside besieged Leningrad and spent her war shelling the shore as often as sweeping.',
    hull: { z: [0, 2.1, 54, 2.1, 56, 4, 100, 4.4], rake: 1.4, bow: 'raked', stern: 'cruiser', ports: 1 },
    parts: [['h', 25.4, 34.6, 0.5, 2.8], ['h', 37, 47, 0.46, 1.6], ['h', 37, 40.6, 0.36, 2], ['h', 51.6, 60.6, 0.5, 2.6], ['h', 60.4, 74, 0.56, 1.8], ['b', 63, 73, 0.62, 'late', 1, { top: 9.6 }], ['g', 'jprange3', 65.4, 0, 0.6], ['f', 42.6, 8.3, 3, 2.2, { rake: 0.4 }], ['f', 57.6, 9.4, 3, 2.2, { rake: 0.4 }], ['m', 61.4, 13.6, 'tripod', { legs: 1, yards: [11.4, 2] }], ['l', [54], 0, 0.6], ['o', [48.6], 0.78, 5.5, 0.5], ['k', 2.6, 0.4, 3.6, 4, 0.4], ['v', [35.6, 55], 0.36, 0.3]],
    guns: [['ru100_56', [82.6, 20.8], 0, [0.05, 0.1]], ['ru37s', [30.4, 38.6], 0], ['ru37s', 77, 0, 1.4], ['us20', 71, 0.5], ['bmb', 13, 0.5], ['minekb', 8, 0.5], ['rurail', 3.6, 0]], labels: { mine: 'Mine rails' },
  },
];
