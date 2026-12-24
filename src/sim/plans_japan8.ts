import type { Plan } from './shipplan.ts';

/* A late war escort, a river gunboat, the two missile escorts of the 1980s, and the Maritime Self-Defense Force since 2000. */
export const PLANS_JAPAN8: Plan[] = [
  {
    id: 'ukuru', name: 'Ukuru', cls: 'Ukuru class, improved Type B', nation: 'Japan', type: 'PG', role: 'Escort', year: 1944, dim: [78.8, 9.1, 3.1], t: [940, 1020], kts: 19.5, power: '4,200 bhp, 2 shafts, diesel', crew: 150, range: '5,000 nm at 16 kts',
    blurb: 'The Mikura cut into straight lines and flat plates, so that yards that had never built a warship could weld one in four months. Ukuru lived to be a weather ship and sailed until 1965.',
    hull: { z: [0, 2, 70, 2.2, 73.4, 4.3, 100, 5.3], rake: 2.4, bow: 'raked', stern: 'cruiser', ports: 1, bilge: 0.35 },
    parts: [['h', 30, 58, 0.5, 2.1], ['h', 30, 33.6, 0.44, 1], ['h', 58, 71.4, 0.56, 2.1], ['h', 59.4, 71, 0.6, 1.9], ['b', 64, 70.6, 0.66, 'ijn', 1, { top: 9.6 }], ['g', 'jprange3', 66, 0, 0.6], ['h', 72.4, 77, 0.44, 1.2], ['f', 41, 8.4, 3.2, 2.4, { cap: 'slant' }], ['m', 60.4, 17, 'tripod', { legs: 1.6, at: 11.6, r: 1.2, yards: [15, 2] }], ['g', 't22', 63, 0, 11.6], ['m', 35.8, 14, 'tripod', { legs: -1.4, yards: [12, 1.4] }], ['g', 't13', 34.8, 0, 11], ['l', [51.4], 0, 0.8], ['o', [47.4, 57], 0.86, 6.5, 0.4], ['v', [45, 38.6], 0.34, 0.3]],
    guns: [['jp12_45h', 82, 0, 0.1], ['jp12_45t', 25.8, 0, 0.2], ['jp25tr', [74.8, 54.6], 0, 0.3], ['jp25tr', 31.8, 0, 0.1], ['jpthrow', [18.4, 15.4, 12.4], 0.5], ['jprail', 3, 0.4]],
  },
  {
    id: 'toba', name: 'Toba', cls: 'Toba', nation: 'Japan', type: 'PG', role: 'River gunboat', year: 1911, dim: [55.8, 8.3, 0.8], t: [215, 250], kts: 15, power: '1,400 ihp, 3 shafts, triple expansion', crew: 59, range: '700 nm at 10 kts',
    blurb: 'Built at Sasebo for the upper Yangtze, drawing hardly more water than a man can stand in. She stayed on the river for over thirty years and was handed to China at the end of the war.',
    hull: { z: [0, 1.1, 82, 1.1, 84, 1.9, 100, 2.5], form: 'tub', ent: 0.24, rake: 0.4, bow: 'plumb', stern: 'transom', ports: 0, plank: true, bilge: 0.7 },
    parts: [['h', 13, 26, 0.6, 2.1], ['h', 30, 81, 0.92, 2.9, { deck: 1 }], ['h', 36, 68, 0.62, 1.4], ['b', 69.6, 76, 0.5, 'fly', 1, { top: 7.6 }], ['f', 56, 10, 1.7, 1.6], ['f', 61.8, 10, 1.7, 1.6], ['m', 68.6, 25, 'pole', { rake: 0, yards: [15, 2.4] }], ['l', [38], 0, 0.8], ['o', [50, 62], 0.9, 6.5, 0.2], ['v', [52, 66.6, 10.4], 0.3, 0.35], ['v', [87], 0, 0.3]],
    guns: [['uk12pdr', [79, 32.4], 0, 0.05], ['uk47mm', [72, 60, 46, 36], 0.8, 0.05]], labels: { sec: 'Main battery', light: 'Machine guns' },
  },
  {
    id: 'ishikari', name: 'Ishikari', cls: 'Ishikari', nation: 'Japan', type: 'DD', role: 'Missile escort', year: 1981, dim: [84.5, 10.6, 3.5], t: [1200, 1450], kts: 25, power: '28,400 shp gas turbine and diesel, 2 shafts', crew: 90, range: '4,500 nm at 15 kts',
    blurb: 'The first Japanese warship designed from the start to carry Harpoon, packed onto the smallest hull that would take it. She proved too small, and there was never a second.',
    num: '226', smooth: 1, hull: { z: [0, 3, 19.4, 3, 22.6, 5.4, 72, 5.4, 74.4, 3.3, 82, 3.8, 100, 5.2], rake: 3, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.25 },
    parts: [['h', 22.8, 30.6, 0.6, 3], ['h', 30.6, 39.4, 0.66, 3], ['h', 46.6, 69, 0.66, 2.6], ['h', 47.2, 54, 0.44, 1.2], ['b', 55, 68.6, 0.66, 'late', 1, { top: 10.4 }], ['h', 57.4, 61.6, 0.34, 2.4], ['h', 71.4, 74, 0.3, 0.4], ['g', 'fcs2', 59.4, 0, 0.2], ['f', 35, 10.8, 5.6, 4.6, { cap: 'mack' }], ['m', 51, 29, 'lattice', { at: 20.4, r: 1.7, yards: [19.4, 2.4, 25, 1.4] }], ['g', 'ops28', 52.7, 0, 20.8], ['g', 'nolr', 53, 0, 17], ['g', 'srboc', 44.6, 0.3, 0.1], ['o', [47.4], 0.88, 6, 0.6], ['v', [24.6], 0.3, 0.35]],
    guns: [['us76_62', 80.2, 0, 0.05], ['bofors375q', 72.6, 0, 0.05], ['harpoon', 5, 0.3, 0.05, { side: 1, face: 90 }], ['harpoon', 8.2, 0.3, 0.05, { side: -1, face: 90 }], ['mk32', 42.6, 0.76, 0.05]],
  },
  {
    id: 'yubari83', name: 'Yubari (1983)', cls: 'Yubari class (1982)', nation: 'Japan', type: 'DD', role: 'Missile escort', year: 1983, dim: [91, 10.8, 3.6], t: [1470, 1690], kts: 25, power: '28,400 shp gas turbine and diesel, 2 shafts', crew: 95, range: '4,500 nm at 15 kts',
    blurb: 'Ishikari again with six metres more hull, room aft for a close-in gun that was never fitted. Yubari and Yubetsu guarded the northern straits until 2010.',
    num: '227', smooth: 1, hull: { z: [0, 3.2, 17.4, 3.2, 20.4, 5.5, 73.4, 5.5, 75.6, 3.7, 82, 4.2, 100, 5.6], rake: 3.2, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.3 },
    parts: [['h', 24.4, 30.4, 0.6, 3.2], ['h', 33, 40.4, 0.66, 2.6], ['h', 45, 70.4, 0.66, 2.3], ['h', 49, 54, 0.44, 1.8], ['b', 57.4, 70, 0.66, 'late', 1, { top: 10.4 }], ['h', 59.6, 63.6, 0.34, 2], ['h', 72.8, 75.2, 0.3, 0.6], ['g', 'fcs2', 61.4, 0, 0.2], ['f', 36.8, 10.8, 6, 4.6, { cap: 'mack' }], ['m', 51.8, 28, 'lattice', { at: 18.6, r: 1.7, yards: [17.6, 2.4, 23, 1.4] }], ['g', 'ops28', 52.4, 0, 18.8], ['g', 'nolr', 53.8, 0, 15.6], ['g', 'srboc', 42.6, 0.3, 0.1], ['o', [46.8], 0.88, 6, 0.6], ['v', [31.6], 0.3, 0.35]],
    guns: [['us76_62', 82, 0, 0.05], ['bofors375q', 74, 0, 0.05], ['harpoon', 4.6, 0.3, 0.05, { side: 1, face: 90 }], ['harpoon', 7.6, 0.3, 0.05, { side: -1, face: 90 }], ['mk32', 44, 0.76, 0.05]],
  },
  {
    id: 'takanami', name: 'Takanami', cls: 'Takanami class', nation: 'Japan', type: 'DD', year: 2003, dim: [151, 17.4, 5.2], t: [4650, 6300], kts: 30, power: '60,000 shp gas turbine, 2 shafts', crew: 175, range: '6,000 nm at 18 kts',
    blurb: 'The Murasame with an Italian 5-inch gun and all her launch cells gathered in one block forward. In February 2020 Takanami was the first Japanese ship sent alone to gather news off the Gulf of Oman.',
    num: '110', smooth: 1, hull: { z: [0, 5.4, 50, 5.6, 75, 6.2, 100, 8.6], rake: 7, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.25 },
    parts: [['p', 11, 7], ['h', 22.4, 38, 0.92, 7.2, { lean: 0.5 }], ['h', 32.6, 35.6, 0.44, 3], ['h', 38, 45, 0.7, 5.2], ['h', 45, 53, 0.6, 2.6], ['h', 53, 59, 0.66, 5.2], ['h', 59, 71.6, 0.9, 7.4, { lean: 0.6 }], ['h', 71.6, 75, 0.46, 3.4], ['b', 64.4, 71, 0.86, 'mod', 1, { top: 15.6 }], ['g', 'fcs2', 34, 0, 0.3], ['g', 'fcs2', 66.4, 0, 0.5], ['f', 41.6, 17.8, 6.6, 5.2, { cap: 'box' }], ['f', 55, 17.8, 6.6, 5.2, { cap: 'box' }], ['m', 60.6, 37, 'lattice', { at: 31, r: 2.1, yards: [28, 3.2] }], ['g', 'ops24', 63.1, 0, 19.8], ['g', 'ops28', 60.8, 0, 31.2], ['g', 'nolr', 62, 0, 25.6], ['g', 'srboc', 50.6, 0.5, 0.2], ['o', [48], 0.92, 8, 0.6]],
    guns: [['it127_54', 85, 0, 0.05], ['essm', 80.4, 0, 0.05], ['asrocm', 78.4, 0, 0.05], ['ssm1b', 47, 0.28, 0.05, { side: 1, face: 90 }], ['ssm1b', 49.4, 0.28, 0.05, { side: -1, face: 90 }], ['phalanx', 73.4, 0, 0.1], ['phalanx', 24, 0, 0.1], ['mk32', 56, 0.9, 0.05]],
  },
  {
    id: 'atago07', name: 'Atago (2007)', cls: 'Atago class', nation: 'Japan', type: 'DD', role: 'Aegis destroyer', year: 2007, dim: [165, 21, 6.2], t: [7750, 10000], kts: 30, power: '100,000 shp gas turbine, 2 shafts', crew: 300, range: '6,000 nm at 20 kts',
    blurb: 'The Kongo drawn out to take a hangar, with a lower and cleaner mast. She and Ashigara were later given the missiles and software to knock down ballistic weapons above the air.',
    num: '177', smooth: 1, hull: { z: [0, 6, 40, 6.2, 74, 7, 100, 10.2], rake: 8, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.25 },
    parts: [['p', 9, 7.6], ['h', 18.6, 36, 0.8, 6.6, { lean: 0.6 }], ['h', 27.6, 36, 0.6, 2.8], ['h', 36, 54, 0.8, 3.2, { lean: 0.4 }], ['h', 54, 75, 0.84, 5.4, { lean: 0.5 }], ['h', 57, 71.6, 0.76, 7.4, { ch: 3.4, lean: 0.8 }], ['h', 72.6, 75.2, 0.4, 2.4], ['b', 63, 71.4, 0.74, 'mod', 1, { top: 22.6 }], ['g', 'spy1', 72.4, 0.44, 0.7, 45], ['g', 'spy1', 56, 0.44, 0.7, 135], ['g', 'spg62', 30.4, 0, 0.3], ['g', 'spg62', 33.8, 0, 0.3], ['g', 'spg62', 66, 0, 0.5], ['f', 39.6, 21.4, 7.6, 6.4, { cap: 'box' }], ['f', 51, 21.6, 7.6, 6.4, { cap: 'box' }], ['m', 60, 42, 'tower', { r: 2.2, at: 33, yards: [31, 4] }], ['g', 'ops28', 60, 0, 33.2], ['g', 'nolr', 58, 0.5, 0.4], ['g', 'srboc', 48, 0.4, 0.3], ['o', [45.4], 0.9, 8, 0.8]],
    guns: [['us5_62', 87, 0, 0.05], ['sm2vls', 80.6, 0, 0.05], ['sm2b', 23.4, 0, 0.05], ['ssm1b', 44, 0.24, 0.05, { side: 1, face: 90 }], ['ssm1b', 46.6, 0.24, 0.05, { side: -1, face: 90 }], ['phalanx', 74, 0, 0.1], ['phalanx', 28.4, 0.3, 0.1, { side: 1 }], ['mk32', 38.4, 0.86, 0.05]],
  },
  {
    id: 'akizuki12', name: 'Akizuki (2012)', cls: 'Akizuki class (2010)', nation: 'Japan', type: 'DD', year: 2012, dim: [150.5, 18.3, 5.3], t: [5050, 6800], kts: 30, power: '64,000 shp gas turbine, 2 shafts', crew: 200, range: '6,000 nm at 18 kts',
    blurb: 'Fixed radar faces of Japanese make on four corners of her upper works, to shoot down the missile meant for the Aegis ship beside her. The four take turns as the shield of a flotilla.',
    num: '115', smooth: 1, hull: { z: [0, 5.6, 50, 5.8, 75, 6.4, 100, 9], rake: 7.4, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.25 },
    parts: [['p', 11, 7], ['h', 22, 37, 0.94, 7, { lean: 0.8 }], ['h', 30, 36.4, 0.62, 3.4, { ch: 1.6 }], ['h', 37, 58, 0.92, 3, { lean: 0.4 }], ['h', 58, 71.6, 0.94, 7.4, { lean: 1 }], ['h', 71.6, 75, 0.5, 3.2], ['h', 60, 70, 0.8, 2.2, { ch: 1.6 }], ['b', 62, 70.6, 0.82, 'mod', 1, { top: 18.4 }], ['g', 'fcs3', 71, 0.4, 0.5, 45], ['g', 'fcs3', 29.4, 0.42, 0.5, 135], ['f', 41.6, 18.2, 7, 5.8, { cap: 'box' }], ['f', 54, 18.4, 7, 5.8, { cap: 'box' }], ['m', 60.4, 35, 'tower', { r: 2.2, at: 28, yards: [27, 3.6] }], ['g', 'ops20', 60.4, 0, 28.2], ['g', 'nolr', 58.6, 0.5, 0.3], ['g', 'srboc', 50.4, 0.6, 0.2], ['o', [48], 0.94, 8, 0.4]],
    guns: [['us5_62', 85, 0, 0.05], ['essm', 80.4, 0, 0.05], ['asrocm', 78.4, 0, 0.05], ['ssm1b', 46.6, 0.28, 0.05, { side: 1, face: 90 }], ['ssm1b', 49.2, 0.28, 0.05, { side: -1, face: 90 }], ['phalanx', 73.4, 0, 0.1], ['phalanx', 25, 0, 0.1], ['mk32', 56, 0.92, 0.05]],
  },
  {
    id: 'asahi18', name: 'Asahi (2018)', cls: 'Asahi class', nation: 'Japan', type: 'DD', role: 'Anti-submarine destroyer', year: 2018, dim: [151, 18.3, 5.4], t: [5100, 6800], kts: 30, power: '62,500 shp gas turbine and electric drive, 2 shafts', crew: 230, range: '6,000 nm at 18 kts',
    blurb: 'The Akizuki turned toward submarines, with electric motors that push her quietly at patrol speed. Her radar faces moved up from the bridge walls onto the mast.',
    num: '119', smooth: 1, hull: { z: [0, 5.6, 50, 5.8, 75, 6.4, 100, 9], rake: 7.4, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.25 },
    parts: [['p', 11, 7], ['h', 22, 37, 0.94, 7, { lean: 0.8 }], ['h', 30, 36.4, 0.6, 2], ['h', 37, 58, 0.92, 3, { lean: 0.4 }], ['h', 58, 71.6, 0.94, 7.4, { lean: 1 }], ['h', 71.6, 75, 0.5, 3.2], ['b', 61, 70.6, 0.84, 'mod', 1, { top: 16.6 }], ['h', 59.4, 64.6, 0.46, 4, { ch: 1.8, lean: 0.6 }], ['g', 'opy2', 65, 0.2, 0.2, 45], ['g', 'opy2', 58.7, 0.24, 3, 135], ['f', 41.6, 18.2, 7, 5.8, { cap: 'box' }], ['f', 53.6, 18.4, 7, 5.8, { cap: 'box' }], ['m', 61.6, 36, 'tower', { r: 1.8, at: 29.6, yards: [28, 3.6] }], ['g', 'ops20', 63.2, 0, 26.2], ['g', 'nolr', 68, 0.4, 0.3], ['g', 'srboc', 50.4, 0.6, 0.2], ['o', [48], 0.94, 8, 0.4]],
    guns: [['us5_62', 85, 0, 0.05], ['essm', 80.4, 0, 0.05], ['asrocm', 78.4, 0, 0.05], ['ssm1b', 46.6, 0.28, 0.05, { side: 1, face: 90 }], ['ssm1b', 49.2, 0.28, 0.05, { side: -1, face: 90 }], ['phalanx', 73.4, 0, 0.1], ['phalanx', 25, 0, 0.1], ['mk32', 56, 0.92, 0.05]],
  },
  {
    id: 'maya20', name: 'Maya (2020)', cls: 'Maya class', nation: 'Japan', type: 'DD', role: 'Aegis destroyer', year: 2020, dim: [169.9, 22.2, 6.4], t: [8200, 10250], kts: 30, power: '69,000 shp gas turbine and electric drive, 2 shafts', crew: 300, range: '6,000 nm at 20 kts',
    blurb: 'The seventh and eighth Japanese Aegis ships came with electric cruising motors and a link that lets them fire at what another ship or aircraft sees. Maya took her name from the mountain above Kobe and from a cruiser sunk in 1944.',
    num: '179', smooth: 1, hull: { z: [0, 6, 40, 6.2, 74, 7, 100, 10.4], rake: 8.4, bow: 'raked', stern: 'transom', ports: 0, sw: 0.3, run: 0.36, ent: 0.56, bilge: 0.25 },
    parts: [['p', 9, 7.6], ['h', 18.4, 36.4, 0.8, 6.8, { lean: 0.6 }], ['h', 27.6, 36.4, 0.6, 2.8], ['h', 36.4, 54, 0.8, 3.2, { lean: 0.4 }], ['h', 54, 75, 0.84, 5.6, { lean: 0.5 }], ['h', 56.6, 71.6, 0.76, 7.6, { ch: 3.4, lean: 0.8 }], ['h', 72.6, 75.2, 0.4, 2.4], ['b', 62.6, 71.4, 0.74, 'mod', 1, { top: 23 }], ['g', 'spy1', 72.4, 0.44, 0.7, 45], ['g', 'spy1', 55.6, 0.44, 0.7, 135], ['g', 'spg62', 30.4, 0, 0.3], ['g', 'spg62', 33.8, 0, 0.3], ['g', 'spg62', 66.4, 0, 0.5], ['f', 40, 22, 7.8, 6.6, { cap: 'box' }], ['f', 51, 22.2, 7.8, 6.6, { cap: 'box' }], ['m', 59.6, 42, 'tower', { r: 2.4, at: 33.6, yards: [31, 4] }], ['g', 'spq9b', 59.6, 0, 33.8], ['g', 'ops20', 69, 0.4, 0.4], ['g', 'nolr', 57.6, 0.5, 0.4], ['g', 'srboc', 48, 0.4, 0.3], ['o', [45.4], 0.9, 8, 0.8]],
    guns: [['us5_62', 87, 0, 0.05], ['sm2vls', 80.6, 0, 0.05], ['sm2b', 23.4, 0, 0.05], ['ssm1b', 44.2, 0.24, 0.05, { side: 1, face: 90 }], ['ssm1b', 46.8, 0.24, 0.05, { side: -1, face: 90 }], ['phalanx', 74, 0, 0.1], ['phalanx', 28.4, 0.3, 0.1, { side: 1 }], ['mk32', 38.4, 0.86, 0.05]],
  },
  {
    id: 'mogami22', name: 'Mogami (2022)', cls: 'Mogami class (2021)', nation: 'Japan', type: 'DD', role: 'Frigate', year: 2022, dim: [133, 16.3, 4.7], t: [3900, 5500], kts: 30, power: '70,000 shp gas turbine and diesel, 2 shafts', crew: 90, range: '5,000 nm at 18 kts',
    blurb: 'Ninety people run her from one round control room, half the crew of an older ship of the size. Australia chose an enlarged version for its own fleet in 2025.',
    num: ['1', { ink: 'grey', shadow: 0 }], smooth: 1, hull: { z: [0, 5.4, 50, 5.6, 72, 6, 76, 7, 100, 8.4], rake: 7, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.55 },
    parts: [['p', 11, 7], ['h', 23, 40, 0.97, 6.8, { lean: 1.3 }], ['h', 40, 50, 0.97, 4.4, { lean: 0.9 }], ['h', 50, 69, 0.97, 6.6, { lean: 1.3, ch: 3 }], ['b', 59, 68, 0.76, 'mod', 1, { top: 15.4 }], ['h', 53, 59, 0.56, 5.4, { ch: 1.8, lean: 1.2 }], ['g', 'opy2', 59.4, 0.24, 3.2, 45], ['g', 'opy2', 52.4, 0.26, 1.6, 135], ['f', 44.8, 16, 7.4, 6, { cap: 'box' }], ['m', 56, 32, 'tower', { r: 1.1, at: 30, yards: [] }], ['g', 'cnsat', 63.4, 0.36, 0.2], ['g', 'ops20', 65.6, 0, 0.4], ['g', 'srboc', 71, 0.6, 0.1]],
    guns: [['us5_62', 84, 0, 0.05], ['searam', 36.6, 0, 0.1], ['ssm1b', 48.4, 0.26, 0.05, { side: 1, face: 90 }], ['ssm1b', 50.6, 0.26, 0.05, { side: -1, face: 90 }], ['mk32', 42, 0.9, 0.05]],
  },
  {
    id: 'hayabusa02', name: 'Hayabusa (2002)', cls: 'Hayabusa class (2001)', nation: 'Japan', type: 'PG', role: 'Missile boat', year: 2002, dim: [50.1, 8.4, 1.5], t: [200, 240], kts: 46, power: '16,200 shp gas turbine, 3 water jets, 3 shafts', crew: 21, range: '700 nm at 36 kts',
    blurb: 'Built after two unknown trawlers outran the Japanese navy in the Sea of Japan in March 1999. Three water jets drive her at forty-six knots, with four missiles aft and a Super Rapid gun forward.',
    num: '824', smooth: 1, hull: { z: [0, 2.6, 60, 2.8, 100, 4.2], rake: 3.6, bow: 'raked', stern: 'transom', ports: 0, sw: 0.24, run: 0.38, ent: 0.6, flare: 0.54, bilge: 0.2 },
    parts: [['h', 26, 60, 0.7, 2.3, { lean: 0.4 }], ['b', 46, 59, 0.62, 'mod', 1, { top: 7.4 }], ['h', 29, 38, 0.46, 1.2], ['m', 43.4, 14, 'tower', { r: 1.3, yards: [11.4, 1.8] }], ['g', 'ops18', 43.4, 0, 14.2], ['g', 'mirador', 51.4, 0, 0.3], ['g', 'srboc', 21, 0.6, 0.1]],
    guns: [['it76sr', 73.4, 0, 0.05], ['ssm1b', 11.4, 0, 0.05]],
  },
];
