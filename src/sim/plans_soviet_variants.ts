import type { Plan } from './shipplan.ts';

/* Later and rebuilt versions of Soviet classes: frigates, corvettes and missile boats. */
const krivak2: Plan = {
  id: 'krivak2', name: 'Rezvyy', cls: 'Krivak class, Project 1135M (Krivak II)', batch: ['krivak', 'Krivak II', 'Two single 100 mm guns aft in place of the twin 76 mm, and a larger housing for the towed sonar.'], nation: 'USSR', type: 'DD', role: 'Frigate', year: 1977, dim: [123.5, 14.2, 4.6], t: [2945, 3305], kts: 32, power: '46,000 shp gas turbines, 2 shafts', crew: 194, range: '5,000 nm at 14 kts',
  blurb: 'The twin 76 mm mounts of the first Krivaks were called too light, so eleven ships got two radar-laid 100 mm guns instead. Bezzavetny of the older batch bumped the cruiser Yorktown in 1988; the newer ones chased submarines in the Baltic and the north.',
  hull: { z: [0, 2.3, 23, 2.3, 24.4, 4.3, 64, 4.6, 82, 5.6, 100, 7], rake: 7, bow: 'raked', stern: 'transom', ports: 1, sd: 0.82, over: 1 },
  parts: [
    ['h', 0.6, 8, 0.36, 2], ['h', 8, 13, 0.56, 2], ['h', 13.4, 20.4, 0.4, 1, { r: 2 }], ['h', 23, 27.6, 0.34, 0.6], ['h', 28.2, 33.6, 0.5, 1.6], ['h', 33.6, 40.6, 0.46, 1.3], ['f', 37, 10.6, 6.6, 5.4, { cap: 'box' }],
    ['h', 41, 48.4, 0.46, 2.6], ['h', 42, 48, 0.32, 2.6], ['h', 45.2, 47.6, 0.18, 2.4], ['g', 'popgroup', 42.9, 0, 0.1], ['g', 'kitescreech', 46.5, 0, 0.3],
    ['h', 50.4, 68, 0.72, 2.9, { ch: 1.2 }], ['h', 51.4, 66.4, 0.62, 2.6, { ch: 1.2 }], ['b', 57, 66.4, 0.62, 'late', 1, { top: 11 }], ['h', 53, 60, 0.4, 1.5],
    ['m', 55.2, 18.4, 'lattice', { at: 18, r: 1.8, yards: [17.6, 3.4] }], ['g', 'headnetc', 55, 0, 19], ['g', 'don2', 57, 0, 15], ['m', 51.6, 27.5, 'pole', { rake: -0.1, yards: [23, 1.6] }],
    ['h', 59.8, 61.6, 0.2, 2.6], ['g', 'eyebowl', 60.6, 0, 0.6], ['g', 'eyebowl', 62.9, 0, 1.7], ['g', 'popgroup', 65.4, 0, 0.5], ['g', 'bellshroud', 56, 0.5, 1.4], ['g', 'bellsquat', 53.2, 0.5, 0.2],
    ['h', 72.6, 78.6, 0.5, 1.2], ['w', 91, 0.8], ['g', 'pk16', 49.4, 0.56, 0.1], ['o', [39.6], 0.84, 7.5, 0.5], ['v', [31], 0.36, 0.35], ['v', [70.6], 0.2, 0.4],
  ],
  guns: [['ru100_59', 17, 0, 0], ['ru100_59', 25.6, 0, 0.1], ['san4', [30.6, 75.4], 0, 0.02], ['ru533t4', 46.6, 0.76, 0.05], ['rbu6000', 70, 0.34, 0.7], ['ssn14l', 82.8, 0, 0.05], ['minekb', 6.5, 0.72]], labels: { mine: 'Mine rails' },
};
const grishaHull = { z: [0, 1.5, 34, 1.2, 50, 1.4, 66, 2.2, 82, 3.4, 90, 3.8, 100, 3.9], rake: 3, bow: 'raked' as const, stern: 'transom' as const, ports: 1, sd: 0.78 };
const grisha3: Plan = {
  id: 'grisha3', name: 'MPK-52', cls: 'Grisha class, Project 1124 (Grisha III)', batch: ['grisha', 'Grisha III', 'A six-barrelled 30 mm Gatling aft, laid by its own radar on the after deckhouse.'], nation: 'USSR', type: 'DD', role: 'Corvette', year: 1978, dim: [71.2, 9.8, 3.7], t: [830, 990], kts: 34, power: '38,000 shp gas turbine and diesel, 3 shafts', crew: 80, range: '2,500 nm at 14 kts',
  blurb: 'Low missiles coming in over the wave tops worried everyone in the 1970s, so the coastal submarine hunter was given a Gatling. Some thirty joined the fleets, guarding the bastions where the missile submarines waited.',
  hull: grishaHull,
  parts: [
    ['h', 18.6, 25, 0.5, 2.3], ['h', 25, 34, 0.46, 2], ['h', 26.4, 32.6, 0.34, 2.8], ['g', 'basstilt', 30.6, 0, 0.2], ['m', 34.8, 10.6, 'pole', { r: 0.2, yards: [9.2, 0.5] }],
    ['h', 43.8, 50.4, 0.34, 2.4], ['f', 47.2, 5.9, 4, 2.4, { cap: 'box' }], ['h', 50.4, 80.6, 0.96, 2.1, { ch: 0.8 }], ['h', 54, 70, 0.7, 2.2, { ch: 0.9 }], ['b', 59, 69.6, 0.6, 'late', 1, { top: 8.7 }], ['g', 'popgroup', 64.2, 0, 0.1],
    ['m', 57.8, 14, 'lattice', { at: 13.4, r: 0.9, yards: [11.6, 1.8] }], ['g', 'strutcurve', 57.8, 0, 14], ['g', 'don2', 59.4, 0, 10.8], ['m', 55.2, 16.6, 'pole', { rake: -0.12, yards: [14.4, 1] }], ['g', 'watchdog', 55.2, 0.3, 8.4], ['g', 'pk16', 7, 0.5, 0.1], ['o', [29], 0.8, 5, 0.4], ['v', [51.8], 0.3, 0.35], ['w', 90, 0.6],
  ],
  guns: [['ru57_80', 15, 0, 0.1], ['ak630', 21.6, 0, 0.05], ['ru533t2', 39.6, 0.82, 0.05], ['rbu6000', 77.8, 0.44, 0.1], ['san4', 85.4, 0, 0.02], ['rurail', 3, 0.6]],
};
const tarHull = { z: [0, 3, 48, 2.9, 66, 3.5, 82, 4.3, 100, 5], rake: 4, bow: 'raked' as const, stern: 'transom' as const, ports: 0, sd: 0.86 };

