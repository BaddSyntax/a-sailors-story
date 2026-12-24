import type { Plan } from './shipplan.ts';

/** French coast defence ships, armoured gunboats and station ironclads, 1865 to 1894. */
const BAYARD: Plan = {
  id: 'bayard82', name: 'Bayard', cls: 'Bayard class', nation: 'France', type: 'CA', role: 'Station battleship', batch: ['bayard82', 'Bayard', 'Wooden hull with steel upperworks, three masts and two funnels.'], year: 1882, paint: 'white', dim: [82.5, 17.45, 7.65], t: [5915, 6260], kts: 14.2, power: '4,400 ihp, 2 shafts, compound', crew: 451, arm: [250, 50, 200],
  blurb: 'Admiral Courbet\'s flagship in the war with China: he took Keelung and the Pescadores from her, died aboard in June 1885, and she carried him home. Her sister Turenne served beside her.',
  hull: { z: [0, 5, 7, 5, 7, 5.9, 74, 5.9, 86, 6.4, 100, 6.5], bow: 'ram', rake: 4, stern: 'round', sd: 0.36, ports: 1, plank: true, tumble: 0.06 },
  parts: [['m', 19.3, 37.6, 'pole', { at: 21, r: 1.2, yards: [], gaff: 9 }], ['m', 42.2, 50, 'rig', { r: 11.4 }], ['m', 79.4, 50, 'rig', { r: 11.4, sprit: 9 }], ['h', 54.4, 63, 0.4, 1.6, { deck: 1 }], ['f', 57, 13.2, 1.8, 2.4, { cap: 'flat' }], ['f', 60, 13.2, 1.8, 2.4, { cap: 'flat' }], ['b', 67, 70.6, 0.62, 'fly', 1, { top: 11.2 }], ['o', [28, 36], 0.92, 9, 1.6], ['v', [54, 63.6], 0.3, 0.6]],
  guns: [['fr240_19', 71, 0.84, 0.9, { b: 'main' }], ['fr240_19', [49, 11.4], 0, 0.5, { b: 'main' }], ['fr194_20', 93, 0, 0.1, { b: 'sec' }], ['fr138_21c', [48, 56.8, 65.6], 0, 0, { z: 1.4, b: 'light' }], ['uk47mm', [84, 45, 24], 0.7, 0.1, { b: 'aa' }]], labels: { main: '9.4-inch barbettes', sec: '7.6-inch chase gun', light: '5.5-inch battery', aa: 'Light guns' },
};
export const PLANS_FRANCE7: Plan[] = [
  {
    id: 'arrogante65', name: 'Arrogante', cls: 'Arrogante class', nation: 'France', type: 'PG', role: 'Floating battery', year: 1865, paint: 'victorian', dim: [44.4, 14.76, 2.85], t: [1412, 1490], kts: 6.8, power: '470 ihp, 2 shafts, single expansion', crew: 190, arm: [120, 0, 110],
    blurb: 'An iron box with engines for the defence of harbours and river mouths. In March 1879 she ran ashore off Hyères in a gale; she was got off seven weeks later.',
    hull: { z: [0, 2.2, 9, 2.2, 9, 2.7, 87, 2.7, 87, 2.2, 100, 2.2], bow: 'plumb', rake: 0.2, stern: 'round', form: 'tub', ent: 0.22, run: 0.2, full: 3, sd: 0.6, sw: 0.4, ports: 0, plank: true },
    parts: [['m', 30.8, 15.3, 'pole', { yards: [], gaff: 6 }], ['m', 64, 15.3, 'pole', { yards: [11.6, 5.4], gaff: 6 }], ['h', 43.6, 61, 0.24, 1.1], ['f', 45.6, 6.8, 1.8, 1.8, { cap: 'flat' }], ['h', 35.4, 40, 0.3, 0.9], ['v', [52, 70], 0.2, 0.35]],
    guns: [['fr164_19c', [23.7, 39.7, 55.1, 71], 0, 0, { z: 0.35, b: 'main' }], ['fr164_19c', [31.8, 47.4], 0, 0, { z: 0.35, b: 'main' }]], labels: { main: '6.4-inch battery' },
  },
  {
    id: 'cerbere68', name: 'Cerbère', cls: 'Cerbère class', nation: 'France', type: 'BB', role: 'Armoured ram', year: 1868, paint: 'victorian', dim: [68, 16.4, 5.7], t: [3532, 3532], kts: 12.3, power: '1,800 ihp, 2 shafts, single expansion', crew: 159, arm: [220, 0, 180],
    blurb: 'A wooden ram with an iron shell like a turtle\'s back and one turret, meant to run down ships that came close to a French port. A sister, Tigre, was rotting eighteen months after her last refit.',
    hull: { z: [0, 0.9, 5, 3.6, 86, 3.7, 94, 2.4, 100, 0.7], bow: 'ram', rake: 3, stern: 'round', sd: 0.3, ports: 1, plank: false, tumble: 0.1 },
    parts: [['m', 31, 28.6, 'pole', { yards: [], gaff: 8 }], ['m', 57, 27, 'pole', { yards: [], gaff: 0 }], ['h', 46.4, 55, 0.3, 1], ['f', 51, 12.4, 2.4, 2, { y: 0.17, cap: 'flat' }], ['h', 58.6, 62.6, 0.4, 2.2], ['o', [14, 25.4], 0.92, 8, 0.4], ['v', [44.6, 55.8], 0.24, 0.45]],
    guns: [['fr240_19t', 70.4, 0, 0.1]], labels: { main: '9.4-inch turret' },
  },
  {
    id: 'montcalm69', name: 'Montcalm (1869)', cls: 'Alma class', nation: 'France', type: 'CA', role: 'Station ironclad', year: 1869, paint: 'victorian', dim: [70.5, 14, 6.5], t: [3513, 3828], kts: 11.5, power: '1,890 ihp, 1 shaft, compound', crew: 316, arm: [150, 0, 120],
    blurb: 'Small wooden ironclads for the Pacific and the China seas, where no enemy had better. Reine Blanche was rammed by her own sister Thétis in July 1877 and just kept afloat.',
    hull: { z: [0, 6.2, 34, 5.9, 68, 5.8, 100, 6.8], bow: 'ram', rake: 2.4, stern: 'round', sd: 0.36, ports: 1, plank: true, tumble: 0.04 },
    parts: [['m', 16.4, 31.4, 'pole', { at: 17.6, r: 1.1, yards: [], gaff: 8 }], ['m', 38, 43, 'rig', { r: 9 }], ['m', 72.8, 41, 'rig', { r: 8.6, sprit: 9.6 }], ['h', 54.6, 60.4, 0.36, 1], ['f', 57.4, 15, 2.6, 2.4], ['o', [11, 29, 46], 0.92, 8, 1.2], ['v', [53, 61.8], 0.24, 0.45]],
    guns: [['fr194_20c', [53.4, 62.4], 0, 0, { z: 1.5, b: 'main' }], ['fr194_20', 66, 0.86, 0.1, { b: 'main' }], ['fr138_21', [23, 82], 0.66, 0.1, { b: 'sec' }]], labels: { main: '7.6-inch guns', sec: '5.5-inch guns' },
  },
  {
    id: 'tonnerre79', name: 'Tonnerre', cls: 'Tonnerre class', nation: 'France', type: 'BB', role: 'Breastwork monitor', year: 1879, paint: 'victorian', dim: [75.6, 17.6, 6.9], t: [5765, 5871], kts: 13.7, power: '4,200 ihp, 1 shaft, compound', crew: 220, arm: [330, 50, 330],
    blurb: 'One turret forward on a hull barely above the sea, and behind it a deckhouse only eight feet wide with a broad roof, so that the guns could in theory fire past it to the rear.',
    hull: { z: [0, 1.6, 60, 1.9, 88, 2.1, 88, 3, 100, 3], bow: 'ram', rake: 0.6, stern: 'round', sd: 0.36, ports: 0, plank: true },
    parts: [['h', 17, 76, 0.72, 1.9, { deck: 1, r: 1 }], ['h', 25, 56, 0.17, 4.2], ['h', 20.4, 59, 0.46, 0.9, { z: 8, deck: 1 }], ['m', 37.8, 30.8, 'pole', { at: 20, r: 1.4, yards: [], gaff: 8 }], ['f', 51.2, 17.6, 5, 3.4], ['h', 55.8, 58.6, 0.3, 2], ['o', [29], 0.36, 9, 0.6], ['v', [43.6, 24], 0.16, 0.6]],
    guns: [['fr274_20t', 67, 0, 0.1], ['uk47mm', [22, 40], 0.4, 0.1]], labels: { main: '10.8-inch turret' },
  },
  {
    id: 'tempete79', name: 'Tempête (1879)', cls: 'Tempête class', nation: 'France', type: 'BB', role: 'Breastwork monitor', year: 1879, paint: 'victorian', dim: [75, 17.6, 5.4], t: [4793, 4793], kts: 11.7, power: '2,000 ihp, 1 shaft, compound', crew: 174, arm: [330, 50, 330],
    blurb: 'Tonnerre with less draught, less coal and half the power, told apart by her small thin funnel. As a target in 1909 she stood three shots from Marceau at close range.',
    hull: { z: [0, 1.5, 60, 1.7, 86, 1.9, 86, 3, 100, 3], bow: 'ram', rake: 0.6, stern: 'round', sd: 0.36, ports: 0, plank: true },
    parts: [['h', 12.4, 78, 0.72, 2, { deck: 1, r: 2 }], ['h', 23.4, 57, 0.17, 4], ['h', 20.4, 59.6, 0.46, 1, { z: 7.6, deck: 1 }], ['m', 38.6, 30, 'pole', { at: 19.6, r: 1.3, yards: [], gaff: 8 }], ['f', 55, 14.4, 2.6, 2.4], ['h', 23, 25, 0.3, 1.9], ['o', [32, 48], 0.36, 6.5, 0.4], ['v', [44, 28], 0.16, 0.5]],
    guns: [['fr274_20t', 67.4, 0, 0.1], ['uk47mm', [22, 41], 0.4, 0.1]], labels: { main: '10.8-inch turret' },
  },
  {
    id: 'tonnant84', name: 'Tonnant (1884)', cls: 'Tonnant', nation: 'France', type: 'BB', role: 'Barbette coast defence ship', year: 1884, paint: 'victorian', dim: [75, 17.8, 5.3], t: [5010, 5010], kts: 11.6, power: '2,000 ihp, 1 shaft, compound', crew: 175, arm: [450, 50, 350],
    blurb: 'First French ship with a big gun on a barbette at each end, and a quarterdeck a yard above the sea. From her came the four ships of the Terrible class.',
    hull: { z: [0, 1.1, 22.6, 1.4, 22.6, 3.4, 86, 3.4, 94, 2.3, 100, 0.8], bow: 'ram', rake: 1.6, stern: 'round', sd: 0.34, ports: 1, plank: true, tumble: 0.06 },
    parts: [['h', 32.6, 71, 0.6, 3, { deck: 1 }], ['m', 61.4, 30.4, 'fight', { at: 17.8, r: 1.7, yards: [21.4, 4.4] }], ['f', 52.4, 14.6, 2.2, 2.4], ['b', 64, 69.4, 0.4, 'open', 1, { top: 9.4 }], ['o', [40.6, 53], 0.7, 8, 1], ['v', [46, 56.4, 35], 0.2, 0.55]],
    guns: [['fr340_21', [77.8, 26.4], 0, [1, 1.1]], ['uk47mm', [48, 36, 59], 0.5, 0.1]], labels: { main: '13.4-inch barbettes' },
  },
  {
    id: 'furieux87', name: 'Furieux', cls: 'Furieux', nation: 'France', type: 'BB', role: 'Barbette coast defence ship', year: 1887, paint: 'victorian', dim: [75, 17.8, 7.1], t: [5925, 6020], kts: 13, power: '4,600 ihp, 2 shafts, compound', crew: 235, arm: [450, 70, 450],
    blurb: 'A Tonnant with another deck of freeboard. Rebuilt from 1902 with two 9.4-inch turrets and two funnels, she finished as a mother ship for submarines.',
    hull: { z: [0, 2.7, 90, 2.8, 100, 0.8], bow: 'ram', rake: 1.6, stern: 'round', sd: 0.34, ports: 1, plank: true, tumble: 0.08 },
    parts: [['h', 23, 85, 0.66, 2.1, { deck: 1, r: 2 }], ['m', 44, 27.4, 'fight', { at: 17.8, r: 1.6, yards: [20.8, 3.4] }], ['h', 55.6, 63, 0.34, 0.8], ['f', 59.2, 12.2, 3.4, 3], ['b', 63.4, 68, 0.44, 'open', 1, { top: 9.2 }], ['o', [54], 0.56, 9, 0.8], ['v', [40, 51, 57], 0.26, 0.6]],
    guns: [['fr340_21', [78.4, 28.4], 0, 0.1], ['uk47mm', [71, 48, 37], 0.56, 0.1]], labels: { main: '13.4-inch barbettes' },
  },
  BAYARD,
  {
    ...BAYARD, id: 'vauban86', name: 'Duguesclin', cls: 'Vauban class', batch: ['bayard82', 'Vauban', 'Steel hull, rigged as a brig with two masts, and one thick funnel.'], year: 1886, dim: [82.5, 17.45, 7.7], t: [6112, 6210], crew: 440,
    blurb: 'Bayards with a hull of steel, sheathed in wood and copper for long spells abroad. The sails were soon given up and the yards replaced by fighting tops.',
    hull: { z: [0, 4.8, 6.6, 4.8, 6.6, 5.8, 85, 5.9, 85, 6.8, 100, 7.3], bow: 'ram', rake: 4, stern: 'round', sd: 0.36, ports: 1, plank: true, tumble: 0.06 },
    parts: [['m', 33.4, 50, 'rig', { r: 11.4, gaff: 11 }], ['m', 79.4, 50, 'rig', { r: 11.4, sprit: 7 }], ['h', 53, 63, 0.4, 1.6, { deck: 1 }], ['f', 58.8, 14.5, 3, 2.8, { base: 1.6 }], ['b', 66, 69.6, 0.62, 'fly', 1, { top: 11 }], ['o', [22.6, 41], 0.92, 9, 1.4], ['v', [54, 63.4], 0.3, 0.6]],
    guns: [['fr240_19', 71, 0.84, 0.9, { b: 'main' }], ['fr240_19', [48.8, 13], 0, 0.5, { b: 'main' }], ['fr194_20', 92, 0, 0.1, { b: 'sec' }], ['fr138_21c', [44, 52.4, 61.4], 0, 0, { z: 1.6, b: 'light' }], ['uk47mm', [84, 45, 24], 0.7, 0.1, { b: 'aa' }]],
  },
  {
    id: 'fusee85', name: 'Fusée', cls: 'Fusée class', nation: 'France', type: 'PG', role: 'Armoured gunboat', year: 1885, paint: 'victorian', dim: [51.5, 9.9, 3.2], t: [1073, 1124], kts: 12.5, power: '1,500 ihp, 2 shafts, compound', crew: 89, arm: [230, 50, 200],
    blurb: 'One 9.4-inch gun and a battleship\'s armour on a hull no longer than a gunboat, for the defence of river mouths and shoals.',
    hull: { z: [0, 1.4, 4, 3.4, 83, 3.4, 83, 2.4, 92, 2.2, 100, 0.7], bow: 'ram', rake: 1.4, stern: 'round', sd: 0.36, ports: 1, plank: true },
    parts: [['m', 19.8, 24, 'pole', { at: 14.6, r: 1.1, yards: [13.6, 4], gaff: 7 }], ['m', 56, 23.3, 'pole', { at: 14.6, r: 1.1, yards: [13.4, 4], gaff: 7 }], ['h', 33, 43.4, 0.5, 1.7], ['f', 35.2, 10.9, 1.5, 1.6, { cap: 'flat' }], ['b', 38.4, 42.8, 0.46, 'open', 1, { top: 7.6 }], ['o', [20, 48.4], 0.86, 7, 1], ['v', [32, 45, 58.4], 0.34, 0.4]],
    guns: [['fr240_28', 71.4, 0, 0.1], ['fr90_24', 9, 0, 0.1], ['uk47mm', [61, 27], 0.7, 0.1]], labels: { main: '9.4-inch barbette' },
  },
  {
    id: 'acheron88', name: 'Achéron (1888)', cls: 'Achéron class', nation: 'France', type: 'PG', role: 'Armoured gunboat', year: 1888, paint: 'victorian', dim: [56.5, 12.3, 3.6], t: [1690, 1767], kts: 12.3, power: '1,600 ihp, 2 shafts, compound', crew: 110, arm: [200, 50, 200],
    blurb: 'A larger Fusée with her 10.8-inch gun in a closed turret. Styx spent her last years in the harbour of Saigon.',
    hull: { z: [0, 3, 38.6, 3, 38.6, 2.1, 100, 2.1], bow: 'plumb', rake: 0.2, stern: 'round', sd: 0.38, ports: 1, plank: true },
    parts: [['h', 41.6, 60.6, 0.56, 2, { deck: 1 }], ['h', 36.4, 41.4, 0.34, 3], ['f', 38.9, 11, 1.8, 1.8], ['b', 47.4, 52.4, 0.44, 'open', 1, { top: 6.8 }], ['m', 49.6, 20, 'fight', { at: 13.4, r: 1.1, yards: [12.2, 3.6] }], ['o', [12, 29], 0.8, 6.5, 1], ['v', [34, 44, 56], 0.34, 0.4]],
    guns: [['fr274_28', 71.6, 0, 0.1], ['fr100_26', 45, 0.84, 0.1, { b: 'sec' }], ['fr100_26', 4, 0, 0.1, { b: 'sec' }], ['uk47mm', [57, 17], 0.44, 0.1]], labels: { main: '10.8-inch turret', sec: '3.9-inch guns' },
  },
  {
    id: 'valmy94', name: 'Valmy (1894)', cls: 'Jemmapes class', nation: 'France', type: 'BB', role: 'Coast defence battleship', year: 1894, paint: 'victorian', dim: [89, 17.5, 7.1], t: [6476, 6580], kts: 16.7, power: '9,000 ihp, 2 shafts, triple expansion', crew: 313, arm: [450, 100, 450],
    blurb: 'Two of the long 13.4-inch guns of a first-class battleship on six and a half thousand tons, and only a few feet of freeboard. Good for the Channel in summer.',
    hull: { z: [0, 0.9, 4, 2.9, 92, 2.9, 100, 0.8], bow: 'ram', rake: 1.4, stern: 'round', sd: 0.32, ports: 1, plank: true, tumble: 0.08 },
    parts: [['h', 20.4, 30, 0.44, 0.9, { r: 2 }], ['h', 29.4, 67.4, 0.56, 2.1, { deck: 1 }], ['h', 67, 87, 0.44, 1.3, { r: 1 }], ['h', 30.4, 38, 0.4, 3.6], ['h', 57, 66.6, 0.42, 2.4, { deck: 1 }], ['f', 47.4, 15.4, 2.9, 2.9, { cap: 'band', base: 1 }], ['f', 55, 15.4, 2.9, 2.9, { cap: 'band', base: 1 }], ['b', 62, 66.2, 0.42, 'open', 1, { top: 10.6 }], ['m', 64, 30.8, 'fight', { at: 17, r: 1.8, yards: [21, 3.4] }], ['o', [45, 53], 0.52, 9, 2], ['v', [40.6, 51.2], 0.24, 0.6]],
    guns: [['fr340_42', [72.6, 24.8], 0, 0.1], ['fr100_45', [59.4, 41.4], 0.52, 0.1, { b: 'sec' }], ['uk47mm', [66, 36, 31.4, 62], 0.4, 0.1]], labels: { main: '13.4-inch turrets', sec: '3.9-inch guns' },
  },
  {
    id: 'bouvines94', name: 'Bouvines', cls: 'Bouvines class', nation: 'France', type: 'BB', role: 'Coast defence battleship', year: 1894, paint: 'victorian', dim: [89, 17.8, 7.1], t: [6681, 6800], kts: 17, power: '8,500 ihp, 2 shafts, triple expansion', crew: 343, arm: [450, 100, 450],
    blurb: 'Jemmapes with a forecastle, so that she could face a sea, and 12-inch guns in place of the 13.4-inch. In August 1914 she guarded the eastern end of the Channel.',
    hull: { z: [0, 1.1, 3.4, 2.7, 34.4, 2.8, 34.4, 5.1, 100, 5.3], bow: 'ram', rake: 2.8, stern: 'round', sd: 0.32, ports: 2, plank: true, tumble: 0.1 },
    parts: [['h', 18.6, 34.4, 0.5, 1.6, { r: 2 }], ['h', 29.8, 66.6, 0.46, 1.5, { deck: 1 }], ['h', 30, 38, 0.42, 2.5], ['f', 49.6, 15.2, 3.2, 3, { cap: 'band', base: 1 }], ['f', 57.4, 15.2, 3.2, 3, { cap: 'band', base: 1 }], ['m', 31, 25, 'pole', { at: 0, r: 0, yards: [21, 2.6], gaff: 5 }], ['h', 60.4, 66.4, 0.4, 2], ['b', 62, 66, 0.42, 'open', 1, { top: 11 }], ['m', 64, 27.4, 'fight', { at: 17, r: 1.9, yards: [21, 3] }], ['o', [53.6], 0.24, 7, 2.6], ['v', [44, 53.6, 40.4], 0.24, 0.6]],
    guns: [['fr305_40', [71.6, 24.4], 0, [0.8, 0.1]], ['fr100_45', [60.4, 53.4, 46.4, 38.6], 0.72, 0.1, { b: 'sec' }], ['uk47mm', [90, 65, 33], 0.34, 0.1]], labels: { main: '12-inch turrets', sec: '3.9-inch guns' },
  },
];
