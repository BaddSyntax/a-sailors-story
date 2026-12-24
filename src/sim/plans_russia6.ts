import type { Plan } from './shipplan.ts';

/* Russian ships of the First World War, some of which went on to the Second under Soviet names. */
export const PLANS_RUSSIA6: Plan[] = [
  {
    id: 'mariya', name: 'Imperatritsa Ekaterina Velikaya', cls: 'Imperatritsa Mariya class', nation: 'Russia', type: 'BB', year: 1915, dim: [169.8, 27.9, 8.4], t: [23783, 24960], kts: 21, power: '27,000 shp, 4 shafts', crew: 1220, range: '3,000 nm at 12 kts', arm: [267, 76, 305, 0.06],
    blurb: 'The dreadnoughts that won the Black Sea from the Goeben in 1915. Imperatritsa Mariya blew up at Sevastopol the next year, and Ekaterina was torpedoed by her own side in 1918 to keep her from the Germans.',
    flush: 1, hull: { z: [0, 5.6, 80, 5.7, 90, 6, 100, 6], rake: 0.6, bow: 'plumb', stern: 'cruiser', ports: 1, plank: true, bilge: 0.75 },
    parts: [['h', 25, 31.4, 0.4, 2], ['h', 24.6, 27.6, 0.3, 4.4], ['h', 47.4, 49, 0.4, 3], ['h', 60, 68.6, 0.4, 2.6], ['b', 67.4, 73, 0.42, 'open', 2, { top: 13.6 }], ['g', 'brrange9', 71, 0, 0.7], ['f', 49.2, 19.4, 4.6, 4], ['f', 67, 19.4, 4.4, 4], ['m', 28, 36, 'pole', { at: 24, r: 1 }], ['m', 69.6, 43, 'pole', { at: 28, r: 0.9, yards: [29, 3] }], ['l', [49], 0.5, 5], ['k', 30, 0.3, 7, 6]],
    guns: [['ru305_52', [77.8, 57, 38.6, 20.6], 0, 0.5], ['ru130_55c', [83, 80, 76, 72.4, 69, 65, 61.6, 56.6, 53, 27], 0, -0.6], ['ru75_50', 92, 0.4], ['uk18b', 88, 0.43, -7.4], ['uk18b', 12, 0.58, -7.4]],
  },
  {
    id: 'gromky', name: 'Bespokoiny', cls: 'Bespokoiny class', nation: 'Russia', type: 'DD', year: 1914, dim: [98, 9.3, 3.2], t: [1100, 1460], kts: 32.7, power: '25,500 shp, 2 shafts', crew: 125, range: '1,800 nm at 21 kts',
    blurb: 'Novik\'s half-sisters for the Black Sea, with ten torpedo tubes. They scoured the Turkish coal coast, and two were raised by the Soviets and served until 1941.',
    hull: { z: [0, 2.3, 77, 2.4, 78.4, 4.6, 100, 4.8], rake: 0.5, bow: 'plumb', stern: 'cruiser', ports: 1, bilge: 0.5 },
    parts: [['h', 19.4, 27.4, 0.5, 2.8], ['h', 42, 60, 0.4, 2.2], ['b', 78.6, 83.4, 0.66, 'fly', 1, { top: 9.2 }], ['f', 43, 10.6, 2.8, 2.2, { rake: 0.2 }], ['f', 55.4, 10.6, 3.2, 2.4, { rake: 0.2 }], ['f', 68.4, 10.6, 2.6, 2.2, { rake: 0.2 }], ['m', 26.4, 29.4, 'pole', { rake: 1.6, gaff: 1 }], ['m', 77.4, 28.6, 'pole', { rake: 1.6, at: 20, r: 0.6 }], ['l', [49.4], 0, 0.4], ['o', [45, 55], 0.74, 6.5, 2.4], ['v', [64], 0.4, 0.4]],
    guns: [['ru102_60', [88, 9], 0, 0.05], ['ru102_60', 22.8, 0, 0.05], ['ru450t', [74.2, 64.2, 37.6, 31.1, 16], 0, 0.05], ['uk47mm', [47, 80], 0.6, 0.05], ['rurail', 3, 0.5]],
  },
  {
    id: 'orfey', name: 'Azard', cls: 'Orfey class', nation: 'Russia', type: 'DD', year: 1916, dim: [98, 9.3, 3], t: [1260, 1440], kts: 32, power: '30,000 shp, 2 shafts', crew: 150, range: '1,680 nm at 21 kts',
    blurb: 'The Baltic Noviks, big and heavily armed beside any destroyer the Germans had there. Azard sank a British submarine in 1919 and, renamed Artem, was lost on a mine in August 1941.',
    hull: { z: [0, 2.2, 73, 2.3, 76, 4.6, 100, 4.9], rake: 0.4, bow: 'plumb', stern: 'cruiser', ports: 1, bilge: 0.6 },
    parts: [['h', 15.4, 18, 0.44, 3], ['h', 42.6, 45, 0.44, 2], ['h', 45, 59.6, 0.52, 2.6], ['b', 75.8, 80.8, 0.68, 'fly', 1, { top: 10 }], ['f', 42.6, 9, 2.6, 2.2, { rake: 0.2 }], ['f', 58, 9, 3.4, 2.4, { rake: 0.2 }], ['f', 71, 9, 2.8, 2.2, { rake: 0.2 }], ['m', 15, 27, 'pole', { rake: 1.8, gaff: 1 }], ['m', 75.4, 27, 'pole', { rake: 1.6, at: 17.6, r: 0.6 }], ['o', [49, 57], 0.74, 6.5, 2.6], ['v', [69, 73.6], 0.4, 0.4]],
    guns: [['ru102_60', [87, 21.8, 12.8, 8], 0, 0.05], ['ru450tr', [64.6, 37, 30.4], 0, 0.05], ['ru37s', 3.4, 0], ['rurail', 5, 0.8]],
  },
  {
    id: 'fidonisy', name: 'Kerch', cls: 'Fidonisy class', nation: 'Russia', type: 'DD', year: 1917, dim: [102, 9.5, 3.2], t: [1326, 1580], kts: 33, power: '29,000 shp, 2 shafts', crew: 136, range: '1,560 nm at 19 kts',
    blurb: 'The last of the Novik family. Kerch torpedoed the fleet at Novorossiysk in June 1918 on Lenin\'s orders and then sank herself, and three sisters fought on as Soviet ships until 1942.',
    hull: { z: [0, 2.2, 75, 2.3, 76.4, 4.7, 100, 5.2], rake: 0.6, bow: 'plumb', stern: 'cruiser', ports: 1, bilge: 0.55 },
    parts: [['h', 18.4, 25.4, 0.5, 3], ['t', 22, 0, 3.4, 0.2], ['h', 42.4, 57.6, 0.5, 2.6], ['b', 76.4, 80.8, 0.66, 'fly', 1, { top: 9.6 }], ['f', 44, 9.2, 2.8, 2.2, { rake: 0.2 }], ['f', 55.4, 9.2, 3, 2.3, { rake: 0.2 }], ['f', 67.4, 9.2, 3, 2.3, { rake: 0.2 }], ['m', 25.8, 29, 'pole', { rake: 1.6, gaff: 1 }], ['m', 75.8, 29, 'pole', { rake: 1.6, at: 20.6, r: 0.6 }], ['l', [49], 0, 0.6], ['o', [47, 57], 0.74, 6.5, 2.8], ['v', [70], 0.4, 0.4]],
    guns: [['ru102_60', [84.6, 14.4, 6.6], 0, 0.05], ['ru102_60', 21.6, 0, 0.05], ['ru450tr', [72.4, 62.4, 38, 30.6], 0, 0.05], ['ru37s', 52, 0.4, 0.05], ['rurail', 3.4, 0.6]],
  },
];
