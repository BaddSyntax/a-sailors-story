import type { Part, Plan } from './shipplan.ts';

const LEX: Plan = {
  id: 'cc1', name: 'USS Lexington (CC-1)', num: '1', cls: 'Lexington class, battlecruiser', nation: 'USA', type: 'BB', role: 'Battlecruiser', year: 1924, dim: [266.5, 32.1, 9.5], t: [43500, 44638], kts: 33.3, power: '180,000 shp, 4 shafts, turbo-electric', crew: 1297, range: '10,000 nm at 10 kts', arm: [178, 57, 279, 0.5],
  batch: ['cc1', '1919 design', 'Two broad funnels, sixteen boilers and slightly thicker armor, the form in which she was laid down.'],
  blurb: 'Laid down in January 1921 as the first American battlecruiser and a third finished when the Washington Treaty stopped her. Two of the six hulls became the carriers Lexington and Saratoga. This is the final design of 1919, with two funnels.',
  hull: { z: [0, 5.6, 20.5, 5.4, 20.5, 8.4, 72, 8.4, 100, 10.2], bow: 'bulb', rake: 6, stern: 'cruiser', sd: 0.36, ports: 2, plank: true },
  parts: [['h', 36.4, 67.4, 0.56, 2.6, { deck: 1 }], ['h', 36.8, 47, 0.4, 2.6], ['h', 58.6, 67, 0.44, 2.6, { r: 1 }], ['h', 48.6, 57.4, 0.44, 4.4], ['f', 50.6, 25.6, 8.6, 6.2, { cap: 'flat' }], ['f', 55.6, 25.6, 8.6, 6.2, { cap: 'flat' }], ['m', 43.4, 52, 'cage', { at: 35, r: 2.6, yards: [44, 4.6] }], ['b', 63.6, 67, 0.4, 'open', 2, { top: 20 }], ['h', 65.6, 66.8, 0.18, 2.4, { r: 1 }], ['m', 62.6, 52, 'cage', { at: 36, r: 2.8, yards: [44, 4.6] }], ['g', 'brrange9', 65, 0, 3.2], ['g', 'brrange9', 38.6, 0, 0.8], ['o', [46.4, 59.8], 0.44, 11, 0.6], ['o', [53], 0.72, 11, 0.6], ['k', 48, 0.6, 9, 5, 0.3], ['k', 58.2, 0.6, 9, -5, 0.3], ['l', [45.6, 58.4], 0.3, 1.4], ['v', [46.6, 58.8], 0.36, 0.6], ['w', 87, 1.1]],
  guns: [['us16_50t', [75.8, 70, 33, 27.2], 0, [0.8, 5, 5, 0.8]], ['us6_53c', [64, 60, 56, 52, 48, 44], 0, -0.2], ['us6_53c', [64.6, 40.6], 0.56, 2.6], ['us3_50', [54.6, 50.4, 61.4, 39.6], 0.74], ['us21t', [23.4, 16], 0.74], ['ukt1b', [80], 0.6]], labels: { main: '16-inch guns', sec: '6-inch guns' },
};
/** American warships that were designed or begun and never finished. Measured from the drawings where there is one. */
export const PLANS_UNBUILT_USA: Plan[] = [
  LEX,
  {
    ...LEX, id: 'cc1five', name: 'Lexington, 1917 design', num: undefined, year: 1922, t: [35300, 37500], dim: [266.5, 27.7, 9.1], kts: 35, crew: 1274, arm: [127, 51, 178, 0.3],
    batch: ['cc1', '1917 design', 'Five thin funnels, a narrower hull and no more armor than a cruiser, for 35 knots.'],
    blurb: 'How the American battlecruisers were to look when Congress paid for them: five funnels in a row, 35 knots and side armor of only five inches. The war put them off, Jutland made everyone think again, and the ship laid down in 1921 was broader, heavier and better protected.',
    parts: [['h', 36.4, 67.4, 0.56, 2.6, { deck: 1 }], ['h', 37, 48.4, 0.36, 2.2], ['h', 49.4, 63, 0.36, 2.2], ['h', 63.6, 67.4, 0.44, 2.4, { r: 1 }], ...[38.9, 46.7, 51.2, 55.5, 61.8].map((x): Part => ['f', x, 25.6, 4, 4, { cap: 'flat' }]), ['m', 43.2, 52, 'cage', { at: 35, r: 2.4, yards: [44, 4.6] }], ['b', 64.6, 67.2, 0.4, 'open', 1, { top: 18.6 }], ['m', 65.8, 53, 'cage', { at: 36, r: 2.4, yards: [44, 4.6] }], ['g', 'brrange9', 58.6, 0, 1.4], ['o', [41, 48.8], 0.44, 11, 0.6], ['o', [53.4], 0.7, 11, 0.6], ['k', 41.4, 0.5, 9, -4, 0.3], ['l', [45, 58.8], 0.3, 1.4], ['v', [49, 53.2], 0.36, 0.6], ['w', 87, 1.1]],
    guns: [['us16_50t', [75.8, 70, 33, 27.2], 0, [0.8, 5, 5, 0.8]], ['us6_53c', [62, 57, 52, 47, 42], 0, -0.2], ['us6_53c', [61, 47.6], 0.56, 2.6], ['us3_50', [56.6, 51.4], 0.74], ['us21t', [23.4, 16], 0.74], ['ukt1b', [80], 0.6]],
  },
  {
    id: 'sodak20', name: 'USS South Dakota (BB-49)', num: '49', cls: 'South Dakota class of 1920', nation: 'USA', type: 'BB', year: 1924, dim: [208.5, 32.3, 10.1], t: [42300, 43900], kts: 23, power: '50,000 shp, 4 shafts, turbo-electric', crew: 1191, range: '8,000 nm at 10 kts', arm: [343, 89, 457, 0.6],
    blurb: 'Six ships with twelve 16-inch guns each, the heaviest broadside in the world. Laid down in 1920 and stopped in February 1922, she was more than a third finished when the Washington Treaty sent her to the breakers. The guns went to the coast.',
    hull: { z: [0, 5.4, 65.4, 5.8, 65.4, 8.3, 100, 9], bow: 'clipper', rake: 7, stern: 'round', sd: 0.36, ports: 1, plank: true },
    parts: [['h', 33, 65, 0.86, 2.7, { deck: 1 }], ['h', 33.4, 40.6, 0.4, 2.6], ['h', 41.4, 52, 0.44, 4.6], ['h', 52, 62, 0.42, 2.6, { r: 1 }], ['f', 46.4, 22, 7.6, 6.6, { cap: 'flat', to: [43.4, 49.8] }], ['m', 34.8, 51, 'cage', { at: 33, r: 2.6, yards: [42, 4.4] }], ['b', 57, 61.6, 0.4, 'open', 2, { top: 20 }], ['h', 59.8, 61.2, 0.2, 2.6, { r: 1 }], ['g', 'brrange9', 59, 0, 3.4], ['m', 53.4, 51, 'cage', { at: 33, r: 2.8, yards: [42, 4.4] }], ['g', 'brrange9', 37.6, 0, 0.8], ['k', 41, 0.5, 11, 5, 0.3], ['o', [44, 49], 0.7, 11, 0.6], ['l', [40, 52.8], 0.3, 1.4], ['v', [41.4, 52.4], 0.34, 0.6], ['w', 85, 1.1]],
    guns: [['us16_50o', [73, 64.6, 28.8, 21], 0, [0.8, 5, 4.6, 0.8]], ['us6_53c', [59.6, 55.6, 51.4, 47.2, 43, 38.8], 0, 0], ['us6_53c', [57.6, 41], 0.86, 2.6], ['us3_50', [53.6, 37], 0.66], ['ukt1b', [79], 0.6]], labels: { main: '16-inch guns', sec: '6-inch guns' },
  },
  // Figures and turret places from the design of January 1917; no outline of the upper works is described, so masts, bridge and funnels follow the South Dakota class.
  {
    id: 'tillman', name: 'Tillman battleship IV-2', cls: 'Maximum battleship, 1917', nation: 'USA', type: 'BB', year: 1922, dim: [304, 32.9, 10.1], t: [76000, 80000], kts: 25.2, power: '180,000 shp, 4 shafts, turbo-electric', crew: 1800, range: '12,000 nm at 10 kts', arm: [406, 127, 533, 0.6],
    blurb: 'Senator Benjamin Tillman, tired of paying for bigger ships every year, asked the Navy for the biggest the Panama Canal would pass. This answer of January 1917 had fifteen 18-inch guns. It was arithmetic to please Congress and was never meant to be built.',
    hull: { z: [0, 8.6, 70, 8.6, 100, 10.4], bow: 'clipper', rake: 6, stern: 'cruiser', sd: 0.5, sw: 0.3, full: 3, ent: 0.3, run: 0.3, ports: 1, plank: true },
    parts: [['h', 46.6, 66.6, 0.56, 2.7, { deck: 1 }], ['h', 47.4, 51, 0.4, 2.6], ['h', 51.6, 59, 0.44, 4.8], ['h', 59.6, 65.6, 0.42, 2.6, { r: 1 }], ['f', 53.6, 28, 8.6, 6.4, { cap: 'flat' }], ['f', 57.6, 28, 8.6, 6.4, { cap: 'flat' }], ['m', 48.4, 56, 'cage', { at: 37, r: 2.8, yards: [47, 4.8] }], ['b', 61.6, 65.2, 0.4, 'open', 2, { top: 22 }], ['h', 63.4, 64.6, 0.2, 2.6, { r: 1 }], ['g', 'brrange9', 63, 0, 3.4], ['m', 60.4, 56, 'cage', { at: 37, r: 2.8, yards: [47, 4.8] }], ['k', 50.8, 0.5, 11, 5, 0.3], ['o', [55.6], 0.72, 12, 0.6], ['l', [50.6, 59.4], 0.3, 1.4], ['v', [51.2, 59.6], 0.34, 0.6], ['w', 86, 1.1]],
    guns: [['us18_50tr', [75.4, 68.4, 40.4, 33, 17.4], 0, [0.8, 5.2, 5.2, 0.8, 0.8]], ['us6_53c', [64, 60.6, 57.2, 53.8, 50.4, 47, 43.6, 4], 0, -0.2], ['us3_50', [62, 48], 0.72], ['ukt1b', [80, 24], 0.6]], labels: { main: '18-inch guns', sec: '6-inch guns' },
  },
];
