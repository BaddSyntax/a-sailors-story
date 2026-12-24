import type { Plan } from './shipplan.ts';

/* Passenger ships and the fishing fleet. */
const TEAK: [number, number] = [0x8a7a62, 0x6a3029];
export const PLANS_CIVIL_LINER: Plan[] = [
  {
    id: 'lusitania', name: 'RMS Lusitania', cls: 'Lusitania', nation: 'Britain', type: 'AK', role: 'Ocean liner', year: 1907, paint: 'merchant', side: 0x1d1f22, coat: TEAK, dim: [239.9, 26.7, 10.2], t: [31550, 44060], kts: 25, power: '76,000 shp steam turbines, 4 shafts', crew: 850, range: '5,000 nm at 24 kts',
    blurb: 'Built with government money to win back the Atlantic record, which she did at once. U-20 sank her off Ireland on 7 May 1915 with one torpedo; 1,197 people died in eighteen minutes, 128 of them American.',
    hull: { form: 'box', z: [0, 11.6, 10, 10.6, 80, 10.8, 80, 13, 100, 15], bow: 'plumb', rake: 1, stern: 'counter', over: 7, ent: 0.46, run: 0.4, ports: 3 },
    parts: [['q', 'house', 12, 82, { w: 0.99, n: 1, h: 2.7, look: 'prom' }], ['q', 'house', 16, 80, { w: 0.96, n: 1, h: 2.7, look: 'prom', r: 1 }], ['q', 'house', 24, 78, { w: 0.62, n: 1, h: 2.7, r: 1 }], ['q', 'house', 73, 77.6, { w: 0.5, n: 1, h: 2.4, wing: 0.98, open: 1, r: 1 }], ['f', 70, 42, 7.4, 5.8, { rake: 1.8, col: 0xa8452c }], ['f', 58.5, 42, 7.4, 5.8, { rake: 1.8, col: 0xa8452c }], ['f', 47, 42, 7.4, 5.8, { rake: 1.8, col: 0xa8452c }], ['f', 35.5, 42, 7.4, 5.8, { rake: 1.8, col: 0xa8452c }], ['m', 84, 52, 'pole', { yards: [], rake: 2.4 }], ['m', 19, 50, 'pole', { yards: [], rake: 2.4 }], ['q', 'boats', 26, 74, { n: 8, y: 0.86, l: 9 }], ['v', [31, 41, 43, 52.6, 54.6, 64, 66], 0.42, 0.8], ['q', 'band', 4, 97, { z: [6.6, 7.1], col: 0x9aa0a0, gap: 2.6 }]],
    guns: [],
  },
  {
    id: 'titanic', name: 'RMS Titanic', cls: 'Olympic class', nation: 'Britain', type: 'AK', role: 'Ocean liner', year: 1912, paint: 'merchant', side: 0x1a1c1f, coat: TEAK, dim: [269.1, 28.2, 10.5], t: [38500, 52310], kts: 23, power: '46,000 hp triple-expansion engines and turbine, 3 shafts', crew: 892, range: '6,000 nm at 21 kts',
    blurb: 'The largest ship in the world on her first voyage, and her last. She struck ice at twenty to midnight on 14 April 1912 and sank in under three hours, with boats for half of the 2,224 aboard; some 1,500 died.',
    hull: { form: 'box', z: [0, 14, 12, 13.2, 12, 10.6, 81.5, 11, 86, 11.2, 86, 13.6, 100, 15.6], bow: 'plumb', rake: 1.2, stern: 'counter', over: 7, ent: 0.42, run: 0.36, ports: 3 },
    parts: [['q', 'house', 17, 81, { w: 0.99, n: 1, h: 2.6 }], ['q', 'house', 19, 80.4, { w: 0.99, n: 1, h: 2.6, look: 'prom', r: 1 }], ['q', 'house', 40, 80, { w: 0.62, n: 1, h: 2.6, r: 1 }], ['q', 'house', 26, 33.6, { w: 0.5, n: 1, h: 2.6 }], ['q', 'house', 73.6, 79.6, { w: 0.5, n: 1, h: 0.2, wing: 0.98, open: 1 }], ['f', 68.6, 42.8, 7.4, 5.8, { rake: 2.6, col: 0xb08a48 }], ['f', 56.4, 42.8, 7.4, 5.8, { rake: 2.6, col: 0xb08a48 }], ['f', 44.2, 42.8, 7.4, 5.8, { rake: 2.6, col: 0xb08a48 }], ['f', 32, 42.8, 7.4, 5.8, { rake: 2.6, col: 0xb08a48 }], ['m', 84, 60, 'pole', { yards: [], rake: 4 }], ['m', 15, 58, 'pole', { yards: [], rake: 4 }], ['q', 'boats', 61, 76, { n: 4, y: 0.88, l: 9.1 }], ['q', 'boats', 22, 37, { n: 4, y: 0.88, l: 9.1 }], ['q', 'hatch', 87.4, 90.6, { w: 0.24, kind: 'canvas' }], ['q', 'hatch', 81.6, 84, { w: 0.4, h: 0.8, kind: 'canvas' }], ['v', [39, 50, 62], 0.4, 0.6]],
    guns: [],
  },
  {
    id: 'normandieliner', name: 'SS Normandie', cls: 'Normandie', nation: 'France', type: 'AK', role: 'Ocean liner', year: 1935, paint: 'merchant', side: 0x1a1c1f, coat: TEAK, dim: [313.6, 35.9, 11.2], t: [57600, 71300], kts: 30, power: '160,000 shp turbo-electric, 4 shafts', crew: 1345, range: '7,000 nm at 29 kts',
    blurb: 'The most beautiful of the great liners, with a dining room longer than the Hall of Mirrors and a hull shaped by a Russian exile that needed far less power than her rivals. She burned at her New York pier in 1942 while being made into a troopship.',
    hull: { form: 'box', z: [0, 11, 12, 10.6, 84, 13, 100, 18], bow: 'bulb', rake: 14, stern: 'counter', over: 7, ent: 0.5, run: 0.4, full: 2.1, ports: 3 },
    parts: [['q', 'house', 8, 83, { w: 0.98, n: 1, h: 2.8 }], ['q', 'house', 14, 82, { w: 0.98, n: 1, h: 2.8, look: 'prom', r: 1 }], ['q', 'house', 20, 80.6, { w: 0.98, n: 1, h: 2.8, look: 'prom', r: 1 }], ['q', 'house', 27, 79, { w: 0.6, n: 1, h: 2.8, r: 1 }], ['q', 'house', 72, 78, { w: 0.5, n: 1, h: 2.6, wing: 0.96, r: 1 }], ['f', 66, 48, 16, 7, { rake: 3.4, cap: 'slant', col: 0xa33426 }], ['f', 51, 46.4, 16, 7, { rake: 3.4, cap: 'slant', col: 0xa33426 }], ['f', 36, 44.4, 16, 7, { rake: 3.4, cap: 'slant', col: 0xa33426 }], ['m', 74.6, 56, 'pole', { yards: [], rake: 3 }], ['m', 22, 46, 'pole', { yards: [], rake: 3 }], ['q', 'boats', 30, 70, { n: 9, y: 0.9, l: 9.5 }], ['q', 'band', 85, 97, { z: [11.6, 11.9], col: 0xb8b8b0 }]],
    guns: [],
  },
  {
    id: 'queenmary36', name: 'RMS Queen Mary', cls: 'Queen Mary', batch: ['queenmary36', 'As a liner', 'Peacetime colours, twenty-four lifeboats and no guns.'], nation: 'Britain', type: 'AK', role: 'Ocean liner', year: 1936, paint: 'merchant', side: 0x1a1c1f, coat: TEAK, dim: [310.7, 36, 11.9], t: [66000, 81961], kts: 31.7, power: '160,000 shp geared turbines, 4 shafts', crew: 1101, range: '7,500 nm at 28 kts',
    blurb: 'Her rusting hull lay on the Clyde through the worst of the slump as a sign that the country had stopped; finished, she held the Atlantic record for fourteen years. She is a hotel at Long Beach.',
    hull: { form: 'box', z: [0, 14, 20, 12.6, 84, 13.6, 100, 18.4], rake: 9, stern: 'cruiser', ent: 0.46, run: 0.4, ports: 3 },
    parts: [['q', 'house', 9, 86, { w: 0.98, n: 1, h: 2.8 }], ['q', 'house', 13, 81, { w: 0.99, n: 1, h: 3, look: 'prom', r: 1 }], ['q', 'house', 19, 80, { w: 0.84, n: 1, h: 2.8, r: 1 }], ['q', 'house', 29, 79, { w: 0.6, n: 1, h: 2.8, r: 1 }], ['q', 'house', 73, 78.6, { w: 0.6, n: 1, h: 2.6, wing: 0.99, r: 1 }], ['f', 68, 47, 11, 7.4, { rake: 2.8, col: 0xa8452c }], ['f', 54, 45.4, 11, 7.4, { rake: 2.8, col: 0xa8452c }], ['f', 40, 43.6, 11, 7.4, { rake: 2.8, col: 0xa8452c }], ['m', 83.4, 58, 'pole', { yards: [], rake: 3 }], ['m', 25, 54, 'pole', { yards: [], rake: 3 }], ['q', 'boats', 24, 72, { n: 12, y: 0.98, l: 10.6, z: 23.4 }], ['v', [33, 35, 46, 48, 60, 62], 0.44, 1]],
    guns: [],
  },
  {
    id: 'queenmarywar', name: 'RMS Queen Mary', cls: 'Queen Mary', batch: ['queenmary36', 'As a troopship', 'Grey all over, guns fitted, life rafts stacked on the decks and bunks for a division.'], nation: 'Britain', type: 'AK', role: 'Troopship', year: 1943, paint: 'wargrey', side: 0x6c7579, coat: [0x5d5a54, 0x26282a], dim: [310.7, 36, 12.3], t: [66000, 85000], kts: 30, power: '160,000 shp geared turbines, 4 shafts', crew: 1100, range: '7,500 nm at 28 kts',
    blurb: 'The Grey Ghost sailed alone, zigzagging too fast for any U-boat. In July 1943 she carried 16,683 people, more than any ship before or since. Churchill said that the two Queens shortened the war by a year.',
    hull: { form: 'box', z: [0, 13.6, 20, 12.2, 84, 13.2, 100, 18], rake: 9, stern: 'cruiser', ent: 0.46, run: 0.4, ports: 3 },
    parts: [['q', 'house', 9, 86, { w: 0.98, n: 1, h: 2.8 }], ['q', 'house', 13, 81, { w: 0.99, n: 1, h: 3, look: 'prom', r: 1 }], ['q', 'house', 19, 80, { w: 0.84, n: 1, h: 2.8, r: 1 }], ['q', 'house', 29, 79, { w: 0.6, n: 1, h: 2.8, r: 1 }], ['q', 'house', 73, 78.6, { w: 0.6, n: 1, h: 2.6, wing: 0.99, r: 1 }], ['f', 68, 46.6, 11, 7.4, { rake: 2.8, cap: 'clinker' }], ['f', 54, 45, 11, 7.4, { rake: 2.8, cap: 'clinker' }], ['f', 40, 43.2, 11, 7.4, { rake: 2.8, cap: 'clinker' }], ['m', 83.4, 58, 'pole', { yards: [], rake: 3 }], ['m', 25, 54, 'pole', { yards: [], rake: 3 }], ['q', 'boats', 24, 72, { n: 12, y: 0.98, l: 10.6, z: 23 }], ['r', [22, 36, 50, 64, 76], 0.7], ['v', [33, 48, 62], 0.44, 1]],
    guns: [['uk6_45', 3.4, 0, 0.3], ['uk40s', [16, 85], 0.7, 0.6], ['us20', [21, 45, 59, 75.6], 0.5, 0.4]], labels: { main: '6-inch gun' },
  },
  {
    id: 'unitedstates', name: 'SS United States', cls: 'United States', nation: 'USA', type: 'AK', role: 'Ocean liner', year: 1952, paint: 'merchant', side: 0x1a1c1f, coat: [0x55685c, 0x6a3029], dim: [301.8, 31, 9.7], t: [41000, 48200], kts: 38.3, power: '240,000 shp geared turbines, 4 shafts', crew: 900, range: '10,000 nm at 35 kts',
    blurb: 'A liner that was secretly a warship: aluminium above, no wood below, engines like a carrier\'s, and room for fourteen thousand troops. Her Atlantic record of 1952 stood for a conventional liner for good, and her true speed stayed classified for years.',
    hull: { form: 'box', z: [0, 11, 14, 10.6, 82, 11.6, 100, 16.4], rake: 13, stern: 'cruiser', ent: 0.52, run: 0.42 },
    parts: [['q', 'house', 11, 82, { w: 0.98, n: 1, h: 2.8 }], ['q', 'house', 16, 80, { w: 0.98, n: 1, h: 2.8, look: 'prom', r: 1 }], ['q', 'house', 22, 78, { w: 0.76, n: 1, h: 2.8, r: 1 }], ['q', 'house', 30, 76.6, { w: 0.6, n: 1, h: 2.6, r: 1 }], ['q', 'house', 70.4, 76, { w: 0.56, n: 1, h: 2.6, wing: 0.98, r: 1 }], ['f', 61, 44, 17, 7.6, { rake: 3, cap: 'slant', col: 0x9c3026, band: 0xb9bbb8 }], ['f', 41, 42.6, 17, 7.6, { rake: 3, cap: 'slant', col: 0x9c3026, band: 0xb9bbb8 }], ['m', 72, 47, 'tripod', { legs: 3, r: 0, yards: [42, 4] }], ['g', 'sps53', 74.6, 0, 1.6], ['q', 'boats', 26, 70, { n: 12, y: 0.9, l: 9.4 }], ['q', 'derrick', 86, 86, { y: 0.24, top: 22, to: [-10] }]],
    guns: [],
  },
  {
    id: 'oasisseas', name: 'Oasis of the Seas', cls: 'Oasis class', nation: 'USA', type: 'AK', role: 'Cruise ship', year: 2009, paint: 'merchant', side: 0xc9cac6, coat: [0x6f7f86, 0x2c4668, 0x7a2f28], dim: [360, 47, 9.3], t: [78000, 101500], kts: 22.6, power: '80,500 hp diesel-electric, 3 screws on pods', crew: 2165, range: '9,000 nm at 21 kts',
    blurb: 'Six thousand passengers, a park with living trees and two rows of cabins facing each other across it, in a hull no deeper in the water than a cruiser\'s. She was the largest passenger ship in the world by almost half.',
    hull: { form: 'box', z: [0, 12, 90, 12, 100, 15], bow: 'bulb', rake: 14, stern: 'transom', over: 3, ent: 0.28, run: 0.24, sd: 0.97, full: 2.4, flare: 0.7 },
    parts: [['q', 'house', 1.6, 89, { w: 0.9, n: 2, h: 3 }], ['q', 'house', 2, 87, { w: 0.99, n: 2, h: 3, look: 'bal' }], ['q', 'house', 6, 84, { w: 0.34, y: 0.65, n: 5, h: 3, look: 'bal' }], ['q', 'house', 66, 85.4, { w: 0.9, n: 5, h: 3, r: 1 }], ['q', 'house', 78, 84.6, { w: 0.8, n: 1, h: 2.4, wing: 1.12, look: 'bare' }], ['f', 28, 62, 15, 10, { cap: 'slant', rake: 3, col: 0xd0d0ca }], ['m', 80, 60, 'pole', { yards: [57, 4] }], ['g', 'sps73', 82, 0, 1.6], ['q', 'boats', 14, 82, { n: 9, y: 0.95, l: 12, z: 13.4, shut: 1 }], ['q', 'band', 5, 92, { z: [4.6, 5.3], col: 0x24343e, gap: 3 }], ['q', 'band', 5, 94, { z: [8, 9.4], col: 0x24343e, gap: 3.4 }]],
    guns: [],
  },
  {
    id: 'spiritbritain', name: 'MS Spirit of Britain', cls: 'Spirit class', nation: 'Britain', type: 'AK', role: 'Car ferry', year: 2011, paint: 'merchant', side: 0x25375c, coat: [0x4c6a5c, 0x6a3029], smooth: 1, dim: [213.5, 31.4, 6.7], t: [18500, 26500], kts: 22, power: '40,800 bhp diesels, 2 shafts', crew: 200, range: '5,000 nm at 20 kts',
    blurb: 'Dover to Calais in ninety minutes, two thousand people and nearly three kilometres of lorry lanes, in at one end and out at the other. The largest ferry built for the Channel.',
    hull: { form: 'box', z: [0, 15.6, 92, 15.6, 100, 16.6], bow: 'bulb', rake: 13, stern: 'transom', over: 2, ent: 0.4, run: 0.28, sd: 0.97, flare: 0.62 },
    parts: [['q', 'house', 3, 88, { w: 0.97, n: 2, h: 3, r: 1 }], ['q', 'house', 20, 86, { w: 0.86, n: 1, h: 2.8, r: 1 }], ['q', 'house', 76, 85, { w: 0.8, n: 1, h: 2.6, wing: 1.02 }], ['f', 30, 39, 13, 9, { cap: 'slant', rake: 3, col: 0x25375c }], ['m', 81, 38, 'pole', { yards: [35, 3] }], ['g', 'sps73', 83, 0, 1.4], ['q', 'boats', 42, 68, { n: 3, y: 0.97, l: 10, z: 16.4, shut: 1 }], ['q', 'band', 8, 92, { z: [11.4, 12.4], col: 0x141c26, gap: 4 }], ['q', 'ramp', 0, 2, { w: 0.6, z: [2.4, 9], top: 9.4 }], ['q', 'vents', 6, 18, { n: 3, y: 0.6 }]],
    guns: [],
  },
  {
    id: 'gaul', name: 'FV Gaul', cls: 'Ranger C class', nation: 'Britain', type: 'AK', role: 'Stern trawler', year: 1973, paint: 'merchant', side: 0x24405f, coat: [0x3f5648, 0x6a3029], dim: [66, 12.2, 5], t: [1400, 2150], kts: 15, power: '2,600 bhp diesel, 1 shaft', crew: 36, range: '12,000 nm at 13 kts',
    blurb: 'A factory trawler that hauled her nets up a ramp in the stern and froze the catch aboard. She vanished in a storm off the North Cape in February 1974 with thirty-six men; talk that she had been spying went on until the wreck was dived on.',
    hull: { form: 'box', z: [0, 3.2, 52, 3.4, 52, 6, 82, 6.4, 100, 8.8], rake: 6, stern: 'transom', ent: 0.42, run: 0.32, ports: 1 },
    parts: [['q', 'house', 53, 77, { w: 0.8, n: 1, h: 2.4 }], ['q', 'house', 57, 75, { w: 0.62, n: 1, h: 2.4, wing: 0.7 }], ['f', 45, 11.5, 2.6, 2, { y: 0.7, cap: 'box' }], ['q', 'house', 41, 50, { w: 0.24, y: 0.72, n: 1, h: 2.4 }], ['m', 66, 20, 'tripod', { legs: 1.6, r: 0, yards: [17, 1.6] }], ['g', 't978', 71.4, 0, 1], ['q', 'ras', 4, 4, { y: 0.66, top: 12, kind: 'steel' }], ['q', 'ras', 38, 38, { y: 0.6, top: 14, kind: 'steel' }], ['q', 'ramp', 0, 2, { w: 0.3, z: [0.8, 3], top: 3.4 }], ['q', 'boats', 57, 66, { n: 1, y: 0.8, l: 5.5 }], ['q', 'hatch', 22, 30, { w: 0.3, h: 0.7 }], ['h', 10, 36, 0.06, 0.8, { y: 0.4, rail: 0 }]],
    guns: [],
  },
];
