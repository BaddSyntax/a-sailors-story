import type { Plan } from './shipplan.ts';
import { PLANS_FRANCE } from './plans_france.ts';
import { PLANS_FRANCE3 } from './plans_france3.ts';

const old = (id: string) => [...PLANS_FRANCE, ...PLANS_FRANCE3].find((p) => p.id === id)!, LEYGUES = old('gleygues'), RIVIERE = old('criviere'), RICHELIEU = old('richelieu'), DUNKERQUE = old('dunkerque'), BRETAGNE = old('bretagne'), COURBET = old('courbet');
/** France: later refits and batches, and ships missing so far. */
export const PLANS_FRANCE4: Plan[] = [
  {
    ...LEYGUES, id: 'gleygues79', name: 'Georges Leygues', cls: 'Georges Leygues class, F 70, first batch', year: 1979, num: 'D640', t: [3550, 4170], crew: 218,
    batch: ['gleygues79', 'First batch', 'The first four, with a low bridge, MM38 Exocet and the older gun director.'],
    blurb: 'First of the F 70 submarine hunters, joined in 1979. The low bridge of the first four took water in a head sea, so the later ships were given one a deck higher.',
    parts: [['g', 'dubv43', 2.8, 0, 0.1], ['p', 13.6, 6.4], ['h', 21.6, 46, 0.72, 4.8, { rail: 1 }], ['h', 28, 32, 0.4, 2], ['h', 32, 38, 0.36, 3], ['h', 46, 58.4, 0.6, 2.6], ['f', 50.4, 18, 6.4, 5, { cap: 'slant', rake: 0.4 }], ['h', 54, 57, 0.4, 3.4], ['h', 58.4, 76.8, 0.7, 5.2], ['h', 59.6, 70, 0.46, 2.6], ['m', 63, 30, 'lattice', { at: 29.6, r: 2.4, yards: [], arms: [30, -2.4, 24.6, 2.4] }], ['g', 'drbv51', 61.3, 0, 30.4], ['m', 62.8, 41, 'pole', { yards: [37.6, 3] }], ['g', 'drbv26', 66.5, 0, 24.6], ['b', 70, 76.4, 0.5, 'late', 1, { top: 13.8 }], ['g', 'drbc32', 71.6, 0, 1], ['g', 'dagaie', 60, 0.6, 0.2], ['m', 45.4, 18, 'pole', { yards: [16.4, 1.6] }], ['o', [36.6], 0.86, 7, 0.4], ['w', 82, 0.5]],
    guns: [['crotale', 29.8, 0, 0.1], ['fr100_55', 79.8, 0, 0.1], ['exocet1', [41.4, 43.8], 0.44, 0.1, { face: 55 }], ['mk32', 25, 0.88, 0.1], ['fr20', 57.4, 0.72, 0.1]],
  },
  {
    ...RIVIERE, id: 'riviere78', name: 'Commandant Rivière (1978)', cls: 'Commandant Rivière class, Exocet refit', year: 1978, batch: ['criviere', 'Exocet refit', 'Four MM38 Exocet on the after house in place of the second 100 mm gun, and a newer gun director.'],
    blurb: 'The colonial frigate after her refit of the 1970s. Four Exocet missiles took the place of one gun, which made a cheap patrol ship dangerous to far larger ones.',
    parts: RIVIERE.parts.map((q) => (q[0] === 'g' && q[1] === 'drbc31' && q[2] === 32.4 ? ['g', 'drbc32', 32.4, 0, 0.4] : q)),
    guns: [['fr100_55', [83, 14.4], 0, 0.1], ['exocet1', [22.4, 26], 0.42, 0.1, { face: 35 }], ['limbo', 75.6, 0, 0.2], ['fr55tr', 49, 0.8], ['se40_70', 65, 0.76, 0.1]],
  },
  {
    id: 'duperre74', name: 'Duperré', cls: 'Duperré class, T 53, rebuilt', nation: 'France', type: 'DD', role: 'Submarine hunter', year: 1974, num: 'D633', dim: [132.8, 12.7, 5.4], t: [2800, 3900], kts: 32, power: '63,000 shp, 2 shafts', crew: 272, range: '5,000 nm at 18 kts',
    batch: ['forbin', 'Exocet and helicopter', 'One of five rebuilt from 1972: hangar and deck for a Lynx, towed sonar, Exocet, and a single 100 mm gun for all the old ones.'],
    air: [['lynx', 1]], blurb: 'A gun destroyer turned into the pattern for the next generation. After trials of the towed sonar she was rebuilt with a hangar, a Lynx and Exocet missiles.',
    hull: { z: [0, 3.4, 57, 3.7, 61.4, 6.4, 100, 7.6], rake: 4.6, stern: 'transom', ports: 1, sd: 0.5 },
    parts: [['g', 'dubv43', 4, 0, 0.1], ['h', 13, 29.4, 0.86, 1.9], ['p', 21.4, 6], ['h', 29.4, 40, 0.94, 6.8], ['h', 40, 46, 0.6, 3.6], ['f', 46.4, 16, 3.4, 3, { cap: 'cowl', base: 2.4 }], ['m', 48.6, 17.4, 'pole', { yards: [15.4, 1.6] }], ['h', 49, 57.4, 0.72, 2.6], ['f', 56.2, 16, 3.4, 3, { cap: 'cowl', base: 2.4 }], ['h', 58, 76.4, 0.62, 2.2], ['h', 58.6, 71.6, 0.6, 5.6], ['m', 59.4, 24.4, 'lattice', { at: 24, r: 1.7, yards: [24.2, 3], arms: [19.6, 2.6] }], ['g', 'drbv22', 59.4, 0, 24.4], ['g', 'drbv51', 61.4, 0, 19.6], ['b', 65.6, 71.4, 0.52, 'late', 1, { top: 14.6 }], ['g', 'drbc32', 67.4, 0, 0.6], ['o', [42.8], 0.8, 7, 0.4], ['w', 88, 0.6]],
    guns: [['fr100_55', 80, 0, 0.1], ['exocet1', [50.8, 54.4], 0.52, 0.1, { face: 40 }], ['mk32', 37, 0.9, 0.1, { z: 4 }], ['fr20', 63, 0.7, 0.1]],
  },
  {
    id: 'jeanne64', name: "Jeanne d'Arc (1975)", cls: "Jeanne d'Arc", nation: 'France', type: 'CG', role: 'Helicopter cruiser', year: 1975, num: 'R97', dim: [182, 22, 7.3], t: [10000, 12365], kts: 26.5, power: '40,000 shp, 2 shafts', crew: 627, range: '6,000 nm at 15 kts',
    air: [['alouette3', 4], ['lynx', 4]], blurb: "Half carrier, half cruiser: in peace she sailed round the world every year with the navy's officer cadets, in war she would have carried eight large helicopters or a battalion of marines. She served from 1964 to 2010.",
    hull: { z: [0, 5.4, 9.6, 5.4, 9.6, 11, 78, 11.2, 78, 8.6, 100, 10], rake: 7, stern: 'cruiser', sd: 0.72, sw: 0.4, ports: 2, form: 'cr', plank: false },
    parts: [['p', 22, 8], ['p', 40, 8], ['h', 52, 73, 0.7, 2.2, { r: 1 }], ['h', 53, 59, 0.44, 7.4], ['f', 56, 28.6, 7, 4.6, { cap: 'slant' }], ['h', 58.6, 71, 0.56, 7.6], ['m', 59.6, 48, 'tower', { at: 30, r: 1.2, yards: [40, 3.6, 46, 2], arms: [32.6, 3.4] }], ['g', 'drbv22', 62, 0, 32.6], ['b', 64.6, 72, 0.6, 'late', 1, { top: 23.4 }], ['g', 'drbi10', 65.6, 0, 1.2], ['g', 'drbc32', 61.2, 0.34, 1.2], ['g', 'drbc32', 69.6, 0, 0.4], ['h', 73.4, 77.6, 0.6, 2.4], ['k', 16.8, 0.84, 8, 9, 0.9], ['o', [62.4], 0.86, 11, 0.6], ['w', 85, 0.9]],
    shed: { lift: -66 },
    guns: [['fr100_55', 71, 0.88, 0.1], ['fr100_55', 6.6, 0.5, 0.1], ['exocet1', [74.6, 76.6], 0.36, 0.1, { face: 25 }]],
  },
  {
    id: 'ouragan', name: 'Ouragan', cls: 'Ouragan class, TCD', nation: 'France', type: 'AK', role: 'Dock landing ship', year: 1975, num: 'L9021', dim: [149, 23, 5.4], t: [5800, 8500], kts: 17, power: '8,640 bhp, 2 shafts, diesel', crew: 239, range: '4,000 nm at 15 kts',
    blurb: 'Two dock ships that carried the French marines and their landing craft from the 1960s to the 2000s, often to the Pacific test range. The bridge stands to starboard so that helicopters can land beside it.',
    hull: { z: [0, 6.8, 41, 6.8, 41, 9.8, 49.6, 9.8, 49.6, 14.8, 79, 15, 79, 10, 100, 11], rake: 5, stern: 'transom', over: 1.6, ports: 1, form: 'mod', sd: 0.9, sw: 0.8 },
    parts: [['h', 3, 40, 0.05, 2.4, { y: 0.86 }], ['h', 9, 40, 0.9, 0.7, { z: 9.2 }], ['p', 57, 8], ['h', 64, 66, 0.3, 2.4, { y: 0.44, side: -1 }], ['h', 66, 75.4, 0.36, 5, { y: 0.44, side: -1 }], ['h', 66.6, 75, 0.38, 2.4, { y: 0.44, side: -1, glass: true }], ['h', 67.6, 73.4, 0.3, 2.2, { y: 0.44, side: -1 }], ['m', 70.8, 43.6, 'pole', { y: -0.44, yards: [40.6, 3, 37, 2.4] }], ['k', 26, 0.8, 7, 9, 0.7], ['k', 47, 0.8, 6.6, -8, 0.7], ['h', 79.2, 81.4, 0.3, 5], ['r', [55, 60], 0.9]],
    guns: [['se40_70', 15, 0.8, 0.1], ['se40_70', 85, 0.4, 0.1]],
  },
  {
    ...RICHELIEU, id: 'richelieu40', name: 'Richelieu (1940)', year: 1940, crew: 1550, t: [37250, 43992], batch: ['richelieu40', '1940', 'As completed: French light guns, two catapults and three flying boats aft, no radar.'],
    blurb: 'The newest battleship of France left Brest hours ahead of the German army with little ammunition on board. At Dakar she was attacked by British torpedo aircraft, then fought off the fleet of Barham and Resolution.',
    parts: [...RICHELIEU.parts.filter((q) => q[0] !== 'w'), ['c', 7, 0.3, 21, 180], ['k', 13.4, 0.62, 9, -6, 0.4], ['w', 80, 1.2]],
    guns: [['fr380_45', [69.6, 57], 0, [0.8, 1]], ['fr152_55', 25.6, 0, 0.6], ['fr152_55', 22.6, 0.72, 0.5], ['fr100_45t', [47.6, 41.6, 35.6], 0.82], ['fr37t', [31, 52], 0.62], ['fr37t', 14, 0.4], ['fr13q', [55.6, 38.6], 0.76], ['fr13q', 19, 0.6]],
  },
  {
    ...DUNKERQUE, id: 'strasbourg', name: 'Strasbourg', year: 1939, dim: [215.5, 31.1, 8.7], t: [27300, 36380], arm: [283, 140, 360, 0.7], batch: ['dunkerque', 'Strasbourg', 'Thicker belt and turrets, and two enclosed bridges stepped round the foot of the tower.'],
    blurb: 'Half-sister of Dunkerque with armour an inch and more thicker. She got away from Mers-el-Kebir through the mines while the battlecruiser Hood chased her in vain, and was scuttled at Toulon.',
    parts: DUNKERQUE.parts.flatMap((q) => (q[0] === 'b' ? [['b', 47.4, 53.4, 0.36, 'turm', 8, { top: 34.5, r: 2 }] as typeof q] : q[0] === 'h' && q[1] === 46.4 ? [q, ['h', 47, 56, 0.4, 2.4, { r: 1 }], ['h', 47.4, 55.6, 0.42, 2.4, { r: 1, glass: true }]] as typeof q[] : q[0] === 'g' && q[2] === 54.8 ? [['g', 'frdct5', 55, 0, 0.9] as typeof q] : [q])),
  },
  {
    ...BRETAGNE, id: 'provence36', name: 'Provence (1936)', year: 1936, kts: 21.4, power: '43,000 shp, 4 shafts', crew: 1129, t: [22189, 25000], batch: ['bretagne', 'Rebuilt 1934', 'Oil fuel, new guns and turbines, a stout tripod with two directors on top, and high-angle guns for the foremost casemates.'],
    blurb: 'The old super-dreadnought after her last refit, able to shoot to 23,000 metres. At Mers-el-Kebir she fired back at the British until she had to be beached, and was scuttled at Toulon two years later.',
    hull: { ...BRETAGNE.hull },
    parts: [['h', 31.4, 35.2, 0.4, 3.6], ['h', 31.8, 34.4, 0.3, 2.4], ['m', 33.4, 42, 'pole', { yards: [30, 4] }], ['g', 'frdct5', 32.4, 0, 0.6], ['h', 36.4, 47.6, 0.36, 2.2, { deck: 1 }], ['f', 45.6, 22, 5, 4.6, { base: 1 }], ['h', 55, 71, 0.44, 2.2, { deck: 1 }], ['f', 61.6, 23, 6.4, 4.8, { base: 1.4, cap: 'slant' }], ['h', 64.4, 71, 0.4, 2.8], ['b', 65, 70.4, 0.42, 'open', 2, { top: 17 }], ['m', 66.4, 34.4, 'tripod', { at: 32, legs: 4.4, r: 2.6, yards: [30, 6] }], ['g', 'frdct5', 66.4, 0, 34.4], ['g', 'frdct5', 69, 0, 0.6], ['k', 42.4, 0.3, 13, 12, 0.3], ['o', [37.2, 41], 0.56, 11, 0.6], ['o', [40.6], 0.24, 10, 0.5], ['l', [64.8], 0.34, 3], ['l', [34.6], 0.3, 0.8], ['v', [57.4, 59.2], 0.26, 0.6]],
    guns: [['fr340_45', [81.3, 74.6, 51.4, 27.8, 21.5], 0, [0, 3.4, 3.2, 2.6, 0]], ['fr138_55c', [63.4, 60.6, 57.8, 47, 44, 37, 34], 0, -0.4], ['fr75_50', [58.6, 53.6, 48.6, 43.4], 0.74, 0.1], ['fr13q', [63, 36.8], 0.36, 0.1]],
  },
  {
    ...COURBET, id: 'courbet40', name: 'Courbet (1940)', year: 1940, crew: 1068, batch: ['courbet', 'Rebuilt 1931', 'The two forward funnels led into one, a tripod with a director in front of it, and high-angle guns.'],
    blurb: 'The oldest French battleship after two refits, by then a gunnery school. She shelled German tanks near Cherbourg in June 1940, crossed to Portsmouth, and was sunk off Ouistreham in 1944 to shelter the landing craft.',
    parts: [['h', 31.8, 35.8, 0.4, 6.4], ['g', 'frdct5', 34.6, 0, 0.6], ['m', 32.8, 44, 'pole', { at: 24, r: 0.8, yards: [29.4, 4] }], ['h', 38.6, 70.6, 0.42, 4, { deck: 1 }], ['f', 46.2, 21, 4.2, 4.2, { base: 1 }], ['f', 61.2, 23, 6.6, 4.8, { base: 1.4 }], ['b', 65.2, 70.6, 0.4, 'open', 3, { top: 18.2 }], ['m', 66.4, 35.4, 'tripod', { at: 33, legs: 4.4, r: 2.2, yards: [30, 5.4] }], ['g', 'frdct5', 66.4, 0, 35.4], ['g', 'frdct5', 69.2, 0, 0.6], ['k', 41.8, 0.3, 14, 14, 0.3], ['o', [38.6], 0.6, 11, 0.6], ['o', [42.6], 0.3, 10, 0.5], ['l', [64.4], 0.34, 3], ['v', [55, 57, 43.6], 0.2, 0.6]],
    guns: [['fr305_45', [80.5, 74.4, 28.6, 21.8], 0, [0.7, 3.9, 2, 0.4]], ['fr305_45', 51.5, 0.68, 0, { stow: 0 }], ['fr138_55c', [84.4, 71.2, 68.6, 63.4, 60.6, 57.8, 46, 43.4, 36.6, 34, 31.4], 0, -0.4], ['fr75_50', [60, 57, 45], 0.7, 0.1], ['fr13q', [66, 38.4], 0.34, 0.1]],
  },
];
