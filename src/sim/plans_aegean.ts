import type { Plan } from './shipplan.ts';

/** Turkey and Greece: the ships of the Balkan Wars and the Dardanelles. */
export const PLANS_AEGEAN: Plan[] = [
  {
    id: 'hamidiye03', name: 'Hamidiye', cls: 'Hamidiye', nation: 'Turkey', type: 'CL', role: 'Protected cruiser', year: 1912, dim: [112.2, 14.5, 4.9], t: [3830, 4100], kts: 22.2, power: '12,000 ihp, 2 shafts, triple expansion', crew: 302, range: '5,500 nm at 10 kts', arm: [0, 102, 102],
    blurb: 'Torpedoed off Varna in November 1912, she reached the Bosphorus with her bows under water. Two months later Rauf Bey slipped past the Greek blockade and raided from Syros to the coast of Albania, which made ship and captain famous.',
    hull: { z: [0, 5.1, 51.3, 4.9, 100, 5.4], rake: -0.8, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, sd: 0.36 },
    parts: [['h', 37.3, 68.3, 0.44, 2, { deck: 1 }], ['h', 25.7, 28.9, 0.5, 2.8, { deck: 1 }], ['f', 64.2, 16.3, 2.7, 2.6, { base: 2 }], ['f', 55.2, 16.3, 2.7, 2.6, { base: 2 }], ['f', 46.3, 16.3, 2.7, 2.6, { base: 2 }], ['m', 72.4, 32.5, 'fight', { at: 13.1, r: 1.6, yards: [18.9, 3.4], gaff: 1 }], ['m', 31.9, 32.5, 'fight', { at: 13.1, r: 1.6, yards: [19.3, 2], gaff: 1 }], ['b', 73.7, 78.1, 0.6, 'open', 1, { top: 10.9 }], ['o', [50.7, 59.7, 41.3], 0.74, 9, 2], ['l', [27.3], 0, 0.8], ['v', [68.3, 59.9, 50.3, 42.3], 0.24, 0.8]],
    guns: [['uk6_40', [82.5, 20.3], 0, 0.1], ['jp120_40', [71.7, 59.3, 47.3, 34.3], 0.82, 0.1], ['uk47mm', [78.3, 53.3, 41.3, 12.3], 0.7, 0.1], ['uk18t', 69.3, 0.6]],
  },
  {
    id: 'berk06', name: 'Berk-i Satvet', cls: 'Berk-i Satvet class', nation: 'Turkey', type: 'DD', role: 'Torpedo cruiser', year: 1914, dim: [80, 8.4, 2.5], t: [760, 775], kts: 21, power: '5,100 ihp, 2 shafts, triple expansion', crew: 105, range: '3,240 nm at 10 kts',
    blurb: 'German-built torpedo cruiser that shelled Novorossiysk with Breslau on 29 October 1914 and so helped to bring Turkey into the war. She struck a mine in January 1915, was repaired, and served until 1944.',
    hull: { z: [0, 1.7, 19.7, 1.7, 19.9, 3.7, 52, 3.7, 52.3, 2, 57.9, 2, 58.1, 3.9, 98.4, 4], rake: 0.8, form: 'dd', bow: 'raked', stern: 'round', ports: 1 },
    parts: [['h', 32.8, 50.9, 0.44, 0.7], ['f', 39.9, 9.2, 2.2, 2.2, { cap: 'band' }], ['f', 59.8, 9.2, 2.2, 2.2, { cap: 'band' }], ['m', 24.4, 27.9, 'pole', { at: 18.3, r: 0.4, gaff: 1 }], ['l', [22.5], 0, 2], ['h', 63.7, 66.7, 0.4, 1.9], ['m', 69.2, 27.7, 'pole', { at: 18.3, r: 0.4, yards: [17.2, 2.6] }], ['h', 71.3, 75.3, 0.5, 2.4, { deck: 1 }], ['b', 74, 79.4, 0.6, 'open', 1, { top: 8.2 }], ['o', [30.5, 43.7], 0.74, 7, 0.8], ['v', [50, 67.6], 0.2, 0.6]],
    guns: [['de105_40', [84.8, 16.1], 0, 0.1], ['us57_45', [63.8, 26.8], 0.84, 0.05], ['us57_45', 36.7, 0.84, 0.05], ['de37s', 70.8, 0.6, 0.05], ['uk18s', 55, 0.5, 0.1]],
  },
  {
    id: 'nusret', name: 'Nusret', cls: 'Nusret', nation: 'Turkey', type: 'PG', role: 'Minelayer', year: 1915, dim: [40.2, 6.8, 2.5], t: [360, 365], kts: 15, power: '1,200 ihp, 2 shafts, triple expansion', crew: 60, range: '900 nm at 10 kts',
    blurb: 'Before dawn on 8 March 1915 this little ship laid twenty-six mines along the Asian shore of the Dardanelles. Ten days later they sank Bouvet, Irresistible and Ocean, and the attempt to force the strait by sea was over.',
    hull: { z: [0, 2.3, 37, 2.3, 38, 2.4, 75.8, 3.4, 99.9, 4.3], rake: 0.1, over: 1.6, bow: 'plumb', stern: 'round', ports: 1, plank: true, sd: 0.3 },
    parts: [['h', 39.2, 64.1, 0.5, 1.9, { deck: 1 }], ['f', 61.3, 9.2, 1.9, 1.7, { rake: 0.4 }], ['h', 64.6, 73.7, 0.6, 1.6, { deck: 1 }], ['b', 65, 73.3, 0.56, 'fly', 1, { top: 6.9 }], ['m', 76.6, 16.3, 'pole', { rake: 0.8, yards: [12.2, 1], gaff: 1 }], ['o', [49.2], 0.72, 5, 1.6], ['v', [47.2, 56], 0.16, 0.4], ['w', 92.1, 0.3]],
    guns: [['uk47mm', 41.1, 0, 0.1], ['uk47mm', 81.9, 0, 0.1], ['jpmine', 22.7, 0.5]],
  },
  {
    id: 'hydra89', name: 'Psara', cls: 'Hydra class', nation: 'Greece', type: 'BB', role: 'Central battery battleship', year: 1897, paint: 'white', dim: [102, 15.8, 5.5], t: [4808, 5415], kts: 17, power: '6,700 ihp, 2 shafts, triple expansion', crew: 440, range: '3,000 nm at 10 kts', arm: [300, 58, 350],
    blurb: 'Named after the islands whose ships had won the war of independence. Hydra, Spetsai and Psara were built in France with two of their big guns side by side in a two-storey battery forward. They fought the Turks off Elli and Lemnos in 1912.',
    hull: { z: [0, 4.7, 47.8, 4.7, 48.4, 8.3, 100, 8.8], rake: -1.4, bow: 'ram', stern: 'round', plank: true, ports: 2, sd: 0.36 },
    parts: [['h', 16.9, 48.4, 0.6, 2.4, { deck: 1 }], ['h', 14.6, 21.3, 0.4, 2.6], ['h', 48.7, 65.4, 0.66, 2.4, { deck: 1 }], ['f', 25.1, 15.3, 3, 2.8, { cap: 'flat' }], ['f', 49, 17.9, 3, 2.8, { cap: 'flat' }], ['m', 37.5, 41.9, 'fight', { at: 26.3, r: 1.4, yards: [24.2, 5, 31.5, 4] }], ['m', 19, 28.3, 'fight', { at: 13, r: 1.4 }], ['m', 55.7, 36.1, 'fight', { at: 19.2, r: 1.8 }], ['b', 58.7, 64, 0.6, 'fly', 1, { top: 14.6 }], ['o', [30.1, 42.5], 0.74, 9, 1.4], ['v', [32.5, 43.4], 0.24, 0.8]],
    guns: [['fr270_34', 10.1, 0, 0.1], ['fr270_34', 71.9, 0.6, 0.1], ['fr138_30c', [81.6, 69.3], 0, -2.2], ['fr138_45', 86.9, 0, 0.1], ['us57_45', [50.7, 34.6, 21.3], 0.76, 0.1], ['uk47mm', [91.9, 3.7], 0.4, 0.1], ['uk14t', 56.6, 0.6]],
  },
  {
    id: 'sfendoni', name: 'Sfendoni', cls: 'Thyella class', nation: 'Greece', type: 'DD', role: 'Destroyer', year: 1912, dim: [67.1, 6.2, 1.8], t: [352, 380], kts: 31, power: '6,000 ihp, 2 shafts, triple expansion', crew: 70, range: '1,200 nm at 12 kts',
    blurb: 'Yarrow built four of these little destroyers, the Germans at Stettin four more, and with them Greece held the Aegean in 1912. Sfendoni served through two world wars and was finally broken up after 1945.',
    hull: { z: [0, 2, 70, 2, 80.1, 2.1, 84.1, 2.9, 100, 2.4], rake: 0.2, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 37.8, 60, 0.4, 0.9], ['h', 31.8, 35.2, 0.36, 1.9], ['f', 38.6, 9, 1.6, 1.5, { base: 0.4 }], ['f', 49.5, 9, 2, 1.7], ['f', 56.1, 9, 1.6, 1.5], ['f', 60.6, 9, 1.6, 1.5], ['m', 10.4, 9.6, 'pole', { gaff: 1 }], ['m', 65.8, 21.8, 'pole', { at: 14.6, r: 0.3, yards: [15, 1.6] }], ['h', 67, 75.5, 0.6, 2.6, { r: 1 }], ['b', 69, 75.1, 0.56, 'fly', 1, { top: 8.6 }], ['h', 81.5, 84.7, 0.4, 1.2], ['o', [44.5], 0.64, 6, 0.4], ['v', [43.9, 63.4], 0.2, 0.4]],
    guns: [['it76_50', 83.1, 0, 0.1], ['it76_50', 33.6, 0, 0.1], ['us57_45', 77.7, 0.5, 0.05], ['uk18s', [15.7, 25.8], 0, 0.1]],
  },
  {
    id: 'ierax', name: 'Ierax', cls: 'Aetos class', nation: 'Greece', type: 'DD', role: 'Destroyer', year: 1912, dim: [89.3, 8.4, 2.6], t: [980, 1175], kts: 32, power: '22,000 shp, 2 shafts', crew: 90, range: '1,900 nm at 15 kts',
    blurb: 'Ordered by Argentina from Cammell Laird and bought by Greece on the eve of the Balkan War, with their guns but at first almost no shells. The sailors called the four ships the Wild Beasts, since each bore the name of one.',
    hull: { z: [0, 2.4, 40, 2.4, 77, 2.7, 78.4, 4.7, 100, 5.2], rake: 0.4, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 16.8, 24.6, 0.4, 2.2, { deck: 1 }], ['l', [18.4], 0, 0.6], ['m', 22.4, 20, 'pole', { rake: 1.6, gaff: 1 }], ['f', 44.2, 8.7, 2.2, 2.2, { rake: 0.2 }], ['f', 47.3, 8.8, 2.2, 2.2, { rake: 0.2 }], ['f', 60, 8.9, 2.1, 2.1, { rake: 0.3 }], ['f', 67.8, 8.8, 2, 2, { rake: 0.2 }], ['f', 70.4, 9, 2, 2, { rake: 0.2 }], ['m', 77.4, 22, 'pole', { rake: 1.2, yards: [12.9, 2.4, 16, 1.6, 20.2, 1] }], ['b', 79, 83, 0.56, 'open', 1, { top: 8.9 }], ['o', [74], 0.7, 6, 0.4], ['v', [51, 57.4, 65], 0.2, 0.5]],
    guns: [['us4_50', [87.6, 53.8, 28.8, 12.4], 0, 0.1], ['ukt1b', [64, 38], 0.62, 0.1]],
  },
];
