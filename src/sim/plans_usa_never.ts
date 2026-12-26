import type { Plan, Part, MountPlan } from './shipplan.ts';
import type { DeckSpec, Spot } from './deck.ts';

/* Littoral combat ships as built and as their yards offered them with more punch, and American designs of
   the 1970s and 1990s that never left paper. Length, beam, draught, tonnage and weapons are the published
   ones; where things stand is worked out from descriptions, since there is no measured drawing. */

/** A flat deck without a ski jump: Harriers roll forward along the line `y`, helicopters use the marks beside the island. Metres from amidships. */
const flat = (y: number, marks: number[], from: number, run: number, helo: [number, number, string][]): Partial<DeckSpec> => ({
  lane: y - 1, lanes: [y - 4, y + 2, y - 7, y + 4], sto: true, pads: marks.map((x): Spot => ({ x, y, r: 0, t: 'av8b' })), launch: [{ x: from, y, r: 0, run }], land: { x: marks[marks.length - 1] - 18, y, r: 0, run: 40 }, helo: helo.map(([x, v, t]): Spot => ({ x, y: v, r: 0, t })), park: [], fwd: undefined,
});

const freedom: Plan = {
  id: 'lcsfreedom', name: 'USS Fort Worth', cls: 'Freedom class', nation: 'USA', type: 'PG', role: 'Littoral combat ship', year: 2014, dim: [118.1, 17.6, 4.3], t: [2707, 3410], kts: 45, power: '113,700 hp, 2 gas turbines and 2 diesels, 4 waterjets', crew: 98, range: '3,500 nm at 18 kts', num: '3',
  batch: ['lcsfreedom', 'As built', 'A 57 mm gun, a RAM launcher and, with the surface warfare package, two 30 mm guns.'],
  blurb: 'Lockheed Martin\'s answer to a call for a small, very fast ship whose weapons come aboard as packages. She has a steel planing hull and water jets instead of propellers. The speed was real; the packages came years late, and her gearing gave the class a bad name.',
  smooth: 1, hull: { z: [0, 5.6, 27, 5.6, 72, 6.6, 100, 9.2], rake: 9, bow: 'raked', stern: 'transom', ports: 0, sd: 0.9, sw: 0.5, plank: false },
  parts: [
    ['p', 13, 6.4], ['h', 27.6, 47, 0.94, 6, { lean: 0.7 }], ['h', 47, 73, 0.94, 5.6, { lean: 0.7, ch: 2.4 }], ['f', 41, 14.6, 6, 6, { cap: 'box' }],
    ['b', 60.4, 70.4, 0.76, 'mod', 1, { top: 16.4 }], ['h', 52, 60.4, 0.5, 4.2, { lean: 0.6 }], ['h', 53.4, 58, 0.34, 4, { lean: 0.6 }], ['m', 55.6, 32, 'pole', { yards: [28, 2.4] }], ['g', 'trs3d', 57.2, 0, 0.3],
    ['g', 'sps73', 64, 0, 0.6], ['g', 'cnsat', 35.6, 0.5, 0.2], ['o', [44], 0.99, 7, -2.4],
  ],
  guns: [['us57', 83.4, 0, 0.05], ['ram', 30.6, 0, 0.1], ['us30', 48.6, 0.62, 0.1]], air: [['mh60r', 1], ['mq8b', 1]],
};
const independence: Plan = {
  id: 'lcsindependence', name: 'USS Gabrielle Giffords', cls: 'Independence class', nation: 'USA', type: 'PG', role: 'Littoral combat ship', year: 2019, dim: [127.6, 31.6, 4.5], t: [2307, 3104], kts: 44, power: '83,000 hp, 2 gas turbines and 2 diesels, 4 waterjets', crew: 78, range: '4,300 nm at 18 kts', num: ['10', { z: 7.6, h: 1.7, x: 93 }],
  batch: ['lcsindependence', 'As built, with NSM', 'A 57 mm gun, SeaRAM, two 30 mm guns and, since 2019, eight Naval Strike Missiles on the foredeck.'],
  blurb: 'Austal\'s littoral combat ship is an aluminum trimaran that grew out of a fast ferry. The three hulls carry a flight deck as wide as a much larger ship\'s, over a mission bay that runs nearly the full width. In 2019 she took the first Naval Strike Missiles to the Pacific.',
  smooth: 1, hull: { z: [0, 7.8, 100, 8.8], rake: 11, bow: 'raked', stern: 'transom', ports: 0, ent: 0.52, run: 0.12, full: 1.35, sd: 0.94, sw: 0.86, tri: [0.36, 3.6, 0, 40, 2.6], plank: false, wedge: 1 },
  parts: [
    ['p', 17.6, 5.3], ['h', 35, 64.6, 0.66, 6.5, { own: 1 }], ['h', 47.1, 59.6, 0.25, 3.5, { lean: 1.1, ch: 1.6 }], ['h', 54.4, 57, 0.1, 2.2, { lean: 0.4 }], ['f', 50.6, 20.9, 2.6, 4.4, { cap: 'box' }], ['m', 55.6, 35.2, 'lattice', { yards: [28.6, 4, 31.6, 1.6] }],
    ['g', 'sps77', 53.8, 0, 27.4], ['g', 'sps73', 60.6, 0, 0.5], ['g', 'cnsat', 55.2, 0.41, 0.3],
  ],
  guns: [['us57', 81.6, 0, 0.05], ['nsm', 71, 0.09, 0.1, { face: 0, rounds: 4 }], ['searam', 38.4, 0, 0.1], ['us30', 43.4, 0.42, 0.1]], air: [['mh60r', 1], ['mq8b', 2]],
};
const independence10: Plan = {
  ...independence, id: 'lcsindependence10', name: 'USS Independence', year: 2010, t: [2307, 2784], crew: 75, num: ['2', { z: 7.6, h: 1.7, x: 93 }],
  batch: ['lcsindependence', 'As built, 2010', 'The first of the class with one 57 mm gun, SeaRAM on the hangar and no anti-ship missiles.'],
  blurb: 'First of the wide aluminum trimarans, built at Mobile in Alabama from the lines of an Australian car ferry. She made over 44 knots on trials. The mission bay under the flight deck was meant to change its gear in a few days, which never worked as promised, and she was paid off in 2021 after eleven years.',
  guns: [['us57', 81.6, 0, 0.05], ['searam', 38.4, 0, 0.1]],
};

