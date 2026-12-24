import type { Plan } from './shipplan.ts';
import { PLANS_BRITAIN } from './plans_britain.ts';
import { PLANS_BRITAIN_WW2 } from './plans_britain_ww2.ts';

/* Batches, groups and refits of British classes, two: ships of 1939 to 1945 and their cruisers after it. Measured from recognition drawings and photographs. */
const from = (id: string) => [...PLANS_BRITAIN, ...PLANS_BRITAIN_WW2].find((p) => p.id === id)!;
/** The plan's parts without those of some kinds and without some places, for a sister that differs there. */
const less = (p: Plan, kinds: string, at: number[] = []) => p.parts.filter((q) => !kinds.split(' ').includes(q[0]) && !at.includes(q[1] as number));
const HUNT = from('hunt2'), DIDO = from('dido'), FIJI = from('bermuda'), LEGION = from('legion'), TOWN = from('sheffield');

export const PLANS_BRITAIN_BATCHES_WAR: Plan[] = [
  {
    ...HUNT, id: 'atherstone40', name: 'HMS Atherstone', cls: 'Hunt class, Type I', year: 1940, dim: [85.3, 8.84, 3.8], t: [1000, 1450], kts: 28, crew: 147, range: '3,500 nm at 15 kts',
    batch: ['atherstone40', 'Type I', 'Only four guns, for the first of them proved dangerously top-heavy with six; two and a half feet narrower than the rest.'],
    blurb: 'First of the Hunts, inclined at her builders in 1940 and found close to capsizing. One gun mounting came off and ballast went in. Her torpedo boats and launches later took Commandos to St Nazaire.',
    num: 'L05', hull: { ...HUNT.hull, sd: 0.42 }, guns: [['uk4', [79.4, 24.6], 0, [1.2, 0.2]], ['ukpom4', 36.6, 0, 0.2], ['us20', [73.4], 0.66], ['dcrail', 3.4, 0.36], ['kgun', [9, 17.4], 0.78]],
  },
  {
    ...HUNT, id: 'talybont43', name: 'HMS Talybont', cls: 'Hunt class, Type III', year: 1943, t: [1050, 1590], crew: 168,
    batch: ['atherstone40', 'Type III', 'A pair of torpedo tubes amidships in place of the third gun, and an upright funnel.'],
    blurb: 'Hunts with a sting: two torpedo tubes for work against ships off France and in the Aegean. Talybont stood close in under the guns of Omaha beach on 6 June 1944.',
    num: 'L18', parts: [['h', 18.4, 31.4, 0.52, 3.2, { r: 2 }], ['h', 33.6, 38.6, 0.44, 3.4], ['h', 50.4, 53, 0.4, 1.8], ['h', 61.4, 74.6, 0.62, 2.2], ['b', 62, 72.4, 0.6, 'slab', 1, { top: 11 }], ['g', 't285', 63.8, 0, 0.4], ['f', 54.4, 11, 3.2, 2.5, { base: 0.6, cap: 'slant' }], ['m', 58, 22.6, 'tripod', { legs: 1.8, yards: [19, 2.4] }], ['g', 't286', 58, 0, 22.6], ['o', [57], 0.8, 7, 2.2], ['r', [67, 25], 0.7], ['v', [58.8], 0.36, 0.3]],
    guns: [['uk4', [79.4, 24.6], 0, [1.2, 0.2]], ['ukt2', 44.6, 0, 0.5], ['ukpom4', 36, 0, 0.2], ['us20', [73.4], 0.66], ['us20', 14, 0.4], ['dcrail', 3.4, 0.36], ['kgun', [9, 17.4], 0.78]],
  },
  {
    ...DIDO, id: 'charybdis42', name: 'HMS Charybdis', cls: 'Dido class, 4.5-inch ships', year: 1942, t: [5600, 6975], crew: 530,
    batch: ['dido', '4.5-inch ships', 'Eight lighter 4.5-inch guns in open-backed shields, for want of 5.25-inch turrets.'],
    blurb: 'Dido herself wanted the new turrets and there were not enough, so Charybdis and Scylla took what guns could be found: the crews called them the toothless terrors. She was torpedoed off Brittany in October 1943.',
    num: '88', parts: [['h', 16.6, 34.4, 0.46, 2.6, { deck: 1 }], ['h', 28.4, 33.6, 0.32, 2.3], ['h', 35, 57.6, 0.4, 2.2], ['h', 59, 80.6, 0.46, 2.5, { deck: 1 }], ['h', 59.4, 71.6, 0.46, 2.6, { r: 1 }], ['b', 60, 67.4, 0.46, 'slab', 1, { top: 15 }], ['g', 't284', 64.4, 0, 1], ['g', 't285', 60.7, 0, 1.6], ['g', 't285', 30, 0, 1], ['f', 38, 17.4, 4.8, 3.3, { rake: 1.2, base: 1 }], ['f', 53, 17.6, 4.8, 3.3, { rake: 1.2, base: 1 }], ['m', 57, 36.6, 'tripod', { legs: -2.4, yards: [30, 3.2] }], ['g', 't281', 57, 0, 36.6], ['m', 32.8, 29.6, 'tripod', { legs: -2.2, yards: [20, 3.2] }], ['g', 't281', 32.8, 0, 29.6], ['o', [48.4], 0.62, 9, 1], ['k', 43.2, 0, 6, 6], ['l', [41.8], 0.36, 1.4], ['v', [45.6, 50], 0.26, 0.4], ['w', 91, 0.8]],
    guns: [['uk45_45', [84.4, 77, 20.4, 12.8], 0, [0.4, 0.2, 0.2, 0.4]], ['ukpom4', 69.8, 0, 0.1], ['ukt3', 45, 0.74], ['ukpom4', 41.6, 0.3, 0.1], ['uk20t', [56.4, 36.4], 0.46], ['us20', [62, 7], 0.56]],
  },
  {
    ...FIJI, id: 'uganda44', name: 'HMCS Uganda', cls: 'Fiji class, Ceylon group', nation: 'Canada', year: 1944, t: [8875, 11110], crew: 920,
    batch: ['bermuda', 'Ceylon group', 'The third turret left out for a multiple pom-pom, with no catapult or aircraft.'],
    blurb: 'Mended in America after a guided bomb went right through her off Salerno, then handed to Canada. She left the Pacific in 1945 when her crew voted not to volunteer for the war against Japan.',
    num: '66', parts: [...less(FIJI, 'c k g m'), ['g', 't274', 68.6, 0, 0.8], ['g', 't285', 64, 0.44, 2], ['g', 't285', 29, 0, 0.1], ['m', 63.4, 36, 'tripod', { legs: 2.8, at: 26.4, r: 0, yards: [32, 4] }], ['g', 't293', 63.4, 0, 36], ['g', 't277', 61.4, 0, 2], ['m', 30.4, 33, 'tripod', { legs: -2.8, at: 22.6, r: 0, yards: [26.4, 3] }], ['g', 't281', 30.4, 0, 33], ['h', 47.6, 55.6, 0.34, 1.4], ['o', [51.6], 0.4, 10, 0.4]],
    guns: [['uk6_50t', [82.8, 77.2, 15.6], 0, [0.6, 0.6, 0.6]], ['uk4', [34.9, 41.8], 0.64], ['ukt3', 38.3, 0.8, -0.2], ['ukpom4', 59.8, 0.6, 0.1], ['ukpom4', 22.8, 0, 0.1], ['uk20t', [72, 45.4], 0.52], ['us20', [28.6, 4], 0.3]],
  },
  {
    ...TOWN, id: 'liverpool45', name: 'HMS Liverpool', cls: 'Southampton class, Gloucester group', year: 1945, dim: [180.3, 19, 6.55], t: [9400, 12330], kts: 32.3, power: '82,500 shp, 4 shafts', crew: 800, arm: [114, 32, 50],
    batch: ['sheffield', 'Gloucester group', 'Thicker turrets and nearly a foot more beam. As refitted, with six pom-poms where one turret, the catapult and the aircraft had been.'],
    blurb: 'Torpedoed twice from the air, losing her bow the first time, she spent more of the war in dock than at sea. Refitted without X turret, she flew the flag in the Mediterranean until 1952.',
    num: 'C11', parts: [...less(TOWN, 'c g m k'), ['g', 't274', 68.4, 0, 0.8], ['g', 't285', 64.3, 0, 3.8], ['g', 't285', 30.6, 0, 0.6], ['m', 63.2, 40, 'tripod', { rake: 1.4, legs: 2.6, at: 26, r: 0, yards: [35, 3] }], ['m', 34.8, 35.6, 'tripod', { rake: 1.8, legs: -2.6, at: 21, r: 0, yards: [30, 3] }], ['g', 't281', 34, 0, 35.6], ['g', 't293', 62.8, 0, 40], ['h', 50.4, 57.6, 0.34, 1.6]],
    guns: [['uk6_50t', [82, 77, 18.2], 0, [0.6, 0.6, 0.6]], ['uk4', [37.83, 42.23], 0.61, [0.6, 0.1]], ['ukpom4', 60.6, 0.62, 0.1], ['ukpom4', 52.4, 0.72, 0.1], ['ukpom4', [24.4, 28.6], 0, 0.1], ['uk40bof', [70.6], 0.6], ['us20', 47.6, 0.5], ['us20', 5, 0.3]],
  },
  {
    id: 'london41', name: 'HMS London', cls: 'London class, rebuilt', nation: 'Britain', type: 'CA', role: 'Heavy cruiser', year: 1941, dim: [192.9, 20.1, 6.9], t: [11015, 14578], kts: 32, power: '80,000 shp, 4 shafts', crew: 852, range: '9,120 nm at 12 kts', arm: [89, 35, 25],
    batch: ['kent26', 'London, rebuilt', 'Three raked funnels cut to two upright ones, a square bridge with hangars built into it and an armour belt, after the pattern of the Fiji class.'],
    blurb: 'The only County given a new face, and a ship that worked her hull rivets loose under the weight. In 1949 Chinese guns on the Yangtze hit her a dozen times as she tried to reach Amethyst.',
    num: '69', hull: { z: [0, 7.9, 100, 8.8], rake: 1.4, sd: 0.34, ports: 2, plank: true },
    parts: [['h', 21.4, 40, 0.42, 2.8, { deck: 1 }], ['h', 32.4, 39, 0.3, 2.6], ['h', 40, 58, 0.4, 2.4, { deck: 1 }], ['h', 58, 72, 0.72, 5.4, { deck: 1, ch: 0.7 }], ['h', 72, 79.6, 0.42, 2.8, { deck: 1 }], ['b', 64.4, 71.6, 0.5, 'slab', 2, { top: 21 }], ['g', 't284', 68.6, 0, 0.8], ['g', 't285', 65.6, 0, 1], ['g', 't285', 34.6, 0, 0.6], ['f', 45.4, 23.6, 5.6, 3.8, { base: 1 }], ['f', 60.4, 25, 5.6, 3.8], ['m', 63.6, 40, 'tripod', { legs: 2.6, at: 28, r: 0, yards: [34, 4] }], ['g', 't279', 63.6, 0, 40], ['m', 37.6, 36, 'tripod', { legs: -2.6, at: 24, r: 0, yards: [29, 3.4] }], ['g', 't279', 37.6, 0, 36], ['c', 53.4, 0, 16, 90], ['k', 49.6, 0.4, 5, 9, 0.4], ['o', [41], 0.84, 9, 0.6], ['l', [40.6, 49.4], 0.3, 1.8], ['v', [42.4, 57], 0.24, 0.45], ['w', 90, 0.9]],
    guns: [['uk8_50', [82.8, 75.4, 24.6, 17.4], 0, [0.6, 0.6, 0.6, 0.6]], ['uk4', [44.6, 48.6], 0.66], ['ukpom', 61, 0.5, 0.1], ['ukt4', 36.4, 0.76, -0.25], ['uk05q', 29.6, 0.3], ['us20', [73, 80], 0.52], ['us20', 6, 0.36]],
  },
  {
    id: 'renown45', name: 'HMS Renown', cls: 'Renown class, rebuilt', nation: 'Britain', type: 'BB', role: 'Battlecruiser', year: 1945, dim: [242, 31.3, 9.3], t: [30750, 36080], kts: 30, power: '120,000 shp, 4 shafts', crew: 1200, range: '6,580 nm at 18 kts', arm: [229, 127, 279, 0.4],
    batch: ['renown16', 'Rebuilt, 1939', 'New engines, armour and a tower bridge, twenty 4.5-inch guns in small turrets, and big guns that reach far farther.'],
    blurb: 'Rebuilt from the keel up in 1936-39, the fastest British capital ship. She drove off Scharnhorst and Gneisenau in a gale off Norway in April 1940 and outlived every other battlecruiser of the fleet.',
    num: '72', hull: { z: [0, 5, 29.6, 5, 29.6, 7.2, 70, 7.4, 100, 9.6], rake: 1.6, sd: 0.26 },
    parts: [['h', 21, 69.4, 0.42, 2.7, { deck: 1 }], ['h', 27, 35, 0.36, 2.6], ['h', 31.6, 35, 0.3, 2.4], ['h', 41, 56, 0.4, 2.6], ['h', 56, 66.4, 0.6, 8.6, { deck: 1, r: 1, rail: 2 }], ['b', 58.6, 65.8, 0.44, 'slab', 2, { top: 23.4 }], ['g', 't284', 63.4, 0, 0.6], ['g', 't285', 60.4, 0, 0.6], ['g', 't285', 33.4, 0, 0.3], ['f', 45, 25.4, 7.8, 5.2], ['f', 52.6, 25.4, 7.8, 5.2], ['m', 57.4, 44, 'tripod', { legs: -2.4, at: 33.6, r: 0, yards: [38, 4] }], ['g', 't281', 57.4, 0, 44], ['m', 31, 39, 'tripod', { legs: 2.2, at: 25, r: 0, yards: [32.6, 4] }], ['g', 't281', 31, 0, 39], ['k', 41.8, 0.42, 7, -8, 0.4], ['o', [38.4], 0.36, 14, 0.4], ['o', [40.8], 0.84, 10, 0.8], ['l', [49, 55], 0.34, 1.8], ['v', [38, 48.6], 0.24, 0.5], ['w', 87, 1.1]],
    guns: [['uk15_42a', [74.6, 67.8, 17.2], 0, [0.8, 3.6, 0.8]], ['uk45_45', [48, 51.6, 55.2], 0.72, 0.1], ['uk45_45', [24.2, 27.6], 0.74, 0.1], ['ukpom', 49.4, 0.36, 0.1], ['ukpom', 29, 0, 0.1], ['uk20t', [22.6, 24.6], 0.3], ['uk20t', [42, 57], 0.5], ['us20', [85, 6], 0.3]],
  },
  {
    ...LEGION, id: 'lookout42', name: 'HMS Lookout', cls: 'L and M classes', year: 1942, t: [1935, 2840], crew: 226,
    batch: ['lookout42', '4.7-inch ships', 'The design as meant: six heavy 4.7-inch guns in weatherproof turrets that rose to fifty degrees.'],
    blurb: 'The only one of the eight L-class destroyers left afloat in 1945. Her turrets were turned by power and closed to the sea, a comfort no British destroyer crew had known before.',
    num: 'G32', parts: [['h', 8.4, 20.6, 0.46, 2.6, { r: 2, rail: 2 }], ...LEGION.parts.slice(3).filter((q) => q[0] !== 'g'), ['g', 'ukddt', 65.6, 0, 0.2], ['g', 't285', 62.4, 0, 0.7], ['g', 't291', 55.9, 0, 26.4]],
    guns: [['uk47_50t', [82.6, 74.8, 14.6], 0, [0.4, 0.05, 0.05]], ['ukpom4', 47, 0, 0.1], ['ukt4', [28.6, 40], 0, 0.6], ['uk20t', 65, 0.82], ['us20', 34.4, 0.6, 1], ['dcrail', 2.6, 0.4], ['kgun', [24], 0.78]],
  },
  {
    id: 'barfleur44', name: 'HMS Barfleur', cls: 'Battle class, first group', nation: 'Britain', type: 'DD', year: 1944, dim: [115.5, 12.27, 4.62], t: [2325, 3300], kts: 35.75, power: '50,000 shp, 2 shafts', crew: 308, range: '4,400 nm at 20 kts',
    batch: ['barfleur44', 'First group', 'Eight Bofors guns aft and amidships, a 4-inch gun for star shell behind the funnel and eight torpedo tubes.'],
    blurb: 'Two turrets forward, and nothing aft but guns against aircraft. Barfleur alone of the class reached the war, in time to lie in Tokyo Bay at the surrender.',
    num: 'R80', hull: { z: [0, 3.6, 57.6, 3.6, 57.6, 5.8, 85, 6, 100, 7.4], rake: 3, ports: 1, plank: false },
    parts: [['h', 8.4, 23.4, 0.5, 2.6, { r: 2, rail: 2 }], ['h', 13.8, 21.6, 0.3, 1.2, { rail: 2 }], ['h', 58, 79, 0.52, 2.1, { r: 1, rail: 2 }], ['b', 57.8, 68.4, 0.54, 'slab', 1, { top: 12 }], ['t', 60, 0, 1.4, 1], ['g', 't275', 60, 0, 0.2], ['f', 50.4, 12.7, 4.5, 3, { rake: 1.2, base: 1 }], ['m', 54.9, 25.6, 'lattice', { r: 1, at: 20.6, yards: [22.6, 2.4] }], ['g', 't293', 56.4, 0, 20.6], ['m', 22.3, 15.6, 'pole', { yards: [12, 1.6] }], ['g', 't291', 22.3, 0, 15.6], ['h', 29.8, 34.4, 0.4, 2.9], ['h', 41.8, 47.4, 0.44, 1.8], ['o', [54.8], 0.8, 8, 1.8], ['r', [70.6], 0.62], ['v', [39.8, 48], 0.42, 0.3]],
    guns: [['uk45_4t', [83, 75], 0, [0.4, 0.3]], ['uk4_45h', 44.6, 0, 0.1], ['uk40h', [11, 18.6, 32], 0, 0.1], ['uk40s', 63, 0.84], ['ukt4', [26.6, 38], 0, 0.6], ['dcrail', 2.6, 0.4], ['kgun', [6], 0.7]],
  },
  {
    id: 'scorpion47', name: 'HMS Scorpion', cls: 'Weapon class', nation: 'Britain', type: 'DD', year: 1947, dim: [111.25, 11.6, 4.47], t: [1980, 2825], kts: 34, power: '40,000 shp, 2 shafts', crew: 255, range: '5,000 nm at 15 kts',
    batch: ['scorpion47', 'As completed', 'Ten torpedo tubes amidships, Squid aft and only small radars.'],
    blurb: 'The first British destroyers with boilers and engines set in turn along the keel, so that one hit could not stop them. The fore funnel climbs up inside the mast.',
    num: 'G64', hull: { z: [0, 2.8, 55.6, 2.8, 55.6, 5.5, 80, 5.7, 100, 7.4], rake: 3, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 11, 25.6, 0.5, 2.7, { r: 1, rail: 2 }], ['h', 35.6, 42, 0.44, 2.4, { rail: 2 }], ['h', 52, 56, 0.6, 5.2], ['h', 56, 79, 0.54, 2.6, { r: 1, rail: 2 }], ['f', 38.8, 12, 3, 2.6], ['f', 54.4, 14.6, 1.8, 1.8], ['m', 54.4, 27.6, 'lattice', { r: 1.6, at: 21.6, yards: [22, 3.6] }], ['g', 't293', 55.6, 0, 22], ['b', 57.4, 68, 0.5, 'slab', 1, { top: 12 }], ['g', 't275', 60, 0, 0.4], ['m', 26, 13.6, 'pole', { yards: [] }], ['o', [58], 0.86, 8, 1.6], ['r', [64], 0.62], ['v', [40.8], 0.3, 0.3], ['w', 90, 0.7]],
    guns: [['uk4_45m', [82, 72], 0, [0.2, 0.1]], ['uk40staag', [22.4, 14.6], 0, 0.1], ['uk40s', 66.4, 0.84], ['ukt5', [30.6, 47], 0, 0.6], ['squid', [7.6], 0.34, 0.1]], labels: { main: '4-inch guns' },
  },
  {
    id: 'tiger59', name: 'HMS Tiger', cls: 'Tiger class', nation: 'Britain', type: 'CL', year: 1959, dim: [169.3, 19.5, 7], t: [9550, 11700], kts: 31.5, power: '80,000 shp, 4 shafts', crew: 880, range: '6,500 nm at 13 kts', arm: [89, 51, 51],
    batch: ['tiger59', 'As completed', 'Four automatic 6-inch guns in two turrets and six 3-inch guns, every mounting with a radar director of its own.'],
    blurb: 'Fourteen years on the slip and in the basin, and the last cruiser of her kind in the Navy. In 1966 two prime ministers argued over Rhodesia in her cabin off Gibraltar.',
    num: 'C20', hull: { z: [0, 5, 56.4, 5, 56.4, 6.8, 100, 8.7], rake: 3, stern: 'transom', form: 'cr', ports: 2, plank: false },
    parts: [['h', 19, 41, 0.42, 2.6, { deck: 1, rail: 2 }], ['h', 24, 28.4, 0.34, 2.6], ['g', 'mrs3', 26, 0, 0.1], ['h', 31, 40, 0.4, 2.4, { rail: 2 }], ['m', 35, 31, 'lattice', { r: 1.7, at: 26, arms: [21.4, 3.6], yards: [22, 3.6] }], ['g', 't960', 35, 0, 31.2], ['g', 't277q', 36.5, 0, 21.4], ['h', 41, 56.2, 0.42, 2.4], ['f', 46, 18.6, 4.8, 4, { cap: 'slant', base: 1 }], ['h', 56.6, 80, 0.7, 2.4, { deck: 1, rail: 2 }], ['h', 57.4, 74, 0.56, 4.6, { rail: 2 }], ['f', 59.4, 21.4, 4.8, 4.2, { cap: 'slant' }], ['h', 61.4, 73.6, 0.5, 2.6], ['m', 63.6, 34, 'lattice', { r: 1.6, at: 27, yards: [26, 4] }], ['g', 't992', 65.2, 0, 27.4], ['h', 65.4, 69, 0.36, 2.4], ['g', 'mrs3', 67, 0, 0.1], ['b', 69.4, 73.8, 0.5, 'late', 1, { top: 18.6 }], ['g', 'mrs3', 72, 0, 0.4], ['g', 'mrs3', 40, 0.3, 0.2], ['o', [51.8, 35.6], 0.84, 9, 1.4], ['w', 92, 0.9]],
    guns: [['uk6_50n', [84.2, 14.6], 0, [0.4, 0.4]], ['uk3_70', 77, 0, 0.3], ['uk3_70', 45.4, 0.7, 0.1]], labels: { main: '6-inch guns' },
  },
];
