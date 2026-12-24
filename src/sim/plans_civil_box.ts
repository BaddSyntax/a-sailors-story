import type { Plan } from './shipplan.ts';

/* Container ships from the first conversions to four hundred metres. */
const RED_DECK: [number, number] = [0x523c35, 0x6a3029];
export const PLANS_CIVIL_BOX: Plan[] = [
  {
    id: 'idealx', name: 'SS Ideal X', cls: 'T2 tanker, converted', nation: 'USA', type: 'AK', role: 'Container ship', year: 1956, paint: 'trader', coat: RED_DECK, dim: [159.6, 20.7, 9.2], t: [5900, 21880], kts: 15, power: '6,000 shp turbo-electric, 1 shaft', crew: 46, range: '12,600 nm at 14 kts',
    blurb: 'On 26 April 1956 an old wartime tanker left Newark with fifty-eight lorry bodies on a platform over her pipes. The boxes went aboard in minutes instead of days, and the docks of the world were never the same.',
    hull: { form: 'box', z: [0, 5.6, 25, 5.2, 25, 2.8, 53, 2.8, 53, 5.2, 62, 5.2, 62, 2.8, 86, 3.4, 86, 6, 100, 7.4], rake: 5, stern: 'cruiser', ent: 0.24, run: 0.3, ports: 1 },
    parts: [['q', 'house', 4, 23, { w: 0.84, n: 1, h: 2.5 }], ['q', 'house', 8, 21, { w: 0.6, n: 1, h: 2.5 }], ['f', 14, 19.5, 5.4, 4.6], ['q', 'house', 54, 61, { w: 0.9, n: 1, h: 2.5 }], ['q', 'house', 54.6, 60.6, { w: 0.76, n: 1, h: 2.5, wing: 1, open: 1 }], ['m', 56, 28, 'pole', { yards: [25, 3] }], ['q', 'tank', 26, 53, { n: 4 }], ['q', 'tank', 62.6, 85, { n: 4 }], ['q', 'house', 27, 51, { w: 0.04, y: 0.7, n: 1, h: 3.5, look: 'bare' }], ['q', 'house', 64, 83, { w: 0.04, y: 0.6, n: 1, h: 3, look: 'bare' }], ['q', 'pad', 25.6, 52.8, { w: 0.92, z: 6.6 }], ['q', 'pad', 62.4, 84.4, { w: 0.84, z: 6.6 }], ['q', 'stack', 26, 52.4, { w: 0.9, n: 1, l: 10.1 }], ['q', 'stack', 62.8, 84, { w: 0.7, n: 1, l: 10.1 }], ['q', 'boats', 9, 20, { n: 2, y: 0.84, l: 7.3 }], ['m', 88, 22, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'gatewaycity', name: 'SS Gateway City', cls: 'C2 cargo ship, converted', nation: 'USA', type: 'AK', role: 'Container ship', year: 1957, paint: 'trader', coat: RED_DECK, dim: [142.7, 22, 7.6], t: [6800, 15800], kts: 15.5, power: '6,000 shp geared turbine, 1 shaft', crew: 45, range: '12,000 nm at 15 kts',
    blurb: 'The first ship with cells to hold containers in stacks, 226 of them. She carried her own two gantry cranes, which rolled along the bulging sides given to an old C2 freighter.',
    hull: { form: 'box', z: [0, 6.6, 100, 9.4], rake: 5, stern: 'cruiser', ent: 0.34, run: 0.34, ports: 1 },
    parts: [['q', 'house', 41, 53, { w: 0.62, n: 3, h: 2.5, r: 1 }], ['q', 'house', 46, 52.8, { w: 0.6, n: 1, h: 2.5, wing: 0.96, open: 1 }], ['f', 44, 23.5, 4.6, 3.8, { rake: 0.8 }], ['m', 49.6, 30, 'pole', { yards: [28, 2.4] }], ['q', 'stack', 8, 39.6, { w: 0.78, n: 2, l: 10.7 }], ['q', 'stack', 54.6, 86, { w: 0.74, n: 2, l: 10.7 }], ['q', 'ras', 36, 36, { y: 0.9, top: 19, d: 8, kind: 'steel' }], ['q', 'ras', 58.6, 58.6, { y: 0.9, top: 19, d: 8, kind: 'steel' }], ['q', 'boats', 42, 46, { n: 1, y: 0.8, l: 7.5 }], ['q', 'band', 10, 86, { z: [5, 5.4], col: 0x55585a }], ['m', 91, 21, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'sealandmclean', name: 'SS Sea-Land McLean', cls: 'SL-7', nation: 'USA', type: 'AK', role: 'Container ship', year: 1972, paint: 'merchant', side: 0x24272a, coat: RED_DECK, dim: [288.4, 32.2, 10.7], t: [25400, 51815], kts: 33, power: '120,000 shp geared turbines, 2 shafts', crew: 42, range: '12,200 nm at 27 kts',
    blurb: 'Designed before the oil crisis to cross the Atlantic at thirty-three knots with a thousand boxes: no faster cargo ships were ever built. They burned five hundred tons of oil a day, and the Navy bought all eight for a song.',
    hull: { form: 'box', z: [0, 9.4, 88, 9.4, 100, 13], bow: 'bulb', rake: 13, stern: 'transom', over: 5, ent: 0.5, run: 0.4, full: 1.8, flare: 0.6, sd: 0.7 },
    parts: [['q', 'house', 22, 29, { w: 0.86, n: 3, h: 2.8 }], ['f', 25, 30, 8, 5, { y: 0.4, cap: 'slant', col: 0x7a362c }], ['q', 'house', 82, 86.6, { w: 0.78, n: 4, h: 2.8, wing: 1 }], ['m', 84, 36, 'pole', { yards: [33, 3] }], ['g', 'sps53', 85.4, 0, 1.6], ['q', 'stack', 2, 21, { w: 0.86, n: 2, l: 10.7 }], ['q', 'stack', 30, 80.6, { w: 0.98, n: 3, l: 10.7, rough: 1 }], ['q', 'boats', 23, 28, { n: 1, y: 0.94, l: 8.5 }], ['w', 90, 2.4], ['m', 95, 26, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'amnewyork', name: 'SS American New York', cls: 'Econship', nation: 'USA', type: 'AK', role: 'Container ship', year: 1984, paint: 'merchant', side: 0x2f4a64, coat: RED_DECK, dim: [289.5, 32.2, 11.7], t: [20800, 78500], kts: 18, power: '28,000 bhp diesel, 1 shaft', crew: 21, range: '30,000 nm at 18 kts',
    blurb: 'As wide as the Panama Canal would let her be and twice the size of anything before, built to go slowly round the world on cheap fuel. Then oil prices fell, and she and her eleven sisters sank the oldest shipping line in America.',
    hull: { form: 'box', z: [0, 9.6, 92, 9.6, 100, 12], bow: 'bulb', rake: 7, stern: 'transom', over: 4, ent: 0.25, run: 0.26, sd: 0.92 },
    parts: [['q', 'house', 15, 20, { w: 0.86, n: 7, h: 2.8, wing: 1 }], ['f', 13, 32, 7, 6, { cap: 'slant', col: 0x84392e, base: 8 }], ['m', 18, 44, 'pole', { yards: [41, 3] }], ['g', 'sps64', 19, 0, 1.4], ['q', 'stack', 2, 11, { w: 0.94, n: 4 }], ['q', 'stack', 21.6, 91, { w: 0.94, n: 4, rough: 1 }], ['q', 'boats', 15.4, 19.4, { n: 1, y: 0.95, l: 8, shut: 1 }], ['w', 92.6, 2.4], ['m', 95, 26, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'emmamaersk', name: 'MV Emma Mærsk', cls: 'E class', nation: 'Denmark', type: 'AK', role: 'Container ship', year: 2006, paint: 'merchant', side: 0x4a7d8c, coat: RED_DECK, smooth: 1, dim: [397.7, 56.4, 15.5], t: [61000, 218000], kts: 25.5, power: '109,000 bhp diesel, 1 shaft', crew: 13, range: '20,000 nm at 24 kts',
    blurb: 'When she appeared she was half as large again as any other container ship, driven by the most powerful diesel ever made and steered by a crew of thirteen.',
    hull: { form: 'box', z: [0, 15, 92, 15, 100, 18], bow: 'bulb', rake: 9, stern: 'transom', over: 5, ent: 0.36, run: 0.32, sd: 0.96, flare: 0.6 },
    parts: [['q', 'house', 37, 40.4, { w: 0.84, n: 11, h: 2.9, wing: 1 }], ['f', 34.8, 50, 11, 9, { cap: 'box', base: 12 }], ['m', 38.6, 60, 'pole', { yards: [56, 4] }], ['g', 'sps73', 39.6, 0, 1.6], ['q', 'stack', 1.4, 32, { w: 0.98, n: 7, rough: 1 }], ['q', 'stack', 41.6, 79, { w: 0.98, n: 8, rough: 1 }], ['q', 'stack', 79.6, 91, { w: 0.98, n: 7, rough: 1 }], ['q', 'boats', 37.2, 40, { n: 1, y: 0.94, l: 9, shut: 1, z: 18 }], ['w', 93, 3], ['m', 96, 32, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'evergiven', name: 'MV Ever Given', cls: 'Golden class', nation: 'Taiwan', type: 'AK', role: 'Container ship', year: 2018, paint: 'merchant', side: 0x1f4a35, coat: RED_DECK, smooth: 1, dim: [399.9, 58.8, 14.5], t: [65000, 257000], kts: 22.8, power: '79,500 bhp diesel, 1 shaft', crew: 25, range: '20,000 nm at 20 kts',
    blurb: 'Twenty thousand containers on one keel. In March 2021 a gust and the pull of the bank set her across the Suez Canal, and for six days one ship stopped an eighth of the world\'s trade.',
    hull: { form: 'box', z: [0, 18.4, 92, 18.4, 100, 20], bow: 'bulb', rake: 7, stern: 'transom', over: 5, ent: 0.3, run: 0.3, sd: 0.95, full: 2.2, flare: 0.6 },
    parts: [['q', 'house', 67, 70.6, { w: 0.8, n: 12, h: 2.9, wing: 1 }], ['m', 69, 66, 'pole', { yards: [63, 4] }], ['g', 'sps73', 69.8, 0, 2], ['q', 'house', 21, 24.6, { w: 0.5, n: 7, h: 3 }], ['f', 23, 52, 11, 9, { cap: 'box', col: 0x1f4a35 }], ['q', 'stack', 1.6, 20.2, { w: 0.98, n: 8, rough: 1 }], ['q', 'stack', 25.6, 66.2, { w: 0.98, n: 9, rough: 1 }], ['q', 'stack', 71.6, 90, { w: 0.98, n: 7, rough: 1 }], ['q', 'boats', 67.4, 70.2, { n: 1, y: 0.93, l: 9, shut: 1, z: 21 }], ['w', 93.6, 3], ['m', 96.4, 34, 'pole', { yards: [] }]],
    guns: [],
  },
];
