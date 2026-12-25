/** British ironclads and pre-dreadnoughts missing from the first lists: the masted turret ships, the long broadside ships and their successors. */
import type { Plan } from './shipplan.ts';
import { PLANS_BRITAIN_OLD } from './plans_britain_old.ts';

const REPULSE = PLANS_BRITAIN_OLD.find((p) => p.id === 'repulse94')!, QUEEN = PLANS_BRITAIN_OLD.find((p) => p.id === 'queen04')!;

export const PLANS_BRITAIN_IRONCLADS: Plan[] = [
  {
    id: 'captain70', name: 'HMS Captain', cls: 'Captain', nation: 'Britain', type: 'BB', role: 'Masted turret ship', year: 1870, paint: 'victorian', dim: [97.5, 16.2, 7.6], t: [7767, 7767], kts: 15.25, power: '5,400 ihp, 2 shafts, single expansion', crew: 500, arm: [203, 0, 254],
    blurb: 'Captain Cowper Coles got his way at last and built a turret ship with full sail, but she floated two feet too deep. A squall off Finisterre rolled her over in September 1870 and drowned nearly 500 men, Coles among them.',
    hull: { z: [0, 5.2, 26, 5.2, 26, 2, 84, 2, 84, 5.4, 100, 5.6], rake: 1.6, stern: 'round', sd: 0.3, ports: 1 },
    parts: [['h', 42, 62, 0.46, 4.2, { deck: 1 }], ['m', 26.4, 44.4, 'rig', { r: 8.4, gaff: 9 }], ['m', 50.2, 56, 'tripod', { at: 27, r: 0, legs: -4, yards: [22.4, 12, 32, 10, 45.4, 6.6, 51, 5] }], ['m', 81.8, 56, 'tripod', { at: 26, r: 0, legs: -4, yards: [21.6, 12, 31, 10, 44.6, 6.6, 50, 5] }], ['f', 57, 15, 4.4, 2.8], ['o', [8, 18], 0.94, 9, 1.2], ['o', [46, 60], 0.36, 8, 0.6], ['v', [53.4, 60.4], 0.1, 0.4]],
    guns: [['uk12mlt', [68.4, 33.4], 0, 0.1], ['uk7ml', [94, 5], 0, 0.1]], labels: { main: '12-inch turrets', sec: '7-inch chase guns' },
  },
  {
    id: 'monarch69', name: 'HMS Monarch', cls: 'Monarch', nation: 'Britain', type: 'BB', role: 'Masted turret ship', year: 1869, paint: 'victorian', dim: [100.6, 17.5, 7.9], t: [8322, 8322], kts: 14.9, power: '7,842 ihp, 1 shaft, single expansion', crew: 575, arm: [178, 0, 254],
    blurb: 'First sea-going warship to carry her guns in turrets, and the first British ship with 12-inch guns. Higher sides brought her safely through the gale that drowned the Captain.',
    hull: { z: [0, 5.2, 14, 4.4, 84, 4.4, 86, 6.2, 100, 6.5], rake: 1.6, stern: 'round', sd: 0.3, ports: 1 },
    parts: [['h', 50.4, 59.4, 0.4, 3.4, { deck: 1 }], ['h', 15, 24, 0.34, 1.2], ['m', 15.9, 47, 'rig', { r: 7.6, gaff: 9 }], ['m', 40.2, 57.4, 'rig', { r: 12.4 }], ['m', 81, 57, 'rig', { r: 12.4, sprit: 14 }], ['f', 55.6, 13.8, 4, 2.8], ['o', [11, 23], 0.94, 9, 1.4], ['o', [35, 73], 0.94, 9, 1.4], ['v', [52.4, 58.4], 0.1, 0.4]],
    guns: [['uk12mlt', [64, 46.4], 0, 0.1], ['uk9ml', 95, 0.24, 0.1], ['uk7ml', 5, 0, 0.1]], labels: { main: '12-inch turrets', sec: 'Chase guns' },
  },
  {
    id: 'achilles68', name: 'HMS Achilles', cls: 'Achilles', nation: 'Britain', type: 'BB', role: 'Broadside ironclad', year: 1868, paint: 'victorian', dim: [115.8, 17.8, 8.3], t: [9829, 9829], kts: 14.3, power: '5,720 ihp, 1 shaft, single expansion', crew: 709, arm: [114, 0, 114],
    blurb: 'A better Warrior, armoured along the whole waterline and the first iron warship built in a royal dockyard. She was finished with four masts, the only British warship so rigged, and soon lost the foremost one.',
    hull: { z: [0, 6.8, 100, 7.1], bow: 'ram', rake: 1.2, stern: 'round', form: 'pre', ent: 0.42, sd: 0.3, ports: 1, plank: true },
    parts: [['m', 20.8, 45.8, 'rig', { r: 8.6, gaff: 10 }], ['m', 41.5, 56.8, 'rig', { r: 12.4 }], ['m', 77, 56.8, 'rig', { r: 12.4, sprit: 13 }], ['f', 53.4, 13.2, 2.4, 2.4], ['f', 63.4, 13.2, 2.4, 2.4], ['h', 45.4, 47.4, 0.2, 1.2], ['h', 56.4, 60, 0.4, 1], ['o', [10.4, 24.6], 0.95, 9, 1.4], ['o', [58], 0.3, 9, 1.2], ['v', [50.4, 60.8, 67], 0.24, 0.5]],
    guns: [['uk8mlc', [44, 62], 0, -0.6, { b: 'main' }], ['uk7mlc', [29, 32.4, 35.8, 39.2, 47.6, 51.2, 54.8, 58.4, 65.6, 69.2, 72.8], 0, -0.6, { b: 'sec' }]], labels: { main: '8-inch guns', sec: '7-inch guns' },
  },
  {
    id: 'agincourt69', name: 'HMS Agincourt', cls: 'Minotaur class', nation: 'Britain', type: 'BB', role: 'Broadside ironclad', year: 1869, paint: 'victorian', dim: [124.1, 18.1, 8.5], t: [10600, 10600], kts: 14.8, power: '6,870 ihp, 1 shaft, single expansion', crew: 800, arm: [140, 0, 140],
    blurb: 'With her sisters the longest single-screw warships ever built, and the only ones with five masts. She was slow to turn under sail or steam, and stuck on the Pearl Rock off Gibraltar in 1871.',
    hull: { z: [0, 7.6, 100, 7.8], bow: 'ram', rake: 2, stern: 'round', form: 'pre', ent: 0.42, sd: 0.3, ports: 1, plank: true },
    parts: [['m', 19.2, 42, 'rig', { r: 6.6, gaff: 9 }], ['m', 31.2, 47, 'rig', { r: 8, gaff: 9 }], ['m', 46, 54, 'rig', { r: 11.4, gaff: 9 }], ['m', 64.4, 54, 'rig', { r: 11.6 }], ['m', 86.2, 53, 'rig', { r: 11.6, sprit: 14 }], ['f', 58.2, 14.2, 2.4, 2.4], ['f', 68.4, 14.2, 2.4, 2.4], ['h', 49.6, 52, 0.2, 1.1], ['o', [10.6, 25, 36.6], 0.95, 9, 1.4], ['v', [55.4, 61, 71.4], 0.24, 0.5]],
    guns: [['uk9mlc', [44, 66], 0, -0.6, { b: 'main' }], ['uk7mlc', [27, 30.4, 33.8, 37.2, 40.6, 47.4, 50.8, 54.2, 57.6, 61, 70, 74], 0, -0.6, { b: 'sec' }]], labels: { main: '9-inch guns', sec: '7-inch guns' },
  },
  {
    id: 'alexandra77', name: 'HMS Alexandra', cls: 'Alexandra', nation: 'Britain', type: 'BB', role: 'Central battery ironclad', year: 1882, paint: 'victorian', dim: [104.9, 19.5, 8], t: [9490, 9490], kts: 15.1, power: '8,498 ihp, 2 shafts, compound', crew: 674, arm: [305, 38, 305],
    blurb: 'Last and best of the ships with guns in an armoured box, and the fastest battleship of her day. As flagship she opened the bombardment of Alexandria in 1882, where Gunner Israel Harding won the Victoria Cross with a live shell and a tub of water.',
    hull: { z: [0, 7.5, 60, 7.6, 100, 8.4], bow: 'ram', rake: 1.4, stern: 'round', sd: 0.3, ports: 1, tumble: 0.1 },
    parts: [['h', 43, 62.6, 0.84, 1, { deck: 1 }], ['m', 17.9, 47, 'rig', { r: 8.8, gaff: 11 }], ['m', 44, 54, 'rig', { r: 12.4 }], ['m', 82, 52, 'rig', { r: 12.4, sprit: 13 }], ['f', 50.4, 19.5, 3.4, 3.2, { base: 1 }], ['f', 63.4, 19.5, 3.4, 3.2, { base: 1 }], ['b', 57.4, 59.6, 0.7, 'fly', 1, { top: 12.2 }], ['o', [8.6, 23, 34], 0.95, 9, 1.2], ['o', [71], 0.9, 9, 1], ['v', [53.6, 67.4], 0.24, 0.7]],
    guns: [['uk11ml', 65.4, 0.8, 0.1, { b: 'main' }], ['uk10mlc', [45.4, 49.6, 54, 58.4, 68.6], 0, -2, { b: 'sec' }], ['uk4_40', [38, 76], 0.6, 0.1]], labels: { main: '11-inch guns', sec: '10-inch battery' },
  },
  {
    id: 'audacious70', name: 'HMS Audacious', cls: 'Audacious class', nation: 'Britain', type: 'BB', role: 'Central battery ironclad', year: 1870, paint: 'victorian', dim: [85.3, 16.5, 6.9], t: [6010, 6010], kts: 13.2, power: '4,020 ihp, 2 shafts, single expansion', crew: 450, arm: [203, 0, 203],
    blurb: 'Steady second-class ironclads for foreign stations, with a battery two storeys high that could fire ahead and astern. Her sister Vanguard was rammed and sunk by the Iron Duke in fog off Ireland in 1875.',
    hull: { z: [0, 5.8, 60, 5.7, 100, 6.4], bow: 'ram', rake: 1, stern: 'round', sd: 0.3, ports: 1 },
    parts: [['h', 44.6, 61.6, 0.96, 1.7, { deck: 1 }], ['m', 19.3, 41, 'rig', { r: 6.6, gaff: 9 }], ['m', 47.4, 51.6, 'rig', { r: 10.6 }], ['m', 84, 50.6, 'rig', { r: 10.6, sprit: 12 }], ['h', 21, 24.6, 0.5, 1.5], ['f', 67.6, 13.6, 3, 2.6], ['o', [14, 33], 0.94, 9, 1.2], ['o', [55], 0.4, 9, 1], ['v', [64, 71.4], 0.24, 0.6]],
    guns: [['uk9mlc', [48, 53, 58], 0, -1.6, { b: 'main' }], ['uk9mlc', [46.4, 59.8], 0, 0.1, { b: 'main' }], ['uk64c', [8, 92], 0, -0.8, { b: 'sec' }]], labels: { main: '9-inch battery', sec: 'Chase guns' },
  },
  {
    id: 'penelope68', name: 'HMS Penelope', cls: 'Penelope', nation: 'Britain', type: 'BB', role: 'Central battery ironclad', year: 1868, paint: 'victorian', dim: [79.3, 15.2, 5.3], t: [4470, 4470], kts: 12.8, power: '4,763 ihp, 2 shafts, single expansion', crew: 350, arm: [152, 0, 152],
    blurb: 'A shallow ironclad with twin screws that could be lifted clear of the water when she sailed. She drifted to leeward badly, but was steady enough to hit well at Alexandria in 1882.',
    hull: { z: [0, 6.6, 100, 6.9], bow: 'ram', rake: 1.6, stern: 'round', form: 'pre', sd: 0.3, ports: 1, plank: true },
    parts: [['m', 19.3, 37.6, 'rig', { r: 8, gaff: 9 }], ['m', 53.2, 43.6, 'rig', { r: 9.8 }], ['m', 86.4, 43, 'rig', { r: 9.8, sprit: 12 }], ['f', 68.6, 17, 2.4, 2.4, { base: 0.8 }], ['h', 57.6, 65, 0.4, 0.9], ['h', 28, 32, 0.4, 0.9], ['o', [12.6, 23.4], 0.94, 8.4, 1.4], ['o', [46], 0.9, 8, 1], ['v', [58.4, 64], 0.5, 0.45]],
    guns: [['uk8mlc', [43, 49, 55, 61], 0, -1.4, { b: 'main' }], ['uk5ml', [94, 5], 0, 0.1, { b: 'sec' }]], labels: { main: '8-inch battery', sec: '5-inch chase guns' },
  },
  {
    ...REPULSE, id: 'hood93', name: 'HMS Hood', cls: 'Royal Sovereign class, turret ship', year: 1893, crew: 690, arm: [457, 76, 432],
    batch: ['repulse94', 'Hood, turret ship', 'Heavy closed turrets in place of open barbettes, so bow and stern had to be one deck lower and she was very wet at sea.'],
    blurb: 'Eighth of the Royal Sovereigns, given armoured turrets because an admiral distrusted open barbettes. The weight cost her a whole deck of freeboard, and no British battleship had such turrets again. She was sunk as a blockship at Portland in 1914.',
    hull: { z: [0, 3.2, 29, 3.4, 29, 5.8, 72, 5.8, 72, 3.6, 100, 3.9], rake: 1.6, stern: 'round', sd: 0.24, ports: 1, tumble: 0.12 },
    guns: [['uk135_30t', [77, 24], 0, 0.2], ['uk6_40c', [42.6, 56.4]], ['uk6_40', [36.6, 50, 64.2], 0.76, 0.1], ['us57_45', [40, 46, 58, 62], 0.5, 0.1], ['us57_45', [8, 88], 0.4, 0.1], ['uk18t', [82, 18], 0.6]],
    parts: REPULSE.parts.filter((q) => q[0] !== 't'),
  },
  {
    ...QUEEN, id: 'duncan03', name: 'HMS Duncan', cls: 'Duncan class', year: 1903, dim: [131.7, 23, 7.9], t: [13745, 14900], kts: 19, power: '18,000 ihp, 2 shafts, triple expansion', crew: 720, arm: [178, 51, 254],
    blurb: 'Hurried out to match fast French and Russian battleships, with thinner armour and nineteen knots. Her sister Russell struck a mine off Malta in 1916, and Cornwallis fired the first shot at the Dardanelles.',
    parts: QUEEN.parts.map((q) => (q[0] === 'f' ? ['f', q[1] === 60.4 ? 61.4 : q[1], q[2], 4, 4, q[5]] as typeof q : q)),
  },
  {
    id: 'arkroyal14', name: 'HMS Ark Royal (1914)', cls: 'Ark Royal', nation: 'Britain', type: 'AK', role: 'Seaplane carrier', year: 1915, dim: [111.6, 15.5, 5.7], t: [7080, 7450], kts: 11, power: '3,000 ihp, 1 shaft, triple expansion', crew: 180,
    blurb: 'First ship built from the keel up to carry aircraft, with a hangar in the hold and steam cranes to swing seaplanes out. Her machines spotted for the guns at the Dardanelles; as Pegasus she served through the next war too.',
    air: [['short184', 3], ['sopbaby', 3]],
    hull: { z: [0, 6.8, 30, 6.8, 30, 6, 100, 6.8], rake: 0.4, bow: 'plumb', stern: 'counter', over: 3.4, sd: 0.4, form: 'cr', ports: 2, plank: true },
    parts: [['h', 9.4, 28, 0.62, 2.6, { deck: 1, rail: 2 }], ['f', 25, 21, 2.6, 2.6, { base: 0.8 }], ['m', 9, 24.6, 'pole', { yards: [], gaff: 5 }], ['h', 32.4, 41, 0.7, 3.6, { deck: 1, rail: 2 }], ['b', 33.4, 40, 0.64, 'open', 1, { top: 13 }], ['m', 32.8, 39.6, 'pole', { yards: [20.6, 5] }], ['m', 42.4, 18, 'pole', { yards: [] }], ['h', 46, 59, 0.5, 0.9], ['k', 62.6, 0.6, 7, 12, 0.3], ['o', [14, 21], 0.86, 9, 2.4], ['v', [27.4, 29.6, 38.4], 0.44, 0.6], ['w', 95, 0.6]],
    guns: [['uk12pdr', [96, 4], 0.24, 0.1]], labels: { main: '12 pounder guns' },
  },
];
