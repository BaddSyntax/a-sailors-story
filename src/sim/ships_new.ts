import { PLANES } from './planedefs.ts';
import { both, build, form, lines, on } from './shape.ts';
import { pair } from './shipdef.ts';
import { battery, gun, hullOf } from './ships_ww1.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

/* First and Second World War ships of the second building programme. */
const mid = (w: string, x: number, up: number, b: string, stow = 180): MountDef => ({ ...on(w, x, 0, up, 90, 180, b), stow });
const row = (w: string, xs: number[], y: number, up: number, face: (x: number) => number, arc: number, b: string) => xs.flatMap((x) => both(w, x, y, up, face(x), arc, b));
/** Tubes and torpedoes below the waterline carry no model. */
const under = (m: MountDef, z = -3): MountDef => ({ ...m, z });
const bow = (w: string, x: number, b = 'tube') => under(on(w, x, 0, 0, 0, 45, b)), stern = (w: string, x: number, b = 'stern') => under(on(w, x, 0, 0, 180, 45, b));
const search = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc }), none = { belt: 0, deck: 0, turret: 0, tds: 0 };
const L1 = { main: 'Main battery', sec: 'Secondary guns', aa: 'High-angle guns', torp: 'Torpedoes', tube: 'Bow tubes', stern: 'Stern tubes', gun: 'Deck gun', mine: 'Mines' };
const L2 = { ...L1, sec: '5" guns', ha: '4" guns', pom: 'Pom-poms', aa40: '40 mm Bofors', aa28: '1.1" guns', aa20: '20 mm guns', aa25: '25 mm guns', aa37: '3.7 cm flak', flak: '8.8 cm flak', dc: 'Depth charges', hh: 'Hedgehog', squid: 'Squid', t5: 'Homing torpedoes' };
const W1 = 'WW1', W2 = 'WW2';

