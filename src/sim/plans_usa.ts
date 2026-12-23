import type { Plan } from './shipplan.ts';

export const PLANS_USA: Plan[] = [
  {
    id: 'arizona', name: 'USS Arizona', cls: 'Pennsylvania class', nation: 'USA', type: 'BB', year: 1918, dim: [185.4, 29.6, 8.8], t: [31400, 32567], kts: 21, power: '31,500 shp, 4 shafts', crew: 915, range: '8,000 nm at 10 kts', arm: [343, 76, 457, 0.3],
    blurb: 'An enlarged Nevada with four triple turrets, seen here as completed with her cage masts. Her loss at Pearl Harbor in 1941 took 1,177 lives.',
    hull: { z: [0, 6, 42, 6, 42, 8.2, 100, 8.6], ports: 2, sd: 0.34 },
    parts: [['h', 42.5, 71, 0.42, 1.8, { deck: 1 }], ['h', 48, 56, 0.55, 1.7], ['h', 60.4, 67, 0.36, 2.4, { r: 1 }], ['b', 60.5, 65, 0.3, 'open', 2], ['f', 54.5, 20.8, 4.3, 3.4, { base: 2 }], ['m', 58.5, 53, 'cage', { at: 34, r: 3, yards: [42, 4] }], ['m', 38.8, 55, 'cage', { at: 34, r: 3, yards: [44, 4] }], ['g', 'brrange9', 63.5, 0, 0.8], ['o', [47, 51], 0.42, 10], ['o', [57], 0.5, 9], ['k', 44.5, 0.3, 11, 6, 0.5], ['l', [57.5, 40.5], 0.24, 1.6], ['v', [52, 57], 0.2, 0.6], ['w', 88]],
    guns: [['us14_45tr', [80, 70.8, 29.5, 21.5], 0, [0.7, 3.6, 3.7, 0.7]], ['us5_51c', [87, 82, 77.5, 72.5, 67, 61.5, 56, 50.5, 12, 7.5]], ['us3_50', [64, 47], 0.75], ['ukt1b', 82, 0.6]],
  },
];
