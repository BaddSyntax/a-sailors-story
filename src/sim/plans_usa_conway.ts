import type { Plan } from './shipplan.ts';

/* American ships of 1861 to 1905 that the books show and the game had left out. */
export const PLANS_USA_CONWAY: Plan[] = [
  {
    id: 'virginia62', name: 'CSS Virginia', cls: 'Virginia', nation: 'Confederate States', type: 'BB', role: 'Casemate ironclad', year: 1862, paint: 'black', dim: [83.8, 15.6, 6.4], t: [3500, 4500], kts: 8, power: '1,200 ihp, 1 shaft, horizontal back-acting engine', crew: 320, arm: [102, 25, 102],
    blurb: 'The burned hull of the frigate Merrimack, raised at Norfolk and given a sloping roof of railway iron. On 8 March 1862 she sank two wooden frigates in an afternoon, and next morning she met the Monitor.',
    flush: 1, smooth: 1, hull: { z: [0, 0.95, 50, 0.7, 100, 0.95], bow: 'plumb', rake: 0.3, stern: 'round', ports: 0, sd: 0.4, form: 'pre', plank: false, full: 1.9 },
    parts: [['h', 21.6, 86, 0.97, 5, { lean: 4.3, rail: 0 }], ['h', 78.4, 81, 0.2, 1, { lean: 0.5, rail: 0 }], ['f', 61, 15.2, 3, 3, { base: 0.5 }], ['v', [54.6, 65], 0.14, 0.5], ['o', [60.6], 0.6, 7, 0.5], ['m', 24, 10, 'pole', { yards: [] }]],
    guns: [['cs7c', 82.6, 0.01, 0, { z: 2.1, side: 1, face: 0 }], ['cs7c', 25.2, 0.01, 0, { z: 2.1, side: 1, face: 180 }], ['cs64c', [72, 51.4], 0.52, 0, { z: 2.1 }], ['us9dc', [37, 44, 65.4], 0.52, 0, { z: 2.1 }]],
  },
  {
    id: 'nashville64', name: 'CSS Nashville', cls: 'Nashville', nation: 'Confederate States', type: 'BB', role: 'Paddle ironclad', year: 1864, paint: 'black', dim: [82.6, 18.9, 3.3], t: [2600, 2600], kts: 6, power: 'Two river steamer engines, side wheels', crew: 130, arm: [152, 0, 102],
    blurb: 'A river ironclad driven by a pair of side wheels, launched at Montgomery and never quite armored all over. She helped to hold the approaches to Mobile in the last weeks of the war.',
    flush: 1, smooth: 1, hull: { z: [0, 1, 50, 1, 100, 1], bow: 'plumb', rake: 2.2, stern: 'round', ports: 0, sd: 0.4, form: 'pre', plank: false, full: 2 },
    parts: [['h', 25, 74, 0.72, 3, { lean: 3, rail: 0 }], ['x', 49, 5.4, 9.3, 14], ['h', 63.6, 69, 0.3, 0.6, { lean: 0.4, rail: 0 }], ['f', 41, 14.6, 2.1, 2.1, { base: 0.5 }], ['v', [36.6, 60], 0.14, 0.45], ['o', [12.6], 0.4, 7, 1.6], ['h', 6, 20, 0.5, 1.5], ['m', 2.6, 11, 'pole', { yards: [] }], ['m', 66, 11, 'pole', { yards: [] }]],
    guns: [['cs7c', 71, 0.01, 0, { z: 0.9, side: 1, face: 0 }], ['cs7c', [66, 34], 0.5, 0, { z: 0.9 }], ['cs64c', 27.6, 0.01, 0, { z: 0.9, side: 1, face: 180, arc: 40 }]],
  },
  {
    id: 'monocacy66', name: 'USS Monocacy', cls: 'Mohongo class', nation: 'USA', type: 'PG', role: 'Side-wheel gunboat', year: 1866, paint: 'victorian', dim: [80.8, 10.7, 2.7], t: [1370, 1370], kts: 11, power: '850 ihp, side wheels, inclined direct-acting engine', crew: 159,
    blurb: 'An iron double-ender with a rudder at each end, made to back out of a Southern river without turning round. The war ended first, and Monocacy went to China in 1866 and stayed there for thirty-seven years.',
    flush: 1, hull: { z: [0, 3, 50, 2.9, 100, 3.6], bow: 'plumb', rake: 0.2, stern: 'round', ports: 1, sd: 0.24, form: 'pre', ent: 0.42, run: 0.42 },
    parts: [['x', 46, 5, 8.2, 25], ['h', 37, 57, 0.7, 2.2], ['h', 33, 41, 0.5, 2.6], ['h', 24, 33, 0.4, 0.8], ['f', 54, 11.8, 2, 2, { base: 0.5 }], ['m', 27.6, 28, 'pole', { rake: 0.8, gaff: 8, at: 14.4, r: 0.8 }], ['m', 69.6, 28.6, 'pole', { rake: 0.8, gaff: 7, at: 15, r: 0.8, yards: [19.4, 4.6] }], ['o', [11, 29, 57], 0.86, 7.6, 1.6], ['v', [49, 58.6], 0.24, 0.35], ['h', 64, 76, 0.3, 0.5]],
    guns: [['us64p', [84, 16], 0, 0.05], ['us9dc', [22, 79], 0, -1.1], ['us9dc', [62, 73], 0, -1.1]],
  },
  {
    id: 'kearsarge61', name: 'USS Kearsarge', cls: 'Kearsarge class', nation: 'USA', type: 'CL', role: 'Wooden screw sloop', year: 1862, paint: 'victorian', dim: [65.6, 10.3, 4.8], t: [1550, 1550], kts: 11, power: '840 ihp, 1 shaft, horizontal back-acting engine', crew: 163,
    blurb: 'Chains hung over her side for armor, she sank the raider Alabama off Cherbourg on a Sunday in June 1864 while crowds watched from the cliffs. A shell that could have sunk her stuck in the sternpost and never burst.',
    flush: 1, hull: { z: [0, 5, 50, 4.4, 100, 5.4], bow: 'clipper', rake: 3.4, stern: 'counter', over: 3.4, ports: 0, sd: 0.38, form: 'pre', ent: 0.5, run: 0.46, full: 1.6 },
    parts: [['h', 42, 53, 0.26, 0.8], ['f', 47.6, 11.4, 1.8, 1.8, { base: 0.4 }], ['m', 17, 31, 'pole', { gaff: 8, at: 17, r: 1 }], ['m', 38.6, 40.5, 'rig', { r: 7.4 }], ['m', 71.4, 40.5, 'rig', { r: 7.4 }], ['o', [12, 27, 49], 0.9, 7, 0.9], ['v', [55.6], 0.2, 0.4]],
    guns: [['us11p', [61.4, 31.6], 0, 0.05], ['us64p', 86, 0, 0.05], ['us9dc', [43, 55], 0, -1.2]],
  },
  {
    id: 'shawmut64', name: 'USS Shawmut', cls: 'Kansas class', nation: 'USA', type: 'PG', role: 'Wooden screw gunboat', year: 1864, paint: 'victorian', dim: [58.2, 9.1, 3.6], t: [836, 836], kts: 11, power: '670 ihp, 1 shaft, back-acting engine', crew: 100,
    blurb: 'A quick little gunboat for chasing blockade runners, with a funnel that slid down out of the way when she was under sail. Shawmut fought the forts on the Cape Fear River in February 1865.',
    flush: 1, hull: { z: [0, 4.6, 50, 4.1, 100, 4.9], bow: 'clipper', rake: 3, stern: 'counter', over: 2.8, ports: 0, sd: 0.36, form: 'pre', ent: 0.5, run: 0.46, full: 1.6 },
    parts: [['h', 49, 59, 0.26, 0.7], ['f', 55, 9.4, 1.5, 1.5, { base: 0.4 }], ['m', 24, 28, 'pole', { gaff: 7, at: 15.4, r: 0.9 }], ['m', 48.4, 30, 'pole', { gaff: 7, at: 16.4, r: 1, yards: [19.6, 3.8, 14, 5] }], ['m', 81.6, 28, 'rig', { r: 5.4, gaff: 6 }], ['o', [22, 40], 0.9, 7, 0.8], ['v', [61], 0.2, 0.35]],
    guns: [['us11p', 67, 0, 0.05], ['us64p', [88, 13], 0, 0.05], ['us9dc', 36, 0, -1.1]],
  },
  {
    id: 'ranger76', name: 'USS Ranger', cls: 'Alert class', nation: 'USA', type: 'PG', role: 'Iron screw sloop', year: 1876, paint: 'white', dim: [57, 9.75, 3.9], t: [1020, 1020], kts: 10, power: '380 ihp, 1 shaft, compound', crew: 148,
    blurb: 'A small iron cruiser that spent years charting the coast of Mexico and then sixty more as a school for merchant officers in Massachusetts. Her engine is still on show at Kings Point.',
    flush: 1, hull: { z: [0, 5, 50, 4.9, 100, 6.4], bow: 'clipper', rake: 3.4, stern: 'counter', over: 3, ports: 1, sd: 0.42, form: 'pre' },
    parts: [['h', 40, 60, 0.36, 1.2, { deck: 1 }], ['f', 45.6, 15, 1.9, 1.9, { base: 0.4 }], ['m', 17, 31, 'pole', { rake: 1, gaff: 6.4, at: 18, r: 0.9 }], ['m', 36.4, 33, 'pole', { rake: 1, gaff: 7, at: 19.6, r: 1 }], ['m', 72, 37, 'rig', { r: 6.6, rake: 1 }], ['o', [10, 24, 44], 0.88, 7, 1.2], ['v', [50.6], 0, 0.6]],
    guns: [['us11p', 63, 0, 0.05], ['us64p', 84, 0, 0.05], ['us9dc', [55, 30], 0, -1.6]],
  },
  {
    id: 'amphitrite95', name: 'USS Amphitrite', cls: 'Amphitrite class', nation: 'USA', type: 'BB', role: 'Monitor', year: 1895, paint: 'white', dim: [80.1, 17, 4.4], t: [3990, 3990], kts: 10.5, power: '1,600 ihp, 2 shafts, triple expansion', crew: 182, arm: [229, 44, 191],
    blurb: 'Repaired, said the paperwork, from a monitor of 1864, but in truth a new ship that took twenty years to finish. Monterey and Monadnock of her kind crossed the whole Pacific to join Dewey at Manila.',
    hull: { z: [0, 1.1, 50, 0.9, 100, 1.8], bow: 'plumb', stern: 'round', ports: 0, sd: 0.4, form: 'pre' },
    parts: [['h', 38.4, 67, 0.46, 3.8, { deck: 1 }], ['h', 38.6, 47.6, 0.38, 2.4, { deck: 1 }], ['b', 62.6, 66.6, 0.36, 'open', 1, { top: 8.6 }], ['f', 52.2, 15.4, 2.9, 2.6, { base: 0.6 }], ['m', 45.4, 28, 'fight', { at: 21.4, r: 1.7, yards: [26, 2.6] }], ['o', [58], 0.4, 9, 1], ['v', [49, 56], 0.2, 0.5], ['k', 5, 0, 5, 5]],
    guns: [['us10_30t', [31.4, 73.6], 0, 0.3], ['us4_40', [41, 65], 0.32, 0.1], ['us57_45', [44.6, 61.6], 0.3, 0.1]],
  },
  {
    id: 'sanfrancisco90', name: 'USS San Francisco', cls: 'San Francisco', nation: 'USA', type: 'CL', role: 'Protected cruiser', year: 1890, paint: 'white', dim: [98.9, 15, 5.7], t: [4088, 4583], kts: 19, power: '10,500 ihp, 2 shafts, triple expansion', crew: 384, arm: [0, 76, 76],
    blurb: 'Built beside the bay she was named for, with a dozen 6-inch guns round her decks. In 1918 she was a minelayer, and put down more than her share of the barrage across the North Sea.',
    hull: { z: [0, 7.4, 45, 7, 45, 5.2, 72, 5.2, 72, 7, 100, 7.6], bow: 'ram', rake: 1.6, stern: 'counter', ports: 2, sd: 0.34, form: 'pre' },
    parts: [['h', 56, 71.6, 0.4, 2.2], ['b', 74, 77.6, 0.56, 'open', 1, { top: 11 }], ['f', 61.6, 16.6, 3.2, 3, { base: 0.6 }], ['f', 71, 16.6, 3.1, 3, { base: 0.6 }], ['m', 25, 40, 'pole', { gaff: 8, at: 26, r: 1.2 }], ['m', 54.6, 39, 'pole', { gaff: 7, at: 24, r: 1.7, yards: [28, 4] }], ['m', 82.4, 36, 'pole', { gaff: 6, at: 21, r: 1.4, yards: [25, 4] }], ['o', [18, 41, 77.6], 0.84, 8.6, 1.2], ['v', [58, 66.6], 0.26, 0.5]],
    guns: [['us6_40', [90], 0.3, 0.1], ['us6_40', [9], 0.3, 0.1], ['us6_40c', [38, 49.6, 63.6, 80]], ['us57_45', [30, 86], 0.6, 0.1], ['uk47mm', [54, 70], 0.7, 0.1]],
  },
  {
    id: 'marblehead94', name: 'USS Marblehead', cls: 'Montgomery class', nation: 'USA', type: 'CL', role: 'Unprotected cruiser', year: 1894, paint: 'white', dim: [82.1, 11.3, 4.4], t: [2094, 2235], kts: 18, power: '5,400 ihp, 2 shafts, triple expansion', crew: 274, arm: [0, 13, 51],
    blurb: 'Built down to a price, crank and short of protection. Off Cienfuegos in May 1898 her boats went in under rifle fire to grapple and cut the telegraph cables that joined Cuba to Spain.',
    hull: { z: [0, 5.4, 50, 5.2, 100, 6.4], bow: 'ram', rake: 1.2, stern: 'counter', over: 3.4, ports: 1, sd: 0.34, form: 'pre' },
    parts: [['h', 30, 56, 0.4, 1.9], ['b', 58.4, 62.6, 0.56, 'open', 1, { top: 9 }], ['f', 36, 17, 2.3, 2.1, { base: 0.6 }], ['f', 46.4, 17, 2.3, 2.1, { base: 0.6 }], ['m', 16.6, 29, 'pole', { rake: 0.6, gaff: 6, at: 17, r: 0.8 }], ['m', 63.6, 31, 'pole', { rake: 0.6, gaff: 5, at: 20, r: 1, yards: [23, 3.4] }], ['o', [28, 41, 52], 0.82, 7.8, 1.3], ['v', [32.6, 41, 51], 0.24, 0.5]],
    guns: [['us5_40', 88, 0, 0.1], ['us5_40c', [10, 24, 38.6, 69]], ['us57_45', [17.6, 79], 0.6, 0.1], ['us57_45', [47], 0.7, 0.1], ['uk18t', [82], 0.6]],
  },
  {
    id: 'castine94', name: 'USS Castine', cls: 'Machias class', nation: 'USA', type: 'PG', role: 'Gunboat', year: 1894, paint: 'white', dim: [62.2, 9.75, 3.7], t: [1177, 1318], kts: 15.5, power: '1,900 ihp, 2 shafts, triple expansion', crew: 154,
    blurb: 'So tender when first tried that she was cut in two and lengthened by fourteen feet. She served as a tender to the first American submarines and convoyed ships from Gibraltar in 1918.',
    hull: { z: [0, 5, 50, 4.8, 100, 5.2], bow: 'plumb', rake: 0.4, stern: 'counter', over: 2.8, ports: 1, sd: 0.4, form: 'cr' },
    parts: [['h', 28, 62, 0.36, 0.9], ['b', 62.6, 66.6, 0.5, 'open', 1, { top: 8 }], ['f', 58, 14, 1.8, 1.7, { rake: 0.8, base: 0.4 }], ['m', 24, 23.4, 'pole', { rake: 0.4, gaff: 5, at: 15, r: 0.6 }], ['m', 69.4, 23, 'pole', { rake: 0.6, at: 17.4, r: 0.8, yards: [20.6, 2.6] }], ['o', [8, 30, 48], 0.84, 7.4, 1.1], ['v', [50.6, 54], 0.24, 0.4]],
    guns: [['us4_40', 14, 0, 0.1], ['us4_40', 86, 0, 0.1], ['us4_40c', [17, 40, 71.6]], ['us57_45', [36, 90], 0.3, 0.1]],
  },
  {
    id: 'paducah05', name: 'USS Paducah', cls: 'Dubuque class', nation: 'USA', type: 'PG', role: 'Gunboat', year: 1905, paint: 'white', dim: [61.1, 10.7, 4.1], t: [1084, 1237], kts: 13, power: '1,250 ihp, 2 shafts, triple expansion', crew: 184,
    blurb: 'Looked after American lives and business round the Caribbean, then trained reservists on the Great Lakes. In 1947, sold and renamed Geula, she tried to carry refugees through the blockade of Palestine.',
    hull: { z: [0, 4.4, 50, 3.9, 100, 5.4], bow: 'clipper', rake: 3.2, stern: 'counter', over: 3.6, ports: 1, sd: 0.44, form: 'cr' },
    parts: [['h', 20, 67, 0.6, 2.1, { deck: 1 }], ['b', 69.4, 75, 0.5, 'open', 1, { top: 8.4 }], ['f', 51.6, 15.6, 1.7, 1.6, { rake: 0.9, base: 0.5 }], ['f', 59, 15.6, 1.7, 1.6, { rake: 0.9, base: 0.5 }], ['m', 27.4, 28, 'pole', { rake: 1.4, gaff: 5 }], ['m', 67.6, 27, 'pole', { rake: 1, yards: [21.4, 2.8] }], ['o', [26, 47, 62], 0.86, 7.6, 1], ['v', [44, 55.4], 0.24, 0.4]],
    guns: [['us4_50', [9, 86], 0, 0.1], ['us4_50', [15.4, 79.4], 0.44, 0.1], ['us57_45', [36, 56], 0.5, 0.1]],
  },
];
