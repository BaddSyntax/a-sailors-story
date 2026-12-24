import type { Plan } from './shipplan.ts';
import './weapons_plan_usa.ts';

/* American ironclads and wooden steamers of the Civil War and after. */
export const PLANS_USA_IRON: Plan[] = [
  {
    id: 'monitor', name: 'USS Monitor', cls: 'Monitor', nation: 'USA', type: 'BB', role: 'Turret ironclad', year: 1862, paint: 'black', dim: [52.4, 12.6, 3.2], t: [987, 987], kts: 6, power: '320 ihp, 1 shaft, Ericsson vibrating lever engine', crew: 49, arm: [114, 25, 229],
    blurb: 'John Ericsson\'s cheesebox on a raft, whose fight with CSS Virginia in Hampton Roads made every wooden navy out of date. She foundered off Cape Hatteras before the year was out.',
    hull: { z: [0, 0.8, 50, 0.7, 100, 0.6], bow: 'plumb', rake: 0.2, stern: 'cruiser', ports: 0, sd: 0.3, sw: 0.02, ent: 0.48, run: 0.5, form: 'tub', plank: false, full: 1.7 },
    parts: [['h', 81.6, 84.6, 0.2, 1.2], ['h', 16.8, 19, 0.16, 0.8], ['f', 31.4, 2.7, 1.1, 1.1, { y: 0.26 }], ['v', [26.4], 0.2, 0.3]],
    guns: [['us11dt', 46.7, 0, 0]],
  },
  {
    id: 'passaic', name: 'USS Passaic', cls: 'Passaic class', nation: 'USA', type: 'BB', role: 'Monitor', year: 1862, paint: 'black', dim: [61, 14, 3.2], t: [1875, 1875], kts: 7, power: '320 ihp, 1 shaft, Ericsson vibrating lever engine', crew: 75, arm: [127, 25, 279],
    blurb: 'Ericsson\'s improved Monitor, with the pilot house on top of the turret and a gun big enough to crack casemates. The class took a terrible hammering from the forts at Charleston in April 1863.',
    hull: { z: [0, 0.6, 50, 0.7, 100, 1.3], bow: 'plumb', rake: 0.3, stern: 'cruiser', ports: 0, sd: 0.3, form: 'tub', plank: false, full: 2.2 },
    parts: [['f', 33.7, 6, 1.6, 1.6, { base: 0.6 }], ['h', 26.6, 30, 0.2, 1.4], ['h', 62, 64.4, 0.18, 0.6], ['h', 84.4, 86.6, 0.18, 0.7], ['o', [20.4], 0.56, 7, 1.2], ['v', [38], 0.22, 0.4], ['m', 6, 6, 'pole']],
    guns: [['us15dt', 50, 0, 0]],
  },
  {
    id: 'canonicus', name: 'USS Saugus', cls: 'Canonicus class', nation: 'USA', type: 'BB', role: 'Monitor', year: 1864, paint: 'black', dim: [68, 13.2, 3.9], t: [2100, 2100], kts: 8, power: '320 ihp, 1 shaft, Ericsson vibrating lever engine', crew: 100, arm: [127, 38, 254],
    blurb: 'The third pattern of Ericsson monitor, with finer lines and a stouter turret base. Her sister Tecumseh struck a mine at Mobile Bay and went down in under a minute.',
    hull: { z: [0, 0.9, 50, 0.8, 100, 1.1], bow: 'plumb', rake: 0.3, stern: 'cruiser', ports: 0, sd: 0.3, form: 'tub', plank: false, full: 2.1 },
    parts: [['h', 35, 39.4, 0.24, 1.6], ['f', 37.2, 7.2, 2, 2], ['f', 52.6, 8.6, 0.6, 0.6], ['h', 41, 51, 0.36, 1.6], ['o', [46], 0.2, 6.6, 0.4], ['m', 3, 10, 'pole'], ['v', [55.4], 0.2, 0.4]],
    guns: [['us15dt', 65, 0, 0]],
  },
  {
    id: 'miantonomoh', name: 'USS Miantonomoh', cls: 'Miantonomoh class', nation: 'USA', type: 'BB', role: 'Twin-turret monitor', year: 1865, paint: 'black', dim: [78.8, 16.1, 3.9], t: [3400, 3400], kts: 9, power: '1,400 ihp, 2 shafts, horizontal back-acting engines', crew: 150, arm: [127, 38, 254],
    blurb: 'A wooden-hulled monitor with two turrets that crossed the Atlantic in 1866, mostly under tow, and visited half the ports of Europe. Royal Navy officers went home from her very thoughtful.',
    hull: { z: [0, 0.9, 50, 0.9, 100, 1], bow: 'plumb', rake: 0.4, stern: 'round', ports: 0, sd: 0.34, form: 'tub', plank: true, full: 2.2 },
    parts: [['h', 35, 63.4, 0.34, 2.8, { deck: 1 }], ['f', 56.5, 9.1, 2.4, 2.4, { base: 0.6 }], ['f', 44, 6.4, 1.6, 1.6], ['o', [46.6, 59], 0.56, 8, 1.2], ['m', 4, 8, 'pole'], ['k', 83, 0, 4, 4]],
    guns: [['us15dt', [27.9, 70.5], 0, 0]],
  },
  {
    id: 'dictator', name: 'USS Dictator', cls: 'Dictator', nation: 'USA', type: 'BB', role: 'Seagoing monitor', year: 1864, paint: 'black', dim: [95.1, 15.2, 6.3], t: [4438, 4438], kts: 11, power: '3,500 ihp, 1 shaft, Ericsson vibrating lever engine', crew: 175, arm: [152, 51, 381],
    blurb: 'Ericsson\'s idea of a monitor for the open ocean, and he chose the name to annoy European governments. Worn shaft bearings kept her out of the only attack she was meant to join.',
    hull: { z: [0, 1.3, 50, 1.2, 100, 1.4], bow: 'plumb', rake: 0.4, stern: 'round', ports: 0, sd: 0.3, form: 'pre', plank: false, full: 2.1 },
    parts: [['h', 28.4, 48.6, 0.3, 2.8, { deck: 1 }], ['f', 38.6, 10.6, 2.1, 2.1, { base: 0.6 }], ['f', 22.8, 7.7, 1.3, 1.3], ['f', 82.6, 4.4, 0.7, 0.7], ['o', [33.6, 44], 0.5, 7.5, 1.4], ['m', 1.6, 8.4, 'pole']],
    guns: [['us15dt', 54.2, 0, 0]],
  },
  {
    id: 'roanoke', name: 'USS Roanoke', cls: 'Roanoke', nation: 'USA', type: 'BB', role: 'Three-turret ironclad', year: 1863, paint: 'black', dim: [80.8, 16.2, 6.7], t: [4395, 4395], kts: 6, power: '440 ihp, 1 shaft, trunk engine', crew: 350, arm: [114, 38, 279],
    blurb: 'A steam frigate cut down to her gun deck and given three turrets in a row, the first ship with more than two. She rolled so badly that she spent the war guarding Hampton Roads.',
    hull: { z: [0, 2, 50, 1.8, 100, 1.8], bow: 'plumb', rake: 0.4, stern: 'round', ports: 0, sd: 0.26, form: 'pre', plank: true },
    parts: [['h', 57, 62.4, 0.36, 2], ['f', 59.6, 12.9, 1.9, 1.9], ['f', 66.3, 8.8, 0.6, 0.6], ['f', 64, 4, 1.8, 1.8], ['m', 41.6, 14.4, 'pole'], ['h', 82.6, 85.8, 0.3, 0.9], ['h', 9.4, 13, 0.3, 0.6], ['h', 42.6, 46.6, 0.3, 0.5], ['o', [52], 0.66, 7.5, 1], ['m', 98, 6, 'pole']],
    guns: [['us15dt', 76.5, 0, 0], ['us15dt', 34, 0, 0], ['us11dt', 20, 0, 0]],
  },
  {
    id: 'wampanoag', name: 'USS Wampanoag', cls: 'Wampanoag class', nation: 'USA', type: 'CL', role: 'Wooden screw frigate', year: 1868, paint: 'victorian', dim: [107, 13.8, 5.6], t: [4215, 4215], kts: 17.7, power: '4,100 ihp, 1 shaft, geared horizontal engines', crew: 330,
    blurb: 'Meant to hunt British merchantmen, she ran at over seventeen knots for a day and a half and was the fastest ship in the world. The navy decided she was all engine and laid her up.',
    hull: { z: [0, 5.2, 20, 4.8, 78, 4.8, 100, 5.7], bow: 'plumb', stern: 'counter', over: 5.6, ports: 0, sd: 0.34, form: 'pre', ent: 0.5, run: 0.42, full: 1.8 },
    parts: [['h', 45.6, 55.6, 0.3, 0.7], ['f', 31.6, 16.5, 2.5, 2.3, { rake: 1.8, base: 0.4 }], ['f', 38.4, 16.5, 2.5, 2.3, { rake: 1.8, base: 0.4 }], ['f', 62.8, 16.5, 2.5, 2.3, { rake: 1.8, base: 0.4 }], ['f', 70, 16.5, 2.5, 2.3, { rake: 1.8, base: 0.4 }], ['m', 16.4, 42, 'rig', { r: 6, gaff: 9, rake: 2 }], ['m', 42.4, 45, 'rig', { r: 11, gaff: 7, rake: 2 }], ['m', 75.4, 43.5, 'rig', { r: 11, gaff: 7, rake: 2 }], ['o', [21, 26.6], 0.8, 7, 0.8]],
    guns: [['us9dc', [24.6, 32, 42, 58, 66.4], 0, -1.2], ['us64p', 90, 0, 0.05], ['us64p', 10, 0, 0.05]],
  },
  {
    id: 'trenton', name: 'USS Trenton', cls: 'Trenton', nation: 'USA', type: 'CL', role: 'Wooden screw frigate', year: 1877, paint: 'victorian', dim: [82.3, 14.6, 6.3], t: [3900, 3900], kts: 12.8, power: '3,100 ihp, 1 shaft, compound', crew: 416,
    blurb: 'Among the first warships in the world lit by electricity, and one of the last American ones built of oak. In the hurricane at Apia in 1889 her crew cheered HMS Calliope out to sea before their own ship was lost.',
    hull: { z: [0, 7.4, 50, 6.8, 100, 7.6], bow: 'clipper', rake: 1.6, stern: 'counter', over: 4.6, ports: 0, sd: 0.4, form: 'pre' },
    parts: [['h', 51, 61, 0.3, 1], ['f', 57, 15.5, 2.6, 2.4, { base: 0.4 }], ['m', 19.8, 43, 'rig', { r: 8.4, gaff: 9 }], ['m', 45.5, 50.6, 'rig', { r: 11.4 }], ['m', 81, 49, 'rig', { r: 11.4 }], ['o', [18, 35, 58, 77], 0.88, 8, 0.8], ['v', [52.6, 65], 0.24, 0.5]],
    guns: [['us8rmlc', [23, 35.6, 48.5, 64.5, 77], 0, -2]],
  },
  {
    id: 'housatonic', name: 'USS Housatonic', cls: 'Ossipee class', nation: 'USA', type: 'CL', role: 'Wooden screw sloop', year: 1862, paint: 'victorian', dim: [71.8, 11.6, 5], t: [1934, 1934], kts: 9.5, power: '700 ihp, 1 shaft, horizontal back-acting engine', crew: 214,
    blurb: 'Blockading Charleston on a calm night in February 1864, she became the first warship ever sunk by a submarine. The hand-cranked H. L. Hunley did not come home either.',
    hull: { z: [0, 5.2, 50, 4.6, 100, 5.6], bow: 'clipper', rake: 4, stern: 'counter', over: 3.6, ports: 0, sd: 0.38, form: 'pre', ent: 0.5, run: 0.46, full: 1.6 },
    parts: [['h', 44, 52, 0.26, 0.9], ['f', 48, 10.3, 1.8, 1.8, { base: 0.4 }], ['m', 15.2, 32, 'pole', { gaff: 8, at: 16, r: 1 }], ['m', 37.2, 43.5, 'rig', { r: 8 }], ['m', 70.6, 42, 'rig', { r: 7.4 }], ['o', [11.6, 24, 50], 0.9, 7, 1]],
    guns: [['us11p', 60, 0, 0.05], ['us64p', 86, 0, 0.05], ['us9dc', [42, 54.6], 0, -1]],
  },
];
