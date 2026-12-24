import type { Plan } from './shipplan.ts';

/** South America and Spain: Garibaldi class and other cruisers and ironclads before 1914. */
export const PLANS_LATIN4: Plan[] = [
  {
    id: 'argaribaldi', name: 'General Garibaldi', cls: 'Garibaldi class', nation: 'Argentina', type: 'CA', role: 'Armoured cruiser', batch: ['argaribaldi', 'Argentine ships', 'A single 10-inch gun in a turret at each end and ten 6-inch at the side.'], year: 1896, paint: 'victorian', dim: [107, 18.2, 7.1], t: [6773, 7069], kts: 20, power: '13,000 ihp, 2 shafts, triple expansion', crew: 500, range: '6,000 nm at 10 kts', arm: [150, 38, 150],
    blurb: 'Edoardo Masdea\'s small armoured cruiser was so good a bargain that Argentina bought four in the arms race with Chile, Spain one and Japan two. Garibaldi was the first, taken over from the Italian navy before she was finished.',
    hull: { z: [0, 5.4, 27, 5.1, 72, 5.2, 98.2, 6], rake: -1.8, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 29.2, 69.4, 0.6, 0.9, { deck: 1 }], ['h', 29.2, 34, 0.5, 1.8], ['h', 64.4, 69.4, 0.5, 2], ['f', 34.6, 17.5, 3.5, 3.4, { cap: 'flat', base: 1.4 }], ['f', 64.2, 17.5, 3.5, 3.4, { cap: 'flat', base: 1.4 }], ['m', 49.6, 33, 'fight', { at: 22.8, r: 1.6, yards: [27, 3.4] }], ['b', 66, 69.4, 0.5, 'fly', 1, { top: 12.6 }], ['o', [43, 57.4], 0.54, 10, 1.6], ['v', [30.4, 38.6, 53, 61], 0.24, 0.6], ['l', [52.4], 0.1, 3]],
    guns: [['it254_40', [73.4, 26], 0, 0.6], ['uk6_40c', [68.2, 59.2, 51, 40, 30.7], 0, -1], ['jp120_40', [62.2, 48.4, 36], 0.8, 0.1], ['us57_45', [86, 55, 43, 12], 0.7, 0.1], ['uk18t', [62, 36], 0.6]],
  },
  {
    id: 'colon98', name: 'Cristóbal Colón', cls: 'Garibaldi class', nation: 'Spain', type: 'CA', role: 'Armoured cruiser', batch: ['argaribaldi', 'Cristóbal Colón, 1898', 'Sent to war without her 10-inch guns, the turrets empty.'], year: 1898, paint: 'victorian', side: 1842720, dim: [111.8, 18.2, 7.1], t: [6840, 7972], kts: 19.3, power: '13,000 ihp, 2 shafts, triple expansion', crew: 567, range: '6,000 nm at 10 kts', arm: [150, 38, 0],
    blurb: 'The best Spanish ship at Santiago went to war with empty turrets, because Madrid had refused the ten-inch guns she was offered. She outran the American fleet for fifty miles on 3 July 1898 until her good coal ran out, and was run ashore.',
    hull: { z: [0, 5.4, 27, 5.1, 72, 5.2, 98.2, 6], rake: -1.8, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 29.2, 69.4, 0.6, 0.9, { deck: 1 }], ['h', 29.2, 34, 0.5, 1.8], ['h', 64.4, 69.4, 0.5, 2], ['f', 34.6, 17.5, 3.5, 3.4, { cap: 'flat', base: 1.4 }], ['f', 64.2, 17.5, 3.5, 3.4, { cap: 'flat', base: 1.4 }], ['m', 49.6, 33, 'fight', { at: 22.8, r: 1.6, yards: [27, 3.4] }], ['b', 66, 69.4, 0.5, 'fly', 1, { top: 12.6 }], ['o', [43, 57.4], 0.54, 10, 1.6], ['v', [30.4, 38.6, 53, 61], 0.24, 0.6], ['l', [52.4], 0.1, 3]],
    guns: [['uk6_40c', [68.2, 59.2, 51, 40, 30.7], 0, -1], ['jp120_40', [62.2, 48.4, 36], 0.8, 0.1], ['us57_45', [86, 55, 43, 12], 0.7, 0.1], ['uk47mm', [80, 20], 0.5, 0.1], ['uk18t', [62, 36], 0.6]],
  },
  {
    id: 'mayo90', name: 'Veinticinco de Mayo (1890)', cls: 'Veinticinco de Mayo', nation: 'Argentina', type: 'CL', role: 'Protected cruiser', year: 1891, paint: 'white', dim: [103, 13.1, 4.9], t: [3180, 3500], kts: 22.4, power: '14,050 ihp, 2 shafts, triple expansion', crew: 300, range: '8,000 nm at 10 kts', arm: [0, 89, 76],
    blurb: 'A stock cruiser that Armstrong had laid down without a buyer and sold to Argentina, one of the fastest ships of her day. She had 8.2-inch Krupp guns at the ends and quick-firers along the waist.',
    hull: { z: [0, 5.2, 22.2, 5, 22.2, 4.4, 76, 4.6, 76, 5.3, 99.8, 6.1], rake: -1, form: 'cr', bow: 'ram', stern: 'round', plank: true, ports: 1 },
    parts: [['h', 46.5, 68.6, 0.36, 0.9, { deck: 1 }], ['f', 52, 13.6, 3.1, 3, { cap: 'flat' }], ['f', 65.2, 13.7, 3.1, 3, { cap: 'flat' }], ['m', 34.7, 30.4, 'fight', { at: 20, r: 1.1, yards: [18.4, 1], gaff: 1 }], ['m', 75.1, 30.4, 'fight', { at: 20, r: 1.1, yards: [17.7, 7.4], gaff: 1 }], ['b', 77.3, 81.3, 0.6, 'fly', 1, { top: 10.6 }], ['o', [35.8, 49.9, 63.2], 0.76, 9, 1], ['v', [45.5, 56.8, 59.4], 0.26, 0.5]],
    guns: [['cn210_35', [86.7, 16], 0, 0.1], ['uk47_40p', [70.9, 57, 42.5, 27.2], 0.86, 0.05], ['us57_45', [90.8, 63.6, 48.5, 7.3], 0.7, 0.1], ['uk47mm', [82.7, 32.5], 0.7, 0.1], ['uk18t', 28.4, 0.6], ['uk18b', 88.7]],
  },
];
