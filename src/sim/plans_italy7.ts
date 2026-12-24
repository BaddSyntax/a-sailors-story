import type { Plan } from './shipplan.ts';

/** Italian scouts and destroyers of the First World War. */
export const PLANS_ITALY7: Plan[] = [
  {
    id: 'quarto', name: 'Quarto', cls: 'Quarto', nation: 'Italy', type: 'CL', role: 'Scout cruiser', year: 1913, dim: [131.6, 12.8, 4.1], t: [3271, 3442], kts: 28, power: '25,000 shp, 4 shafts', crew: 247, range: '2,300 nm at 15 kts', arm: [0, 38, 100],
    blurb: 'So shallow that Austrian torpedoes ran under her, which her captains took for luck. She fought in the Strait of Otranto, wore out several rebuilds and was still making near 28 knots after twenty years.',
    hull: { z: [0, 4.7, 29.9, 4.3, 67.3, 4.3, 69.2, 6.5, 100, 6.9], rake: 0, bow: 'plumb', stern: 'round', sd: 0.36, ports: 2, plank: true },
    parts: [['h', 20.7, 68.8, 0.42, 2.9, { deck: 1 }], ['h', 12.9, 20.7, 0.7, 3.4, { deck: 1 }], ['h', 21.5, 23.3, 0.3, 3], ['l', [22.3], 0, 1], ['m', 23.7, 46.1, 'pole', { yards: [32, 2], gaff: 1 }], ['f', 44.1, 14.1, 3.4, 3.2, { cap: 'flat' }], ['f', 54.4, 14.1, 3.4, 3.2, { cap: 'flat' }], ['f', 64.5, 14.1, 3.4, 3.2, { cap: 'flat' }], ['m', 70.4, 47.7, 'pole', { yards: [34.9, 5], at: 17.3, r: 0.7 }], ['b', 71.9, 77, 0.52, 'open', 1, { top: 13.3 }], ['g', 'brrange9', 74.5, 0, 0.4], ['o', [35, 48.7, 58.5], 0.5, 9, 0.2], ['v', [39.1, 49.7, 60], 0.28, 0.8]],
    guns: [['it120_50', [79.4, 17.2], 0.4, 0.1], ['it120_50', 28, 0.8, 0.1], ['it76_50', [46.5, 54.9, 63.5], 0.84, 0.05], ['uk18t', 82.1, 0.6]],
  },
  {
    id: 'marsala', name: 'Marsala', cls: 'Nino Bixio class', nation: 'Italy', type: 'CL', role: 'Scout cruiser', year: 1914, dim: [140.3, 13, 4.1], t: [3575, 4141], kts: 27.7, power: '22,500 shp, 3 shafts', crew: 296, range: '1,400 nm at 13 kts', arm: [0, 38, 100],
    blurb: 'Four raked funnels and the guns of Quarto spread along the centre line, but machinery that never ran well. Marsala fought in the Strait of Otranto in May 1917 beside Dartmouth and Bristol, and was scrapped young.',
    hull: { z: [0, 5.4, 17.2, 5.1, 71.5, 5.1, 88.3, 6.9, 99.8, 7.2], rake: 0.4, bow: 'plumb', stern: 'round', sd: 0.38, ports: 2, plank: true },
    parts: [['h', 19.2, 36.3, 0.5, 2.4, { deck: 1 }], ['h', 43.3, 51.9, 0.46, 2.4, { deck: 1 }], ['h', 59, 73.6, 0.5, 2.4, { deck: 1 }], ['h', 73.6, 81.5, 0.6, 2.2, { deck: 1 }], ['h', 28, 29.5, 0.3, 3], ['m', 29.5, 42.8, 'pole', { rake: 3.4, yards: [23.7, 4, 39.6, 2] }], ['f', 32.2, 14.4, 2.6, 2.4, { rake: 1.2, cap: 'flat' }], ['f', 48.1, 14.4, 2.6, 2.4, { rake: 1.2, cap: 'flat' }], ['f', 64.1, 14.6, 2.6, 2.4, { rake: 1.2, cap: 'flat' }], ['f', 72.1, 14.6, 2.6, 2.4, { rake: 1.2, cap: 'flat' }], ['m', 74.9, 45.4, 'pole', { rake: 2.6, yards: [25.3, 5, 41.8, 2] }], ['b', 76.4, 81.2, 0.5, 'open', 1, { top: 11.8 }], ['g', 'brrange9', 78.9, 0, 0.4], ['o', [68.4, 23.4], 0.72, 8, 0.4], ['v', [45, 50.6, 66.9], 0.24, 0.5]],
    guns: [['it120_50', [83.9, 54.8, 40.2, 26.2, 17.6], 0, 0.1], ['it120_50', 61.1, 0.82, 0.1], ['it76_50', [69, 21.3], 0.82, 0.05], ['it76_50', 9.8, 0.4, 0.05], ['uk18t', 86.2, 0.5]],
  },
  {
    id: 'libia', name: 'Libia', cls: 'Libia', nation: 'Italy', type: 'CL', role: 'Protected cruiser', year: 1913, dim: [111.8, 14.5, 5.5], t: [3760, 4466], kts: 22.9, power: '11,530 ihp, 2 shafts, triple expansion', crew: 314, range: '3,150 nm at 10 kts', arm: [0, 100, 100],
    blurb: 'Ordered by Turkey as Drama, a sister in plan to Hamidiye, and seized on the slip when Italy attacked Tripoli in 1911. She sailed round the world in 1921 and looked after Italian interests in China.',
    hull: { z: [0, 5.2, 50, 5, 100, 5.2], rake: -0.6, form: 'cr', bow: 'plumb', stern: 'round', ports: 2, plank: true, sd: 0.36 },
    parts: [['h', 44, 71.4, 0.44, 2.3, { deck: 1 }], ['h', 24.8, 28.4, 0.5, 2.8, { deck: 1 }], ['h', 26.2, 28.6, 0.3, 2], ['h', 52, 69.6, 0.3, 0.8], ['f', 50, 17.4, 3.1, 3, { cap: 'band', base: 2.3 }], ['f', 58.1, 17.4, 3.1, 3, { cap: 'band', base: 2.3 }], ['f', 66, 17.4, 3.1, 3, { cap: 'band', base: 2.3 }], ['m', 32.3, 32, 'pole', { yards: [21, 4.6, 26, 1.6], gaff: 1 }], ['m', 74.8, 32, 'pole', { yards: [20.6, 4.6, 25.8, 1.4] }], ['b', 75.6, 79.8, 0.6, 'open', 1, { top: 12.4 }], ['g', 'brrange9', 78, 0, 0.3], ['o', [45.6, 53, 62], 0.76, 9, 2], ['v', [47, 54.4, 62.4, 71], 0.24, 0.8]],
    guns: [['de15_45', [83, 21.6], 0, 0.1], ['it120_50', [73.1, 58.6, 44, 31], 0.8, 0.1], ['us57_45', [78, 67, 51, 38, 12], 0.72, 0.1], ['us57_45', 90, 0.4, 0.1], ['uk18t', 86, 0.5]],
  },
  {
    id: 'pepe', name: 'Guglielmo Pepe', cls: 'Poerio class', nation: 'Italy', type: 'DD', role: 'Flotilla leader', year: 1916, dim: [85, 8, 2.9], t: [1028, 1216], kts: 31.5, power: '20,000 shp, 2 shafts', crew: 129, range: '2,100 nm at 13 kts',
    blurb: 'Fast little scouts with six 4-inch guns for the raids and chases of the Adriatic. Pepe and Poerio were handed to the Nationalist side in the Spanish war and served there as Teruel and Huesca.',
    hull: { z: [0, 2.9, 65.2, 2.9, 72.8, 3, 82.6, 4.6, 100, 4.8], rake: 0.6, form: 'dd', bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['m', 25, 11.9, 'pole', { gaff: 1 }], ['h', 44.6, 65.2, 0.4, 0.5], ['h', 56.5, 65.7, 0.5, 2.6], ['f', 51.6, 10.4, 2.8, 2.6, { cap: 'flat' }], ['f', 63, 10.8, 3, 2.6, { cap: 'flat' }], ['h', 65.9, 71.7, 0.86, 2.2, { deck: 1 }], ['b', 68, 71.7, 0.6, 'open', 1, { top: 9.9 }], ['g', 'brrange9', 69.3, 0, 0.3], ['m', 66.7, 23.8, 'pole', { yards: [16.6, 2.4] }], ['o', [53.9], 0.74, 7, 0.4], ['v', [55.4], 0.26, 0.4], ['l', [22.6], 0, 1]],
    guns: [['it102_45', [79.6, 20.7, 16.1], 0, 0.1], ['it102_45', 74.6, 0.6, 0.1], ['it102_45', 39.1, 0, 0.1], ['it450t', [33.3, 46.3], 0.7, 0.1]],
  },
  {
    id: 'nibbio', name: 'Nibbio', cls: 'Aquila class', nation: 'Italy', type: 'DD', role: 'Flotilla leader', year: 1918, dim: [94.7, 9.5, 3.6], t: [1594, 1760], kts: 37, power: '40,000 shp, 2 shafts', crew: 146, range: '1,700 nm at 15 kts',
    blurb: 'Ordered by Romania and taken over by Italy in 1915, four scouts with six-inch guns and the speed of a racing boat. She fought off Durazzo and Lissa, and served Romania from 1920 as Marasesti for more than forty years.',
    hull: { z: [0, 2.2, 39.4, 2.7, 70.5, 3.3, 72.7, 5.6, 100, 5.7], rake: 0.2, form: 'dd', bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 17.4, 25.9, 0.42, 2.6, { deck: 1 }], ['h', 27.4, 29.6, 0.3, 3], ['g', 'brrange9', 28.5, 0, 0.3], ['m', 31.7, 20.3, 'pole', { rake: 1.8, gaff: 1 }], ['h', 40.1, 47.4, 0.46, 2], ['h', 61.5, 70.5, 0.4, 2], ['f', 44.8, 9.2, 2.6, 2.4, { cap: 'flat', rake: 0.2, base: 2 }], ['f', 57, 9.7, 2.6, 2.4, { cap: 'flat', rake: 0.4 }], ['f', 69, 10.1, 2.9, 2.5, { cap: 'flat', base: 2 }], ['m', 74.4, 29.7, 'pole', { rake: 2, at: 19, r: 0.5, yards: [21.6, 2.4] }], ['b', 75.9, 80.2, 0.6, 'open', 1, { top: 10.3 }], ['g', 'brrange9', 77, 0, 0.4], ['o', [52.3, 65.2], 0.72, 7, 0.4], ['v', [49.5, 59.4], 0.26, 0.4]],
    guns: [['uk6_40', 84, 0.36, 0.1], ['uk6_40', 21.2, 0, 0.1], ['it76_50', [64.1, 40.1], 0.8, 0.05], ['it450t', [34.1], 0.72, 0.1]],
  },
  {
    id: 'artigliere', name: 'Artigliere', cls: 'Soldato class', nation: 'Italy', type: 'DD', role: 'Destroyer', year: 1910, dim: [65, 6.1, 2.1], t: [395, 412], kts: 28.5, power: '6,000 ihp, 2 shafts, triple expansion', crew: 55, range: '1,500 nm at 12 kts',
    blurb: 'Named after the soldiers of the line, ten small destroyers built by Ansaldo. On 29 September 1911 Artigliere and Corazziere opened the war with Turkey by sinking torpedo boats off Preveza, before most Italians knew of it.',
    hull: { z: [0.4, 2, 42.5, 2, 73.1, 2.3, 75.2, 3.4, 82.1, 3.4, 82.9, 2.8, 100, 3.2], rake: 0.4, form: 'dd', bow: 'plumb', stern: 'round', sd: 0.44, ports: 1 },
    parts: [['h', 48.2, 69.9, 0.4, 0.6], ['h', 54.7, 58.1, 0.5, 2.6], ['f', 51.2, 6.4, 1.7, 1.5, { rake: 0.4 }], ['f', 62.1, 6.4, 1.7, 1.5, { rake: 0.4 }], ['f', 67.4, 6.4, 1.7, 1.5, { rake: 0.4 }], ['m', 38.3, 20.9, 'pole', { rake: 2.6, gaff: 1 }], ['m', 75.6, 15.6, 'pole', { rake: 1.2, yards: [10.4, 1.8] }], ['b', 77.9, 82.5, 0.6, 'fly', 1, { top: 5.8 }], ['o', [44.6], 0.6, 5, 0.3], ['v', [43.6, 73.1], 0.24, 0.4], ['l', [19.2], 0, 0.8]],
    guns: [['it76_50', 85.3, 0, 0.1], ['it76_50', [72, 13.5], 0, 0.1], ['it76_50', 59.2, 0.68, 0.05], ['uk18s', [27.8, 7.8], 0, 0.1]],
  },
  {
    id: 'nullo', name: 'Francesco Nullo', cls: 'Rosolino Pilo class', nation: 'Italy', type: 'DD', role: 'Destroyer', year: 1916, dim: [73, 7.3, 2.5], t: [770, 850], kts: 30, power: '16,000 shp, 2 shafts', crew: 74, range: '1,200 nm at 12 kts',
    blurb: 'Eight more three-pipers, named after Garibaldi\'s men. Nullo went to Fiume in 1919 with D\'Annunzio and became a torpedo boat in 1929; as Fratelli Cairoli she was lost on a mine off Libya in December 1940.',
    hull: { z: [0, 2.5, 36.6, 2.4, 73.2, 2.4, 75.7, 4.3, 100, 4.6], rake: 0.2, form: 'dd', bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['m', 20.6, 13.1, 'pole', { rake: 1, gaff: 1 }], ['l', [24.3], 0, 1], ['f', 47.6, 9.2, 2.1, 2, { cap: 'flat', rake: 0.8 }], ['f', 60.5, 9.2, 2.5, 2, { cap: 'flat', rake: 0.8 }], ['f', 71.7, 9.3, 2.1, 2, { cap: 'flat', rake: 0.6 }], ['m', 75.1, 20.6, 'pole', { rake: 1.6, yards: [11.9, 3, 20.1, 1.2] }], ['b', 76.3, 79.5, 0.6, 'open', 1, { top: 8.3 }], ['g', 'brrange9', 77.2, 0, 0.3], ['o', [41.9], 0.7, 6, 0.4], ['v', [52.4, 63.4, 67.2], 0.24, 0.5]],
    guns: [['it76_50', [84.6, 15.4, 8.9], 0, 0.1], ['it76_50', 65.5, 0.72, 0.05], ['it450t', [29.2, 54.1], 0, 0.1], ['dcrail', 2.7, 0.4]],
  },
  {
    id: 'lamasa', name: 'Giuseppe La Masa', cls: 'La Masa class', nation: 'Italy', type: 'DD', role: 'Destroyer', year: 1918, dim: [73.5, 7.3, 2.8], t: [785, 851], kts: 30, power: '15,500 shp, 2 shafts', crew: 78, range: '2,200 nm at 12 kts',
    blurb: 'A stronger Pilo, with 4-inch guns along the centre line. Eight were built for the last years of the war in the Adriatic, and as torpedo boats their tall funnels were still escorting convoys to Africa in 1943.',
    hull: { z: [0, 1.9, 43, 1.9, 71.4, 1.9, 74.1, 4.3, 99.3, 4.9], rake: 0.3, form: 'dd', bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['m', 23.5, 13.2, 'pole', { rake: 1, gaff: 1 }], ['l', [21.1], 0, 1], ['f', 45, 8.8, 2, 1.9, { cap: 'flat', rake: 0.8 }], ['f', 57.6, 8.9, 2.5, 2, { cap: 'flat', rake: 0.8 }], ['f', 70.3, 8.9, 2, 1.9, { cap: 'flat', rake: 0.6 }], ['h', 60.3, 68.1, 0.4, 1.6], ['m', 74.1, 23, 'pole', { rake: 2, at: 13.9, r: 0.5, yards: [12.3, 3, 20.8, 1.2] }], ['b', 75.2, 81.4, 0.6, 'open', 1, { top: 8.5 }], ['g', 'brrange9', 76.9, 0, 0.3], ['o', [62.3], 0.7, 6, 0.6], ['v', [50.1, 54.5], 0.26, 0.6]],
    guns: [['it102_45', [85.6, 34.6, 14.4], 0, 0.1], ['it76_50', 25.9, 0, 0.1], ['it450t', [50.8, 40.8], 0.76, 0.1], ['dcrail', 4.2, 0.4]],
  },
  {
    id: 'curtatone', name: 'Curtatone', cls: 'Curtatone class', nation: 'Italy', type: 'DD', role: 'Destroyer', year: 1923, dim: [84.7, 8, 3], t: [967, 1214], kts: 32, power: '22,000 shp, 2 shafts', crew: 117, range: '2,200 nm at 15 kts',
    blurb: 'The first Italian destroyers with twin guns and triple torpedo tubes. Curtatone struck Greek mines off Piraeus in May 1941 and sank; her sisters Castelfidardo and Calatafimi were later taken by the Germans.',
    hull: { z: [0, 2.9, 58, 3.2, 65.2, 3.5, 67.8, 5.3, 100, 5.5], rake: 0.2, form: 'dd', bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['m', 19.5, 16.4, 'pole', { rake: 1, yards: [14.2, 1], gaff: 1 }], ['h', 30.2, 33.3, 0.36, 2.4, { deck: 1 }], ['l', [31.7], 0, 0.5], ['h', 44.9, 52.1, 0.4, 1.2], ['f', 47.7, 10.4, 2.9, 2.6, { cap: 'flat' }], ['h', 58.2, 65.6, 0.44, 1.8], ['f', 63.1, 10.4, 3, 2.6, { cap: 'flat' }], ['m', 68.1, 22.9, 'pole', { rake: 1.2, yards: [13.5, 3, 20.9, 1.2] }], ['h', 68.9, 74.4, 0.6, 2, { deck: 1 }], ['b', 69.4, 74.4, 0.5, 'open', 1, { top: 10.2 }], ['g', 'brrange9', 70.5, 0, 0.4], ['o', [55.8], 0.7, 6, 0.4], ['v', [53.6], 0.26, 0.4]],
    guns: [['it102_45t', [79, 11.6], 0, 0.1], ['it76_50', 18.2, 0.7, 0.05], ['ru450tr', [24.7, 38.3], 0, 0.1], ['dcrail', 3.3, 0.4]],
  },
];
