import type { Plan } from './shipplan.ts';

/* Western-built warships of Libya and Iraq. */
export const PLANS_MED_EAST: Plan[] = [
  {
    id: 'datassawari', name: 'Dat Assawari', cls: 'Dat Assawari, Vosper Mark 7', nation: 'Libya', type: 'DD', role: 'Frigate', year: 1973, dim: [100.6, 11, 3.4], t: [1325, 1625], kts: 37.5, power: '46,400 shp gas turbines and diesels, 2 shafts', crew: 132, range: '5,700 nm at 17 kts',
    blurb: 'Ordered from Vosper Thornycroft by King Idris and delivered to Colonel Gaddafi. A bomb damaged her in 1980 while she was being refitted at Genoa.',
    num: 'F01', hull: { z: [0, 4.2, 22.6, 4.3, 28, 6.9, 72, 7, 74.4, 5.2, 100, 6.8], rake: 5, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [
      ['h', 19.4, 23, 0.44, 2.6], ['h', 28.6, 42, 0.5, 0.9], ['f', 33.6, 12.8, 6.4, 3.8, { cap: 'slant', rake: 0.6 }], ['h', 37, 41, 0.42, 4.2], ['h', 39.6, 41.4, 0.22, 2.4], ['g', 'm20', 40.4, 0, 0.1], ['h', 42, 49, 0.42, 1.2], ['h', 49, 66, 0.72, 2.6, { ch: 0.8 }], ['h', 66, 73.6, 0.6, 1.2], ['h', 51, 57.6, 0.4, 2.6],
      ['b', 57.6, 65.6, 0.66, 'late', 1, { top: 12.2 }], ['m', 53.8, 18, 'tower', { r: 1.4, yards: [16.6, 2.2] }], ['g', 'aws1', 53.8, 0, 18.4], ['m', 51.6, 26, 'pole', { yards: [21, 2] }], ['g', 't978', 60, 0, 0.8], ['o', [46], 0.8, 7, 0.4], ['v', [44.6, 47.4], 0.2, 0.4], ['w', 90, 0.8],
    ],
    guns: [['uk45_55', 80, 0, 0.05], ['uk40s', 70, 0.4, 0.1], ['oe35t', 3.6, 0, 0.1], ['seacat', 26.8, 0.5, 0.1], ['limbo', 10.6, 0, 0.05]],
  },
  {
    id: 'assad', name: 'Assad al Tadjer', cls: 'Assad class (Wadi M\'ragh)', nation: 'Libya', type: 'PG', role: 'Missile corvette', year: 1979, dim: [61.7, 9.3, 2.5], t: [545, 670], kts: 33, power: '18,000 bhp diesel, 4 shafts', crew: 58, range: '4,150 nm at 18 kts',
    blurb: 'Fincantieri gave this hull four Otomat missiles, and Ecuador and Iraq ordered the same type. In March 1986 American carrier aircraft attacked the Libyan boats in the Gulf of Sidra and sank one of this class.',
    smooth: 1, num: '412', hull: { z: [0, 2.8, 60, 2.8, 100, 4.3], rake: 3.2, bow: 'raked', stern: 'transom', ports: 0 },
    parts: [['h', 40, 65.4, 0.66, 2.8, { ch: 0.8 }], ['h', 44, 58, 0.5, 2, { ch: 0.5 }], ['b', 57.6, 64.6, 0.58, 'late', 1, { top: 8.6 }], ['m', 52.6, 13.6, 'lattice', { at: 13.2, r: 0.9, yards: [12, 1.6] }], ['g', 'ran11', 52.6, 0, 13.8], ['m', 51, 19, 'pole', { yards: [] }], ['g', 'rtn10', 61, 0, 0.5], ['g', 'n3rm20', 56, 0, 0.4], ['v', [47], 0.24, 0.35], ['w', 92, 0.6]],
    guns: [['us76_62', 76.6, 0, 0.05], ['oe35t', 13, 0, 0.1], ['otomat1', 22.4, 0.5, 0.05, { face: 28 }], ['otomat1', 33.4, 0.5, 0.05, { face: 28 }], ['mk32', 48, 0.8, 0.05], ['minekb', 5, 0.7]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'mussa', name: 'Mussa ibn Nussair', cls: 'Assad class, helicopter version', nation: 'Iraq', type: 'PG', role: 'Missile corvette', year: 1986, dim: [62.3, 9.3, 2.6], t: [600, 675], kts: 37.5, power: '24,400 bhp diesel, 4 shafts', crew: 51, range: '4,000 nm at 18 kts', air: [['ab212', 1]],
    blurb: 'One of two with a helicopter deck over the stern in place of some of the missiles. The hangar is shown run out; it slid back to clear the deck for flying. War with Iran and then the embargo of 1990 kept her at La Spezia, where an Iraqi crew waited for her for years.',
    smooth: 1, num: 'F210', hull: { z: [0, 2.9, 60, 3, 100, 4.7], rake: 3.2, bow: 'raked', stern: 'transom', ports: 0 },
    parts: [['h', 0.8, 46, 0.86, 2.4], ['p', 7, 3.3], ['h', 14, 36.4, 0.62, 4.6], ['h', 46, 73.6, 0.68, 4, { ch: 0.8 }], ['b', 66, 73.4, 0.6, 'late', 1, { top: 9.4 }], ['h', 58, 65, 0.4, 1.6], ['m', 58.4, 18, 'lattice', { at: 17, r: 1, yards: [15.6, 1.8] }], ['g', 'ran11', 58.4, 0, 18.4], ['m', 57, 23, 'pole', { yards: [] }], ['g', 'rtn10', 69.6, 0, 0.5], ['g', 'rtn20', 62.6, 0, 0.2], ['v', [55.6], 0.3, 0.35], ['w', 93, 0.6]],
    guns: [['us76_62', 79.4, 0, 0.05], ['it40t', 50, 0, 0.1], ['otomat1', 40.6, 0.5, 0.05, { face: 28 }]],
  },
  {
    id: 'khaldoum', name: 'Ibn Khaldoum', cls: 'Ibn Khaldoum', nation: 'Iraq', type: 'DD', role: 'Training frigate', year: 1980, dim: [96.7, 11.2, 3.6], t: [1650, 1850], kts: 26, power: '22,000 shp gas turbine and diesels, 2 shafts', crew: 93, range: '4,000 nm at 20 kts',
    blurb: 'A school ship for a hundred cadets, built in Yugoslavia, and for ten years the only sizeable warship Iraq had. Coalition aircraft set her on fire in February 1991.',
    num: '507', hull: { z: [0, 2.5, 8.8, 2.5, 9.8, 4.6, 36.4, 4.4, 38.4, 6.5, 72, 6.9, 76.4, 5.1, 100, 6.6], rake: 5, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [
      ['h', 11.6, 28.6, 0.6, 2.4], ['h', 28.6, 40, 0.5, 2.4], ['f', 35, 13.2, 7.6, 4, { cap: 'slant', rake: 0.4 }], ['h', 38.6, 72, 0.66, 2.4, { ch: 0.8 }], ['h', 52, 64.8, 0.5, 2.6], ['b', 64.4, 72, 0.64, 'late', 1, { top: 12.4 }], ['m', 27.2, 19.4, 'pole', { yards: [15.4, 3] }], ['m', 52.6, 23, 'tower', { r: 1.2, yards: [20, 2, 17, 2] }], ['g', 't978', 55.3, 0, 16.6], ['g', 't1006', 54.6, 0, 20.4], ['g', 'nlv200', 67.8, 0, 0.8],
      ['o', [36.6], 0.84, 6.5, 2.4], ['l', [47], 0.5, 0.4], ['v', [43, 50], 0.3, 0.45], ['w', 90, 0.7],
    ],
    guns: [['se57', 82, 0, 0.05], ['uk40s', 16.6, 0, 0.1], ['us20t', 74, 0.44, 0.1], ['us20t', 22.6, 0.4, 0.1], ['rbu1200', 78, 0.4, 0.1], ['rurail', 2.6, 0.5]],
  },
];
