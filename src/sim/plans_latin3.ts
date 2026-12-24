import type { Plan } from './shipplan.ts';

/** Argentine ships of the South Atlantic war of 1982. */
const HERCULES: Plan = {
  id: 'hercules82', name: 'ARA Hércules', cls: 'Hércules class, Type 42', nation: 'Argentina', type: 'DD', role: 'Guided-missile destroyer', year: 1982, num: 'D1', dim: [125, 14.3, 4.4], t: [3150, 4100], kts: 29, power: '50,000 shp, 2 shafts, gas turbine', crew: 300, range: '4,000 nm at 18 kts', air: [['lynx', 1]],
  blurb: 'Built at Barrow beside the British ships of the same class, which used her to practise against before sailing south in 1982. She guarded the carrier Veinticinco de Mayo and carried two Exocets on the hangar roof that no British sister had.',
  hull: { z: [0, 5.2, 60, 5.2, 100, 7.4], rake: 6, stern: 'transom', ports: 1, plank: false },
  parts: [['h', 14.2, 29.8, 0.82, 4.7, { deck: 1, rail: 1 }], ['g', 't909', 26, 0, 0.1], ['h', 29.8, 69.3, 0.84, 2.4, { deck: 1, rail: 2 }], ['h', 30.6, 34, 0.46, 2], ['m', 32.3, 25.6, 'tower', { r: 1.6, at: 23, yards: [22.4, 3.4] }], ['g', 't992', 32.3, 0, 25.6], ['f', 42, 16.2, 9.4, 6, { cap: 'flat', base: 0.6 }], ['h', 48.6, 65, 0.7, 4.8, { deck: 1, rail: 2 }], ['m', 50, 34, 'tower', { r: 1.1, at: 24, yards: [23, 4.4, 28, 2] }], ['h', 53.6, 58, 0.4, 2], ['g', 't965m', 55.7, 0, 1.4], ['g', 't909', 63.4, 0, 0.1], ['b', 65, 69.3, 0.68, 'mod', 1, { top: 13.6 }], ['g', 'uaa1', 34.4, 0, 0.6], ['g', 't1006', 52, 0.5, 1.6], ['p', 7, 6.2], ['o', [36.6], 0.9, 7, 0.4]],
  guns: [['uk45_55', 83.3, 0, 0.2], ['seadart', 74.6, 0, 0.3], ['exocet1', 21, 0.5, 0.1, { face: 20 }], ['uk20b', 60.6, 0.8, 0.1], ['stingray', 31.6, 0.92, 0]],
};
const BOUCHARD: Plan = {
  id: 'bouchard', name: 'ARA Hipólito Bouchard', cls: 'Allen M. Sumner class, FRAM II', nation: 'Argentina', type: 'DD', year: 1982, num: 'D26', dim: [114.8, 12.5, 4.4], t: [2200, 3320], kts: 34, power: '60,000 shp, 2 shafts', crew: 291, range: '4,600 nm at 15 kts', air: [['alouette3', 1]],
  blurb: 'The former USS Borie, bought in 1972 and given four Exocets between the funnels. She was with General Belgrano on 2 May 1982 when the cruiser was torpedoed, and it was some time before she knew it.',
  hull: { z: [0, 3.4, 45, 3.5, 75, 4.4, 100, 6.2], stern: 'transom', rake: 2, sd: 0.7, sw: 0.46, ports: 1 },
  parts: [['h', 18, 47.6, 0.6, 2.4], ['h', 28, 36, 0.62, 4.2], ['m', 31.4, 16.8, 'lattice', { at: 15, r: 0.7, yards: [15.4, 1.4] }], ['f', 42.2, 12.8, 3, 2.4, { cap: 'hood' }], ['h', 47.6, 55, 0.7, 2.2], ['h', 55, 60, 0.5, 2.6], ['h', 60, 80, 0.6, 2.4], ['h', 60.6, 73, 0.54, 2.2], ['b', 62.6, 72.6, 0.5, 'late', 1, { top: 10.8 }], ['g', 'mk37_25', 65.5, 0, 0.4], ['f', 57.9, 14, 3, 2.4, { cap: 'hood' }], ['m', 61.4, 30, 'tripod', { at: 19.4, r: 1.1, legs: 1.6, yards: [25, 2.6] }], ['g', 'sps10', 61.4, 0, 30], ['g', 'sps40', 63.7, 0, 21.4], ['o', [39.6], 0.76, 7, 0.4], ['p', 23, 4.4]],
  guns: [['us5_38t', [84, 77, 14.6], 0, [0.1, 0.1, 0.1]], ['exocet1', [49.4, 52.6], 0.5, 0.1, { face: 30 }], ['mk32', 38.2, 0.84, 0.1], ['hedgehog', 70.6, 0.86, 0, { face: 0 }]],
};
const DRUMMOND: Plan = {
  id: 'drummond', name: 'ARA Drummond', cls: 'Drummond class, A 69', nation: 'Argentina', type: 'PG', role: 'Corvette', year: 1982, num: 'P1', dim: [80, 10.3, 3], t: [950, 1170], kts: 24, power: '12,000 bhp, 2 shafts, diesel', crew: 93, range: '4,500 nm at 15 kts',
  blurb: 'A French corvette built for South Africa; an arms embargo stopped the delivery and Argentina bought her in 1978. She stood off Port Stanley with her sister Granville when the marines went ashore on 2 April 1982.',
  hull: { z: [0, 3.4, 42, 3.4, 70, 3.9, 100, 5.2], rake: 3.6, stern: 'transom', sd: 0.5, sw: 0.4 },
  parts: [['h', 12.6, 32, 0.58, 2.1], ['h', 32, 41, 0.18, 1.8], ['h', 25, 31.8, 0.4, 2.4], ['m', 31.2, 14.7, 'pole', { yards: [13.4, 1.2] }], ['h', 41, 65.5, 0.7, 4.2], ['f', 46, 13, 3.6, 2.8, { cap: 'flat', base: 0.6 }], ['m', 43.2, 23.8, 'lattice', { at: 18.6, r: 0.8, yards: [22, 1.8, 17, 2.2], arms: [19.2, 2] }], ['g', 'drbv51', 45.7, 0, 19.4], ['b', 61.6, 72, 0.6, 'late', 1, { top: 9.6 }], ['g', 'drbc32', 27.4, 0, 0.2], ['g', 'drbc32', 58.8, 0, 0.8], ['g', 'dagaie', 50.4, 0.4, 0.2], ['w', 86, 0.5]],
  guns: [['fr100_55', 76.6, 0, 0.1], ['it40t', 19.7, 0, 0.1], ['exocet1', [35.4, 39.2], 0.62, 0.1, { face: 35 }], ['mk32', 9.4, 0.5, 0.1], ['fr20', 52.4, 0.52, 0.1]],
};

