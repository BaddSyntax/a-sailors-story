import { lines } from './shape.ts';
import { cls, pair } from './shipdef.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const essexHull = [[0, 0.5, 0.05, 8.4], [0.02, 0.68, 0.2, 8.4], [0.06, 0.8, 0.45, 8.4], [0.13, 0.93, 0.72, 8.4], [0.25, 1, 0.94, 8.4], [0.4, 1, 1, 8.4], [0.6, 1, 0.98, 8.4], [0.7, 0.98, 0.87, 8.4], [0.78, 0.9, 0.68, 8.6], [0.85, 0.75, 0.46, 9.6], [0.91, 0.57, 0.28, 10.8], [0.96, 0.38, 0.12, 11.4], [0.99, 0.2, 0.03, 11.6], [1, 0.05, 0, 11.7]];
const atlantaHull = [[0, 0.3, 0.1, 4.6], [0.015, 0.45, 0.25, 4.6], [0.06, 0.62, 0.5, 4.5], [0.14, 0.8, 0.74, 4.4], [0.26, 0.96, 0.94, 4.3], [0.4, 1, 1, 4.3], [0.55, 1, 0.98, 4.4], [0.65, 0.93, 0.86, 4.9], [0.74, 0.78, 0.64, 5.6], [0.82, 0.59, 0.42, 6.3], [0.89, 0.4, 0.23, 7], [0.95, 0.22, 0.09, 7.7], [0.985, 0.09, 0.02, 8.2], [1, 0.015, 0, 8.4]];
const ptHull = [[0, 0.86, 0.74, 1.25], [0.1, 0.93, 0.8, 1.3], [0.3, 1, 0.86, 1.45], [0.5, 1, 0.82, 1.65], [0.65, 0.94, 0.68, 1.85], [0.78, 0.77, 0.46, 2.05], [0.88, 0.53, 0.25, 2.25], [0.95, 0.28, 0.09, 2.4], [1, 0.03, 0, 2.5]];
const gatoHull = [[0, 0.06, 0.05, 1], [0.04, 0.16, 0.16, 1.1], [0.12, 0.28, 0.42, 1.7], [0.25, 0.4, 0.78, 2.1], [0.4, 0.47, 0.98, 2.35], [0.55, 0.5, 1, 2.45], [0.68, 0.49, 0.95, 2.6], [0.8, 0.44, 0.75, 2.9], [0.9, 0.34, 0.42, 3.3], [0.96, 0.22, 0.16, 3.6], [1, 0.03, 0.01, 3.9]];
const speeHull = [[0, 0.1, 0.02, 4.9], [0.02, 0.33, 0.12, 4.9], [0.06, 0.52, 0.36, 4.8], [0.12, 0.7, 0.6, 4.8], [0.19, 0.86, 0.8, 4.8], [0.205, 0.885, 0.83, 6.9], [0.3, 0.98, 0.96, 6.9], [0.4, 1, 1, 6.9], [0.58, 1, 0.98, 6.9], [0.68, 0.93, 0.86, 6.9], [0.77, 0.77, 0.62, 7], [0.85, 0.56, 0.38, 7.2], [0.92, 0.34, 0.17, 7.4], [0.97, 0.16, 0.05, 7.6], [1, 0.015, 0, 7.8]];
const hoodHull = [[0, 0.2, 0.04, 5.6], [0.02, 0.36, 0.14, 5.4], [0.06, 0.52, 0.36, 5.2], [0.13, 0.7, 0.6, 4.9], [0.22, 0.86, 0.82, 4.8], [0.325, 0.97, 0.95, 4.8], [0.34, 0.97, 0.96, 7.3], [0.45, 1, 1, 7.1], [0.58, 1, 0.99, 7.1], [0.68, 0.95, 0.88, 7.3], [0.76, 0.83, 0.69, 7.6], [0.84, 0.64, 0.45, 8.2], [0.9, 0.46, 0.27, 8.7], [0.95, 0.28, 0.12, 9.2], [0.985, 0.12, 0.03, 9.7], [1, 0.015, 0, 9.9]];
const powHull = [[0, 0.12, 0.05, 7], [0.015, 0.35, 0.14, 7], [0.05, 0.55, 0.38, 7], [0.12, 0.74, 0.64, 7], [0.22, 0.92, 0.87, 7], [0.34, 1, 0.99, 7], [0.5, 1, 1, 7], [0.62, 1, 0.98, 7], [0.71, 0.92, 0.84, 7], [0.79, 0.77, 0.62, 7.1], [0.86, 0.58, 0.39, 7.3], [0.92, 0.38, 0.2, 7.6], [0.97, 0.19, 0.07, 7.9], [1, 0.015, 0, 8.2]];
const fubukiHull = [[0, 0.4, 0.28, 2.9], [0.015, 0.55, 0.45, 2.9], [0.07, 0.72, 0.66, 2.9], [0.17, 0.88, 0.86, 2.9], [0.3, 0.99, 0.98, 2.9], [0.45, 1, 1, 2.9], [0.6, 0.96, 0.9, 3], [0.635, 0.95, 0.87, 3.1], [0.65, 0.95, 0.85, 5.2], [0.73, 0.86, 0.7, 5.3], [0.82, 0.66, 0.46, 5.6], [0.9, 0.42, 0.22, 6], [0.96, 0.21, 0.07, 6.4], [1, 0.015, 0, 6.7]];
const libertyHull = [[0, 0.3, 0.05, 5.2], [0.02, 0.55, 0.25, 5.1], [0.07, 0.78, 0.6, 4.6], [0.15, 0.95, 0.9, 3.9], [0.25, 1, 1, 3.4], [0.75, 1, 1, 3.4], [0.83, 0.95, 0.86, 3.9], [0.9, 0.77, 0.55, 4.8], [0.95, 0.53, 0.25, 5.6], [0.985, 0.25, 0.06, 6.3], [1, 0.04, 0, 6.6]];
const toaHull = [[0, 0.25, 0.05, 5.6], [0.02, 0.5, 0.25, 5.6], [0.07, 0.76, 0.58, 5.4], [0.15, 0.94, 0.88, 5.3], [0.255, 1, 1, 5.2], [0.27, 1, 1, 2.8], [0.5, 1, 1, 2.7], [0.8, 1, 0.97, 2.9], [0.87, 0.87, 0.76, 3.1], [0.885, 0.83, 0.7, 5.8], [0.93, 0.6, 0.37, 6.3], [0.97, 0.34, 0.12, 6.8], [1, 0.03, 0, 7.2]];

