import { both, build, form, on } from './shape.ts';
import type { ShipClass } from './shipdef.ts';

const RN = { main: 'Main battery', sec: 'Secondary guns', torp: 'Torpedoes', gun: 'Guns' };
const W = 'WW1';
const line = (w: string, xs: number[], y: (x: number) => number, up: number, face: (x: number) => number, arc: number, b: string) => xs.flatMap((x) => both(w, x, y(x), up, face(x), arc, b));
export const FLEET_WW1: Record<string, ShipClass> = {
  dreadnought: build({
    id: 'dreadnought', name: 'HMS Dreadnought', cls: 'Dreadnought class', nation: 'Britain', era: W, type: 'BB', year: 1914,
    blurb: 'The ship that made every other battleship obsolete: ten big guns, turbines and 21 knots. By 1914 the newer ships outshoot her.',
    L: 160.6, B: 25, T: 8.1, std: 18120, full: 20730, speed: 21, power: '23,000 shp coal turbines, 4 shafts', crew: 773, range: '6,620 nm at 10 kts', belt: 279, deck: 55, turret: 279, tds: 0.2, magRisk: 2,
    hull: form({ bow: 0.42, run: 0.3, stern: 0.2, swl: 0.1, z: [5, 7.6, 8.8], step: [0.7, 5.3], full: 2.2 }), citadel: [-55, 58], superstr: [-36, 42, 5, 11], eye: 28, top: 38, turn: 415, accel: 0.035, radar: [], searchlights: 12, smoke: true,
    mounts: [on('uk12_45', 48, 0, 0.7, 0, 145, 'main'), ...both('uk12_45', 11, 9, 0.7, 90, 88, 'main', true), on('uk12_45', -20, 0, 0.9, 180, 140, 'main'), on('uk12_45', -46, 0, 0.7, 180, 145, 'main'),
      ...line('uk12pdr', [38, 34, -30, -34], () => 6.6, 2.9, () => 90, 80, 'sec'), ...both('uk12pdr', 58, 4.6, 0.1, 50, 90, 'sec'), ...both('uk12pdr', -62, 4.6, 0.1, 130, 90, 'sec'), ...both('ukt1b', 44, 6, -9, 90, 8, 'torp', true)].map((m) => (m.w === 'ukt1b' ? { ...m, z: -3 } : m)),
  }, RN),
  ironduke: build({
    id: 'ironduke', name: 'HMS Iron Duke', cls: 'Iron Duke class', nation: 'Britain', era: W, type: 'BB', year: 1916,
    blurb: 'Jellicoe\'s flagship at Jutland. Ten 13.5-inch guns on the centerline, all able to fire on either beam.',
    L: 189.8, B: 27.4, T: 9, std: 25000, full: 29560, speed: 21.25, power: '29,000 shp coal turbines, 4 shafts', crew: 1022, range: '7,780 nm at 10 kts', belt: 305, deck: 64, turret: 279, tds: 0.25, magRisk: 2,
    hull: form({ bow: 0.4, run: 0.28, stern: 0.24, swl: 0.12, z: [6, 8, 9.2], step: [0.31, 6.2], full: 2.3 }), citadel: [-70, 74], superstr: [-34, 42, 6, 12], eye: 34, top: 44, turn: 740, accel: 0.032, radar: [], searchlights: 8, smoke: true,
    mounts: [on('uk135_45', 63, 0, 0.7, 0, 145, 'main'), on('uk135_45', 49.5, 0, 3.6, 0, 145, 'main'), on('uk135_45', -11, 0, 0.8, 180, 145, 'main'), on('uk135_45', -46, 0, 2.6, 180, 145, 'main'), on('uk135_45', -60, 0, 0.7, 180, 145, 'main'),
      ...line('uk6_45c', [46, 40, 34, 28, 22], () => 12.4, -2.5, (x) => 90 - (x - 22) * 1.4, 62, 'sec'), ...both('uk6_45', 30, 8, 2.7, 80, 75, 'sec'), ...both('ukt1b', 40, 6, 0, 90, 8, 'torp', true)].map((m) => (m.w === 'ukt1b' ? { ...m, z: -3 } : m)),
  }, RN),
  lion: build({
    id: 'lion', name: 'HMS Lion', cls: 'Lion class', nation: 'Britain', era: W, type: 'BB', year: 1916,
    blurb: 'Beatty\'s flagship, a "splendid cat". Faster than any battleship, with cruiser armor and powder handling that will not forgive a turret hit.',
    L: 213.4, B: 27, T: 8.4, std: 26270, full: 29680, speed: 27, power: '70,000 shp coal turbines, 4 shafts', crew: 997, range: '5,610 nm at 10 kts', belt: 229, deck: 45, turret: 229, tds: 0.2, magRisk: 6,
    hull: form({ bow: 0.44, run: 0.32, stern: 0.22, swl: 0.1, z: [6, 8, 9.4], step: [0.3, 6.2], full: 2.2 }), citadel: [-74, 78], superstr: [-44, 44, 6, 12], eye: 34, top: 45, turn: 1050, accel: 0.04, radar: [], searchlights: 8, smoke: true,
    mounts: [on('uk135_45', 66, 0, 0.7, 0, 145, 'main'), on('uk135_45', 52, 0, 3.6, 0, 145, 'main'), on('uk135_45', -9, 0, 0.8, 180, 140, 'main'), on('uk135_45', -61, 0, 0.7, 180, 145, 'main'),
      ...line('uk4_50', [40, 35, 30], () => 8, 2.8, () => 80, 78, 'sec'), ...line('uk4_50', [-32, -36, -40, -44], () => 6.4, 2.8, () => 100, 78, 'sec'), ...both('ukt1b', 46, 6, 0, 90, 8, 'torp', true)].map((m) => (m.w === 'ukt1b' ? { ...m, z: -3 } : m)),
  }, RN),
  konig: build({
    id: 'konig', name: 'SMS König', cls: 'König class', nation: 'Germany', era: W, type: 'BB', year: 1916,
    blurb: 'Head of the German line at Jutland. Thick armor and fine subdivision make her very hard to sink.',
    L: 175.4, B: 29.5, T: 9.2, std: 25390, full: 28600, speed: 21, power: '43,000 shp coal turbines, 3 shafts', crew: 1136, range: '8,000 nm at 12 kts', belt: 350, deck: 60, turret: 300, tds: 0.45,
    hull: form({ bow: 0.36, run: 0.28, stern: 0.3, swl: 0.16, z: [6, 8, 8.8], step: [0.3, 6.1], full: 2.5 }), citadel: [-68, 70], superstr: [-34, 38, 6, 11], eye: 32, top: 42, turn: 700, accel: 0.032, radar: [], searchlights: 8, smoke: true,
    mounts: [on('de305_50', 58, 0, 0.7, 0, 145, 'main'), on('de305_50', 45.5, 0, 3.5, 0, 145, 'main'), on('de305_50', -3, 0, 0.8, 180, 145, 'main'), on('de305_50', -45, 0, 2.6, 180, 145, 'main'), on('de305_50', -58, 0, 0.7, 180, 145, 'main'),
      ...line('de15_45c', [36, 29, 22, 9, -10, -17, -24], () => 13.5, -2.6, (x) => 90 - x * 0.7, 62, 'sec'), ...both('de88tb', 33, 6.4, 5.6, 80, 85, 'aa'), ...both('det1b', 40, 6, 0, 90, 8, 'torp', true)].map((m) => (m.w === 'det1b' ? { ...m, z: -3 } : m)),
  }, { ...RN, aa: '8.8 cm guns' }),
  seydlitz: build({
    id: 'seydlitz', name: 'SMS Seydlitz', cls: 'Seydlitz class', nation: 'Germany', era: W, type: 'BB', year: 1916,
    blurb: 'Came home from Jutland with thousands of tons of water aboard and her forecastle awash. Nothing in the war took more punishment and floated.',
    L: 200.5, B: 28.5, T: 9.2, std: 24594, full: 28100, speed: 26.5, power: '67,700 shp coal turbines, 4 shafts', crew: 1068, range: '4,200 nm at 14 kts', belt: 300, deck: 60, turret: 250, tds: 0.45,
    hull: form({ bow: 0.4, run: 0.3, stern: 0.28, swl: 0.14, z: [5.8, 8, 10.4], step: [0.35, 6], full: 2.4 }), citadel: [-72, 78], superstr: [-36, 52, 6, 11], eye: 32, top: 42, turn: 900, accel: 0.04, radar: [], searchlights: 8, smoke: true,
    mounts: [on('de28_50', 66, 0, 0.9, 0, 145, 'main'), on('de28_50', 16, -9.2, 0.7, 90, 105, 'main'), on('de28_50', -1, 9.2, 0.7, -90, 105, 'main'), on('de28_50', -46, 0, 2.7, 180, 145, 'main'), on('de28_50', -58.5, 0, 0.7, 180, 145, 'main'),
      ...line('de15_45c', [46, 39, 32, -14, -21, -28], (x) => (x > 40 ? 12.6 : 13.2), -2.6, (x) => 90 - x * 0.7, 62, 'sec'), ...both('de88tb', 40, 6, 5.6, 80, 85, 'aa'), ...both('det1b', 44, 6, 0, 90, 8, 'torp', true)].map((m) => (m.w === 'det1b' ? { ...m, z: -3 } : m)),
  }, { ...RN, aa: '8.8 cm guns' }),
  derfflinger: build({
    id: 'derfflinger', name: 'SMS Derfflinger', cls: 'Derfflinger class', nation: 'Germany', era: W, type: 'BB', year: 1916,
    blurb: 'Called the "Iron Dog" by the British. Fast, flush-decked and handsome, with four superfiring twin 30.5 cm turrets.',
    L: 210.4, B: 29, T: 9.2, std: 26180, full: 30700, speed: 26.5, power: '63,000 shp coal turbines, 4 shafts', crew: 1112, range: '5,600 nm at 14 kts', belt: 300, deck: 60, turret: 270, tds: 0.45,
    hull: form({ bow: 0.42, run: 0.32, stern: 0.26, swl: 0.14, z: [6.6, 7.2, 9.2], full: 2.4 }), citadel: [-78, 80], superstr: [-38, 46, 6, 11], eye: 32, top: 42, turn: 950, accel: 0.04, radar: [], searchlights: 8, smoke: true,
    mounts: [on('de305_50', 69, 0, 0.7, 0, 145, 'main'), on('de305_50', 55, 0, 3.5, 0, 145, 'main'), on('de305_50', -44, 0, 3.5, 180, 145, 'main'), on('de305_50', -70, 0, 0.7, 180, 145, 'main'),
      ...line('de15_45c', [34, 26, 18, 10, 2, -6], () => 11.6, 0.1, (x) => 90 - (x - 14) * 0.8, 62, 'sec'), ...both('de88tb', 40, 6, 5.6, 80, 85, 'aa'), ...both('det1b', 44, 6, 0, 90, 8, 'torp', true)].map((m) => (m.w === 'det1b' ? { ...m, z: -3 } : m)),
  }, { ...RN, aa: '8.8 cm guns' }),
  southampton: build({
    id: 'southampton', name: 'HMS Southampton', cls: 'Chatham class', nation: 'Britain', era: W, type: 'CL', year: 1916,
    blurb: 'Commodore Goodenough\'s light cruiser, first to sight the High Seas Fleet at Jutland. Eight 6-inch guns and a good lookout.',
    L: 139.6, B: 14.9, T: 4.9, std: 5400, full: 6000, speed: 25.5, power: '25,000 shp coal turbines, 4 shafts', crew: 475, range: '4,460 nm at 10 kts', belt: 51, deck: 19, turret: 20, tds: 0.05,
    hull: form({ bow: 0.42, run: 0.3, stern: 0.25, swl: 0.1, z: [4.4, 6.9, 8.2], step: [0.36, 4.5] }), citadel: [-45, 45], superstr: [-34, 40, 3, 8], eye: 26, top: 36, turn: 700, accel: 0.06, radar: [], searchlights: 4, smoke: true,
    mounts: [on('uk6_45', 51, 0, 0.2, 0, 145, 'main'), ...both('uk6_45', 31, 5.7, 0.2, 70, 80, 'main', true), ...both('uk6_45', 2, 6.2, 0.2, 90, 72, 'main', true), ...both('uk6_45', -26, 5.6, 0.2, 110, 80, 'main', true), on('uk6_45', -52, 0, 0.2, 180, 145, 'main'), ...both('ukt1b', 34, 4, 0, 90, 8, 'torp', true)].map((m) => (m.w === 'ukt1b' ? { ...m, z: -2 } : m)),
  }, { ...RN, main: '6" guns' }),
  frankfurt: build({
    id: 'frankfurt', name: 'SMS Frankfurt', cls: 'Wiesbaden class', nation: 'Germany', era: W, type: 'CL', year: 1916,
    blurb: 'Eight 15 cm guns and torpedo tubes. Her sister Wiesbaden drew the fire of the whole Grand Fleet at Jutland and would not go down for hours.',
    L: 145.3, B: 13.9, T: 5.8, std: 5180, full: 6601, speed: 27.5, power: '31,000 shp coal turbines, 2 shafts', crew: 474, range: '4,800 nm at 12 kts', belt: 60, deck: 40, turret: 50, tds: 0.1,
    hull: form({ bow: 0.42, run: 0.3, stern: 0.25, swl: 0.1, z: [4.4, 4.8, 7.8], step: [0.72, 4.6] }), citadel: [-46, 48], superstr: [-36, 42, 3, 8], eye: 26, top: 36, turn: 680, accel: 0.065, radar: [], searchlights: 4, smoke: true,
    mounts: [...both('de15_45', 53, 2.9, 0.2, 40, 110, 'main', true), ...both('de15_45', 27, 5.6, 0.2, 75, 78, 'main', true), ...both('de15_45', -25, 5.4, 0.2, 105, 78, 'main', true), on('de15_45', -46, 0, 2.8, 180, 145, 'main'), on('de15_45', -56, 0, 0.2, 180, 145, 'main'), ...both('de88tb', -36, 3.4, 2.8, 100, 80, 'aa', true), ...both('det1', 8, 5.7, 0.2, 90, 60, 'torp', true)],
  }, { ...RN, main: '15 cm guns', aa: '8.8 cm guns' }),
  onslow: build({
    id: 'onslow', name: 'HMS Onslow', cls: 'Admiralty M class', nation: 'Britain', era: W, type: 'DD', year: 1916,
    blurb: 'Standard destroyer of the Grand Fleet. At Jutland she charged battlecruisers alone, was wrecked, and still fired her last torpedoes.',
    L: 83.3, B: 8.1, T: 2.9, std: 900, full: 1100, speed: 34, power: '25,000 shp steam turbines, 3 shafts', crew: 80, range: '2,100 nm at 15 kts', belt: 0, deck: 0, turret: 0, tds: 0,
    hull: form({ bow: 0.45, run: 0.34, stern: 0.42, swl: 0.3, z: [2.3, 2.6, 5.4], step: [0.68, 2.6], full: 2.1 }), citadel: [-16, 16], superstr: [-14, 26, 2, 5], eye: 12, top: 20, turn: 400, accel: 0.15, radar: [], searchlights: 1, smoke: true,
    mounts: [on('uk4_40', 30.5, 0, 0.1, 0, 145, 'main'), on('uk4_40', 1.8, 0, 1.6, 0, 150, 'main'), on('uk4_40', -33, 0, 0.1, 180, 150, 'main'), { ...on('ukt2', -9.5, 0, 0.3, 90, 180, 'torp'), stow: 180 }, { ...on('ukt2', -18, 0, 0.3, 90, 180, 'torp'), stow: 180 }],
  }, { ...RN, main: '4" guns' }),
  v29: build({
    id: 'v29', name: 'SMS V 29', cls: 'V 25 class torpedo boat', nation: 'Germany', era: W, type: 'DD', year: 1916,
    blurb: 'A torpedo carrier first and a gunboat second: six tubes and three light guns. She displaces barely a thousand tons.',
    L: 78.5, B: 8.3, T: 3.3, std: 812, full: 975, speed: 33.5, power: '23,500 shp steam turbines, 2 shafts', crew: 83, range: '1,080 nm at 20 kts', belt: 0, deck: 0, turret: 0, tds: 0,
    hull: form({ bow: 0.45, run: 0.34, stern: 0.42, swl: 0.3, z: [2.3, 2.5, 5], step: [0.76, 2.5], full: 2.1 }), citadel: [-16, 14], superstr: [-14, 22, 2, 5], eye: 11, top: 18, turn: 390, accel: 0.15, radar: [], searchlights: 1, smoke: true,
    mounts: [on('de88tb', 27, 0, 0.1, 0, 145, 'main'), on('de88tb', -4, 0, 1.6, 180, 150, 'main'), on('de88tb', -32, 0, 0.1, 180, 150, 'main'), ...both('det1', 17.5, 2.6, 0.2, 40, 60, 'torp', true), { ...on('det2', -13, 0, 0.3, 90, 180, 'torp'), stow: 180 }, { ...on('det2', -23, 0, 0.3, 90, 180, 'torp'), stow: 180 }],
  }, { ...RN, main: '8.8 cm guns' }),
};
