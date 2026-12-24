import type { Plan } from './shipplan.ts';

/* British ships missing after the first rounds, one: broadside and turret ships, corvettes and sloops of 1860 to 1890. Measured from side views and broadside photographs. */
const HECTOR: Plan = {
  id: 'hector64', name: 'HMS Hector', cls: 'Hector class', nation: 'Britain', type: 'BB', role: 'Broadside ironclad', year: 1868, paint: 'victorian', dim: [85.4, 17.14, 7.6], t: [6710, 6710], kts: 12.65, power: '3,260 ihp, 1 shaft, single expansion', crew: 530, arm: [114, 0, 114],
  blurb: 'A stouter Defence with armour along the whole gun deck. She was overweight and rolled badly, and years later, as a torpedo school, she tried out the first wireless sets in the navy.',
  hull: { z: [0, 6.8, 40, 6.3, 100, 6.4], bow: 'plumb', rake: 0.2, stern: 'round', form: 'pre', ent: 0.42, sd: 0.32, ports: 0, plank: true },
  parts: [['m', 18.8, 38.6, 'pole', { yards: [], gaff: 9 }], ['m', 41.8, 42, 'rig', { r: 12.2 }], ['m', 80.4, 41.4, 'rig', { r: 12.2, sprit: 15 }], ['h', 44.4, 57.8, 0.36, 1.1, { deck: 1 }], ['f', 58.4, 13.2, 3.4, 2.8], ['h', 61, 64, 0.4, 0.9], ['o', [11, 22], 0.95, 8, 1.2], ['o', [49], 0.24, 9, 0.2], ['v', [55.2, 66], 0.24, 0.45]],
  guns: [['uk8mlc', [31, 63.4], 0, -1.9, { b: 'main' }], ['uk7mlc', [36.4, 41.8, 47, 52.6, 58], 0, -1.9, { b: 'sec' }], ['uk7ml', [94, 6], 0, 0.1, { b: 'sec' }]], labels: { main: '8-inch guns', sec: '7-inch guns' },
};

