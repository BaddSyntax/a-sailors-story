import type { Plan } from './shipplan.ts';

/** Italy: armoured, protected and torpedo cruisers, 1885 to 1901. */
export const PLANS_ITALY6: Plan[] = [
  {
    id: 'calberto', name: 'Carlo Alberto', cls: 'Vettor Pisani class', nation: 'Italy', type: 'CA', role: 'Armoured cruiser', year: 1898, paint: 'victorian', dim: [105.7, 18, 7.2], t: [6397, 7057], kts: 19.1, power: '13,219 ihp, 2 shafts, triple expansion', crew: 504, range: '5,400 nm at 10 kts', arm: [150, 38, 50],
    blurb: 'In the summer of 1902 she carried Guglielmo Marconi and his apparatus from Naples to Kronstadt and across the Atlantic, picking up signals from Cornwall all the way. She had no guns heavier than six inches, and ended as a troopship.',
    hull: { z: [0, 5.3, 24.5, 5.1, 24.5, 4.7, 71.3, 4.8, 71.3, 7, 100, 7.4], rake: -2, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 22.1, 28.2, 0.56, 2.9], ['h', 28.2, 71.1, 0.56, 2.6, { deck: 1 }], ['f', 34.7, 18, 3.4, 3.4, { cap: 'flat', base: 1.6 }], ['f', 62.1, 18.2, 3.4, 3.4, { cap: 'flat', base: 1.6 }], ['m', 23.1, 45.9, 'fight', { at: 23.3, r: 1.1, yards: [22.4, 6.4, 29, 4.4, 34.7, 2.8], gaff: 1 }], ['h', 72.1, 75, 0.34, 2.9], ['m', 70.9, 46.3, 'fight', { at: 24.1, r: 1.1, yards: [22.4, 6.4, 30.2, 4.2, 35.7, 2.4] }], ['b', 74.6, 78.9, 0.5, 'fly', 1, { top: 12.8 }], ['o', [11.6], 0.7, 7, 1.4], ['o', [38.2, 49, 59.2], 0.62, 9, 0.8], ['v', [31.7, 40.2, 53.5, 57.6, 67.8], 0.26, 0.6]],
    guns: [['uk6_40c', [64.6, 54, 43.4, 32.1], 0, -1.4], ['uk6_40', [68.8, 27.2], 0.84, 0.1], ['jp120_40', [59, 37.4], 0.84, 0.1], ['jp120_40', [89.5, 6.7], 0, 0.1], ['us57_45', [83.8, 50.1, 43.9, 13.3], 0.7, 0.1], ['uk18t', [77.6, 46], 0.6]],
  },
  {
    id: 'gfgaribaldi', name: 'Giuseppe Garibaldi (1901)', cls: 'Garibaldi class', nation: 'Italy', type: 'CA', role: 'Armoured cruiser', batch: ['argaribaldi', 'Italian ships', 'One 10-inch gun forward and a pair of 8-inch aft, fourteen 6-inch at the side.'], year: 1915, dim: [111.8, 18.2, 7.1], t: [7234, 7972], kts: 19.7, power: '14,713 ihp, 2 shafts, triple expansion', crew: 510, range: '4,400 nm at 10 kts', arm: [122, 38, 122],
    blurb: 'Italy sold five ships of this design before she kept one for herself. Garibaldi sank two Turkish ships at Beirut in 1912 and was torpedoed by the Austrian U 4 off Ragusa on 18 July 1915.',
    hull: { z: [0, 5.5, 25.8, 5.3, 72.2, 5.3, 98.1, 6.1], rake: -2, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 29.3, 69.7, 0.62, 1, { deck: 1 }], ['h', 29.3, 33, 0.5, 1.8], ['h', 65.4, 69.9, 0.5, 2], ['f', 34.3, 19.6, 4, 3.8, { cap: 'band', base: 1.8 }], ['f', 60.8, 19.6, 4, 3.8, { cap: 'band', base: 1.8 }], ['m', 49.7, 40.8, 'fight', { at: 16.9, r: 1.1, yards: [21.7, 7, 31.3, 3.2, 37.9, 2], gaff: 1 }], ['b', 66.8, 69.9, 0.5, 'open', 1, { top: 14.6 }], ['h', 29.9, 32, 0.24, 2], ['o', [39.2, 55.1], 0.52, 9, 1.8], ['o', [45.4], 0.5, 8, 2], ['v', [30.7, 37.5, 41.2, 53.6, 57.7], 0.22, 0.6]],
    guns: [['it254_40', 74, 0, 0.4], ['it203_45t', 25.4, 0, 0.4], ['uk6_40c', [68.5, 59, 50.7, 39.7, 30.3], 0, -1], ['uk6_40', [62.7, 36.5], 0.8, 0.1], ['it76_50', [56.7, 49.5, 43.3], 0.84, 0.1], ['it76_50', [86.6, 11.3], 0.4, 0.1], ['uk47mm', [94.8, 5.2], 0.4, 0.1], ['uk18t', [63.9, 37.1], 0.6]],
  },
  {
    id: 'marcopolo', name: 'Marco Polo', cls: 'Marco Polo', nation: 'Italy', type: 'CA', role: 'Armoured cruiser', year: 1898, paint: 'victorian', dim: [106.1, 14.7, 5.9], t: [4511, 4820], kts: 17.8, power: '10,663 ihp, 2 shafts, triple expansion', crew: 402, range: '5,800 nm at 10 kts', arm: [100, 25, 50],
    blurb: 'Italy\'s first armoured cruiser was the Etna drawing with a thin belt added, too slow and too lightly armed to be worth it. She spent years on the China station and carried troops in the Great War.',
    hull: { z: [0, 5, 28.9, 5, 28.9, 4.1, 71.7, 4.2, 71.7, 5.5, 99.4, 5.5], rake: -1.2, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 33, 67, 0.42, 1.4, { deck: 1 }], ['h', 37.5, 39.8, 0.46, 3], ['f', 47.3, 15, 3.4, 3.4, { cap: 'band' }], ['f', 60.6, 15, 3.4, 3.4, { cap: 'band' }], ['m', 26.2, 30.4, 'fight', { at: 11.7, r: 1.3, yards: [17.8, 3], gaff: 1 }], ['m', 72.6, 30, 'fight', { at: 11.5, r: 1.3, yards: [17.4, 3.4], gaff: 1 }], ['b', 73.6, 77.3, 0.6, 'fly', 1, { top: 10.4 }], ['o', [18.4, 64.5], 0.74, 9, 1], ['o', [41.7, 53.4], 0.7, 9, 1.4], ['v', [33.6, 51.1, 56.3, 82.1], 0.3, 0.6]],
    guns: [['uk6_40', [85.2, 10.1], 0, 0.1], ['uk6_40', 74, 0.72, 0.1], ['uk6_40', 28.3, 0.84, 0.1], ['jp120_40', [67.6, 60.2, 52, 44.7, 36.9], 0.86, 0.1], ['us57_45', [90.3, 79.6, 22.3, 4.9], 0.6, 0.1], ['uk18t', [67, 41.7], 0.6]],
  },
  {
    id: 'stromboli', name: 'Stromboli', cls: 'Etna class', nation: 'Italy', type: 'CL', role: 'Protected cruiser', year: 1889, paint: 'victorian', dim: [91.4, 13.2, 5.8], t: [3373, 3737], kts: 17, power: '6,252 ihp, 2 shafts, compound', crew: 308, range: '3,500 nm at 10 kts', arm: [0, 38, 25],
    blurb: 'Four sisters that Italy copied from the Armstrong cruiser Giovanni Bausan, with a ten-inch gun at each end of a small fast hull. Etna lived longest, as a headquarters ship at Taranto in the Great War.',
    hull: { z: [0, 3.6, 18.6, 3.8, 19, 4.4, 79.4, 4.1, 79.8, 3.7, 100, 3.4], rake: -0.8, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 29.2, 39.2, 0.5, 2], ['h', 39.2, 69.6, 0.4, 1.2, { deck: 1 }], ['b', 75.3, 79.2, 0.6, 'fly', 1, { top: 9.9 }], ['f', 41.2, 12.7, 3.3, 3.2, { cap: 'flat' }], ['f', 55.1, 12.6, 3.3, 3.2, { cap: 'flat' }], ['m', 32.2, 29.6, 'fight', { at: 18.7, r: 1.3, yards: [15.4, 3.4], gaff: 1 }], ['m', 73.9, 28.7, 'fight', { at: 17.7, r: 1.3, yards: [14.4, 3.6], gaff: 1 }], ['o', [49, 63.7], 0.72, 9, 1.4], ['o', [34.3], 0.72, 8, 1.4], ['v', [46.1, 51, 60.8], 0.3, 0.5]],
    guns: [['uk10_32', [84.3, 24.1], 0, 0.1], ['uk6_26', [70, 55.7, 41.8], 0.86, 0.05], ['us57_45', [63.7, 49, 30.4], 0.8, 0.1], ['uk47mm', [93.1, 9.8], 0.5, 0.1], ['uk14t', 65.7, 0.5], ['uk14t', 91.2, 0.28]],
  },
  {
    id: 'bausan', name: 'Giovanni Bausan', cls: 'Giovanni Bausan', nation: 'Italy', type: 'CL', role: 'Protected cruiser', year: 1885, paint: 'victorian', dim: [89.3, 12.8, 6], t: [3079, 3277], kts: 17.4, power: '6,470 ihp, 2 shafts, compound', crew: 295, range: '5,000 nm at 10 kts', arm: [0, 38, 25],
    blurb: 'Armstrong\'s George Rendel gave the Italian navy its own Esmeralda, a steel cruiser with battleship guns that could run from anything able to sink her. In the Great War she made drinking water for the garrison of Tobruk.',
    hull: { z: [0, 3.7, 17, 3.7, 17.4, 4.4, 78, 4.4, 78.4, 3.7, 100, 3.6], rake: -0.8, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 24, 34, 0.5, 2], ['h', 34, 66, 0.4, 1.2, { deck: 1 }], ['b', 71.8, 75.8, 0.6, 'fly', 1, { top: 9.9 }], ['f', 42.4, 12.6, 3.1, 3, { cap: 'flat' }], ['f', 55, 12.6, 3.1, 3, { cap: 'flat' }], ['m', 26, 27.1, 'pole', { gaff: 1, yards: [16.4, 3.4] }], ['m', 70.4, 27.1, 'pole', { gaff: 1, yards: [15.4, 5.6, 20.3, 3.6] }], ['o', [36, 48.6, 61], 0.72, 8, 1.4], ['v', [38, 47, 59], 0.3, 0.5]],
    guns: [['uk10_32', [82, 13], 0, 0.1], ['uk6_26', [67, 50, 32], 0.86, 0.05], ['us57_45', [77, 24], 0.7, 0.1], ['uk47mm', [92, 5], 0.4, 0.1], ['uk14t', 60, 0.5], ['uk14t', 88, 0.28]],
  },
  {
    id: 'piemonte', name: 'Piemonte', cls: 'Piemonte', nation: 'Italy', type: 'CL', role: 'Protected cruiser', year: 1889, paint: 'white', dim: [97.8, 11.6, 4.9], t: [2443, 2597], kts: 22.3, power: '12,980 ihp, 2 shafts, triple expansion', crew: 310, range: '13,500 nm at 10 kts', arm: [0, 76, 114],
    blurb: 'The first warship in the world with nothing but quick-firing guns, and for a while the fastest cruiser afloat. In January 1912 she and two destroyers wiped out seven Turkish gunboats in the bay of Kunfuda.',
    hull: { z: [0, 5.2, 16.3, 5.2, 16.3, 4, 63.7, 4.1, 63.7, 4.5, 99.8, 4.8], rake: -0.6, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 31.9, 61.5, 0.36, 0.8, { deck: 1 }], ['f', 45.9, 13.6, 2.9, 2.8, { cap: 'flat' }], ['f', 59.1, 13.6, 2.9, 2.8, { cap: 'flat' }], ['m', 30.5, 29.7, 'fight', { at: 20.2, r: 1, yards: [16.5, 3] }], ['m', 70.8, 33, 'fight', { at: 21.6, r: 1, yards: [18.3, 3.6] }], ['b', 71.9, 75.8, 0.6, 'fly', 1, { top: 11.2 }], ['o', [20.9, 35.6, 50.1], 0.72, 8, 1.6], ['v', [40.7, 52.7, 64.8], 0.28, 0.5]],
    guns: [['uk6_40', [84, 11], 0, 0.1], ['uk6_40', [56.7, 28.1], 0.84, 0.05], ['jp120_40', [49.9, 42.9, 35.6], 0.86, 0.1], ['us57_45', [92.3, 65.9, 19.8], 0.7, 0.1], ['uk47mm', [97.8, 3.3], 0.4, 0.1], ['uk14t', 74.7, 0.6]],
  },
  {
    id: 'dogali', name: 'Dogali', cls: 'Dogali', nation: 'Italy', type: 'CL', role: 'Protected cruiser', year: 1887, paint: 'victorian', dim: [78, 11.3, 4.4], t: [2050, 2090], kts: 19.7, power: '7,179 ihp, 2 shafts, triple expansion', crew: 247, range: '4,000 nm at 10 kts', arm: [0, 50, 114],
    blurb: 'Laid down for Greece as Salamis and the first warship to go to sea with triple expansion engines. Uruguay bought her in 1908 and kept her as the pride of a very small navy.',
    hull: { z: [0, 4.3, 24.1, 4.7, 24.1, 3.5, 71, 3.9, 71, 4.7, 99, 4.3], rake: 0.6, form: 'cr', bow: 'plumb', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 49, 71.4, 0.4, 0.8, { deck: 1 }], ['f', 52.9, 15, 2.8, 2.8, { cap: 'band', base: 1 }], ['f', 67.4, 15, 2.8, 2.8, { cap: 'band', base: 1 }], ['m', 30.2, 26.7, 'fight', { at: 17.2, r: 0.8, yards: [16.6, 0.8], gaff: 1 }], ['b', 76.5, 80, 0.6, 'fly', 1, { top: 8.4 }], ['m', 75.5, 26.4, 'fight', { at: 17, r: 0.8, yards: [14.8, 5.4, 18.8, 3.4], gaff: 1 }], ['o', [31.2, 43.9, 60.2], 0.76, 8, 1], ['v', [45.9, 59.2, 72.4], 0.3, 0.5]],
    guns: [['uk6_26', 80.6, 0.6, 0.05], ['uk6_26', [51, 20.2], 0.8, 0.05], ['us57_45', [89.8, 62.2, 40.8, 12.2], 0.7, 0.1], ['uk47mm', [70.4, 28.6], 0.7, 0.1], ['uk14t', 61.2, 0.5], ['uk14t', 87.8, 0.28]],
  },
  {
    id: 'liguria', name: 'Liguria', cls: 'Umbria class', nation: 'Italy', type: 'CL', role: 'Protected cruiser', year: 1894, paint: 'white', dim: [84.8, 12, 4.9], t: [2245, 2689], kts: 18, power: '7,000 ihp, 2 shafts, triple expansion', crew: 278, range: '2,100 nm at 10 kts', arm: [0, 50, 50],
    blurb: 'One of six cruisers named after Italian regions that showed the flag from Chile to Japan. Under the Duke of the Abruzzi Liguria sailed round the world, and in 1911 she flew an observation balloon over Libya.',
    hull: { z: [0, 3.9, 24, 3.6, 24, 4.6, 79.8, 5, 79.8, 4.2, 100, 4.7], rake: -0.8, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 35.3, 41.8, 0.4, 1.6], ['h', 51.2, 72.9, 0.36, 1, { deck: 1 }], ['f', 55.2, 14.7, 2.9, 2.8, { cap: 'band', base: 1 }], ['f', 70.1, 14.9, 2.6, 2.6, { cap: 'band', base: 1 }], ['m', 33.1, 30.5, 'fight', { at: 19.4, r: 1.1, yards: [21.2, 4], gaff: 1 }], ['b', 77, 80, 0.6, 'fly', 1, { top: 10.4 }], ['m', 76.1, 31, 'fight', { at: 19.4, r: 1.1, yards: [21.4, 4.2], gaff: 1 }], ['l', [43.3], 0, 3.4], ['o', [5.9], 0.7, 7, 0.8], ['o', [30.9, 46.3, 62.1], 0.78, 8, 1.4], ['v', [49.3, 64, 66.6], 0.28, 0.5]],
    guns: [['uk6_40', [83.7, 20.7], 0.4, 0.05], ['jp120_40', [71.9, 54.2, 30.9], 0.86, 0.05], ['us57_45', [90.6, 65, 47.3, 9.9], 0.72, 0.1], ['uk47mm', [94.6, 2], 0.3, 0.1], ['uk18t', 67, 0.6]],
  },
  {
    id: 'agordat', name: 'Agordat', cls: 'Agordat class', nation: 'Italy', type: 'CL', role: 'Torpedo cruiser', year: 1900, dim: [91.6, 9.3, 3.6], t: [1292, 1340], kts: 22, power: '8,129 ihp, 2 shafts, triple expansion', crew: 185, range: '300 nm at 22 kts', arm: [0, 19, 0],
    blurb: 'Meant as a scout but too slow for it, and she could steam at speed for barely fourteen hours. Agordat fought at Smyrna and in the landings in Libya, and took part in the occupation of Constantinople.',
    hull: { z: [0, 2.7, 62, 2.8, 62, 5.1, 100, 5.5], rake: 0.4, form: 'cr', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 20.6, 27.6, 0.4, 1.2], ['h', 30, 62, 0.36, 1], ['f', 33, 14.4, 2.4, 2.4, { rake: 2.2 }], ['f', 59.6, 15.2, 2.4, 2.4, { rake: 2.2 }], ['m', 20.4, 29.4, 'pole', { rake: 1.6, yards: [18.2, 4.2], gaff: 1 }], ['b', 63.2, 68, 0.56, 'open', 1, { top: 10.2 }], ['m', 69.8, 30.2, 'pole', { rake: 1.6, yards: [18.2, 4.2], gaff: 1 }], ['o', [37, 49.8], 0.72, 7, 1.4], ['l', [72], 0, 3.6], ['v', [41, 47, 54], 0.24, 0.4]],
    guns: [['it76_50', [60, 44, 28.8], 0.84, 0.1], ['it76_50', [74.6, 17.6], 0.4, 0.1], ['ru75_50c', 80.6, 0, -1.2], ['uk47mm', [90, 6], 0.4, 0.1], ['uk18t', 70, 0.6]],
  },
  {
    id: 'ccolombo', name: 'Cristoforo Colombo', cls: 'Cristoforo Colombo', nation: 'Italy', type: 'CL', role: 'Barque-rigged station cruiser', year: 1894, paint: 'white', dim: [78, 11.3, 5.6], t: [2550, 2713], kts: 13, power: '2,321 ihp, 1 shaft, triple expansion', crew: 238, range: '4,500 nm at 10 kts', arm: [0, 0, 0],
    blurb: 'A copper-bottomed steel corvette with full sails, built in the 1890s for long service in the Red Sea where coal was dear. She sailed round the world twice before she was sold in 1907.',
    hull: { z: [0, 5.2, 41, 4.5, 72, 4.8, 99.9, 6], rake: 0.8, form: 'cr', bow: 'clipper', over: 2, stern: 'round', plank: true, ports: 1 },
    parts: [['h', 41, 46.5, 0.5, 2.2], ['h', 47.7, 60.9, 0.36, 1], ['f', 49.9, 10.8, 2.6, 2.4], ['f', 59.1, 10.8, 2.4, 2.2], ['m', 14.9, 31.7, 'rig', { r: 4.6, gaff: 9 }], ['m', 38.5, 35.6, 'rig', { r: 9, gaff: 10 }], ['m', 79.5, 35.6, 'rig', { r: 9, sprit: 13 }], ['o', [15.7, 27.3, 55.9, 67.8], 0.86, 8, 1.2], ['v', [53.9, 64.6], 0.24, 0.45]],
    guns: [['jp120_40', 84.5, 0.5, 0.05], ['jp120_40', [67.7, 49.2, 28.1], 0.84, 0.05], ['it76_50', 93.2, 0.3, 0.1], ['uk47mm', [78.3, 6.2], 0.6, 0.1]],
  },
];
