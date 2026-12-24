import type { Plan } from './shipplan.ts';

/** Brazil, Chile and Argentina: ironclads and cruisers, 1875 to 1910. */
export const PLANS_LATIN6: Plan[] = [
  {
    id: 'riachuelo', name: 'Riachuelo', cls: 'Riachuelo', nation: 'Brazil', type: 'BB', role: 'Turret ship', year: 1884, paint: 'victorian', dim: [94.5, 15.85, 6], t: [5610, 6100], kts: 16.7, power: '7,300 ihp, 2 shafts, compound', crew: 367, range: '6,000 nm at 10 kts', arm: [280, 50, 254],
    blurb: 'When this ship reached Rio in 1884 no navy in the Americas had anything to match her, and the alarm in Washington helped the United States to order Texas and Maine. Her turrets stand en echelon, one on each side.',
    hull: { z: [0, 4, 19.7, 3.6, 20.7, 3.2, 72.6, 3.2, 73.6, 4, 100, 4.4], rake: -1.4, bow: 'ram', stern: 'round', plank: true, ports: 0, sd: 0.34 },
    parts: [['h', 2.4, 20.7, 0.62, 2.6, { deck: 1 }], ['h', 73.6, 95.9, 0.56, 2.4, { deck: 1 }], ['h', 37.5, 59.3, 0.5, 3, { deck: 1 }], ['h', 19.9, 38.4, 0.18, 0.4, { z: 6.2 }], ['h', 58.5, 74.6, 0.18, 0.4, { z: 6.2 }], ['f', 48.2, 12.4, 3, 2.8, { cap: 'flat', base: 3.4 }], ['f', 53, 14.6, 2.8, 2.8, { cap: 'flat', base: 3.4 }], ['b', 55.7, 58.9, 0.7, 'fly', 1, { top: 10.4 }], ['m', 16.7, 29, 'rig', { r: 6.4, gaff: 7 }], ['m', 42.5, 37, 'rig', { r: 8, gaff: 8 }], ['m', 81.3, 36.6, 'rig', { r: 8, sprit: 10 }], ['o', [9.6, 43.1, 85.8], 0.66, 8, 1.2], ['v', [39.6, 45.1], 0.2, 0.6]],
    guns: [['uk92_31t', 65.9, 0.46, 0.1, { side: 1, face: 0, arc: 150 }], ['uk92_31t', 30.3, 0.46, 0.1, { side: -1, face: 180, arc: 150 }], ['kr12_35', 91.9, 0, 0.1], ['kr12_35', [77.6, 17.7], 0.5, 0.1], ['kr12_35', 4.5, 0, 0.1], ['uk47mm', [55.3, 39.4], 0.42, 0.1], ['uk14t', 86.8, 0.4]],
  },
  {
    id: 'aquidaba', name: 'Aquidabã', cls: 'Aquidabã', nation: 'Brazil', type: 'BB', role: 'Turret ship', year: 1893, paint: 'victorian', dim: [85.4, 15.85, 5.6], t: [4921, 5200], kts: 15.8, power: '6,500 ihp, 2 shafts, compound', crew: 277, range: '5,000 nm at 10 kts', arm: [280, 50, 254],
    blurb: 'Flagship of the naval revolt of 1893, when she fought the forts of Rio for half a year. The gunboat Gustavo Sampaio torpedoed her in April 1894; she was raised, rebuilt, and blew up at anchor in 1906 with more than two hundred men.',
    hull: { z: [0, 3.3, 21.8, 2.9, 22.9, 2.7, 73.6, 2.7, 74.7, 3.2, 100, 3.4], rake: -1, bow: 'ram', stern: 'round', plank: true, ports: 0, sd: 0.34 },
    parts: [['h', 1.6, 21.8, 0.62, 2.4, { deck: 1 }], ['h', 74.7, 96.1, 0.56, 2.3, { deck: 1 }], ['h', 36, 61.2, 0.5, 2.8, { deck: 1 }], ['h', 20.9, 37.1, 0.18, 0.4, { z: 5.5 }], ['h', 60.3, 75.8, 0.18, 0.4, { z: 5.5 }], ['f', 52.5, 16.5, 3.4, 3.2, { cap: 'flat', base: 3 }], ['b', 57.1, 61, 0.7, 'fly', 1, { top: 10.1 }], ['m', 16.9, 25.6, 'rig', { r: 5, gaff: 6 }], ['m', 41.6, 31.1, 'rig', { r: 6.4, gaff: 7 }], ['m', 80.9, 31.1, 'rig', { r: 6.4, sprit: 9 }], ['o', [9.4, 45.4, 87.1], 0.66, 7, 1.2], ['v', [38, 47.5], 0.2, 0.6]],
    guns: [['uk92_31t', 67.7, 0.46, 0.1, { side: 1, face: 0, arc: 150 }], ['uk92_31t', 29, 0.46, 0.1, { side: -1, face: 180, arc: 150 }], ['kr12_35', [92.7, 3.8], 0, 0.1], ['kr12_35', 80.3, 0.5, 0.1], ['uk47mm', [56.7, 38.2, 18.4], 0.42, 0.1], ['uk14t', 87.1, 0.4]],
  },
  {
    id: 'solimoes', name: 'Solimões', cls: 'Javary class', nation: 'Brazil', type: 'BB', role: 'Seagoing monitor', year: 1875, paint: 'victorian', dim: [73.2, 17.4, 3.7], t: [3543, 3560], kts: 11, power: '2,200 ihp, 2 shafts, compound', crew: 135, range: '1,800 nm at 8 kts', arm: [305, 76, 305],
    blurb: 'French-built monitor with a metre of freeboard and two turrets of twelve-inch iron. Her sister Javary sank in the harbour of Rio during the revolt of 1893, shaken to pieces by her own guns.',
    hull: { z: [0, 1.1, 50.8, 1, 100, 1.2], rake: 0.2, bow: 'plumb', stern: 'round', plank: true, ports: 0, sd: 0.44 },
    parts: [['h', 0.9, 9.4, 0.4, 0.7], ['h', 86.6, 97.8, 0.4, 0.6], ['h', 36.8, 61.5, 0.4, 4.2, { deck: 1 }], ['h', 16.1, 21.3, 0.3, 3.3], ['h', 77, 79.9, 0.3, 3.3], ['f', 53.9, 10.7, 3.2, 3.2, { base: 1 }], ['m', 18.8, 23.4, 'pole', { gaff: 1 }], ['m', 40.6, 25, 'pole', { gaff: 1 }], ['m', 78.5, 23, 'pole', { yards: [13.5, 5], gaff: 1 }], ['b', 59.7, 62, 0.7, 'fly', 1, { top: 7.6 }], ['v', [46.8], 0.16, 0.8], ['o', [44.1, 54.1], 0.5, 7, 0.6]],
    guns: [['uk10mlt', [70.5, 28.4], 0, 0.1], ['uk47mm', [49.7, 39.1], 0.36, 0.05]],
  },
  {
    id: 'capitanprat', name: 'Capitán Prat', cls: 'Capitán Prat', nation: 'Chile', type: 'BB', role: 'Pre-dreadnought battleship', year: 1910, paint: 'white', dim: [100, 18.5, 7], t: [6901, 7300], kts: 19.5, power: '12,000 ihp, 2 shafts, triple expansion', crew: 480, range: '4,600 nm at 10 kts', arm: [300, 50, 275],
    blurb: 'French in every line, with her four big guns set in a lozenge and all her turrets worked by electricity, the first in the world. In the race with Argentina she was the strongest ship of South America. Shown with the taller funnels of 1910.',
    hull: { z: [0, 6.2, 40.5, 5.4, 80.5, 5.6, 100, 6.2], rake: -2, bow: 'ram', stern: 'round', plank: true, ports: 2, sd: 0.4 },
    parts: [['h', 26.5, 80.1, 0.56, 2.4, { deck: 1 }], ['h', 54.5, 76.5, 0.4, 1], ['f', 68.1, 18.8, 3.6, 3.4, { cap: 'flat', base: 2 }], ['f', 59.1, 18.8, 3.8, 3.4, { cap: 'flat', base: 2 }], ['m', 75.1, 33.2, 'fight', { at: 23.6, r: 1.6, yards: [26.2, 3] }], ['m', 30.9, 31.8, 'fight', { at: 23.8, r: 1.6, yards: [26.2, 2.6], gaff: 1 }], ['b', 75.9, 79.7, 0.6, 'open', 1, { top: 13.2 }], ['h', 28.5, 33.5, 0.4, 2.2], ['o', [63.5, 45.5, 39.5], 0.62, 9, 1], ['v', [72.1, 63.7, 54.5], 0.24, 0.8], ['l', [29.9, 77.5], 0.12, 1]],
    guns: [['de24_35', [89.1, 18.5], 0, 0.1], ['de24_35', 50.5, 0.86, 0.1], ['cn120_45t', [80.5, 27.9], 0.76, 0.1], ['us57_45', [71.5, 56.9, 36.5], 0.5, 0.1], ['uk47mm', [96.5, 5.5], 0.4, 0.1], ['uk18t', 40.5, 0.6]],
  },
  {
    id: 'esmeralda83', name: 'Esmeralda (1884)', cls: 'Esmeralda', nation: 'Chile', type: 'CL', role: 'Protected cruiser', year: 1884, paint: 'victorian', dim: [82.3, 12.8, 5.6], t: [2950, 3050], kts: 18.3, power: '6,803 ihp, 2 shafts, compound', crew: 296, range: '6,000 nm at 10 kts', arm: [0, 51, 51],
    blurb: 'The first protected cruiser, and the start of a trade that made the Elswick yard rich. George Rendel gave her an arched steel deck in place of a belt and two ten-inch guns. Japan bought her in 1894 and called her Izumi.',
    hull: { z: [0, 3.9, 41.6, 3.5, 100, 4], rake: -1.4, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 0, sd: 0.34 },
    parts: [['h', 16.6, 71.6, 0.62, 2.3, { deck: 1 }], ['f', 60.2, 12.2, 3.6, 3.4, { base: 2.6 }], ['f', 44.4, 12.2, 3.6, 3.4, { base: 2.6 }], ['m', 67.3, 25.8, 'fight', { at: 17.7, r: 1.3, yards: [20.1, 3], gaff: 1 }], ['m', 23.5, 24.9, 'fight', { at: 17.1, r: 1.2, yards: [19.4, 3], gaff: 1 }], ['b', 68.2, 71, 0.6, 'fly', 1, { top: 9.3 }], ['o', [63.5, 35.5, 21.3], 0.6, 8, 0.8], ['v', [54.8, 50.1, 39.6], 0.24, 0.6]],
    guns: [['uk10_32', [78.1, 12.6], 0, 0.1], ['uk6_26', [55.4, 42.6, 28.4], 0.84, 0.1], ['uk47mm', [72, 48.7, 17.2], 0.7, 0.1], ['uk14t', [35.5], 0.6]],
  },
  {
    id: 'chacabuco', name: 'Chacabuco', cls: 'Chacabuco', nation: 'Chile', type: 'CL', role: 'Protected cruiser', year: 1902, paint: 'victorian', dim: [109.7, 14.2, 5.2], t: [4160, 4300], kts: 24, power: '15,500 ihp, 2 shafts, triple expansion', crew: 400, range: '4,000 nm at 10 kts', arm: [0, 114, 114],
    blurb: 'Built by Armstrong on speculation as Fourth of July, a sister of the Japanese Takasago, and bought by Chile in 1902 as tempers rose over the Andes. She served for half a century, and rang in another war with 6-inch guns.',
    hull: { z: [0, 4.4, 30, 4.1, 71, 4.4, 72.4, 5.6, 100, 6.4], rake: -0.6, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 21, 26, 0.6, 2.2, { deck: 1 }], ['h', 42, 68, 0.4, 1.4, { deck: 1 }], ['f', 50.6, 15.2, 3.2, 3.2, { rake: 1, cap: 'band', base: 1.6 }], ['f', 62.2, 15.4, 3.2, 3.2, { rake: 1, cap: 'band', base: 1.6 }], ['m', 30.6, 30.3, 'fight', { at: 10.5, r: 1.3, rake: 2.6, yards: [20.1, 2], gaff: 1 }], ['m', 74.6, 31.7, 'fight', { at: 13, r: 1.2, rake: 2.6, yards: [21.3, 3], gaff: 1 }], ['b', 75.6, 79, 0.6, 'open', 1, { top: 11.5 }], ['o', [38, 55.6, 68], 0.74, 9, 1.4], ['v', [27.4, 47, 56, 58, 71], 0.24, 0.8]],
    guns: [['jp203_40', [88.6, 18.6], 0, 0.1], ['uk47_40p', [62.4, 48.8, 36, 25.2], 0.84, 0.05], ['uk47_40p', 75, 0.76, 0.05], ['us57_45', [94, 82, 56, 42, 10], 0.68, 0.1], ['uk18t', [66], 0.6]],
  },
  {
    id: 'cochrane', name: 'Almirante Cochrane', cls: 'Almirante Cochrane class', nation: 'Chile', type: 'BB', role: 'Central battery ironclad', year: 1879, paint: 'victorian', dim: [64, 13.9, 6.7], t: [3560, 3650], kts: 12.7, power: '3,000 ihp, 2 shafts, compound', crew: 300, range: '1,900 nm at 10 kts', arm: [229, 0, 203],
    flush: 1, blurb: 'Off Punta Angamos on 8 October 1879 she closed the Peruvian Huáscar to a few hundred metres, killed Admiral Grau with an early shot and took the turret ship in an hour and a half. That settled who would rule the coast.',
    hull: { z: [0, 4.8, 32.5, 4.5, 72.5, 4.4, 91.3, 4.9, 100, 5.3], rake: -1.2, over: 1.6, bow: 'ram', stern: 'round', plank: true, ports: 1, sd: 0.4 },
    parts: [['h', 16.7, 20.7, 0.4, 1.2], ['h', 50.6, 58.4, 0.36, 0.8], ['h', 60.7, 64.9, 0.6, 1.6], ['f', 54.4, 12.2, 2.4, 2.2, { rake: 0.4 }], ['m', 14.8, 28.5, 'rig', { r: 5, gaff: 6 }], ['m', 39.8, 33.1, 'rig', { r: 7.4, gaff: 7 }], ['m', 79.1, 32, 'rig', { r: 7.4, sprit: 8 }], ['o', [8.9, 34.8, 52.5], 0.88, 7, 1], ['v', [48.5, 59.5], 0.24, 0.5]],
    guns: [['uk9mlc', [44.7, 61.4, 71.8], 0, -1.8], ['uk5ml', 84.2, 0.4, 0.1], ['uk47mm', [25.4, 66.1], 0.6, 0.1]],
  },
  {
    id: 'laplata74', name: 'El Plata', cls: 'El Plata class', nation: 'Argentina', type: 'BB', role: 'River monitor', year: 1875, paint: 'victorian', dim: [56.7, 13.4, 3.2], t: [1500, 1535], kts: 9.5, power: '750 ihp, 2 shafts, compound', crew: 200, range: '1,500 nm at 8 kts', arm: [152, 0, 229],
    blurb: 'One of a pair of small turret ships that President Sarmiento ordered from Laird to guard the mouth of the River Plate. They crossed the Atlantic with bulwarks built up, and came through several revolutions.',
    hull: { z: [0, 1.5, 51.6, 1.4, 100, 1.6], rake: 0, bow: 'plumb', stern: 'round', plank: true, ports: 0, sd: 0.42 },
    parts: [['h', 3.7, 41.4, 0.46, 1.9, { deck: 1 }], ['h', 52.9, 98.3, 0.42, 1.9, { deck: 1 }], ['f', 36.1, 8.6, 2, 1.9, { base: 0.6 }], ['b', 53.8, 57, 0.6, 'fly', 1, { top: 6.7 }], ['m', 28, 18.1, 'pole', { yards: [12, 2.4], gaff: 1 }], ['m', 63.1, 16, 'pole', { yards: [10.9, 3] }], ['o', [9.8, 26.5], 0.7, 6, 1.2], ['v', [24.1, 33, 38.6], 0.14, 0.5]],
    guns: [['uk8mlt', 47.2, 0, 0.1], ['uk5ml', [88.5, 7.2], 0, 0.1], ['uk47mm', [71.1, 19.1], 0.36, 0.1]],
  },
  {
    id: 'patagonia', name: 'Patagonia', cls: 'Patagonia', nation: 'Argentina', type: 'CL', role: 'Protected cruiser', year: 1887, paint: 'victorian', dim: [65, 10, 3.9], t: [1450, 1530], kts: 14, power: '2,730 ihp, 2 shafts, compound', crew: 210, range: '3,000 nm at 10 kts', arm: [0, 38, 102],
    blurb: 'A ten-inch gun on fifteen hundred tons, built at Trieste for the shallow estuaries of the south. Patagonia went on as a survey ship and transport after 1909 and was still afloat in 1930.',
    hull: { z: [0, 2.6, 54.3, 2.5, 98.2, 2.8], rake: -1, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1, over: 1 },
    parts: [['h', 10.5, 77.4, 0.74, 2.5, { deck: 1 }], ['f', 52.5, 12.1, 2.4, 2.4], ['m', 27.9, 24.6, 'rig', { r: 6, gaff: 5 }], ['m', 71.2, 24.8, 'rig', { r: 6, gaff: 5, sprit: 0.01 }], ['b', 73.4, 76.9, 0.6, 'fly', 1, { top: 9.1 }], ['o', [20.2, 40, 58], 0.72, 7, 0.8], ['v', [47.7, 62], 0.24, 0.5]],
    guns: [['uk10_32', 84.6, 0, 0.1], ['uk6_26', 49.7, 0.9, 0.1], ['uk6_26', 6.2, 0, 0.1], ['uk47mm', [65.3, 33.4, 14.7], 0.6, 0.1]],
  },
];
