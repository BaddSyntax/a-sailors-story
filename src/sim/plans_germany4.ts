import { PLANS_GERMANY } from './plans_germany.ts';
import type { MountPlan, Part, Plan } from './shipplan.ts';

/** Germany once more: groups and refits of the destroyers and torpedo boats of the second war. */
const of = (id: string) => PLANS_GERMANY.find((p) => p.id === id)!;
const Z5 = of('z5'), Z23 = of('z23'), MOWE = of('mowe'), T1 = of('t35');
/** the plan's parts without some, plus others at the end */
const swap = (p: Plan, out: (q: Part) => boolean, more: Part[]) => [...p.parts.filter((q) => !out(q)), ...more];
export const PLANS_GERMANY4: Plan[] = [
  {
    ...Z5, id: 'z1', name: 'Z1 Leberecht Maass', cls: 'Type 1934 destroyer', batch: ['z1', 'Type 1934', 'The first four, 1.7 metres shorter, with a pole mast, low funnel caps and no radar.'], year: 1939, num: undefined, dim: [119.3, 11.3, 4], t: [2223, 3156],
    blurb: 'Named after the first admiral to fall in 1914, she led the destroyers of 1939 and duelled with a Polish battery at Hela. German bombers found her in the North Sea in February 1940 and she was lost with Z3, on a mine or by their bombs.',
    hull: { ...Z5.hull, rake: 2.2 },
    parts: swap(Z5, (q) => q[0] === 'm' || q[0] === 'f' || (q[0] === 'g' && q[1] === 'fumo21'), [['f', 46.6, 12, 4, 2.7, { cap: 'band', rake: 0.4 }], ['f', 63.8, 13.4, 4.9, 2.8, { cap: 'band', rake: 0.4 }], ['m', 66.9, 28, 'pole', { yards: [22, 2.6] }], ['m', 30.2, 14, 'pole', { yards: [12.8, 1.2] }]]),
  },
  {
    ...Z5, id: 'z10', name: 'Z10 Hans Lody', cls: 'Type 1934A destroyer, 1945', batch: ['z1', 'Type 1934A, late war', 'Clipper bow, new radars, and a gun taken off for six twin 37 mm mounts.'], year: 1945,
    blurb: 'One of the few of her class to see peace, after the 1944 programme that filled the decks of surviving destroyers with light guns. The Royal Navy used her for trials as R38 until 1949.',
    hull: { ...Z5.hull, bow: 'clipper', rake: 5 },
    parts: swap(Z5, (q) => q[0] === 'g' && q[1] === 'fumo21', [['g', 'fumo25', 67.7, 0, 18.6]]),
    guns: [['de128_45', [86.6, 80.6, 17.6, 11.6], 0], ['g7a4', [55, 34.6], 0], ['de37m', 26.8, 0, 0.1], ['de37m', 22.6, 0, 0.1], ['de37m', 49.4, 0.5, 0.1, { z: 4.9 }], ['de37m', 76, 0.6], ['de20t', [68.6], 0.7], ['de20t', 91.4, 0], ['dcrail', 3, 0.4]] as MountPlan[],
  },
  {
    ...Z23, id: 'z25', name: 'Z25', cls: 'Type 1936A destroyer, twin turret', batch: ['z1', 'Type 1936A with the twin turret', 'The twin 15 cm turret on the bow at last, five guns in all, and more light flak.'], year: 1943, t: [2543, 3543],
    blurb: 'She sank HMS Hardy in the Arctic with a torpedo in January 1944 and evacuated refugees across the Baltic in 1945. France kept her as Hoche until 1956.',
    parts: swap(Z23, (q) => q[0] === 'g' && q[1] === 'fumo21', [['g', 'fumo25', 68, 0, 18.8]]),
    guns: [['de15_48t', 84.4, 0, 0.1], ['de15_48', [28.4, 18.6, 12.4], 0], ['g7a4', [55.4, 35], 0], ['de37m', 47.6, 0.52, 0.1, { z: 5.2 }], ['de37', 24, 0.24], ['de20q', 77.6], ['de20t', [71, 53], 0.6], ['dcrail', 3, 0.4]] as MountPlan[],
  },
  {
    ...Z23, id: 'z35', name: 'Z35', cls: 'Type 1936B destroyer', batch: ['z1', 'Type 1936B', 'Back to the 12.8 cm gun, five of them, and stronger flak: better sea boats than those with 15 cm guns.'], year: 1944, t: [2527, 3507], dim: [127, 12, 4.4],
    blurb: 'The 15 cm gun had been a mistake, so the last destroyers finished in Germany went back to the old calibre. Z35 and Z36 ran into a minefield of their own side off Estonia in December 1944 and sank with almost everybody.',
    parts: swap(Z23, (q) => (q[0] === 'g' && q[1] === 'fumo21') || (q[0] === 'h' && q[1] === 75.4), [['h', 75, 82, 0.44, 2.5, { r: 1 }], ['g', 'fumo25', 68, 0, 18.8]]),
    guns: [['de128_45', [85.6, 79.4, 28.4, 18.6, 12.4], 0], ['g7a4', [55.4, 35], 0], ['de37m', 47.6, 0.52, 0.1, { z: 5.2 }], ['de37m', 71.6, 0.7], ['de20q', 24], ['dcrail', 3, 0.4]] as MountPlan[],
  },
  {
    ...MOWE, id: 'wolf28', name: 'Wolf', cls: 'Type 1924 torpedo boat', batch: ['mowe', 'Type 1924', 'Six longer half-sisters named after beasts of prey, with 12.7 cm guns tried in two of them.'], year: 1939, dim: [92.6, 8.7, 3.5], t: [933, 1320], power: '25,160 shp, 2 shafts', kts: 34.6,
    blurb: 'A little longer and faster than the bird class, with the same raft of small weapons. Tiger was lost in a collision during exercises days before the war, and Jaguar was the last to go, at Le Havre in June 1944.',
    hull: { ...MOWE.hull, z: [0, 2, 66.6, 2.2, 66.6, 4.1, 100, 5.2], rake: 1.6, stern: 'cruiser' },
    guns: [['de105_65s', [78.4, 22.6, 12.4], 0], ['g7a3', [55.5, 33], 0], ['de20', [40.2, 49, 26.4], 0], ['dcrail', 3, 0.4]],
  },
  {
    ...T1, id: 't13', name: 'T13', cls: 'Type 1937 torpedo boat', batch: ['t35', 'Type 1937', 'A larger bridge, a tripod mast with radar and a 37 mm gun on the bow against aircraft.'], year: 1944, dim: [85.2, 8.9, 2.8], t: [853, 1098], power: '32,000 shp, 2 shafts',
    blurb: 'Nine boats that repeated the first torpedo boats with a roomier bridge. By 1944 most had given their after tubes for light guns and escorted ships along Norway and in the Skagerrak.',
    parts: swap(T1, (q) => q[0] === 'm' || q[0] === 'b' || (q[0] === 'l'), [['b', 70.8, 80.6, 0.54, 'slab', 1, { top: 7.8, r: 1 }], ['m', 70, 20, 'tripod', { legs: 1.2, at: 13.6, r: 0.5, yards: [15.6, 2] }], ['g', 'fumo63', 71.4, 0, 9.6], ['m', 44.4, 12.4, 'pole', { yards: [10.6, 1.2] }]]),
    guns: [['de105_65s', 17.6], ['g7a3', [51.4, 34.4], 0], ['de37s', 93, 0, 0.1], ['de20q', 25.4], ['de37s', 78, 0.36], ['de20t', 43.2, 0.1], ['dcrail', 3, 0.4]],
  },
  {
    id: 't25', name: 'T25', cls: 'Type 1939 torpedo boat', batch: ['t35', 'Type 1939', 'Eighteen metres longer, two funnels and four 10.5 cm guns: small destroyers at last.'], nation: 'Germany', type: 'DD', role: 'Fleet torpedo boat', year: 1943, dim: [102.5, 10, 3.2], t: [1294, 1754], kts: 33.5, power: '29,000 shp, 2 shafts', crew: 206, range: '2,400 nm at 19 kts',
    blurb: 'The Elbing boats, balanced and seaworthy, sank HMS Charybdis and Limbourne off Brittany with one spread of torpedoes in October 1943. T25 herself was sunk in the Bay of Biscay that December by two British cruisers.',
    hull: { z: [0, 2.9, 40, 2.9, 70, 3.6, 100, 5.4], rake: 4.2, bow: 'clipper', stern: 'transom', sd: 0.46, sw: 0.3, ports: 1 },
    parts: [
      ['h', 18.6, 29.4, 0.4, 2.3], ['h', 38, 45, 0.4, 2], ['f', 42.3, 10.4, 3.2, 2.4, { cap: 'slant', rake: 0.3 }], ['m', 38.6, 15.6, 'pole', { yards: [13, 1.2] }], ['l', [37.4], 0, 1.4], ['h', 46.6, 50.4, 0.34, 1.6],
      ['h', 62.6, 78, 0.5, 2.2], ['f', 64.8, 12.4, 3.7, 2.6, { cap: 'slant', rake: 0.3 }], ['b', 70.4, 78.4, 0.56, 'slab', 1, { top: 9.6, r: 1 }], ['g', 'derange4', 74.6, 0, 0.3], ['m', 69.6, 24.6, 'tripod', { legs: 1.4, at: 19.6, r: 0.5, yards: [18.6, 2.4] }], ['g', 'fumo63', 71, 0, 12.6],
      ['o', [66], 0.76, 6, 0.6], ['v', [46], 0.4, 0.3], ['v', [61], 0.3, 0.3], ['w', 88.6, 0.5],
    ],
    guns: [['de105_65s', [83.4, 48.4, 23.4, 14], 0, 0.1], ['g7a3', [58, 33.8], 0, 0.1], ['de37', 28, 0.1, 0.1], ['de20q', 80, 0, 0.1], ['de20t', 72.6, 0.7], ['de37s', 94.6, 0, 0.1], ['dcrail', 3, 0.4]],
  },
];
