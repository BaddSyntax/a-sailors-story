import { both, build, form, lines, on } from './shape.ts';
import { pair } from './shipdef.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const US = { main: 'Main battery', sec: '5" guns', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon', torp: '21" torpedoes', dc: 'Depth charges', hh: 'Hedgehog' };
const DE = { main: 'Main battery', sec: '15 cm secondary', flak: '10.5 cm flak', aa37: '3.7 cm flak', aa20: '2 cm flak', torp: 'Torpedoes', dc: 'Depth charges' };
const UK = { main: 'Main battery', sec: '6" secondary', ha: '4" guns', pom: 'Pom-poms', aa20: '20 mm Oerlikon', torp: '21" torpedoes', dc: 'Depth charges', hh: 'Hedgehog' };
const JP = { main: 'Main battery', sec: 'Secondary guns', ha: '12.7 cm high-angle', aa25: '25 mm guns', torp: 'Type 93 torpedoes', dc: 'Depth charges' };
/** Several pairs of one weapon: [x, y, height above the deck], training outboard. */
const sides = (w: string, b: string, at: [number, number, number][], arc = 80, lean = 0.6): MountDef[] => at.flatMap(([x, y, up]) => both(w, x, y, up, 90 - Math.max(-35, Math.min(35, x * lean)), arc, b));
const mid = (w: string, x: number, up: number, b: string, stow = 180): MountDef => ({ ...on(w, x, 0, up, 90, 180, b), stow });
const E = 'WW2', search = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
export const FLEET_WW2B: Record<string, ShipClass> = {
  washington: build({
    id: 'washington', name: 'USS Washington', cls: 'North Carolina class', nation: 'USA', era: E, type: 'BB', year: 1944,
    blurb: 'The only American battleship to sink an enemy battleship in single combat: Kirishima, at night, by radar, off Savo Island.',
    L: 222.1, B: 33, T: 10, std: 37484, full: 44377, speed: 28, power: '121,000 shp, 4 shafts', crew: 2339, range: '17,450 nm at 15 kts', air: [['kingfisher', 3]], belt: 305, deck: 140, turret: 406, tds: 0.45,
    hull: lines(222.1, 33, { d: [[-109, 5], [-102, 7.6], [-92, 10.4], [-76, 13.4], [-58, 15.5], [-40, 16.4], [-20, 16.5], [5, 16.5], [20, 15.9], [40, 13.8], [60, 10.8], [78, 7.7], [93, 4.9], [103, 2.9], [108.5, 1.7]],
      w: [[-111, 0], [-100, 5], [-84, 10.6], [-66, 14.8], [-46, 16.4], [0, 16.5], [18, 15], [38, 11.8], [58, 8], [78, 4], [95, 1.4], [111, 0]], z: [[-111, 6.2], [-40, 6.5], [20, 6.6], [50, 7], [80, 8.2], [111, 9.8]] }), citadel: [-74, 66], superstr: [-36, 30, 9.5, 20], eye: 38, top: 47, turn: 620, accel: 0.045, radar: [search('SG surface search', 41, 36), search('Mk 8 fire control', 37, 33, true)], searchlights: 4, smoke: true,
    mounts: [one('us16_45', 51, 0, 7.5, 0, 148, 'main'), one('us16_45', 32, 0, 10.6, 0, 148, 'main'), one('us16_45', -60, 0, 7, 180, 148, 'main'),
      ...[-23.4, -7.2].flatMap((x) => pair('us5_38t', x, 13.6, 7.2, 90, 82, 'sec')), ...[-31, -15.6, 0.8].flatMap((x) => pair('us5_38t', x, 9.4, 9.9, 90, 80, 'sec')),
      ...pair('us40q', -42.2, 12.2, 7, 110, 90, 'aa40'), ...pair('us40q', -41, 6.3, 12.8, 110, 90, 'aa40'), ...pair('us40q', -19.4, 5.6, 14.6, 90, 85, 'aa40'), ...pair('us40q', -0.8, 5.2, 15.4, 90, 85, 'aa40'), ...pair('us40q', 12.6, 9.2, 10.6, 75, 90, 'aa40'), ...pair('us40q', 30.6, 11, 7.2, 65, 90, 'aa40'), ...pair('us40q', -103, 4.6, 6.8, 145, 100, 'aa40'), one('us40q', -54, 0, 11.2, 180, 150, 'aa40.S'),
      ...[-34.8, -32.4, -30].flatMap((x) => pair('us20', x, 14.3, 6.6, 90, 85, 'aa20')), ...[10, 13, 16, 19, 22].flatMap((x) => pair('us20', x, 14.2, 6.7, 85, 85, 'aa20')), ...[-52.6, -50.2, -47.8].flatMap((x) => pair('us20', x, 9.6, 6.6, 100, 85, 'aa20')), ...[72, 76, 80, 84].flatMap((x) => pair('us20', x, 3.2, 8.2, 45, 95, 'aa20'))],
  }, US),
  baltimore: build({
    id: 'baltimore', name: 'USS Baltimore', cls: 'Baltimore class', nation: 'USA', era: E, type: 'CA', year: 1944,
    blurb: 'A heavy cruiser built with no treaty limits: nine 8-inch guns, a dozen 5-inch and a wall of Bofors.',
    L: 205.3, B: 21.6, T: 7.3, std: 14472, full: 17031, speed: 33, power: '120,000 shp, 4 shafts', crew: 2039, range: '10,000 nm at 15 kts', air: [['kingfisher', 2]], belt: 152, deck: 64, turret: 203, tds: 0.15,
    hull: lines(205.3, 21.6, { d: [[-99.6, 4.82], [-92.4, 6.7], [-80.1, 8.75], [-61.6, 10.04], [-41.1, 10.69], [-15.4, 10.8], [10.3, 10.8], [25.7, 10.42], [41.1, 9.29], [56.5, 7.45], [71.9, 5.29], [84.2, 3.35], [94.4, 1.62], [100.1, 0.59]],
      w: [[-102.7, 1.3], [-92.4, 4.82], [-78, 7.91], [-59.5, 10.04], [-35.9, 10.8], [2.1, 10.69], [20.5, 9.5], [39, 7.13], [56.5, 4.64], [73.9, 2.38], [89.3, 0.81], [102.7, 0]], z: [[-102.65, 6.4], [-50, 6.5], [30, 6.7], [65, 7.6], [102.65, 9.6]] }), citadel: [-52, 60], superstr: [-34, 30, 6, 14], eye: 32, top: 40, turn: 800, accel: 0.07, radar: [search('SG surface search', 38, 32), search('Mk 8 fire control', 35, 26, true)], searchlights: 4, smoke: true,
    mounts: [one('us8_55', 56, 0, 7.8, 0, 148, 'main'), one('us8_55', 43, 0, 10.4, 0, 148, 'main'), one('us8_55', -56.4, 0, 7.2, 180, 148, 'main'), one('us5_38t', 29.8, 0, 11.6, 0, 130, 'sec.P'), one('us5_38t', -43, 0, 9.4, 180, 130, 'sec.S'), ...pair('us5_38t', 17, 7.6, 9.3, 80, 82, 'sec'), ...pair('us5_38t', -28.6, 7.6, 9.3, 100, 82, 'sec'),
      ...pair('us40q', 33, 7, 9.6, 60, 90, 'aa40'), ...pair('us40q', 5.4, 7.2, 9.4, 90, 85, 'aa40'), ...pair('us40q', -6.4, 6, 12.4, 90, 85, 'aa40'), ...pair('us40q', -17.8, 7.4, 9.4, 90, 85, 'aa40'), ...pair('us40q', -38, 7.4, 9.2, 110, 85, 'aa40'), one('us40q', 71, 0, 8.4, 0, 130, 'aa40.P'), one('us40q', -98.6, 0, 7, 180, 130, 'aa40.S'),
      ...pair('us20', 25, 9.2, 6.9, 75, 85, 'aa20'), ...pair('us20', 11.4, 9.8, 6.8, 90, 85, 'aa20'), ...pair('us20', 0.4, 9.8, 6.8, 90, 85, 'aa20'), ...pair('us20', -12, 9.8, 6.7, 90, 85, 'aa20'), ...pair('us20', -23, 9.8, 6.7, 90, 85, 'aa20'), ...pair('us20', -64, 7.6, 6.6, 110, 85, 'aa20')],
  }, { ...US, main: '8" main battery' }),
  cleveland: build({
    id: 'cleveland', name: 'USS Cleveland', cls: 'Cleveland class', nation: 'USA', era: E, type: 'CL', year: 1943,
    blurb: 'Twelve 6-inch guns that never seem to stop firing. The most numerous cruiser class ever built.',
    L: 186, B: 20.2, T: 7.5, std: 11744, full: 14131, speed: 32.5, power: '100,000 shp, 4 shafts', crew: 1285, range: '11,000 nm at 15 kts', air: [['kingfisher', 2]], belt: 127, deck: 51, turret: 165, tds: 0.1,
    hull: lines(186, 20.2, { d: [[-90.2, 4.51], [-83.7, 6.26], [-72.5, 8.18], [-55.8, 9.39], [-37.2, 10], [-13.9, 10.1], [9.3, 10.1], [23.2, 9.75], [37.2, 8.69], [51.2, 6.97], [65.1, 4.95], [76.3, 3.13], [85.6, 1.51], [90.7, 0.56]],
      w: [[-93, 1.21], [-83.7, 4.51], [-70.7, 7.4], [-53.9, 9.39], [-32.5, 10.1], [1.9, 10], [18.6, 8.89], [35.3, 6.67], [51.2, 4.34], [67, 2.22], [80.9, 0.76], [93, 0]], z: [[-93, 6.2], [-45, 6.2], [30, 6.4], [60, 7.2], [93, 9]] }), citadel: [-48, 54], superstr: [-28, 28, 6, 13], eye: 30, top: 38, turn: 740, accel: 0.075, radar: [search('SG surface search', 38, 31), search('Mk 8 fire control', 35, 24, true)], searchlights: 4, smoke: true,
    mounts: [one('us6_47', 56.4, 0, 7.4, 0, 148, 'main'), one('us6_47', 44.8, 0, 9.9, 0, 148, 'main'), one('us6_47', -43, 0, 9.6, 180, 148, 'main'), one('us6_47', -54.2, 0, 6.9, 180, 148, 'main'), one('us5_38t', 32.6, 0, 11.4, 0, 130, 'sec.P'), one('us5_38t', -30.8, 0, 11.4, 180, 130, 'sec.S'), ...pair('us5_38t', 19.2, 7.1, 9, 80, 82, 'sec'), ...pair('us5_38t', -16, 7.1, 9, 100, 82, 'sec'),
      ...pair('us40q', -7.2, 6.4, 9.1, 95, 85, 'aa40'), ...pair('us40q', 7.4, 6.4, 9.1, 85, 85, 'aa40'), ...pair('us40t', 25.4, 4.8, 11.6, 70, 85, 'aa40'), ...pair('us40t', -84.6, 5, 6.4, 135, 95, 'aa40'), ...pair('us20', 28.6, 7.6, 6.6, 75, 85, 'aa20'), ...pair('us20', 13, 9.2, 6.5, 90, 85, 'aa20'), ...pair('us20', 0, 9.2, 6.5, 90, 85, 'aa20'), ...pair('us20', -23, 8.8, 6.4, 90, 85, 'aa20'), ...pair('us20', -38, 7.8, 6.4, 100, 85, 'aa20'), ...pair('us20', 66, 5, 7.7, 45, 95, 'aa20')],
  }, { ...US, main: '6" main battery' }),
  sumner: build({
    id: 'sumner', name: 'USS Allen M. Sumner', cls: 'Allen M. Sumner class', nation: 'USA', era: E, type: 'DD', year: 1944,
    blurb: 'Six 5-inch guns in twin mounts, ten torpedoes, twin rudders and Hedgehog. Wetter and heavier than a Fletcher, and turns inside her.',
    L: 114.8, B: 12.5, T: 4.4, std: 2200, full: 3218, speed: 36.5, power: '60,000 shp, 2 shafts', crew: 336, range: '6,000 nm at 15 kts', belt: 19, deck: 13, turret: 6, tds: 0,
    hull: lines(114.8, 12.5, { d: [[-55.7, 2.79], [-51.7, 3.88], [-44.8, 5.06], [-34.4, 5.81], [-23, 6.19], [-8.6, 6.25], [5.7, 6.25], [14.3, 6.15], [23, 5.48], [31.6, 4.4], [40.2, 3.12], [47.1, 1.98], [52.8, 0.96], [56, 0.34]],
      w: [[-57.4, 0.75], [-51.7, 2.79], [-43.6, 4.58], [-33.3, 5.81], [-20.1, 6.25], [1.1, 6.19], [11.5, 5.5], [21.8, 4.12], [31.6, 2.69], [41.3, 1.38], [49.9, 0.47], [57.4, 0]], z: [[-57.4, 3.1], [-10, 3.1], [20, 3.8], [57.4, 6.5]] }), citadel: [-22, 20], superstr: [-34, 30, 4, 8], eye: 22, top: 29, turn: 640, accel: 0.14, radar: [search('SG surface search', 36, 25), search('Mk 12 fire control', 33, 16, true)], sonar: { active: 3000, passive: 4200 }, searchlights: 2, smoke: true,
    mounts: [one('us5_38t', 39, 0, 5.4, 0, 148, 'main'), one('us5_38t', 30.8, 0, 7.3, 0, 145, 'main'), one('us5_38t', -40.4, 0, 3.4, 180, 148, 'main'), { ...one('mk15', 1.4, 0, 6.2, 90, 180, 'torp'), stow: 0 }, { ...one('mk15', -17, 0, 6.2, 90, 180, 'torp'), stow: 180 }, ...pair('us40q', -27.6, 3, 6.7, 125, 90, 'aa40').map((m) => ({ ...m, b: 'aa40' })), ...pair('us40t', 11, 4.2, 7.8, 85, 85, 'aa40').map((m) => ({ ...m, b: 'aa40' })),
      ...pair('us20', 25, 4.6, 7.3, 65, 85, 'aa20'), ...pair('us20', 23, 5.2, 4.2, 80, 85, 'aa20'), ...pair('us20', -8, 5.2, 3.2, 90, 85, 'aa20'), ...pair('hedgehog', 27.4, 3.9, 4.4, 0, 10, 'hh').map((m) => ({ ...m, b: 'hh' })), ...pair('dcrail', -54.6, 2.8, 3.2, 180, 10, 'dc').map((m) => ({ ...m, b: 'dc' })), ...[-33.4, -46, -48.6].flatMap((x) => pair('kgun', x, 4.4, 3.2, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' })))],
  }, { ...US, main: '5" main battery' }),
  sanfrancisco: build({
    id: 'sanfrancisco', name: 'USS San Francisco', cls: 'New Orleans class', nation: 'USA', era: E, type: 'CA', year: 1942,
    blurb: 'Fought the battleship Hiei at ranges where the shells flew flat, lost her admiral and most of her bridge, and came home.',
    L: 179.3, B: 18.8, T: 6.9, std: 10136, full: 12463, speed: 32.7, power: '107,000 shp, 4 shafts', crew: 868, range: '10,000 nm at 15 kts', air: [['kingfisher', 4]], belt: 127, deck: 57, turret: 203, tds: 0.05,
    hull: lines(179.3, 18.8, { d: [[-87, 3.38], [-80.7, 4.7], [-69.9, 7.05], [-53.8, 8.74], [-35.9, 9.31], [-13.4, 9.4], [9, 9.4], [22.4, 9.07], [35.9, 8.08], [49.3, 6.49], [62.8, 4.61], [73.5, 2.91], [82.5, 1.41], [87.4, 0.52]],
      w: [[-89.7, 1.13], [-80.7, 3.38], [-68.1, 6.46], [-52, 8.74], [-31.4, 9.4], [1.8, 9.31], [17.9, 8.27], [34.1, 6.2], [49.3, 4.04], [64.5, 2.07], [78, 0.7], [89.7, 0]], z: [[-89.65, 4.6], [-6, 4.4], [-6, 6.9], [30, 7], [60, 7.8], [89.65, 9.2]] }), citadel: [-46, 50], superstr: [-36, 30, 5.5, 12], eye: 30, top: 38, turn: 750, accel: 0.075, radar: [search('SC search', 18, 32), search('Mk 3 fire control', 27, 26, true)], searchlights: 4, smoke: true,
    mounts: [one('us8_55', 53.6, 0, 8, 0, 148, 'main'), one('us8_55', 38.6, 0, 10.6, 0, 148, 'main'), one('us8_55', -55, 0, 5.2, 180, 148, 'main'), ...[27, 13.8, 4.8, -4.4].flatMap((x) => pair('us5_25', x, 7.6, 9.6, 90 - x * 0.5, 82, 'sec')),
      ...pair('us11q', 21.6, 5.6, 12.4, 75, 90, 'aa40'), ...pair('us11q', -39, 5.4, 10.8, 110, 90, 'aa40'), ...pair('us20', 34, 6.6, 9.6, 60, 85, 'aa20'), ...pair('us20', 9.4, 6.4, 9.6, 90, 85, 'aa20'), ...pair('us20', 0.4, 6.4, 9.6, 90, 85, 'aa20'), ...pair('us20', -68, 6, 4.5, 110, 85, 'aa20'), ...pair('us20', -72, 5.6, 4.5, 120, 85, 'aa20')],
  }, { ...US, main: '8" main battery', aa40: '1.1" guns' }),
  scharnhorst: build({
    id: 'scharnhorst', name: 'Scharnhorst', cls: 'Scharnhorst class', nation: 'Germany', era: E, type: 'BB', year: 1943,
    blurb: 'Fast, lucky and strongly built, with eleven-inch guns that fire quickly but hit lightly for her size. Her last fight was against Duke of York in the Arctic night.',
    L: 234.9, B: 30, T: 9.9, std: 34841, full: 38900, speed: 31.5, power: '160,000 shp, 3 shafts', crew: 1840, range: '7,100 nm at 19 kts', air: [['ar196', 3]], belt: 350, deck: 95, turret: 360, tds: 0.45,
    hull: lines(234.9, 30, { d: [[-113, 5], [-104, 8.2], [-90, 11.2], [-72, 13.6], [-50, 14.8], [-25, 15], [15, 15], [35, 14.3], [55, 12.4], [72, 9.7], [88, 6.7], [100, 4.3], [110, 2.2], [115, 1]],
      w: [[-117.4, 0], [-104, 4.6], [-88, 9], [-68, 12.8], [-45, 14.8], [-20, 15], [10, 14.9], [30, 13.6], [50, 10.6], [70, 6.6], [88, 3.2], [103, 1], [117.4, 0]], z: [[-117.4, 6.2], [-60, 5.6], [45, 5.6], [75, 6.8], [117.4, 9.4]] }), citadel: [-78, 80], superstr: [-48, 42, 8, 17], eye: 34, top: 46, turn: 900, accel: 0.05, radar: [search('FuMO 27 Seetakt', 22, 34, true)], searchlights: 6, smoke: true,
    mounts: [one('de28_54', 55, 0, 6.6, 0, 145, 'main'), one('de28_54', 40, 0, 9.6, 0, 145, 'main'), one('de28_54', -68, 0, 6.6, 180, 145, 'main'), ...pair('de15_55', 13, 11.8, 6.2, 80, 78, 'sec'), ...pair('de15_55', -39.5, 11.8, 6.2, 105, 78, 'sec'), ...pair('de15s', -0.6, 12.8, 6, 90, 70, 'sec'), ...pair('de15s', -12.4, 12.8, 6, 90, 70, 'sec'),
      ...pair('de105_65', 27, 8.8, 7.9, 80, 80, 'flak'), ...pair('de105_65', -7, 10.6, 7.9, 90, 80, 'flak'), ...pair('de105_65', -20, 10.6, 7.9, 95, 80, 'flak'), one('de105_65', -57.6, 0, 7.9, 180, 140, 'flak.S'),
      ...pair('de37', 30.6, 3.4, 13.6, 65, 85, 'aa37'), ...pair('de37', 2.4, 8, 10.3, 90, 80, 'aa37'), ...pair('de37', -44.6, 4.6, 10.3, 100, 80, 'aa37'), ...pair('de37', -53.4, 4.4, 7.9, 120, 85, 'aa37'), ...pair('de20', 25.4, 4.6, 13.6, 80, 80, 'aa20'), ...pair('de20', 14.6, 5.4, 13.6, 90, 80, 'aa20'), ...pair('de20', -24, 6.2, 12.7, 90, 80, 'aa20'), ...pair('de20', -84, 8.6, 5.8, 120, 85, 'aa20'), ...pair('de20', 76, 7, 6.9, 45, 90, 'aa20'), ...pair('g7a3', -26, 12.4, 6, 90, 60, 'torp')],
  }, { ...DE, main: '28 cm main battery' }),
  prinzeugen: build({
    id: 'prinzeugen', name: 'Prinz Eugen', cls: 'Admiral Hipper class', nation: 'Germany', era: E, type: 'CA', year: 1941,
    blurb: 'Bismarck\'s consort in the Denmark Strait and the first to hit Hood. Beautiful fire control, temperamental machinery, a dozen torpedo tubes.',
    L: 212.5, B: 21.7, T: 7.2, std: 16970, full: 19042, speed: 32.5, power: '133,630 shp, 3 shafts', crew: 1400, range: '6,800 nm at 18 kts', air: [['ar196', 3]], belt: 80, deck: 50, turret: 160, tds: 0.25,
    hull: lines(212.5, 21.7, { d: [[-103, 3.8], [-94, 6], [-80, 8.2], [-62, 10], [-40, 10.8], [15, 10.85], [32, 10.2], [50, 8.6], [68, 6.4], [84, 4], [97, 2], [104, 0.8]],
      w: [[-106.2, 0], [-92, 3.8], [-76, 7], [-55, 9.8], [-32, 10.8], [8, 10.7], [28, 9.3], [48, 6.8], [68, 3.9], [86, 1.7], [106.2, 0]], z: [[-106.2, 6], [-50, 5.8], [40, 5.8], [70, 6.7], [106.2, 9.2]] }), citadel: [-66, 68], superstr: [-42, 44, 6, 14], eye: 32, top: 42, turn: 780, accel: 0.065, radar: [search('FuMO 27 Seetakt', 20, 31, true)], sonar: { active: 0, passive: 9000 }, searchlights: 6, smoke: true,
    mounts: [one('de203_60', 60.6, 0, 6.9, 0, 145, 'main'), one('de203_60', 50.6, 0, 9.6, 0, 145, 'main'), one('de203_60', -50.4, 0, 9.6, 180, 145, 'main'), one('de203_60', -61.4, 0, 6.6, 180, 145, 'main'),
      ...pair('de105_65', 30.4, 7.4, 8.6, 75, 80, 'flak'), ...pair('de105_65', 4, 8.2, 8.6, 90, 80, 'flak'), ...pair('de105_65', -29.6, 7.6, 8.6, 105, 80, 'flak'), ...pair('de37', 38.6, 3.8, 10.8, 70, 85, 'aa37'), ...pair('de37', -12, 6.2, 8.6, 90, 80, 'aa37'), ...pair('de37', -43, 3, 10.9, 115, 85, 'aa37'),
      ...pair('de20', 34, 3.4, 13.4, 75, 80, 'aa20'), ...pair('de20', 15.6, 5.8, 10.8, 90, 80, 'aa20'), ...pair('de20', -33.4, 3.4, 13, 100, 80, 'aa20'), ...pair('de20', -74, 5.6, 5.9, 120, 85, 'aa20'), ...pair('g7a3', 19.6, 9, 6.1, 90, 60, 'torp'), ...pair('g7a3', -22.8, 9, 6.1, 90, 60, 'torp')],
  }, { ...DE, main: '20.3 cm main battery' }),
  z39: build({
    id: 'z39', name: 'Z 39', cls: 'Type 1936A (Mob) destroyer', nation: 'Germany', era: E, type: 'DD', year: 1943,
    blurb: 'A destroyer with cruiser guns. Fifteen-centimetre shells hit hard, but the twin turret buries her bow in any sea.',
    L: 127, B: 12, T: 4.2, std: 2519, full: 3691, speed: 36, power: '70,000 shp, 2 shafts', crew: 332, range: '2,240 nm at 19 kts', belt: 0, deck: 0, turret: 15, tds: 0,
    hull: form({ bow: 0.44, run: 0.32, stern: 0.45, swl: 0.36, z: [3, 3.3, 7], step: [0.72, 3.3] }), citadel: [-26, 22], superstr: [-38, 36, 4, 9], eye: 22, top: 28, turn: 850, accel: 0.13, radar: [search('FuMO 21 Seetakt', 14, 20, true)], sonar: { active: 2400, passive: 4500 }, searchlights: 2, smoke: true,
    mounts: [on('de15_48t', 41, 0, 0.4, 0, 145, 'main'), on('de15_48', -23, 0, 2.6, 0, 150, 'main'), on('de15_48', -33, 0, 2.6, 180, 150, 'main'), on('de15_48', -45, 0, 0.2, 180, 150, 'main'), mid('g7a4', -2, 0.3, 'torp'), mid('g7a4', -15.5, 0.3, 'torp'), ...both('de37', 6, 3.6, 2.4, 90, 85, 'aa37', true), ...both('de20', 26, 3.6, 5, 60, 90, 'aa20', true), ...both('de20', 12, 4.6, 0.2, 90, 85, 'aa20', true), ...both('de20', -28, 3.6, 2.6, 110, 85, 'aa20', true), ...both('dcrail', -60, 2, 0.1, 180, 10, 'dc', true), ...both('kgun', -53, 3.6, 0.1, 90, 10, 'dc', true)],
  }, { ...DE, main: '15 cm guns' }),
  sboat: build({
    id: 'sboat', name: 'S 100', cls: 'S 100 class', role: 'Fast torpedo boat', nation: 'Germany', era: E, type: 'PT', year: 1943,
    blurb: 'Round-bottomed, diesel-driven and at home in a North Sea chop that keeps other boats in harbor. Two tubes and two reloads.',
    L: 34.9, B: 5.3, T: 1.7, std: 100, full: 117, speed: 42, power: '7,500 bhp, 3 diesels', crew: 30, range: '700 nm at 35 kts', belt: 0, deck: 0, turret: 10, tds: 0,
    hull: form({ bow: 0.5, run: 0.2, stern: 0.82, swl: 0.74, z: [1.5, 1.8, 3], full: 2.2 }), citadel: [-12, 4], superstr: [-3, 8, 1.4, 3], eye: 4.5, top: 7, turn: 420, accel: 0.5, radar: [], searchlights: 1, smoke: true,
    mounts: [...both('g7a1', 9.6, 1.45, -0.2, 3, 22, 'torp', true), on('de20', 14.6, 0, 0, 0, 130, 'aa20'), on('de37', -11.4, 0, 0.2, 180, 150, 'aa37'), on('de20', -4.4, 0, 1.3, 180, 130, 'aa20')],
  }, DE),
  warspite: build({
    id: 'warspite', name: 'HMS Warspite', cls: 'Queen Elizabeth class, rebuilt', nation: 'Britain', era: E, type: 'BB', year: 1942,
    blurb: 'The Grand Old Lady. Jutland, Narvik, Matapan, Salerno: she hit Giulio Cesare at 24 kilometres, one of the longest gun hits ever scored on a moving ship.',
    L: 196.8, B: 31.7, T: 9.7, std: 31315, full: 36450, speed: 23.5, power: '80,000 shp, 4 shafts', crew: 1124, range: '7,580 nm at 10 kts', belt: 330, deck: 127, turret: 330, tds: 0.35, magRisk: 1.5,
    hull: lines(196.8, 31.7, { d: [[-95, 4.6], [-84, 8.2], [-70, 11], [-54, 12.9], [-46.5, 13.4], [-30, 13.8], [15, 13.8], [32, 13.2], [50, 11.4], [66, 8.6], [80, 5.4], [90, 2.8], [96, 1.2]],
      w: [[-98.4, 0], [-86, 5.2], [-70, 9.8], [-50, 13.2], [-30, 14], [15, 14], [34, 12.4], [54, 8.8], [72, 4.8], [86, 1.8], [98.4, 0]], z: [[-98.4, 6.1], [-46.5, 5.7], [-46.5, 7.9], [20, 8], [98.4, 9.4]] }), citadel: [-72, 72], superstr: [-38, 38, 8, 17], eye: 34, top: 44, turn: 790, accel: 0.035, radar: [search('Type 271 surface search', 24, 30), search('Type 284 gunnery', 24, 34, true)], searchlights: 6, smoke: true,
    mounts: [one('uk15_42', 54, 0, 8.7, 0, 148, 'main'), one('uk15_42', 38.4, 0, 12.2, 0, 148, 'main'), one('uk15_42', -44.2, 0, 10.6, 180, 148, 'main'), one('uk15_42', -60.4, 0, 6.8, 180, 148, 'main'),
      ...[27, 19.6, 12.2, 4.8].flatMap((x) => pair('uk6_45c', x, 13.1, 5.2, 90 - (x - 6) * 0.9, 60, 'sec')), ...[-15.6, -23.4].flatMap((x) => pair('uk4', x, 10.8, 10.7, 90, 80, 'ha')),
      ...pair('ukpom', 9.6, 6.8, 16.2, 85, 80, 'pom'), ...pair('ukpom', 0.8, 6.8, 16.2, 95, 80, 'pom'), ...pair('us20', 33, 4.4, 14.2, 60, 80, 'aa20'), ...pair('us20', -30, 7.6, 10.7, 95, 80, 'aa20'), ...pair('us20', -34, 6.8, 10.7, 110, 80, 'aa20'), ...pair('us20', -76, 6.6, 6.1, 120, 80, 'aa20')],
  }, { ...UK, main: '15" main battery' }),
  belfast: build({
    id: 'belfast', name: 'HMS Belfast', cls: 'Edinburgh class', nation: 'Britain', era: E, type: 'CL', year: 1943,
    blurb: 'Twelve 6-inch guns and the radar that found Scharnhorst off North Cape. She is still afloat in the Thames.',
    L: 187, B: 20.2, T: 6.9, std: 11553, full: 14900, speed: 32, power: '80,000 shp, 4 shafts', crew: 850, range: '8,660 nm at 13 kts', belt: 114, deck: 76, turret: 102, tds: 0.1,
    hull: form({ bow: 0.43, run: 0.3, stern: 0.3, swl: 0.12, z: [5, 7.6, 9.6], step: [0.35, 5.2] }), citadel: [-52, 58], superstr: [-30, 36, 6, 13], eye: 32, top: 42, turn: 780, accel: 0.07, radar: [search('Type 273 surface search', 30, 30), search('Type 284 gunnery', 26, 28, true)], sonar: { active: 2000, passive: 3000 }, searchlights: 4, smoke: true,
    mounts: [on('uk6_50t', 57, 0, 0.6, 0, 145, 'main'), on('uk6_50t', 45.5, 0, 3.2, 0, 145, 'main'), on('uk6_50t', -37, 0, 1.4, 180, 145, 'main'), on('uk6_50t', -50, 0, 0.8, 180, 145, 'main'), ...sides('uk4', 'ha', [[-2, 7.8, 0.4], [-11, 7.8, 0.4], [-20, 7.6, 0.4]]), ...sides('ukpom', 'pom', [[5.6, 6.8, 2.8]]), ...sides('us20', 'aa20', [[31, 4.4, 8], [25, 6, 5], [-26, 5.4, 2.8], [-62, 5.4, 0.2]]), ...both('ukt3', 10, 8.2, 0.2, 90, 55, 'torp')],
  }, { ...UK, main: '6" main battery' }),
  cossack: build({
    id: 'cossack', name: 'HMS Cossack', cls: 'Tribal class', nation: 'Britain', era: E, type: 'DD', year: 1941,
    blurb: 'Eight 4.7-inch guns and a taste for close quarters. She boarded Altmark with rifle and cutlass, and harried Bismarck through her last night.',
    L: 115, B: 11.1, T: 4, std: 1959, full: 2519, speed: 36.25, power: '44,000 shp, 2 shafts', crew: 219, range: '5,700 nm at 15 kts', belt: 0, deck: 0, turret: 3, tds: 0,
    hull: form({ bow: 0.44, run: 0.32, stern: 0.45, swl: 0.35, z: [2.8, 3.1, 6.8], step: [0.7, 3.1] }), citadel: [-22, 20], superstr: [-34, 34, 3.6, 8], eye: 20, top: 27, turn: 720, accel: 0.14, radar: [search('Type 286 search', 9, 24)], sonar: { active: 2300, passive: 3200 }, searchlights: 1, smoke: true,
    mounts: [on('uk47_45', 41, 0, 0.3, 0, 145, 'main'), on('uk47_45', 33, 0, 2.7, 0, 145, 'main'), on('uk47_45', -29, 0, 2.6, 180, 145, 'main'), on('uk47_45', -38, 0, 0.3, 180, 145, 'main'), mid('ukt4', -12.5, 0.3, 'torp'), on('ukpom4', -20.5, 0, 2.6, 180, 140, 'pom'), ...both('us20', 21, 3.6, 4, 70, 90, 'aa20', true), ...both('us20', 5, 4.4, 0.2, 90, 85, 'aa20', true), on('dcrail', -54.6, 0, 0.1, 180, 10, 'dc'), ...both('kgun', -46, 3.8, 0.1, 90, 10, 'dc', true)],
  }, { ...UK, main: '4.7" guns' }),
  bluebell: build({
    id: 'bluebell', name: 'HMS Bluebell', cls: 'Flower class', role: 'Corvette', nation: 'Britain', era: E, type: 'DD', year: 1942,
    blurb: 'A whale-catcher in uniform. Sixteen knots, one gun, and enough depth charges to keep a U-boat down until the convoy has gone. Rolls on wet grass.',
    L: 62.5, B: 10.1, T: 4.4, std: 925, full: 1170, speed: 16.5, power: '2,750 ihp triple expansion, 1 shaft', crew: 85, range: '3,500 nm at 12 kts', belt: 0, deck: 0, turret: 0, tds: 0,
    hull: form({ bow: 0.42, run: 0.3, stern: 0.35, swl: 0.2, z: [2.9, 2.8, 6], step: [0.62, 2.7], full: 2.5 }), citadel: [-8, 8], superstr: [-14, 14, 3, 7], eye: 12, top: 18, turn: 230, accel: 0.07, radar: [search('Type 271 surface search', 9, 13)], sonar: { active: 2300, passive: 3000 }, searchlights: 1, smoke: true,
    mounts: [on('uk4_45s', 16.5, 0, 2, 0, 140, 'main'), on('ukpom1', -11.5, 0, 3, 180, 140, 'pom'), ...both('us20', 7, 3.4, 5, 80, 90, 'aa20', true), on('hedgehog', 12, -2.6, 0.6, 0, 10, 'hh'), ...both('dcrail', -28.5, 1.3, 0.1, 180, 10, 'dc', true), ...both('kgun', -17, 3.9, 0.1, 90, 10, 'dc', true), ...both('kgun', -20.5, 3.6, 0.1, 90, 10, 'dc', true)],
  }, { ...UK, main: '4" gun', pom: '2 pdr' }),
  nagato: build({
    id: 'nagato', name: 'Nagato', cls: 'Nagato class', nation: 'Japan', era: E, type: 'BB', year: 1944,
    blurb: 'Yamamoto\'s flagship at Pearl Harbor and the first battleship with 16-inch guns. Tall pagoda mast, heavy deck, slow turning.',
    L: 224.9, B: 34.6, T: 9.5, std: 39130, full: 43580, speed: 25, power: '82,300 shp, 4 shafts', crew: 1368, range: '8,650 nm at 16 kts', belt: 305, deck: 130, turret: 460, tds: 0.35,
    hull: form({ bow: 0.42, run: 0.3, stern: 0.24, swl: 0.12, z: [6, 8.2, 9.6], step: [0.3, 6.2], full: 2.3 }), citadel: [-82, 82], superstr: [-38, 44, 8, 18], eye: 38, top: 48, turn: 900, accel: 0.034, radar: [search('Type 22 surface search', 28, 36)], searchlights: 8, smoke: true,
    mounts: [on('jp41_45', 73, 0, 0.7, 0, 148, 'main'), on('jp41_45', 58, 0, 3.9, 0, 148, 'main'), on('jp41_45', -53, 0, 2.9, 180, 148, 'main'), on('jp41_45', -69, 0, 0.7, 180, 148, 'main'), ...sides('jp14_50c', 'sec', [[44, 14.6, -2.5], [36, 15.4, -2.5], [28, 15.8, -2.5], [20, 15.8, -2.5], [12, 15.8, -2.5], [4, 15.8, -2.5], [-4, 15.8, -2.5], [-12, 15.8, -2.5]], 60, 1), ...sides('jp127hl', 'ha', [[14, 9, 5.4], [-22, 9, 5.4]]), ...sides('jp25tr', 'aa25', [[34, 7.4, 8.4], [5, 8.4, 5.4], [-6, 8.4, 5.4], [-34, 8, 2.8], [-40, 9.6, 0.2], [80, 7, 0.2], [-86, 6.6, 0.2]])],
  }, { ...JP, main: '41 cm main battery' }),
  kirishima: build({
    id: 'kirishima', name: 'Kirishima', cls: 'Kongo class', nation: 'Japan', era: E, type: 'BB', year: 1942,
    blurb: 'A battlecruiser of 1915, twice rebuilt into a 30-knot battleship. Quick enough to run with the carriers, too thin to trade with a modern battleship.',
    L: 222, B: 31, T: 9.7, std: 31980, full: 36600, speed: 30.5, power: '136,000 shp, 4 shafts', crew: 1360, range: '10,000 nm at 18 kts', belt: 203, deck: 95, turret: 254, tds: 0.25, magRisk: 2,
    hull: form({ bow: 0.44, run: 0.32, stern: 0.22, swl: 0.1, z: [6, 8, 9.6], step: [0.27, 6.2], full: 2.2 }), citadel: [-78, 82], superstr: [-28, 48, 7, 17], eye: 36, top: 46, turn: 950, accel: 0.045, radar: [], searchlights: 8, smoke: true,
    mounts: [on('jp36_45', 73, 0, 0.7, 0, 148, 'main'), on('jp36_45', 59, 0, 3.8, 0, 148, 'main'), on('jp36_45', -37, 0, 1, 180, 145, 'main'), on('jp36_45', -66, 0, 0.7, 180, 148, 'main'), ...sides('jp15_50c', 'sec', [[43, 13, -2.5], [35, 13.6, -2.5], [27, 14, -2.5], [19, 14, -2.5], [11, 14, -2.5], [3, 14, -2.5], [-5, 14, -2.5]], 60, 1), ...sides('jp127hl', 'ha', [[14, 8.4, 5.2], [4, 8.6, 5.2]]), ...sides('jp25t', 'aa25', [[36, 6.6, 8], [22, 7.8, 5.2], [-4, 8, 5.2], [-20, 8, 2.8], [-26, 8, 2.8]])],
  }, { ...JP, main: '36 cm main battery' }),
  atago: build({
    id: 'atago', name: 'Atago', cls: 'Takao class', nation: 'Japan', era: E, type: 'CA', year: 1942,
    blurb: 'Ten 8-inch guns, sixteen Long Lance tubes with a reload for each, and a bridge like a block of flats. The most dangerous cruiser afloat after dark.',
    L: 203.8, B: 20.7, T: 6.3, std: 13400, full: 15641, speed: 34.2, power: '133,000 shp, 4 shafts', crew: 835, range: '8,500 nm at 14 kts', belt: 102, deck: 35, turret: 25, tds: 0.2,
    hull: form({ bow: 0.44, run: 0.32, stern: 0.25, swl: 0.12, z: [4.6, 6.8, 9], step: [0.26, 5] }), citadel: [-58, 72], superstr: [-34, 46, 6.5, 15], eye: 34, top: 42, turn: 830, accel: 0.075, radar: [], searchlights: 6, smoke: true,
    mounts: [on('jp20_50', 75, 0, 0.5, 0, 148, 'main'), on('jp20_50', 64.5, 0, 2.9, 0, 148, 'main'), on('jp20_50', 53.5, 0, 0.6, 180, 60, 'main'), on('jp20_50', -48, 0, 2.7, 180, 145, 'main'), on('jp20_50', -60, 0, 0.8, 180, 148, 'main'), ...sides('jp127hl', 'ha', [[21, 7.8, 3.6], [-2, 7.8, 3.6]]), ...both('t93q', -11, 7.6, 0.4, 90, 60, 'torp'), ...both('t93q', -25, 7.4, 0.4, 90, 60, 'torp'), ...sides('jp25t', 'aa25', [[38, 5, 8.6], [28, 6, 6.4], [7, 6.4, 3.6], [-34, 5, 2.6]]), ],
  }, { ...JP, main: '20 cm main battery' }),
  yukikaze: build({
    id: 'yukikaze', name: 'Yukikaze', cls: 'Kagero class', nation: 'Japan', era: E, type: 'DD', year: 1942,
    blurb: 'The luckiest destroyer in the Imperial Navy: more than a dozen major actions and hardly a scratch. Eight Long Lances and a full reload.',
    L: 118.5, B: 10.8, T: 3.8, std: 2033, full: 2490, speed: 35.5, power: '52,000 shp, 2 shafts', crew: 240, range: '5,000 nm at 18 kts', belt: 0, deck: 0, turret: 3, tds: 0,
    hull: form({ bow: 0.44, run: 0.32, stern: 0.42, swl: 0.32, z: [2.9, 3.2, 6.8], step: [0.68, 3.2] }), citadel: [-24, 20], superstr: [-38, 34, 3.4, 8], eye: 20, top: 26, turn: 750, accel: 0.14, radar: [], sonar: { active: 1700, passive: 3000 }, searchlights: 1, smoke: true,
    mounts: [on('jp127', 39, 0, 0.3, 0, 145, 'main'), on('jp127', -33.5, 0, 2.7, 180, 140, 'main'), on('jp127', -43, 0, 0.3, 180, 145, 'main'), mid('t93q', 5.5, 0.4, 'torp'), mid('t93q', -13.5, 0.4, 'torp'), ...both('jp25t', -4.5, 2.4, 2.8, 90, 90, 'aa25', true), on('jp25t', 24.5, 0, 5.2, 0, 90, 'aa25'), ...both('jprail', -57, 1.6, 0.1, 180, 10, 'dc', true), ...both('jpthrow', -52, 3, 0.1, 90, 10, 'dc', true)],
  }, { ...JP, main: '12.7 cm guns' }),
};