const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
export const FLEET_NEW: Record<string, ShipClass> = {
  barham: build({
    id: 'barham', name: 'HMS Barham', cls: 'Queen Elizabeth class', nation: 'Britain', era: W1, type: 'BB', year: 1916,
    blurb: 'Oil fuel, 24 knots and eight 15-inch guns: the fast battleship arrives. Barham led the 5th Battle Squadron through the worst of Jutland.',
    L: 196.8, B: 27.6, T: 9.2, std: 27500, full: 33000, speed: 24, power: '75,000 shp steam turbines, 4 shafts', crew: 1124, range: '5,000 nm at 12 kts', belt: 330, deck: 76, turret: 330, tds: 0.3, magRisk: 1.6,
    hull: hullOf(196.8, 27.6, 'rn', [[-98.4, 6.1], [-46.5, 5.7], [-46.5, 7.7], [20, 7.8], [98.4, 9.2]]), citadel: [-68, 62], superstr: [-38, 31, 6, 15], eye: 34, top: 44, turn: 780, accel: 0.034, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('uk15_42', 54, 8.5, 0, 145), gun('uk15_42', 38.4, 12, 0, 145), gun('uk15_42', -44.2, 10.4, 180, 145), gun('uk15_42', -60.4, 6.6, 180, 145),
      ...battery('uk6_45c', 196.8, 27.6, 'rn', [39, 31.5, 23.5, 14.8, 6.8, -1.4], 5.25, 1.25, (x) => 90 - (x - 6) * 0.9, 62, 'sec'), ...pair('uk12pdr', -8.5, 8, 8, 90, 85, 'aa'), ...both('ukt1b', 66, 6, 0, 90, 8, 'torp', true).map((m) => under(m, -3))],
  }, { ...L1, sec: '6" guns' }),
  bayern: build({
    id: 'bayern', name: 'SMS Bayern', cls: 'Bayern class', nation: 'Germany', era: W1, type: 'BB', year: 1916,
    blurb: 'Germany\'s answer to the 15-inch gun, finished six weeks too late for Jutland. British officers who examined her at Scapa Flow came away worried.',
    L: 180, B: 30, T: 9.4, std: 28530, full: 32200, speed: 22, power: '35,000 shp coal and oil turbines, 3 shafts', crew: 1187, range: '5,000 nm at 12 kts', belt: 350, deck: 60, turret: 350, tds: 0.45,
    hull: hullOf(179.8, 30, 'hsf', [[-90, 4.8], [-35.8, 4.6], [-35.8, 6.9], [30, 7.0], [90, 7.9]]), citadel: [-54, 56], superstr: [-24, 26, 6, 15], eye: 34, top: 44, turn: 650, accel: 0.032, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('de38_45', 47.4, 7.8, 0, 145), gun('de38_45', 33.4, 11.3, 0, 145), gun('de38_45', -30.4, 8.9, 180, 145), gun('de38_45', -45.4, 5.3, 180, 145),
      ...battery('de15_45c', 179.8, 30, 'hsf', [41, 33.5, 25.5, 15, 4.5, -5.5, -16, -26.5], 4.5, 1.25, (x) => 90 - x * 0.8, 62, 'sec'), ...pair('de88tb', 21.5, 6.6, 9.8, 85, 85, 'aa'), ...both('det1b', 62, 6, 0, 90, 8, 'torp', true).map((m) => under(m, -3))],
  }, { ...L1, sec: '15 cm guns' }),
  gneisenau14: build({
    id: 'gneisenau14', name: 'SMS Gneisenau', cls: 'Scharnhorst class (1906)', role: 'Armored cruiser', nation: 'Germany', era: W1, type: 'CA', year: 1914,
    blurb: 'Gunnery champion of the China station. With her sister Scharnhorst she destroyed Cradock\'s squadron off Coronel, and five weeks later met battlecruisers off the Falklands.',
    L: 144.6, B: 21.6, T: 8.4, std: 11616, full: 12985, speed: 23.6, power: '27,700 ihp triple expansion, 3 shafts', crew: 764, range: '4,800 nm at 14 kts', belt: 150, deck: 50, turret: 170, tds: 0.1, magRisk: 1.4,
    hull: hullOf(144.6, 21.6, 'ca', [[-72.3, 5.7], [-37.5, 5.6], [23.5, 5.7], [23.5, 8.1], [72.3, 8.6]]), citadel: [-46, 46], superstr: [-37, 35, 5, 12], eye: 27, top: 38, turn: 620, accel: 0.034, radar: [], searchlights: 6, smoke: true,
    mounts: [gun('de21_40', 39, 9, 0, 132), gun('de21_40', -41.6, 6.0, 180, 130), ...pair('de21_40c', 13.4, 9.5, 5.95, 72, 75, 'mid'), ...pair('de21_40c', -8.4, 9.5, 5.95, 108, 75, 'mid'),
      ...battery('de15_45c', 144.6, 21.6, 'ca', [17.5, 3, -13], 3.1, 1.2, () => 90, 62, 'sec'), ...pair('de88tb', 6.6, 6.4, 8.5, 90, 80, 'aa'), ...pair('de88tb', 0.4, 6.4, 8.5, 90, 80, 'aa'), ...both('det1b', 30, 6, 0, 90, 8, 'torp', true).map((m) => under(m, -3))],
  }, { ...L1, mid: '21 cm casemates', sec: '15 cm guns', aa: '8.8 cm guns' }),
  emden: build({
    id: 'emden', name: 'SMS Emden', cls: 'Dresden class', nation: 'Germany', era: W1, type: 'CL', year: 1914,
    blurb: 'One small cruiser alone in the Indian Ocean. In two months she took 23 merchantmen and raided Madras and Penang, some of it under a dummy fourth funnel.',
    L: 118.3, B: 13.5, T: 5.5, std: 3664, full: 4268, speed: 23.5, power: '13,300 ihp triple expansion, 2 shafts', crew: 361, range: '3,760 nm at 12 kts', belt: 0, deck: 50, turret: 50, tds: 0,
    hull: hullOf(118.3, 13.5, 'cl', [[-59.1, 5.6], [-33, 5.2], [-33, 3.3], [27, 3.3], [27, 5.4], [59.1, 5.9]]), citadel: [-34, 32], superstr: [-26, 35, 3, 7], eye: 22, top: 32, turn: 480, accel: 0.05, radar: [], searchlights: 4, smoke: true,
    mounts: [...both('de105_45', 39, 2.4, 0.3, 15, 125, 'main', true), ...both('de105_45', 22, 5, 0.3, 80, 75, 'main', true), ...both('de105_45', 0.5, 5.6, 0.3, 90, 75, 'main', true), ...both('de105_45', -29, 4.9, 0.3, 100, 75, 'main', true), ...both('de105_45', -44.4, 2.2, 0.3, 165, 125, 'main', true), ...both('det1b', 24, 6, 0, 90, 8, 'torp', true).map((m) => under(m, -2))],
  }, { ...L1, main: '10.5 cm guns' }),
  bremse: build({
    id: 'bremse', name: 'SMS Bremse', cls: 'Brummer class', role: 'Minelaying cruiser', nation: 'Germany', era: W1, type: 'CL', year: 1916,
    blurb: 'Built to look like a British cruiser, sow 400 mines by night and be gone by morning. Her engines had been ordered for a Russian battlecruiser.',
    L: 140.4, B: 13.2, T: 6, std: 4385, full: 5856, speed: 28, power: '33,000 shp steam turbines, 2 shafts', crew: 309, range: '5,800 nm at 12 kts', belt: 40, deck: 15, turret: 0, tds: 0,
    hull: hullOf(140.4, 13.2, 'cl', [[-70.2, 3.9], [-47, 3.7], [24.5, 3.8], [24.5, 6.8], [70.2, 7.6]]), citadel: [-36, 36], superstr: [-47, 38, 3.4, 8], eye: 22, top: 32, turn: 560, accel: 0.06, radar: [], searchlights: 4, smoke: true,
    mounts: [gun('de15_45', 42.6, 7.2, 0), gun('de15_45', 15.4, 6.8, 90, 170), gun('de15_45', -40.6, 6.8, 180, 150), gun('de15_45', -50.4, 4.0, 180, 150), ...both('de88tb', -15, 1.5, 2.9, 90, 85, 'aa', true), ...both('det1', 17.6, 4.7, 0.2, 90, 60, 'torp', true),
      ...both('mineema', -58, 1.5, 0.1, 180, 10, 'mine', true).map((m) => ({ ...m, rounds: 100 }))],
  }, { ...L1, main: '15 cm guns' }),
  u35: build({
    id: 'u35', name: 'U 35', cls: 'Type U 31', nation: 'Germany', era: W1, type: 'SS', year: 1916,
    blurb: 'The most successful submarine there has ever been: 224 ships, nearly all stopped on the surface and sunk with the deck gun after the crew had taken to the boats.',
    L: 64.7, B: 6.32, T: 3.6, std: 685, full: 878, speed: 16.4, subSpeed: 9.7, power: '1,850 hp diesel / 1,200 hp electric', crew: 35, range: '8,790 nm at 8 kts', ...none,
    hull: form({ bow: 0.42, run: 0.44, stern: 0.08, swl: 0.04, z: [1.1, 1.9, 2.9], full: 2 }), citadel: [0, 0], superstr: [-6, 3.2, 1.2, 4.4], eye: 6, top: 9, turn: 300, accel: 0.06, radar: [], sonar: { active: 0, passive: 2500 }, maxDepth: 50, battery: 80 * 1852, searchlights: 0, smoke: false,
    mounts: [bow('g6b', 28), stern('g6s', -28), on('de105s', 7, 0, 0.1, 0, 150, 'gun')],
  }, L1),
  e11: build({
    id: 'e11', name: 'HMS E11', cls: 'E class', nation: 'Britain', era: W1, type: 'SS', year: 1915,
    blurb: 'Nasmith took her under the Dardanelles minefields and spent weeks in the Sea of Marmara, torpedoing a ship at the Constantinople arsenal wharf.',
    L: 55.6, B: 6.9, T: 3.8, std: 667, full: 807, speed: 15, subSpeed: 9, power: '1,600 hp diesel / 840 hp electric', crew: 30, range: '3,000 nm at 10 kts', ...none,
    hull: form({ bow: 0.4, run: 0.42, stern: 0.08, swl: 0.05, z: [1, 1.8, 2.4], full: 2 }), citadel: [0, 0], superstr: [-1.8, 4.7, 1.2, 4.2], eye: 6, top: 9, turn: 280, accel: 0.06, radar: [], sonar: { active: 0, passive: 2300 }, maxDepth: 60, battery: 65 * 1852, searchlights: 0, smoke: false,
    mounts: [bow('uk18b', 24), on('uk12pdr', 8.5, 0, 0.1, 0, 150, 'gun')],
  }, L1),

  southdakota: build({
    id: 'southdakota', name: 'USS South Dakota', cls: 'South Dakota class', nation: 'USA', era: W2, type: 'BB', year: 1942,
    blurb: 'Short, thick and armored against her own guns. A lucky night off Guadalcanal: 26 hits, no power, and still afloat because Washington was behind her.',
    L: 207.3, B: 33, T: 10.7, std: 35412, full: 44519, speed: 27.5, power: '130,000 shp, 4 shafts', crew: 1793, range: '15,000 nm at 15 kts', air: [['kingfisher', 3]], belt: 310, deck: 146, turret: 457, tds: 0.5,
    hull: lines(207.3, 33, { d: [[-102, 5.6], [-96, 8.6], [-86, 11.4], [-70, 14.4], [-50, 16.1], [-30, 16.5], [10, 16.5], [22, 15.9], [40, 13.7], [58, 10.8], [75, 7.8], [88, 5.2], [97, 3.2], [101, 1.9]],
      w: [[-103.6, 0], [-92, 6], [-78, 11], [-60, 15.2], [-40, 16.5], [5, 16.5], [20, 15.2], [40, 11.6], [60, 7.4], [80, 3.4], [92, 1.3], [103.6, 0]], z: [[-103.6, 6.4], [-40, 6.4], [20, 6.5], [50, 6.9], [80, 8.2], [103.6, 9.6]] }), citadel: [-52, 54], superstr: [-30, 28, 9, 18], eye: 36, top: 46, turn: 640, accel: 0.05, radar: [search('SG surface search', 35, 34), search('Mk 3 fire control', 36, 31, true)], searchlights: 4, smoke: true,
    mounts: [one('us16_45', 47, 0, 7.4, 0, 148, 'main'), one('us16_45', 28.6, 0, 10.4, 0, 140, 'main'), one('us16_45', -47.6, 0, 7.1, 180, 138, 'main'),
      ...[-17, -4].flatMap((x) => pair('us5_38t', x, 12.7, 9.5, 90, 82, 'sec')), ...[-23.4, 2.6].flatMap((x) => pair('us5_38t', x, 9, 12.3, 90, 80, 'sec')),
      ...pair('us40q', 13.4, 12.6, 10.2, 75, 90, 'aa40'), ...pair('us40q', -29.4, 5.4, 13.4, 110, 90, 'aa40'), ...pair('us40q', 4.4, 4.7, 18.4, 85, 90, 'aa40'), ...pair('us40q', -33.4, 12.6, 7, 105, 90, 'aa40'), ...pair('us40q', -68, 9.4, 6.9, 150, 100, 'aa40'),
      ...[27.4, 29.6, 32].flatMap((x) => pair('us20', x, 12.2 - (x - 27.4) * 0.62, 6.7, 55, 85, 'aa20')), ...[-13.6, -11.4, -9.2].flatMap((x) => pair('us20', x, 7.8, 15.2, 90, 85, 'aa20')), ...[66, 69].flatMap((x) => pair('us20', x, 5.4, 7.7, 45, 95, 'aa20'))],
  }, L2),
  rodney: build({
    id: 'rodney', name: 'HMS Rodney', cls: 'Nelson class', nation: 'Britain', era: W2, type: 'BB', year: 1941,
    blurb: 'All nine 16-inch guns ahead of the bridge, a treaty compromise nicknamed the Cherry Tree class because it was cut down by Washington. She wrecked Bismarck in half an hour.',
    L: 216.5, B: 32.3, T: 9.6, std: 33730, full: 41250, speed: 23, power: '45,000 shp, 2 shafts', crew: 1361, range: '7,000 nm at 16 kts', air: [['walrus', 1]], belt: 356, deck: 159, turret: 406, tds: 0.45,
    hull: lines(216.5, 32.3, { d: [[-106, 4.6], [-98, 7.6], [-86, 10.8], [-70, 13.6], [-52, 15.4], [-30, 16.15], [15, 16.15], [35, 15.4], [52, 13.4], [68, 10.6], [82, 7.6], [94, 4.6], [103, 2.2], [107, 0.9]],
      w: [[-108.2, 0], [-98, 4.8], [-84, 9.2], [-66, 13.2], [-48, 15.6], [-25, 16.15], [10, 16], [30, 14.4], [50, 11], [68, 7], [84, 3.4], [97, 1.1], [108.2, 0]], z: [[-108.2, 7], [-60, 6.8], [30, 6.8], [70, 7.6], [108.2, 9.2]] }), citadel: [-52, 76], superstr: [-50, 8, 8, 20], eye: 37, top: 48, turn: 600, accel: 0.034, radar: [search('Type 271 surface search', 22, 32), search('Type 284 fire control', 22, 34, true)], searchlights: 4, smoke: true,
    mounts: [one('uk16_45', 41, 0, 7.6, 0, 148, 'main'), one('uk16_45', 21.6, 0, 11, 0, 145, 'main'), one('uk16_45', -2.6, 0, 7.6, 0, 120, 'main'),
      ...pair('uk6_50w', -57.4, 12.2, 7.6, 75, 75, 'sec'), ...pair('uk6_50w', -67, 11, 10.4, 90, 75, 'sec'), ...pair('uk6_50w', -77, 10, 7.6, 105, 75, 'sec'), ...pair('uk4_45s', -41, 9.6, 9.9, 90, 85, 'ha'), ...pair('uk4_45s', -49.4, 9.4, 9.9, 90, 85, 'ha'), ...pair('uk4_45s', -92.6, 5.4, 7.1, 100, 85, 'ha'),
      ...pair('ukpom', -36.6, 7.4, 13.2, 85, 90, 'pom'), one('ukpom', -84.4, 0, 9.8, 180, 140, 'pom.C'), ...pair('us20', -14.4, 7.8, 9.8, 80, 85, 'aa20'), ...pair('us20', -87.6, 5.6, 7.1, 120, 85, 'aa20'), ...both('ukt1b', 80, 5, 0, 90, 8, 'torp', true).map((m) => under(m))],
  }, { ...L2, sec: '6" guns', ha: '4.7" high-angle' }),
  brooklyn: build({
    id: 'brooklyn', name: 'USS Brooklyn', cls: 'Brooklyn class', nation: 'USA', era: W2, type: 'CL', year: 1942,
    blurb: 'Fifteen 6-inch guns, ten rounds a minute each. A Japanese captain who met her sister in the dark asked prisoners about the "six-inch machine gun".',
    L: 185.4, B: 18.8, T: 6.9, std: 9767, full: 12207, speed: 32.5, power: '100,000 shp, 4 shafts', crew: 868, range: '10,000 nm at 15 kts', air: [['kingfisher', 3]], belt: 127, deck: 51, turret: 165, tds: 0.1,
    hull: lines(185.4, 18.8, { d: [[-89.9, 4.2], [-83.4, 5.83], [-72.3, 7.61], [-55.6, 8.74], [-37.1, 9.31], [-13.9, 9.4], [9.3, 9.4], [23.2, 9.07], [37.1, 8.08], [51, 6.49], [64.9, 4.61], [76, 2.91], [85.3, 1.41], [90.4, 0.52]],
      w: [[-92.7, 1.13], [-83.4, 4.2], [-70.5, 6.89], [-53.8, 8.74], [-32.4, 9.4], [1.9, 9.31], [18.5, 8.27], [35.2, 6.2], [51, 4.04], [66.7, 2.07], [80.6, 0.7], [92.7, 0]], z: [[-92.7, 7], [20, 7.1], [60, 7.9], [92.7, 9.6]] }), citadel: [-46, 50], superstr: [-30, 30, 6, 13], eye: 28, top: 38, turn: 620, accel: 0.08, radar: [search('SG surface search', 30, 30), search('Mk 3 fire control', 30, 24, true)], searchlights: 4, smoke: true,
    mounts: [one('us6_47', 56.4, 0, 8, 0, 148, 'main'), one('us6_47', 45.2, 0, 11.2, 0, 145, 'main'), one('us6_47', 35.4, 0, 7.5, 180, 60, 'main'), one('us6_47', -43, 0, 10.9, 180, 145, 'main'), one('us6_47', -54, 0, 7.6, 180, 148, 'main'), ...[17.8, 6.2, -3.6, -12.4].flatMap((x) => pair('us5_25', x, 7.4, 9.8, 90 - x * 0.5, 85, 'sec')),
      ...pair('us11q', 20.6, 4.4, 14.9, 70, 90, 'aa28'), ...pair('us11q', -27.6, 4.2, 12.4, 110, 90, 'aa28'), ...pair('us20', 25.6, 7.4, 7.3, 60, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('us20', -36, 7.2, 7.2, 120, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' }))],
  }, L2),
  buckley: build({
    id: 'buckley', name: 'USS Buckley', cls: 'Buckley class', role: 'Destroyer escort', nation: 'USA', era: W2, type: 'DD', year: 1944,
    blurb: 'A submarine killer turned out by the hundred. Buckley rammed U 66 by moonlight in May 1944 and her crew fought off boarders with coffee mugs.',
    L: 93.3, B: 11.3, T: 3.4, std: 1422, full: 1740, speed: 23.5, power: '12,000 shp turbo-electric steam, 2 shafts', crew: 213, range: '4,940 nm at 12 kts', ...none,
    hull: lines(93.3, 11.3, { d: [[-45.3, 2.85], [-42, 3.96], [-36.4, 4.8], [-28, 5.25], [-18.7, 5.59], [-7, 5.65], [4.7, 5.65], [11.7, 5.45], [18.7, 4.86], [25.7, 3.9], [32.7, 2.77], [38.3, 1.75], [42.9, 0.85], [45.5, 0.31]],
      w: [[-46.6, 0.68], [-42, 2.85], [-35.5, 4.31], [-27.1, 5.25], [-16.3, 5.65], [0.9, 5.59], [9.3, 4.97], [17.7, 3.73], [25.7, 2.43], [33.6, 1.24], [40.6, 0.42], [46.6, 0]], z: [[-46.65, 2.8], [-10, 2.7], [15, 3.4], [46.65, 6]] }), citadel: [-20, 18], superstr: [-24, 24, 3.4, 8], eye: 17, top: 27, turn: 330, accel: 0.12, radar: [search('SL surface search', 22, 25), search('SA air search', 20, 25)], sonar: { active: 3000, passive: 3500 }, searchlights: 2, smoke: true,
    mounts: [one('us3_50', 34, 0, 5, 0, 145, 'main'), one('us3_50', 27.2, 0, 7, 0, 145, 'main'), one('us3_50', -28.6, 0, 3, 180, 150, 'main'), one('hedgehog', 30.8, 0, 4.7, 0, 10, 'hh'), { ...one('mk15t', -7.4, 0, 5.8, 90, 180, 'torp'), stow: 180 }, one('us11q', -19.6, 0, 5.9, 180, 140, 'aa28'), ...pair('us20', 23.4, 3.6, 6.4, 60, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('us20', 18, 4.2, 6.4, 80, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('us20', -1.8, 3.9, 5.7, 90, 85, 'aa20').map((m) => ({ ...m, b: 'aa20' })),
      ...pair('dcrail', -43.6, 2, 2.9, 180, 10, 'dc').map((m) => ({ ...m, b: 'dc' })), ...[-24.6, -31, -34.4].flatMap((x) => pair('kgun', x, 3.8, 2.8, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' })))],
  }, { ...L2, main: '3" guns' }),
  lochfada: build({
    id: 'lochfada', name: 'HMS Loch Fada', cls: 'Loch class', role: 'Frigate', nation: 'Britain', era: W2, type: 'DD', year: 1944,
    blurb: 'Welded in sections like a merchantman and built round two Squid mortars that throw six bombs ahead of the ship, set by the sonar itself.',
    L: 93.7, B: 11.7, T: 3.8, std: 1435, full: 2260, speed: 20, power: '5,500 ihp triple expansion, 2 shafts', crew: 114, range: '9,500 nm at 12 kts', ...none,
    hull: lines(93.7, 11.7, { d: [[-45.4, 2.86], [-42.2, 3.98], [-36.5, 4.91], [-28.1, 5.44], [-18.7, 5.79], [-7, 5.85], [4.7, 5.85], [11.7, 5.65], [18.7, 5.03], [25.8, 4.04], [32.8, 2.87], [38.4, 1.81], [43.1, 0.88], [45.7, 0.32]],
      w: [[-46.9, 0.7], [-42.2, 2.86], [-35.6, 4.42], [-27.2, 5.44], [-16.4, 5.85], [0.9, 5.79], [9.4, 5.15], [17.8, 3.86], [25.8, 2.52], [33.7, 1.29], [40.8, 0.44], [46.9, 0]], z: [[-46.85, 2.7], [-18, 2.7], [-18, 4.4], [20, 4.7], [46.85, 6.3]] }), citadel: [-18, 18], superstr: [-20, 22, 3.6, 8], eye: 17, top: 28, turn: 330, accel: 0.09, radar: [search('Type 277 search', 28, 25)], sonar: { active: 3200, passive: 3200 }, searchlights: 1, smoke: true,
    mounts: [one('uk4_45s', 31, 0, 7.2, 0, 145, 'main'), ...pair('squid', 22.6, 1.7, 7.9, 0, 60, 'squid').map((m) => ({ ...m, b: 'squid' })), one('ukpom4', -25, 0, 5.6, 180, 140, 'pom'), ...pair('us20', 15.4, 3.6, 4.9, 60, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('us20', -12.6, 2.5, 7, 100, 85, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('dcrail', -43.6, 1.7, 2.8, 180, 10, 'dc').map((m) => ({ ...m, b: 'dc' })), ...pair('kgun', -34, 3.6, 2.7, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' }))],
  }, { ...L2, main: '4" gun' }),
  abdiel: build({
    id: 'abdiel', name: 'HMS Abdiel', cls: 'Abdiel class', role: 'Fast minelayer', nation: 'Britain', era: W2, type: 'CL', year: 1941,
    blurb: 'Near enough forty knots with 156 mines on an enclosed deck. When there was nothing to mine she ran ammunition and chocolate to Malta.',
    L: 127.4, B: 12.2, T: 4.5, std: 2650, full: 4000, speed: 39.75, power: '72,000 shp, 2 shafts', crew: 242, range: '5,500 nm at 15 kts', ...none, deck: 6, turret: 6,
    hull: lines(127.4, 12.2, { d: [[-61.8, 3.07], [-57.3, 4.27], [-49.7, 5.18], [-38.2, 5.67], [-25.5, 6.04], [-9.6, 6.1], [6.4, 6.1], [15.9, 5.89], [25.5, 5.25], [35, 4.21], [44.6, 2.99], [52.2, 1.89], [58.6, 0.91], [62.1, 0.34]],
      w: [[-63.7, 0.73], [-57.3, 3.07], [-48.4, 4.65], [-36.9, 5.67], [-22.3, 6.1], [1.3, 6.04], [12.7, 5.37], [24.2, 4.03], [35, 2.62], [45.9, 1.34], [55.4, 0.46], [63.7, 0]], z: [[-63.7, 5.1], [0, 5.1], [30, 5.4], [63.7, 6.7]] }), citadel: [-26, 26], superstr: [-26, 34, 3.8, 9], eye: 22, top: 31, turn: 700, accel: 0.15, radar: [search('Type 286 search', 12, 27), search('Type 285 fire control', 14, 17, true)], sonar: { active: 2300, passive: 3000 }, searchlights: 2, smoke: true,
    mounts: [one('uk4', 45.6, 0, 6.2, 0, 145, 'main'), one('uk4', 37.4, 0, 8.4, 0, 145, 'main'), one('uk4', -44.6, 0, 5.4, 180, 145, 'main'), one('ukpom4', -23.6, 0, 8.5, 180, 140, 'pom'), ...pair('us20', 29, 4.3, 5.6, 70, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('us20', -7, 4.4, 5.3, 90, 85, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('minexvii', -59.4, 2.2, 3.1, 180, 10, 'mine').map((m) => ({ ...m, b: 'mine' }))],
  }, { ...L2, main: '4" guns' }),
  algerine: build({
    id: 'algerine', name: 'HMS Algerine', cls: 'Algerine class', role: 'Fleet minesweeper', nation: 'Britain', era: W2, type: 'DD', year: 1942,
    blurb: 'Goes first so that nobody else has to. Wire sweeps cut moored mines loose; the electric tail and the hammer box set off the clever ones.',
    L: 68.6, B: 10.8, T: 2.9, std: 1010, full: 1300, speed: 16.5, power: '2,000 shp steam, 2 shafts', crew: 107, range: '5,000 nm at 10 kts', ...none,
    hull: lines(68.6, 10.8, { d: [[-33.3, 2.8], [-30.9, 3.89], [-26.8, 4.64], [-20.6, 5.02], [-13.7, 5.35], [-5.1, 5.4], [3.4, 5.4], [8.6, 5.21], [13.7, 4.64], [18.9, 3.73], [24, 2.65], [28.1, 1.67], [31.6, 0.81], [33.4, 0.3]],
      w: [[-34.3, 0.65], [-30.9, 2.8], [-26.1, 4.16], [-19.9, 5.02], [-12, 5.4], [0.7, 5.35], [6.9, 4.75], [13, 3.56], [18.9, 2.32], [24.7, 1.19], [29.8, 0.41], [34.3, 0]], z: [[-34.3, 2.7], [3.6, 2.8], [3.6, 4.2], [20, 4.8], [34.3, 6]] }), citadel: [-14, 12], superstr: [-14, 18, 3.2, 7], eye: 15, top: 23, turn: 260, accel: 0.09, radar: [search('Type 271 search', 18, 15)], sonar: { active: 2300, passive: 2600 }, sweep: { w: 260, max: 12, kinds: ['contact', 'influence'] }, searchlights: 1, smoke: true,
    mounts: [one('uk4_45s', 23, 0, 5.2, 0, 145, 'main'), ...pair('us20', 12.6, 3.4, 4.6, 70, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('us20', -11, 3.2, 5.7, 110, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...pair('kgun', -16.6, 3.8, 2.8, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' })), ...pair('dcrail', -31, 3, 2.8, 180, 10, 'dc').map((m) => ({ ...m, b: 'dc' }))],
  }, { ...L2, main: '4" gun' }),
  upholder: build({
    id: 'upholder', name: 'HMS Upholder', cls: 'U class', nation: 'Britain', era: W2, type: 'SS', year: 1941,
    blurb: 'Small, slow and built for training. From Malta, Wanklyn used her to sink two troop liners in one attack, steering by eye because the gyro had failed.',
    L: 58.2, B: 4.9, T: 4.6, std: 630, full: 732, speed: 11.25, subSpeed: 9, power: '615 hp diesel-electric', crew: 33, range: '4,500 nm at 11 kts', ...none,
    hull: form({ bow: 0.4, run: 0.42, stern: 0.1, swl: 0.06, z: [1.2, 1.9, 3], full: 2 }), citadel: [0, 0], superstr: [-6.4, -0.8, 1.2, 5], eye: 6, top: 9, turn: 260, accel: 0.06, radar: [], sonar: { active: 1500, passive: 9000 }, maxDepth: 60, battery: 115 * 1852, searchlights: 0, smoke: false,
    mounts: [bow('mk8u', 25), on('uk12pdr', 2.4, 0, 0.1, 0, 150, 'gun')],
  }, L2),
  konigsberg: build({
    id: 'konigsberg', name: 'Köln', cls: 'Königsberg class', nation: 'Germany', era: W2, type: 'CL', year: 1940,
    blurb: 'Nine guns, the after six in turrets set off the centerline to either side. Light, fast and fragile, and fitted with rails for 120 mines.',
    L: 174, B: 15.3, T: 6.3, std: 6750, full: 8130, speed: 32, power: '68,200 shp, 3 shafts', crew: 850, range: '5,700 nm at 19 kts', air: [['ar196', 2]], belt: 50, deck: 40, turret: 30, tds: 0.05,
    hull: lines(174, 15.3, { d: [[-84, 3], [-76, 4.6], [-62, 6.1], [-44, 7.2], [-20, 7.65], [20, 7.65], [34, 7.1], [48, 5.8], [62, 4], [74, 2.3], [82, 1], [86, 0.4]],
      w: [[-87, 0], [-76, 3], [-60, 5.4], [-40, 7], [-15, 7.65], [12, 7.4], [30, 6.2], [48, 4.1], [64, 2], [76, 0.8], [87, 0]], z: [[-87, 4.8], [-40, 4.5], [20, 4.5], [20, 6.5], [50, 6.7], [87, 8.4]] }), citadel: [-48, 44], superstr: [-26, 40, 4.4, 10], eye: 27, top: 37, turn: 680, accel: 0.09, radar: [], searchlights: 4, smoke: true,
    mounts: [one('de15_60', 56.4, 0, 7.4, 0, 145, 'main'), one('de15_60', -40.4, 1.4, 7.9, 180, 145, 'main'), one('de15_60', -54.2, -1.4, 5.1, 180, 145, 'main'), ...pair('de88_45', -21.4, 3.2, 9.6, 110, 90, 'flak'), ...pair('g7a3', 15.6, 5.8, 4.63, 90, 65, 'torp'), ...pair('g7a3', -1.6, 5.8, 4.63, 90, 65, 'torp'),
      ...pair('de37', 25.6, 4.2, 9, 85, 85, 'aa37'), ...pair('de37', -28, 3.4, 7.3, 110, 90, 'aa37'), ...pair('de20', 49.6, 3.9, 6.9, 60, 90, 'aa20').map((m) => ({ ...m, b: 'aa20' })), ...both('mineemc', -83, 1.6, 0.1, 180, 10, 'mine', true).map((m) => ({ ...m, rounds: 60 }))],
  }, { ...L2, main: '15 cm guns' }),
  typeXXI: build({
    id: 'typeXXI', name: 'U 2511', cls: 'Type XXI', nation: 'Germany', era: W2, type: 'SS', year: 1945,
    blurb: 'The first true submarine: faster below than above, silent at five knots, able to stay down for days. Two war patrols, both too late.',
    L: 76.7, B: 8, T: 6.3, std: 1621, full: 1819, speed: 15.6, subSpeed: 17.2, power: '4,000 hp diesel / 5,000 hp electric', crew: 57, range: '15,500 nm at 10 kts', ...none,
    hull: form({ bow: 0.36, run: 0.5, stern: 0.05, swl: 0.03, z: [0.8, 2, 2.3], full: 2.4 }), citadel: [0, 0], superstr: [-6, 9, 1.4, 6], eye: 7, top: 9, turn: 380, accel: 0.07, radar: [search('FuMO 61 Hohentwiel', 9, 7)], sonar: { active: 4000, passive: 24000 }, maxDepth: 240, battery: 340 * 1852, decoys: 4, searchlights: 0, smoke: false,
    mounts: [bow('lut21', 34), bow('t5', 34, 't5'), under({ ...on('de20', 6.8, 0, 0, 0, 120, 'aa20') }, 6.1), under({ ...on('de20', -4.6, 0, 0, 180, 120, 'aa20') }, 6.1)],
  }, L2),
  akizuki: build({
    id: 'akizuki', name: 'Akizuki', cls: 'Akizuki class', nation: 'Japan', era: W2, type: 'DD', year: 1944,
    blurb: 'Escort for the carriers, with eight long 10 cm guns that outranged everything in her class. The best anti-aircraft ship Japan built, and there were never enough.',
    L: 134.2, B: 11.6, T: 4.2, std: 2701, full: 3700, speed: 33, power: '52,000 shp, 2 shafts', crew: 263, range: '8,300 nm at 18 kts', ...none, turret: 3,
    hull: lines(134.2, 11.6, { d: [[-65.1, 2.59], [-60.4, 3.6], [-52.3, 4.7], [-40.3, 5.39], [-26.8, 5.74], [-10.1, 5.8], [6.7, 5.8], [16.8, 5.6], [26.8, 4.99], [36.9, 4], [47, 2.84], [55, 1.8], [61.7, 0.87], [65.4, 0.32]],
      w: [[-67.1, 0.7], [-60.4, 2.59], [-51, 4.25], [-38.9, 5.39], [-23.5, 5.8], [1.3, 5.74], [13.4, 5.1], [25.5, 3.83], [36.9, 2.49], [48.3, 1.28], [58.4, 0.43], [67.1, 0]], z: [[-67.1, 2.7], [19.4, 2.8], [19.4, 4.6], [45, 5.5], [67.1, 7.3]] }), citadel: [-26, 26], superstr: [-26, 34, 3.4, 9], eye: 21, top: 29, turn: 640, accel: 0.13, radar: [search('Type 13 air search', 14, 25), search('Type 22 surface search', 18, 19, true)], sonar: { active: 2000, passive: 3600 }, searchlights: 1, smoke: true,
    mounts: [one('jp10_65', 43.4, 0, 5.8, 0, 148, 'main'), one('jp10_65', 34.8, 0, 8.3, 0, 145, 'main'), one('jp10_65', -30.8, 0, 5.8, 180, 145, 'main'), one('jp10_65', -39.6, 0, 3, 180, 148, 'main'), { ...one('t93q', -9.4, 0, 3.1, 90, 180, 'torp'), stow: 0 }, ...pair('jp25tr', -2.7, 3.4, 6.3, 80, 90, 'aa25').map((m) => ({ ...m, b: 'aa25' })), ...pair('jp25tr', -23.4, 1.95, 5.8, 100, 90, 'aa25').map((m) => ({ ...m, b: 'aa25' })), ...pair('jprail', -63, 1.7, 2.8, 180, 10, 'dc').map((m) => ({ ...m, b: 'dc' })), ...pair('jpthrow', -57, 2.6, 2.8, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' }))],
  }, { ...L2, main: '10 cm guns' }),
  mogami: build({
    id: 'mogami', name: 'Mogami', cls: 'Mogami class', nation: 'Japan', era: W2, type: 'CA', year: 1942,
    blurb: 'Launched as a light cruiser and quietly re-armed with ten 8-inch guns when the treaties lapsed. Beaten to a wreck at Midway, she came back for more.',
    L: 200.6, B: 20.2, T: 6.2, std: 12200, full: 15057, speed: 35, power: '152,000 shp, 4 shafts', crew: 850, range: '8,000 nm at 14 kts', air: [['pete', 2], ['jake', 1]], belt: 100, deck: 35, turret: 25, tds: 0.15, magRisk: 1.6,
    hull: lines(200.6, 20.2, { d: [[-97.3, 3.05], [-90.3, 4.24], [-78.2, 7.17], [-60.2, 9.39], [-40.1, 10], [-15, 10.1], [10, 10.1], [25.1, 9.75], [40.1, 8.69], [55.2, 6.97], [70.2, 4.95], [82.2, 3.13], [92.3, 1.51], [97.8, 0.56]],
      w: [[-100.3, 1.21], [-90.3, 3.05], [-76.2, 6.64], [-58.2, 9.39], [-35.1, 10.1], [2, 10], [20.1, 8.89], [38.1, 6.67], [55.2, 4.34], [72.2, 2.22], [87.3, 0.76], [100.3, 0]], z: [[-100.3, 4], [-40, 4.4], [10, 4.8], [60, 5.9], [100.3, 8.6]] }), citadel: [-58, 62], superstr: [-40, 38, 5.6, 13], eye: 29, top: 40, turn: 780, accel: 0.1, radar: [], searchlights: 4, smoke: true,
    mounts: [one('jp20_50', 66, 0, 6.6, 0, 148, 'main'), one('jp20_50', 54.4, 0, 8, 0, 100, 'main'), one('jp20_50', 44, 0, 9.9, 0, 145, 'main'), one('jp20_50', -48.6, 0, 8.4, 180, 145, 'main'), one('jp20_50', -59.4, 0, 4.9, 180, 148, 'main'), ...[7.4, -7].flatMap((x) => pair('jp127hl', x, 7.4, 8.9, 90, 80, 'ha')),
      ...pair('t93t', -15, 7.2, 4.69, 95, 60, 'torp'), ...pair('t93t', -31, 7, 4.6, 95, 60, 'torp'), ...pair('jp25t', 30.4, 4, 10.5, 60, 85, 'aa25').map((m) => ({ ...m, b: 'aa25' })), ...pair('jp25t', 14, 3.8, 10.5, 85, 85, 'aa25').map((m) => ({ ...m, b: 'aa25' })), ...pair('jp25t', -15.6, 2, 11.7, 105, 85, 'aa25').map((m) => ({ ...m, b: 'aa25' }))],
  }, { ...L2, ha: '12.7 cm high-angle', torp: 'Type 93 torpedoes' }),
  i19: build({
    id: 'i19', name: 'I-19', cls: 'Type B1', nation: 'Japan', era: W2, type: 'SS', year: 1942,
    blurb: 'Fired the most destructive salvo of the war: six torpedoes on 15 September 1942 that sank the carrier Wasp and hit North Carolina and O\'Brien ten kilometres beyond.',
    L: 108.7, B: 9.3, T: 5.1, std: 2198, full: 3654, speed: 23.5, subSpeed: 8, power: '12,400 hp diesel / 2,000 hp electric', crew: 94, range: '14,000 nm at 16 kts', ...none, ...(PLANES.e14y ? { air: [['e14y', 1]] as [string, number][] } : {}),
    hull: form({ bow: 0.36, run: 0.46, stern: 0.08, swl: 0.05, z: [1.4, 2.4, 3.8], full: 2.2 }), citadel: [0, 0], superstr: [-6, 24, 1.8, 7], eye: 9, top: 12, turn: 480, accel: 0.06, radar: [], sonar: { active: 1500, passive: 12000 }, maxDepth: 100, battery: 96 * 1852, searchlights: 0, smoke: false,
    mounts: [bow('t95', 48), on('jp14_40', -20, 0, 0.6, 180, 150, 'gun'), under({ ...on('jp25t', -6, 0, 0, 180, 130, 'aa25') }, 4.9)],
  }, L2),
};
