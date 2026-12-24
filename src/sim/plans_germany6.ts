import type { Plan } from './shipplan.ts';

/** The Imperial German Navy: torpedo boats by group, a minelayer and the battleships before Tirpitz. */
export const PLANS_GERMANY6: Plan[] = [
  {
    id: 'v186', name: 'V 186', cls: 'V 180 class', nation: 'Germany', type: 'DD', role: 'Torpedo boat', year: 1911, dim: [73.9, 7.9, 3.1], t: [666, 775], kts: 32, power: '18,000 shp, 2 shafts', crew: 84, range: '1,250 nm at 17 kts',
    blurb: 'The last of the big coal-burning boats before the Fleet asked for something smaller. The guns took second place to the torpedo in every German boat of the time.',
    hull: { z: [0, 1.8, 74, 1.9, 82, 3.9, 100, 4], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 16.4, 19.6, 0.42, 2.4], ['l', [17.4], 0, 0.3], ['m', 33.6, 21, 'pole', { rake: -0.6, yards: [16, 1.6] }], ['h', 43.6, 50.4, 0.34, 1], ['f', 46.4, 7.6, 2.4, 2, { cap: 'flat' }], ['h', 62.4, 66, 0.4, 1.7], ['f', 68.2, 7.8, 2.4, 2, { cap: 'flat' }], ['b', 70.4, 75, 0.5, 'open', 1, { top: 6 }], ['m', 72, 19, 'pole', { yards: [14, 1.4] }], ['l', [74.2], 0, 0.6], ['o', [46], 0.8, 6, 0.3], ['v', [39.6, 60], 0.2, 0.4]],
    guns: [['de88tb', 82.6, 0, 0.1], ['de88tb', 12.6, 0, 0.1], ['det1', [24.6, 54.4], 0, 0.1], ['det1', 79.8, 0.7, 0, { face: 70, arc: 32, side: 1 }], ['det1', 77.4, 0.7, 0, { face: 70, arc: 32, side: -1 }]],
  },
  {
    id: 'v1', name: 'V 1', cls: 'V 1 class', nation: 'Germany', type: 'DD', role: 'Torpedo boat', year: 1912, dim: [71.1, 7.6, 3.1], t: [569, 697], kts: 32, power: '17,000 shp, 2 shafts', crew: 74, range: '1,190 nm at 17 kts',
    blurb: 'Made smaller to turn inside the battle line, and disliked at once: the men called them cripples, because they were wet and rolled badly. The next groups went back to the old size.',
    hull: { z: [0, 2, 76, 2, 83, 3.7, 100, 3.4], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 18.4, 21.2, 0.42, 2.4], ['l', [19.4], 0, 0.3], ['m', 33.6, 18.4, 'pole', { rake: -0.8, yards: [14, 1.6] }], ['h', 50.6, 54.8, 0.34, 0.9], ['f', 52.8, 7.4, 2.5, 2, { cap: 'flat' }], ['h', 62.4, 65.2, 0.4, 1.5], ['f', 67, 7.4, 2.5, 2, { cap: 'flat' }], ['b', 68.8, 73, 0.5, 'open', 1, { top: 5.8 }], ['m', 69.6, 16, 'pole', { yards: [12, 1.4] }], ['l', [71.8], 0, 0.6], ['o', [35.4], 0.78, 6, 0.3], ['v', [39.2, 59.6], 0.2, 0.4]],
    guns: [['de88tb', 85, 0, 0.1], ['de88tb', 11.6, 0, 0.1], ['det1', [27, 46], 0, 0.1], ['det1', 78.9, 0.7, 0, { face: 70, arc: 32, side: 1 }], ['det1', 76.5, 0.7, 0, { face: 70, arc: 32, side: -1 }]],
  },
  {
    id: 's49', name: 'S 49', cls: 'S 49 class', nation: 'Germany', type: 'DD', role: 'Torpedo boat', batch: ['v29', 'Mobilisation type', 'Bigger bridge and forward funnel, and three 10.5 cm guns in place of the 8.8 cm.'], year: 1917, dim: [79.6, 8.4, 2.8], t: [802, 1074], kts: 34, power: '24,000 shp, 2 shafts', crew: 85, range: '1,605 nm at 17 kts',
    blurb: 'Ordered when the war began and built as fast as the yards could go. S 50 sank the British destroyer Simoom in the ice of January 1917; most of the others went to the bottom of Scapa Flow in 1919.',
    hull: { z: [0, 2.8, 8.6, 2.8, 9.4, 2.1, 75, 2.1, 82, 4.3, 100, 3.8], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 15.8, 19, 0.44, 2.6, { r: 1 }], ['l', [17], 0, 0.9], ['m', 18.7, 21, 'pole', { yards: [15.6, 1.6] }], ['h', 29, 33.4, 0.36, 1.8], ['h', 33.4, 34.8, 0.24, 2.6], ['f', 46.6, 7.9, 2.7, 2.2, { cap: 'flat' }], ['h', 58, 61, 0.36, 1.6], ['f', 63.4, 10.6, 2.6, 2.2, { cap: 'flat' }], ['b', 65.4, 70, 0.52, 'open', 1, { top: 8 }], ['m', 67.2, 20, 'pole', { yards: [15.4, 1.6] }], ['l', [69.4], 0, 0.9], ['o', [55], 0.78, 6, 0.3], ['v', [51.4, 59.4], 0.2, 0.4]],
    guns: [['de105_45', [79.4, 31, 12.4], 0, [0.1, 0.1, 0.1]], ['det2', [24, 39.7], 0, 0.1], ['det1', 74.4, 0.56, 0], ['minexvii', 5, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'h145', name: 'H 145', cls: 'H 145 class', nation: 'Germany', type: 'DD', role: 'Torpedo boat', batch: ['v29', 'Long forecastle type', 'The forecastle carried back to the bridge, and guns of 10.5 cm.'], year: 1918, dim: [84.5, 8.4, 3.4], t: [990, 1147], kts: 34, power: '24,000 shp, 2 shafts', crew: 105, range: '2,780 nm at 14 kts',
    blurb: 'The last boats to reach the High Seas Fleet, and the best sea boats. H 145 was raised from Scapa Flow; her sisters became the French Rageot de la Touche and Delage and lasted until 1935.',
    hull: { z: [0, 2.1, 69, 2.2, 69, 4, 100, 4.4], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 14.8, 19.6, 0.4, 2.5, { r: 1 }], ['l', [16.6], 0, 0.9], ['m', 18.8, 15.4, 'pole', { yards: [11.6, 1.6] }], ['h', 28.6, 34, 0.4, 2.2], ['h', 35.4, 37.4, 0.24, 2.6], ['f', 52, 8.7, 2.7, 2.2, { cap: 'flat' }], ['h', 56, 62.6, 0.36, 1.8], ['f', 65, 10.4, 2.8, 2.2, { cap: 'flat' }], ['b', 68, 73, 0.52, 'open', 1, { top: 9.4 }], ['m', 70, 27, 'pole', { yards: [19, 2.4] }], ['l', [72.4], 0, 0.9], ['o', [59], 0.78, 6, 0.3], ['v', [48.4, 55], 0.2, 0.4]],
    guns: [['de105_45', [78, 31.2, 11], 0, [0.1, 0.1, 0.1]], ['det2', [24.6, 42], 0, 0.1], ['minexvii', 5, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'b97', name: 'B 98', cls: 'B 97 class', nation: 'Germany', type: 'DD', role: 'Large torpedo boat', year: 1915, dim: [98, 9.4, 3.4], t: [1374, 1843], kts: 36.5, power: '40,000 shp, 2 shafts', crew: 114, range: '2,600 nm at 20 kts',
    blurb: 'Built round turbines ordered by Russia for her Novik type and seized in August 1914. B 98 carried the mail to the interned fleet at Scapa Flow and was seized there herself the day the others were scuttled.',
    hull: { z: [0, 2.3, 76, 2.4, 82, 4.3, 100, 4.6], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 15.6, 19.4, 0.42, 2.6, { r: 1 }], ['l', [17.6], 0, 0.6], ['m', 22, 24, 'pole', { rake: -0.8, yards: [18, 2] }], ['h', 30.6, 32.4, 0.24, 2.4], ['h', 40.6, 47, 0.36, 0.9], ['f', 43.6, 9.2, 2.6, 2.2, { cap: 'flat' }], ['h', 55, 59.4, 0.4, 1.2], ['f', 57.4, 9.2, 3.2, 2.2, { cap: 'flat' }], ['h', 63.6, 69, 0.42, 1.9], ['f', 71, 9.2, 2.6, 2.2, { cap: 'flat' }], ['b', 73, 77.2, 0.52, 'open', 1, { top: 7.6 }], ['m', 74, 21, 'pole', { yards: [16, 2] }], ['l', [76.6], 0, 0.6], ['o', [64.6], 0.8, 6.5, 0.3], ['v', [51.6, 61], 0.24, 0.4]],
    guns: [['de105_45', [86, 49.4, 13], 0, [0.1, 0.1, 0.1]], ['de105_45', 53.2, 0, 0.1], ['det2', [26.4, 36.4], 0, 0.1], ['det1', 80.8, 0.7, 0, { face: 70, arc: 32, side: 1 }], ['det1', 79, 0.7, 0, { face: 70, arc: 32, side: -1 }], ['minexvii', 5, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'albatross07', name: 'SMS Albatross', cls: 'Nautilus class, second ship', nation: 'Germany', type: 'PG', role: 'Minelayer', year: 1908, dim: [100.9, 11.2, 4.4], t: [2208, 2506], kts: 20, power: '6,600 ihp, 2 shafts, triple expansion', crew: 208, range: '3,680 nm at 9 kts',
    blurb: 'With Nautilus, among the first ships built only to lay mines. Russian cruisers shelled her ashore on neutral Gotland in July 1915, and Sweden interned what was left of the crew.',
    hull: { z: [0, 3.7, 8, 3.4, 69, 3.4, 69, 5.2, 100, 5.8], rake: 3, bow: 'clipper', stern: 'counter', sd: 0.38, ports: 1, plank: true },
    parts: [['h', 31.6, 35.4, 0.4, 2.6], ['l', [33.8], 0, 0.3], ['m', 32, 40, 'pole', { at: 19, r: 0.5, yards: [31, 4] }], ['h', 46, 51.4, 0.4, 1.6], ['f', 48.4, 15.4, 3.2, 3, { cap: 'flat' }], ['h', 58, 63.4, 0.4, 1.6], ['f', 60.6, 15.4, 3.2, 3, { cap: 'flat' }], ['b', 72, 79, 0.56, 'open', 1, { top: 9.8 }], ['m', 71, 40, 'pole', { at: 19, r: 0.5, yards: [31, 4] }], ['l', [78], 0, 0.6], ['k', 31, 0, 6, -8, 0.4], ['o', [24.4, 55.6], 0.8, 8, 1.6], ['v', [40, 43, 53.6, 67], 0.3, 0.5]],
    guns: [['de88tb', [83, 17], 0, 0.1], ['mineemc', 7, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'kbrandenburg', name: 'SMS Brandenburg', cls: 'Brandenburg class, 1893', nation: 'Germany', type: 'BB', role: 'Pre-dreadnought', year: 1893, dim: [115.7, 19.5, 7.9], t: [10013, 10670], kts: 16.5, power: '10,200 ihp, 2 shafts, triple expansion', crew: 568, range: '4,300 nm at 10 kts', arm: [400, 60, 120, 0.05],
    blurb: 'Six heavy guns on the centre line when every other battleship had four. The class went to China in 1900; two were sold to Turkey, where the British submarine E 11 sank Barbaros Hayreddin in 1915.',
    hull: { z: [0, 4.4, 27, 4.4, 27, 6.3, 100, 6.2], rake: -2, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.8 },
    parts: [['h', 23, 27, 0.4, 5.2, { r: 1 }], ['h', 27, 33.6, 0.5, 2.8, { r: 1, deck: 1 }], ['m', 26.4, 38, 'fight', { at: 22.6, r: 1.3, yards: [] }], ['h', 48.6, 73, 0.62, 2.6, { deck: 1 }], ['f', 51.4, 17.6, 3.3, 3, { cap: 'flat' }], ['f', 60.6, 17.6, 3.3, 3, { cap: 'flat' }], ['b', 65.4, 72.4, 0.5, 'open', 1, { top: 12.6 }], ['m', 68.6, 38, 'fight', { at: 22.6, r: 1.3, yards: [25, 6] }], ['l', [71.6], 0.2, 0.6], ['k', 55.8, 0.3, 6, 7, 0.4], ['o', [31, 56.4, 63], 0.56, 9, 0.5], ['v', [49.6, 55.8, 64.6], 0.24, 0.6], ['n', 14, 86]],
    guns: [['de28_40k', [79.4, 41, 18], 0, [1.2, 0.4, 1.6]], ['de105_40', [63, 58, 53], 0.8, 0.1], ['de88tb', [70, 30], 0.7, 0.1], ['de88tb', [90, 7], 0.42, 0.1]],
  },
  {
    id: 'kfriedrich', name: 'SMS Kaiser Friedrich III', cls: 'Kaiser Friedrich III class', nation: 'Germany', type: 'BB', role: 'Pre-dreadnought', year: 1898, dim: [125.3, 20.4, 8.3], t: [11097, 11785], kts: 17.5, power: '14,000 ihp, 3 shafts, triple expansion', crew: 651, range: '3,420 nm at 10 kts', arm: [300, 65, 250, 0.05],
    blurb: 'Five ships named after emperors that set the German pattern of lighter heavy guns and a forest of 15 cm behind them. They were already second-line ships when the war began.',
    hull: { z: [0, 3.5, 23.4, 3.5, 23.4, 6, 100, 6], rake: -2, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.9 },
    parts: [['h', 23.6, 81, 0.68, 2.6, { deck: 1 }], ['h', 28, 71, 0.44, 2.4, { deck: 1 }], ['m', 32, 46, 'fight', { at: 23, r: 1.3, yards: [31, 5] }], ['f', 43, 23, 4.6, 3.6, { cap: 'flat' }], ['f', 60.4, 23, 4.6, 3.6, { cap: 'flat' }], ['b', 64.4, 71, 0.42, 'open', 1, { top: 15.4 }], ['m', 67.6, 46, 'fight', { at: 23, r: 1.3, yards: [31, 5] }], ['l', [70.6], 0.2, 0.6], ['k', 48, 0.4, 7, 8, 0.4], ['o', [37.4, 52], 0.5, 10, 0.5], ['v', [48, 56.4], 0.26, 0.6], ['n', 14, 88]],
    guns: [['de24_40t', [77.4, 17], 0, [0.4, 0.4]], ['de15_45c', [70, 58, 47, 36], 0, 0], ['de15_45c', [66, 58, 50, 39, 30], 0, -2.6], ['de88tb', [68, 56, 44, 30], 0.41, 0.1], ['de88tb', [87, 7], 0.42, 0.1], ['det1b', 60, 0.6]],
  },
  {
    id: 'siegfried', name: 'SMS Siegfried', cls: 'Siegfried class', nation: 'Germany', type: 'BB', role: 'Coast defence ship', year: 1890, dim: [79, 14.9, 5.7], t: [3500, 3741], kts: 14.5, power: '5,000 ihp, 2 shafts, triple expansion', crew: 276, range: '1,490 nm at 10 kts', arm: [240, 30, 200],
    blurb: 'Eight little armoured ships named mostly after heroes of the sagas, meant to guard the mouth of the Kiel Canal. Two of their three heavy guns stood side by side on the forecastle.',
    hull: { z: [0, 2.3, 31, 2.3, 31, 4.6, 100, 5], rake: -1.4, bow: 'ram', stern: 'round', sd: 0.38, ports: 2, plank: true, full: 1.8 },
    parts: [['h', 24, 31, 0.4, 4.6], ['h', 31, 36, 0.4, 2.4], ['m', 30, 21, 'pole', { r: 0.5, yards: [16.6, 2.4] }], ['h', 54, 60, 0.36, 1], ['f', 57.4, 16, 3.8, 3.4, { cap: 'flat' }], ['h', 68, 75, 0.5, 2.2, { r: 1 }], ['b', 69, 74.4, 0.5, 'open', 1, { top: 10.6 }], ['m', 64.6, 34, 'pole', { at: 25, r: 0.7, yards: [26.4, 5] }], ['l', [73.6], 0, 0.6], ['o', [47, 63], 0.6, 8, 1.4], ['v', [40, 52], 0.2, 0.5], ['n', 14, 84]],
    guns: [['de24_35', 81.6, 0.5, 0.8], ['de24_35', 18.6, 0, 1.6], ['de88tb', [71, 50, 40], 0.86, 0.1], ['de88tb', 27.6, 0.24, 0.1]],
  },
  {
    id: 'sachsen78', name: 'SMS Sachsen', cls: 'Sachsen class, 1878', nation: 'Germany', type: 'BB', role: 'Ironclad', year: 1878, dim: [98.2, 18.4, 6.5], t: [7635, 7677], kts: 13.5, power: '5,000 ihp, 2 shafts', crew: 317, range: '1,940 nm at 10 kts', arm: [254, 65, 254, 0.05],
    blurb: 'Germany\'s first big warships without sails, called cement works after their four chimneys set in a square. Two guns fired over the bow from a barbette and four stood at the corners of an open battery.',
    hull: { z: [0, 4.6, 63, 4.6, 63, 5.4, 100, 5.2], rake: -2, bow: 'ram', stern: 'round', sd: 0.38, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 34, 43, 0.4, 2.2, { deck: 1 }], ['m', 38.6, 40, 'fight', { at: 23, r: 0.8, yards: [28, 5] }], ['h', 52.6, 64, 0.46, 2.2, { deck: 1 }], ['f', 55.4, 15.4, 2.4, 2.4, { cap: 'flat', y: 0.24 }], ['f', 61.6, 15.4, 2.4, 2.4, { cap: 'flat', y: 0.24 }], ['h', 9, 18, 0.4, 2], ['h', 46.6, 51, 0.5, 2.4], ['b', 47, 50.8, 0.7, 'open', 1, { top: 10 }], ['o', [12.6, 40], 0.66, 9, 1.4], ['v', [52, 65.4], 0.2, 0.5]],
    guns: [['uk10_32', 71, 0.3, 0.9], ['uk10_32', [45, 28.4], 0.8, 0.1], ['de88_45', [83, 58], 0.8, 0.1], ['de88_45', 5, 0.4, 0.1]], labels: { main: '26 cm guns' },
  },
];
