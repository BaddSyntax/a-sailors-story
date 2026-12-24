import type { Plan } from './shipplan.ts';

/* Israel. The Cherbourg boats share one hull: the all-gun first form, the missile boats made of it, and the second six with a 76 mm gun. */
const SAAR: Plan = {
  id: 'saar1', fix: { ecm: 0.35, chaff: 8 }, name: 'INS Mivtach (1968)', cls: "Sa'ar 1 class", nation: 'Israel', type: 'PG', role: 'Fast attack craft', year: 1968, dim: [45, 7, 1.8], t: [220, 250], kts: 40, power: '13,500 bhp, 4 shafts, diesel', crew: 35, range: '2,500 nm at 15 kts',
  batch: ['saar1', "Sa'ar 1", 'Guns only, three of 40 mm, with homing torpedoes and a sonar against submarines.'],
  blurb: 'First of twelve boats built at Cherbourg to a German design. She came home with guns alone, because her missiles were not ready when the war of June 1967 broke out.',
  hull: { z: [0, 2.1, 55, 2.2, 100, 3.1], rake: 2.2, bow: 'raked', stern: 'transom', form: 'dd', ports: 0, sd: 0.8, sw: 0.7 },
  parts: [['h', 7.8, 12.8, 0.36, 1.1], ['h', 28, 32.6, 0.46, 1], ['h', 45.4, 48.8, 0.5, 1.9], ['h', 49.4, 65, 0.7, 2.2, { w1: 0.56, r: 1 }], ['b', 54, 64, 0.52, 'late', 1, { top: 6.4 }], ['m', 51.2, 11.2, 'lattice', { at: 10.9, r: 0.75, arms: [8.6, 1.8] }], ['g', 'neptune', 53.8, 0, 8.6], ['m', 59, 13.4, 'pole', { yards: [] }]],
  guns: [['se40_70', [22, 38.6, 79.6], 0, 0.1], ['mk32', 14.6, 0.6, 0.1], ['us50s', 57, 0.5, 0.1]],
  num: '311',
};
export const PLANS_SOUTH: Plan[] = [
  SAAR,
  {
    ...SAAR, id: 'saar2', fix: { ecm: 0.55, chaff: 24 }, name: 'INS Mivtach', cls: "Sa'ar 2 class", role: 'Missile boat', year: 1973, crew: 40, batch: ['saar1', "Sa'ar 2", 'Gabriel missiles in a turning triple launcher amidships and two fixed boxes forward, for one of the three guns.'],
    blurb: 'The Cherbourg gunboat with Gabriel missiles added. In October 1973 these boats fought off Latakia and Damietta, the first battles of missile boats against each other, and lost none of their number.',
    parts: [...SAAR.parts, ['g', 'rtn10', 55.6, 0, 0.1]],
    guns: [['se40_70', [22, 79.6], 0, 0.1], ['gabriel3', 38.4, 0, 0.1, { face: 0 }], ['gabriel', 70, 0.42, 0.1, { face: 0 }], ['us50s', 57, 0.5, 0.1]],
  },
  {
    ...SAAR, id: 'saar3', fix: { ecm: 0.6, chaff: 32 }, name: 'INS Hanit', cls: "Sa'ar 3 class", role: 'Missile boat', year: 1973, crew: 40, num: '342', batch: ['saar1', "Sa'ar 3", 'A 76 mm gun forward and two triple launchers for Gabriel aft; the bridge has small wings.'],
    blurb: 'One of the last five of the Cherbourg boats, slipped out of harbour on Christmas Eve 1969 in spite of the French embargo. At Latakia the 76 mm guns of her group finished what the missiles had begun.',
    parts: [['h', 7.8, 12.8, 0.36, 1.1], ['h', 27, 31.6, 0.46, 1], ['h', 43.4, 47, 0.5, 1.9], ['h', 47.6, 66.6, 0.7, 1.9], ['h', 49.6, 55.4, 0.72, 1.3], ['b', 54.4, 62.8, 0.54, 'late', 1, { top: 6.4 }], ['m', 50.6, 11.2, 'lattice', { at: 10.9, r: 0.75, arms: [8.8, 1.8] }], ['g', 'neptune', 53, 0, 8.8], ['m', 59, 13.4, 'pole', { yards: [] }], ['g', 'rtn10', 57, 0, 0.1]],
    guns: [['us76_62', 72.8, 0, 0.1], ['gabriel3', [37, 20.4], 0, 0.1, { face: 0 }], ['us50s', 57, 0.48, 0.1]],
  },
  {
    id: 'reshef', fix: { ecm: 0.6, chaff: 36 }, name: 'INS Reshef', cls: "Reshef class, Sa'ar 4", nation: 'Israel', type: 'PG', role: 'Missile boat', year: 1973, dim: [58.1, 7.6, 2.4], t: [415, 450], kts: 32, power: '14,000 bhp, 4 shafts, diesel', crew: 45, range: '4,000 nm at 17 kts',
    batch: ['reshef', "Sa'ar 4", 'Two 76 mm guns and seven Gabriel missiles.'],
    blurb: 'Built at Haifa so that no embargo could stop her, and longer than the Cherbourg boats for the passage round Africa to the Red Sea. She joined in time for the battle off Latakia in October 1973.',
    hull: { z: [0, 2.4, 55, 2.6, 100, 3.3], rake: 2.8, bow: 'raked', stern: 'transom', form: 'dd', ports: 0, sd: 0.8, sw: 0.7 },
    parts: [['h', 43.6, 68, 0.72, 2.6], ['h', 56, 67.6, 0.6, 1.1], ['b', 59.4, 67.4, 0.56, 'late', 1, { top: 7.7 }], ['m', 50, 13.6, 'lattice', { at: 13, r: 1, yards: [11.1, 2], arms: [10.9, 2.2] }], ['g', 'neptune', 53, 0, 10.9], ['m', 49, 19, 'pole', { yards: [15.4, 0.6] }], ['g', 'rtn10', 57.3, 0, 0.1], ['m', 60.2, 15.4, 'pole', { yards: [] }], ['g', 'corvus', 53.6, 0.5, 0.1]],
    guns: [['us76_62', [74.8, 9.6], 0, 0.1], ['gabriel', [30, 37.2], 0.42, 0.1, { face: 0 }], ['gabriel3', 20.4, 0, 0.1, { face: 0 }], ['us20', 46, 0.5, 0.1]],
  },
  {
    id: 'aliya', fix: { ecm: 0.62, chaff: 40 }, name: 'INS Aliya', cls: "Aliya class, Sa'ar 4.5", nation: 'Israel', type: 'PG', role: 'Missile boat', year: 1981, dim: [61.7, 7.6, 2.5], t: [450, 500], kts: 31, power: '14,000 bhp, 4 shafts, diesel', crew: 53, range: '3,000 nm at 17 kts',
    batch: ['reshef', "Sa'ar 4.5", 'Three and a half metres longer, with a hangar and landing deck for a helicopter in place of the after gun and launchers.'],
    blurb: 'A missile boat with a hangar as large as the rest of her superstructure. Her helicopter looks over the horizon and finds targets for the whole flotilla.',
    air: [['panther', 1]],
    hull: { z: [0, 2.4, 55, 2.6, 100, 3.3], rake: 2.8, bow: 'raked', stern: 'transom', form: 'dd', ports: 0, sd: 0.8, sw: 0.7 },
    parts: [['p', 12, 5], ['h', 24.4, 45.6, 0.84, 4.6], ['h', 49.6, 70.6, 0.72, 2.6], ['h', 58, 69.6, 0.6, 1.1], ['b', 61.6, 69.4, 0.56, 'late', 1, { top: 7.7 }], ['m', 53, 13.6, 'lattice', { at: 13, r: 1, yards: [11.1, 2], arms: [10.9, 2.2] }], ['g', 'neptune', 55.8, 0, 10.9], ['m', 52.2, 17.6, 'pole', { yards: [15.4, 0.6] }], ['g', 'rtn10', 59.4, 0, 0.1], ['m', 62.6, 15, 'pole', { yards: [] }], ['g', 'corvus', 56.6, 0.5, 0.1]],
    guns: [['phalanx', 86.4, 0, 0.1], ['gabriel', 77.4, 0.42, 0.1, { face: 0 }], ['harpoon', 47.6, 0, 0.1, { rounds: 4 }], ['us20', 39, 0.5, 0.1]],
  },
];
