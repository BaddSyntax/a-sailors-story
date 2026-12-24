import type { Plan } from './shipplan.ts';
import { PLANS_BRITAIN_COLD } from './plans_britain_cold.ts';

/* Batches, groups and refits of British classes, one: escorts since 1945. Measured from recognition drawings. */
const from = (id: string) => PLANS_BRITAIN_COLD.find((p) => p.id === id)!;
const TRIBAL = from('mohawk63'), TYPE21 = from('alacrity'), TYPE23 = from('norfolk90');
export const PLANS_BRITAIN_BATCHES: Plan[] = [
  {
    id: 'cavalier66', name: 'HMS Cavalier', cls: 'Ca class, modernised', nation: 'Britain', type: 'DD', year: 1966, dim: [110.6, 10.9, 4.4], t: [2053, 2675], kts: 36.75, power: '40,000 shp, 2 shafts', crew: 192, range: '2,800 nm at 20 kts',
    batch: ['caesar', 'Modernised, 1966', 'One gun and one set of tubes fewer, two Squids, the Mark 6M director and a Seacat launcher aft.'],
    blurb: 'Rebuilt in the 1950s and given Seacat in 1966, she beat the frigate Rapid in a race up the coast of Scotland in 1971. She lies at Chatham, the last British destroyer of the war.',
    num: 'D73', hull: { z: [0, 3.1, 58, 3, 60.4, 5.3, 100, 6.2], rake: 3.2, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 7, 13.6, 0.5, 0.7], ['h', 13.6, 34.6, 0.46, 2.6, { rail: 2 }], ['h', 14.2, 18.2, 0.34, 2.8], ['h', 24, 31, 0.4, 1], ['h', 32, 34.6, 0.3, 2.8], ['g', 'crbf', 33.4, 0, 0.1], ['h', 43, 48.6, 0.44, 5.2], ['f', 51.2, 12, 4.2, 2.8, { rake: 1.2, base: 1 }], ['m', 56, 27.6, 'lattice', { r: 1, at: 20.8, arms: [16.4, 2.4], yards: [20.6, 3.4, 16.2, 2] }], ['g', 't293', 57.6, 0, 20.8], ['g', 't974', 57.9, 0, 16.4], ['h', 58, 76, 0.56, 2.4, { r: 1, rail: 2 }], ['h', 58.6, 63, 0.46, 3], ['g', 'mk6m', 60.6, 0, 0.3], ['b', 62.6, 68.2, 0.54, 'slab', 1, { top: 11.4 }], ['m', 41.6, 16.4, 'pole', { yards: [] }], ['m', 67.4, 19.4, 'pole', { yards: [] }], ['o', [54.4], 0.82, 8, 1.6], ['r', [70], 0.64], ['w', 90, 0.6]],
    guns: [['uk45_5', [79.4, 72.4, 10.6], 0, [0.2, 0.05, 0.1]], ['seacat', 29, 0, 0.1], ['squid', 21, 0.24, 0.1], ['uk40s', 65.4, 0.8, 0.1], ['ukt4', 38.6, 0, 0.6]],
  },
  {
    id: 'ulster57', name: 'HMS Ulster', cls: 'Type 15', nation: 'Britain', type: 'DD', role: 'Frigate', year: 1957, dim: [110.6, 10.9, 4.3], t: [2240, 2880], kts: 31, power: '40,000 shp, 2 shafts', crew: 195, range: '4,750 nm at 15 kts',
    batch: ['relentless', 'Later conversions', 'A roomy closed bridge above the plotting room, the 40 mm guns in a bay on the forward end of the deckhouse, and two Limbo mortars.'],
    blurb: 'One of the last three wartime destroyers rebuilt as Type 15 frigates, with a better bridge than the first. Two dozen of them filled the gap until new frigates came.',
    num: 'F83', hull: { z: [0, 2.8, 11.6, 2.8, 11.6, 5, 78, 5.2, 100, 6.4], rake: 2.8, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 27.6, 33, 0.4, 0.8, { rail: 2 }], ['h', 33.4, 54.4, 0.5, 2.9, { rail: 2 }], ['h', 33.8, 36.4, 0.34, 0.8], ['g', 'crbf', 35, 0, 0.1], ['h', 43, 51.4, 0.4, 1.4], ['m', 44.6, 15, 'lattice', { r: 0.9, yards: [14.4, 3] }], ['g', 't277q', 44.6, 0, 15.2], ['f', 53.6, 12.6, 4.4, 2.8, { cap: 'cowl' }], ['h', 54.4, 75, 0.94, 2.6, { deck: 1, rail: 2 }], ['h', 57, 66, 0.5, 2.2], ['m', 60, 26.4, 'lattice', { r: 1.2, at: 18.2, arms: [14.6, 2.6], yards: [18.4, 3, 16.2, 2.4] }], ['g', 't293', 61.4, 0, 18.4], ['g', 't974', 62.1, 0, 14.6], ['b', 65, 71, 0.56, 'late', 1, { top: 10.6 }], ['h', 75, 77.6, 0.46, 1.6], ['m', 71, 18, 'pole', { yards: [] }], ['m', 38, 19.6, 'pole', { yards: [] }], ['o', [49.4], 0.8, 8.5, 1.8], ['v', [40, 56.6], 0.4, 0.3], ['w', 88, 0.6]],
    guns: [['uk4_45m', 30.2, 0, 0.1], ['uk40t', 76.4, 0, 0.1], ['limbo', [16.8, 23], 0, 0.1]], labels: { main: '4-inch guns' },
  },
  {
    id: 'exmouth68', name: 'HMS Exmouth', cls: 'Blackwood class, Type 14, gas turbine conversion', nation: 'Britain', type: 'DD', role: 'Frigate', year: 1968, dim: [94.5, 10.7, 3.6], t: [1180, 1535], kts: 28, power: '23,200 shp, 1 shaft, gas turbine', crew: 140, range: '4,500 nm at 12 kts',
    batch: ['hardy55', 'Gas turbine trials ship', 'Boilers and steam turbines gave way to an Olympus and two Proteus gas turbines under one fat streamlined funnel.'],
    blurb: 'First major Western warship driven by gas turbines alone. What her Olympus taught the Navy went into every British escort laid down after her.',
    num: 'F84', hull: { z: [0, 2.6, 53.6, 2.6, 58.2, 4.9, 73, 4.9, 82, 5.6, 100, 7], rake: 2, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 10.2, 20, 0.6, 2.1], ['h', 20, 36.4, 0.6, 2.3, { rail: 2 }], ['h', 25, 36, 0.5, 3], ['h', 32.6, 36.2, 0.4, 1.2], ['f', 41.8, 11.8, 6.6, 3.4, { rake: 1.2, base: 2.2, cap: 'slant' }], ['h', 36.4, 47, 0.5, 2.4], ['h', 47.4, 53.8, 0.46, 5.8, { rail: 2 }], ['h', 58, 74, 0.92, 2.8, { deck: 1, rail: 2 }], ['m', 60, 27.6, 'lattice', { r: 1, at: 15.4, yards: [15.4, 3, 21, 1.6, 23.6, 1.2] }], ['g', 't974', 62, 0, 19], ['h', 60, 66, 0.46, 2.4], ['b', 65.4, 72, 0.52, 'slab', 1, { top: 11 }], ['h', 74, 77.2, 0.4, 2], ['m', 71, 19.8, 'pole', { yards: [] }], ['o', [54.4], 0.82, 7.5, 1.6], ['v', [57], 0.3, 0.3], ['w', 82, 0.6]],
    guns: [['uk40s', 34.4, 0, 0.1], ['uk40s', 50.4, 0.3, 0.1], ['limbo', [22.4, 15.8], 0, 0.1]], labels: { main: '40 mm guns' },
  },
  {
    id: 'llandaff66', name: 'HMS Llandaff', cls: 'Salisbury class, Type 61', nation: 'Britain', type: 'DD', role: 'Aircraft direction frigate', year: 1966, dim: [103.6, 12.2, 3.6], t: [2170, 2408], kts: 24, power: '14,400 bhp, 2 shafts, diesel', crew: 237, range: '7,500 nm at 16 kts',
    batch: ['salisbury', 'Modernised', 'Both masts plated in, the after one carrying the great double Type 965 radar, and Seacat in place of the old 40 mm mounting.'],
    blurb: 'An aircraft direction frigate after her rebuilding, with a bedstead aerial almost too big for the ship. She and Lincoln ended their days in the navy of Bangladesh.',
    num: 'F61', hull: { z: [0, 2.8, 6, 2.8, 11, 4.9, 82, 4.8, 87, 6, 100, 6.4], rake: 2.4, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 22.6, 31, 0.5, 2.5, { rail: 2 }], ['h', 22.8, 26, 0.36, 1.6], ['g', 'crbf', 24.2, 0, 0.1], ['m', 28.8, 15, 'tower', { r: 0.9, at: 15 }], ['g', 't982', 28.8, 0, 15.2], ['h', 32, 35, 0.4, 1.6], ['m', 37, 18.6, 'tower', { r: 1.8, at: 18.6, yards: [15, 2.4] }], ['g', 't965m', 37, 0, 18.8], ['h', 39.4, 48.6, 0.5, 4, { rail: 2 }], ['h', 46.4, 71.4, 0.92, 2.6, { deck: 1, rail: 2 }], ['h', 47, 62, 0.5, 1.8], ['m', 54, 27, 'tower', { r: 1.5, at: 20.4, yards: [20, 3.6, 17, 2.4] }], ['g', 't993', 55.6, 0, 20.6], ['g', 't277q', 57.4, 0, 14.4], ['m', 57.4, 14.2, 'lattice', { r: 0.8 }], ['b', 63.2, 71.4, 0.48, 'late', 1, { top: 10.4 }], ['g', 'mk6m', 60.8, 0, 0.6], ['m', 67, 19.4, 'pole', { yards: [] }], ['o', [43.4], 0.84, 8, 2.2], ['v', [50], 0.36, 0.3], ['r', [66], 0.7], ['w', 88, 0.6]],
    guns: [['uk45_6', 77, 0, 0.3], ['seacat', 18, 0, 0.4], ['squid', 8, 0, 0.1], ['us20', 59.6, 0.76, 0.1]],
  },
  {
    id: 'abdiel67', name: 'HMS Abdiel', cls: 'Abdiel', nation: 'Britain', type: 'PG', role: 'Exercise minelayer', year: 1967, dim: [80.8, 11.7, 3], t: [1375, 1500], kts: 16, power: '2,690 bhp, 2 shafts, diesel', crew: 98, range: '4,500 nm at 12 kts',
    blurb: 'Built to lay practice mines and to mother the minesweepers that lifted them again. She led the clearing of the Suez Canal in 1974 and the northern Gulf in 1987.',
    num: 'N21', hull: { z: [0, 4.9, 60, 5, 78, 5.2, 100, 6.4], rake: 2.4, stern: 'transom', ports: 1, plank: false, sd: 0.7, sw: 0.5 },
    parts: [['h', 28, 45, 0.6, 2.4], ['f', 40, 12.4, 5, 3.2, { rake: 0.4, cap: 'slant', base: 1 }], ['h', 45, 50.6, 0.6, 2.4], ['h', 50, 75.4, 0.86, 4.6, { deck: 1, rail: 2 }], ['h', 58.6, 64, 0.4, 1.3], ['b', 66, 74.6, 0.7, 'late', 1, { top: 12.4 }], ['m', 66.4, 27, 'tripod', { r: 1, at: 19.8, legs: -2.6, yards: [20.2, 2] }], ['g', 't978', 68, 0, 20.2], ['m', 51.8, 22.6, 'pole', { yards: [] }], ['k', 32, 0.4, 5, -16, 0.4], ['o', [35.4], 0.84, 8, 1], ['v', [47], 0.4, 0.4], ['w', 82, 0.6], ['r', [57, 62], 0.6]],
    guns: [['uk40s', 62, 0, 0.1], ['minexvii', 7, 0.5, 0, { face: 180, rounds: 44 }]], labels: { main: '40 mm gun' },
  },
  {
    ...TRIBAL, id: 'gurkha79', name: 'HMS Gurkha', year: 1979,
    batch: ['mohawk63', 'With Seacat', 'Two quadruple Seacat launchers in place of the 40 mm guns, and a sonar lowered over the stern.'],
    blurb: 'Zulu had Seacat from the start and her sisters were given it later. Three of them were brought back out of reserve in 1982 while the Falklands losses were made good.',
    num: 'F122', parts: [...TRIBAL.parts, ['g', 't199', 2.4, 0, 0.1], ['g', 'corvus', 54.6, 0.7, 0.2]],
    guns: [['uk45_5', [81.6, 13.4], 0, 0.1], ['seacat', 48.2, 0.76, 0.1], ['us20', 62.4, 0.74, 0.1], ['limbo', 6.6, 0, 0.1]],
  },
  {
    ...TYPE21, id: 'amazon74', name: 'HMS Amazon', year: 1974, t: [2750, 3100], crew: 170,
    batch: ['amazon74', 'As completed', 'Nothing on the deck between the gun and the bridge, for Exocet was not ready, and no satellite aerials.'],
    blurb: 'First of the Type 21s, bought from a private yard because the Navy had no designers to spare. A fire at Singapore in 1977 showed how badly her aluminium upperworks stood heat.',
    num: 'F169', parts: TYPE21.parts.filter((q) => q[0] !== 'g' || (q[1] !== 'scot' && q[1] !== 't978')).concat([['g', 't978', 65, 0, 0.5]]),
    guns: [['uk45_55', 82.2, 0, 0.2], ['seacat', 21.6, 0, 0.2], ['uk20b', 56.6, 0.8, 0.1]],
  },
  {
    ...TYPE23, id: 'argyll18', name: 'HMS Argyll', year: 2018, t: [3500, 4900], crew: 185,
    batch: ['norfolk90', 'With Sea Ceptor', 'The Sea Wolf tubes hold Sea Ceptor missiles that steer themselves, under the turning Artisan radar, and the 30 mm guns aim by remote control.'],
    blurb: 'First of the class to go to sea with Sea Ceptor, which reaches more than twice as far as Sea Wolf. She fired the first of them in 2017, when the ship was already twenty-six years old.',
    num: 'F231', parts: TYPE23.parts.map((q): Plan['parts'][number] => (q[0] === 'g' && q[1] === 't996' ? ['g', 't997', 57.2, 0, 24.6] : q)).filter((q) => q[0] !== 'g' || q[1] !== 't911'),
    guns: [['uk45_55', 85.6, 0, 0.2], ['seaceptor', 79, 0, 0.1], ['harpoon', 74.8, 0.3, 0.2, { face: 40 }], ['uk30b', 46.4, 0.84, 0.1], ['stingray', 38.4, 0.9, 0.1]],
  },
  {
    id: 'jersey76', name: 'HMS Jersey', cls: 'Island class', nation: 'Britain', type: 'PG', role: 'Offshore patrol ship', year: 1976, dim: [59.5, 10.9, 4.2], t: [998, 1280], kts: 16.5, power: '4,380 bhp, 1 shaft, diesel', crew: 39, range: '7,000 nm at 12 kts',
    blurb: 'Seven ships drawn after a Scottish fishery cruiser, to watch the oil rigs and the trawlers of the North Sea. Slow, dry and lightly armed, five of them went on to guard the coast of Bangladesh.',
    num: 'P295', hull: { z: [0, 4.4, 30, 3.9, 72, 3.9, 84, 5.8, 100, 6.9], rake: 3.6, stern: 'cruiser', form: 'cr', ports: 1, plank: false },
    parts: [['h', 27, 33, 0.5, 1.4], ['h', 32, 59, 0.86, 3.6, { deck: 1, rail: 2 }], ['f', 42, 11.6, 3.4, 3, { cap: 'cowl' }], ['b', 46.6, 59, 0.74, 'late', 1, { top: 10 }], ['m', 48.2, 18.6, 'tower', { r: 0.8, at: 14.4, yards: [13.8, 1.6] }], ['g', 't1006', 48.2, 0, 14.6], ['m', 34, 16.6, 'pole', { yards: [] }], ['m', 57, 17, 'pole', { yards: [] }], ['k', 20.6, 0, 3, -8], ['o', [38], 0.86, 5.5, 0.6], ['w', 86, 0.4]],
    guns: [['uk40s', 66, 0, 1.2]], labels: { main: '40 mm gun' },
  },
  {
    id: 'resource67', name: 'RFA Resource', cls: 'Resource class', nation: 'Britain', type: 'AK', role: 'Ammunition ship', year: 1967, dim: [195.1, 23.5, 8], t: [14250, 22890], kts: 20, power: '20,000 shp, 1 shaft', crew: 182, range: '14,000 nm at 15 kts', air: [['wessex', 1]],
    blurb: 'Carried the shells, missiles and stores of the carrier groups and passed them over while under way. In 1982 she went south with reloads for the whole task force.',
    num: 'A480', hull: { z: [0, 7, 30, 6.4, 80, 6.6, 90, 9.4, 100, 10.6], rake: 5, stern: 'cruiser', form: 'cr', ports: 1, plank: false },
    parts: [['h', 1.6, 28, 0.92, 9.4, { deck: 1, rail: 2 }], ['h', 14, 27.6, 0.66, 4.4, { rail: 2 }], ['f', 18.6, 28.6, 8, 5.6, { rake: 0.6, base: 0.4, cap: 'cowl' }], ['p', 7.6, 8.4], ['y', 31.6, 18, 17, 5, 1], ['h', 33.6, 36.4, 0.4, 4.6], ['k', 35, 0.24, 8, -5], ['y', 38.4, 21.6, 20.6, 5, -1], ['h', 41, 43.6, 0.4, 4.6], ['k', 42.4, 0.24, 8, 5], ['m', 44, 27, 'pole', { yards: [24, 2] }], ['h', 49, 51.4, 0.4, 4.6], ['k', 50.2, 0.24, 8, -5], ['y', 53.8, 21.6, 20.6, 5, 1], ['h', 64.4, 74, 0.86, 10.6, { deck: 1, rail: 2 }], ['b', 65.6, 73.8, 0.8, 'late', 1, { top: 20.4 }], ['m', 66.8, 31.4, 'tower', { r: 1.4, at: 28, yards: [27, 3] }], ['g', 't1006', 66.8, 0, 28.2], ['y', 77.4, 21.6, 20.6, 5, 1], ['m', 87, 19.6, 'pole', { yards: [18, 1.6] }], ['o', [6, 15, 23], 0.92, 9, -4], ['w', 94, 0.8]],
    guns: [['uk40s', 62.4, 0.6, 0.2]], labels: { main: '40 mm guns' },
  },
  {
    id: 'engadine67', name: 'RFA Engadine', cls: 'Engadine', nation: 'Britain', type: 'AK', role: 'Helicopter support ship', year: 1967, dim: [129.3, 17.9, 6.7], t: [3640, 8960], kts: 16, power: '5,500 bhp, 1 shaft, diesel', crew: 194, range: '5,000 nm at 14 kts', air: [['wessex', 2], ['wasp', 2]],
    blurb: 'A floating school where helicopter crews learned to land on a moving deck. In 1982 she kept the fleet\'s Wessex and Sea Kings in repair in San Carlos Water.',
    num: 'K08', hull: { z: [0, 7.6, 38, 7.8, 78, 8.2, 100, 12], rake: 5.4, stern: 'transom', form: 'cr', ports: 2, plank: false },
    parts: [['h', 38, 78, 0.9, 6.4, { deck: 1, rail: 2 }], ['h', 38.2, 43, 0.4, 2], ['h', 56, 77.6, 0.8, 3, { rail: 2 }], ['f', 62.4, 25, 5.4, 4.2, { rake: 0.4, cap: 'cowl', base: 0.4 }], ['b', 70, 77.8, 0.86, 'late', 1, { top: 20 }], ['m', 68, 32, 'tower', { r: 1.1, at: 29, yards: [29, 2.4] }], ['g', 't1006', 68, 0, 29.2], ['m', 54, 28, 'pole', { yards: [] }], ['m', 87, 28.4, 'tower', { r: 0.9, at: 23, yards: [23, 1.4] }], ['p', 18, 8.6], ['o', [63, 72], 0.9, 8, -2.6], ['w', 93, 0.7]],
    guns: [],
  },
];
