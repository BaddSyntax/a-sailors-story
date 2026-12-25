import type { Plan } from './shipplan.ts';

/* Russian destroyers, seaplane carriers, river monitors and small craft of 1892 to 1918 from Conway. */
export const PLANS_RUSSIA10: Plan[] = [
  {
    id: 'izyaslav', name: 'Avtroil', cls: 'Izyaslav class', nation: 'Russia', type: 'DD', year: 1917, dim: [107.1, 9.5, 3], t: [1350, 1510], kts: 33, power: '32,700 shp, 2 shafts, geared turbines', crew: 150, range: '1,880 nm at 21 kts',
    blurb: 'Drawn with help from the French yard of Normand, with Swiss turbines. British cruisers took her in December 1918 and gave her to Estonia as Lennuk, and later she went on to Peru as Almirante Guise.',
    hull: { z: [0, 2.4, 65.4, 2.6, 66, 5, 100, 5.8], rake: 0.4, bow: 'plumb', stern: 'cruiser', ports: 1 },
    parts: [['h', 39, 53, 0.5, 2.4], ['h', 12, 16, 0.4, 2.2], ['b', 67.4, 77, 0.66, 'fly', 1, { top: 10.4 }], ['f', 63.4, 11.4, 2.6, 2.3, { rake: 0.4 }], ['f', 48.6, 11.4, 3.6, 2.5, { rake: 0.4 }], ['f', 35.6, 11, 2.5, 2.2, { rake: 0.4 }], ['m', 70.4, 29, 'pole', { rake: 1.2, at: 20, r: 0.6, yards: [22, 3] }], ['m', 14, 21, 'pole', { rake: 1.2, gaff: 1 }], ['o', [60, 44], 0.76, 6.5, 2.7], ['v', [59, 39], 0.4, 0.4], ['l', [51.6], 0, 2.4]],
    guns: [['ru102_60', 84, 0, 0.05], ['ru102_60', 41.6, 0, 0.05], ['ru102_60', [20.4, 9.4, 4.6], 0, 0.05], ['ru450tr', [56.6, 30.6, 25.2], 0, 0.05], ['uk47mm', [65.4], 0.5, 0.05], ['rurail', 3, 0.8]],
  },
  {
    id: 'nikolai16', name: 'Imperator Nikolai I (1916)', cls: 'Imperator Alexandr I class', nation: 'Russia', type: 'AK', role: 'Seaplane carrier', year: 1916, dim: [118.4, 15.9, 7.1], t: [8200, 9240], kts: 15, power: '5,100 ihp, 1 shaft, triple expansion', crew: 339, range: '3,000 nm at 12 kts',
    blurb: 'A British-built liner with a canvas-roofed hangar aft for eight flying boats. In February 1916 her Shchetinin boats and those of her sister sank the collier Irmingard in Zonguldak harbor, the biggest ship that aircraft sank in that war.',
    air: [['m9', 8]],
    hull: { z: [0, 6.4, 30, 5.8, 70, 5.8, 100, 8], rake: 1.4, bow: 'plumb', stern: 'counter', over: 2.4, form: 'cr', ports: 2, plank: true, full: 2.6, flare: 1, sw: 0.3 },
    parts: [['h', 29, 72, 0.78, 2.5, { deck: 1, rail: 2 }], ['h', 31, 70, 0.6, 2.3], ['b', 63, 70.6, 0.6, 'open', 1, { top: 15.4 }], ['h', 13, 25, 0.8, 4.2], ['f', 52, 21, 3.6, 3.2, { rake: 0.8 }], ['m', 80, 35, 'pole', { rake: 2, yards: [28, 3], gaff: 7 }], ['m', 26.6, 34, 'pole', { rake: 2, yards: [], gaff: 7 }], ['k', 27.4, 0.62, 8, 5], ['o', [34, 41, 48, 57], 0.84, 8.5, 5], ['v', [47, 56.6, 60], 0.3, 0.6], ['w', 94, 0.6]],
    guns: [['ru120_45', 88, 0.44, 0.05], ['ru120_45', 77.6, 0.72, 0.05], ['ru120_45', 5, 0.42, 0.05], ['ru75_50', [73.6, 29.6], 0.8, 0.05], ['ru75_50', 9.6, 0.5, 0.05]],
  },
  {
    id: 'rumyniya', name: 'Rumyniya', cls: 'Rumyniya class', nation: 'Russia', type: 'AK', role: 'Seaplane carrier', year: 1917, dim: [109, 12.8, 5.6], t: [3150, 4500], kts: 18, power: '6,500 ihp, 2 shafts, triple expansion', crew: 250, range: '3,000 nm at 12 kts',
    blurb: 'A fast Romanian mail steamer lent to the Black Sea Fleet in 1916. She carried up to seven flying boats on her quarterdeck and swung them over the side with cargo booms, and her four six-inch guns made her a fair match for a small cruiser.',
    air: [['m9', 7]],
    hull: { z: [0, 6, 26, 5.4, 72, 5.4, 100, 7.4], rake: 0.6, bow: 'plumb', stern: 'counter', over: 4, form: 'cr', ports: 2, plank: true },
    parts: [['h', 29.6, 77.4, 0.72, 2.5, { deck: 1, rail: 2 }], ['b', 61.4, 69.4, 0.6, 'fly', 1, { top: 13.6 }], ['h', 60.6, 70, 0.44, 2.2], ['f', 50.4, 20.4, 3.4, 2.9, { rake: 0.8 }], ['m', 30.4, 38, 'pole', { yards: [], gaff: 9 }], ['m', 79, 40, 'pole', { yards: [], gaff: 5 }], ['h', 8, 24, 0.5, 1], ['k', 27.4, 0.6, 7, -7, 0.9], ['o', [36, 43.4, 55.6], 0.84, 8.5, 2.6], ['v', [36, 46, 56.4], 0.24, 0.7], ['w', 94, 0.6]],
    guns: [['ru6_45', 87.4, 0, 0.1], ['ru6_45', 4, 0, 0.1], ['ru6_45', 73, 0.8, 0.05], ['ru75_50', [82, 27], 0.7, 0.05]],
  },
  {
    id: 'shkval', name: 'Shkval', cls: 'Shkval class', nation: 'Russia', type: 'PG', role: 'River monitor', year: 1910, dim: [70.9, 12.8, 1.4], t: [946, 946], kts: 11, power: '1,000 bhp, 4 shafts, diesel', crew: 117, range: '3,000 nm at 8 kts', arm: [114, 25, 114],
    blurb: 'Eight of these turret ships were built in St Petersburg, carried across Siberia in pieces and put together on the Amur in 1910. They were the strongest river warships in the world, and Lenin, once Shtorm, still fought the Japanese in 1945.',
    hull: { z: [0, 1.5, 100, 1.5], rake: 0.4, bow: 'plumb', stern: 'round', over: 0.4, form: 'tub', ports: 0 },
    parts: [['h', 47, 70, 0.6, 2.3], ['b', 64, 69.4, 0.4, 'open', 1, { top: 7.4 }], ['f', 55, 9.4, 1.5, 1.3], ['m', 61.6, 22, 'pole', { yards: [15.6, 2.4, 19.6, 1.6] }], ['o', [51, 58], 0.62, 5.5, 2.5], ['v', [49, 58.6], 0.26, 0.55], ['l', [61], 0, 2.4]],
    guns: [['ru6_50r', [88, 15], 0, 0.3], ['ru120_50r', [76.6, 36], 0, 0.3]],
  },
  {
    id: 'zyryanin', name: 'Zyryanin', cls: 'Kalmyk class', nation: 'Russia', type: 'PG', role: 'River gunboat', year: 1908, dim: [54.5, 8.2, 1], t: [244, 244], kts: 10, power: '480 ihp, 2 shafts, triple expansion', crew: 63, range: '1,500 nm at 8 kts', arm: [25, 25, 25],
    blurb: 'Ten small gunboats came from the Volga to the Amur by rail after the war with Japan. She has one turret forward and another on her deckhouse looking aft. Her sister Kalmyk was still in service on the Amur as Proletari in 1945.',
    hull: { z: [0, 1.4, 90, 1.3, 100, 1.2], rake: 0.4, bow: 'raked', stern: 'round', form: 'tub', ports: 1 },
    parts: [['h', 36, 63, 0.62, 2.1], ['b', 52, 61.4, 0.42, 'open', 1, { top: 6.6 }], ['f', 68.6, 5.6, 0.7, 0.7], ['m', 59.6, 16.4, 'pole', { yards: [12, 1.6] }], ['m', 15, 8, 'pole', { yards: [] }], ['o', [14], 0.6, 5, 0.5], ['h', 20, 32, 0.4, 0.7]],
    guns: [['ru120_45r', 79, 0, 0.05], ['ru120_45r', 42, 0, 0.05, { face: 180 }], ['ru37s', [49.4], 0.36, 0.05]],
  },
  {
    id: 'pingvin', name: 'Pingvin', cls: 'Golub class', nation: 'Russia', type: 'PG', role: 'Guard ship', year: 1917, dim: [52, 7.5, 2.9], t: [400, 530], kts: 15, power: '1,400 ihp, 2 shafts, triple expansion', crew: 54, range: '900 nm at 12 kts',
    blurb: 'Built at Helsinki for the Baltic Fleet and seized there by Red Finns, then Germans, then Finns, all in 1918. As Hämeenmaa she and her sister Uusimaa served the Finnish navy into the 1950s, and four sisters went to Chile.',
    hull: { z: [0, 2.5, 74, 2.5, 100, 3.8], rake: 0.4, bow: 'plumb', stern: 'counter', over: 1.6, form: 'cr', ports: 1, plank: true },
    parts: [['h', 27, 76, 0.6, 1.9, { deck: 1 }], ['h', 27.6, 42, 0.5, 0.6], ['b', 64.6, 72, 0.56, 'fly', 1, { top: 8.4 }], ['f', 56.4, 12.4, 2.4, 1.9], ['m', 27, 18, 'pole', { rake: 0.4, yards: [], gaff: 3 }], ['m', 76.4, 23, 'pole', { rake: 0.6, yards: [15.4, 2] }], ['o', [32, 39], 0.66, 5.5, 2.2], ['v', [47, 54, 60], 0.24, 0.35]],
    guns: [['ru102_60', [85, 15.4], 0, 0.1], ['uk47mm', 45.6, 0, 0.1]],
  },
  {
    id: 'filin', name: 'Filin', cls: 'Filin class', nation: 'Russia', type: 'PG', role: 'Guard ship', year: 1918, dim: [50, 7, 2.6], t: [342, 400], kts: 15, power: '1,150 ihp, 2 shafts, triple expansion', crew: 50, range: '900 nm at 12 kts',
    blurb: 'Ordered at Turku by the Tsar\'s navy, she was finished for a Finland that had become a free country in the meantime, and served it as Karjala. Two sisters went to Poland as General Haller and Komendant Pilsudski and lasted until 1939.',
    hull: { z: [0, 2.7, 62, 2.4, 100, 3.6], rake: 0.3, bow: 'plumb', stern: 'round', over: 0.4, form: 'cr', ports: 1, plank: true },
    parts: [['h', 32.6, 68, 0.56, 1.7], ['b', 68.6, 76, 0.6, 'fly', 1, { top: 7.4 }], ['f', 54.6, 12.6, 2.4, 1.9, { base: 1.4 }], ['m', 32.4, 21, 'pole', { yards: [], gaff: 4 }], ['m', 68, 21, 'pole', { yards: [14, 2] }], ['o', [39, 48], 0.72, 5.5, 2.4], ['v', [58.6], 0, 0.45], ['l', [30], 0, 0.7]],
    guns: [['ru75_50', 84, 0, 0.1], ['uk47mm', 20, 0, 0.1]],
  },
  {
    id: 'voin', name: 'Voin', cls: 'Voin', nation: 'Russia', type: 'PG', role: 'Minelayer', year: 1916, dim: [50, 8, 2.7], t: [600, 640], kts: 10, power: '800 ihp, 1 shaft, triple expansion', crew: 47, range: '1,200 nm at 8 kts',
    blurb: 'A plain little minelayer from Kolomna. She passed to Finland in 1918 and as Louhi laid thousands of mines in two wars, until one of somebody\'s own sank her off Hailuoto in January 1945.',
    hull: { z: [0, 3.3, 50, 3.1, 100, 3.5], rake: 0.4, bow: 'plumb', stern: 'round', over: 0.6, form: 'cr', ports: 1, plank: true, full: 2.4 },
    parts: [['h', 31, 69, 0.5, 1.6, { deck: 1 }], ['b', 57.4, 64.4, 0.6, 'fly', 1, { top: 7.6 }], ['f', 50, 13.6, 1.9, 1.7], ['m', 31, 20, 'pole', { yards: [], gaff: 6 }], ['m', 69, 20, 'pole', { yards: [14, 1.6], gaff: 6 }], ['o', [38, 45], 0.72, 5.5, 2], ['v', [35, 47.6, 53], 0.24, 0.35]],
    guns: [['ru75_50', [81, 18.6], 0, 0.1], ['rurail', 6, 0.6]],
  },
  {
    id: 'dunai', name: 'Dunai', cls: 'Bug class', nation: 'Russia', type: 'PG', role: 'Mine transport', year: 1892, paint: 'victorian', dim: [65, 10.4, 4.9], t: [1380, 1380], kts: 13, power: '1,400 ihp, 2 shafts, triple expansion', crew: 238, range: '2,000 nm at 9 kts',
    blurb: 'Built in Gothenburg to try out a new way of laying mines, from an overhead rail while under way. Her sister Bug was full of mines at Sevastopol when the fleet mutinied in 1905, and her captain sank her for fear of what a shell might do.',
    hull: { z: [0, 5, 45, 4.4, 74, 4.6, 100, 6], rake: 4.4, bow: 'clipper', stern: 'counter', over: 4, form: 'cr', ports: 1, plank: true },
    parts: [['h', 32, 62, 0.4, 1.7], ['b', 55, 59.6, 0.8, 'fly', 1, { top: 9.6 }], ['f', 45, 14.6, 2.6, 2.4, { rake: 1.2 }], ['m', 27, 24, 'pole', { rake: 2, yards: [], gaff: 6 }], ['m', 63.6, 25, 'pole', { rake: 2, yards: [18, 2.6], gaff: 5, sprit: 8 }], ['o', [21, 37, 51], 0.9, 7, 1.8], ['v', [40, 51.4], 0.3, 0.45]],
    guns: [['uk47mm', [80, 48, 12], 0.78, 0.05], ['ru37s', [88, 30], 0.8, 0.05], ['rurail', 3, 0.5]], labels: { light: 'Main battery' },
  },
];