export const PLANS_SOVIET_VARIANTS: Plan[] = [
  krivak2,
  {
    ...krivak2, id: 'krivak3', name: 'Menzhinskiy', cls: 'Krivak class, Project 1135.1 (Krivak III)', batch: ['krivak', 'Krivak III', 'Border guard ship: hangar and landing deck aft, one 100 mm gun forward, no Rastrub missiles.'], role: 'Border patrol ship', year: 1984, t: [3274, 3642], kts: 31, crew: 180, range: '3,600 nm at 14 kts',
    blurb: 'Built for the KGB rather than the navy, to watch the long sea frontier. A helicopter took the place of the after weapons and a gun stood where the submarine killers had been. India\'s Talwar class grew out of this hull.',
    hull: { ...krivak2.hull, z: [0, 4.4, 64, 4.6, 82, 5.6, 100, 7] },
    parts: [
      ['p', 9, 6.6], ['h', 18.6, 31.6, 0.6, 5.2, { ch: 0.4 }], ['h', 20, 28, 0.4, 2], ['h', 31.6, 40.4, 0.46, 3.2], ['f', 35.6, 11, 6.2, 5.2, { cap: 'box' }], ['h', 40.4, 44, 0.46, 5.6], ['h', 38.6, 41, 0.16, 7.8], ['g', 'basstilt', 39.8, 0, 0.2],
      ['h', 48.8, 67, 0.72, 2.9, { ch: 1.2 }], ['h', 50, 65.4, 0.62, 2.6, { ch: 1.2 }], ['b', 56, 65.4, 0.62, 'late', 1, { top: 11 }], ['h', 51.4, 59, 0.4, 1.5],
      ['m', 53.4, 18.4, 'lattice', { at: 18, r: 1.8, yards: [17.6, 3.4] }], ['g', 'topplate', 53.2, 0, 19], ['g', 'don2', 55.2, 0, 15], ['m', 49.8, 27.5, 'pole', { rake: -0.1, yards: [23, 1.6] }], ['h', 57.2, 59.4, 0.2, 2.2], ['g', 'kitescreech', 58.4, 0, 0.6], ['g', 'popgroup', 63.6, 0, 0.5], ['g', 'bellshroud', 54.4, 0.5, 1.4], ['g', 'bellsquat', 51.6, 0.5, 0.2],
      ['h', 70.6, 77, 0.5, 1.2], ['w', 89.6, 0.8], ['g', 'pk16', 47.4, 0.56, 0.1], ['o', [38], 0.84, 7.5, 0.5], ['v', [68.8], 0.2, 0.4],
    ],
    guns: [['ru100_59', 82, 0, 0.1], ['san4', 73.8, 0, 0.02], ['ru533t4', 46, 0.76, 0.05], ['rbu6000', 68.4, 0.34, 0.7], ['ak630', 26, 0.44, 0.2]], labels: {},
  },
  {
    ...krivak2, id: 'krivak_uran', name: 'Pylkiy', cls: 'Krivak class, Project 1135.2 (Krivak I refit)', batch: ['krivak', 'Refit 1135.2', 'Eight Uran anti-ship missiles in place of the rocket launchers, a new three-dimensional radar and new sonar.'], nation: 'Russia', year: 1993, t: [3150, 3390],
    blurb: 'Two ships of the first batch were taken in hand at Leningrad and came out with Uran missiles behind the breakwater and a flat Fregat radar at the masthead. The money ran out before a third followed. Both were still on Baltic patrols thirty years later.',
    parts: krivak2.parts.map((q) => (q[1] === 'headnetc' ? ['g', 'halfplate', 55, 0, 19.2] : q[1] === 'kitescreech' ? ['g', 'owlscreech', 46.5, 0, 0.3] : q)) as Plan['parts'],
    guns: [['ru76t', 17, 0, 0], ['ru76t', 25.4, 0, 0.1], ['san4', [30.6, 75.4], 0, 0.02], ['ru533t4', 46.6, 0.76, 0.05], ['uran', 70, 0.4, 0.05, { face: 20 }], ['ssn14l', 82.8, 0, 0.05]], labels: {},
  },
  {
    id: 'nanuchka3', name: 'Tucha', cls: 'Nanuchka class, Project 1234.1 (Nanuchka III)', batch: ['nanuchka', 'Nanuchka III', 'A 76 mm gun and a 30 mm Gatling aft for the twin 57 mm, with the radar dome moved up on the bridge.'], nation: 'USSR', type: 'PG', role: 'Missile corvette', year: 1980, dim: [59.3, 11.8, 2.6], t: [610, 730], kts: 34, power: '30,000 bhp diesel, 3 shafts', crew: 65, range: '4,000 nm at 12 kts',
    blurb: 'Six heavy missiles on a hull shorter than a tennis club\'s car park. The second batch traded its 57 mm for a bigger gun and a Gatling; one of them, Musson, was lost in 1987 when a practice missile homed on her for real.',
    hull: { z: [0, 2.9, 50, 3.1, 70, 3.8, 84, 4.4, 100, 4.6], rake: 2.6, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8 },
    parts: [
      ['h', 14.6, 36, 0.42, 2.7], ['h', 28.6, 32, 0.2, 1.6], ['g', 'basstilt', 29.8, 0, 0.2], ['h', 36, 50, 0.7, 2.4], ['h', 41.6, 50.4, 0.42, 2.7], ['h', 48, 67, 0.44, 4.6], ['h', 67, 74.8, 0.38, 2.5, { ch: 1 }], ['g', 'popgroup', 70.6, 0, 0.1], ['h', 48, 66, 0.44, 0.9], ['b', 51.6, 63, 0.42, 'late', 1, { top: 11.4 }], ['g', 'bandstand', 57.6, 0, 0.1],
      ['m', 46.6, 17.6, 'lattice', { at: 17, r: 1, yards: [15.6, 2.6] }], ['g', 'peelpair', 47.4, 0, 18.2], ['m', 43.8, 22, 'pole', { yards: [20, 1] }], ['g', 'football', 45.8, 0.34, 0.1], ['g', 'pk16', 24, 0.24, 0.1], ['m', 34.2, 13, 'pole', { r: 0.14 }], ['o', [30.6], 0.72, 5, 0.3], ['v', [38.6], 0.3, 0.4],
    ],
    guns: [['ru76_59', 9.6, 0, 0.1], ['ak630', 18, 0, 0.05], ['ssn9', 59, 0.74, 0.05, { face: 0 }], ['san4', 78, 0, 0.02]],
  },
  grisha3,
  {
    ...grisha3, id: 'grisha2', name: 'Izumrud', cls: 'Grisha class, Project 1124P (Grisha II)', batch: ['grisha', 'Grisha II', 'Border guard version: a second twin 57 mm on the bow in place of the Osa missiles and their radar.'], role: 'Border patrol ship', year: 1974, t: [810, 960],
    blurb: 'The KGB\'s maritime border guard wanted guns for stopping fishing boats, not missiles for shooting down bombers. The ships carried the names of gems and stones: Izumrud is emerald.',
    parts: [['h', 21, 27, 0.4, 3], ['h', 23, 25.6, 0.2, 1.6], ['g', 'muffcob', 24.2, 0, 0.2], ['h', 26, 34, 0.46, 2.9], ...grisha3.parts.slice(4).filter((q) => q[1] !== 'popgroup')],
    guns: [['ru57_80', [15, 84.4], 0, 0.1], ['ru533t2', 39.6, 0.82, 0.05], ['rbu6000', 77.8, 0.44, 0.1], ['rurail', 3, 0.6]],
  },
  {
    ...grisha3, id: 'grisha5', name: 'Kholmsk', cls: 'Grisha class, Project 1124M (Grisha V)', batch: ['grisha', 'Grisha V', 'One 76 mm gun for the twin 57 mm, one rocket launcher for two, and later a better sonar and radar.'], nation: 'Russia', year: 1994, t: [900, 1070], kts: 32, crew: 86,
    blurb: 'The last and most numerous kind, heavier by a hundred tonnes and a little slower. They were still the backbone of the Russian coastal forces forty years after the first was launched.',
    parts: grisha3.parts.map((q) => (q[1] === 'strutcurve' ? ['g', 'halfplate', 57.8, 0, 14] : q)) as Plan['parts'],
    guns: [['ru76_59', 14.4, 0, 0.1], ['ak630', 21.6, 0, 0.05], ['ru533t2', 39.6, 0.82, 0.05], ['rbu6000', 77.8, 0.44, 0.1, { side: 1 }], ['san4', 85.4, 0, 0.02], ['rurail', 3, 0.6]],
  },
  {
    id: 'petya2', name: 'SKR-110', cls: 'Petya class, Project 159A (Petya II)', batch: ['petya', 'Petya II', 'A second bank of five torpedo tubes, and the longer-ranged RBU-6000 for the old rocket launchers.'], nation: 'USSR', type: 'DD', role: 'Frigate', year: 1968, dim: [82.4, 9.2, 2.9], t: [960, 1160], kts: 32, power: '36,000 shp gas turbine and diesel, 3 shafts', crew: 98, range: '4,870 nm at 10 kts',
    blurb: 'Twenty-seven of the improved Petya hunted submarines for the four fleets. Their funnel was a square box cut off at the back, and the noise of the turbines under it could be heard a mile away.',
    hull: { z: [0, 3.2, 40, 3, 60, 3.2, 78, 4.2, 100, 6], rake: 3.2, bow: 'raked', stern: 'transom', ports: 1, sd: 0.75 },
    parts: [['h', 43.6, 53.6, 0.56, 3.8, { ch: 0.5 }], ['h', 57.6, 72, 0.6, 2.6], ['h', 72, 79.6, 0.5, 4.6, { ch: 0.6 }], ['b', 61.6, 69.8, 0.54, 'late', 1, { top: 10.4 }], ['g', 'hawkscreech', 66.6, 0, 0.7], ['f', 50.4, 8.2, 4.6, 3.8, { cap: 'slant' }], ['m', 59, 20, 'lattice', { at: 17, r: 1.2, yards: [15.6, 2] }], ['g', 'strutcurve', 59, 0, 17.4], ['g', 'don2', 60.8, 0, 14.6], ['m', 56.8, 23.4, 'pole', { rake: -0.1 }], ['g', 'watchdog', 58, 0.3, 12.6], ['o', [55.2], 0.7, 5.5, 0.4], ['l', [71], 0.5, 0.8]],
    guns: [['ru76t', [84, 27], 0, [0.1, 0.1]], ['ru533q', [37.4, 14.6], 0, 0.05], ['rbu6000', 74.6, 0.3, 0.1], ['rurail', 3, 0.5]], labels: {},
  },
  {
    id: 'mirka2', name: 'SKR-7', cls: 'Mirka class, Project 35M (Mirka II)', batch: ['mirka', 'Mirka II', 'A second bank of five torpedo tubes in place of the after rocket launchers, and a dipping sonar at the stern.'], nation: 'USSR', type: 'DD', role: 'Frigate', year: 1975, dim: [82.4, 9.2, 2.9], t: [980, 1190], kts: 32, power: '42,000 shp gas turbine and diesel, 2 shafts', crew: 98, range: '4,800 nm at 10 kts',
    blurb: 'Half of the Mirkas were rearranged to carry ten homing torpedoes, since rockets fired over the stern had proved of little use. Sister ships came uninvited to every NATO exercise in the Baltic.',
    hull: { z: [0, 3.2, 16, 3.3, 17, 2.1, 42, 2.1, 60, 2.6, 78, 3.8, 100, 6], rake: 3, bow: 'raked', stern: 'transom', ports: 1, sd: 0.75 },
    parts: [['h', 39.6, 45, 0.5, 1.6], ['h', 45, 50.6, 0.5, 1.2], ['h', 53, 64.6, 0.62, 3], ['h', 64, 69, 0.62, 4], ['b', 55.4, 64, 0.52, 'late', 1, { top: 9 }], ['g', 'hawkscreech', 57, 0, 0.7], ['m', 42, 15, 'lattice', { at: 13.6, r: 1.2, yards: [12.4, 2] }], ['g', 'strutcurve', 42, 0, 14], ['g', 'don2', 44, 0, 11.6], ['m', 40.4, 18, 'pole', { rake: -0.12 }], ['v', [8.6, 13.6], 0.4, 0.7], ['o', [48], 0.8, 5.5, 0.4], ['l', [61.6], 0.4, 0.8], ['w', 82, 0.8]],
    guns: [['ru76t', [76.6, 26.6], 0, [0.1, 0.1]], ['ru533q', [34.4, 49.6], 0, [0.05, 0.1]], ['rbu6000', 66.6, 0.4, 0.1], ['rurail', 3, 0.5]],
  },
  {
    id: 'tarantul1', name: 'R-5', cls: 'Tarantul class, Project 1241RE (Tarantul I)', batch: ['tarantul1', 'Tarantul I', 'Four P-15M missiles in stacked pairs and a simple open radar mast; the kind sold abroad.'], nation: 'USSR', type: 'PG', role: 'Missile corvette', year: 1980, dim: [56.1, 10.2, 2.1], t: [385, 455], kts: 42, power: '32,000 shp gas turbines, 2 shafts', crew: 41, range: '1,650 nm at 14 kts',
    blurb: 'The new corvette was ready before its supersonic missile, so the first ones sailed with the Styx of the Osa boats. Poland, East Germany, Romania, India, Yemen and Vietnam bought the type.',
    hull: tarHull,
    parts: [['h', 14.6, 25, 0.62, 1.9], ['h', 25, 59, 0.52, 3.8, { w1: 0.5, ch: 0.6 }], ['h', 30, 36, 0.4, 1.9], ['h', 58, 65, 0.44, 2.2], ['b', 40, 51.4, 0.44, 'late', 1, { top: 9.4 }], ['g', 'basstilt', 48, 0, 0.1], ['m', 41.4, 15.6, 'lattice', { at: 15.2, r: 0.9, yards: [12.6, 1.8] }], ['g', 'plankshave', 40, 0, 16], ['m', 36.4, 19.4, 'pole'], ['g', 'football', 41.4, 0.3, 12.8], ['g', 'pk16', 8, 0.56, 0.1], ['g', 'spintrough', 43.2, 0, 12.8]],
    guns: [['ru76_59', 78.4, 0, 0.1], ['ssn2ct', 40.6, 0.8, 0.05, { face: 0 }], ['ak630', 19, 0.36, 0.05]],
  },
  {
    id: 'tarantul2', name: 'R-54', cls: 'Tarantul class, Project 1241T (Tarantul II)', batch: ['tarantul1', 'Tarantul II', 'Still the P-15M, but guided from a radar in a dome over the bridge that finds targets beyond the horizon.'], nation: 'USSR', type: 'PG', role: 'Missile corvette', year: 1984, dim: [56.1, 10.2, 2.1], t: [390, 469], kts: 42, power: '32,000 shp gas turbines, 2 shafts', crew: 41, range: '1,650 nm at 14 kts',
    blurb: 'R-54 lay in the Black Sea Fleet for more than thirty years. The big dome carried a radar that could follow ships far beyond the horizon, and the Styx could at last be fired to the end of its reach.',
    hull: tarHull,
    parts: [['h', 13.6, 24, 0.62, 1.8], ['h', 24, 59.6, 0.52, 3.6, { w1: 0.5, ch: 0.6 }], ['h', 28.6, 34.6, 0.4, 1.9], ['h', 59, 65, 0.44, 2], ['b', 48, 59, 0.5, 'late', 1, { top: 8 }], ['h', 39.4, 47.4, 0.34, 4.8], ['g', 'basstilt', 45, 0, 0.2], ['g', 'bandstand', 54.6, 0, 0.1], ['m', 40.6, 16, 'pole', { r: 0.5, yards: [15.6, 1.8] }], ['g', 'spintrough', 40.6, 0, 16.4], ['g', 'football', 39.8, 0.26, 9.2], ['g', 'pk16', 8, 0.56, 0.1]],
    guns: [['ru76_59', 79.4, 0, 0.1], ['ssn2ct', 41.6, 0.8, 0.05, { face: 0 }], ['ak630', 19, 0.36, 0.05]],
  },
  {
    id: 'osa1', name: 'R-24', cls: 'Osa class, Project 205 (Osa I)', batch: ['osa1', 'Osa I', 'Four P-15 missiles in large ribbed boxes, launched from rails over the side decks.'], nation: 'USSR', type: 'PG', role: 'Missile boat', year: 1962, dim: [38.6, 7.6, 1.8], t: [168, 209], kts: 38.5, power: '12,000 bhp diesel, 3 shafts', crew: 26, range: '800 nm at 30 kts',
    blurb: 'The Komar had shown that a torpedo boat could carry missiles, and the Osa was the boat drawn round four of them. More than four hundred were built with the later batch, and twenty navies sailed them.',
    hull: { z: [0, 1.7, 40, 1.9, 60, 2.1, 80, 2.4, 100, 2.6], rake: 1.8, bow: 'raked', stern: 'transom', ports: 0, sd: 0.84 },
    parts: [['h', 14.6, 50, 0.18, 2.1], ['h', 55, 69.4, 0.4, 2.4, { ch: 0.5 }], ['b', 56.6, 67.6, 0.36, 'late', 1, { top: 5.4 }], ['h', 17, 22.4, 0.16, 0.9], ['g', 'drumtilt', 19.8, 0, 0.3], ['m', 54, 9.8, 'lattice', { at: 9.6, r: 0.4, yards: [8, 1.4] }], ['g', 'squaretie', 54, 0, 10], ['v', [36], 0.12, 0.25]],
    guns: [['ru30t', [6.6, 76], 0, 0.1], ['ssn2', 20.4, 0.7, 0.05, { face: 2 }], ['ssn2', 47, 0.7, 0.05, { face: 2 }]],
  },
];
