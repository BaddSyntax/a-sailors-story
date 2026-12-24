import type { Plan } from './shipplan.ts';

/* Ships of Asia and Russia, ninth sheet: twin hulls. */
export const PLANS_ASIA9: Plan[] = [
  {
    id: 'bora', name: 'Bora', cls: 'Bora class, Project 1239', nation: 'Russia', type: 'PG', role: 'Missile corvette', year: 1997, dim: [65.6, 17.2, 3.3], t: [910, 1050], kts: 53, power: '60,000 shp gas turbine and diesel, 2 shafts', crew: 68, range: '800 nm at 55 kts',
    blurb: 'Two narrow hulls with a cushion of air blown between them carry her past fifty knots with eight supersonic missiles. Only two were finished, both for the Black Sea Fleet.',
    num: '615', smooth: 1, hull: { z: [0, 5.2, 100, 6.6], bow: 'raked', rake: 5, stern: 'transom', ports: 0, sd: 0.96, sw: 0.86, ent: 0.36, full: 3.4, flare: 0.8, twin: [0.4, 1.6] },
    parts: [['h', 10, 32, 0.6, 2.6], ['h', 32, 66, 0.52, 2.8], ['h', 34, 64, 0.44, 2.6], ['b', 54, 66, 0.52, 'late', 1, { top: 13 }], ['g', 'bandstand', 58.6, 0, 0.3], ['m', 45, 22, 'lattice', { at: 18.4, r: 1.5, yards: [16.4, 2.4] }], ['g', 'crossdome', 45, 0, 18.6], ['g', 'basstilt', 36, 0, 0.6], ['g', 'pk10', 68.6, 0.4, 0.1], ['v', [26], 0.3, 0.3]],
    guns: [['ru76_59', 82, 0, 0.05], ['ssn22', 48, 0.82, 0.05, { face: 12 }], ['san4', 23, 0, 0.05], ['ak630', 72.4, 0, 0.6], ['ak630', 13, 0, 0.05]],
  },
  {
    id: 'type022', name: 'Hull 2208', cls: 'Houbei class, Type 022', nation: 'China', type: 'PG', role: 'Missile boat', year: 2006, dim: [42.6, 12.2, 1.5], t: [195, 224], kts: 36, power: '6,865 shp diesel, 4 pump jet', crew: 12, range: '300 nm at 36 kts',
    blurb: 'A wave-piercing catamaran on an Australian ferry pattern, built by the dozen in the 2000s. Each carries eight sea-skimming missiles in two sheds aft and hopes to fire them before anybody looks its way.',
    num: '2208', smooth: 1, hull: { z: [0, 3.4, 60, 3.4, 100, 3.9], bow: 'raked', rake: 5.4, stern: 'transom', ports: 0, sd: 0.94, sw: 0.9, ent: 0.34, full: 2.6, flare: 0.72, twin: [0.42, 1.5] },
    parts: [['h', 9, 33, 0.3, 2.2, { y: 0.52, ch: 0.5 }], ['h', 36, 70, 0.62, 1.9, { ch: 0.8, lean: 0.5 }], ['b', 46, 66, 0.5, 'mod', 1, { top: 7.8, lean: 0.4 }], ['m', 47, 13.4, 'tower', { r: 0.9, yards: [11.8, 1.6] }], ['g', 't362', 47, 0, 13.6], ['g', 'dts', 58, 0, 0.3]],
    guns: [['ak630', 78, 0, 0.05], ['yj83', 21, 0.52, 0.05, { face: 0 }]],
  },
  {
    id: 'hibiki', name: 'Hibiki (1991)', cls: 'Hibiki class', nation: 'Japan', type: 'AK', role: 'Ocean surveillance ship', year: 1991, dim: [67, 29.9, 7.5], t: [2850, 3715], kts: 11, power: '3,000 shp diesel-electric, 2 shafts', crew: 40, range: '3,800 nm at 10 kts',
    blurb: 'Rides on two sunken bodies below the waves, so that she stays steady at walking pace while she tows a listening cable miles long. Her catch, the sounds of submarines, is shared with the Americans.',
    num: '5201', smooth: 1, hull: { z: [0, 10.4, 100, 11.4], bow: 'raked', rake: 2, stern: 'transom', ports: 0, sd: 0.94, sw: 0.94, ent: 0.16, full: 4, flare: 1, twin: [0.52, 5.4, 0.36] },
    parts: [['p', 11, 6.4], ['h', 27, 80, 0.72, 3], ['h', 46, 78, 0.6, 2.8], ['b', 66, 78, 0.6, 'mod', 1, { top: 20 }], ['f', 38, 18.4, 5, 3, { y: 0.52, cap: 'box' }], ['m', 63, 29, 'tower', { r: 1.1, yards: [26, 3] }], ['g', 'ops18', 63, 0, 29.2], ['g', 'cnsat', 56, 0.4, 0.3], ['o', [49], 0.8, 7, 0.5]],
    guns: [],
  },
];