export const PLANS_LATIN3: Plan[] = [
  {
    id: 'belgrano', name: 'ARA General Belgrano', cls: 'Brooklyn class', nation: 'Argentina', type: 'CL', year: 1982, num: 'C4', dim: [185.4, 21.1, 7.3], t: [10800, 13645], kts: 32.5, power: '100,000 shp, 4 shafts', crew: 1093, range: '10,000 nm at 15 kts', arm: [127, 51, 165], air: [['alouette3', 1]],
    blurb: 'As USS Phoenix she came through Pearl Harbor untouched. The submarine Conqueror sank her outside the exclusion zone on 2 May 1982, and 323 of her men died: the only ship ever sunk in action by a nuclear submarine.',
    hull: { z: [0, 7.3, 60, 6.7, 78, 7.4, 100, 9.7], rake: 4, stern: 'transom', sd: 0.6, sw: 0.4, ports: 2 },
    parts: [['h', 23.6, 66, 0.44, 2.6, { deck: 1 }], ['h', 28.7, 35.3, 0.5, 5.6, { rail: 1 }], ['h', 29, 34.4, 0.34, 3], ['g', 'mk34', 30, 0, 1.6], ['g', 'mk51', 32.7, 0, 1.4], ['h', 36.7, 42.8, 0.44, 4.4], ['m', 34.6, 32, 'pole', { at: 27, r: 1, yards: [28.4, 3] }], ['g', 'sg', 34.6, 0, 32],
      ['f', 46.1, 21.7, 3.9, 3.4, { cap: 'flat' }], ['f', 52.9, 22.5, 3.9, 3.4, { cap: 'flat' }], ['h', 48, 51, 0.5, 2.4], ['h', 55.6, 65.7, 0.62, 2.6, { r: 1 }], ['b', 56.4, 64, 0.5, 'us', 2, { top: 18 }], ['g', 'mk34', 61.4, 0, 0.6], ['g', 'mk51', 58.2, 0, 1.4], ['m', 55.9, 32, 'tripod', { at: 27, r: 1.4, legs: 1.8, yards: [28.6, 3.6] }], ['g', 'lw01', 55.9, 0, 32],
      ['k', 1.4, 0, 11, 7, 0], ['o', [39.4], 0.84, 9, 0.5], ['r', [44, 66.6], 0.6], ['p', 10.6, 6], ['v', [37.6, 44], 0.5, 0.4]],
    guns: [['us6_47', [81.3, 75.6, 26.6, 20.5], 0, [0.7, 3.3, 3.3, 0.7]], ['us6_47', 70.7, 0, 0.7, { face: 180, arc: 140 }], ['us5_25', [60.6, 53.9, 48.9, 43.6], 0.82, 0.1], ['us40q', 57.2, 0.62, 0.1], ['us40q', 35.3, 0.62, 0.1], ['us40t', 3, 0.5, 0.1], ['us40t', 94, 0.36, 0.1], ['seacat', 49.4, 0.34, 0.1]],
    shed: { lift: -81 },
  },
  HERCULES,
  { ...HERCULES, id: 'trinidad82', name: 'ARA Santísima Trinidad', num: 'D2', year: 1982, blurb: 'The second Type 42 was put together at Río Santiago, where a guerrilla charge damaged her in 1975 and cost years. On the night of 1 April 1982 the commandos who opened the attack on Port Stanley left from her deck.' },
  BOUCHARD,
  { ...BOUCHARD, id: 'piedrabuena', name: 'ARA Piedra Buena', num: 'D29', blurb: 'Formerly USS Collett, rebuilt from two ships after a collision in 1960. She screened General Belgrano with Bouchard and spent the days after the sinking picking up rafts from a very bad sea.' },
  {
    id: 'segui', name: 'ARA Seguí', cls: 'Allen M. Sumner class', nation: 'Argentina', type: 'DD', year: 1982, num: 'D25', dim: [114.8, 12.5, 4.4], t: [2200, 3320], kts: 34, power: '60,000 shp, 2 shafts', crew: 331, range: '4,600 nm at 15 kts',
    blurb: 'The former USS Hank never had the helicopter deck of her sisters and kept 3-inch guns aft instead. Her four Exocets sit wherever there was room, two of them beside the after deckhouse.',
    hull: { z: [0, 3.4, 45, 3.5, 75, 4.4, 100, 6.2], stern: 'transom', rake: 2, sd: 0.7, sw: 0.46, ports: 1 },
    parts: [['h', 18.4, 50, 0.6, 2.5], ['h', 26.4, 30.4, 0.4, 2.2], ['g', 'mk56', 28.2, 0, 0.3], ['f', 44.3, 14, 3, 2.4, { cap: 'hood' }], ['h', 50, 58, 0.7, 2.2], ['h', 57, 78.6, 0.6, 2.4], ['h', 58, 72, 0.54, 2.2], ['b', 61.6, 71.7, 0.5, 'late', 1, { top: 11 }], ['g', 'mk37_25', 64, 0, 0.4], ['f', 56.4, 15, 3, 2.4, { cap: 'hood' }], ['m', 60, 29, 'tripod', { at: 19.6, r: 1.1, legs: 1.6, yards: [25, 2.6] }], ['g', 'sps10', 60, 0, 29], ['g', 'sps40', 62.2, 0, 21.4], ['o', [48.4], 0.78, 7, 0.4]],
    guns: [['us5_38t', [82.8, 74.7, 14.6], 0, 0.1], ['us3_50t', 22, 0, 0.1], ['exocet1', [33.6, 53.4], 0.52, 0.1, { face: 30 }], ['mk32', 39, 0.84, 0.1], ['hedgehog', 68.6, 0.86, 0, { face: 0 }]],
  },
  {
    id: 'comodoropy', name: 'ARA Comodoro Py', cls: 'Gearing class, FRAM II', nation: 'Argentina', type: 'DD', year: 1982, num: 'D27', dim: [119, 12.5, 4.4], t: [2425, 3500], kts: 32, power: '60,000 shp, 2 shafts', crew: 275, range: '4,800 nm at 15 kts', air: [['alouette3', 1]],
    blurb: 'Once USS Perkins, a radar picket finished just as the war with Japan ended. In 1982 she sailed in the screen of the carrier Veinticinco de Mayo.',
    hull: { z: [0, 3.4, 45, 3.5, 75, 4.4, 100, 6.2], stern: 'transom', rake: 2, sd: 0.7, sw: 0.46, ports: 1 },
    parts: [['h', 19.8, 49, 0.6, 2.6], ['h', 30.4, 41, 0.62, 4.2], ['m', 33.4, 17.4, 'lattice', { at: 15.6, r: 0.7, yards: [16, 1.4] }], ['f', 44, 14.5, 3, 2.4, { cap: 'hood' }], ['h', 47.4, 54.4, 0.7, 2.6], ['h', 53.4, 58.6, 0.5, 2.6], ['h', 58, 79.3, 0.6, 2.4], ['h', 59, 72, 0.54, 2.3], ['b', 61.4, 71, 0.5, 'late', 1, { top: 11.6 }], ['g', 'mk37_25', 64.2, 0, 0.4], ['f', 56, 16, 3, 2.4, { cap: 'hood' }], ['m', 60, 31, 'tripod', { at: 21, r: 1.1, legs: 1.8, yards: [26, 2.6] }], ['g', 'sps10', 60, 0, 31], ['g', 'sps40', 62.4, 0, 23.2], ['g', 'sqs35', 2, 0, 0.1], ['o', [42.4], 0.78, 7, 0.4], ['p', 25.2, 4.6]],
    guns: [['us5_38t', [83.4, 75.4, 15.5], 0, 0.1], ['exocet1', [49.3, 52.2], 0.5, 0.1, { face: 30 }], ['mk32', 37, 0.86, 0.1], ['hedgehog', 69, 0.86, 0, { face: 0 }]],
  },
  DRUMMOND,
  { ...DRUMMOND, id: 'guerrico', name: 'ARA Guerrico', num: 'P2', blurb: 'She steamed into the harbour of Grytviken on 3 April 1982 to cover the landing on South Georgia, and Royal Marines hit her over and over with rifles and anti-tank rockets. Three days in dock put her right.' },
  { ...DRUMMOND, id: 'granville', name: 'ARA Granville', num: 'P3', blurb: 'The third of the corvettes was ordered by Argentina herself and joined in 1981. She covered the landing at Port Stanley and then patrolled with her sisters north of the islands.' },
  {
    id: 'cabosanantonio', name: 'ARA Cabo San Antonio', num: 'Q42', cls: 'Cabo San Antonio', nation: 'Argentina', type: 'AK', role: 'Tank landing ship', year: 1982, dim: [135.6, 18.9, 5.3], t: [4164, 7100], kts: 16, power: '13,700 bhp diesels, 2 shafts', crew: 124,
    blurb: 'An American design built at Río Santiago, with a heavy-lift derrick amidships of its own. Twenty amphibious tractors swam out through her bow doors to Yorke Bay at dawn on 2 April 1982.',
    hull: { z: [0, 5.9, 78, 5.9, 86, 10, 100, 10.2], rake: 4.6, stern: 'transom', over: 1.2, ports: 1, form: 'mod', sd: 0.84, sw: 0.7, ent: 0.4 },
    parts: [['h', 4, 12.3, 0.5, 2.5], ['h', 12.3, 33.5, 0.8, 5.6], ['h', 14, 33, 0.62, 2.7], ['b', 24.4, 33, 0.58, 'late', 1, { top: 17.4 }], ['f', 19.7, 22.7, 3.9, 3.2, { cap: 'slant' }], ['m', 26.8, 31, 'lattice', { at: 25, r: 1.2, yards: [28, 2.6], arms: [25.6, 2.2] }], ['g', 'aws1', 28.4, 0, 25.8], ['h', 44, 48, 0.36, 2.4], ['m', 45.5, 33.6, 'pole', { yards: [] }], ['k', 46.6, 0, 15, 14, 0], ['v', [40, 54, 62, 70], 0.8, 0.4], ['r', [15, 22], 0.7], ['l', [30], 0.4, 1]],
    guns: [['us40q', 8, 0, 0.1], ['us40q', 88.6, 0.5, 0.1]],
  },
  {
    id: 'sobral', name: 'ARA Alférez Sobral', num: 'A9', cls: 'Sotoyomo class', nation: 'Argentina', type: 'PG', role: 'Patrol ship, former tug', year: 1982, dim: [43.6, 10.3, 4], t: [534, 835], kts: 12.5, power: '1,500 bhp, 1 shaft, diesel-electric', crew: 49, range: '16,000 nm at 8 kts',
    blurb: 'A wartime American rescue tug used for coastal patrols. Two Sea Skuas from Lynx helicopters wrecked her bridge on 3 May 1982 while she searched for a lost bomber crew; her captain and seven others died, and the rest brought her home without a compass.',
    hull: { z: [0, 2.3, 60, 2.5, 66, 3.9, 100, 5], rake: 2, stern: 'round', sd: 0.7, ports: 1 },
    parts: [['h', 29, 75.7, 0.62, 2.2], ['h', 46.6, 74, 0.5, 2.3], ['b', 64, 74.4, 0.46, 'late', 1, { top: 9.4 }], ['f', 50.5, 9.6, 3, 2.2, { cap: 'band' }], ['m', 65.7, 18.5, 'pole', { yards: [15.6, 1.6, 13, 1] }], ['g', 't978', 66.6, 0, 9.5], ['m', 34, 16.5, 'tripod', { at: 12, r: 0, legs: -2, yards: [] }], ['k', 32.6, 0, 9, 18, 0], ['o', [57], 0.66, 5, 0.3], ['r', [44], 0.6]],
    guns: [['us40s', 81, 0, 0.4], ['us20', 62, 0.72, 0.1]],
  },
  {
    id: 'irizar', name: 'ARA Almirante Irízar', num: 'Q5', cls: 'Almirante Irízar', nation: 'Argentina', type: 'AK', role: 'Icebreaker', year: 1982, side: 0x7a2c22, dim: [121.3, 25.2, 9.5], t: [11811, 14899], kts: 16.5, power: '16,200 shp, 2 shafts, diesel-electric', crew: 133, air: [['sh3ar', 2]],
    blurb: 'A Finnish-built icebreaker for the supply of the Antarctic stations. She carried troops and helicopters to the Falklands in April 1982 and came back in June painted white, as a hospital ship.',
    hull: { z: [0, 3.4, 11.7, 3.4, 11.7, 6.3, 78, 6.3, 82, 8.4, 100, 8.6], rake: 7, stern: 'cruiser', sd: 0.7, sw: 0.6, ports: 1, form: 'mod' },
    parts: [['h', 11.7, 28, 0.74, 2.8, { rail: 0 }], ['h', 3, 28.4, 0.86, 0.4, { z: 9, rail: 0 }], ['h', 28, 57, 0.72, 10.6], ['h', 57, 77, 0.86, 11.4], ['h', 58, 76, 0.7, 2.8], ['b', 62, 76.6, 0.86, 'mod', 1, { top: 23.4 }], ['f', 46, 25.5, 7.4, 4.6, { cap: 'band' }], ['m', 63.4, 42.5, 'lattice', { at: 34, r: 1.4, yards: [36, 3], arms: [33.6, 2.4] }], ['g', 'sps10', 65.8, 0, 33.8], ['g', 't978', 70, 0, 1.4], ['m', 35, 38, 'pole', { yards: [30, 1.4] }], ['k', 29.6, 0.62, 7, 9, 0.4], ['o', [36, 45], 0.86, 9, 1], ['p', 12, 8.4]],
    guns: [['us40s', 85, 0.4, 0.1]],
  },
  {
    id: 'bahiaparaiso', name: 'ARA Bahía Paraíso', num: 'B1', cls: 'Bahía Paraíso', nation: 'Argentina', type: 'AK', role: 'Polar transport', year: 1982, side: 0x7a2c22, dim: [130.7, 19.5, 7], t: [5270, 9600], kts: 18, power: '15,000 bhp, 2 shafts, diesel', crew: 124, air: [['puma', 1], ['alouette3', 1]],
    blurb: 'Brand new in 1982, she led the seizure of South Georgia, where her Puma was shot down. Repainted as a hospital ship she searched for the survivors of General Belgrano, and in 1989 she was lost on a rock in Antarctica.',
    hull: { z: [0, 6.4, 74, 6.4, 78, 9.4, 100, 10.2], rake: 6, stern: 'transom', sd: 0.8, sw: 0.6, ports: 1, form: 'mod' },
    parts: [['h', 0.8, 20, 0.9, 2.6, { rail: 0 }], ['h', 20, 50, 0.84, 8], ['h', 34, 50, 0.7, 2.8], ['b', 41, 50, 0.84, 'mod', 1, { top: 20 }], ['f', 31, 21.6, 6, 4.4, { cap: 'band' }], ['m', 42.6, 32, 'tower', { at: 27, r: 1.1, yards: [28, 2.6] }], ['g', 't978', 44.6, 0, 1.2], ['h', 53, 60, 0.6, 1.2], ['h', 65, 73, 0.6, 1.2], ['k', 62.4, 0, 14, 14, 0], ['o', [28, 37], 0.92, 8, 1], ['p', 10.4, 8]],
    guns: [],
  },
  {
    id: 'islasmalvinas', name: 'PNA Islas Malvinas', num: 'GC82', cls: 'Z-28 class', nation: 'Argentina', type: 'PT', role: 'Coast guard cutter', year: 1982, dim: [27.6, 5.3, 1.3], t: [75, 81], kts: 22, power: '2,100 bhp diesels, 2 shafts', crew: 15, range: '1,200 nm at 12 kts',
    blurb: 'A small German-built cutter that worked as harbour pilot and guard at Port Stanley under almost daily attack. The Royal Navy took her on 14 June 1982 and ran her as HMS Tiger Bay.',
    hull: { z: [0, 1.5, 60, 1.9, 100, 2.8], rake: 2.6, stern: 'transom', sd: 0.84, sw: 0.78, ports: 0 },
    parts: [['h', 24, 66, 0.62, 1.1], ['b', 44, 62, 0.6, 'late', 1, { top: 4.8 }], ['m', 46, 9.4, 'pole', { yards: [7.6, 1] }], ['g', 't978', 49, 0, 0.5], ['o', [14], 0, 3.6, 0.3]],
    guns: [['us20', 76, 0, 0.1]],
  },
  {
    id: 'buensuceso', name: 'ARA Bahía Buen Suceso', num: 'B6', cls: 'Bahía Aguirre class', nation: 'Argentina', type: 'AK', role: 'Naval transport', year: 1982, dim: [102.5, 14.4, 5.2], t: [3100, 5000], kts: 14.5, power: '3,750 bhp, 2 shafts, diesel', crew: 100,
    blurb: 'It was this ship that put a party of scrap merchants ashore on South Georgia in March 1982, and began the quarrel. She was strafed at Fox Bay in May, driven ashore, and later towed out and sunk as a target.',
    hull: { z: [0, 5, 78, 5.2, 100, 7], rake: 4, stern: 'cruiser', sd: 0.7, ports: 1 },
    parts: [['h', 7.6, 57, 0.86, 2.4], ['h', 35.6, 57, 0.7, 2.6], ['b', 47, 57, 0.7, 'late', 1, { top: 12.4 }], ['f', 42, 14.2, 4.4, 3.2, { cap: 'band' }], ['m', 20.3, 25.5, 'pole', { yards: [] }], ['m', 48, 21.6, 'pole', { yards: [18, 2] }], ['h', 72.6, 76.6, 0.5, 2.4], ['m', 74.6, 28, 'pole', { yards: [] }], ['k', 73, 0, 11, 12, 0], ['k', 76, 0, 11, 9, 0], ['k', 21.6, 0, 9, 9, 0], ['h', 62, 70, 0.4, 0.9], ['h', 79, 86, 0.4, 0.9], ['o', [31, 38], 0.8, 8, 0.6], ['v', [58.6, 77.8], 0.5, 0.4]],
    guns: [],
  },
  {
    id: 'medanos', name: 'ARA Punta Médanos', num: 'B18', cls: 'Punta Médanos', nation: 'Argentina', type: 'AK', role: 'Fleet oiler', year: 1982, dim: [153, 18.9, 8.7], t: [7000, 16331], kts: 18, power: '9,500 shp, 2 shafts', crew: 99, range: '13,500 nm at 15 kts',
    blurb: 'Built on the Tyne in 1950 and a fast tanker for her day. She was the oiler behind the carrier group when it went to sea in April and May 1982.',
    hull: { z: [0, 6.4, 30.6, 6.4, 30.6, 4.4, 80, 4.4, 80, 7.4, 100, 9.7], rake: 5, stern: 'cruiser', sd: 0.7, ports: 1, form: 'mod' },
    parts: [['h', 7, 29, 0.7, 2.4], ['h', 9, 25, 0.54, 2.2], ['f', 18, 17.6, 7, 4.4, { cap: 'band' }], ['h', 51.7, 58.5, 0.78, 5], ['b', 52.2, 58.4, 0.66, 'late', 1, { top: 14.4 }], ['m', 54, 20, 'pole', { yards: [18, 2] }], ['h', 30.6, 51.7, 0.12, 1.5], ['h', 58.5, 80, 0.12, 1.5], ['m', 43, 24.7, 'pole', { y: 0.5, yards: [] }], ['m', 67.7, 24.7, 'pole', { y: 0.5, yards: [] }], ['k', 44, 0.5, 9, 6, 0.9], ['k', 68.7, 0.5, 9, 6, 0.9], ['m', 80.9, 31.6, 'pole', { yards: [25, 1.6] }], ['o', [12, 23], 0.8, 8, 0.6], ['v', [36, 47, 62, 74], 0.5, 0.35]],
    guns: [],
  },
];
