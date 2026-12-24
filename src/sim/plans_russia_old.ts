import type { Plan } from './shipplan.ts';

/* Russian ironclads and cruisers of the age of sail and steam, 1864 to 1890, with one late destroyer. */
export const PLANS_RUSSIA_OLD: Plan[] = [
  {
    id: 'pervenets', name: 'Pervenets', cls: 'Pervenets class', nation: 'Russia', type: 'BB', role: 'Broadside ironclad', year: 1864, paint: 'victorian', dim: [68.6, 16.2, 5], t: [3277, 3622], kts: 9, power: '1,067 ihp, 1 shaft, horizontal direct-acting', crew: 395, arm: [114, 0, 114],
    blurb: 'The name means first-born. She was the first Russian ironclad, built on the Thames and finished at Kronstadt, and her sides lean in so far that shot was meant to glance off them. Seen with the rifled guns she had from the 1870s.',
    hull: { z: [0, 4.6, 74, 4.8, 78, 5.7, 100, 5.7], rake: 3.6, over: 2.6, form: 'pre', bow: 'ram', stern: 'round', ports: 0, plank: true, tumble: 0.14 },
    parts: [['m', 17.9, 28.4, 'pole', { gaff: 7, r: 0.4 }], ['m', 36, 31.6, 'pole', { gaff: 8, r: 0.45 }], ['m', 77.6, 32.4, 'rig', { r: 6.4, gaff: 8 }], ['f', 55.8, 11, 2.2, 2.2], ['h', 53.6, 58, 0.24, 0.8], ['h', 63, 66.6, 0.46, 2.2], ['o', [11.4, 33, 58], 0.94, 8, 0.7], ['v', [51.6], 0.2, 0.4]],
    guns: [['ru203_22c', [40.4, 47.4, 53.8], 0, -0.6, { b: 'main' }], ['ru6_23c', [16.4, 28.4, 65.6], 0, -0.6, { b: 'sec' }], ['ru6_23', [90, 25, 6.6], 0, 0.05, { b: 'sec' }], ['uk47mm', [70, 44], 0.7, 0.05]], labels: { main: '8 inch battery', sec: '6 inch guns' },
  },
  {
    id: 'pozharsky', name: 'Knyaz Pozharsky', cls: 'Knyaz Pozharsky', nation: 'Russia', type: 'BB', role: 'Central battery ironclad', year: 1870, paint: 'victorian', dim: [85, 14.9, 7], t: [4506, 5138], kts: 11.7, power: '2,835 ihp, 1 shaft, horizontal direct-acting', crew: 455, arm: [114, 0, 114],
    blurb: 'The first Russian armoured ship to go to the Pacific, in 1873, though even with every sail set she rolled so hard that nobody loved her. Her eight heavy guns stand in an iron box amidships, the outer ones in corners from which they can fire nearly ahead.',
    hull: { z: [0, 5, 100, 5], rake: 2.4, over: 1.2, form: 'cr', bow: 'ram', stern: 'round', ports: 1, plank: true },
    parts: [['m', 18.8, 41, 'rig', { r: 9, gaff: 9 }], ['m', 48, 48.6, 'rig', { r: 11.6, gaff: 9 }], ['m', 80.6, 47, 'rig', { r: 10.8, gaff: 8 }], ['f', 60.4, 10.8, 3.4, 2.8], ['h', 58, 63, 0.3, 0.7], ['h', 68, 71.6, 0.4, 1.6], ['b', 67.6, 71.8, 0.56, 'fly', 1, { top: 9.4 }], ['h', 36, 38.6, 0.2, 1.2], ['o', [14, 26], 0.96, 8.5, 0.8], ['v', [54.6, 65.6], 0.24, 0.45]],
    guns: [['ru203_22c', [32, 44.4, 51.6, 66], 0, -0.6, { b: 'main' }], ['ru6_23', [92, 6], 0, 0.05], ['uk47mm', [75.6, 24], 0.72, 0.05]], labels: { main: '8 inch battery' },
  },
  {
    id: 'minin', name: 'Minin', cls: 'Minin', nation: 'Russia', type: 'CA', role: 'Armoured frigate', year: 1878, paint: 'victorian', dim: [92, 15.1, 7.5], t: [5740, 6196], kts: 14, power: '5,290 ihp, 1 shaft, vertical compound', crew: 545, arm: [178, 0, 0],
    blurb: 'Laid down as a low turret ship like the British Captain. When Captain rolled over and drowned nearly five hundred men, work stopped for years and Minin came out as a frigate with high sides. She sank in 1915 on a mine laid by a U-boat.',
    hull: { z: [0, 6.2, 80, 6.2, 100, 6.8], rake: 1.4, over: 1, form: 'cr', bow: 'ram', stern: 'round', ports: 2, plank: true },
    parts: [['m', 15.4, 42, 'rig', { r: 8.6, gaff: 11 }], ['m', 40.4, 56, 'rig', { r: 12.4, gaff: 9 }], ['m', 81, 53, 'rig', { r: 11.4, gaff: 9 }], ['f', 55.4, 14.6, 4.4, 3.4], ['h', 52.8, 58, 0.3, 0.8], ['h', 65, 68.6, 0.4, 1.8], ['b', 64.6, 69, 0.56, 'fly', 1, { top: 10.6 }], ['o', [14.6, 46.4, 60.6], 0.96, 9, 0.9], ['v', [50.6, 61.4], 0.24, 0.5]],
    guns: [['ru203_22', [72.4, 30], 0.84, 0.05], ['ru6_23c', [92, 77, 61.4, 53, 38, 9.4], 0, 0], ['uk47mm', [88, 22], 0.6, 0.05]],
  },
  {
    id: 'generaladmiral', name: 'General-Admiral', cls: 'General-Admiral class', nation: 'Russia', type: 'CA', role: 'Armoured frigate', year: 1875, paint: 'victorian', dim: [90, 14.6, 7.2], t: [4604, 5031], kts: 12.3, power: '4,470 ihp, 1 shaft, vertical compound', crew: 482, arm: [152, 0, 0],
    blurb: 'Often called the first armoured cruiser: a belt along the waterline, long legs under sail, and guns enough to frighten British merchantmen off the oceans. As the minelayer Narova she was still afloat when the Second World War began.',
    hull: { z: [0, 5, 81, 5, 82.6, 5.8, 100, 6], rake: 3.6, over: 1.6, form: 'cr', bow: 'clipper', stern: 'round', ports: 1, plank: true },
    parts: [['m', 23, 39, 'rig', { r: 7.4, gaff: 9 }], ['m', 46.4, 52.4, 'rig', { r: 11, gaff: 8 }], ['m', 79, 47, 'rig', { r: 10.4, gaff: 8 }], ['f', 58.6, 13, 3.8, 3.2], ['h', 55.6, 61.4, 0.3, 0.8], ['h', 68.4, 71.8, 0.4, 1.8], ['b', 68, 72.4, 0.56, 'fly', 1, { top: 9.8 }], ['h', 50, 52.4, 0.2, 1.6], ['o', [17, 32, 61.6], 0.96, 8.5, 0.8], ['v', [54, 64.6], 0.24, 0.45]],
    guns: [['ru203_22', [69.8, 57.6, 47.4], 0.8, 0.05], ['ru6_23', [93, 5.4], 0, 0.05], ['uk47mm', [76, 36, 12], 0.76, 0.05]],
  },
  {
    id: 'uragan64', name: 'Uragan (1864)', cls: 'Uragan class', nation: 'Russia', type: 'BB', role: 'Monitor', year: 1865, paint: 'black', dim: [61.3, 14, 3.45], t: [1500, 1655], kts: 6.5, power: '460 ihp, 1 shaft, horizontal direct-acting', crew: 96, arm: [127, 25, 279],
    blurb: 'Ten copies of the American Passaic, built in haste from Ericsson\'s own drawings when war with Britain over Poland seemed near. They guarded Kronstadt every summer for thirty-five years and never fired in earnest. Seen with the rifled guns of the late 1860s.',
    hull: { z: [0, 0.8, 50, 0.9, 100, 1.4], bow: 'plumb', rake: 0.3, stern: 'cruiser', ports: 0, sd: 0.3, form: 'tub', plank: false, full: 2.2 },
    parts: [['f', 36, 9.8, 1.6, 1.6, { base: 0.6 }], ['h', 15, 18, 0.2, 0.5], ['h', 61.4, 64, 0.18, 0.4], ['h', 87.6, 93.4, 0.16, 0.5], ['v', [39.4], 0, 0.4], ['m', 96, 5, 'pole'], ['o', [24], 0.6, 7, 1]],
    guns: [['ru229_20e', 50.4, 0, 0]],
  },
  {
    id: 'ilin', name: 'Leitenant Ilin', cls: 'Leitenant Ilin', nation: 'Russia', type: 'PG', role: 'Torpedo gunboat', year: 1887, paint: 'victorian', dim: [72.3, 7.4, 2.9], t: [604, 714], kts: 20.8, power: '3,500 ihp, 2 shafts, triple expansion', crew: 132,
    blurb: 'Named after the officer whose fireship finished the Turkish fleet at Chesme in 1770. She carried sixteen torpedoes on a tramway below deck and burned out her boilers trying to run as fast as her paper speed.',
    hull: { z: [0, 4.3, 60, 4.5, 100, 5.5], rake: 3.4, over: 1.6, form: 'dd', bow: 'ram', stern: 'round', ports: 1, sw: 0.14, ent: 0.6, flare: 0.65 },
    parts: [['f', 46.6, 9.4, 2.5, 2, { rake: 0.5, cap: 'band' }], ['f', 69, 9.6, 2.5, 2, { rake: 0.5, cap: 'band' }], ['h', 44, 49.4, 0.4, 0.6], ['h', 66, 71.4, 0.4, 0.6], ['h', 72, 75, 0.4, 1.8], ['b', 71.8, 75.4, 0.62, 'fly', 1, { top: 8 }], ['m', 26, 21, 'pole', { rake: 3 }], ['m', 77, 19, 'pole', { rake: 2.6 }], ['o', [42, 55], 0.8, 7, 0.7], ['v', [38, 62], 0.3, 0.4], ['h', 15, 17, 0.3, 0.5]],
    guns: [['uk47mm', 91, 0, 0.1], ['uk47mm', [80, 60, 30], 0.76, 0.05], ['uk18t', [94, 6], 0.3], ['uk18t', 50, 0.6]],
  },
  {
    id: 'okhotnik', name: 'Okhotnik', cls: 'Okhotnik class', nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1906, dim: [75.2, 8.2, 2.4], t: [615, 750], kts: 25.5, power: '7,300 ihp, 2 shafts, triple expansion', crew: 102, range: '1,100 nm at 12 kts',
    blurb: 'Paid for by public subscription in the bitter year after Tsushima. The four of the class worked as a half flotilla of fast minelayers in the Baltic, and Okhotnik herself was lost on a German mine in 1917.',
    hull: { z: [0, 2.2, 66.4, 1.9, 68.8, 3.6, 100, 4], rake: 0.8, bow: 'ram', stern: 'round', ports: 1 },
    parts: [['h', 20.4, 26, 0.36, 2.4, { deck: 1 }], ['l', [21.4, 25], 0, 0.2], ['h', 35.4, 42, 0.46, 2.2], ['f', 52, 7.5, 2.3, 2, { cap: 'band' }], ['f', 65.6, 7.6, 2.3, 2, { cap: 'band' }], ['b', 70.8, 76.6, 0.68, 'fly', 1, { top: 7.4 }], ['m', 36.6, 21.4, 'pole', { rake: 1, gaff: 6 }], ['m', 72.2, 21.8, 'pole', { rake: 0.8, yards: [13.4, 2.9] }], ['o', [13], 0.6, 6, 0.6], ['v', [49, 62.6], 0.3, 0.4]],
    guns: [['ru75_50', [81, 8], 0, 0.05], ['ru450t', [58.8, 46.4, 30.6], 0, 0.05], ['uk47mm', [64, 42, 18], 0.72, 0.05]],
  },
  {
    id: 'novgorod', name: 'Novgorod', cls: 'Novgorod, circular ironclad', nation: 'Russia', type: 'BB', role: 'Circular coast defence ship', year: 1874, paint: 'victorian', dim: [30.8, 30.8, 3.8], t: [2491, 2491], kts: 6.5, power: '3,000 ihp, 6 shafts, horizontal compound', crew: 149, arm: [229, 70, 229], batch: ['novgorod', 'Novgorod', 'The first round ship, with two 11 inch guns.'],
    blurb: 'Round on purpose: 30.8 m long and 30.8 m wide. Admiral Popov asked how to float the most armour and the biggest guns in the shallows of the Black Sea, and the answer was a round ship with six propellers and twelve keels. She steered badly and was slow, but she was steady, and the Danube squadron of 1877 was glad of her.',
    hull: { z: [0, 1.6, 100, 1.6], rake: 0.2, over: 0.2, bow: 'plumb', stern: 'cruiser', ports: 0, plank: true, form: 'tub', disc: true },
    parts: [['h', 36.6, 63.4, 0.28, 2.2, { r: 2 }], ['h', 68, 86, 0.58, 1.8, { r: 2 }], ['h', 86, 94.6, 0.38, 1.4, { r: 2 }], ['h', 5.4, 32, 0.13, 1.8], ['f', 59.4, 12, 2, 2, { y: 0.5 }], ['m', 33.8, 18, 'pole', { yards: [13, 2] }], ['o', [22], 0.4, 6, 1.2], ['v', [35, 65], 0.44, 0.4], ['b', 20.6, 28, 0.26, 'fly', 1, { top: 7 }]],
    guns: [['ru280_20', 50, 0.1, 0.05, { face: 0 }], ['uk47mm', [80, 13], 0.38, 0.05]],
  },
];
