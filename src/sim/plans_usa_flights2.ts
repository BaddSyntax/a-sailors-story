import type { Plan } from './shipplan.ts';

/* American wartime classes in the form of a later group or a conversion. */
export const PLANS_USA_FLIGHTS2: Plan[] = [
  {
    id: 'fargo', name: 'USS Fargo', cls: 'Fargo class', nation: 'USA', type: 'CL', year: 1946, dim: [186, 20.2, 7.5], t: [11890, 14464], kts: 32.5, power: '100,000 shp, 4 shafts', crew: 1255, range: '11,000 nm at 15 kts', arm: [127, 51, 165],
    batch: ['cleveland', 'Fargo type', 'One funnel instead of two and everything built lower, for clear skies over the light guns and a steadier ship.'],
    blurb: 'The Clevelands had grown so many guns that they were in danger of rolling over. The design was drawn again with one funnel, but only Fargo and Huntington were finished, after the war was won.',
    hull: { z: [0, 7, 40, 6.2, 70, 6.2, 90, 7.2, 100, 8.4], stern: 'transom', sd: 0.6, sw: 0.4, rake: 3, ports: 1, plank: false },
    parts: [['h', 30, 58, 0.6, 2.5, { deck: 1 }], ['h', 58, 69, 0.44, 2.5, { deck: 1 }], ['h', 35.6, 45, 0.44, 3.2], ['h', 54, 65.6, 0.46, 3], ['h', 36.6, 39, 0.24, 0.8], ['g', 'mk37_25', 37.7, 0, 0.2], ['h', 40.2, 42.4, 0.3, 5.6], ['g', 'mk34_13', 41.3, 0, 0.2], ['h', 45.8, 53.4, 0.36, 2.8], ['f', 49.7, 21.4, 7, 4.2, { cap: 'hood', rake: 0.6 }], ['b', 54.4, 60, 0.44, 'us', 2, { top: 19.6 }], ['g', 'mk34_13', 56.6, 0, 0.3], ['g', 'mk37_25', 62.6, 0, 1], ['m', 44.4, 29.4, 'pole', { r: 1.6, at: 29, rake: 1.4, yards: [26, 3.4] }], ['g', 'sps6', 43.8, 0, 29.6], ['m', 52.8, 39, 'pole', { r: 1.8, at: 29, rake: 1, yards: [27, 4] }], ['g', 'sg', 52.2, 0, 39], ['c', 9.6, 0, 20.7, 0], ['k', 2, 0, 9, -3, 0], ['o', [51.4], 0.8, 8.5, 0.5], ['r', [47, 66], 0.62], ['w', 88, 1]],
    guns: [['us6_47', [20.4, 26.4, 74.2, 80.2], 0, [0.4, 3, 3, 0.4]], ['us5_38t', [32.6, 66.6], 0, 0.3], ['us5_38t', 38.6, 0.8, 0.2], ['us5_38t', 61.6, 0.72, 0.2], ['us40q', [43.4, 57.4], 0.74, 0.3], ['us40t', [35.2, 64.8, 47], 0.7, 0.3], ['us40t', 90, 0, 0.2], ['us20t', [54, 50], 0.86, 0.1]],
  },
  {
    id: 'oregoncity', name: 'USS Oregon City', cls: 'Oregon City class', nation: 'USA', type: 'CA', year: 1946, dim: [205.3, 21.6, 8], t: [13260, 17031], kts: 33, power: '120,000 shp, 4 shafts', crew: 1969, range: '10,000 nm at 15 kts', arm: [152, 64, 203],
    batch: ['baltimore', 'Oregon City type', 'One broad funnel and a shorter, lower superstructure, so that the light guns could see more of the sky.'],
    blurb: 'Three Baltimores finished to a tidier plan just too late for the war. Rochester of this type led the invasion fleet into Inchon in 1950, and Albany later became a missile cruiser.',
    hull: { z: [0, 7.4, 30, 6.8, 65, 6.8, 88, 8, 100, 10.4], stern: 'transom', sd: 0.6, sw: 0.4, rake: 3.4, ports: 1, plank: false },
    parts: [['h', 25.6, 68.4, 0.58, 2.7, { deck: 1 }], ['h', 30, 45, 0.42, 2.7], ['h', 51, 64.6, 0.44, 2.8], ['h', 31, 33.4, 0.26, 2.2], ['g', 'mk37_25', 32.2, 0, 0.3], ['h', 35.4, 38, 0.3, 5.4], ['g', 'mk34_13', 36.8, 0, 0.3], ['h', 43.4, 50, 0.4, 3.4], ['f', 46.6, 24.4, 8, 5, { cap: 'hood' }], ['b', 52, 57.8, 0.46, 'us', 2, { top: 22.4 }], ['g', 'mk34_13', 54.2, 0, 0.3], ['g', 'mk37_25', 61, 0, 2.4], ['m', 39.8, 34, 'pole', { at: 33, r: 1.8, rake: 1.8, yards: [30, 3.6] }], ['g', 'sps6', 39.2, 0, 34], ['m', 50.9, 34.6, 'pole', { at: 32, r: 1.8, yards: [29, 4] }], ['g', 'sk2', 50.9, 0, 34.6], ['g', 'sg', 38.8, 0, 26], ['c', 9, 0, 20.7, 0], ['k', 1.8, 0, 11, -3, 0], ['o', [44.4], 0.8, 9, 0.5], ['r', [27, 58], 0.6], ['w', 90, 1]],
    guns: [['us8_55t', [22, 72.4, 78.8], 0, [0.6, 3.4, 0.6]], ['us5_38t', [28.6, 65.4], 0, 0.3], ['us5_38t', [35.6, 58.8], 0.74, 0.2], ['us40q', [30.6, 41, 53], 0.74, 0.3], ['us40q', 68.8, 0.6, 0.4], ['us40q', 2.4, 0.5, 0.2], ['us40q', 87.6, 0, 0.3], ['us20t', [48, 62], 0.84, 0.1]],
  },
  {
    id: 'mckean', name: 'USS McKean', num: '5', cls: 'Wickes class, fast transport', nation: 'USA', type: 'AK', role: 'Fast transport', year: 1942, dim: [95.8, 9.4, 3], t: [1315, 1793], kts: 24, power: '13,000 shp, 2 shafts', crew: 101, range: '3,900 nm at 15 kts',
    batch: ['wickes', 'Fast transport (APD)', 'Two boilers, two funnels and all torpedo tubes gone, to carry a company of Marines and four landing boats.'],
    blurb: 'Old four-stackers with half their boilers ripped out took Marine raiders ashore all over the Solomons. McKean was hit by a torpedo aircraft off Bougainville in November 1943 and burned.',
    hull: { z: [0, 2.6, 60, 3.4, 100, 4.7], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.9 },
    parts: [['h', 10.4, 20.4, 0.5, 2.2], ['h', 43.4, 60, 0.4, 2.9], ['h', 60, 71, 0.8, 2.2], ['h', 70.6, 77.4, 0.6, 2.4], ['h', 70.6, 73.6, 0.4, 2], ['b', 72.6, 77.2, 0.54, 'us', 1, { top: 9.7 }], ['g', 'brrange9', 75, 0, 0.6], ['f', 47.4, 10.2, 1.9, 1.7, { base: 0.4 }], ['f', 52.4, 10.6, 1.9, 1.7, { base: 0.4 }], ['m', 69.6, 24, 'pole', { rake: 0.8, yards: [21, 1.8] }], ['g', 'sc2', 68.8, 0, 24], ['m', 39.6, 12, 'pole', { yards: [11, 1.2] }], ['v', [55.4], 0.24, 0.35], ['r', [24, 28], 0.4]],
    guns: [['us3_50', [84, 15.6], 0, 0.1], ['us3_50', 63.6, 0.62, 0.1], ['us40s', 24, 0, 0.8], ['us20', [57.8, 68.6], 0.55, 0.1], ['dcrail', 2.4, 0.35]],
  },
  {
    id: 'childs', name: 'USS Childs', num: '1', cls: 'Clemson class, seaplane tender', nation: 'USA', type: 'AK', role: 'Seaplane tender', year: 1942, dim: [95.8, 9.4, 3], t: [1190, 1765], kts: 25, power: '13,000 shp, 2 shafts', crew: 120, range: '3,900 nm at 15 kts',
    batch: ['clemson', 'Seaplane tender (AVD)', 'Half the boilers and all the tubes out, a long deckhouse and petrol tanks in, to nurse a squadron of flying boats.'],
    blurb: 'Fourteen flush-deckers gave up their torpedoes to mother Catalinas. Childs slipped out of Kendari in January 1942 past four Japanese destroyers that took her for a friend.',
    hull: { z: [0, 2.6, 60, 3.4, 100, 4.9], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 1 },
    parts: [['h', 10.2, 19.6, 0.6, 3], ['h', 24.6, 35.4, 0.44, 2.6], ['h', 43.4, 53, 0.42, 3], ['h', 53, 60, 0.4, 2.4], ['h', 60, 72.4, 0.86, 2.3], ['h', 60.6, 72.4, 0.7, 2.2], ['b', 72.4, 77.2, 0.58, 'us', 1, { top: 10.4 }], ['f', 46.6, 9.4, 1.9, 1.6, { base: 0.4 }], ['f', 52, 9.4, 1.9, 1.6, { base: 0.4 }], ['m', 69.8, 24, 'pole', { rake: 1, yards: [18, 1.8] }], ['m', 35.6, 12.4, 'pole', { yards: [11, 1.2] }], ['k', 33, 0.3, 6, -8, 0.4], ['o', [39.4], 0.6, 7.6, 0.5], ['v', [57], 0.24, 0.35]],
    guns: [['us3_50', 84.6, 0, 0.1], ['us3_50', 14.6, 0, 0.1], ['us50s', [63, 68], 0.4, 0.1], ['us50s', [28], 0.24, 0.1], ['dcrail', 2.4, 0.35]],
  },
  {
    id: 'lawrence43', name: 'USS Lawrence', num: '250', cls: 'Clemson class, convoy escort', nation: 'USA', type: 'DD', year: 1943, dim: [95.8, 9.4, 3], t: [1200, 1605], kts: 30, power: '20,000 shp, 2 shafts', crew: 141, range: '5,000 nm at 14 kts',
    batch: ['clemson', 'Convoy escort, 1942', 'One boiler less and more fuel, 3-inch guns that can point at the sky, half the tubes and many more depth charges.'],
    blurb: 'In the worst months of the Atlantic battle the navy took a boiler out of each old four-stacker to make room for oil. Lawrence spent the war shepherding tankers up and down the American coasts.',
    hull: { z: [0, 2.7, 60, 3.6, 100, 5.1], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 1 },
    parts: [['h', 10.4, 20, 0.5, 2.3], ['h', 38, 49, 0.36, 2.2], ['h', 54, 71, 0.44, 2.4], ['h', 70, 76.8, 0.6, 2.4], ['h', 70, 73, 0.4, 2], ['b', 72, 76.6, 0.56, 'us', 1, { top: 9.8 }], ['g', 'brrange9', 74, 0, 0.6], ['f', 51.6, 9.8, 1.9, 1.6, { base: 0.4 }], ['f', 58.6, 9.9, 1.9, 1.6, { base: 0.4 }], ['f', 64.4, 10.4, 1.9, 1.6, { base: 0.4 }], ['m', 68.9, 25, 'pole', { rake: 0.7, yards: [21, 1.8] }], ['g', 'sc2', 68.2, 0, 25], ['m', 34.8, 12.4, 'pole', { yards: [11, 1.2] }], ['o', [45.6], 0.64, 7.6, 1], ['v', [61.4], 0.24, 0.35]],
    guns: [['us3_50', [84.4, 14.4], 0, 0.1], ['us3_50', [55.6], 0.6, 0.05], ['us21tr', 28.6, 0.64], ['us20', [67, 41], 0.5, 0.1], ['dcrail', 2.4, 0.35], ['kgun', [22.6, 9, 7], 0.78]],
  },
  {
    id: 'harmon', name: 'USS Harmon', num: '678', cls: 'Buckley class', nation: 'USA', type: 'DD', role: 'Destroyer escort', year: 1945, dim: [93.3, 11.3, 3.4], t: [1422, 1823], kts: 23.7, power: '12,000 shp, 2 shafts, turbo-electric', crew: 213, range: '4,940 nm at 12 kts',
    batch: ['buckley', 'With 5-inch guns, 1945', 'Two 5-inch guns in closed houses for three 3-inch, and four times the light flak in place of the torpedo tubes.'],
    blurb: 'Eleven Buckleys were rearmed for the Pacific with the guns they had been meant to have. Harmon was the first American warship to bear the name of a black sailor, who died helping a shipmate off Guadalcanal.',
    hull: { z: [0, 2.9, 50, 3.1, 70, 3.8, 100, 6.4], rake: 1.6, ports: 1 },
    parts: [['h', 13, 57, 0.48, 2.3], ['h', 38.6, 44, 0.6, 1.6], ['h', 57.4, 78, 0.54, 2.9], ['h', 61, 69, 0.46, 1.6], ['h', 56, 61, 0.44, 4], ['h', 72.6, 77.4, 0.44, 1.6], ['b', 63.6, 69.6, 0.5, 'usdd', 1, { top: 13.6 }], ['f', 44.6, 14.6, 4, 2.6, { rake: 0.5, cap: 'slant' }], ['m', 57.2, 28.4, 'pole', { rake: 1.8, yards: [23, 2.4] }], ['g', 'sa', 55.6, 0, 28.4], ['g', 'sg', 56.4, 0, 18.6], ['h', 23.6, 25.6, 0.24, 1.6], ['g', 'mk51', 24.6, 0, 0.2], ['o', [51.6], 0.72, 7.4, 1.2]],
    guns: [['us5_38s', [81, 6.6], 0, 0.05], ['us40q', 19, 0, 0.2], ['us40t', 74.8, 0, 0.2], ['us40s', [31.6, 36.4], 0.3, 0.2], ['us20', [47.6, 54, 66], 0.6, 0.1], ['hedgehog', 86.6, 0, 0.05], ['dcrail', 2.2, 0.4], ['kgun', [11.4, 9.6], 0.78]],
  },
  {
    id: 'randolph', name: 'USS Randolph (1945)', cls: 'Essex class, long hull', nation: 'USA', type: 'CV', year: 1945, dim: [270.7, 28.4, 8.6], t: [27100, 36380], kts: 32.7, power: '150,000 shp, 4 shafts', crew: 3448, range: '15,000 nm at 15 kts', arm: [102, 38, 38, 0.35],
    batch: ['essex43', 'Long hull', 'The bow drawn out four metres into a clipper stem with room for two quadruple guns, and the flight deck cut back above them.'],
    blurb: 'Thirteen of the class got a longer bow so that two quadruple guns could stand side by side ahead of the flight deck. A bomber hit Randolph at anchor in Ulithi in March 1945, and she was back off Okinawa within the month.',
    air: [['corsair', 36], ['hellcat', 36], ['helldiver', 15], ['avenger', 15]],
    hull: { z: [0, 8.8, 86, 8.8, 100, 10.2], rake: 8, bow: 'clipper', stern: 'cruiser', ports: 1, full: 2.8, sd: 0.7, sw: 0.25, form: 'cr' },
    fd: {
      z: 16, port: [0.6, 11, 3, 13.4, 8, 14.6, 90, 14.6, 93, 13.4, 95, 11.6], hangar: [11, 83, 10.6, 8.6], sides: 'open', lifts: [[53, 19.85, 18.3, 10.4], [75.4, 0, 14.8, 13.4], [27, 0, 14.8, 13.4]], ropes: [3, 5.6, 8.2, 10.8, 13.4, 16, 18.6, 31], cats: [[82, 5, 0], [82, -5, 0]], num: '15',
      gal: [[15, 26, 1, 4.6, 2], [74, 85, 1, 4.6, 2], [28, 44, 0, 3, 1.4], [60, 72, 1, 3, 1.4], [5, 12, 0, 3, 1.4], [86, 92, 0, 3, 1.4]],
      isle: [-12, [['h', 40.2, 43.4, 2.2, 2.9, { rail: 0 }], ['h', 63.8, 67, 2.2, 2.9, { rail: 0 }], ['h', 46, 62, 2.7, 4.6], ['h', 47.6, 59.6, 2.2, 3.6], ['g', 'mk37', 48.8, 0, 0.4], ['f', 52, 33, 9, 4, { cap: 'flat', base: 0.4 }], ['b', 55.6, 60, 2.5, 'us', 2, { top: 28.4 }], ['g', 'mk37', 57.6, 0, 1], ['m', 54.8, 48, 'tripod', { at: 38, r: 1.5, legs: 2.2, yards: [42, 4] }], ['g', 'sk', 55.8, 0, 39.2], ['m', 50, 40, 'pole', { yards: [36, 3] }], ['g', 'sc2', 50, 0, 40]]],
    },
    parts: [],
    guns: [['us5_38t', [37.2, 41.8], 0.845, [0.3, 0.2], { side: -1, face: 180, arc: 130 }], ['us5_38t', [70, 65.4], 0.845, [0.3, 0.2], { side: -1, face: 0, arc: 130 }], ['us5_38o', [17.4, 21.6], 1, 0, { side: 1 }], ['us5_38o', [77, 81.4], 1, 0, { side: 1 }], ['us40q', 2.4, 0.4, 0, { z: 8.9 }], ['us40q', [30, 34, 38], 1, 0, { side: -1 }], ['us40q', 97, 0.19, 0, { arc: 80, z: 10 }], ['us40q', [24.4, 84], 1, 0, { side: 1 }], ['us40q', [46.7, 61], 0.845, 0, { side: -1 }], ['us20', [6, 8, 10, 29, 31, 33, 35, 37, 39, 41, 87, 89, 91], 1], ['us20', [62, 64, 66, 68, 70], 1, 0, { side: 1 }]],
  },
];