const row = (w: string, xs: number[], y: number, z: number, b: string, arc = 85): MountDef[] => xs.flatMap((x) => pair(w, x, y, z, 90, arc, b));
const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });

export const FLEET2: Record<string, ShipClass> = {
  essex: cls({
    id: 'essex', name: 'USS Essex', cls: 'Essex class', nation: 'USA', era: 'WW2', type: 'CV', year: 1945,
    blurb: 'Backbone of the fast carrier force, with room for more than ninety aircraft. Her own guns are for keeping aircraft away: against a surface ship, run.',
    L: 265.78, B: 28.34, T: 8.38, std: 27208, full: 34881, speed: 32.7, power: '150,000 shp, 4 shafts', crew: 2682, range: '15,000 nm at 15 kts',
    air: [['hellcat', 36], ['corsair', 36], ['helldiver', 15], ['avenger', 15]],
    belt: 102, deck: 64, turret: 38, tds: 0.45, hull: lines(265.78, 28.34, { d: [[-128.9, 7.35], [-119.6, 10.2], [-103.7, 12.19], [-79.7, 13.18], [-53.2, 14.03], [-19.9, 14.17], [13.3, 14.17], [33.2, 13.67], [53.2, 12.19], [73.1, 11.34], [93, 9.07], [109, 6.94], [122.3, 4.82], [129.6, 2.69]],
      w: [[-132.9, 1.7], [-119.6, 7.35], [-101, 10.91], [-77.1, 13.18], [-46.5, 14.17], [2.7, 14.03], [26.6, 12.47], [50.5, 9.35], [73.1, 6.09], [95.7, 3.12], [115.6, 1.06], [132.9, 0]], z: [[-132.89, 8.4], [80, 8.4], [98, 9.6], [132.89, 11.7]] }), citadel: [-75, 80], superstr: [-131, 128, 16, 21.5], eye: 34, top: 46, turn: 700, accel: 0.05, deckBeam: 27,
    radar: [{ name: 'SG surface search', range: 41, h: 36, fc: false }, { name: 'Mk 12/22 fire control', range: 37, h: 32, fc: true }], searchlights: 4, smoke: true,
    mounts: [
      one('us5_38t', 45.5, -13, 16.5, 90, 105, 'sec.S'), one('us5_38t', 36.5, -13, 18.8, 90, 100, 'sec.S'), one('us5_38t', -24.5, -13, 18.8, 90, 100, 'sec.S'), one('us5_38t', -33.5, -13, 16.5, 90, 105, 'sec.S'),
      one('us5_38o', 60, 19, 13.9, -90, 85, 'sec.P'), one('us5_38o', 50, 19, 13.9, -90, 85, 'sec.P'), one('us5_38o', -62, 19, 13.9, -90, 85, 'sec.P'), one('us5_38o', -72, 19, 13.9, -90, 85, 'sec.P'),
      one('us40q', 129, 0, 12.6, 0, 120, 'aa40.S'), one('us40q', -130, 3.4, 10.8, 180, 95, 'aa40.P'),
      one('us40q', 27.4, -13, 22.6, 60, 120, 'aa40.S'), one('us40q', 22, -13, 25.4, 60, 120, 'aa40.S'), one('us40q', -14.2, -13, 19.6, 120, 120, 'aa40.S'), one('us40q', -8, -13, 22.6, 120, 120, 'aa40.S'),
      one('us40q', 72, 18.6, 13.9, -70, 90, 'aa40.P'), one('us40q', 40, 18.8, 13.9, -90, 80, 'aa40.P'), one('us40q', -50, 18.8, 13.9, -90, 80, 'aa40.P'), one('us40q', -88, 18.4, 13.9, -110, 90, 'aa40.P'), one('us40q', -84, -18.4, 13.9, 110, 90, 'aa40.S'),
      ...[84, 81, 78, 33, 30, 27, 24, -14, -17, -20, -23, -26, -29, -32, -100, -103, -106].map((x) => one('us20', x, x < -100 || x > 90 ? 17.2 : 17.6, 14.85, -90, 85, 'aa20.P')),
      ...[86, 83, 80, 77, 74, 71, 68, 65, -44, -47, -50, -53, -56, -59, -62, -65, -100, -103, -106].map((x) => one('us20', x, -17.6, 14.85, 90, 85, 'aa20.S')),
    ],
  }, { sec: '5" battery', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon' }),

  atlanta: cls({
    id: 'atlanta', name: 'USS Atlanta', cls: 'Atlanta class', nation: 'USA', era: 'WW2', type: 'CL', year: 1942,
    blurb: 'Sixteen quick-firing 5-inch guns on a light cruiser hull. Smothers destroyers and aircraft, but cannot stand up to big guns.',
    L: 165.05, B: 16.21, T: 6.25, std: 6718, full: 8340, speed: 32.5, power: '75,000 shp, 2 shafts', crew: 623, range: '8,500 nm at 15 kts',
    belt: 95, deck: 32, turret: 32, tds: 0.05, hull: lines(165.05, 16.21, { d: [[-80, 3.62], [-74.3, 5.03], [-64.4, 6.57], [-49.5, 7.54], [-33, 8.02], [-12.4, 8.11], [8.3, 8.11], [20.6, 7.82], [33, 6.97], [45.4, 5.59], [57.8, 3.97], [67.7, 2.51], [75.9, 1.22], [80.5, 0.45]],
      w: [[-82.5, 0.97], [-74.3, 3.62], [-62.7, 5.94], [-47.9, 7.54], [-28.9, 8.11], [1.7, 8.02], [16.5, 7.13], [31.4, 5.35], [45.4, 3.49], [59.4, 1.78], [71.8, 0.61], [82.5, 0]], z: [[-82.52, 4.6], [-20, 4.3], [15, 4.7], [50, 6.1], [82.52, 8.2]] }), citadel: [-52, 50], superstr: [-30, 30, 5.4, 13], eye: 24, top: 36, turn: 750, accel: 0.09,
    radar: [{ name: 'SC search', range: 20, h: 32, fc: false }, { name: 'Mk 4 fire control', range: 29, h: 21, fc: true }], sonar: { active: 2300, passive: 3500 }, searchlights: 4, smoke: true,
    mounts: [one('us5_38t', 52.4, 0, 6.8, 0, 148, 'main'), one('us5_38t', 44.2, 0, 8.7, 0, 145, 'main'), one('us5_38t', 35.6, 0, 10.7, 0, 142, 'main'), one('us5_38t', -34, 0, 8.7, 180, 142, 'main'), one('us5_38t', -42.2, 0, 6.7, 180, 145, 'main'), one('us5_38t', -50.8, 0, 4.8, 180, 148, 'main'),
      ...pair('us5_38t', -23.6, 5.4, 4.9, 100, 75, 'main').map((m) => ({ ...m, b: 'main' })), ...pair('mk15q', -14.6, 6, 4.8, 90, 90, 'torp').map((m) => ({ ...m, stow: 0 })),
      ...pair('us11q', -25.6, 2.6, 11.2, 110, 90, 'aa28'), ...pair('us11q', 14.8, 5.4, 10.4, 85, 85, 'aa28'), ...row('us20', [25, 22, 1.5, -1.5], 6.6, 5.2, 'aa20'), one('dcrail', -78.5, 2.2, 4.7, 180, 10, 'dc'), one('dcrail', -78.5, -2.2, 4.7, 180, 10, 'dc')],
  }, { main: '5" main battery', torp: '21" torpedoes', aa28: '1.1" quads', aa20: '20 mm Oerlikon', dc: 'Depth charges' }),

  pt109: cls({
    id: 'pt109', name: 'PT-109', cls: 'Elco 80-foot', nation: 'USA', era: 'WW2', type: 'PT', year: 1943,
    blurb: 'Plywood, petrol and four torpedoes. Creep in at night with engines muffled, fire, and get out before anyone finds the range.',
    L: 24.4, B: 6.3, T: 1.6, std: 40, full: 56, speed: 41, power: '4,500 hp, 3 Packard petrol engines', crew: 13, range: '520 nm at 20 kts',
    belt: 0, deck: 0, turret: 0, tds: 0, hull: ptHull, citadel: [-9, 1], superstr: [-6, 6.5, 1.5, 3.2], eye: 4, top: 6, turn: 340, accel: 0.75,
    radar: [], searchlights: 1, smoke: true,
    mounts: [
      ...pair('mk8', 3.2, 2.35, 2.05, 9, 24, 'torp').map((m) => ({ ...m, b: 'torp' })), ...pair('mk8', -4.6, 2.45, 1.75, 11, 24, 'torp').map((m) => ({ ...m, b: 'torp' })),
      one('us37', 8.4, 0, 2.15, 0, 60, 'gun'), one('us50t', 2.2, -1.15, 2.9, 20, 150, 'mg'), one('us50t', -3.4, 1.05, 2.6, -160, 150, 'mg'), one('us20', -9.6, 0, 1.4, 180, 135, 'aa20'),
    ],
  }, { torp: '21" torpedoes', gun: '37 mm gun', mg: '.50 cal guns', aa20: '20 mm Oerlikon' }),

  gato: cls({
    id: 'gato', name: 'USS Gato', cls: 'Gato class', nation: 'USA', era: 'WW2', type: 'SS', year: 1943,
    blurb: 'The fleet boat that strangled Japan. Ten tubes, radar and the range to patrol the far side of the Pacific.',
    L: 95.02, B: 8.31, T: 4.65, std: 1526, full: 2410, speed: 20.25, subSpeed: 8.75, power: '5,400 shp diesel-electric / 2,740 shp submerged', crew: 60, range: '11,000 nm at 10 kts',
    belt: 0, deck: 0, turret: 0, tds: 0, hull: gatoHull, citadel: [0, 0], superstr: [2.5, 15.5, 1.8, 8], eye: 9, top: 11, turn: 420, accel: 0.06,
    radar: [{ name: 'SJ surface search', range: 14, h: 10, fc: true }], sonar: { active: 2200, passive: 16000 }, maxDepth: 150, battery: 95 * 1852, searchlights: 0, smoke: false,
    mounts: [
      one('mk14b', 43, 0, -2.5, 0, 45, 'bow'), one('mk14s', -43, 0, -2.2, 180, 45, 'stern'),
      one('us3_50', -2.6, 0, 2.55, 180, 145, 'gun'), one('us20', 14.2, 0, 5.1, 0, 120, 'aa20'), one('us20', 4.6, 0, 5.1, 180, 130, 'aa20'),
    ],
  }, { bow: 'Bow torpedoes', stern: 'Stern torpedoes', gun: '3" deck gun', aa20: '20 mm Oerlikon' }),

  grafspee: cls({
    id: 'grafspee', name: 'Admiral Graf Spee', cls: 'Deutschland class', nation: 'Germany', era: 'WW2', type: 'CA', year: 1939,
    blurb: 'The pocket battleship: 28 cm guns and diesel endurance on a cruiser hull. Outguns what can catch her, outruns most of what can sink her.',
    L: 186, B: 21.65, T: 7.34, std: 11700, full: 16200, speed: 28, power: '54,000 bhp diesel, 2 shafts', crew: 1150, range: '16,300 nm at 18.7 kts',
    air: [['ar196', 1]],
    belt: 80, deck: 45, turret: 140, tds: 0.25, hull: lines(186, 21.65, { d: [[-91, 3.6], [-82, 6], [-70, 7.9], [-55, 9.4], [-40, 10.4], [-15, 10.82], [18, 10.8], [35, 10], [50, 8.4], [64, 6], [76, 3.7], [86, 1.7], [91, 0.7]],
      w: [[-93, 0], [-80, 3.6], [-66, 6.7], [-50, 9.2], [-30, 10.6], [10, 10.7], [28, 9.4], [45, 7], [62, 4], [77, 1.6], [93, 0]], z: [[-93, 5.2], [-54, 4.8], [-54, 6.9], [30, 6.9], [60, 7.1], [93, 8]] }), citadel: [-52, 54], superstr: [-34, 36, 7, 16], eye: 30, top: 40, turn: 700, accel: 0.05,
    radar: [{ name: 'FuMO 22 Seetakt', range: 14, h: 28, fc: false }], sonar: { active: 0, passive: 7000 }, searchlights: 5, smoke: true,
    mounts: [one('de28_52', 45.6, 0, 7.9, 0, 145, 'main'), one('de28_52', -41.6, 0, 7.9, 180, 145, 'main'),
      ...pair('de15s', 29, 8.6, 7, 70, 80, 'sec'), ...pair('de15s', 14, 9.4, 7, 85, 80, 'sec'), ...pair('de15s', -8.6, 9.4, 7, 95, 80, 'sec'), ...pair('de15s', -24, 9, 7, 110, 80, 'sec'),
      ...pair('de105_65', 8.6, 6.8, 9.4, 90, 85, 'flak').map((m) => ({ ...m, b: 'flak' })), one('de105_65', -32, 0, 9.6, 180, 140, 'flak'),
      ...pair('g7a4', -69, 5.4, 5.5, 100, 80, 'torp').map((m) => ({ ...m, stow: 180 })),
      ...pair('de37', 32, 4.2, 9.4, 70, 95, 'aa37'), ...pair('de37', -20.4, 5, 9.4, 110, 90, 'aa37'),
      ...pair('de20', 24, 4.2, 12.2, 80, 90, 'aa20'), ...pair('de20', -4.6, 5.4, 9.4, 90, 90, 'aa20'), one('de20', -58, 0, 5.2, 180, 120, 'aa20.S'), one('de20', 60, 0, 7.4, 0, 120, 'aa20.P')],
  }, { main: '28 cm main battery', sec: '15 cm secondary', flak: '10.5 cm flak', torp: '53 cm torpedoes', aa37: '3.7 cm flak', aa20: '2 cm flak' }),

  hood: cls({
    id: 'hood', name: 'HMS Hood', cls: 'Hood class', nation: 'Britain', era: 'WW2', type: 'BB', year: 1941,
    blurb: 'For twenty years the largest warship afloat. Eight 15-inch guns, long and graceful, and never given the deck armor she needed.',
    L: 262.1, B: 31.7, T: 9.8, std: 42670, full: 48360, speed: 29.5, power: '144,000 shp, 4 shafts', crew: 1418, range: '5,330 nm at 20 kts',
    belt: 305, deck: 76, turret: 381, tds: 0.4, magRisk: 5, hull: lines(262.1, 31.7, { d: [[-127, 5.4], [-116, 8.2], [-100, 11], [-80, 13.4], [-60, 14.9], [-36, 15.6], [0, 15.85], [25, 15.7], [48, 14.6], [68, 12.6], [85, 9.8], [100, 7], [113, 4.4], [123, 2.4], [129, 1]],
      w: [[-131, 0], [-118, 5], [-100, 9.4], [-78, 13], [-55, 15.2], [-30, 15.85], [10, 15.7], [35, 14.4], [58, 11.4], [78, 7.6], [98, 3.9], [115, 1.4], [131, 0]], z: [[-131, 5.3], [-90, 4.8], [-36, 4.7], [-36, 7.1], [20, 7], [60, 7.3], [95, 8.4], [131, 9.9]] }), citadel: [-88, 84], superstr: [-48, 48, 9, 18], eye: 38, top: 48, turn: 1200, accel: 0.04,
    radar: [{ name: 'Type 284 gunnery', range: 18, h: 36, fc: true }], searchlights: 6, smoke: true,
    mounts: [one('uk15_42', 75.4, 0, 8.6, 0, 150, 'main'), one('uk15_42', 61.6, 0, 11.7, 0, 145, 'main'), one('uk15_42', -65, 0, 8.6, 180, 145, 'main'), one('uk15_42', -80.4, 0, 5.6, 180, 150, 'main'),
      ...pair('uk4', 16.4, 12, 9.9, 80, 80, 'sec'), ...pair('uk4', -6.5, 12.2, 9.9, 90, 80, 'sec'), ...pair('uk4', -23.4, 11.8, 9.9, 100, 80, 'sec'), one('uk4', -51.4, 0, 9.9, 180, 140, 'sec.S'),
      ...pair('ukpom', 24.6, 9.6, 12, 85, 85, 'pom'), one('ukpom', -43.6, 0, 12.6, 180, 140, 'pom.P')],
  }, { main: '15" main battery', sec: '4" secondary', pom: 'Pom-poms' }),

  princewales: cls({
    id: 'princewales', name: 'HMS Prince of Wales', cls: 'King George V class', nation: 'Britain', era: 'WW2', type: 'BB', year: 1941,
    blurb: 'New, very well armored and barely worked up. Ten 14-inch guns, two of the turrets quadruple.',
    L: 227.07, B: 31.39, T: 9.93, std: 36727, full: 42076, speed: 28, power: '110,000 shp, 4 shafts', crew: 1422, range: '6,000 nm at 14 kts',
    air: [['walrus', 2]],
    belt: 374, deck: 149, turret: 324, tds: 0.45, hull: lines(227.07, 31.39, { d: [[-110, 4.8], [-100, 8], [-86, 11], [-68, 13.7], [-48, 15.3], [-25, 15.69], [15, 15.69], [32, 14.9], [50, 12.9], [66, 10.2], [80, 7.3], [93, 4.7], [104, 2.6], [111, 1]],
      w: [[-113.5, 0], [-102, 4.6], [-88, 8.8], [-70, 12.6], [-50, 15.1], [-25, 15.69], [8, 15.6], [28, 13.9], [48, 10.4], [66, 6.6], [84, 3.1], [98, 1.1], [113.5, 0]], z: [[-113.5, 6.6], [-60, 6.5], [40, 6.5], [75, 6.8], [113.5, 8.2]] }), citadel: [-66, 60], superstr: [-50, 30, 10, 18], eye: 34, top: 46, turn: 850, accel: 0.045,
    radar: [{ name: 'Type 284 gunnery', range: 20, h: 33, fc: true }], searchlights: 6, smoke: true,
    mounts: [one('uk14_45q', 49.6, 0, 7.4, 0, 143, 'main'), one('uk14_45t', 35.4, 0, 10.7, 0, 140, 'main'), one('uk14_45q', -58.8, 0, 7.4, 180, 143, 'main'),
      ...pair('uk525', 25, 12.2, 6.9, 65, 80, 'sec'), ...pair('uk525', 16, 10.4, 9.5, 75, 80, 'sec'), ...pair('uk525', -26, 10.4, 9.5, 105, 80, 'sec'), ...pair('uk525', -35.4, 12.2, 6.9, 115, 80, 'sec'),
      ...pair('ukpom', 4, 10, 13.2, 85, 80, 'pom'), ...pair('ukpom', -19.4, 7, 12.4, 95, 80, 'pom')],
  }, { main: '14" main battery', sec: '5.25" secondary', pom: 'Pom-poms' }),

  fubuki: cls({
    id: 'fubuki', name: 'Amagiri', cls: 'Fubuki class', nation: 'Japan', era: 'WW2', type: 'DD', year: 1943,
    blurb: 'The Special Type set the pattern for modern destroyers: enclosed twin turrets and nine heavy torpedo tubes with reloads. Trained to fight at night.',
    L: 118.41, B: 10.36, T: 3.2, std: 2090, full: 2389, speed: 34, power: '50,000 shp, 2 shafts', crew: 221, range: '5,000 nm at 14 kts',
    belt: 10, deck: 8, turret: 3, tds: 0, hull: lines(118.41, 10.36, { d: [[-57.4, 2.46], [-53.3, 3.42], [-46.2, 4.3], [-35.5, 4.82], [-23.7, 5.13], [-8.9, 5.18], [5.9, 5.18], [14.8, 5], [23.7, 4.45], [32.6, 3.57], [41.4, 2.54], [48.5, 1.61], [54.5, 0.78], [57.7, 0.28]],
      w: [[-59.2, 0.62], [-53.3, 2.46], [-45, 3.87], [-34.3, 4.82], [-20.7, 5.18], [1.2, 5.13], [11.8, 4.56], [22.5, 3.42], [32.6, 2.23], [42.6, 1.14], [51.5, 0.39], [59.2, 0]], z: [[-59.2, 2.6], [19.6, 2.8], [19.6, 4.9], [40, 5.6], [59.2, 7.2]] }), citadel: [-24, 18], superstr: [-36, 31, 3.6, 8], eye: 21, top: 26, turn: 800, accel: 0.13,
    radar: [], sonar: { active: 1600, passive: 3500 }, searchlights: 2, smoke: true,
    mounts: [one('jp127', 41.4, 0, 6, 0, 148, 'main'), one('jp127', -32.2, 0, 5.9, 180, 142, 'main'), one('jp127', -42, 0, 3, 180, 145, 'main'), one('t90', 10.6, 0, 4.4, 90, 180, 'torp'), one('t90', -11.8, 0, 3.2, 90, 180, 'torp'), one('t90', -21.4, 0, 3.2, 90, 180, 'torp'),
      { ...one('jp25t', 29.8, 0, 7.6, 0, 125, 'aa25'), x: 34.4, z: 5.8 }, ...pair('jp25t', 5.6, 2.2, 6.4, 90, 90, 'aa25').map((m) => ({ ...m, b: 'aa25' })), one('jprail', -56, 1.7, 2.7, 180, 10, 'dc'), one('jprail', -56, -1.7, 2.7, 180, 10, 'dc'), ...pair('jpthrow', -51, 2.4, 2.7, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' })),].map((m) => (m.w === 't90' ? { ...m, stow: m.x > 0 ? 0 : 180 } : m)),
  }, { main: '12.7 cm main battery', torp: '61 cm torpedoes', aa25: '25 mm AA', dc: 'Depth charges' }),

  liberty: cls({
    id: 'liberty', name: 'SS Jeremiah O\'Brien', cls: 'Liberty ship', nation: 'USA', era: 'WW2', type: 'AK', year: 1943,
    blurb: 'Ten thousand tons of cargo at eleven knots, built in weeks. The war at sea was fought over ships like this.',
    L: 134.57, B: 17.34, T: 8.46, std: 7176, full: 14245, speed: 11, power: '2,500 ihp, triple expansion', crew: 80, range: '17,000 nm at 11 kts',
    belt: 0, deck: 0, turret: 0, tds: 0, hull: lines(134.57, 17.34, { d: [[-65.3, 3.87], [-60.6, 5.38], [-52.5, 7.02], [-40.4, 8.06], [-26.9, 8.58], [-10.1, 8.67], [6.7, 8.67], [16.8, 9.37], [26.9, 8.35], [37, 6.7], [47.1, 4.76], [55.2, 3.01], [61.9, 1.46], [65.6, 0.48]],
      w: [[-67.3, 1.04], [-60.6, 3.87], [-51.1, 6.35], [-39, 8.06], [-23.5, 8.67], [1.3, 8.58], [13.5, 9.54], [25.6, 7.15], [37, 4.66], [48.4, 2.38], [58.5, 0.65], [67.3, 0]], z: [[-67.28, 5.2], [-56, 4.6], [-40, 3.5], [38, 3.5], [52, 4.6], [67.28, 6.8]] }), citadel: [-12, 12], superstr: [-9, 9, 7, 13], eye: 16, top: 25, turn: 700, accel: 0.02,
    radar: [], searchlights: 1, smoke: true,
    mounts: [
      one('us5_38o', -60.5, 0, 8.2, 180, 140, 'main'), one('us3_50', 61, 0, 8.2, 0, 140, 'fwd'),
      ...row('us20', [7.4, -7.4], 6.6, 11.6, 'aa20'), ...pair('us20', 52, 4.6, 7.8, 60, 95, 'aa20'), ...pair('us20', -50, 5.6, 7.8, 120, 95, 'aa20'),
    ],
  }, { main: '5" stern gun', fwd: '3" bow gun', aa20: '20 mm Oerlikon' }),

  toamaru: cls({
    id: 'toamaru', name: 'Toa Maru', cls: 'Kawasaki fast tanker', nation: 'Japan', era: 'WW2', type: 'AK', year: 1943,
    blurb: 'A fast fleet oiler carrying the fuel Japan went to war for. Deep, valuable, and she burns.',
    L: 160, B: 19.8, T: 8.8, std: 10051, full: 21000, speed: 18, power: '8,600 shp', crew: 90, range: '15,000 nm at 14 kts',
    belt: 0, deck: 0, turret: 0, tds: 0.1, hull: lines(160, 19.8, { d: [[-77.6, 3.99], [-72, 5.54], [-62.4, 7.72], [-48, 9.21], [-32, 9.8], [-12, 9.9], [8, 9.9], [20, 10.7], [32, 9.54], [44, 7.65], [56, 5.43], [65.6, 3.44], [73.6, 1.66], [78, 0.54]],
      w: [[-80, 1.19], [-72, 3.99], [-60.8, 7.03], [-46.4, 9.21], [-28, 9.9], [1.6, 9.8], [16, 10.45], [30.4, 7.84], [44, 5.11], [57.6, 2.61], [69.6, 0.74], [80, 0]], z: [[-80, 5.6], [-41, 5.2], [-41, 2.7], [62, 2.9], [62, 5.8], [80, 7.2]] }), citadel: [-70, -45], superstr: [8, 24, 8, 14], eye: 16, top: 26, turn: 750, accel: 0.025,
    radar: [], searchlights: 1, smoke: false,
    mounts: [
      one('jp8_40', 71, 0, 9, 0, 140, 'fwd'), one('jp8_40', -73.5, 0, 9, 180, 140, 'main'),
      ...pair('jp25t', 12, 7.4, 11.2, 90, 95, 'aa25').map((m) => ({ ...m, b: 'aa25' })),
    ],
  }, { fwd: '8 cm bow gun', main: '8 cm stern gun', aa25: '25 mm AA' }),
};
