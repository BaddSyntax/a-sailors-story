import type { Plan } from './shipplan.ts';

/** South America: the dreadnought race of 1910 and the ships that followed. */
export const PLANS_LATIN: Plan[] = [
  {
    id: 'moreno', name: 'ARA Moreno', cls: 'Rivadavia class', nation: 'Argentina', type: 'BB', year: 1915, dim: [181.3, 30, 8.5], t: [27940, 30600], kts: 22.5, power: '40,000 shp, 3 shafts', crew: 1130, range: '7,000 nm at 15 kts', arm: [305, 76, 305, 0.3],
    blurb: 'Argentina answered Brazil with two bigger dreadnoughts built in the United States, basket mast and all. They showed the flag and trained crews for forty years and were sold for scrap in 1956 without having fired in war.',
    hull: { z: [0, 5.5, 14.5, 5.6, 14.5, 7.1, 70, 7.2, 100, 8.1], rake: 1, bow: 'plumb', stern: 'round', sd: 0.34, ports: 2, plank: true, full: 2 },
    parts: [['h', 26.8, 34.6, 0.4, 3], ['b', 27.6, 31, 0.36, 'open', 1, { top: 14 }], ['m', 30.8, 41, 'pole', { at: 25.4, r: 0.8, yards: [33, 5] }], ['f', 32.7, 23, 4.8, 4.8, { cap: 'flat' }], ['h', 42, 53.4, 0.34, 2.6], ['k', 44.8, 0.24, 16, -6, 0.4], ['k', 49.8, 0.24, 16, 6, 0.4], ['h', 59.4, 69.8, 0.4, 3.4, { r: 1 }], ['f', 61.8, 23.2, 4.8, 4.8, { cap: 'flat' }], ['b', 63.6, 69, 0.4, 'open', 2, { top: 17 }], ['m', 65.2, 59, 'cage', { r: 2.6, at: 36.4 }], ['g', 'brrange9', 68, 0, 0.6], ['o', [45.6, 50.8], 0.5, 9, 1], ['l', [29], 0.1, 0.4], ['l', [48], 0.2, 3], ['v', [37, 56], 0.3, 0.6]],
    guns: [['us12_50t', [80.2, 73.2, 24, 17.8], 0, [0.6, 3.4, 3.4, 0]], ['us12_50t', 56, 0.62, 0.2, { side: -1, stow: 0 }], ['us12_50t', 40.2, 0.62, -0.4, { side: 1, stow: 180 }], ['us6_53c', [66, 60.6, 52, 46, 34.6, 28.6], 0, 0], ['us4_50', [76, 70, 48, 21], 0.7], ['ukt1b', 84, 0.5]],
  },
  {
    id: 'minas', name: 'Minas Geraes', cls: 'Minas Geraes class', nation: 'Brazil', type: 'BB', year: 1910, dim: [165.5, 25.3, 8.5], t: [19281, 21200], kts: 21, power: '23,500 ihp, 2 shafts, triple expansion', crew: 900, range: '10,000 nm at 10 kts', arm: [229, 51, 305],
    blurb: 'When they were finished in 1910 the two Brazilian dreadnoughts were the most powerful battleships afloat, and they started a race with Argentina and Chile. That November their crews mutinied against the lash and trained the guns on Rio.',
    hull: { z: [0, 5.6, 70, 5.7, 100, 6.4], rake: 0.8, bow: 'plumb', stern: 'round', sd: 0.34, ports: 2, plank: true, full: 2 },
    parts: [['h', 30.6, 38, 0.44, 3.9], ['h', 37.4, 66, 0.4, 4.6, { deck: 1 }], ['h', 65, 72, 0.44, 3.7], ['h', 37.6, 40.4, 0.24, 6, { r: 1 }], ['l', [39], 0, 0.4], ['f', 43.2, 21.9, 6, 4.8, { cap: 'flat', base: 1.4 }], ['f', 60, 21.7, 5.4, 4.8, { cap: 'flat', base: 1.4 }], ['m', 55.6, 57, 'tripod', { at: 32.6, legs: 5, r: 1.1, yards: [31, 5] }], ['b', 62.4, 65.8, 0.44, 'open', 1, { top: 16 }], ['g', 'brrange9', 64.2, 0, 0.6], ['k', 48.6, 0.2, 8, 9, 0.3], ['o', [47.4, 54], 0.12, 11, 0.4], ['v', [47, 56.6], 0.3, 0.6], ['n', 24, 76]],
    guns: [['uk12_45', [76.4, 26.4], 0, 0.6], ['uk12_45', [69.36, 33.6], 0, 0.4], ['uk12_45', 53.4, 0.68, 0.3, { side: -1, stow: 0 }], ['uk12_45', 47, 0.64, 0.3, { side: 1, stow: 180 }], ['it120_50c', [70.6, 63.4, 59.2, 48.4, 43.2, 37, 33.8], 0, -0.4], ['us3_50', [65, 38.6], 0.34]],
  },
  {
    id: 'bahia', name: 'Bahia', cls: 'Bahia class', nation: 'Brazil', type: 'CL', year: 1910, dim: [122.4, 11.9, 4.3], t: [3100, 3300], kts: 26.5, power: '18,000 shp, 3 shafts', crew: 350, range: '6,600 nm at 10 kts', arm: [0, 19, 0],
    blurb: 'Scout cruisers from Armstrong for the new Brazilian fleet, and in 1910 the fastest cruisers in the world. Bahia patrolled off Africa in 1918 and escorted convoys in the second war; in July 1945 a gun drill set off her depth charges and killed most of her crew.',
    hull: { z: [0, 6, 21, 5.8, 21, 4.9, 68, 4.9, 72, 5.9, 100, 6.4], rake: 1.4, stern: 'round', sd: 0.36, ports: 2, plank: true },
    parts: [['h', 45.8, 52.6, 0.3, 1.2], ['f', 48.8, 13.2, 3.5, 3, { cap: 'flat' }], ['h', 58.8, 64, 0.3, 1.2], ['f', 61.6, 13.2, 3.4, 3, { cap: 'flat' }], ['b', 72.4, 76.6, 0.44, 'open', 1, { top: 9.6 }], ['m', 71, 35, 'pole', { rake: 1.6, r: 0.35, yards: [27, 3] }], ['g', 'brrange9', 74.6, 0, 1.3], ['m', 21.8, 13, 'pole'], ['o', [32.4, 43, 55, 66.6], 0.72, 8, 1], ['l', [75.4], 0, 0.6], ['v', [54.6, 57.6, 65.6, 46], 0.24, 0.7]],
    guns: [['it120_50', [79.8, 17.6], 0.4], ['it120_50', [63.4, 47, 27], 0.86], ['us57_45', [69.6, 37.4, 24], 0.86], ['it450t', 37.4, 0.4]],
  },
  {
    id: 'catamarca', name: 'ARA Catamarca', cls: 'Catamarca class', nation: 'Argentina', type: 'DD', year: 1930, dim: [88.1, 8.2, 3.2], t: [995, 1357], kts: 27, power: '25,765 shp, 2 shafts', crew: 130, range: '3,000 nm at 15 kts',
    blurb: 'Part of an order for twelve destroyers spread over three countries; only the four from Krupp and Schichau reached Argentina before the war took the rest. They served until the 1950s.',
    hull: { z: [0, 2.6, 69, 2.6, 71.6, 4.2, 100, 5.4], rake: 0.4, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 11, 25, 0.46, 2.1], ['h', 17.4, 21.8, 0.4, 2.2, { r: 1 }], ['l', [19.6], 0, 0.3], ['m', 30.8, 19, 'pole', { rake: 1 }], ['h', 32, 37, 0.4, 2], ['f', 48, 8.4, 2.6, 2.4, { cap: 'flat', rake: 0.1 }], ['f', 60.4, 8.4, 2.6, 2.4, { cap: 'flat', rake: 0.1 }], ['f', 72.4, 11.8, 3, 2.6, { cap: 'flat', rake: 0.3 }], ['b', 74.6, 79.4, 0.52, 'open', 1, { top: 8.8 }], ['m', 76, 23.4, 'pole', { r: 0.35, rake: 0.6, yards: [17, 2.4] }], ['g', 'brrange9', 78, 0, 0.5], ['o', [35.4], 0.72, 6, 0.6], ['v', [64.6, 56.6], 0.2, 0.4]],
    guns: [['us4_50', [85.4, 35, 24, 13.2], 0, [0.1, 0.1, 0.1, 0.1]], ['us37', [64], 0.6], ['us21t', [42.4, 53.4], 0, 0.2]],
  },
  {
    id: 'awilliams', name: 'Almirante Williams', cls: 'Almirante Williams class', nation: 'Chile', type: 'DD', role: 'Flotilla leader', year: 1920, dim: [101, 9.9, 3.5], t: [1704, 1829], kts: 31, power: '30,000 shp, 3 shafts', crew: 205, range: '2,750 nm at 15 kts',
    blurb: 'Six big destroyers ordered by Chile, four of which were bought by Britain in 1914. As HMS Botha, Broke and Faulknor three came through the war, Broke famous for ramming a German boat in the Dover Strait, and in 1920 they went to Chile at last.',
    hull: { z: [0, 3.7, 69, 3.7, 71.4, 5.2, 100, 5.9], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 24.6, 32, 0.44, 2.3], ['m', 28.4, 17, 'pole', { rake: 0.8 }], ['l', [27], 0, 0.6], ['f', 35.7, 9.8, 2.8, 2.5, { cap: 'flat', rake: 0.4 }], ['h', 48.6, 54.6, 0.44, 2.1], ['f', 47.4, 9.8, 2.8, 2.5, { cap: 'flat', rake: 0.4 }], ['h', 57, 62.6, 0.44, 2.1], ['f', 59.7, 9.8, 2.8, 2.5, { cap: 'flat', rake: 0.4 }], ['f', 67.7, 11.4, 1.8, 2, { cap: 'flat', rake: 0.4 }], ['b', 73.8, 78.4, 0.5, 'open', 1, { top: 9.8 }], ['m', 72.6, 30, 'pole', { r: 0.35, rake: 1, yards: [18, 2.4] }], ['g', 'brrange9', 76.6, 0, 0.5], ['o', [64.6], 0.74, 6, 0.4], ['v', [65, 34], 0.2, 0.4]],
    guns: [['uk47_45', [85.6, 11], 0], ['uk4_40', [51.6], 0.26], ['ukpom1', [30.6], 0.2], ['ukt2', [19, 42], 0, 0.2]],
  },
  {
    id: 'abrown', name: 'ARA Almirante Brown', cls: 'Veinticinco de Mayo class', nation: 'Argentina', type: 'CA', year: 1931, dim: [170.8, 17.8, 4.7], t: [6800, 9000], kts: 32, power: '85,000 shp, 2 shafts', crew: 600, range: '8,030 nm at 14 kts', arm: [70, 25, 51],
    blurb: 'Two light heavy cruisers from Italy, a small Trento with 19 cm guns and the catapult in the bows. In October 1941 Almirante Brown cut down the destroyer Corrientes in fog off Mar del Plata; both cruisers were sold in the early 1960s.',
    hull: { z: [0, 4, 24.6, 4.1, 28, 6.3, 72, 6.3, 100, 7.7], rake: 4, bow: 'clipper', stern: 'round', sd: 0.4, sw: 0.2, ports: 2 },
    parts: [['h', 23.4, 37, 0.52, 2.1], ['m', 34.2, 36, 'tripod', { at: 15, legs: 3, r: 0.6, yards: [31, 5] }], ['g', 'itdct', 31, 0, 0.4], ['h', 39, 62.4, 0.44, 2.9, { deck: 1 }], ['f', 56, 16.4, 6.8, 4, { cap: 'flat', base: 1.6 }], ['h', 61.4, 69, 0.5, 2.2, { r: 1 }], ['b', 61.8, 68.4, 0.54, 'it', 2, { top: 14 }], ['m', 61, 29.6, 'tripod', { at: 22.4, legs: 3, r: 0.9 }], ['g', 'itdct', 65, 0, 0.6], ['c', 86, 0, 18, 0], ['k', 80.8, 0, 6, 7, 0], ['o', [42, 50], 0.6, 8, 0.4], ['l', [52], 0.3, 0.6], ['v', [47], 0.24, 0.5]],
    guns: [['ar190_52t', [76.8, 71.6, 19.4], 0, [0, 2.4, 0]], ['it100_47t', [58.6, 44.8, 36.4], 0.74], ['uk40s', [66.4, 53.6, 40.4], 0.78], ['ukt3', 49, 0.8]],
  },
  {
    id: 'argentina', name: 'ARA La Argentina', cls: 'La Argentina', nation: 'Argentina', type: 'CL', role: 'Training cruiser', year: 1939, dim: [164.9, 17.2, 5], t: [6500, 7500], kts: 30, power: '54,000 shp, 4 shafts', crew: 616, range: '10,000 nm at 12 kts', arm: [76, 51, 51],
    blurb: 'An improved Arethusa built by Vickers with room for sixty cadets as well as nine six-inch guns. She made long training cruises round the world and stayed in the fleet until the 1970s.',
    hull: { z: [0, 4.4, 23.6, 4.5, 23.6, 6.2, 70, 6.5, 100, 7.9], rake: 2.4, stern: 'round', sd: 0.4, sw: 0.2, ports: 2 },
    parts: [['h', 18.6, 31, 0.5, 1.8], ['h', 19.2, 22.4, 0.24, 1.6, { r: 1 }], ['g', 'brrange9', 20.6, 0, 0.6], ['m', 25.8, 25.4, 'tripod', { legs: 2, r: 0.4, yards: [20, 3] }], ['h', 31, 57, 0.5, 2, { deck: 1 }], ['f', 37, 18, 4.6, 3.8, { cap: 'flat', base: 1 }], ['c', 45.4, 0, 14, 90], ['f', 53.6, 18, 5, 3.8, { cap: 'flat', base: 1 }], ['h', 59, 79.6, 0.5, 2.4, { r: 1 }], ['h', 60, 70, 0.54, 2.6, { r: 1 }], ['b', 60, 66, 0.56, 'slab', 2, { top: 18 }], ['m', 59, 36, 'tripod', { r: 0.6, legs: 3, yards: [27, 4] }], ['g', 't285', 62.8, 0, 0.4], ['k', 40.6, 0.44, 7, 6, 0.6], ['k', 49.4, -0.44, 7, 6, -0.6], ['o', [33, 49], 0.68, 8, 0.6], ['l', [40.4], 0.2, 1], ['v', [34, 50], 0.2, 0.5]],
    guns: [['uk6_50t', [83, 75, 15.4], 0, [0, 0.2, 0]], ['uk4_45s', [40.6, 34.6], 0.79], ['uk40t', 68.4, 0.21], ['uk40t', 29, 0.2], ['us21tr', 44.4, 0.8]],
  },
  {
    id: 'cervantes', name: 'ARA Cervantes', cls: 'Churruca class', nation: 'Argentina', type: 'DD', role: 'Flotilla leader', batch: ['cervantes', 'First group', 'Bare funnels and small shields; two of them sold to Argentina.'], year: 1927, dim: [101.9, 9.7, 3.2], t: [1522, 2087], kts: 36, power: '42,000 shp, 2 shafts', crew: 160, range: '4,500 nm at 15 kts',
    blurb: 'Spain built sixteen of these copies of the British Scott class at Cartagena and sold the first two to Argentina. Those that stayed fought on the Republican side, and three of them torpedoed the cruiser Baleares in 1938.',
    hull: { z: [0, 2.6, 65, 2.7, 67, 4.9, 100, 5.5], rake: 1.4, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 15.4, 21.4, 0.46, 2.3], ['m', 20.6, 13.6, 'pole', { rake: 0.6 }], ['h', 29.4, 33, 0.36, 3], ['l', [31.2], 0, 0.3], ['h', 46.6, 52.4, 0.42, 1.8], ['f', 49.4, 11.5, 2.8, 2.6, { cap: 'flat', rake: 0.4 }], ['h', 55, 67, 0.42, 1.8], ['f', 63.6, 11.5, 2.8, 2.6, { cap: 'flat', rake: 0.4 }], ['h', 67.4, 82.4, 0.5, 2.2, { r: 1 }], ['b', 67.8, 73, 0.54, 'open', 1, { top: 10.4 }], ['m', 67, 26, 'tripod', { r: 0.35, rake: 0.6, yards: [18, 2.4] }], ['g', 'brrange9', 71.4, 0, 0.5], ['o', [60], 0.74, 7, 0.6], ['v', [54.2], 0.2, 0.4]],
    guns: [['uk47_45', [86.6, 79.4, 57.6, 18.4, 11.4], 0, 0.1], ['it76_50', [44], 0], ['ukt3', [26, 38.4], 0, 0.2]],
  },
  {
    id: 'mdias', name: 'Marcílio Dias', cls: 'Marcílio Dias class', nation: 'Brazil', type: 'DD', year: 1943, dim: [108.8, 10.6, 3], t: [1500, 2200], kts: 36.5, power: '42,800 shp, 2 shafts', crew: 190, range: '6,000 nm at 15 kts',
    blurb: 'Three destroyers of the American Mahan type built on the Ilha das Cobras at Rio, the first modern warships made in Brazil. They were ready in time to escort troops and convoys to Italy in 1944.',
    hull: { z: [0, 2.7, 61, 2.8, 64.6, 5.1, 100, 5.8], rake: 1.4, stern: 'round', sd: 0.44, sw: 0.26, ports: 1 },
    parts: [['h', 17, 27, 0.46, 2.1], ['h', 29.6, 36, 0.4, 2.1], ['h', 42.6, 62, 0.42, 1.8], ['m', 39.8, 13, 'pole'], ['f', 47.3, 15.2, 3.2, 2.7, { cap: 'flat', rake: 0.5 }], ['f', 58.8, 15.8, 3.2, 2.7, { cap: 'flat', rake: 0.5 }], ['h', 64.6, 79.6, 0.5, 2.2, { r: 1 }], ['b', 65, 71.8, 0.56, 'usdd', 2, { top: 13 }], ['m', 63.2, 30, 'tripod', { r: 0.4, rake: 1, yards: [23, 3] }], ['g', 'mk33', 67, 0, 0.3], ['g', 'sc2', 64.3, 0, 26], ['o', [55], 0.74, 7, 0.4], ['l', [44], 0, 1]],
    guns: [['us5_38o', [83.6, 76.8, 23, 13.4], 0, 0.1], ['us40t', [32.8], 0], ['us20', [73, 52, 25.6], 0.7], ['mk15q', 53, 0.0, 0.2], ['dcrail', 2.4, 0.4]],
  },
  {
    id: 'acre', name: 'Acre', cls: 'Acre class', nation: 'Brazil', type: 'DD', year: 1951, dim: [98.5, 10.7, 2.6], t: [1340, 1800], kts: 35.5, power: '34,000 shp, 2 shafts', crew: 150, range: '4,000 nm at 15 kts',
    blurb: 'Britain took over the six H-class destroyers Brazil had on order in 1939, so the Brazilians built six more themselves with American guns and engines. Steel was scarce, and the last was not finished until 1960.',
    hull: { z: [0, 2.8, 60, 2.9, 62.4, 5.4, 100, 5.9], rake: 1.4, stern: 'round', sd: 0.44, sw: 0.26, ports: 1 },
    parts: [['h', 15, 34, 0.46, 2.1], ['m', 34.8, 11, 'pole'], ['h', 41, 46, 0.4, 2.6], ['h', 48, 61.4, 0.44, 1.8], ['f', 54.8, 13.4, 5, 3, { cap: 'cowl', rake: 0.6 }], ['h', 62.4, 79, 0.5, 2.2, { r: 1 }], ['b', 63, 70.4, 0.56, 'usdd', 2, { top: 12.4 }], ['m', 60.6, 28, 'tripod', { r: 0.4, rake: 1, yards: [21, 3] }], ['g', 'mk37', 66.4, 0, 1.1], ['g', 'sc2', 61.9, 0, 24], ['o', [51], 0.74, 7, 0.4]],
    guns: [['us5_38o', [84.4, 75.6, 18.4, 10.8], 0, 0.1], ['us40t', 29.6, 0], ['us20', [72.4, 57, 44], 0.66], ['dcrail', 2.4, 0.4]],
  },
];
