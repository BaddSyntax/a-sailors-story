import type { Plan } from './shipplan.ts';

/* Russian cruisers, destroyers and gun vessels from the 1880s to the war with Japan. */
export const PLANS_RUSSIA5: Plan[] = [
  {
    id: 'monomakh', name: 'Vladimir Monomakh', cls: 'Vladimir Monomakh', nation: 'Russia', type: 'CA', role: 'Armoured cruiser', year: 1885, paint: 'victorian', dim: [90.3, 15.9, 7.6], t: [5593, 6000], kts: 15.2, power: '7,000 ihp, 2 shafts, compound', crew: 566, range: '6,200 nm at 10 kts', arm: [152, 13, 0],
    blurb: 'A full-rigged armoured frigate built to prey on British trade, and for years the escort of princes on their travels. She was twenty years old when a torpedo found her in the night after Tsushima.',
    flush: 1, hull: { z: [0, 5.8, 45, 5.3, 70, 5.6, 100, 7], rake: 1, over: 1.2, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, bilge: 0.65 },
    parts: [['b', 58.6, 64, 0.6, 'fly', 1, { top: 9.8 }], ['f', 52.8, 15.8, 3.8, 3], ['f', 68.2, 15.8, 3.8, 3], ['m', 14.6, 47, 'rig'], ['m', 41, 58, 'rig'], ['m', 82.4, 56, 'rig'], ['o', [13, 38, 58, 73], 0.84, 9, 1.4], ['v', [49.6, 57, 72], 0.3, 0.5]],
    guns: [['ru203_35', [73, 33], 0.74], ['ru6_35c', [88, 80.6, 67, 58.6, 51, 43, 24, 12], 0, 0], ['uk47mm', [62, 46, 28, 90], 0.7, 0.05], ['uk18t', [84, 20], 0.5]],
  },
  {
    id: 'nakhimov', name: 'Admiral Nakhimov', cls: 'Admiral Nakhimov', nation: 'Russia', type: 'CA', role: 'Armoured cruiser', year: 1888, paint: 'victorian', dim: [103.3, 18.6, 8.1], t: [7781, 8524], kts: 16.7, power: '9,000 ihp, 2 shafts, compound', crew: 570, range: '4,400 nm at 10 kts', arm: [254, 76, 203],
    blurb: 'A Russian answer to the British Imperieuse, with eight 8-inch guns in four barbettes and at first a full brig rig. Torpedoed at Tsushima, she left behind a legend of sunken gold that treasure hunters have never let go.',
    flush: 1, hull: { z: [0, 5.7, 60, 5.5, 100, 6.5], rake: 1, over: 0.6, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, bilge: 0.65 },
    parts: [['h', 52, 69, 0.4, 1.4], ['b', 64, 69.4, 0.56, 'fly', 1, { top: 10.6 }], ['f', 56.8, 17.2, 4.4, 3.4], ['m', 31, 53, 'rig'], ['m', 72.6, 51, 'rig'], ['o', [28, 39, 59.6, 73], 0.82, 9.5, 1.4], ['v', [54, 61], 0.3, 0.5]],
    guns: [['ru203_35t', [79.4, 18.8], 0, 0.6], ['ru203_35t', 48.6, 0.78, 0.4], ['ru6_35c', [75.6, 66.2, 58.4, 37.6, 26], 0, 0], ['uk47mm', [63, 43, 34, 88, 8], 0.7, 0.05], ['uk18t', [84, 24], 0.5]],
  },
  {
    id: 'azova', name: 'Pamyat Azova', cls: 'Pamyat Azova', nation: 'Russia', type: 'CA', role: 'Armoured cruiser', year: 1890, paint: 'victorian', dim: [117.2, 17.2, 6.8], t: [6000, 6674], kts: 17, power: '8,500 ihp, 2 shafts, triple expansion', crew: 640, range: '6,100 nm at 10 kts', arm: [152, 51, 25],
    blurb: 'She carried the future Nicholas II round Asia, and Faberge made one of his eggs with a gold model of her inside. As a depot ship at Kronstadt she was sunk by a British motor boat in 1919.',
    flush: 1, hull: { z: [0, 6.4, 15, 6.2, 15.4, 5.6, 79, 5.8, 79.4, 6.8, 100, 7.8], rake: 3, over: 0.6, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, bilge: 0.4 },
    parts: [['b', 63.8, 68.4, 0.56, 'fly', 1, { top: 11.2 }], ['f', 55, 15, 3, 2.7, { rake: 0.3 }], ['f', 62.2, 15, 3, 2.7, { rake: 0.3 }], ['f', 71, 15, 3, 2.7, { rake: 0.3 }], ['m', 17.2, 38, 'pole', { at: 20, r: 1, gaff: 1 }], ['m', 47, 47, 'rig'], ['m', 82.4, 43, 'rig'], ['o', [18, 28, 40, 53, 60], 0.84, 9.5, 1.4], ['v', [50.8, 58, 73.6], 0.3, 0.5]],
    guns: [['ru203_35', 67.4, 0.84], ['ru6_35c', [83, 73.6, 61, 50.6, 33.6, 13], 0, 0], ['ru6_35', 6, 0], ['uk47mm', [75, 56, 36, 90], 0.7, 0.05], ['uk18t', [86, 20], 0.5]],
  },
  {
    id: 'askold', name: 'Askold', cls: 'Askold', nation: 'Russia', type: 'CL', role: 'Protected cruiser', year: 1902, dim: [133.2, 15, 6.2], t: [5905, 6100], kts: 23.8, power: '20,400 ihp, 3 shafts, triple expansion', crew: 576, range: '6,500 nm at 10 kts', arm: [0, 76, 0],
    blurb: 'The only warship of her time with five funnels, tall and thin as organ pipes. She broke out of the Yellow Sea battle to Shanghai, and in 1915 her crew fought beside the Allies at Gallipoli.',
    flush: 1, hull: { z: [0, 4.8, 60, 5.1, 80, 5.8, 100, 6.9], rake: 3.4, over: 1.2, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, bilge: 0.45 },
    parts: [['h', 15.4, 24, 0.44, 2.4], ['h', 24, 68, 0.42, 1.9], ['h', 68, 89, 0.54, 2.6], ['b', 78.4, 83, 0.5, 'fly', 1, { top: 14.4 }], ['h', 16.6, 18.6, 0.3, 2], ['f', 45.6, 21.6, 2.4, 2.4, { rake: 0.5, base: 1 }], ['f', 52.9, 21.6, 2.4, 2.4, { rake: 0.5, base: 1 }], ['f', 60.2, 21.6, 2.4, 2.4, { rake: 0.5, base: 1 }], ['f', 67.4, 21.6, 2.4, 2.4, { rake: 0.5, base: 1 }], ['f', 74.6, 21.6, 2.4, 2.4, { rake: 0.5, base: 1 }], ['m', 25.4, 42, 'pole', { rake: 0.6, yards: [23, 7, 30.2, 5.6, 37.6, 3] }], ['m', 77.4, 44.6, 'pole', { rake: 0.6, yards: [24, 7.4, 31.2, 3.6, 38.8, 2] }], ['o', [33.6, 47, 56, 64, 72.6], 0.72, 9.5, 1.6], ['v', [49.6, 56.6, 64, 71.6], 0.3, 0.5]],
    guns: [['ru6_45', 86.4, 0, 0.1], ['ru6_45', 12.4, 0], ['ru6_45c', [84.4, 20], 0, 0], ['ru6_45', [66.4, 50.6, 37], 0.84, 0.05], ['ru75_50c', [57, 43], 0, 0], ['ru75_50', [61, 46.6, 29, 72], 0.84, 0.05], ['uk47mm', [75.6, 22, 93], 0.6, 0.05], ['uk18t', [82, 24], 0.5]],
  },
  {
    id: 'svetlana96', name: 'Svetlana', cls: 'Svetlana', nation: 'Russia', type: 'CL', role: 'Protected cruiser', year: 1897, paint: 'white', dim: [101, 13, 5.7], t: [3727, 3862], kts: 21, power: '8,500 ihp, 2 shafts, triple expansion', crew: 401, range: '5,000 nm at 10 kts', arm: [0, 51, 0],
    blurb: 'A French-built cruiser fitted out as a yacht for the Grand Duke in command of the navy. Holed at Tsushima and out of shells the next day, she opened her sea cocks rather than strike.',
    flush: 1, hull: { z: [0, 5, 50, 4.9, 100, 5.8], rake: 5, over: 0.8, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, bilge: 0.55 },
    parts: [['h', 23, 32, 0.4, 1.4], ['h', 36.6, 68, 0.5, 2.1], ['b', 70.4, 74.6, 0.5, 'fly', 1, { top: 10 }], ['f', 48, 13.4, 2.8, 2.6], ['f', 56.4, 13.4, 2.8, 2.6], ['f', 65, 13.4, 2.8, 2.6], ['m', 31, 30, 'pole', { rake: 1.8, yards: [18.6, 3.2] }], ['m', 70, 30.4, 'pole', { rake: 1, yards: [19, 6] }], ['o', [42, 53, 63], 0.6, 9.5, 1.2], ['o', [17.6], 0.5, 8, 1.6], ['v', [45.6, 54, 62.4], 0.3, 0.5], ['l', [71.6], 0, 0.5]],
    guns: [['ru6_45', [82.6, 13.4], 0], ['ru6_45c', [71, 34], 0, 0], ['uk47mm', [77, 60, 45, 27, 90], 0.72, 0.05], ['uk18t', [84, 20], 0.5]],
  },
  {
    id: 'novik01', name: 'Novik', cls: 'Novik', nation: 'Russia', type: 'CL', role: 'Protected cruiser', year: 1901, dim: [110, 12.2, 5], t: [3080, 3180], kts: 25, power: '17,000 ihp, 3 shafts, triple expansion', crew: 337, range: '3,000 nm at 10 kts', arm: [0, 51, 0],
    blurb: 'Tiny, very fast and led with great dash by Captain von Essen, who took her out alone against the whole Japanese fleet. She broke from Port Arthur round Japan to Sakhalin and was caught there while coaling.',
    hull: { z: [0, 3.1, 63, 3, 64, 4.6, 100, 6], rake: 1.2, over: 0.4, form: 'dd', bow: 'ram', stern: 'round', ports: 1, bilge: 0.4 },
    parts: [['h', 11, 22, 0.5, 0.9], ['h', 35, 43.4, 0.5, 1.4], ['h', 50, 61, 0.5, 1.2], ['b', 73.4, 78.4, 0.6, 'fly', 1, { top: 9.6 }], ['f', 39.2, 12.4, 3.2, 2.7], ['f', 57.8, 12.4, 3.2, 2.7], ['f', 70.8, 12.4, 3.2, 2.7], ['m', 45.9, 35, 'pole', { at: 18.6, r: 1.6, yards: [16.2, 4.8, 21.6, 3.6] }], ['l', [21, 82], 0, 1.4], ['o', [30, 37.6, 52.6], 0.74, 8.5, 2], ['v', [36, 54, 67.4], 0.28, 0.45]],
    guns: [['ru120_45', 86.4, 0, 0.1], ['ru120_45', 14.4, 0, 0.1], ['ru120_45', [61.8, 24.6], 0.82, 0.1], ['uk47mm', [80, 48, 33], 0.7, 0.05], ['uk18t', [66, 28], 0.6]],
  },
  {
    id: 'ukraina', name: 'Ukraina', cls: 'Ukraina class', nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1905, dim: [73.2, 7.2, 2.3], t: [580, 640], kts: 26, power: '7,000 ihp, 2 shafts, triple expansion', crew: 90, range: '1,100 nm at 12 kts',
    blurb: 'Paid for by public gift after Port Arthur, and the first big Russian destroyers. Several went down the canals to the Caspian after the Revolution and were still there in the Second World War.',
    hull: { z: [0, 2.8, 10, 2.3, 65, 1.9, 67.4, 3.4, 100, 3.9], rake: 0.7, bow: 'ram', stern: 'round', ports: 1, bilge: 0.6 },
    parts: [['h', 20, 25.4, 0.4, 2.2], ['b', 70, 75.8, 0.66, 'fly', 1, { top: 7.2 }], ['f', 42.6, 7.2, 1.8, 1.6], ['f', 56.2, 7.2, 1.8, 1.6], ['f', 68.4, 7.2, 1.6, 1.5], ['m', 31, 22.4, 'pole', { rake: 0.8, yards: [13, 1.6] }], ['m', 71.8, 22.4, 'pole', { rake: 0.8, yards: [13.2, 2.8] }], ['l', [22.6], 0, 0.3], ['o', [15], 0.5, 6, 0.6], ['v', [53, 65], 0.3, 0.4]],
    guns: [['ru75_50', [79, 8], 0, 0.05], ['ru450t', [48, 36.6], 0, 0.05], ['uk47mm', [61.4, 28], 0.6, 0.05]],
  },
  {
    id: 'gaidamak', name: 'Gaidamak', cls: 'Gaidamak class', nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1906, dim: [71.9, 7.2, 2.4], t: [570, 655], kts: 25, power: '6,500 ihp, 2 shafts, triple expansion', crew: 99, range: '1,100 nm at 15 kts',
    blurb: 'Two-funnelled boats from Krupp and from Helsinki, the usual workhorses of the Baltic Fleet in the First World War. Amurets lived on as a training hulk into the 1950s.',
    hull: { z: [0, 2, 65, 1.8, 67, 3.7, 100, 4.3], rake: 0.4, bow: 'plumb', stern: 'round', ports: 1, bilge: 0.6 },
    parts: [['h', 14, 17, 0.44, 1.6], ['b', 69, 74.4, 0.72, 'fly', 1, { top: 7.4 }], ['h', 26, 30, 0.44, 1.7], ['f', 50.8, 8.4, 2.1, 1.8], ['f', 65, 8.4, 2.1, 1.8], ['m', 27.4, 21, 'pole', { rake: 0.4, yards: [10.6, 2.6] }], ['m', 70.4, 21, 'pole', { rake: 0.4, yards: [13, 2.2] }], ['l', [15.4], 0, 0.6], ['o', [38], 0.5, 6, 0.6], ['v', [54.6], 0.3, 0.4]],
    guns: [['ru75_50', [80, 10], 0, 0.05], ['ru450t', [59, 45, 22], 0, 0.05], ['us57_45', [77, 54, 32], 0.7, 0.05]],
  },
  {
    id: 'bditelny', name: 'Bditelny', cls: 'Bditelny class', nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1906, dim: [63.6, 6.4, 2.1], t: [380, 440], kts: 27, power: '6,000 ihp, 2 shafts, triple expansion', crew: 65, range: '1,200 nm at 12 kts',
    blurb: 'Schichau boats of the emergency programme, quick and handy but too late for the war they were ordered for. Bditelny was lost on a mine in the Baltic in November 1917.',
    hull: { z: [0, 2.1, 76.8, 2, 78, 3, 100, 3.2], rake: 0.8, bow: 'ram', stern: 'round', ports: 1, bilge: 0.55 },
    parts: [['h', 24, 26.6, 0.4, 2.2], ['h', 70, 74.4, 0.56, 2.8, { glass: 1 }], ['f', 40.4, 7.8, 1.9, 1.7, { rake: 0.4 }], ['f', 67, 7.8, 1.8, 1.7, { rake: 0.4 }], ['m', 76, 17, 'pole', { rake: 0.4, yards: [10.4, 1.8] }], ['o', [54], 0.66, 6, 0.4], ['v', [76.4], 0.3, 0.35]],
    guns: [['ru75_50', [81, 17], 0, 0.05], ['ru450t', [62, 46.4, 34.6], 0, 0.05]],
  },
  {
    id: 'lovky', name: 'Lovky', cls: 'Lovky class', nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1906, dim: [56.6, 6.4, 2.2], t: [335, 350], kts: 27, power: '5,700 ihp, 2 shafts, triple expansion', crew: 67, range: '1,000 nm at 10 kts',
    blurb: 'French boats with a flying deck over the hull and four stub funnels in two pairs. They swept and laid mines in the Baltic all through the First World War.',
    hull: { z: [0, 1.6, 60, 1.6, 100, 2.6], rake: 0.4, bow: 'plumb', stern: 'round', ports: 1, bilge: 0.25 },
    parts: [['h', 9.6, 17.4, 0.44, 2.1, { r: 2 }], ['h', 24, 64, 0.5, 0.7], ['h', 68, 72, 0.5, 2.4], ['h', 72, 80, 0.5, 2, { r: 1 }], ['b', 68, 73.6, 0.6, 'fly', 1, { top: 5.9 }], ['f', 30.6, 5.4, 1.6, 1.5], ['f', 36.8, 5.4, 1.6, 1.5], ['f', 59.6, 5.4, 1.6, 1.5], ['f', 65.2, 5.4, 1.4, 1.4], ['m', 40, 17.8, 'pole', { yards: [12.4, 1] }], ['m', 69.6, 17.8, 'pole', { yards: [11, 1.4] }], ['o', [43.6], 0, 6, 0.6]],
    guns: [['ru75_50', 76.6, 0, 0.05], ['ru75_50', 12.6, 0, 0.05], ['ru450t', [52, 22], 0, 0.05]],
  },
  {
    id: 'khivinets', name: 'Khivinets', cls: 'Khivinets', nation: 'Russia', type: 'PG', role: 'Gun vessel', year: 1906, dim: [70.5, 11.3, 3.4], t: [1340, 1410], kts: 13.5, power: '1,400 ihp, 2 shafts, triple expansion', crew: 161, range: '4,000 nm at 8 kts',
    blurb: 'A gunboat with two tall masts, built to show the flag in the Persian Gulf. She was in the thick of the fighting in the Gulf of Riga in 1915, and as Krasnaya Zvezda she lasted into the 1940s.',
    hull: { z: [0, 5.2, 50, 5, 100, 5.8], rake: 1.2, over: 1, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true, bilge: 0.55 },
    parts: [['h', 20, 27.6, 0.5, 1.9], ['h', 36, 60, 0.4, 1], ['h', 63, 74, 0.5, 2.2], ['b', 68, 73.4, 0.56, 'fly', 1, { top: 11 }], ['f', 47.3, 12.8, 1.8, 1.7], ['f', 54.7, 12.8, 1.8, 1.7], ['m', 23.8, 41, 'pole', { gaff: 1, yards: [38.6, 1.8] }], ['m', 65.4, 40, 'pole', { at: 16, r: 0.9, yards: [19.8, 4.4, 38.4, 1.4] }], ['o', [14.6, 42, 58], 0.72, 7.5, 1.4], ['v', [44.6, 61], 0.3, 0.45]],
    guns: [['ru120_45', [82.4, 8], 0, 0.1], ['ru75_50c', [66.6, 53, 39.6, 26.4], 0, 0], ['uk47mm', [78, 32], 0.6, 0.05]],
  },
  {
    id: 'kubanets', name: 'Donets', cls: 'Kubanets class', nation: 'Russia', type: 'PG', role: 'Gun vessel', year: 1888, paint: 'victorian', dim: [67.2, 10.7, 3.7], t: [1224, 1393], kts: 13, power: '1,500 ihp, 2 shafts, triple expansion', crew: 180, range: '2,300 nm at 10 kts',
    blurb: 'Black Sea gunboats that carried two 8-inch guns side by side in the bows. A Turkish destroyer crept into Odessa and sank Donets on the first morning of the war in the Black Sea in 1914.',
    hull: { z: [0, 4.3, 67, 4.2, 100, 5.2], rake: 1.6, over: 2, form: 'cr', bow: 'ram', ports: 1, plank: true, bilge: 0.55 },
    parts: [['h', 45, 54, 0.4, 1.2], ['b', 55, 60, 0.6, 'fly', 1, { top: 8.6 }], ['f', 50.6, 10.4, 3.4, 2.2], ['m', 14, 25, 'pole', { rake: 1, gaff: 1 }], ['m', 41, 28.4, 'pole', { rake: 1, gaff: 1 }], ['m', 76, 25.8, 'pole', { rake: 1, gaff: 1 }], ['o', [12, 32, 50], 0.8, 7, 1.4], ['v', [47, 74], 0.28, 0.4]],
    guns: [['ru203_35', 68.6, 0.72, 0.05], ['ru6_35', 24.4, 0, 0.05], ['uk47mm', [84, 58, 38], 0.6, 0.05], ['uk18t', [80, 26], 0.5]],
  },
];