/** Four flat arrays looking out from the corners of the deckhouse. */
const eyes = (fore: number, aft: number, y: number): Part[] => [['g', 'spy1f', fore, y, 0.6, 45], ['g', 'spy1f', aft, y, 0.6, 135]];
const freedomMMC: Plan = {
  ...freedom, id: 'lcsmmc', name: 'Freedom, Aegis combatant', role: 'Frigate', year: 2014, t: [3000, 3740], kts: 40, crew: 110, num: undefined,
  batch: ['lcsfreedom', 'Lockheed Multi-Mission Combatant', 'Four SPY-1F arrays, a 76 mm gun, 32 vertical cells and eight Harpoons on the hull of the littoral combat ship.'],
  blurb: 'Lockheed Martin offered the Freedom hull as a proper frigate to other navies, and to its own when the plans for more littoral combat ships were cut in 2014. It would carry a small Aegis radar and from 4 to 32 launching cells. This is the fullest version. The U.S. Navy did not take it up, but Saudi Arabia ordered a lighter one with eight cells.',
  parts: [
    ['p', 13, 6.4], ['h', 27.6, 47, 0.94, 6, { lean: 0.7 }], ['h', 47, 70, 0.94, 5.6, { lean: 0.7, ch: 2.4 }], ['f', 41, 14.6, 6, 6, { cap: 'box' }],
    ['h', 53, 67, 0.78, 6, { lean: 0.9, ch: 3 }], ['b', 58, 66, 0.6, 'mod', 1, { top: 20.4 }], ...eyes(65.4, 54.4, 0.52), ['h', 54.4, 58, 0.3, 3, { lean: 0.4 }], ['m', 55.8, 34, 'pole', { yards: [29, 2.4] }],
    ['g', 'sps73', 62.4, 0, 0.6], ['g', 'spg62', 50.4, 0, 0.6], ['g', 'cnsat', 35.6, 0.5, 0.2], ['o', [44], 0.99, 7, -2.4],
  ],
  guns: [['us76_62', 87, 0, 0.05], ['sm2d', 78.6, 0, 0.05], ['essm', 74, 0, 0.05], ['harpoon', 47.6, 0.36, 0.1], ['ram', 30.6, 0, 0.1]],
};
const mmsc: Plan = {
  ...freedom, id: 'mmscsaud', name: 'HMS Saud', cls: 'Tuwaiq class', nation: 'Saudi Arabia', role: 'Frigate', year: 2026, t: [3200, 3900], kts: 30, crew: 130, num: undefined,
  batch: ['lcsfreedom', 'Saudi Multi-Mission Surface Combatant', 'The up-gunned version that was really ordered: eight vertical cells, eight Naval Strike Missiles and SeaRAM.'],
  blurb: 'The only up-gunned littoral combat ship that found a buyer. Saudi Arabia ordered four from the yard at Marinette, with vertical launching cells ahead of the bridge and anti-ship missiles amidships.',
  guns: [['us57', 85.4, 0, 0.05], ['essm', 77.4, 0, 0.05], ['nsm', 49, 0.4, 0.1, { rounds: 4 }], ['searam', 30.6, 0, 0.1]], air: [['mh60r', 1]],
};
const austal: Plan = {
  ...independence, id: 'lcsffgx', name: 'Austal FFG(X)', cls: 'Independence class', role: 'Guided missile frigate', year: 2020, dim: [139, 31.6, 4.6], t: [2900, 3500], kts: 32, power: '50,000 hp, gas turbine and diesels, waterjets', crew: 130, num: undefined,
  batch: ['lcsindependence', 'Austal\'s frigate, 2019', 'Lengthened to 139 m, with 32 vertical cells, sixteen anti-ship missiles, a towed sonar and a slower, thriftier engine room.'],
  blurb: 'Austal lengthened its trimaran for the U.S. Navy\'s frigate competition of 2017 to 2020. It kept the great flight deck and gained the 32 launching cells the Navy asked for, with anti-ship missiles on the hangar roof. The prize went to an Italian design instead.',
  parts: [
    ['p', 17.6, 5.3], ['h', 33, 63.6, 0.66, 7, { own: 1 }], ['h', 45, 59, 0.34, 4, { lean: 1.1, ch: 1.6 }], ['h', 52.6, 57, 0.16, 4, { lean: 0.6 }], ['f', 48, 22, 3, 5, { cap: 'box' }], ['m', 54.4, 37, 'pole', { yards: [32.6, 3] }], ['g', 'spy6', 55.6, 0, 0.2],
    ['g', 'sps73', 60, 0, 0.6], ['g', 'cnsat', 50, 0.42, 0.2],
  ],
  guns: [['us57', 82, 0, 0.05], ['sm2d', 75.6, 0, 0.05], ['essm', 71.4, 0, 0.05], ['nsm', 41, 0.36, 0.05], ['searam', 36, 0, 0.1], ['us30', 48, 0.46, 0.1]],
};

