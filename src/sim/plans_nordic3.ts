import type { Plan } from './shipplan.ts';

/** Danish, Swedish and Norwegian ships from 1879 to 1947. */
export const PLANS_NORDIC3: Plan[] = [
  {
    id: 'helgoland79', name: 'Helgoland', cls: 'Helgoland, 1878', nation: 'Denmark', type: 'BB', role: 'Coast defence ship', year: 1879, paint: 'victorian', dim: [79.1, 18, 5.9], t: [5332, 5480], kts: 13.8, power: '4,000 ihp, 2 shafts, compound', crew: 331, range: '1,400 nm at 9 kts', arm: [305, 0, 254],
    blurb: 'For twenty years the biggest ship Denmark had, bristling with guns of four sizes and named for the fight with Tegetthoff off Heligoland in 1864. Her single 30.5 cm gun stood on a barbette before the bridge.',
    hull: { z: [0, 3.9, 64, 3.9, 64, 3.5, 100, 3.5], rake: -1.6, bow: 'ram', stern: 'round', sd: 0.44, ports: 1, plank: true, full: 2.4 },
    parts: [['h', 12, 22.6, 0.4, 3], ['h', 47, 57, 0.36, 1.4], ['f', 52.6, 13.6, 3.6, 3, { cap: 'flat' }], ['h', 57.6, 64, 0.4, 2.8], ['b', 59, 63.8, 0.8, 'fly', 1, { top: 10.8 }], ['m', 25.4, 25, 'fight', { at: 17, r: 1.2, yards: [] }], ['m', 57.4, 27.6, 'fight', { at: 18.6, r: 1.2, yards: [16.4, 7] }], ['o', [32, 44], 0.7, 8, 1.4], ['v', [41, 48], 0.26, 0.55]],
    guns: [['de305_22', 70.6, 0, 1.5, { b: 'main' }], ['de26pc', [59, 38.4], 0, 0, { b: 'sec' }], ['kr12_35', [50, 28], 0.86, 0.05, { b: 'light' }], ['kr12_35', 3.4, 0, 0.05, { b: 'light' }]], labels: { main: '30.5 cm gun', sec: '26 cm battery', light: '12 cm guns' },
  },
  {
    id: 'hvitfeldt87', name: 'Iver Hvitfeldt (1887)', cls: 'Iver Hvitfeldt', nation: 'Denmark', type: 'BB', role: 'Coast defence ship', year: 1887, paint: 'victorian', dim: [75, 15.1, 5.6], t: [3392, 3478], kts: 15.3, power: '5,100 ihp, 2 shafts, triple expansion', crew: 277, range: '1,500 nm at 9 kts', arm: [292, 50, 216],
    blurb: 'A low steel ship with one 26 cm gun at each end, rebuilt with lighter guns in 1904. She is named for the captain who stayed aboard his burning ship in 1710 rather than drift down on his own fleet.',
    hull: { z: [0, 3, 80, 3, 100, 3.5], rake: -1.2, bow: 'ram', stern: 'round', sd: 0.42, ports: 0, plank: true, full: 2.2 },
    parts: [['h', 31, 72, 0.7, 2.3, { deck: 1 }], ['h', 32, 36, 0.4, 1.8], ['f', 54, 13, 3.2, 2.8, { cap: 'flat' }], ['h', 66, 71.6, 0.5, 2.2, { r: 1 }], ['b', 66.4, 71, 0.6, 'open', 1, { top: 11 }], ['m', 33.8, 25, 'fight', { at: 14.6, r: 0.9, yards: [18, 2.4] }], ['m', 64.4, 26, 'fight', { at: 15, r: 0.9, yards: [18, 2.4] }], ['o', [39.6, 49], 0.62, 8, 1], ['v', [44, 58.6], 0.26, 0.55]],
    guns: [['dk26_35', [78.6, 24.4], 0, 0.3], ['kr12_35', [60, 38], 0.7, 0.05], ['uk47mm', [54, 43], 0.62, 0.05]], labels: { main: '26 cm guns', sec: '12 cm guns', light: '37 mm revolvers' },
  },
  {
    id: 'valkyrien90', name: 'Valkyrien', cls: 'Valkyrien', nation: 'Denmark', type: 'CL', role: 'Protected cruiser', year: 1890, paint: 'white', dim: [83, 13.2, 5.5], t: [2972, 3020], kts: 17, power: '5,200 ihp, 2 shafts, triple expansion', crew: 282, range: '2,600 nm at 10 kts', arm: [0, 60, 50],
    blurb: 'The largest Danish cruiser. Prince Valdemar took her to Bangkok in 1899 to visit the king of Siam, and in 1917 she lay at St Thomas when the Danish flag came down over the islands sold to America.',
    hull: { z: [0, 4, 100, 4.6], rake: -1.4, bow: 'ram', stern: 'round', sd: 0.38, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 27, 31, 0.4, 1.8], ['h', 48, 64, 0.36, 1.2], ['f', 58, 13.6, 3.8, 3.2, { cap: 'flat' }], ['h', 73.6, 80, 0.44, 1.4, { r: 1 }], ['b', 74.4, 79.6, 0.6, 'open', 1, { top: 9.8 }], ['m', 31.6, 27, 'fight', { at: 17.6, r: 1.1, yards: [15, 4] }], ['m', 72.6, 27, 'fight', { at: 17.6, r: 1.1, yards: [15, 4] }], ['o', [41.6, 49], 0.78, 9, 1.4], ['v', [38, 47, 54, 64], 0.26, 0.55]],
    guns: [['nl21_35', [85, 16.6], 0, 0.1, { b: 'main' }], ['kr15_35', [69.6, 53.6, 34], 0.92, 0.05, { b: 'sec' }], ['uk47mm', [90, 8], 0.5, 0.05], ['uk14t', [93, 44], 0.4]], labels: { main: '21 cm guns', sec: '15 cm guns', light: 'Light guns' },
  },
  {
    id: 'nielsjuel38', name: 'Niels Juel (1938)', cls: 'Niels Juel, 1918', nation: 'Denmark', type: 'BB', role: 'Coast defence ship', year: 1938, dim: [90, 16.3, 5], t: [3800, 4100], kts: 16, power: '5,800 ihp, 2 shafts, triple expansion', crew: 369, range: '6,000 nm at 9 kts', arm: [195, 55, 50],
    blurb: 'Laid down for two 30.5 cm guns that Krupp could not deliver, she got ten light ones instead and carried the king to Iceland. On 29 August 1943 she tried to reach Sweden, was bombed in the Isefjord and run ashore by her crew.',
    hull: { z: [0, 3.4, 20.6, 3.4, 20.6, 4.5, 72, 4.5, 76, 5.4, 100, 6.3], rake: 0.6, bow: 'plumb', stern: 'round', sd: 0.42, ports: 2, plank: true, full: 2 },
    parts: [['h', 20.8, 74, 0.56, 2.5, { deck: 1 }], ['h', 26.4, 31, 0.36, 2], ['g', 'brrange9', 28.4, 0, 0.2], ['h', 35, 38.6, 0.34, 4.6], ['g', 'derange4', 36.8, 0, 0.3], ['m', 44.8, 14, 'pole', { r: 0.5, yards: [] }], ['l', [44.8], 0.3, 2], ['f', 52.4, 14.6, 4, 3.2, { cap: 'flat' }], ['k', 49.6, 0, 12, -7, 0.6], ['h', 62, 74, 0.5, 2.6], ['b', 64, 73.4, 0.6, 'late', 1, { top: 15 }], ['m', 69, 27, 'tripod', { at: 22, r: 1.6, legs: 1.8, yards: [] }], ['m', 62.6, 33, 'pole', { yards: [27, 3] }], ['o', [57.4, 41.6], 0.66, 8, 0.8], ['v', [48, 56], 0.3, 0.5]],
    guns: [['dk150_45', 79.4, 0.42, 0.1], ['dk150_45', [65.6, 46, 26.4], 0.92, 0.05], ['dk150_45', [22.4, 12.6], 0, 0.1], ['uk40bof', [60, 40.4, 33], 0.4, 0.1], ['us20', [75.6, 71], 0.5, 0.1], ['uk18t', 88, 0.4]], labels: { main: '15 cm guns' },
  },
  {
    id: 'viking91', name: 'Viking', cls: 'Viking', nation: 'Norway', type: 'PG', role: 'Gun vessel', year: 1891, paint: 'white', dim: [63.5, 9.3, 3.7], t: [1123, 1181], kts: 15, power: '2,000 ihp, 2 shafts, triple expansion', crew: 125, range: '2,000 nm at 10 kts', arm: [0, 35, 0],
    blurb: 'A gun vessel from Horten yard that the Norwegians liked to call a cruiser. A thin armoured deck was all that made the difference. In 1903 she was rebuilt with lighter 12 cm guns.',
    hull: { z: [0, 2.7, 10, 2.7, 10, 3.4, 100, 3.8], rake: -1.2, bow: 'ram', stern: 'round', sd: 0.38, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 22, 70, 0.46, 0.8], ['h', 34, 50, 0.4, 1.6], ['f', 58.6, 12.6, 3, 2.6, { cap: 'flat' }], ['h', 72, 78, 0.5, 1.6], ['b', 72.6, 77.4, 0.7, 'open', 1, { top: 9.8 }], ['m', 31.6, 21, 'pole', { r: 0.4, gaff: 5, yards: [15, 4.6] }], ['m', 69.6, 21, 'pole', { r: 0.4, gaff: 5, yards: [14.6, 4.6] }], ['o', [40, 48], 0.86, 7, 1.6], ['v', [36, 53.6, 63], 0.26, 0.45]],
    guns: [['kr15_35', [84, 17], 0, 0.1, { b: 'main' }], ['us57_45', [66.6, 31], 0.92, 0.05, { b: 'light' }], ['uk14t', [92, 52], 0.4]], labels: { main: '15 cm guns', light: '6 pdr guns' },
  },
  {
    id: 'thule93', name: 'HSwMS Thule', cls: 'Svea class', nation: 'Sweden', type: 'BB', role: 'Coast defence ship', year: 1893, dim: [79.5, 14.6, 5.1], t: [3150, 3248], kts: 16, power: '4,700 ihp, 2 shafts, triple expansion', crew: 252, range: '2,400 nm at 10 kts', arm: [293, 49, 293],
    blurb: 'With Svea in 1886 Sweden began to build proper armoured ships again, after ten years of argument in the Riksdag. Thule was the third and the only one with a real ram; her two 25 cm guns looked forward only.',
    hull: { z: [0, 3.6, 100, 4.2], rake: -1.8, bow: 'ram', stern: 'round', sd: 0.4, ports: 1, plank: true, full: 2 },
    parts: [['h', 20, 56, 0.72, 2.5, { deck: 1 }], ['h', 49, 56, 0.44, 2.3, { r: 1 }], ['b', 49.6, 55.4, 0.56, 'open', 1, { top: 11.6 }], ['f', 38.6, 13, 2.8, 2.6, { cap: 'flat' }], ['f', 43.4, 13, 2.8, 2.6, { cap: 'flat' }], ['m', 50, 24, 'fight', { at: 17.4, r: 1.2, yards: [14.6, 3] }], ['m', 20.4, 16, 'pole', { yards: [] }], ['o', [26, 34], 0.62, 8, 1], ['v', [30.4, 47], 0.26, 0.55]],
    guns: [['uk10_32t', 62.6, 0, 0.2], ['kr15_35', [53, 29.6], 0.86, 0.05], ['us57_45', [44, 36], 0.66, 0.05], ['uk47mm', [80, 8], 0.5, 0.05], ['uk14t', 92, 0.4]], labels: { main: '25 cm turret', sec: '15 cm guns', light: '57 mm guns' },
  },
  {
    id: 'oden97', name: 'HSwMS Oden', cls: 'Oden class', nation: 'Sweden', type: 'BB', role: 'Coast defence ship', year: 1897, dim: [84.8, 14.8, 5.3], t: [3445, 3720], kts: 16.5, power: '5,350 ihp, 2 shafts, triple expansion', crew: 254, range: '2,300 nm at 10 kts', arm: [240, 49, 200],
    blurb: 'Three ships with a 25 cm gun in a turret at each end, a battleship\'s plan at a third of the size. They were the first Swedish ships that could fight on every bearing, and Oden came out with her funnels close behind the mast.',
    hull: { z: [0, 3.6, 40, 3.4, 100, 4.6], rake: -1.4, bow: 'ram', stern: 'round', sd: 0.4, ports: 1, plank: true, full: 1.9 },
    parts: [['h', 33, 67, 0.7, 2.6, { deck: 1 }], ['h', 34, 39, 0.4, 1.8, { r: 1 }], ['f', 50, 14.8, 2.8, 2.6, { cap: 'flat' }], ['f', 55.6, 14.8, 2.8, 2.6, { cap: 'flat' }], ['h', 60, 67, 0.44, 2.2, { r: 1 }], ['b', 60.4, 66.6, 0.62, 'open', 1, { top: 11.6 }], ['m', 38.4, 28, 'pole', { r: 0.4, yards: [15.6, 4] }], ['m', 61, 28, 'fight', { at: 18, r: 1.3, yards: [15, 5] }], ['o', [30.6, 44], 0.66, 8, 1.2], ['l', [36.4], 0, 0.4], ['v', [46.4, 58.6], 0.26, 0.6]],
    guns: [['se25_42', [73.4, 26.6], 0, 0.3], ['se120_45', [57, 48.6, 40.6], 0.7, 0.05], ['us57_45', [79, 20], 0.7, 0.05], ['uk47mm', [88, 10], 0.5, 0.05], ['uk18t', 94, 0]], labels: { main: '25 cm guns', sec: '12 cm guns', light: '57 mm guns' },
  },
  {
    id: 'oscar07', name: 'HSwMS Oscar II', cls: 'Oscar II', nation: 'Sweden', type: 'BB', role: 'Coast defence ship', year: 1907, dim: [95.6, 15.4, 5.5], t: [4273, 4584], kts: 18, power: '9,000 ihp, 2 shafts, triple expansion', crew: 331, range: '2,950 nm at 10 kts', arm: [150, 22, 190],
    blurb: 'The only Swedish coast defence ship with three funnels, and the last to carry the king of two kingdoms in her name. She escorted convoys through both world wars and was a school ship until 1950.',
    hull: { z: [0, 3.6, 51, 3.7, 51, 5, 100, 5.8], rake: 0.4, bow: 'plumb', stern: 'round', sd: 0.4, ports: 1, plank: true, full: 1.9 },
    parts: [['h', 31, 51, 0.5, 2.6, { deck: 1 }], ['h', 51, 68, 0.56, 2.3, { deck: 1 }], ['h', 31.6, 36, 0.4, 2, { r: 1 }], ['f', 42.4, 15.4, 2.6, 2.6, { cap: 'flat' }], ['f', 49, 15.4, 2.6, 2.6, { cap: 'flat' }], ['f', 55.6, 15.4, 2.6, 2.6, { cap: 'flat' }], ['h', 60.6, 68, 0.44, 2.4, { r: 1 }], ['b', 61.6, 67.6, 0.56, 'open', 1, { top: 13 }], ['m', 33.6, 34, 'pole', { r: 0.4, yards: [20, 4] }], ['m', 62.4, 38, 'fight', { at: 20, r: 1.4, yards: [18, 5] }], ['l', [64.6], 0, 1.4], ['o', [58, 47], 0.5, 9, 0.6], ['v', [45.6, 59], 0.24, 0.55]],
    guns: [['no210_44', [75, 23.6], 0, 0.3], ['se152_50t', [58, 40], 0.78, 0.2], ['us57_45', [54.4, 33], 0.46, 0.05], ['us57_45', [88, 83, 10], 0.46, 0.05], ['uk18t', 90, 0.4]], labels: { main: '21 cm guns', sec: '15 cm turrets', light: '57 mm guns' },
  },
  {
    id: 'ehrenskold27', name: 'HSwMS Ehrensköld', cls: 'Ehrensköld class', nation: 'Sweden', type: 'DD', year: 1927, dim: [91.4, 8.9, 3.4], t: [974, 1250], kts: 36, power: '24,000 shp, 2 shafts', crew: 120, range: '1,600 nm at 20 kts',
    blurb: 'The pattern from which every Swedish destroyer of the next fifteen years was developed. She and Nordenskjöld escorted iron ore along the coast through the war, and were rebuilt afterwards as anti-submarine frigates.',
    hull: { z: [0, 2.3, 62, 2.5, 64, 4.3, 100, 5.4], rake: 1.4, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 14, 23, 0.46, 2.1], ['h', 30.6, 34.6, 0.3, 2.4], ['l', [32.4], 0, 0.5], ['m', 30, 14, 'pole', { r: 0.4, yards: [] }], ['h', 42, 48, 0.4, 1.6], ['f', 45.2, 9.6, 2.8, 2.4, { cap: 'flat', rake: 0.6 }], ['h', 49.4, 54, 0.36, 1.9], ['h', 55.6, 62, 0.42, 1.8], ['f', 58.4, 11, 2.8, 2.4, { cap: 'flat', rake: 0.6 }], ['h', 66, 75.6, 0.5, 2, { r: 1 }], ['b', 68, 75, 0.56, 'open', 1, { top: 10 }], ['m', 65.4, 21, 'pole', { r: 0.6, yards: [16, 2.4] }], ['g', 'brrange9', 70.6, 0, 1], ['o', [62], 0.76, 6, 0.6], ['v', [48.2, 41], 0.24, 0.35]],
    guns: [['se120_46', [80.6, 51.6, 16.6], 0, 0.1], ['uk40s', 63.6, 0.3, 0.1], ['ukt3', [38, 26.6], 0, 0.2], ['dcrail', 3, 0.4]],
  },
  {
    id: 'trekronor47', name: 'HSwMS Tre Kronor', cls: 'Tre Kronor class', nation: 'Sweden', type: 'CL', year: 1947, dim: [182, 16.7, 6.5], t: [8200, 9200], kts: 33, power: '100,000 shp, 2 shafts', crew: 610, range: '4,500 nm at 20 kts', arm: [80, 50, 125],
    blurb: 'Planned for the war and finished two years after it, with automatic 15 cm guns that could also shoot at aircraft. Her sister Göta Lejon went on to Chile as Almirante Latorre; Tre Kronor ended as the pontoons of a bridge.',
    hull: { z: [0, 5.2, 24, 5, 26, 7, 60, 7, 100, 9.4], rake: 6, stern: 'cruiser', ports: 2, sd: 0.42 },
    parts: [['h', 30.6, 71, 0.6, 2.4, { deck: 1 }], ['h', 38.6, 50, 0.42, 3], ['f', 44.6, 19, 5.4, 4, { cap: 'slant', rake: 1.4 }], ['m', 42.4, 30, 'lattice', { at: 28, r: 1.6, yards: [27.6, 4] }], ['h', 52, 60, 0.42, 2.6], ['f', 56.6, 21, 6, 4.2, { cap: 'slant', rake: 1.6 }], ['h', 62, 71, 0.56, 5, { r: 1 }], ['b', 63, 70.6, 0.56, 'late', 2, { top: 21 }], ['m', 61, 38, 'tripod', { at: 27, r: 1.4, legs: -3, yards: [30, 5] }], ['g', 'derange6', 66, 0, 0.6], ['g', 'derange4', 39.6, 0, 0.4], ['o', [51], 0.7, 9, 0.8], ['v', [48.6, 53], 0.3, 0.5]],
    guns: [['se152_53tr', 78.6, 0, 0.6], ['se152_53t', [33, 25], 0, [0.6, 0.6]], ['us40t', [72.4], 0, 0.1], ['us40t', [62.4, 54, 40.6], 0.62, 0.1], ['us40s', [86, 58.4, 46.6, 14], 0.5, 0.1], ['ukt3', 49, 0.84, 0.1], ['minekb', 8, 0.6]], labels: { mine: 'Mine rails' },
  },
];
