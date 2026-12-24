import type { Plan } from './shipplan.ts';

export const PLANS_RUSSIA: Plan[] = [
  {
    id: 'borodino', name: 'Borodino', cls: 'Borodino class', nation: 'Russia', type: 'BB', year: 1904, dim: [121, 23.2, 8], t: [13516, 14181], kts: 17.8, power: '16,300 ihp, 2 shafts, triple expansion', crew: 835, range: '2,590 nm at 10 kts', arm: [194, 51, 254], side: 0x1d1e20,
    blurb: 'French ideas in a Russian hull: steep tumblehome, high sides and twin 6-inch turrets. Four of the five were at Tsushima, and three were sunk there in an afternoon.',
    hull: { z: [0, 5, 22.4, 5, 22.4, 7.6, 100, 8.4], rake: 2.4, stern: 'counter', tumble: 0.16, ports: 1 },
    parts: [['h', 23, 36, 0.4, 2.6, { deck: 1 }], ['h', 36.2, 62, 0.4, 2.2, { deck: 1 }], ['h', 62.4, 74, 0.44, 2.6, { deck: 1 }], ['b', 65, 72.8, 0.34, 'open', 2], ['h', 25, 29.6, 0.26, 2.3], ['f', 48.4, 25, 5.4, 4.4, { base: 1.2 }], ['f', 63.2, 25, 4.8, 4.4, { base: 0.4 }], ['m', 31.4, 46, 'fight', { at: 19.6, r: 1.8, yards: [25.4, 5.6, 32.4, 3.6] }], ['m', 69.8, 46, 'fight', { at: 19.6, r: 1.8, yards: [25.4, 5.6, 32.4, 3.6] }], ['g', 'brrange9', 71.9, 0, 0.6], ['o', [41.6, 55.6], 0.34, 11, 0.6], ['v', [45, 52, 59.6], 0.22, 0.6], ['l', [27, 57], 0.24, 0.8], ['n', 8, 84]],
    guns: [['ru12_40t', [80.4, 17.6], 0, [0.5, 0.5]], ['ru6_45t', [69.6, 53.2, 29.2], 0.82, [0.3, 0.3, 0.3]], ['ru75_50c', [87, 82.6, 67.6, 63.4, 59, 49.4, 45, 40.8], 0, -2], ['ru75_50', [57.6, 40], 0.4], ['uk47mm', [65.6, 25.2], 0.32], ['uk18t', [74, 26], 0.6]],
  },
  {
    id: 'tsesarevich', name: 'Tsesarevich', cls: 'Tsesarevich', nation: 'Russia', type: 'BB', year: 1903, dim: [118.5, 23.2, 7.9], t: [12915, 13105], kts: 18.5, power: '16,500 ihp, 2 shafts, triple expansion', crew: 782, range: '5,500 nm at 10 kts', arm: [254, 63, 254], paint: 'ochre',
    blurb: 'Built at La Seyne, and Vitgeft\'s flagship on 10 August 1904: the shell that killed him at the Yellow Sea broke up the Russian line. She fought the German dreadnoughts in Moon Sound in 1917.',
    hull: { z: [0, 5.5, 21.6, 5.6, 21.6, 7.8, 100, 8.8], rake: 3, stern: 'counter', tumble: 0.18, ports: 2 },
    parts: [['h', 21.8, 74, 0.46, 2, { deck: 1 }], ['h', 22.4, 31, 0.44, 2.4, { deck: 1 }], ['h', 60, 73.6, 0.44, 2.2, { deck: 1 }], ['b', 65.4, 73, 0.34, 'open', 2], ['f', 47.4, 25, 4.2, 4, { base: 1 }], ['f', 62.4, 25, 4.2, 4], ['m', 28, 46, 'fight', { at: 20.4, r: 2, yards: [26.8, 5.6, 33, 3.6] }], ['m', 69.2, 46, 'fight', { at: 20.4, r: 2, yards: [26.8, 5.6, 33, 3.6] }], ['g', 'brrange9', 71.4, 0, 0.5], ['o', [38.4, 55], 0.32, 12, 0.5], ['v', [44, 51, 58.4], 0.2, 0.6], ['l', [25, 57.6], 0.24, 0.8], ['n', 8, 84]],
    guns: [['ru12_40t', [80, 16.8], 0, [1, 0.5]], ['ru6_45t', [69.4, 53], 0.84, [0.5, 0.2]], ['ru6_45t', 27.6, 0.82, 0.4], ['ru75_50c', [66, 60, 44.6, 38, 10, 4.6], 0, -2.4], ['ru75_50', [58, 48.6, 41], 0.42], ['uk47mm', [64.6, 24], 0.38], ['uk18t', [74, 26], 0.6]],
  },
  {
    id: 'aurora', name: 'Aurora', cls: 'Pallada class', nation: 'Russia', type: 'CL', role: 'Protected cruiser', year: 1903, dim: [126.7, 16.8, 6.4], t: [6731, 6823], kts: 19.3, power: '13,000 ihp, 3 shafts, triple expansion', crew: 581, range: '3,700 nm at 10 kts', arm: [0, 51, 0],
    blurb: 'She survived Tsushima, and her blank shot on 25 October 1917 gave the signal for the storming of the Winter Palace. Afloat in St Petersburg as a museum.',
    hull: { z: [0, 5.8, 35.4, 6, 35.4, 7.9, 100, 8.6], rake: 2, stern: 'round', ports: 2, plank: true },
    parts: [['h', 19.6, 24.2, 0.36, 2.4], ['h', 50, 83, 0.32, 1.8], ['h', 83.2, 90.6, 0.46, 2.2, { deck: 1 }], ['b', 83.4, 90, 0.4, 'open', 2], ['f', 56.6, 26, 4, 3.5, { base: 0.8 }], ['f', 68, 26, 4, 3.5, { base: 0.8 }], ['f', 79, 26, 4, 3.5, { base: 0.8 }], ['m', 31.4, 47, 'pole', { at: 17, r: 1.4, yards: [25, 6, 34.6, 4.6], gaff: 6 }], ['m', 83.6, 47, 'pole', { at: 19, r: 1.4, yards: [25, 6, 36.4, 4.2] }], ['g', 'brrange9', 87, 0, 0.6], ['o', [15, 41.6, 55, 66.4, 77.4], 0.8, 9, 1.8], ['v', [53, 60.6, 64.4, 72.4, 75.4, 42.6], 0.3, 0.55], ['l', [35.6], 0, 1.6]],
    guns: [['ru6_45', [94, 8.6], 0], ['ru6_45', 88, 0.6], ['ru6_45', 78, 0.88], ['ru6_45', 30.4, 0.92], ['ru75_50c', [68, 61.6, 55.4, 47.4, 40.4], 0, -0.4], ['ru75_50c', [82.6, 67, 55.8, 26.4], 0, -2.8], ['ru75_50', [92, 46, 23], 0.66], ['uk47mm', [85.6, 33.4], 0.4], ['uk18t', 80, 0.6]],
  },
  {
    id: 'varyag', name: 'Varyag', cls: 'Varyag', nation: 'Russia', type: 'CL', role: 'Protected cruiser', year: 1901, dim: [129.8, 15.9, 6], t: [6500, 7022], kts: 23, power: '20,000 ihp, 2 shafts, triple expansion', crew: 570, range: '6,100 nm at 10 kts', arm: [0, 76, 0], paint: 'white', side: 0xcfcec6,
    blurb: 'Philadelphia-built, fast and beautiful. Trapped in Chemulpo on the first day of the war in 1904, she steamed out to fight a whole Japanese squadron and went down singing.',
    hull: { z: [0, 4.9, 20.6, 4.7, 20.6, 6.7, 78, 6.9, 100, 7.8], rake: 1.6, stern: 'round', ports: 2, plank: true },
    parts: [['h', 20.8, 23.6, 0.36, 2.2], ['h', 44.4, 72, 0.32, 1.5], ['h', 76.4, 82.4, 0.42, 2.3], ['b', 76.6, 82, 0.44, 'open', 1], ['f', 47.6, 22.4, 3, 2.7, { base: 1.6, band: 0x1c1d1f }], ['f', 54.6, 22.4, 3, 2.7, { base: 1.6, band: 0x1c1d1f }], ['f', 61.8, 22.4, 3, 2.7, { base: 1.6, band: 0x1c1d1f }], ['f', 68.8, 22.4, 3, 2.7, { base: 1.6, band: 0x1c1d1f }], ['m', 30.2, 42, 'pole', { at: 15.4, r: 1.5, yards: [24.6, 6, 33.2, 3.8] }], ['m', 77.8, 42, 'pole', { at: 16.4, r: 1.5, yards: [24.6, 6, 33.2, 3.8] }], ['g', 'brrange9', 80.4, 0, 0.6], ['o', [31, 43, 51, 61.6, 72.4], 0.78, 9, 1.4], ['v', [44.8, 51.4, 58.2, 65.4, 73], 0.3, 0.55], ['l', [21.6], 0, 0.8]],
    guns: [['ru6_45', [90, 11.4], 0.5], ['ru6_45', 84.4, 0.72], ['ru6_45', [76.4, 25.4], 0.86], ['ru6_45', 16.4, 0.62], ['ru75_50c', [66.4, 58.4, 50.2, 42], 0, 0], ['ru75_50', [47, 64.8], 0.86], ['uk47mm', [79, 22.4], 0.34], ['uk18t', 80, 0.6]],
  },
  {
    id: 'gangut', name: 'Gangut', cls: 'Gangut class', nation: 'Russia', type: 'BB', year: 1914, dim: [181.2, 26.6, 8.4], t: [23360, 25850], kts: 23, power: '42,000 shp, 4 shafts', crew: 1126, range: '4,000 nm at 16 kts', arm: [229, 76, 203, 0.05],
    blurb: 'Four triple turrets on one level and the least superstructure of any battleship of her day. As Oktyabrskaya Revolutsiya she shelled the Germans outside Leningrad.',
    flush: 1, hull: { z: [0, 5.8, 100, 6.1], rake: 1, bow: 'ram', stern: 'cruiser', ports: 1, sd: 0.24 },
    parts: [['h', 24.8, 30, 0.24, 2.4], ['h', 25.4, 27.4, 0.18, 4.4], ['h', 24.8, 29.4, 0.34, 1], ['h', 46.6, 53.8, 0.3, 2], ['h', 65, 72.6, 0.34, 2.4], ['b', 68.2, 73.4, 0.34, 'open', 3], ['f', 50.2, 19.8, 5.8, 4.4], ['f', 66.7, 19.8, 4.8, 4.4], ['m', 28.6, 40, 'pole', { at: 25, r: 1.3, yards: [24.8, 4.4] }], ['m', 69.4, 49, 'pole', { at: 33, r: 1.3, yards: [32.4, 3.6] }], ['g', 'brrange9', 71, 0, 0.6], ['g', 'brrange9', 26.4, 0, 0.8], ['l', [47.6, 52.6], 0.24, 2.4], ['o', [32], 0.4, 10, 0.5], ['k', 34, 0, 7, -5], ['n', 6, 92]],
    guns: [['ru305_52', [79, 59.4, 41, 20.6], 0, 0.6], ['ru120_50c', [82, 76.6, 62.6, 57.6, 44, 38.4, 23.4, 17.6], 0, -0.2], ['uk18t', 80, 0.6]],
  },
  {
    id: 'kirov36', name: 'Kirov', cls: 'Kirov class, Project 26', nation: 'USSR', type: 'CL', role: 'Cruiser', year: 1938, dim: [191, 17.7, 6.3], t: [7880, 9436], kts: 36, power: '113,000 shp, 2 shafts', crew: 872, range: '3,750 nm at 18 kts', arm: [50, 50, 70],
    blurb: 'First large warship built in the Soviet Union, on lines from Ansaldo and with nine 180 mm guns. Kirov held the ring round Leningrad through the whole siege.',
    hull: { z: [0, 4.4, 27, 4.4, 27, 7.4, 57.4, 7.6, 100, 8.8], rake: 2.6, sd: 0.4, plank: true, ports: 2 },
    parts: [['h', 28.6, 44, 0.42, 2.5], ['h', 57.6, 74, 0.44, 2.6, { r: 1 }], ['h', 62.6, 73.6, 0.52, 2.5, { r: 1 }], ['b', 63.6, 73.4, 0.44, 'it', 2, { top: 16.8, r: 1 }], ['f', 41.6, 20, 7, 3.8, { rake: 2, cap: 'slant' }], ['f', 60.2, 21.6, 7, 3.8, { rake: 2, cap: 'slant' }], ['m', 68, 27.1, 'tripod', { at: 24.6, r: 1.8, legs: 3.4, yards: [24.4, 3] }], ['g', 'kdp', 68, 0, 27.2], ['g', 'kdp', 63.6, 0, 2.1], ['m', 36.5, 35, 'tripod', { legs: -2.4, yards: [25.6, 3.6] }], ['g', 'kdp', 30.2, 0, 0.8], ['c', 51.6, 0, 22, 0], ['k', 46.4, 0.5, 9, 8, 0.6], ['k', 57, 0.46, 9, -7, 0.6], ['o', [36], 0.34, 10, 0.4], ['l', [44.6], 0.34, 1.6], ['v', [45.4, 38.6], 0.24, 0.45], ['w', 90, 0.9]],
    guns: [['ru180_57', [82.4, 75.8, 22.2], 0, [0.6, 3.6, 0.6]], ['ru100_56', [42.6, 38, 33.4], 0.78], ['ru533tr', 49.8, 0.72], ['ru45_46', [30, 58.8], 0.5], ['ru37s', [27.8, 64.8], 0.62], ['ru127t', [72], 0.6], ['rurail', 3, 0.3]],
  },
  {
    id: 'gnevny', name: 'Gnevny', cls: 'Gnevny class, Project 7', nation: 'USSR', type: 'DD', year: 1938, dim: [112.8, 10.2, 4.1], t: [1855, 2380], kts: 37, power: '48,000 shp, 2 shafts', crew: 246, range: '2,720 nm at 19 kts',
    blurb: 'Soviet standard destroyer with Italian blood: four 130 mm guns of great power on a light, wet hull. Gremyashchy earned the Guards flag on the Arctic convoys.',
    hull: { z: [0, 2.7, 70, 2.8, 70, 5.1, 100, 6.2], rake: 3.6, ports: 2, stern: 'cruiser' },
    parts: [['h', 18.4, 26.6, 0.52, 2.5], ['h', 35, 39.4, 0.44, 2.3], ['h', 48.6, 69.6, 0.5, 2.2], ['h', 70.4, 84, 0.6, 2.3, { r: 1 }], ['b', 70.6, 78, 0.62, 'it', 2, { top: 11.4, r: 1 }], ['g', 'kdp', 73.4, 0, 0.6], ['f', 60.2, 12.4, 5.8, 3, { rake: 1.4, cap: 'slant', base: 0.6 }], ['m', 69.8, 25, 'tripod', { legs: 1.6, yards: [20, 2.2] }], ['m', 38.8, 17, 'pole', { yards: [13, 1.6] }], ['l', [55.8], 0, 1.6], ['o', [65], 0.74, 6.6, 2], ['v', [53, 65.4], 0.34, 0.35]],
    guns: [['ru130_50', [87, 81, 21.8, 16], 0, [0.05, 0.1, 0.1, 0.05]], ['ru533tr', [44, 31], 0], ['ru76_55', [50.4, 25.4], 0, 0.1], ['ru45_46', [37, 68], 0.3], ['rurail', 3, 0.4]],
  },
];
