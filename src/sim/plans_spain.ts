import type { Plan } from './shipplan.ts';

/** Spain and Portugal: ironclads, cruisers and torpedo craft, 1866 to 1914. */
export const PLANS_SPAIN: Plan[] = [
  {
    id: 'numancia', name: 'Numancia', cls: 'Numancia', nation: 'Spain', type: 'BB', role: 'Broadside ironclad', year: 1866, paint: 'victorian', dim: [98, 17.4, 8.2], t: [7189, 7300], kts: 12, power: '3,700 ihp, 1 shaft, simple expansion', crew: 590, range: '3,000 nm at 8 kts', arm: [130, 0, 120],
    flush: 1, blurb: 'She fought the forts of Callao on 2 May 1866 and went home the long way, the first ironclad to sail round the world. Forty 68-pounders stood behind her iron, and she was still in service in 1912.',
    hull: { z: [0, 7.9, 22.7, 6.7, 56.8, 6.2, 79.5, 6.6, 100, 8.5], rake: -1.4, over: 2, bow: 'ram', stern: 'round', plank: true, ports: 0, sd: 0.36 },
    parts: [['h', 50, 59.5, 0.4, 0.8], ['h', 20, 23.9, 0.4, 1.8], ['h', 73.4, 77.3, 0.4, 1.6], ['f', 54.7, 11.9, 4.7, 3], ['m', 18.2, 41.7, 'rig', { r: 9.4, gaff: 10 }], ['m', 41.9, 52, 'rig', { r: 12 }], ['m', 79, 50.9, 'rig', { r: 11.6, sprit: 11 }], ['o', [28.4, 64.3], 0.88, 10, 1.4], ['v', [46.6, 61.8], 0.2, 0.45]],
    guns: [['uk68c', [9.8, 13.9, 18.1, 22.2, 26.3, 30.3, 34.5, 38.9, 43.2, 47.4, 51.6, 55.8, 60, 64.1, 68.2, 72.4, 76.4, 80.5, 84.5, 88.5], 0, -2]],
  },
  {
    id: 'vitoria', name: 'Vitoria', cls: 'Vitoria', nation: 'Spain', type: 'BB', role: 'Central battery ironclad', year: 1888, paint: 'victorian', dim: [98, 17.4, 8.1], t: [7135, 7250], kts: 12, power: '4,500 ihp, 1 shaft, simple expansion', crew: 561, range: '2,400 nm at 10 kts', arm: [140, 0, 130],
    flush: 1, blurb: 'Built on the Thames and for a time the most powerful ship in the Spanish navy. In the Cantonalist rising of 1873 rebels seized her, a German frigate took her from them, and she then helped to blockade Cartagena.',
    hull: { z: [0, 6.3, 15.9, 6.3, 54.1, 6.7, 76, 7.5, 100, 8], rake: -1.4, over: 1.6, bow: 'ram', stern: 'round', plank: true, ports: 1, sd: 0.36 },
    parts: [['h', 52.6, 65.7, 0.4, 0.8], ['h', 46.5, 50.9, 0.44, 1.8], ['f', 63.1, 13.4, 1.9, 1.9], ['f', 55.5, 13.2, 1.9, 1.9], ['m', 18.3, 39.6, 'rig', { r: 8, gaff: 9 }], ['m', 43, 49.2, 'rig', { r: 11, gaff: 9 }], ['m', 76.2, 48.8, 'rig', { r: 11, sprit: 10 }], ['o', [10.5, 29.5], 0.88, 9, 1.2], ['v', [59.6, 47.6], 0.24, 0.45]],
    guns: [['uk9mlc', [56.9, 48.7, 40.4, 32.3], 0, -1.6], ['uk7ml', [49.8, 82.5], 0.66, 0.1], ['uk7ml', 7.2, 0, 0.1], ['us57_45', [36.7, 69.4, 91.3], 0.8, 0.1], ['uk14t', 76, 0.5]],
  },
  {
    id: 'arapiles', name: 'Arapiles', cls: 'Arapiles', nation: 'Spain', type: 'BB', role: 'Broadside ironclad', year: 1870, paint: 'victorian', dim: [87, 16.5, 7.4], t: [5700, 5750], kts: 8, power: '2,400 ihp, 1 shaft, simple expansion', crew: 537, range: '2,000 nm at 8 kts', arm: [114, 0, 114],
    flush: 1, blurb: 'A wooden frigate that was given an iron belt while she stood on the slip at Blackwall. She was at New York for repairs in the Virginius crisis of 1873, when the American fleet had nothing that could have fought her.',
    hull: { z: [0, 6.1, 21.7, 5.6, 52.8, 5.3, 77.7, 5.9, 99.6, 6.9], rake: -0.6, over: 1.6, bow: 'plumb', stern: 'round', plank: true, ports: 0, sd: 0.38 },
    parts: [['h', 52.8, 60.3, 0.4, 0.8], ['h', 46.1, 50.3, 0.4, 1.5], ['f', 56.5, 13.7, 2.8, 2.6], ['m', 16.1, 39.6, 'rig', { r: 8, gaff: 9 }], ['m', 43.3, 48.4, 'rig', { r: 10.4 }], ['m', 82.4, 47, 'rig', { r: 9.6, sprit: 12 }], ['o', [16.3, 27.9, 57.3], 0.9, 8, 1.2], ['v', [52.1, 64], 0.2, 0.4]],
    guns: [['uk10mlc', 48.6, 0, -1.4], ['uk8mlc', [21.9, 30.6, 39.6, 57.5, 66.5, 75.3, 84.2], 0, -1.4], ['uk7ml', 91.4, 0.3, 0.1]],
  },
  {
    id: 'zaragoza', name: 'Zaragoza', cls: 'Zaragoza', nation: 'Spain', type: 'BB', role: 'Central battery ironclad', year: 1880, paint: 'victorian', dim: [88, 16.6, 7.8], t: [5530, 5600], kts: 8, power: '1,900 ihp, 1 shaft, simple expansion', crew: 500, range: '1,700 nm at 8 kts', arm: [133, 0, 130],
    flush: 1, blurb: 'The first ironclad built in Spain, at the yard of Cartagena, with a wooden hull. Reshaped about 1880 around four 9-inch Armstrong guns and a pair in sponsons, she served chiefly in home waters and as a school ship.',
    hull: { z: [0, 5.8, 19.7, 5.5, 34.6, 5.3, 80.4, 5.9, 80.7, 7.3, 99.9, 7.6], rake: -0.4, over: 1.6, bow: 'plumb', stern: 'round', plank: true, ports: 0, sd: 0.38 },
    parts: [['h', 52.8, 60, 0.4, 0.8], ['h', 48.3, 52.1, 0.46, 1.7], ['f', 56.2, 13.6, 2.4, 2.4], ['m', 15.7, 39.6, 'rig', { r: 8.6, gaff: 9 }], ['m', 43.2, 48.6, 'rig', { r: 11 }], ['m', 81.7, 47.6, 'rig', { r: 10, sprit: 13 }], ['o', [27.6, 40.8, 59], 0.9, 8, 1.2], ['v', [47.1, 63.3], 0.2, 0.4]],
    guns: [['uk9mlc', [52.7, 43.8], 0, -1.2], ['it164c', [70.4, 61.6, 35, 25.9], 0, -1.2], ['uk7ml', [37.6, 67], 0.76, 0.1], ['uk7ml', 89.4, 0.3, 0.1]],
  },
  {
    id: 'rcristina', name: 'Reina Cristina', cls: 'Alfonso XII class', nation: 'Spain', type: 'CL', role: 'Unprotected cruiser', year: 1898, paint: 'victorian', dim: [84.8, 13.2, 6.1], t: [3042, 3090], kts: 16, power: '4,400 ihp, 1 shaft, compound', crew: 370, range: '4,000 nm at 10 kts', arm: [0, 0, 0],
    blurb: 'Admiral Montojo\'s flagship at Manila Bay on 1 May 1898. She left the line to close the Americans, was raked by eight-inch shells that killed or wounded half her crew, and was scuttled in shallow water.',
    hull: { z: [0, 4.8, 19.4, 4.5, 19.4, 3.7, 77.9, 3.9, 77.9, 5.5, 99, 5.7], rake: 0.4, over: 2, form: 'cr', bow: 'plumb', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 45.7, 62, 0.36, 0.9], ['f', 49, 13.3, 2.1, 2.1, { base: 1 }], ['f', 60.1, 13.4, 2.1, 2.1, { base: 1 }], ['m', 19.2, 26.3, 'rig', { r: 4, gaff: 8 }], ['m', 38.5, 32.4, 'rig', { r: 7 }], ['m', 76.2, 32, 'rig', { r: 7, sprit: 6 }], ['b', 63.3, 66.2, 0.6, 'fly', 1, { top: 8.8 }], ['o', [12.6, 41.3, 56.6], 0.88, 8, 1], ['v', [44.6, 52.9, 57.2], 0.26, 0.45]],
    guns: [['ru6_35', [67.1, 49.7, 32.3], 0.84, 0.05], ['us57_45', [82.7, 70.7, 27.2, 6.5], 0.8, 0.1], ['uk47mm', [93.6, 37], 0.7, 0.1], ['uk14t', 68.6, 0.6], ['uk14t', 92.5, 0.22]],
  },
  {
    id: 'rregente06', name: 'Reina Regente (1908)', cls: 'Reina Regente (1906)', nation: 'Spain', type: 'CL', role: 'Protected cruiser', year: 1910, dim: [102.7, 16.1, 6.1], t: [5287, 5778], kts: 20, power: '15,000 ihp, 2 shafts, triple expansion', crew: 497, range: '5,000 nm at 10 kts', arm: [0, 88, 76],
    blurb: 'Named after the cruiser that vanished in a storm off Gibraltar in 1895 with everyone on board. Ferrol took nine years to build her, and she then patrolled the Moroccan coast in the Rif wars.',
    hull: { z: [0, 5.9, 31.9, 5.6, 85.8, 5.6, 99.8, 6.2], rake: -1.4, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 31.9, 85.8, 0.74, 2.5, { deck: 1 }], ['h', 32.9, 44.9, 0.44, 1.8], ['h', 54.9, 76.8, 0.4, 1.4], ['f', 58.2, 22.5, 3, 3, { cap: 'band' }], ['f', 66, 22.2, 3, 3, { cap: 'band' }], ['f', 73.5, 21.7, 3, 3, { cap: 'band' }], ['m', 37.9, 49.7, 'fight', { at: 15.1, r: 1.6, yards: [31.1, 4] }], ['m', 77.6, 45.7, 'fight', { at: 14.7, r: 1.6, yards: [28.3, 4.4] }], ['b', 79.4, 84.2, 0.5, 'open', 1, { top: 14.5 }], ['o', [47.9, 53.9], 0.52, 9, 1], ['v', [54.9, 61.9, 63.3, 69.9], 0.24, 0.8], ['l', [35.9], 0.2, 1.4]],
    guns: [['uk55_50', [90.2, 24], 0, 0.1], ['uk55_50', [77.8, 64.9, 52.9, 40.9], 0.7, 0.1], ['it76_50', [71.4, 58.9, 46.9], 0.68, 0.1], ['it76_50', [94.4, 13, 6], 0.4, 0.1], ['uk18t', [59.9, 35.9], 0.6]],
  },
  {
    id: 'destructor', name: 'Destructor', cls: 'Destructor', nation: 'Spain', type: 'DD', role: 'Torpedo gunboat', year: 1887, paint: 'victorian', dim: [58.7, 7.6, 2.1], t: [348, 386], kts: 22.6, power: '3,784 ihp, 2 shafts, triple expansion', crew: 60, range: '4,000 nm at 10 kts', arm: [0, 0, 0],
    blurb: 'Fernando Villaamil wanted a ship to hunt torpedo boats, and Thomson of Clydebank built him one that gave a whole class of warship its name. She crossed the Bay of Biscay in a gale in twenty-four hours.',
    hull: { z: [0, 3, 47.3, 2.7, 98.5, 3.1], rake: 0.2, over: 2.4, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 62.6, 72.5, 0.6, 1.3], ['h', 80.9, 83.5, 0.36, 1.8, { r: 2 }], ['l', [82.2], 0, 1.2], ['f', 67.6, 8.2, 2, 1.4, { y: 0.4 }], ['m', 23.5, 17.4, 'pole', { rake: 1, gaff: 1 }], ['m', 47.5, 21.3, 'pole', { rake: 1.2, gaff: 1 }], ['m', 77.6, 17.3, 'pole', { rake: 1, yards: [10.8, 3.8] }], ['o', [36], 0.7, 7, 0.7], ['v', [53.8, 75.5], 0.3, 0.4]],
    guns: [['fr90_50', 87.8, 0, 0.6], ['us57_45', 13.9, 0, 0.1], ['us57_45', [57.5, 78], 0.7, 0.05], ['uk47mm', 29.9, 0.6, 0.05], ['uk18s', 42.2, 0, 0.1], ['uk18b', 90.3]],
  },
  {
    id: 'nespana', name: 'Nueva España', cls: 'Temerario class', nation: 'Spain', type: 'DD', role: 'Torpedo gunboat', year: 1892, paint: 'victorian', dim: [59, 6.9, 3.2], t: [562, 630], kts: 19, power: '2,600 ihp, 2 shafts, triple expansion', crew: 91, range: '3,000 nm at 10 kts', arm: [0, 0, 0],
    blurb: 'One of a class of small steel gunboats with torpedo tubes that Spain sent to Cuba and the Philippines. In 1898 several of them guarded Cuban harbours against the American blockade.',
    hull: { z: [0.1, 2.9, 23.9, 2.8, 24.3, 3.2, 78.7, 3.4, 86.8, 3.8, 100, 4.1], rake: 0.3, over: 2, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 12, 18.7, 0.5, 1.1], ['h', 38.1, 58.4, 0.4, 0.8], ['f', 56, 12, 1.7, 1.7, { rake: 0.8 }], ['b', 59.8, 64.3, 0.6, 'fly', 1, { top: 7.3 }], ['m', 26.8, 25.1, 'pole', { rake: 0.8, gaff: 1 }], ['m', 77.3, 24.9, 'pole', { rake: 0.8, gaff: 1 }], ['o', [37.1, 51.3], 0.76, 7, 1], ['v', [44.2, 47.3], 0.24, 0.4], ['l', [84.2], 0, 1.2]],
    guns: [['uk47_40p', 65.5, 0.68, 0.05], ['us57_45', [82.4, 21.6], 0.66, 0.05], ['uk47mm', 2, 0, 0.1], ['uk18b', 90.9], ['uk18s', 33.1, 0.4, 0.1]],
  },
  {
    id: 'pluton98', name: 'Plutón', cls: 'Audaz class', nation: 'Spain', type: 'DD', role: 'Destroyer', year: 1898, side: 2303530, dim: [68.7, 6.9, 1.8], t: [400, 440], kts: 30, power: '7,500 ihp, 2 shafts, triple expansion', crew: 70, range: '1,000 nm at 10 kts', arm: [0, 0, 0],
    blurb: 'Clydebank-built destroyer that crossed the Atlantic with Cervera in 1898. She came out of Santiago last with Furor, straight into the guns of the armed yacht Gloucester, and blew up on the rocks after a short and hopeless fight.',
    hull: { z: [0, 2.1, 50, 2, 76, 2.3, 80, 3.4, 86, 3.4, 100, 2.9], rake: 0.3, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 8.6, 13.8, 0.4, 1.9], ['h', 26.6, 39.6, 0.3, 0.6], ['h', 48.6, 54.4, 0.36, 0.7], ['h', 57, 64.6, 0.36, 0.7], ['h', 71.8, 81, 0.62, 3.2, { r: 1 }], ['f', 37.3, 6, 1.5, 1.5], ['f', 52, 6.1, 2.2, 1.7], ['f', 66.4, 5.9, 1.5, 1.5], ['m', 58.2, 12.3, 'pole', { rake: 0.8 }], ['l', [71.8], 0, 1.2], ['o', [32], 0.5, 5, 0.8]],
    guns: [['it76_50', 78.8, 0, 0.1], ['it76_50', 11.4, 0, 0.1], ['us57_45', [68.6, 57], 0.66, 0.05], ['uk47mm', 28, 0.7, 0.05], ['uk18s', [44.4, 21.4], 0, 0.1]],
  },
  {
    id: 'adamastor', name: 'Adamastor', cls: 'Adamastor', nation: 'Portugal', type: 'CL', role: 'Unprotected cruiser', year: 1911, paint: 'white', dim: [74, 10.7, 4.7], t: [1729, 1962], kts: 18, power: '4,000 ihp, 2 shafts, triple expansion', crew: 237, range: '9,000 nm at 10 kts', arm: [0, 30, 25],
    blurb: 'Paid for by a public collection after Britain had humbled Portugal in 1890 over central Africa. On 4 October 1910 she shelled the royal palace in Lisbon, and next day Portugal was a republic.',
    hull: { z: [0, 4.9, 58.9, 4.9, 59.4, 6.5, 100, 7.2], rake: 0.6, form: 'cr', bow: 'plumb', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 1.6, 9.1, 0.6, 1.2], ['h', 24.1, 56.1, 0.44, 1.8, { deck: 1 }], ['f', 35.8, 16.4, 2.5, 2.4, { cap: 'band' }], ['f', 46, 16.5, 2.5, 2.4, { cap: 'band' }], ['m', 19.8, 27.3, 'fight', { at: 13.8, r: 1, yards: [16.2, 4], gaff: 1 }], ['m', 58.5, 33.1, 'fight', { at: 16.2, r: 1.1, yards: [19.4, 4.4], gaff: 1 }], ['b', 60, 64.7, 0.6, 'fly', 1, { top: 11.2 }], ['o', [28.3, 38, 47.6], 0.74, 8, 1], ['v', [40.7, 51.4], 0.24, 0.6]],
    guns: [['kr15_35', 74.1, 0, 0.1], ['kr15_35', 13.8, 0, 0.1], ['de105_40', [53.8, 16.6], 0.84, 0.05], ['us57_45', [66.8, 31.6, 5.9], 0.8, 0.1], ['uk14t', 61.5, 0.4], ['uk14t', 89.3, 0]],
  },
  {
    id: 'saogabriel', name: 'São Gabriel', cls: 'São Gabriel class', nation: 'Portugal', type: 'CL', role: 'Protected cruiser', year: 1911, paint: 'white', dim: [75, 10.8, 4.3], t: [1771, 1838], kts: 17.5, power: '4,000 ihp, 2 shafts, triple expansion', crew: 242, range: '7,000 nm at 10 kts', arm: [0, 25, 25],
    blurb: 'Built at Le Havre and named after Vasco da Gama\'s ship. She sailed round the world between December 1909 and April 1911, left home under a king and came back to a republic.',
    hull: { z: [0, 5.1, 56, 5.6, 56.5, 6.5, 99.6, 7.2], rake: -1.6, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 35.2, 56, 0.4, 0.8, { deck: 1 }], ['b', 59.9, 65.9, 0.6, 'fly', 1, { top: 10.4 }], ['f', 43, 16.4, 2.7, 2.6, { cap: 'flat' }], ['m', 58.1, 33.4, 'pole', { yards: [18.8, 7, 23.7, 5, 28.4, 3.4], gaff: 1 }], ['m', 32.6, 28.8, 'pole', { yards: [20.6, 1.6], gaff: 1 }], ['m', 15.6, 25, 'pole', { yards: [17.5, 1.6], gaff: 1 }], ['o', [50, 37.8, 26], 0.76, 8, 1], ['v', [52.9, 47.7, 37.2], 0.26, 0.5]],
    guns: [['kr15_35', [81.3, 9.9], 0, 0.1], ['jp120_40', [53.1, 23.4], 0.84, 0.05], ['us57_45', [3.9, 31.3, 44.3, 70.3], 0.72, 0.1], ['uk14t', 95.1, 0]],
  },
];
