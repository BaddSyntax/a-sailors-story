import type { DeckSpec, Spot } from './deck.ts';
import type { Plan } from './shipplan.ts';

/* European and South American aircraft carriers. Side view and deck plan from the drawings in Conway where the book has them; Béarn and Aquila from photographs, Charles de Gaulle, Cavour and Juan Carlos I from published figures. */
/** Rules for a deck with jump jets: they roll towards the ski jump along the line `y`, land on the marks, and helicopters stand on the other side. All in metres from amidships. */
const jump = (y: number, marks: number[], from: number, ramp: [number, number, number], helo: [number, number, string][], park: [number, number][]): Partial<DeckSpec> => ({
  lane: y - 1, lanes: [y - 4, y + 2, y - 7, y + 4], sto: true, ramp, pads: marks.map((x): Spot => ({ x, y, r: 0, t: 'av8b' })), launch: [{ x: from, y, r: 0, run: +(ramp[1] - from - 1).toFixed(1) }], land: { x: marks[marks.length - 1] - 18, y, r: 0, run: 40 }, helo: helo.map(([x, v, t]): Spot => ({ x, y: v, r: 0, t })), park: park.map(([x, v]): Spot => ({ x, y: v, r: 1.15, t: 'av8b' })), fwd: undefined,
});
const CLEMENCEAU: Plan = {
  id: 'clemenceau', name: 'Clemenceau', cls: 'Clemenceau class', nation: 'France', type: 'CV', year: 1980, dim: [265, 31.7, 8.6], t: [22000, 32780], kts: 32, power: '126,000 shp, 2 shafts', crew: 1338, range: '7,500 nm at 18 kts', arm: [0, 45, 0, 0.3], num: 'R98',
  blurb: 'The first carrier France designed and finished as one, small for her jets but in steady use for thirty-six years. Clemenceau and her sister Foch took turns off Lebanon, Djibouti and the former Yugoslavia.',
  air: [['superetendard', 15], ['crusaderfn', 8], ['alize', 8], ['etendard', 4], ['superfrelon', 2], ['alouette3', 2]],
  hull: { z: [0, 11, 5, 13, 100, 13], rake: 11, over: 8, bow: 'raked', stern: 'transom', ports: 1, sd: 0.7, sw: 0.2, form: 'cr' },
  fd: {
    z: 15.5, port: [1.2, 9.2, 3, 10.8, 17, 13.8, 26, 16.2, 33, 17.8, 38, 19, 52, 23.4, 63.4, 23.6, 64, 13, 90, 12.6, 94, 11, 96.4, 8.6, 97, 6], star: [1.2, 10, 3.4, 18.6, 11, 17.2, 13, 15.8, 31, 15.8, 33.6, 22.4, 42, 22.4, 44, 20.6, 66, 20.6, 69.4, 19, 69.8, 14.2, 88, 14.2, 94, 12, 96.4, 8.8, 97, 6],
    hangar: [18, 76, 11.5, 7.4], sides: 'hull', flare: 9, lifts: [[37.8, -16.8, 17, 11], [67.3, -4.4, 16.6, 11.4]], angle: [1.5, -7.7, 8], wires: 4, cats: [[72.5, 4.2, 0], [37, 12.4, 6.8]], park: 12, gal: [[11, 22, 0, 5.5, 2.4], [70, 78, 0, 5.5, 2.4]], num: '98',
    isle: [-14.2, [['h', 44.8, 60.6, 3.4, 5.4], ['h', 47.4, 60.4, 3.2, 3.6], ['h', 51.8, 58.6, 2.8, 5.4], ['f', 50, 31, 7, 4.2, { cap: 'slant', base: 0.4 }], ['b', 57, 60.6, 3.6, 'late', 2, { top: 25.4 }], ['g', 'spn35', 45.8, 0, 0.3], ['m', 55.4, 54, 'pole', { at: 45, r: 1.8, yards: [48, 6, 41, 3], arms: [44.6, 4] }], ['g', 'drbv23', 55.4, 0, 45.4], ['g', 'drbi10', 57.6, 0, 0.8], ['g', 'drbi10', 47.8, 0, 0.6], ['m', 53.4, 42, 'pole', { at: 36, r: 1.2, yards: [39, 2] }], ['g', 'drbv50', 53.4, 0, 36.3]]],
  },
  parts: [],
  guns: [['fr100_55', [13.6, 18.4, 71.8, 76], 1]],
};
const DOORMAN: Plan = {
  id: 'doorman48', name: 'Karel Doorman (1958)', cls: 'Colossus class', nation: 'Netherlands', type: 'CV', year: 1958, dim: [211.3, 24.4, 7.6], t: [15892, 19896], kts: 23.5, power: '40,000 shp, 2 shafts', crew: 1462, range: '12,000 nm at 14 kts', num: 'R81',
  blurb: 'Once HMS Venerable, rebuilt from 1955 with an angled deck, a steam catapult and an island like no other, carrying a full set of Dutch radars. After a boiler room fire in 1968 she was sold to Argentina.',
  air: [['seahawk', 10], ['avenger', 14], ['ho4s', 2]],
  hull: { z: [0, 8, 4, 8.4, 5, 10.4, 100, 10.8], rake: 7, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.6, sw: 0.16, form: 'cr' },
  fd: {
    z: 12, port: [0.4, 11.8, 39.5, 11.8, 47, 14.4, 50, 16.6, 66.6, 16.4, 68, 14.8, 75.6, 14.6, 76.4, 11.5, 88, 11.2, 93, 9.8, 96.5, 8], star: [0.4, 13.6, 6, 11.8, 43.5, 11.8, 46.4, 16.8, 67.6, 16.8, 70, 12, 86, 11.6, 93, 10, 96.5, 7.6],
    hangar: [18, 80, 8, 5.4], sides: 'hull', flare: 7, lifts: [[25.9, 0.2, 13.7, 10.6], [71.6, -1.2, 13.7, 10.6]], angle: [1, -4, 7], wires: [12, 14.5, 17, 19.5, 22, 30], bare: 1, cats: [[70, 6.6, 0]], park: 9, gal: [[17.4, 25, 0, 3, 1.6], [77.4, 84, 0, 3, 1.6], [46, 49.4, 1, 3, 1.6]],
    isle: [-13.4, [['h', 49.4, 65, 2.5, 3], ['h', 50, 61.6, 2.3, 3], ['b', 57.8, 64, 2.6, 'late', 1, { top: 21.4 }], ['f', 54, 31.4, 4.6, 3, { cap: 'flat', base: 0.4 }], ['m', 57.2, 42.4, 'lattice', { at: 42, r: 1.8, k: 0.5, yards: [37, 4], arms: [37, 2.4] }], ['g', 'lw01', 57.2, 0, 42.4], ['m', 55, 32, 'pole', { at: 31.6, r: 1.4, yards: [] }], ['g', 'lw02', 55, 0, 32], ['g', 'da02', 58.3, 0, 37], ['g', 'vi01', 50.8, 0, 0.4], ['g', 'vi01', 60.8, 0, 0.6], ['g', 'zw01', 63, 0, 1.4]]],
  },
  parts: [],
  guns: [['uk40s', [18.6, 23.6, 78.8, 82.6], 1], ['uk40s', 48, 1, 0, { side: 1 }], ['uk40s', [47.4, 66.2, 68], 1.2, 0.1, { side: -1 }]],
};
export const PLANS_EUROPE_CV: Plan[] = [
  CLEMENCEAU,
  {
    ...CLEMENCEAU, id: 'foch', name: 'Foch', year: 1990, num: 'R99', blurb: 'The younger sister, floated into the world twice because her hull was begun at Saint-Nazaire and finished at Brest. Two Crotale launchers replaced half her guns in the 1980s, and she was the first French ship to fly the Rafale.',
    air: [['superetendard', 18], ['crusaderfn', 8], ['alize', 6], ['etendard', 3], ['panther', 2]], fd: { ...CLEMENCEAU.fd!, num: '99' }, guns: [['fr100_55', [13.6, 18.4], 1, 0, { side: 1 }], ['fr100_55', [71.8, 76], 1, 0, { side: -1 }], ['crotale', 16, 1, 0, { side: -1 }], ['crotale', 74, 1, 0, { side: 1 }]],
  },
  {
    ...CLEMENCEAU, id: 'saopaulo', name: 'São Paulo (2001)', nation: 'Brazil', year: 2001, kts: 30, num: 'A12', blurb: 'Foch under her second flag, bought in 2000 to replace the old Minas Gerais and give the Brazilian navy its first jets. Fires and worn machinery kept her in port for most of her years.',
    air: [['a4', 14], ['sh3', 6]], fd: { ...CLEMENCEAU.fd!, num: '12' }, guns: [['simbad', [14, 74], 1]],
  },
  DOORMAN,
  {
    ...DOORMAN, id: 'mayo25', name: 'Veinticinco de Mayo', nation: 'Argentina', year: 1982, kts: 24, power: '42,000 shp, 2 shafts', crew: 1250, num: 'V2', blurb: 'The former Karel Doorman, with new boilers from an unfinished sister. On 2 May 1982 she was ready to send her Skyhawks against the British fleet, but the wind was too light for a loaded take-off.',
    air: [['a4q', 8], ['s2ar', 6], ['sh3ar', 4], ['alouette3', 1]], fd: { ...DOORMAN.fd!, cats: [[70, 8.2, -1]] }, guns: [['uk40s', [18.6, 23.6, 78.8], 1], ['uk40s', 48, 1, 0, { side: 1 }], ['uk40s', 68, -1.2, 0.1, { side: -1 }]],
  },
  {
    ...DOORMAN, id: 'minasgerais', name: 'Minas Gerais (1973)', nation: 'Brazil', year: 1973, dim: [211.2, 24.5, 7.5], t: [15890, 19890], kts: 24, crew: 1300, num: 'A11', blurb: 'Once HMS Vengeance, rebuilt at Rotterdam with an angled deck and steam catapult. The air force flew her Trackers and the navy her helicopters, a treaty between services that lasted for decades.',
    air: [['s2', 7], ['sh3', 5]],
    fd: {
      z: 12, port: [0.4, 11, 1.6, 12.8, 25, 12.8, 36, 15.6, 47.4, 18.2, 68.4, 18, 70.6, 12.6, 88, 10.8, 93, 10.4, 98.6, 10.4], star: [0.4, 14.8, 14.5, 15.6, 22, 11.8, 42.6, 11.8, 47.6, 17.8, 66, 17.8, 90, 11.6, 98.6, 11], hangar: [18, 80, 8, 5.4], sides: 'hull', flare: 7, lifts: [[26.1, 0.5, 13.7, 11], [72.8, -0.8, 13.7, 11]],
      angle: [1, -3.6, 7.5], wires: [8.7, 12.6, 17.8, 22.1, 31.4, 36], bare: 1, cats: [[72.6, 8.6, -1]], park: 7, gal: [[45, 48.4, 1, 4, 1.6]],
      isle: [-12.8, [['h', 50.4, 64.4, 2.7, 4], ['h', 51, 63.4, 2.4, 3.6], ['b', 60, 64.4, 2.7, 'late', 1, { top: 22 }], ['f', 55, 25.6, 5.2, 3, { cap: 'slant', base: 0.4 }], ['m', 58, 40, 'lattice', { at: 39.4, r: 1.8, k: 0.5, yards: [33, 4], arms: [33, 2.4] }], ['g', 'sps4', 58, 0, 39.6], ['g', 'sps12', 59.1, 0, 33], ['g', 'sps8', 61.8, 0, 1], ['g', 'mk63', 52, 0, 0.3]]],
    },
    guns: [['us40q', [49, 65.6], 1.05, 2, { side: -1 }], ['us40q', 46.6, 1, 0, { side: 1 }]],
  },
  {
    ...DOORMAN, id: 'arromanches', name: 'Arromanches', nation: 'France', year: 1960, dim: [211.2, 24.5, 7.2], t: [14000, 17900], kts: 25, crew: 1400, range: '12,000 nm at 14 kts', num: 'R95', blurb: 'HMS Colossus, first lent and then sold to France, and the only French carrier in the thick of the war in Indochina. With a slight angle to her deck she ended her days training the pilots of Clemenceau and Foch.',
    air: [['corsair', 8], ['alize', 9], ['sh34', 2]],
    fd: {
      z: 12.8, port: [0.3, 12.3, 17, 12.8, 45, 12.8, 52, 14.4, 60, 16.4, 72, 19.2, 86.2, 19.2, 87.2, 12.6, 92, 12, 97, 10, 99, 8.8], star: [0.3, 12, 40, 12, 48, 12.6, 50, 16.4, 79.4, 16.2, 80.6, 12, 90, 12, 95, 10.6, 99, 8.4], hangar: [18, 82, 8, 6], sides: 'hull', flare: 7.4, lifts: [[26.6, 0.4, 15, 11.8], [75.6, 0.1, 15, 11.8]],
      angle: [1, -3, 4], wires: [10, 13, 16, 19, 22.2], bare: 1, cats: [[79.6, 7.6, -3.4]], park: 9,
      isle: [-13.2, [['h', 49.4, 67.4, 2.6, 1.2], ['h', 51.6, 64.8, 2.4, 4.4], ['b', 60.6, 64.8, 2.7, 'slab', 2, { top: 24 }], ['f', 56.4, 27, 6, 3, { cap: 'band', base: 0.4 }], ['m', 59.6, 47, 'tripod', { at: 37.6, r: 1.6, legs: 2.6, yards: [35, 4], arms: [37.4, 2.4] }], ['g', 'drbv22', 60.7, 0, 37.4], ['g', 'drbv11', 52.4, 0, 0.6]]],
    },
    guns: [],
  },
  {
    id: 'gzeppelin', name: 'Graf Zeppelin (1942 design)', cls: 'Graf Zeppelin class', nation: 'Germany', type: 'CV', year: 1942, flush: 1, dim: [262.5, 31.5, 8.5], t: [28090, 33550], kts: 35, power: '200,000 shp, 4 shafts', crew: 1760, range: '8,000 nm at 19 kts', arm: [89, 38, 38, 0.25],
    blurb: 'The only German carrier ever launched, stopped when she was nearly ready and never finished. Her sixteen 15 cm guns stood in pairs in eight casemates low at the corners of the hull, not in turrets; they were taken out in 1942 for batteries ashore, and she is shown here with them as designed.',
    air: [['bf109', 12], ['ju87', 28]],
    hull: { z: [0, 8.8, 8.4, 9, 9, 14.4, 92, 14.4, 92.6, 11, 100, 11.6], rake: 13, bow: 'clipper', stern: 'cruiser', ports: 1, sd: 0.55, sw: 0.12, form: 'cr' },
    fd: {
      z: 15.6, port: [1.6, 6, 5, 10.4, 12, 12.8, 25, 13.6, 78, 13.6, 88, 11.6, 94.6, 9.6], star: [1.6, 6, 5, 10.4, 12, 12.8, 25, 13.6, 41, 13.6, 44, 16, 82, 16, 88, 11.6, 94.6, 9.6], hangar: [13, 80, 9.5, 8], sides: 'hull', flare: 12, lifts: [[21, 0, 13, 14], [46, 1.4, 13, 14], [75, 0, 13, 14]], ropes: [8, 11, 14, 17], cats: [[84, 5.4, 0], [84, -5.4, 0]], park: 12,
      gal: [[36, 41, 1, 3, 1.6], [50, 55, 1, 3, 1.6], [62, 67, 1, 3, 1.6], [34, 42, -1, 3, 1.6]],
      isle: [-12.8, [['h', 50.4, 73, 2.4, 3], ['h', 54.8, 68.4, 2.2, 2.4], ['f', 57.8, 28, 12, 4.2, { cap: 'slant', base: 0.4 }], ['m', 62.2, 41, 'tower', { at: 37.6, r: 1.9, yards: [31, 3] }], ['g', 'derange6', 62.2, 0, 37.8], ['m', 60.6, 51, 'pole', { yards: [44, 3] }], ['b', 62.8, 66.4, 2.4, 'turm', 1, { top: 24.6 }], ['g', 'sl8', 51.4, 0, 0.6], ['g', 'sl8', 53.6, 0, 0.6], ['g', 'sl8', 65.2, 0, 0.8], ['g', 'sl8', 69.6, 0, 0.6], ['m', 72.2, 41, 'pole', { yards: [34, 3] }]]],
    },
    parts: [],
    guns: [['de15_48tc', [18.6, 22.4, 82, 85.6], 1, -2.2], ['de105_65', [44.6, 47.2, 49.8], 0.82, 0.2, { side: -1 }], ['de105_65', [74.6, 77.4, 80.2], 0.82, 0.2, { side: -1 }], ['de37', [37.4, 39.8, 51.4, 53.8, 63.4, 65.8], 1, 0, { side: 1 }], ['de37', [36, 40], 1, 0, { side: -1 }], ['de20q', 96.6, 0, 0.1, { z: 11.4 }]],
  },
  {
    id: 'bearn', name: 'Béarn', cls: 'Béarn', nation: 'France', type: 'CV', year: 1939, dim: [182.6, 27.13, 9.3], t: [22146, 28400], kts: 21.5, power: '22,500 shp turbines and 15,000 ihp reciprocating, 4 shafts', crew: 875, range: '6,000 nm at 10 kts', arm: [83, 70, 70, 0.3],
    blurb: 'The hull of an unfinished battleship with a flight deck on top, for two decades the only French carrier. Too slow to hunt with the fleet by 1939, she fetched aircraft from America instead.',
    air: [['vindicator', 12], ['ln401', 10]],
    hull: { z: [0, 9.6, 6, 9.8, 7, 14, 92, 14, 93, 11, 100, 11.4], rake: 1, bow: 'plumb', stern: 'cruiser', ports: 2, sd: 0.55, sw: 0.14, form: 'bb' },
    fd: {
      z: 15.6, port: [0.8, 7, 5, 11, 14, 13.6, 82, 13.6, 92, 11.6, 99, 8.6], star: [0.8, 7, 5, 11, 14, 13.6, 42, 13.6, 44, 20.6, 62, 20.6, 64, 13.6, 82, 13.6, 92, 11.6, 99, 8.6], hangar: [16, 84, 9.6, 7.8], sides: 'hull', flare: 11, lifts: [[18, 0, 8.2, 12.2], [42, 0, 15.2, 15.2], [70, 0, 15.2, 15.2]], ropes: [6, 9, 12, 15], park: 9, gal: [[24, 32, 0, 3, 1.6], [66, 80, 0, 3, 1.6], [33.6, 40.4, -1, 3, 1.6]],
      isle: [-16.8, [['h', 45, 61, 3.2, 3.4], ['h', 46, 60.6, 2.8, 3.6], ['f', 51, 34, 11, 5, { cap: 'flat', base: 0.4 }], ['b', 56, 60.6, 2.9, 'fr', 2, { top: 30 }], ['g', 'frdct5', 58, 0, 0.6], ['m', 60, 49, 'pole', { at: 42, r: 1.2, yards: [45, 4, 38, 3] }]]],
    },
    parts: [],
    guns: [['fr155_50c', [10, 14.6, 81, 85.6], 1, -3], ['fr75_50', [25.8, 30.2, 67.6], 1], ['fr37s', [28, 71, 74, 77], 1], ['fr13q', [35, 39], 1, 0, { side: -1 }]],
  },
  {
    id: 'aquila', name: 'Aquila (1943)', cls: 'Aquila', nation: 'Italy', type: 'CV', year: 1943, dim: [231.4, 29.4, 7.31], t: [23130, 28350], kts: 30, power: '151,000 shp, 4 shafts', crew: 1408, range: '5,500 nm at 18 kts', arm: [0, 80, 0, 0.25],
    blurb: 'An Atlantic liner turned into a fleet carrier, with the engines of two cruisers and a shell of concrete against torpedoes. She was almost ready when Italy left the war, and never sailed as a warship.',
    air: [['re2001', 37], ['g50', 4]],
    hull: { z: [0, 10.6, 7, 11, 8, 13.5, 94, 13.5, 95, 12.6, 100, 13], rake: 9, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.55, sw: 0.14, form: 'cr' },
    fd: {
      z: 17, port: [4, 8, 8, 11.4, 16, 12.7, 82, 12.7, 90, 11.4, 97.6, 9], star: [4, 8, 8, 11.4, 16, 12.7, 42, 12.7, 44, 16.6, 66, 16.6, 68, 12.7, 82, 12.7, 90, 11.4, 97.6, 9], hangar: [13, 82, 9, 9.4], sides: 'hull', flare: 11, lifts: [[42, 0, 15, 13], [72, 0, 15, 13]], ropes: [9, 12, 15, 18, 21], cats: [[84, 4.4, 0], [84, -4.4, 0]], park: 12,
      gal: [[20, 34, 0, 4, 3.4], [72, 84, 0, 4, 3.4], [48, 58, 1, 3, 1.6], [34.6, 39.8, -1, 3, 1.6], [66.6, 71.6, -1, 3, 1.6]],
      isle: [-13.4, [['h', 45, 64.6, 2.6, 3.2], ['h', 47, 63, 2.4, 3], ['f', 53, 34, 13, 4.4, { cap: 'slant', base: 0.4 }], ['b', 58.6, 62.6, 2.5, 'it', 2, { top: 32 }], ['g', 'itdct', 60.6, 0, 0.4], ['m', 57.8, 45, 'pole', { yards: [39, 4] }]]],
    },
    parts: [],
    guns: [['it135_45', [22, 26.6, 75.6, 80.2], 1], ['it65_64', [24.4, 29.4, 32, 73.4, 77.8, 82.6], 1], ['it20t', [49.6, 52, 54.4, 56.8], 1, 0, { side: 1 }], ['it20t', [36, 38.4, 68, 70.4], 1, 0, { side: -1 }]],
  },
  {
    id: 'cdgaulle', name: 'Charles de Gaulle (2010)', cls: 'Charles de Gaulle', nation: 'France', type: 'CV', year: 2010, dim: [261.5, 31.5, 9.43], t: [37085, 42500], kts: 27, power: '83,000 shp, 2 reactors, 2 shafts', crew: 1950, range: 'Unlimited, 45 days of supplies', arm: [0, 60, 0, 0.35], num: 'R91',
    blurb: 'The only nuclear-powered carrier outside the American navy, with steam catapults of American pattern. Her island stands far forward so that the two lifts lie sheltered behind it.',
    air: [['rafale', 10], ['superetendard', 12], ['e2', 2], ['panther', 2], ['alouette3', 2]],
    hull: { z: [0, 13.4, 100, 14.2], rake: 13, bow: 'raked', stern: 'transom', ports: 0, sd: 0.85, sw: 0.4, form: 'cr' }, smooth: 1,
    fd: {
      z: 16, port: [1.8, 17, 17, 17.6, 32, 24.6, 54, 25.6, 71, 31.6, 75.2, 31.4, 78.4, 14.6, 90, 11.6, 99.6, 8.4], star: [1.8, 16, 3.4, 18.6, 8.8, 18.8, 10.4, 27.2, 22.6, 28.8, 24, 32.4, 56, 32.4, 57, 30.6, 74, 30.6, 77, 27.6, 82.6, 23.6, 99.6, 19.8], hangar: [18, 74, 14.6, 7.6], sides: 'hull', flare: 7, lifts: [[28, -26.2, 19, 12.4], [51.4, -26.2, 19, 12.4]], angle: [1.8, -8.3, 8.4], wires: 3, cats: [[66.8, 3, -0.6], [40, 19, 2.3]], park: 16, num: '91',
      gal: [[11.6, 16, 1, 4, 2], [77.6, 82, -1, 5, 2.6], [4, 7.4, 0, 3, 2]],
      isle: [-23, [['h', 60, 74.4, 6.2, 7.4, { lean: 0.6 }], ['h', 60, 70.4, 5.6, 9, { lean: 0.5 }], ['b', 66, 71.6, 5.8, 'mod', 1, { top: 36 }], ['h', 62.8, 66, 3.4, 3.6, { lean: 0.3 }], ['m', 64.2, 53, 'tower', { at: 51, r: 2.4, yards: [] }], ['m', 63, 70, 'pole', { yards: [64, 3] }], ['g', 'drbj11', 64.2, 0, 51.2], ['g', 'syracuse', 61.4, 2.4, 0.3], ['g', 'syracuse', 61.4, -2.4, 0.3], ['g', 'arabel', 68, 0, 0.8], ['m', 60.7, 42, 'pole', { at: 39, r: 1.4, yards: [] }], ['g', 'drbv26', 60.7, 0, 39.2]]],
    },
    parts: [],
    guns: [['aster15q', [12.8, 14.8], 1, 0, { side: 1 }], ['aster15q', [78.8, 80.8], 1, 0, { side: -1 }], ['sadral', 5.7, 1]],
  },
  {
    id: 'garibaldi85', name: 'Giuseppe Garibaldi (1995)', cls: 'Giuseppe Garibaldi', nation: 'Italy', type: 'CV', role: 'Light carrier', year: 1995, dim: [180.2, 23.8, 6.7], t: [10000, 13850], kts: 29.5, power: '80,000 shp, 4 gas turbines, 2 shafts', crew: 825, range: '7,000 nm at 20 kts', arm: [0, 0, 0, 0.15], num: '551',
    blurb: 'Completed in 1985 with a ski jump, although a law of 1923 still gave every Italian aircraft with fixed wings to the air force. Only when it was changed could the navy buy its Harriers.',
    air: [['av8b', 8], ['sh3', 5]],
    hull: { z: [0, 6.6, 3.4, 6.8, 4, 11.4, 100, 11.8], rake: 8, bow: 'raked', stern: 'transom', ports: 1, sd: 0.85, sw: 0.4, ent: 0.33, form: 'cr' },
    fd: {
      z: 13, port: [3.5, 10, 8, 12.8, 12, 14.4, 20, 14.8, 40, 15.4, 62, 15.4, 78, 14.4, 82, 10, 99.4, 7.8], star: [3.5, 9.6, 8, 12.8, 14, 15, 30, 16.2, 72, 16.2, 78, 15.4, 82, 10.4, 99.4, 8.8], hangar: [18, 81, 8, 6], sides: 'hull', flare: 6.4, gal: [[4.6, 8, 1, 4, 2]], marks: 'plain', lifts: [[25.8, -5, 18, 10.4], [74.4, -4, 18, 9.6]],
      isle: [-9.8, [['h', 33, 39, 3.6, 5.4], ['h', 39, 63.4, 4.2, 8.2], ['h', 63.4, 69, 3.6, 5.4], ['h', 45, 62, 3.4, 4.2], ['b', 58.4, 63, 4, 'late', 1, { top: 25.4 }], ['f', 42.4, 28.8, 9, 6, { cap: 'flat' }], ['m', 49, 45, 'tower', { at: 36, r: 1.6, yards: [40, 3] }], ['g', 'ran10', 49, 0, 36.2], ['m', 56.4, 45, 'tower', { at: 39.6, r: 1.5, yards: [42, 4] }], ['g', 'spq2', 56.4, 0, 39.8], ['g', 'sps52c', 46.8, 0, 2], ['g', 'ran3l', 60, 0, 1.2], ['g', 'rtn30', 36.4, 0, 0.6], ['g', 'rtn20', 62.4, 1.6, 0.3]]],
      spec: jump(7.8, [16, -18, -52], -40, [57, 89, 1.9], [[-74, -6.6, 'sh3']], []),
    },
    parts: [],
    guns: [['aspide', [33.6, 67], 0.82, 0.1, { side: -1 }], ['it40t', [31.8, 70.2], 1.1, 0.1, { side: -1 }], ['it40t', 1.8, 0, 0.1, { z: 6.7 }], ['otomat', 5.6, 1, 0, { side: 1 }]],
  },
  {
    id: 'cavour09', name: 'Cavour (2009)', cls: 'Cavour', nation: 'Italy', type: 'CV', year: 2012, dim: [244, 29.5, 8.7], t: [22290, 27900], kts: 28, power: '118,000 shp, 4 gas turbines, 2 shafts', crew: 830, range: '7,000 nm at 16 kts', arm: [0, 0, 0, 0.15], num: '550',
    blurb: 'Carrier and transport in one, with a hangar floor strong enough for tanks. In 2010 she went to the Caribbean loaded with field hospitals and engineers after the earthquake in Haiti.',
    air: [['av8b', 10], ['merlin', 6]],
    hull: { z: [0, 11.9, 100, 11.9], rake: 12, bow: 'raked', stern: 'transom', ports: 0, sd: 0.9, sw: 0.4, ent: 0.33, run: 0.42, form: 'cr' }, smooth: 1,
    fd: {
      z: 14.6, port: [0.6, 14.4, 10, 16.6, 30, 17.6, 74, 17.6, 82, 15, 99.4, 10.6], star: [0.6, 14.4, 10, 17, 24, 19.4, 72, 19.4, 80, 14, 99.4, 9], hangar: [16, 78, 10.5, 6.6], sides: 'hull', flare: 7, marks: 'plain', lifts: [[30, -20.8, 18, 14], [71.2, -5, 21, 13.4]], num: '550', gal: [[4, 10, 1, 4, 2], [10.8, 15.4, 1, 4.6, 2.6], [74, 85, -1, 5, 2.6]],
      isle: [-13.4, [['h', 37, 66, 5.4, 8, { lean: 0.6 }], ['h', 39, 47, 4.4, 5, { lean: 0.5 }], ['h', 54, 65.4, 4.6, 4.4, { lean: 0.5 }], ['b', 59, 64.8, 4.8, 'mod', 1, { top: 30 }], ['f', 44.6, 30.4, 8, 5, { cap: 'flat' }], ['f', 52.4, 29, 5, 4.6, { cap: 'flat', base: 0.4 }], ['m', 58, 45, 'tower', { at: 42, r: 2.4, yards: [38, 3] }], ['g', 'empar', 58, 0, 42.2], ['m', 41.6, 38, 'tower', { at: 35.6, r: 2.2, yards: [33, 3] }], ['g', 'ran40l', 41.6, 0, 35.8], ['g', 'rtn30', 62, 2, 0.4], ['g', 'rtn30', 38, 0, 0.4]]],
      spec: jump(8.4, [20, -22, -64], -40, [82, 120, 4.2], [[-68, -7, 'merlin'], [72, -6, 'merlin']], [[-104, -10], [-88, -13]]),
    },
    parts: [],
    guns: [['aster15q', [5.8, 8.2], 1, 0, { side: 1 }], ['aster15q', [76.4, 79.6], 1, 0, { side: -1 }], ['it76sr', 83, 1, 0, { side: -1 }], ['it76sr', 13, 1, 0, { side: 1 }]],
  },
  {
    id: 'asturias', name: 'Príncipe de Asturias', cls: 'Príncipe de Asturias', nation: 'Spain', type: 'CV', role: 'Light carrier', year: 1990, dim: [195.9, 24.3, 8.3], t: [15912, 16700], kts: 26, power: '46,400 shp, 2 gas turbines, 1 shaft', crew: 763, range: '6,500 nm at 20 kts', num: 'R11',
    blurb: 'Built at Ferrol to an American study for a cheap sea control ship that the United States Navy never ordered. She replaced the wartime carrier Dédalo and flew Harriers for a quarter of a century.',
    air: [['av8b', 10], ['sh3', 8], ['ab212', 2]],
    hull: { z: [0, 7.4, 8.8, 7.4, 9.4, 12.2, 100, 12.4], rake: 5, bow: 'raked', stern: 'transom', ports: 1, sd: 0.85, sw: 0.4, ent: 0.4, run: 0.42, form: 'cr' },
    fd: {
      z: 14, port: [4.2, 7, 10.4, 8.4, 12.8, 16, 47, 16, 60, 15.4, 74, 14.8, 88, 11.2, 99.4, 8], star: [4.2, 8.4, 10.4, 10, 12.8, 17, 20, 17.6, 45, 17, 62, 16, 74, 14.6, 88, 10.6, 99.4, 7.6], hangar: [13, 76, 8.6, 6.4], sides: 'hull', flare: 6.4, open: 9.2, marks: 'plain', lifts: [[8.6, 0, 14.6, 13.4], [52.4, -6.3, 18.4, 10.2]], gal: [[72.4, 76.4, 0, 4, 1]],
      isle: [-12.6, [['h', 29.4, 44.4, 3, 5], ['h', 31, 44, 2.7, 3.2], ['f', 33, 27.4, 9, 4.4, { cap: 'flat', base: 0.4 }], ['b', 39.6, 44, 3, 'late', 1, { top: 24.6 }], ['h', 26.4, 29.4, 2.2, 3.6], ['g', 'spn35', 27.8, 0, 0.2], ['m', 41.6, 40, 'lattice', { at: 36, r: 1.8, k: 0.6, yards: [33, 4], arms: [36.4, 2] }], ['g', 'sps52c', 42.6, 0, 36.4], ['m', 36.8, 36, 'pole', { at: 32, r: 1.2, yards: [34, 3] }], ['g', 'sps55', 36.8, 0, 32.2]]],
      spec: jump(6.6, [18, -20, -56], -50, [55, 97, 4.2], [[-61, -8.8, 'sh3'], [28, -9.4, 'sh3']], []),
    },
    parts: [],
    guns: [['meroka', 3, 0.7, 0], ['meroka', 74.4, 1]],
  },
  {
    id: 'juancarlos', name: 'Juan Carlos I', cls: 'Juan Carlos I class', nation: 'Spain', type: 'CV', role: 'Amphibious assault ship', year: 2011, dim: [230.8, 32, 6.9], t: [19300, 27079], kts: 21, power: '26,500 shp, gas turbine and diesels, 2 electric pods', crew: 261, range: '9,000 nm at 15 kts', num: 'L61',
    blurb: 'The largest warship Spain has built, with a dock for landing craft under a deck for helicopters and Harriers. Australia and Turkey both built ships to her drawings.',
    air: [['av8b', 10], ['sh3', 4], ['ab212', 4]],
    hull: { z: [0, 16.2, 88, 16.2, 89, 15, 100, 15.4], rake: 11, bow: 'raked', stern: 'transom', ports: 0, sd: 0.95, sw: 0.6, ent: 0.36, form: 'cr' }, smooth: 1,
    fd: {
      z: 18, port: [0.6, 15.8, 76, 15.8, 88.4, 12.4], star: [0.6, 15.8, 76, 15.8, 82, 13, 88.4, 7], hangar: [14, 76, 11, 11], sides: 'hull', flare: 9, marks: 'plain', lifts: [[6, 0, 15, 14], [71.6, -6.4, 16, 11]], num: '61',
      isle: [-12.2, [['h', 33, 65, 3.6, 7.4, { lean: 0.4 }], ['h', 35, 44, 3.2, 3.4, { lean: 0.3 }], ['h', 53, 64, 3.4, 4, { lean: 0.3 }], ['b', 58.6, 63.6, 3.6, 'mod', 1, { top: 32.6 }], ['f', 46.6, 33, 6, 4.4, { cap: 'flat', base: 0.4 }], ['f', 50.4, 33, 6, 4.4, { cap: 'flat', base: 0.4 }], ['m', 56, 48, 'tower', { at: 41, r: 1.8, yards: [44, 3] }], ['g', 'lanza', 56, 0, 41.2], ['m', 39, 43, 'tower', { at: 36, r: 1.6, yards: [40, 3] }], ['g', 'scout', 39, 0, 36.2]]],
      spec: jump(6.6, [16, -20, -56], -50, [52, 88, 4.4], [[-80, -5, 'sh3'], [80, -4.5, 'sh3']], []),
    },
    parts: [],
    guns: [['uk20b', 2.4, 0.92], ['uk20b', 77, 0.96, 0.1, { side: 1 }]],
  },
  {
    id: 'sangiorgio87', name: 'San Giorgio (1987)', cls: 'San Giorgio class', nation: 'Italy', type: 'CV', role: 'Landing platform dock', year: 1992, dim: [133.3, 20.5, 5.25], t: [6687, 7665], kts: 21, power: '16,800 bhp, 2 diesels, 2 shafts', crew: 163, range: '7,500 nm at 16 kts', num: 'L9892',
    blurb: 'A small landing ship with a through deck and a flooding dock, paid for in part by the ministry for civil protection. Between exercises she and her sisters carried relief to earthquakes and refugees.',
    air: [['sh3', 3], ['ab212', 2]],
    hull: { z: [0, 8, 86, 8, 87, 8.6, 100, 9.2], rake: 8, bow: 'raked', stern: 'transom', ports: 1, sd: 0.95, sw: 0.6, form: 'cr' },
    fd: {
      z: 9.6, port: [3.5, 9.4, 80, 9.8, 86.4, 8.6], star: [3.5, 9.4, 80, 9.8, 86.4, 8.6], hangar: [16, 72, 7.4, 3.4], sides: 'hull', flare: 5, marks: 'plain', lifts: [[29, 2, 16, 6.4]],
      isle: [-6.2, [['h', 35.6, 58.4, 3.2, 5.2], ['h', 38, 55, 2.9, 3], ['b', 53.4, 58.4, 3.2, 'late', 1, { top: 17.6 }], ['f', 43.4, 21.6, 5, 3.4, { cap: 'slant', base: 0.4 }], ['m', 49, 33, 'lattice', { at: 30, r: 1.5, k: 0.5, yards: [27, 3] }], ['g', 'spq2', 49, 0, 30.2], ['g', 'rtn10', 53, 0, 0.4]]],
      spec: { lane: 4, lanes: [3, 5, 1, 6.5], launch: [{ x: -30, y: 4, r: 0, run: 60 }], land: { x: -44, y: 4, r: 0, run: 40 }, park: [], fwd: [], helo: [44, 22, -2, -52].map((x) => ({ x, y: 7, r: 0, t: 'sh3' })) },
    },
    parts: [],
    guns: [['it76_62m', 90, 0], ['us20', [62, 70], 0.86, 0.1, { side: -1 }]],
  },
];