export const PLANS_BRITAIN2: Plan[] = [
  HECTOR,
  {
    id: 'princeconsort64', name: 'HMS Prince Consort', cls: 'Prince Consort class', nation: 'Britain', type: 'BB', role: 'Broadside ironclad', year: 1867, paint: 'victorian', dim: [83.2, 17.83, 7.3], t: [6832, 6832], kts: 12.5, power: '4,000 ihp, 1 shaft, single expansion', crew: 605, arm: [114, 0, 114],
    blurb: 'A wooden line-of-battle ship caught on the slip, cut down a deck and plated with iron. On her first passage to Liverpool a gale found her scuppers blocked and she nearly foundered in the Irish Sea.',
    hull: { z: [0, 8, 24, 7.4, 100, 7.3], bow: 'plumb', rake: 0.2, stern: 'round', form: 'pre', ent: 0.42, sd: 0.32, ports: 1, plank: true },
    parts: [['m', 19.4, 44.8, 'rig', { r: 9.8, gaff: 10 }], ['m', 48.2, 51, 'rig', { r: 12.4 }], ['m', 80.4, 49.6, 'rig', { r: 12.4, sprit: 14 }], ['f', 37.9, 14.4, 2.6, 2.6], ['f', 62.8, 14.4, 3, 2.8], ['h', 50.6, 60.6, 0.36, 0.9, { deck: 1 }], ['o', [14, 26], 0.95, 8.6, 1.4], ['o', [55.6], 0.22, 9, 0.2], ['v', [43, 66.6], 0.24, 0.5]],
    guns: [['uk8mlc', [35.6, 66], 0, -2.5, { b: 'main' }], ['uk7mlc', [15, 20, 25, 30, 40.8, 45.8, 51, 56, 61.2], 0, -2.5, { b: 'sec' }], ['uk7ml', 94, 0, 0.1, { b: 'sec' }]], labels: { main: '8-inch guns', sec: '7-inch guns' },
  },
  {
    id: 'enterprise64', name: 'HMS Enterprise', cls: 'Enterprise', nation: 'Britain', type: 'BB', role: 'Ironclad sloop', year: 1868, paint: 'victorian', dim: [54.9, 11, 4.2], t: [1350, 1350], kts: 9.9, power: '690 ihp, 1 shaft, single expansion', crew: 130, arm: [114, 0, 114],
    blurb: 'Smallest seagoing ironclad of the Royal Navy: a sloop altered while building, wood below and iron above. Her four guns stood in one armoured box, with bulwarks that folded away so they could fire ahead and astern.',
    hull: { z: [0, 3.8, 100, 4.1], bow: 'ram', rake: 1.6, stern: 'round', form: 'pre', ent: 0.42, sd: 0.32, ports: 0, plank: true },
    parts: [['h', 40, 58.6, 0.94, 0.5, { deck: 1 }], ['m', 19.6, 22, 'pole', { yards: [], gaff: 7 }], ['m', 45.2, 31, 'rig', { r: 7.8 }], ['m', 78.2, 31, 'rig', { r: 7.8, sprit: 8 }], ['h', 52.8, 57.4, 0.32, 1.7], ['f', 55, 8.2, 1.8, 1.8], ['o', [10, 25], 0.92, 7, 1.2], ['v', [61.6, 50], 0.2, 0.35], ['h', 28, 33, 0.3, 0.8]],
    guns: [['uk7mlc', [43, 56.4], 0, -0.2]], labels: { main: '7-inch battery' },
  },
  {
    id: 'favorite66', name: 'HMS Favorite', cls: 'Favorite', nation: 'Britain', type: 'BB', role: 'Ironclad corvette', year: 1869, paint: 'victorian', dim: [68.6, 14.3, 6.5], t: [3232, 3232], kts: 11.8, power: '1,770 ihp, 1 shaft, single expansion', crew: 250, arm: [114, 0, 114],
    blurb: 'A wooden corvette turned into an ironclad on the stocks by Edward Reed, one of three he used to prove his short armoured battery. She spent her active years on the North American station.',
    hull: { z: [0, 4.9, 80, 4.9, 90, 5.4, 100, 6], bow: 'plumb', rake: 0.4, stern: 'round', form: 'pre', ent: 0.42, sd: 0.32, ports: 1, plank: true },
    parts: [['m', 14.8, 32, 'rig', { r: 7.2, gaff: 8 }], ['m', 41.4, 39, 'rig', { r: 10.6 }], ['m', 83.4, 38.6, 'rig', { r: 10.8, sprit: 13 }], ['f', 60.8, 11.4, 2.8, 2.4, { base: 0.8 }], ['h', 43, 46.4, 0.34, 0.9], ['o', [17.4], 0.94, 7, 1.4], ['o', [52], 0.9, 8.4, 1.2], ['v', [56.6, 66], 0.24, 0.4], ['h', 28, 34, 0.34, 0.7]],
    guns: [['uk7mlc', [40.4, 47.2, 53.8, 60], 0, -0.7, { b: 'main' }], ['uk64c', [92, 6], 0, -0.7, { b: 'sec' }]], labels: { main: '7-inch battery', sec: 'Chase guns' },
  },
  {
    id: 'royalsovereign64', name: 'HMS Royal Sovereign', cls: 'Royal Sovereign', nation: 'Britain', type: 'BB', role: 'Turret ship', year: 1864, paint: 'victorian', dim: [75, 18.9, 7.1], t: [5080, 5080], kts: 11, power: '2,460 ihp, 1 shaft, single expansion', crew: 300, arm: [140, 25, 254],
    blurb: 'Launched as a wooden three-decker of 121 guns and cut down almost to the water for Captain Coles to try his turrets. In a trial Bellerophon fired three heavy shells at one of them and it still turned.',
    hull: { z: [0, 2.4, 100, 2.9], bow: 'plumb', rake: 0.8, stern: 'round', form: 'pre', ent: 0.38, sd: 0.4, ports: 0, plank: true },
    parts: [['h', 61.8, 70.4, 0.34, 3, { deck: 1 }], ['h', 70.4, 74.6, 0.3, 2], ['f', 67.4, 16.4, 3.8, 3], ['h', 23.6, 27.6, 0.3, 2.2], ['h', 39.8, 48.8, 0.3, 2.2, { deck: 1 }], ['m', 11.6, 17.4, 'pole', { yards: [], gaff: 6 }], ['m', 41, 22, 'pole', { yards: [], gaff: 10 }], ['m', 88.2, 21.4, 'pole', { yards: [], gaff: 8 }], ['o', [18.6, 33], 0.93, 8.4, 1.4], ['o', [46, 56], 0.93, 7.6, 1.4], ['v', [62.8, 73.6], 0.2, 0.5], ['h', 93.4, 95.6, 0.2, 1.4]],
    guns: [['uk105sbt', 80.6, 0, 0.1], ['uk105sbs', [56.4, 33.6, 18], 0, 0.1]], labels: { main: '10.5-inch turrets', sec: '10.5-inch turrets' },
  },
  {
    id: 'princealbert66', name: 'HMS Prince Albert', cls: 'Prince Albert', nation: 'Britain', type: 'BB', role: 'Turret ship', year: 1866, paint: 'victorian', dim: [73.2, 14.66, 6], t: [3687, 3687], kts: 11.3, power: '2,130 ihp, 1 shaft, single expansion', crew: 201, arm: [114, 28, 267],
    blurb: 'First British ship designed from the keel up to carry turrets: four of them, each turned by eighteen men. She was named for the late Prince, and to please the Queen she stayed on the list for thirty-three years.',
    hull: { z: [0, 2.3, 100, 2.6], bow: 'plumb', rake: 0.2, stern: 'round', form: 'pre', ent: 0.42, sd: 0.34, ports: 0, plank: true },
    parts: [['h', 45.6, 58.6, 0.36, 2.8, { deck: 1 }], ['f', 52.4, 10.9, 3.4, 2.6], ['m', 30.6, 27.8, 'pole', { yards: [] }], ['m', 75.4, 28, 'pole', { yards: [20.4, 3.4] }], ['h', 32, 38, 0.3, 1.2], ['b', 56.4, 58.6, 0.5, 'fly', 1, { top: 7.4 }], ['o', [21, 41.4], 0.9, 8, 1.4], ['v', [47, 57], 0.24, 0.45], ['h', 90, 93, 0.2, 1]],
    guns: [['uk9mls', [83.4, 66, 25.6, 14.2], 0, 0.1]], labels: { main: '9-inch turrets' },
  },
  {
    id: 'orpheus61', name: 'HMS Orpheus', cls: 'Jason class', nation: 'Britain', type: 'CL', role: 'Wooden screw corvette', year: 1861, paint: 'victorian', dim: [71.4, 12.39, 5.8], t: [2365, 2365], kts: 12, power: '1,333 ihp, 1 shaft, single expansion', crew: 240,
    blurb: 'Last of the plain wooden corvettes, all their guns on one open deck. Orpheus struck the bar of Manukau harbour, New Zealand, in February 1863 and 189 men died, still the worst wreck on that coast.',
    hull: { z: [0, 4.8, 12, 4.4, 80, 4.4, 100, 5.4], bow: 'clipper', rake: 4.6, stern: 'counter', over: 2, form: 'pre', ent: 0.46, sd: 0.34, ports: 1, plank: true },
    parts: [['m', 13.4, 31.4, 'rig', { r: 6.8, gaff: 9 }], ['m', 40.4, 38, 'rig', { r: 9.8 }], ['m', 76.8, 38, 'rig', { r: 9.4, sprit: 11 }], ['f', 59, 9, 2.4, 2.2], ['h', 45, 55, 0.3, 0.6], ['o', [6.4, 17.4], 0.94, 7.6, 0.9], ['o', [50], 0.24, 9, 0.1], ['v', [63.6, 56.6], 0.2, 0.4]],
    guns: [['uk68c', [15.6, 21.8, 28.2, 34.6, 41, 48, 54.2, 60.6, 66.8, 73.4], 0, -0.4, { b: 'main' }], ['uk7ml', 90, 0, 0.1, { b: 'sec' }]], labels: { main: '8-inch shell guns', sec: '110 pounder pivot' },
  },
  {
    id: 'thetis73', name: 'HMS Thetis', cls: 'Briton class', nation: 'Britain', type: 'CL', role: 'Wooden screw corvette', year: 1873, paint: 'victorian', dim: [69, 10.97, 5.4], t: [1854, 1854], kts: 13.4, power: '2,275 ihp, 1 shaft, compound', crew: 220,
    blurb: 'Reed gave his wooden corvettes a ram bow, not to sink anything but to carry guns farther forward. Her heavy guns slid across the deck on rails, so that most of them could be brought to whichever side was fighting.',
    hull: { z: [0, 5, 10, 4.6, 88, 4.6, 100, 5.4], bow: 'ram', rake: 1, stern: 'counter', over: 1.6, form: 'pre', ent: 0.44, sd: 0.34, ports: 1, plank: true },
    parts: [['m', 14.4, 29, 'rig', { r: 6.8, gaff: 8 }], ['m', 40.4, 36.6, 'rig', { r: 9.4 }], ['m', 80.6, 35, 'rig', { r: 8.8, sprit: 11 }], ['f', 56.8, 12, 2.4, 2], ['h', 16, 27, 0.2, 0.9], ['h', 28, 38, 0.2, 0.7], ['h', 46.4, 62, 0.3, 0.6, { deck: 1 }], ['b', 63.4, 65.6, 0.8, 'fly', 1, { top: 7 }], ['o', [23, 48], 0.94, 8, 1.2], ['v', [52, 61], 0.2, 0.4]],
    guns: [['uk64c', [22, 31.2, 47.2, 54, 61, 67.8], 0, -0.4], ['uk64c', 90, 0, 0]], labels: { main: '64 pounders' },
  },
  {
    id: 'diamond75', name: 'HMS Diamond', cls: 'Amethyst class', nation: 'Britain', type: 'CL', role: 'Wooden screw corvette', year: 1875, paint: 'victorian', dim: [72.6, 11.27, 5.5], t: [1970, 1970], kts: 12.5, power: '2,140 ihp, 1 shaft, compound', crew: 225,
    blurb: 'Fast under sail and graceful to look at, with the knee bow brought back. Her sister Amethyst joined Shah in 1877 against the rebel turret ship Huascar, the only wooden warship ever to fight an armoured one at sea under British colours.',
    hull: { z: [0, 5, 14, 4.6, 80, 4.4, 100, 5.2], bow: 'clipper', rake: 4, stern: 'counter', over: 2.4, form: 'pre', ent: 0.46, sd: 0.32, ports: 1, plank: true },
    parts: [['m', 16.4, 29, 'rig', { r: 6.8, gaff: 9 }], ['m', 39.2, 36.4, 'rig', { r: 10 }], ['m', 76, 35.4, 'rig', { r: 10, sprit: 10 }], ['f', 55, 12, 3, 2.4, { base: 1 }], ['h', 42.4, 52, 0.3, 0.7, { deck: 1 }], ['b', 63, 65, 0.8, 'fly', 1, { top: 6.8 }], ['o', [14.8, 29.6], 0.94, 9, 1.3], ['v', [59.4, 49.6], 0.2, 0.4]],
    guns: [['uk64c', [24.6, 31, 44.6, 50.6, 57, 63.2], 0, -0.3], ['uk64c', 91, 0, 0]], labels: { main: '64 pounders' },
  },
  {
    id: 'emerald78', name: 'HMS Emerald', cls: 'Emerald class', nation: 'Britain', type: 'CL', role: 'Composite screw corvette', year: 1878, paint: 'victorian', dim: [73, 12.19, 5.5], t: [2120, 2120], kts: 13.9, power: '2,170 ihp, 1 shaft, compound', crew: 230,
    blurb: 'Iron frames, teak planks and copper sheathing, for years on far stations without a dock. Emerald and her five sisters were beautiful and uncomfortable, pitching over every sea like a seesaw.',
    hull: { z: [0, 5, 20, 4.8, 80, 4.8, 100, 5.8], bow: 'clipper', rake: 4, stern: 'counter', over: 2.8, form: 'pre', ent: 0.46, sd: 0.32, ports: 1, plank: true },
    parts: [['m', 15.4, 28, 'rig', { r: 6.6, gaff: 7 }], ['m', 39.2, 34.8, 'rig', { r: 10 }], ['m', 74.6, 34.4, 'rig', { r: 10, sprit: 12 }], ['f', 56.6, 10, 2.8, 2.4], ['h', 42, 53.6, 0.3, 0.7, { deck: 1 }], ['b', 63, 65, 0.8, 'fly', 1, { top: 7.2 }], ['o', [15.6, 30], 0.94, 8.4, 1.5], ['o', [48], 0.26, 8, 0.1], ['v', [61, 54.6], 0.2, 0.4]],
    guns: [['uk64c', [24.6, 34.2, 44.2, 53.6, 62.6], 0, -0.6], ['uk64c', 93, 0, -0.2]], labels: { main: '64 pounders' },
  },
  {
    id: 'peterel62', name: 'HMS Peterel', cls: 'Rosario class', nation: 'Britain', type: 'PG', role: 'Wooden screw sloop', year: 1862, paint: 'victorian', dim: [52, 9.24, 4.4], t: [849, 849], kts: 9.5, power: '478 ihp, 1 shaft, single expansion', crew: 130,
    blurb: 'Eleven guns on a hull like a clipper yacht, for chasing slavers and showing the flag. Her sister Rosario burned villages in the New Hebrides over the kidnapping of island labourers, and was damned for it at home.',
    hull: { z: [0, 3.9, 14, 3.4, 80, 3.4, 100, 4.6], bow: 'clipper', rake: 4, stern: 'counter', over: 2.6, form: 'cr', full: 1.6, ent: 0.54, run: 0.44, sd: 0.3, ports: 1, plank: true },
    parts: [['m', 14, 21, 'pole', { yards: [], gaff: 7 }], ['m', 35.4, 26, 'rig', { r: 7 }], ['m', 73, 25, 'rig', { r: 7, sprit: 8 }], ['f', 59.6, 9, 1.8, 1.6, { rake: 0.4, base: 0.4 }], ['h', 42, 47, 0.3, 0.8], ['h', 61.6, 65, 0.3, 0.7], ['o', [16.6, 31], 0.93, 6.6, 1], ['v', [51.4, 64], 0.2, 0.32]],
    guns: [['uk64c', [19.4, 27, 46.4, 52.6], 0, -0.4, { b: 'main' }], ['uk5ml', [84, 8], 0, 0.1, { b: 'sec' }]], labels: { main: '32 pounders', sec: 'Armstrong pivot guns' },
  },
  {
    id: 'dolphin84', name: 'HMS Dolphin', cls: 'Dolphin class', nation: 'Britain', type: 'PG', role: 'Composite screw sloop', year: 1884, paint: 'victorian', dim: [48.8, 9.75, 4.3], t: [925, 925], kts: 11.5, power: '720 ihp, 1 shaft, compound', crew: 115,
    blurb: 'First sloop to land her muzzle-loaders for the new breech-loading guns. She was at Suakin in 1885, and as a hulk gave her name to the submarine base at Gosport, HMS Dolphin.',
    hull: { z: [0, 3.6, 20, 3.5, 20, 2.9, 71, 2.9, 71, 3.7, 100, 4.7], bow: 'plumb', rake: 0.2, stern: 'counter', over: 2, form: 'cr', full: 1.7, ent: 0.52, run: 0.44, sd: 0.3, ports: 1, plank: true },
    parts: [['m', 16, 21.4, 'pole', { yards: [], gaff: 7 }], ['m', 39, 28, 'rig', { r: 7.2 }], ['m', 79.6, 28, 'rig', { r: 6.4, sprit: 11 }], ['f', 61.4, 9.4, 1.8, 1.6, { rake: 0.5, base: 0.4 }], ['h', 52, 67, 0.36, 0.9, { deck: 1 }], ['b', 65, 67.6, 0.8, 'fly', 1, { top: 6.8 }], ['o', [21, 35.6], 0.93, 6.6, 1.3], ['v', [47.4, 69], 0.2, 0.32]],
    guns: [['uk6_26', [32, 54], 0.82, 0.1, { b: 'main' }], ['uk5_25c', [6, 87], 0, -0.4, { b: 'sec' }]], labels: { main: '6-inch guns', sec: '5-inch guns' },
  },
];
