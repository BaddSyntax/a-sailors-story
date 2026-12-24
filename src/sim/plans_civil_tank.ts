import type { Plan } from './shipplan.ts';

/* Tankers, 1942 to today. All float at their laden draught. Colours are those of merchant ships in general, no owner's livery. */
const RED_DECK: [number, number] = [0x523c35, 0x6a3029], GREEN_DECK: [number, number] = [0x47584e, 0x6a3029];
export const PLANS_CIVIL_TANK: Plan[] = [
  {
    id: 't2tanker', name: 'SS Mission Buenaventura', cls: 'T2 tanker', nation: 'USA', type: 'AK', role: 'Oil tanker', year: 1944, paint: 'wargrey', coat: [0x4d4a48, 0x6a3029], dim: [159.6, 20.7, 9.2], t: [5700, 21880], kts: 15, power: '6,000 shp turbo-electric, 1 shaft', crew: 52, range: '12,600 nm at 14 kts',
    blurb: 'The oil of the Allied armies went to war in ships like this. More than five hundred T2s were built, the quickest in thirty-three days, and survivors carried the peacetime oil trade for twenty years.',
    hull: { form: 'box', z: [0, 5.6, 25, 5.2, 25, 2.8, 53, 2.8, 53, 5.2, 62, 5.2, 62, 2.8, 86, 3.4, 86, 6, 100, 7.4], rake: 5, stern: 'cruiser', ent: 0.24, run: 0.3, ports: 1 },
    parts: [['q', 'house', 4, 23, { w: 0.84, n: 1, h: 2.5 }], ['q', 'house', 8, 21, { w: 0.6, n: 1, h: 2.5 }], ['f', 14, 19.5, 5.4, 4.6], ['q', 'house', 54, 61, { w: 0.9, n: 1, h: 2.5 }], ['q', 'house', 54.6, 60.6, { w: 0.76, n: 1, h: 2.5, wing: 1, open: 1 }], ['m', 56, 28, 'pole', { yards: [25, 3] }], ['q', 'tank', 26, 53, { n: 4, walk: 2.6, y: 0.75 }], ['q', 'tank', 62.6, 85.6, { n: 4, walk: 2.6, y: 0.3 }], ['q', 'derrick', 49, 49, { y: 0.4, top: 13, to: [-9] }], ['q', 'boats', 9, 20, { n: 2, y: 0.84, l: 7.3 }], ['q', 'boats', 55, 60, { n: 1, y: 0.86, l: 7.3 }], ['m', 82, 22, 'pole', { yards: [] }], ['v', [21.6, 6], 0.4, 0.5]],
    guns: [],
  },
  {
    id: 'torreycanyon', name: 'SS Torrey Canyon', cls: 'Torrey Canyon', nation: 'USA', type: 'AK', role: 'Oil tanker', year: 1966, paint: 'merchant', side: 0x1f2225, coat: RED_DECK, dim: [296.9, 38.2, 16.6], t: [22500, 141000], kts: 17, power: '25,290 shp steam turbines, 1 shaft', crew: 36, range: '16,000 nm at 16 kts',
    blurb: 'Built for sixty thousand tons and stretched in Japan to twice that. On 18 March 1967 she ran onto the Seven Stones off Cornwall at full speed; the RAF bombed the wreck to burn the oil, and the world learned what a tanker could do to a coast.',
    hull: { form: 'box', z: [0, 7.6, 21, 7, 21, 4.4, 93, 4.6, 93, 7.4, 100, 8.8], rake: 8, stern: 'cruiser', ent: 0.22, run: 0.28 },
    parts: [['q', 'house', 4, 19, { w: 0.86, n: 1, h: 2.7 }], ['q', 'house', 6, 17, { w: 0.66, n: 2, h: 2.7 }], ['f', 11, 29, 9, 6.4, { cap: 'slant', rake: 1.4, col: 0xa9894e }], ['q', 'house', 53, 58, { w: 0.9, n: 1, h: 2.7 }], ['q', 'house', 53.4, 57.8, { w: 0.76, n: 3, h: 2.7, wing: 1, open: 1 }], ['m', 55, 34, 'pole', { yards: [31, 3] }], ['g', 'sps53', 56.6, 0, 1.6], ['q', 'tank', 21.4, 53, { n: 5, walk: 3, y: 0.82 }], ['q', 'tank', 58.4, 92.6, { n: 5, walk: 3, y: 0.3 }], ['q', 'derrick', 46, 46, { y: 0.4, top: 20, to: [-13] }], ['q', 'boats', 8, 15, { n: 1, y: 0.82, l: 8.5 }], ['q', 'boats', 53.8, 57.4, { n: 1, y: 0.86, l: 8 }], ['m', 89, 25, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'exxonvaldez', name: 'SS Exxon Valdez', cls: 'Exxon Valdez', nation: 'USA', type: 'AK', role: 'Crude oil tanker', year: 1986, paint: 'merchant', side: 0x2b4568, coat: RED_DECK, dim: [300.8, 50.6, 19.5], t: [29000, 240291], kts: 16.3, power: '31,650 bhp diesel, 1 shaft', crew: 20, range: '20,000 nm at 15 kts',
    blurb: 'On 24 March 1989 she ran onto Bligh Reef in Alaska and spilled some eleven million gallons of crude. The law that followed gave every new tanker a second skin.',
    hull: { form: 'box', z: [0, 7.4, 94, 7.4, 94, 9.4, 100, 10], bow: 'bulb', rake: 6, stern: 'transom', over: 4, ent: 0.18, run: 0.22 },
    parts: [['q', 'house', 8, 13.6, { w: 0.62, n: 6, h: 2.9, wing: 1 }], ['q', 'house', 2.4, 7, { w: 0.44, n: 3, h: 3 }], ['f', 4.8, 32, 9, 7, { cap: 'slant', col: 0xb3b2aa }], ['m', 11.8, 38, 'pole', { yards: [35, 3] }], ['g', 'sps64', 12.6, 0, 1.4], ['q', 'tank', 15, 93, { n: 5 }], ['q', 'crane', 51.6, 51.6, { y: 0.34, top: 21, to: [16] }], ['q', 'boats', 9, 12, { n: 1, y: 0.74, l: 8, shut: 1 }], ['m', 96, 23, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'stenaimmaculate', name: 'MV Stena Immaculate', cls: 'MR2 product tanker', nation: 'USA', type: 'AK', role: 'Product tanker', year: 2017, paint: 'merchant', side: 0x24384e, coat: GREEN_DECK, smooth: 1, dim: [183.2, 32.2, 13.2], t: [11700, 61400], kts: 14.5, power: '12,900 bhp diesel, 1 shaft', crew: 23, range: '14,000 nm at 14 kts',
    blurb: 'Petrol, diesel and jet fuel move about the world in this size of ship. She was at anchor off the Humber with jet fuel for the American forces in March 2025 when a container ship ran into her side and both caught fire.',
    hull: { form: 'box', z: [0, 6, 92, 5.8, 92, 8.4, 100, 9.2], bow: 'bulb', rake: 5, stern: 'transom', over: 4, ent: 0.2, run: 0.24 },
    parts: [['q', 'house', 11, 19, { w: 0.66, n: 5, h: 2.8, wing: 1 }], ['q', 'house', 4, 10, { w: 0.5, n: 3, h: 2.9 }], ['f', 7, 26, 7, 5.4, { cap: 'box', col: 0x24384e }], ['m', 16.4, 32, 'pole', { yards: [29, 2.6] }], ['g', 'sps73', 17.6, 0, 1.4], ['q', 'tank', 20.6, 90.6, { n: 7 }], ['q', 'crane', 55, 55, { y: 0.24, side: 1, top: 18, to: [14] }], ['q', 'boats', 12, 17, { n: 1, y: 0.8, l: 7, shut: 1 }], ['m', 95, 19, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'siriusstar', name: 'MV Sirius Star', cls: 'Sirius Star', nation: 'Saudi Arabia', type: 'AK', role: 'Crude oil tanker', year: 2008, paint: 'merchant', side: 0x2c2f31, coat: RED_DECK, smooth: 1, dim: [332, 58, 22.5], t: [43000, 361000], kts: 15.8, power: '39,000 bhp diesel, 1 shaft', crew: 25, range: '24,000 nm at 15 kts',
    blurb: 'Two million barrels of crude in one hull. Somali pirates climbed aboard in November 2008, four hundred and fifty miles out, and held the largest ship ever hijacked until a ransom came down by parachute.',
    hull: { form: 'box', z: [0, 8, 94, 7.8, 94, 9.8, 100, 10.4], bow: 'bulb', rake: 7, stern: 'transom', over: 5, ent: 0.16, run: 0.2 },
    parts: [['q', 'house', 8, 12.6, { w: 0.62, n: 7, h: 2.9, wing: 1 }], ['q', 'house', 2.4, 7, { w: 0.46, n: 3, h: 3 }], ['f', 4.8, 36, 9, 8, { cap: 'box', col: 0x31564a }], ['m', 11, 42, 'pole', { yards: [39, 3.4] }], ['g', 'sps73', 11.8, 0, 1.4], ['q', 'tank', 14, 93, { n: 5 }], ['q', 'crane', 52, 52, { y: 0.3, top: 24, to: [18] }], ['q', 'pad', 72, 78, { y: 0.55, side: 1, w: 0.34, h: 0.8 }], ['q', 'boats', 8.6, 11.8, { n: 1, y: 0.72, l: 8.5, shut: 1 }], ['m', 96.4, 24, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'batillus', name: 'SS Batillus', cls: 'Batillus class', nation: 'France', type: 'AK', role: 'Crude oil tanker', year: 1976, paint: 'merchant', side: 0x2c2f31, coat: RED_DECK, dim: [414.2, 63, 28.5], t: [77300, 627000], kts: 16.7, power: '64,800 shp steam turbines, 2 shafts', crew: 44, range: '42,000 nm at 16 kts',
    blurb: 'Ordered before the oil crisis and delivered after it, the largest ship built from new by measure worked for ten years, often at slow speed or laid up, and went straight to the breakers.',
    hull: { form: 'box', z: [0, 7.4, 95, 7.4, 95, 9.6, 100, 10], bow: 'bulb', rake: 6, stern: 'transom', over: 5, ent: 0.15, run: 0.2, sd: 0.9 },
    parts: [['q', 'house', 7.4, 12, { w: 0.7, n: 6, h: 3, wing: 1 }], ['q', 'house', 2, 6.8, { w: 0.62, n: 2, h: 3 }], ['f', 4.4, 36, 11, 6, { y: 0.36, cap: 'slant', col: 0xa9894e }], ['m', 10.6, 42, 'pole', { yards: [39, 4] }], ['g', 'sps64', 11.4, 0, 1.6], ['q', 'tank', 13, 94, { n: 6 }], ['q', 'crane', 54, 54, { y: 0.3, top: 24, to: [20] }], ['q', 'boats', 8, 11, { n: 1, y: 0.8, l: 9, shut: 1 }], ['m', 97, 24, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'jahreviking', name: 'MT Jahre Viking', cls: 'Seawise Giant', nation: 'Norway', type: 'AK', role: 'Crude oil tanker', year: 1991, paint: 'merchant', side: 0x5c2a24, coat: RED_DECK, dim: [458.5, 68.6, 24.6], t: [83192, 657019], kts: 16.5, power: '50,000 shp steam turbines, 1 shaft', crew: 40, range: '30,000 nm at 14 kts',
    blurb: 'The longest ship ever built. Launched in Japan as Seawise Giant, she was burnt out by Iraqi jets off Larak in 1988, given up as a loss, then repaired and sent back to sea. Laden she drew too much water for the English Channel, Suez or Panama.',
    hull: { form: 'box', z: [0, 5.2, 94, 5.2, 94, 7.6, 100, 8.4], bow: 'bulb', rake: 10, stern: 'transom', over: 6, ent: 0.16, run: 0.2, sd: 0.78 },
    parts: [['q', 'house', 7.6, 13, { w: 0.62, n: 6, h: 2.9, wing: 1 }], ['q', 'house', 2.6, 6.6, { w: 0.42, n: 3, h: 3 }], ['f', 4.6, 32, 13, 9, { col: 0x2f3a44, base: 1 }], ['m', 11.6, 40, 'pole', { yards: [36, 4] }], ['g', 'sps64', 12.3, 0, 1.6], ['q', 'tank', 14.6, 92, { n: 6 }], ['q', 'crane', 53.4, 53.4, { y: 0.3, top: 22, to: [22] }], ['q', 'boats', 8.6, 11.4, { n: 1, y: 0.72, l: 9.5, shut: 1 }], ['m', 95.6, 24, 'pole', { yards: [] }]],
    guns: [],
  },
];