const scs: Plan = {
  id: 'scs74', name: 'Sea Control Ship', cls: 'Sea Control Ship', nation: 'USA', type: 'CV', role: 'Light carrier', year: 1978, dim: [185.9, 24.4, 6.6], t: [9773, 13736], kts: 26, power: '45,000 shp, 2 gas turbines, 1 shaft', crew: 700, range: '7,500 nm at 20 kts',
  blurb: 'Admiral Zumwalt wanted eight small, cheap carriers to guard convoys in mid-ocean, so that the big ones could be elsewhere. USS Guam tried the idea out from 1972, and Congress refused the money in 1974. Spain later built Príncipe de Asturias from the drawings.',
  air: [['av8a|av8b', 3], ['sh3', 14], ['sh2', 2]],
  hull: { z: [0, 6.6, 6, 6.6, 6.6, 11.4, 100, 12], rake: 6, bow: 'raked', stern: 'transom', ports: 1, sd: 0.85, sw: 0.4, form: 'cr' },
  fd: {
    z: 13.6, port: [3.4, 9, 12, 14.4, 60, 14.4, 74, 13.6, 88, 10, 95, 8], star: [3.4, 9, 12, 15, 24, 16.6, 62, 16.6, 74, 13.6, 88, 9.6, 95, 7.6], hangar: [12, 74, 8.6, 6.2], sides: 'hull', flare: 6.4, open: 6.2, marks: 'usa', lifts: [[6.6, 0, 11, 9.4], [57, -5, 17, 10]],
    isle: [-12.4, [['h', 28, 46, 2.8, 4.8], ['h', 30, 45, 2.5, 3], ['f', 33, 26, 7.6, 4, { cap: 'flat', base: 0.4 }], ['b', 40, 45.4, 2.8, 'late', 1, { top: 24 }], ['m', 38, 41, 'lattice', { at: 35, r: 1.7, k: 0.6, yards: [33, 4] }], ['g', 'sps52c', 38, 0, 35.2], ['g', 'sps55', 43, 0, 0.4], ['g', 'urn20', 38, 0, 41], ['g', 'slq32v1', 30.4, 0, 0.2], ['g', 'spn35', 28.8, 0, 0.2]]],
    spec: flat(5.4, [16, -18, -50], -50, 132, [[-58, -7, 'sh3'], [40, -7, 'sh3']]),
  },
  parts: [], guns: [['phalanx', 97.4, 0, 0.1], ['phalanx', 2.6, 0, 0.1]],
};
const vss: Plan = {
  id: 'vss78', name: 'V/STOL Support Ship', cls: 'V/STOL Support Ship III', nation: 'USA', type: 'CV', role: 'Light carrier', year: 1984, dim: [218.5, 29, 7.8], t: [20115, 26334], kts: 28, power: '90,000 shp, 4 gas turbines, 2 shafts', crew: 959, range: '7,500 nm at 20 kts',
  blurb: 'When the Sea Control Ship was refused, the U.S. Navy drew a larger and faster one with armor over the magazines, ready for the supersonic jump jets it hoped for. The third version of 1978 was the last. President Carter\'s navy asked for it; Congress preferred a big carrier.',
  air: [['av8a|av8b', 4], ['ch46', 10], ['sh60', 6]],
  hull: { z: [0, 7.4, 6, 7.4, 6.6, 12.8, 100, 13.4], rake: 7, bow: 'raked', stern: 'transom', ports: 1, sd: 0.85, sw: 0.44, form: 'cr' },
  fd: {
    z: 15.2, port: [4, 12, 12, 21, 62, 21, 76, 18, 90, 11, 96, 9], star: [4, 12, 12, 19, 22, 23, 64, 23, 76, 17, 90, 11, 96, 9], hangar: [12, 76, 10.6, 7], sides: 'hull', flare: 7.4, open: 6.2, marks: 'usa', lifts: [[24, -18.4, 18, 13], [66, -17.6, 18, 12]],
    isle: [-18, [['h', 34, 53, 3.4, 5], ['h', 36, 52, 3, 3], ['f', 38.6, 29, 7, 4.4, { cap: 'flat', base: 0.4 }], ['f', 43.4, 29, 7, 4.4, { cap: 'flat', base: 0.4 }], ['b', 48, 52.6, 3.4, 'late', 1, { top: 26.4 }], ['m', 46.4, 45, 'lattice', { at: 38, r: 1.8, k: 0.6, yards: [36, 4.4] }], ['g', 'sps48', 46.4, 0, 38.2], ['g', 'sps58', 51.4, 0, 0.4], ['g', 'urn20', 46.4, 0, 45]]],
    spec: flat(9, [30, -10, -56], -60, 150, [[-70, -7, 'ch46'], [60, -6, 'sh60'], [0, -5.5, 'sh60']]),
  },
  parts: [], guns: [['harpoon', 3.4, 0.3, 0.1], ['phalanx', 98, 0, 0.1], ['phalanx', 30, 1, 0.1, { side: 1 }]],
};

