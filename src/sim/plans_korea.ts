import type { Plan } from './shipplan.ts';

/* South Korean destroyers, frigates and corvettes from the 1980s on. */
export const PLANS_KOREA: Plan[] = [
  {
    id: 'cheonan', name: 'ROKS Cheonan', cls: 'Pohang class', nation: 'South Korea', type: 'DD', role: 'Corvette', year: 1989, dim: [88.3, 10, 2.9], t: [950, 1220], kts: 32, power: '27,820 shp gas turbine and diesel, 2 shafts', crew: 95, range: '4,000 nm at 15 kts',
    blurb: 'One of twenty-four corvettes that guarded the coast against the North, with as many guns as the hull would bear. She was broken in two by a torpedo off Baengnyeong Island in March 2010, and forty-six men died.',
    num: '772', hull: { z: [0, 3.1, 50, 3.2, 52, 3.2, 53.6, 5.6, 76, 5.9, 78, 4, 100, 6], rake: 4, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.3 },
    parts: [['h', 18, 52, 0.62, 2.5], ['h', 20.6, 27, 0.44, 1.4], ['h', 36, 44, 0.54, 1.9], ['h', 54.4, 69.6, 0.72, 2.6], ['h', 70, 74.4, 0.46, 1.8], ['b', 58.4, 68.6, 0.7, 'late', 1, { top: 11.4 }], ['f', 40, 12, 5, 4, { cap: 'box' }], ['m', 55.6, 20, 'tower', { r: 1.4, yards: [17.6, 2.8] }], ['g', 'wm25', 55.6, 0, 20.2], ['g', 'zw06', 53, 0, 15], ['m', 53, 25, 'pole'], ['g', 'lirod', 62.6, 0, 0.3], ['g', 'srboc', 48.4, 0.3, 0.1], ['o', [47], 0.86, 5.5, 0.4], ['v', [33], 0.3, 0.35]],
    guns: [['us76_62', [82, 12.4], 0, 0.05], ['it40t', [72.4, 23.8], 0, 0.05], ['harpoon', 29.6, 0.36, 0.05, { one: 1 }], ['mk32', 33.4, 0.82, 0.05], ['jprail', 3, 0.5]],
  },
  {
    id: 'gwanggaeto', name: 'ROKS Gwanggaeto the Great', cls: 'Gwanggaeto the Great class, KDX-I', nation: 'South Korea', type: 'DD', role: 'Destroyer', year: 1998, dim: [135.4, 14.2, 4.2], t: [3200, 3900], kts: 30, power: '58,200 shp gas turbine and diesel, 2 shafts', crew: 170, range: '4,000 nm at 18 kts',
    blurb: 'Korea\'s first true destroyer, buying the best of everything: an Italian gun, Dutch radars and close-in guns, American missiles and engines. The three were a school for the bigger ships that followed.',
    num: '971', hull: { z: [0, 5, 50, 5.2, 78, 5.9, 100, 8], rake: 7, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.35 }, smooth: 1,
    parts: [['p', 9, 6.2], ['h', 19, 33, 0.92, 6.2, { lean: 0.4 }], ['h', 33, 54, 0.8, 2.7], ['h', 54, 71, 0.92, 5.4, { lean: 0.4 }], ['h', 71, 75, 0.56, 2.7], ['h', 55, 66, 0.66, 2.6], ['b', 61, 70.4, 0.84, 'mod', 1, { top: 13.8 }], ['f', 37.6, 15, 5.6, 4.8, { cap: 'box' }], ['f', 50.4, 15.4, 5.6, 4.8, { cap: 'box' }], ['m', 57, 28, 'tower', { r: 2.1, yards: [25, 3.6] }], ['g', 'smarts', 57, 0, 28.2], ['m', 33.8, 20, 'tower', { r: 1.7 }], ['g', 'sps49', 33.8, 0, 20.2], ['g', 'stir', 62.6, 0, 1.6], ['g', 'stir', 29.4, 0, 0.3], ['g', 'slq32', 52.6, 0.7, 0.4], ['g', 'srboc', 47, 0.7, 0.1], ['o', [42], 0.92, 7, 0.4]],
    guns: [['it127_54', 84, 0, 0.05], ['mk48vls', 78.4, 0, 0.05], ['goalkeeper', [73, 24], 0, 0.1], ['harpoon', 43, 0.26, 0.05, { side: 1, face: 90 }], ['harpoon', 45.6, 0.26, 0.05, { side: -1, face: 90 }], ['mk32', 36, 0.9, 0.05]],
  },
  {
    id: 'chungmugong', name: 'ROKS Chungmugong Yi Sun-sin', cls: 'Chungmugong Yi Sun-sin class, KDX-II', nation: 'South Korea', type: 'DD', role: 'Missile destroyer', year: 2003, dim: [149.5, 17.4, 5], t: [4400, 5520], kts: 29, power: '58,200 shp gas turbine and diesel, 2 shafts', crew: 200, range: '5,500 nm at 18 kts',
    blurb: 'Named after the admiral of the turtle ships, and built to take Korean warships far from Korea. A sister, Choi Young, freed a hijacked chemical tanker from Somali pirates in January 2011.',
    num: '975', smooth: 1, hull: { z: [0, 5.4, 50, 5.6, 77, 6.5, 100, 9], rake: 8, bow: 'raked', stern: 'transom', ports: 0, sw: 0.3, run: 0.36, ent: 0.56, bilge: 0.25 },
    parts: [['p', 9, 6.8], ['h', 19.4, 34, 0.96, 6.8, { lean: 0.9 }], ['h', 34, 55, 0.96, 3, { lean: 0.5 }], ['h', 55, 70.4, 0.96, 5.8, { lean: 0.9 }], ['h', 70.4, 74.6, 0.6, 3], ['h', 56, 66, 0.7, 2.6, { lean: 0.3 }], ['b', 60.6, 69.6, 0.86, 'mod', 1, { top: 16 }], ['f', 38, 16.6, 6.6, 5.8, { cap: 'box' }], ['f', 51, 16.8, 6.6, 5.8, { cap: 'box' }], ['m', 57.6, 29, 'tower', { r: 2.4, yards: [26, 4] }], ['g', 'smarts', 57.6, 0, 29.2], ['m', 34.6, 21.4, 'tower', { r: 1.8 }], ['g', 'sps49', 34.6, 0, 21.6], ['g', 'stir240', 63, 0, 1.6], ['g', 'stir240', 29.6, 0, 0.3], ['g', 'slq32', 54, 0.76, 0.4], ['g', 'srboc', 48, 0.7, 0.1], ['o', [42.4], 0.95, 7, 0.4]],
    guns: [['us5_62', 85, 0, 0.05], ['sm2c', 78.4, 0.2, 0.05, { side: 1, face: 0 }], ['redshark', 78.4, 0.4, 0.05, { side: -1, face: 0 }], ['ram', 72.6, 0, 0.1], ['goalkeeper', 24, 0, 0.1], ['haeseong', 43.6, 0.26, 0.05, { side: 1, face: 90 }], ['haeseong', 46, 0.26, 0.05, { side: -1, face: 90 }], ['mk32', 36.4, 0.9, 0.05]],
  },
  {
    id: 'sejong', name: 'ROKS Sejong the Great', cls: 'Sejong the Great class, KDX-III', nation: 'South Korea', type: 'DD', role: 'Aegis destroyer', year: 2008, dim: [165.9, 21.4, 6.3], t: [8500, 10600], kts: 30, power: '100,000 shp gas turbine, 2 shafts', crew: 300, range: '5,500 nm at 20 kts',
    blurb: 'A Burke stretched to take 128 cells, more than any other destroyer when she was new. Korean missiles for land, ship and submarine targets share her with the American Standard.',
    num: '991', smooth: 1, hull: { z: [0, 6, 50, 6.2, 74, 7, 100, 10.6], rake: 9, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.3 },
    parts: [['p', 8.6, 7.6], ['h', 19, 37, 0.86, 6.4, { lean: 0.8 }], ['h', 37, 55, 0.84, 3.2, { lean: 0.4 }], ['h', 54, 74, 0.86, 5.4, { lean: 0.6 }], ['h', 56, 71, 0.76, 7.4, { ch: 3.6, lean: 0.8 }], ['h', 73.6, 76, 0.4, 2.6], ['b', 61.6, 70.8, 0.72, 'mod', 1, { top: 22 }], ['g', 'spy1', 71.8, 0.44, 0.7, 45], ['g', 'spy1', 55, 0.44, 0.7, 135], ['g', 'spg62', 64.8, 0, 0.6], ['g', 'spg62', 34, 0, 0.3], ['g', 'spg62', 31.4, 0, 0.3], ['f', 40.4, 21, 7.4, 6.4, { cap: 'box' }], ['f', 51.4, 21.4, 7.4, 6.4, { cap: 'box' }], ['m', 59.4, 40, 'tripod', { legs: 4, at: 33, r: 0, yards: [30, 4, 35, 2.6] }], ['g', 'sps67', 60.8, 0, 27], ['g', 'slq32v3', 57.6, 0.62, 0.5], ['g', 'srboc', 47.6, 0.6, 0.1], ['o', [45.6], 0.9, 8, 1]],
    guns: [['us5_62', 86, 0, 0.05], ['sm2vls', 79.8, 0, 0.05], ['ram', 75, 0, 0.1], ['sm2c', 25.4, 0, 0.05], ['redshark', 21, 0.3, 0.05, { one: 1, face: 0 }], ['goalkeeper', 36, 0, 0.1], ['haeseong', 44.6, 0.24, 0.05, { side: 1, face: 90 }], ['haeseong', 47, 0.24, 0.05, { side: -1, face: 90 }], ['mk32', 52, 0.86, 0.05]],
  },
  {
    id: 'incheon', name: 'ROKS Incheon', cls: 'Incheon class, FFX Batch I', nation: 'South Korea', type: 'DD', role: 'Frigate', year: 2013, dim: [114.3, 14, 4], t: [2300, 3250], kts: 30, power: '58,000 shp gas turbine and diesel, 2 shafts', crew: 145, range: '4,500 nm at 18 kts',
    blurb: 'The first of the frigates that take over from the Ulsan and Pohang classes, with a 5-inch gun to shoot at the shore. Six were built in quick time before the plan moved on to a quieter one.',
    num: '811', smooth: 1, hull: { z: [0, 4.9, 50, 5, 77, 5.7, 100, 7.8], rake: 6, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.45 },
    parts: [['p', 9.6, 6], ['h', 20, 35, 0.96, 5.6, { lean: 0.8 }], ['h', 35, 53, 0.94, 2.7, { lean: 0.4 }], ['h', 53, 70, 0.96, 5.2, { lean: 0.8 }], ['h', 70, 74.6, 0.6, 2.8], ['b', 59, 69.4, 0.84, 'mod', 1, { top: 13.2 }], ['h', 59.4, 63, 0.5, 1.4], ['f', 47.4, 14.4, 7.6, 5.4, { cap: 'box' }], ['m', 56.4, 23, 'tower', { r: 2, yards: [20.4, 3.2] }], ['g', 'smart2', 56.4, 0, 23.2], ['m', 54.4, 30, 'pole'], ['g', 'ceros', 61.4, 0, 0.3], ['g', 'cnsat', 32.6, 0, 0.3], ['g', 'mass', 51.4, 0.6, 0.1], ['o', [42.6], 0.94, 7, 0.2]],
    guns: [['us5_62', 83.4, 0, 0.05], ['ram', 72.6, 0, 0.1], ['phalanx', 24.4, 0, 0.1], ['haeseong', 37.6, 0.24, 0.05, { side: 1, face: 90 }], ['haeseong', 40.6, 0.24, 0.05, { side: -1, face: 90 }], ['mk32', 50.6, 0.86, 0.05]],
  },
  {
    id: 'daegu', name: 'ROKS Daegu', cls: 'Daegu class, FFX Batch II', nation: 'South Korea', type: 'DD', role: 'Frigate', year: 2018, dim: [122, 14, 4.5], t: [2800, 3650], kts: 30, power: '53,600 shp gas turbine and electric drive, 2 shafts', crew: 120, range: '4,500 nm at 18 kts',
    blurb: 'The Incheon with electric motors for quiet running and sixteen vertical cells in front of the bridge. She creeps after submarines on batteries of diesels and then sprints on one big gas turbine.',
    num: '818', smooth: 1, hull: { z: [0, 5, 50, 5.1, 78, 5.9, 100, 8], rake: 6.4, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.3 },
    parts: [['p', 9.4, 6.4], ['h', 19.4, 36, 0.96, 6, { lean: 0.9 }], ['h', 36, 52, 0.94, 2.8, { lean: 0.4 }], ['h', 52, 68.4, 0.96, 5.4, { lean: 0.8 }], ['h', 68.4, 75.8, 0.6, 1.6], ['b', 57.6, 67.8, 0.84, 'mod', 1, { top: 13.8 }], ['h', 58, 61.4, 0.5, 1.4], ['f', 47, 15.4, 7.8, 5.6, { cap: 'box' }], ['m', 55, 24, 'tower', { r: 2.1, yards: [21.4, 3.2] }], ['g', 'smart2', 55, 0, 24.2], ['m', 53, 31, 'pole'], ['g', 'ceros', 59.8, 0, 0.3], ['g', 'cnsat', 33, 0, 0.3], ['g', 'mass', 50.6, 0.6, 0.1], ['o', [42.8], 0.94, 7, 0.2]],
    guns: [['us5_62', 83.4, 0, 0.05], ['haegung', [74, 70.6], 0, 0.05], ['phalanx', 23.6, 0, 0.1], ['haeseong', 38.4, 0.24, 0.05, { side: 1, face: 90 }], ['haeseong', 41.2, 0.24, 0.05, { side: -1, face: 90 }], ['mk32', 50.6, 0.86, 0.05]],
  },
  {
    id: 'yoonyoungha', name: 'ROKS Yoon Youngha', cls: 'Yoon Youngha class', nation: 'South Korea', type: 'PG', role: 'Missile boat', year: 2008, dim: [63, 9.1, 2.6], t: [440, 570], kts: 40, power: '30,000 shp gas turbine and diesel, 3 water jets, 3 shafts', crew: 40, range: '2,000 nm at 15 kts',
    blurb: 'A fast missile boat named after the officer killed commanding a patrol boat in the fight off Yeonpyeong in June 2002. Her sisters carry the names of the men who died with him.',
    num: '711', smooth: 1, hull: { z: [0, 3.4, 60, 3.6, 78, 4, 100, 5.4], rake: 4, bow: 'raked', stern: 'transom', ports: 0, sw: 0.24, run: 0.38, ent: 0.6, flare: 0.54, bilge: 0.2 },
    parts: [['h', 18, 27, 0.6, 1.4], ['h', 27, 66, 0.84, 2.5, { lean: 0.4 }], ['b', 50, 65, 0.76, 'mod', 1, { top: 8.6 }], ['h', 36, 43, 0.5, 1.4], ['m', 48.4, 17, 'tower', { r: 1.5, yards: [14, 2] }], ['g', 'variant', 48.4, 0, 17.2], ['g', 'ceros', 56, 0, 0.3], ['g', 'mass', 44, 0.6, 0.1], ['o', [6], 0, 5, 0.3]],
    guns: [['it76sr', 77.6, 0, 0.05], ['it40t', 22.6, 0, 0.05], ['haeseong', 29.4, 0.3, 0.05, { side: 1, face: 90 }], ['haeseong', 33, 0.3, 0.05, { side: -1, face: 90 }]],
  },
];
