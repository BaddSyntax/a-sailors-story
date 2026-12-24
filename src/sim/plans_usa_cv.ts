import type { Plan } from './shipplan.ts';

/* American aircraft carriers, measured from the drawings in Conway. Light and escort carriers come from cruiser, tanker and cargo hulls. */
export const PLANS_USA_CV: Plan[] = [
  {
    id: 'lexington', name: 'USS Lexington (1941)', cls: 'Lexington class', nation: 'USA', type: 'CV', year: 1941, dim: [270.7, 32.1, 10.15], t: [37681, 43055], kts: 33.25, power: '180,000 shp, 4 shafts', crew: 2327, range: '10,500 nm at 15 kts', arm: [178, 32, 19, 0.35],
    blurb: 'Laid down as a battlecruiser and finished as a carrier under the Washington Treaty, with a funnel longer than most destroyers are wide. She was lost in the Coral Sea in May 1942, when petrol vapour exploded hours after the last bomb.',
    air: [['wildcat', 21], ['dauntless', 36], ['devastator|avenger', 12]],
    hull: { z: [0, 12.8, 100, 13.2], rake: 5.4, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.62, sw: 0.1, form: 'cr' },
    fd: {
      z: 14.3, port: [0.4, 8, 3, 12, 12, 13.6, 30, 16, 76, 16, 88, 13, 97, 10, 100, 7.4], hangar: [22, 72, 11, 7.6], sides: 'hull', flare: 9, lifts: [[63.5, 0, 9.1, 18.3], [33, 0, 9.1, 11]], ropes: [3, 5.6, 8.2, 10.8, 13.4, 16, 18.6, 21],
      gal: [[16.6, 25, 0, 4.6, 2], [75.4, 82.6, 0, 4.6, 2]],
      isle: [-13.4, [['h', 44.4, 56.6, 2.6, 4], ['f', 50.4, 35.4, 29.6, 4.8, { base: 0.5 }], ['h', 60.8, 66, 2.5, 5.6, { r: 1 }], ['b', 61, 65.8, 2.7, 'us', 3, { top: 28.4 }], ['g', 'mk33', 63.6, 0, 0.6], ['m', 61.4, 45, 'pole', { yards: [38, 4] }], ['m', 44, 45, 'pole', { yards: [38, 4] }]]],
    },
    parts: [],
    guns: [['us8_55t', [37.8, 41.8], 0.8, [0.4, 3.4], { side: -1, face: 180, arc: 120 }], ['us8_55t', [72.2, 68.2], 0.8, [0.4, 3.4], { side: -1, face: 0, arc: 120 }], ['us5_25', [18, 20.8, 23.6], 1], ['us5_25', [76.6, 79, 81.4], 1], ['us11q', [30, 84], 0.95]],
  },
  {
    id: 'casablanca', name: 'USS Casablanca', cls: 'Casablanca class', nation: 'USA', type: 'CV', role: 'Escort carrier', year: 1944, num: ['55', { stern: 0 }], dim: [156.1, 19.9, 6.32], t: [8188, 10902], kts: 19, power: '9,000 ihp, 2 shafts', crew: 860, range: '10,200 nm at 15 kts', arm: [0, 0, 0, 0.05],
    blurb: 'Fifty of these small carriers left the Kaiser yard on the Columbia River within a year. They hunted submarines, covered landings and, off Samar, stood up to battleships.',
    air: [['wildcat', 16], ['avenger', 12]],
    hull: { z: [0, 5.9, 9, 5.9, 9, 9.4, 80, 9.4, 100, 10.6], rake: 4, bow: 'raked', stern: 'transom', ports: 2, sd: 0.6, sw: 0.3, form: 'cr' },
    fd: {
      z: 12.6, port: [2.6, 11, 5, 12.2, 93, 12.2, 95.8, 10], hangar: [9.4, 86, 8.6, 5.9], sides: 'shut', lifts: [[24, 0, 12.8, 11.6], [76, 0, 12.8, 11.6]], ropes: [8, 11, 14, 17, 20, 29, 32, 35], cats: [[82, 5, 0]], num: '55',
      gal: [[12, 58, 0, 2.6, 1.4], [77, 90, 0, 2.6, 1.4], [62, 72, 1, 2.6, 1.4]],
      isle: [-13, [['h', 67.6, 72.8, 1.7, 5.4], ['b', 66.6, 73, 1.9, 'us', 1, { top: 20 }], ['g', 'mk51', 71.6, 0, 0.3], ['m', 68.6, 39, 'lattice', { at: 27, r: 1.1, yards: [29, 3] }], ['g', 'sk', 68.6, 0, 27.6], ['g', 'sg', 70.4, 0, 1.4]]],
    },
    parts: [],
    guns: [['us5_38o', 3, 0, 0.3, { z: 6.3 }], ['us40t', [16, 30, 82, 88], 1], ['us20', [20, 23, 26, 34, 38, 42, 46, 50, 54, 79], 1]],
  },
];