/** Launching cells for the arsenal ship: eight blocks of 64 in two rows. */
const magazine: MountPlan[] = [35, 45, 55, 65].flatMap((x): MountPlan[] => [['tasm61', x, 0.42, 0.05, { face: 0, one: 1 }]]);
const arsenal: Plan = {
  id: 'arsenal97', name: 'Arsenal Ship', cls: 'Arsenal Ship', nation: 'USA', type: 'CG', role: 'Missile ship', year: 2001, dim: [207, 29.8, 10.5], t: [21000, 38000], kts: 22, power: '45,000 shp, gas turbines, 2 shafts', crew: 50, range: '12,000 nm at 15 kts',
  blurb: 'Five hundred launching cells in a low, cheap hull with a crew of fifty at most. She has no radar worth the name: destroyers, aircraft and troops ashore were to aim and fire her missiles for her. The Navy and DARPA started in 1996, and by the end of 1997 the money was gone.',
  smooth: 1, hull: { z: [0, 6.2, 100, 7.6], rake: 5, bow: 'raked', stern: 'transom', ports: 0, sd: 0.86, sw: 0.7, plank: false, form: 'cr' },
  parts: [['p', 8, 8], ['h', 15, 28, 0.7, 6, { lean: 1.4, ch: 3 }], ['b', 20, 27, 0.54, 'mod', 1, { top: 17.4 }], ['f', 16.8, 15.4, 6, 6, { cap: 'box' }], ['m', 21, 28, 'tower', { r: 0.9, yards: [25, 3] }], ['g', 'sps73', 24.6, 0, 0.5], ['g', 'sps67', 21, 0, 28.2], ['g', 'slq32', 22, 0.4, 0.2], ['w', 88, 1]],
  guns: magazine, labels: { tlam: 'Vertical launch cells' }, air: [['sh60', 1]],
};
const csgn: Plan = {
  id: 'csgn76', name: 'Strike Cruiser', cls: 'Strike Cruiser (CSGN)', nation: 'USA', type: 'CG', role: 'Nuclear strike cruiser', year: 1984, dim: [216.3, 23.4, 6.8], t: [15900, 17284], kts: 31, power: '60,000 shp, 2 reactors, 2 shafts', crew: 454, range: 'Unlimited by fuel',
  blurb: 'A nuclear cruiser meant to go hunting without a carrier: Aegis, two twin-arm launchers, Tomahawks, sixteen Harpoons and the new light 8-inch gun. Congress struck her out in 1976 and put Aegis on a destroyer hull instead, which became the Ticonderoga class.',
  hull: { z: [0, 6.8, 26, 6.8, 26, 8, 66, 8.6, 100, 12.2], rake: 9, bow: 'raked', stern: 'transom', ports: 1, sd: 0.8, sw: 0.6 },
  parts: [
    ['p', 7, 8], ['h', 26, 71, 0.72, 3.4], ['h', 27.6, 43, 0.62, 5], ['h', 47.6, 69, 0.74, 5.4], ['h', 55, 67.6, 0.66, 5, { ch: 2.6 }], ['h', 33, 41.6, 0.6, 5, { ch: 2.6 }], ['b', 59, 66, 0.56, 'late', 1, { top: 25.6 }], ['g', 'spy1', 67.05, 0.558, -4.3, 45], ['g', 'spy1', 33.55, 0.498, 0.7, 135],
    ['m', 57.4, 44, 'lattice', { at: 34, r: 1.6, yards: [36, 5] }], ['g', 'sps49', 57.4, 0, 34.2], ['m', 38.6, 38, 'lattice', { at: 30, r: 1.4, yards: [32, 4] }], ['g', 'urn20', 38.6, 0, 38], ['g', 'spg62', 63.4, 0, 0.5], ['g', 'spg62', 52.6, 0, 0.4], ['g', 'spg62', 35.4, 0, 0.4], ['g', 'spg62', 30, 0, 0.4], ['g', 'slq32v3', 50, 0.64, 0.2], ['o', [45], 0.8, 8, 0.4],
  ],
  guns: [['us8_71', 74.6, 0, 0.1], ['sm2mk26', [82.6, 20.4], 0, 0.1], ['harpoon', [44.4, 46.6], 0.34, 0.1], ['phalanx', 48.8, 0.5, 0.1], ['mk32', 30, 0.86]], air: [['sh60', 2]],
};

export const PLANS_USA_NEVER: Plan[] = [freedom, freedomMMC, mmsc, independence, independence10, austal, scs, vss, arsenal, csgn];
