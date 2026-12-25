/** Escorts still building, patrol ships, missile boats and supply ships since the 1990s. Heights and the places of houses were scaled from photographs. */
import type { Plan } from './shipplan.ts';
import { abeam, cells, escort, faces } from './plan_kit.ts';
import { PLANS_CHINA } from './plans_china.ts';
import { PLANS_KOREA } from './plans_korea.ts';

type Dim = [number, number, number];
const lines = (z: number[], rake: number, more: Partial<Plan['hull']> = {}): Plan['hull'] => ({ z, rake, bow: 'raked', stern: 'transom', ports: 0, ...more });
const pick = (l: Plan[], id: string) => l.find((p) => p.id === id)!;
const SEJONG = pick(PLANS_KOREA, 'sejong'), BENGBU = pick(PLANS_CHINA, 'bengbu');
const T26: Dim = [149.9, 20.8, 5.8], T31: Dim = [138.7, 19.8, 5.3], FFG62: Dim = [151.2, 19.8, 5.5], TAM: Dim = [107.2, 16, 4.8], GREM: Dim = [106, 13, 4], OPV: Dim = [108.4, 16, 4.55];

const RIVER2: Plan = {
  id: 'forth18', name: 'HMS Forth (2018)', cls: 'River class', batch: ['tyne03', 'Batch 2', 'Eleven metres longer, five knots faster, with a landing deck for a Merlin and a 30 mm gun'], nation: 'Britain', type: 'PG', role: 'Offshore patrol vessel', year: 2018, num: 'P222', dim: [90.5, 13.5, 3.8], t: [1700, 2000], kts: 25, power: '19,700 bhp, 2 shafts, diesel', crew: 46, range: '5,500 nm at 12 kts',
  blurb: 'Ordered to keep a shipyard busy until the frigates came, the five boats turned out to be useful: they live for years abroad, from the Falklands to the Pacific, and change crews by air.',
  smooth: 1, hull: lines([0, 4.8, 30, 4.8, 31, 6.4, 100, 8.4], 6),
  parts: [['p', 12, 6.6], ['h', 31, 73, 0.94, 2.6, { lean: 0.4 }], ['h', 50, 72, 0.84, 2.6, { lean: 0.4 }], ['b', 59, 71, 0.82, 'mod', 1, { top: 16.4 }], ['f', 42, 16, 5, 4, { cap: 'box' }], ['m', 62, 29, 'tower', { r: 1.2, at: 22.6, yards: [21, 2.6] }], ['g', 'scanter', 62, 0, 22.8], ['k', 34, 0.3, 6, 8, 0.4], ['d', 47, 54, 5, 6.2, [50.6]]],
  guns: [['uk30b', 83, 0, 0.4], ['us50s', 57, 0.86, 0.1]],
};
const HOLLAND: Plan = {
  id: 'holland12', name: 'Holland (2012)', cls: 'Holland class', nation: 'Netherlands', type: 'PG', role: 'Offshore patrol vessel', year: 2012, num: 'P840', dim: OPV, t: [3300, 3750], kts: 21.5, power: '14,600 bhp, 2 shafts, diesel', crew: 54, range: '5,000 nm at 15 kts', air: [['nh90', 1]],
  blurb: 'All her radars and aerials sit in one closed tower that was put on by crane in an afternoon. She hunts smugglers in the Caribbean, with the eyes of a frigate and the guns of a patrol boat.',
  smooth: 1, hull: lines([0, 6.4, 34, 6.4, 60, 6.6, 82, 6.8, 100, 8.4], 7),
  parts: escort({ deck: [11.6, 7.4], hang: [23, 41, 5.6], mid: 3.2, house: [48, 74, 5.2], tier: 2.6, br: [62, 72.4, 17.6] }, ['h', 51.6, 60.6, 0.6, 8.6, { lean: 1.2, ch: 2.2 }], ...faces('mfstar', OPV, [51.6, 60.6, 0.6], -5.4, { ch: 2.2, in: 0.8 }), ['m', 56, 34, 'pole', { yards: [30, 2] }], ['f', 45, 17.4, 5, 5, { cap: 'box' }], ['g', 'mirador', 67.6, 0, 0.3], ['g', 'srboc', 42.6, 0.7, 0.1], ['o', [45], 0.94, 7, 0.4]),
  guns: [['it76sr', 85, 0, 0.05], ['uk30b', 37, 0, 0.1], ['us50s', 74, 0.6, 0.1]],
};

export const PLANS_TODAY_PATROL: Plan[] = [
  {
    ...SEJONG, id: 'jeongjo24', name: 'ROKS Jeongjo the Great', year: 2024, num: '995', batch: ['sejong', 'Batch II', 'Fewer cells, but larger ones for ballistic missiles of her own; two Seahawks and electric motors for creeping'], t: [8200, 12000], air: [['mh60r', 2]],
    blurb: 'Named after a king who wanted to know everything that went on in his realm. She can shoot at ballistic missiles above the air, and is built to send her own the other way.',
    guns: [['us5_62', 86, 0, 0.05], ['sm2c', 79.8, 0, 0.05], ['ram', 75, 0, 0.1], ['sm2q', 26.2, 0.3, 0.05, { side: 1, face: 0 }], ['sm2q', 26.2, 0.3, 0.05, { side: -1, face: 0 }], ['hyunmoo', 22, 0.3, 0.05, { side: 1, face: 0 }], ['redshark', 22, 0.3, 0.05, { side: -1, face: 0 }], ['phalanx', 36, 0, 0.1], ['haeseong', 44.6, 0.24, 0.05, { side: 1, face: 90 }], ['haeseong', 47, 0.24, 0.05, { side: -1, face: 90 }], ['mk32', 52, 0.86, 0.05]],
  },
  {
    ...BENGBU, id: 'qinhuangdao15', name: 'Qinhuangdao', year: 2015, num: '505', batch: ['bengbu', '056A', 'Submarine hunter: a towed sonar and one that is lowered over the stern'], t: [1340, 1500],
    blurb: 'Fifty of the class were given a door in the stern through which a sonar goes down under the warm layer. They watch the shallow seas where a quiet submarine would come.', fix: { tow: { name: 'Towed array', gain: 1.6, max: 12 } },
  },
  {
    id: 'gremyashchiy20', name: 'Gremyashchiy (2020)', cls: 'Gremyashchiy class, Project 20385', nation: 'Russia', type: 'DD', role: 'Guided missile corvette', year: 2020, num: '337', dim: GREM, t: [2200, 2500], kts: 27, power: '23,700 bhp, 2 shafts, diesel', crew: 100, range: '4,000 nm at 14 kts', air: [['ka27', 1]],
    blurb: 'Steregushchiy with eight cells for cruise missiles. German diesels were meant to drive her, and after 2014 Russia had to make its own.',
    smooth: 1, hull: lines([0, 5.2, 22, 5.2, 64, 5.4, 80, 6.6, 100, 8.2], 7),
    parts: [['p', 8.6, 5.8], ['h', 21, 36, 0.96, 5.2, { lean: 0.5 }], ['h', 36, 46, 0.95, 3, { lean: 0.3 }], ['h', 46, 66, 0.96, 5, { lean: 0.9, ch: 1.4 }], ['b', 51.6, 63.6, 0.8, 'mod', 1, { top: 15.2 }], ['f', 41, 13.4, 5.6, 4.6, { cap: 'box' }], ['h', 47.4, 57, 0.62, 9, { lean: 1.4, ch: 2.4 }], ...faces('spy1f', GREM, [47.4, 57, 0.62], -4, { ch: 2.4, in: 1 }), ['m', 52, 31, 'tower', { r: 1, at: 25.6, yards: [24, 2.4] }], ['g', 'furke', 52, 0, 25.8], ['g', 'puma', 60.4, 0, 0.5], ['g', 'monolit', 34, 0, 0.1], ['g', 'pk10', 44, 0.6, 0.1], ['o', [39.6], 0.94, 6, 0.4]],
    guns: [['ru100a', 86, 0, 0.05], cells('uksk', 78.6), cells('redut', 71.6), ['ak630', 24, 0.66, 0.1], ['paket', 30, 0.86, 0.05]], labels: { ssm: 'Kalibr missiles' },
  },
  {
    id: 'glasgow28', name: 'HMS Glasgow', cls: 'City class, Type 26', nation: 'Britain', type: 'DD', role: 'Anti-submarine frigate', year: 2028, num: 'F88', dim: T26, t: [7700, 8000], kts: 26, power: '48,000 shp gas turbine or electric, 2 shafts', crew: 157, range: '7,000 nm at 15 kts', air: [['merlin', 1], ['wildcat', 1]],
    blurb: 'Built on the Clyde to be the quietest ship afloat, and still fitting out. Australia, Canada and Norway have ordered ships of the same design, each with other weapons.',
    smooth: 1, hull: lines([0, 7, 50, 7.2, 76, 8, 100, 10.4], 8),
    parts: escort({ deck: [10.6, 9.4], hang: [22, 38, 6.4], mid: 5, house: [51, 75, 6], tier: 2.8, br: [63.4, 73, 20.4], tower: [54, 62.6, 0.6, 5.4, 2.4], mast: [58.4, 41, 33.4, 2.2, 't997'], fun: [47, 24, 7, 6.4] }, ['h', 38.4, 43, 0.4, 3, { lean: 0.5 }], ['m', 40.6, 28, 'tower', { r: 1, at: 23.4, yards: [22, 2] }], ['g', 'scanter', 40.6, 0, 23.6], ['g', 'scot', 53, 0.56, 0.3], ['g', 'seagnat', 50, 0.76, 0.1], ['d', 44, 51, 6, 7, [47.5]]),
    guns: [['us5_62', 87, 0, 0.05], cells('mst24', 80), cells('seaceptor', 76.4), ['phalanx', 48.6, 0.8, 0.1], ['uk30b', 76.4, 0.76, 0.1]], fix: { tow: { name: 'Sonar 2087', gain: 2, max: 15 } },
  },
  {
    id: 'venturer27', name: 'HMS Venturer', cls: 'Inspiration class, Type 31', nation: 'Britain', type: 'DD', role: 'General purpose frigate', year: 2027, num: 'F12', dim: T31, t: [5700, 6600], kts: 28, power: '44,000 bhp, 2 shafts, diesel', crew: 110, range: '9,000 nm at 14 kts', air: [['wildcat', 1]],
    blurb: 'A Danish hull with a Dutch radar and Swedish guns, assembled at Rosyth for a fixed price. Named after the submarine that sank another while both were under water, in 1945; not yet in service.',
    smooth: 1, hull: lines([0, 7, 50, 7.2, 76, 7.8, 100, 10], 8, { tumble: 0.05 }),
    parts: escort({ deck: [10.6, 9], hang: [22, 38, 6.4], mid: 4, house: [52, 76, 6], tier: 2.6, br: [64, 74, 20], tower: [55.6, 63, 0.54, 4.6, 2], mast: [59.4, 39, 31, 2, 'ns100'], fun: [47.4, 22, 7, 6] }, ['h', 35, 39, 0.4, 3, { lean: 0.4 }], ['m', 37, 28, 'tower', { r: 1, at: 23.6, yards: [22, 2] }], ['g', 'scanter', 37, 0, 23.8], ['g', 'mirador', 70, 0, 0.3], ['g', 'seagnat', 53, 0.76, 0.1], ['o', [49], 0.94, 8, 0.4]),
    guns: [['us57', 87, 0, 0.05], ['uk40s', 79.4, 0, 1.4], ['uk40s', 28, 0, 0.1], cells('seaceptor', 42.4)],
  },
  {
    id: 'constellation29', name: 'USS Constellation (2029)', cls: 'Constellation class', nation: 'USA', type: 'DD', role: 'Guided missile frigate', year: 2029, num: '62', dim: FFG62, t: [6200, 7291], kts: 26, power: '40,000 shp gas turbine and electric, 2 shafts', crew: 200, range: '6,000 nm at 16 kts', air: [['mh60r', 1]],
    blurb: 'The Italian FREMM, altered by the American navy until hardly a part was the same. At the end of 2025 the class was given up; only the two ships on the slip are to be finished.',
    smooth: 1, hull: lines([0, 6.6, 50, 6.8, 76, 7.6, 100, 10], 9),
    parts: escort({ deck: [10.4, 8.6], hang: [21.6, 38, 6.4], mid: 4, house: [51, 75, 6], tier: 2.6, br: [63.6, 73, 19.4], tower: [54, 63, 0.64, 7, 2.8], mast: [57.6, 42, 33, 1.6, 'spq9b'], fun: [45, 22, 7.4, 6] }, ...faces('spy6', FFG62, [54, 63, 0.64], -5.6, { ch: 2.8, in: 0.9, dirs: [0, 120] }), ['m', 38, 28, 'tower', { r: 1, at: 23, yards: [21.6, 2] }], ['g', 'sps73', 66.6, 0, 0.4], ['g', 'slq32v3', 52.6, 0.72, 0.1], ['g', 'srboc', 50, 0.7, 0.1], ['o', [41.6], 0.94, 8, 0.4]),
    guns: [['us57', 87, 0, 0.05], ['sm2c', 79.6, 0, 0.05], ['ram', 29, 0, 0.1], ...abeam('nsm', [47.8, 47.8], 0.56), ['us50s', 75.6, 0.7, 0.1]], fix: { tow: { name: 'TB-37 towed array', gain: 2, max: 15 } },
  },
  {
    id: 'tamandare26', name: 'Tamandaré (2026)', cls: 'Tamandaré class, MEKO A-100', nation: 'Brazil', type: 'DD', role: 'Frigate', year: 2026, num: 'F200', dim: TAM, t: [3000, 3500], kts: 25.5, power: '29,300 bhp, 2 shafts, diesel', crew: 130, range: '5,500 nm at 14 kts', air: [['sh60', 1]],
    blurb: 'The first warship put together at Itajaí in the south of Brazil, from German drawings. The anti-ship missile is Brazil\'s own, grown out of the Exocets it had kept in repair for decades.',
    smooth: 1, hull: lines([0, 5.8, 50, 6, 76, 6.8, 100, 8.8], 7),
    parts: escort({ deck: [12, 7.4], hang: [24.4, 40, 5.8], mid: 3.2, house: [51, 75, 5.4], tier: 2.4, br: [63, 73, 17], tower: [54.4, 61.6, 0.5, 5, 1.8], mast: [58, 34, 27, 1.7, 'trs4d'], fun: [47, 17.6, 5.4, 5] }, ['g', 'stir12', 68, 0, 0.3], ['g', 'scanter', 65, 0, 0.3], ['g', 'mass', 52.6, 0.7, 0.1], ['o', [44.4], 0.94, 7, 0.4]),
    guns: [['it76sr', 86, 0, 0.05], cells('seaceptor', 78.6), ['uk30b', 33, 0, 0.1], ['mm40t', 42, 0.5, 0.05, { side: 1, face: 90 }], ['mm40t', 42, 0.5, 0.05, { side: -1, face: 90 }], ['us50s', 75.4, 0.6, 0.1], ['mk32', 27.4, 0.86, 0.05]], labels: { ssm: 'MANSUP missiles' },
  },
  HOLLAND,
  {
    id: 'meteoro11', name: 'Meteoro (2011)', cls: 'Meteoro class, BAM', nation: 'Spain', type: 'PG', role: 'Offshore patrol vessel', year: 2011, num: 'P41', dim: [93.9, 14.2, 4.2], t: [2575, 2860], kts: 20.5, power: '12,000 bhp or electric, 2 shafts, diesel', crew: 46, range: '3,500 nm at 15 kts', air: [['ab212', 1]],
    blurb: 'Built with as many parts as could be bought from merchant catalogues. She has freed crews from Somali pirates and pulled migrants out of the Mediterranean.',
    smooth: 1, hull: lines([0, 5.4, 34, 5.4, 58, 5.6, 78, 6.2, 100, 8.4], 7),
    parts: escort({ deck: [12.6, 7], hang: [25, 42, 5.4], mid: 3.2, house: [49, 74, 5], tier: 2.6, br: [61, 72, 16.6], tower: [54, 60, 0.42, 3, 1.2], mast: [57, 30, 23, 1.2, 'scanter'], fun: [45.4, 16.4, 5.4, 4.6] }, ['g', 'mirador', 67, 0, 0.3], ['g', 'srboc', 51, 0.7, 0.1], ['o', [45], 0.93, 7, 0.4]),
    guns: [['us76_62', 85, 0, 0.05], ['us25m2', 60, 0.86, 0.1], ['us50s', 73.4, 0.66, 0.1]],
  },
  {
    id: 'tyne03', name: 'HMS Tyne (2003)', cls: 'River class', batch: ['tyne03', 'Batch 1', 'The first three, for guarding fishing grounds: a working deck with a crane aft, and one 20 mm gun'], nation: 'Britain', type: 'PG', role: 'Offshore patrol vessel', year: 2003, num: 'P281', dim: [79.5, 13.5, 3.8], t: [1500, 1700], kts: 20, power: '11,000 bhp, 2 shafts, diesel', crew: 30, range: '5,500 nm at 12 kts',
    blurb: 'Three ships took over from the seven of the Island class. They were sold in 2019, all but in name, when the talk of leaving the European Union had them kept to watch the fishing.',
    smooth: 1, hull: lines([0, 4, 34, 4, 35, 6.4, 100, 8.2], 6),
    parts: [['h', 35, 74, 0.94, 2.6, { lean: 0.3 }], ['h', 46, 73, 0.84, 2.6, { lean: 0.3 }], ['b', 57, 72, 0.86, 'mod', 1, { top: 17 }], ['f', 42, 15.6, 5, 4, { cap: 'box' }], ['m', 60, 28, 'tower', { r: 1, at: 22, yards: [21, 2.4] }], ['g', 't1007', 60, 0, 22.2], ['q', 'crane', 27, 27, { y: 0.6, side: 1, top: 14, to: [-12] }], ['d', 42, 50, 5, 6.2, [46]]],
    guns: [['uk20b', 84, 0, 0.4]],
  },
  RIVER2,
  { ...RIVER2, id: 'amazonas12', name: 'Amazonas (2012)', cls: 'Amazonas class', batch: undefined, nation: 'Brazil', year: 2012, num: 'P120', t: [1800, 2000], crew: 80, blurb: 'Three patrol ships that Trinidad had ordered in Britain and then refused. Brazil bought them ready for sea, and Britain liked the drawings enough to build five more for itself.', guns: [['uk30b', 83, 0, 0.4], ['us25m2', 56, 0.84, 0.1]] },
  {
    id: 'skjold10', name: 'Skjold (2010)', cls: 'Skjold class', nation: 'Norway', type: 'PG', role: 'Stealth missile craft', year: 2010, num: 'P960', dim: [47.5, 13.5, 1.5], t: [250, 274], kts: 60, power: '16,300 shp gas turbines, 2 water jets', crew: 16, range: '800 nm at 40 kts',
    blurb: 'The fastest armed ships in any navy: two narrow hulls of glass fibre with a cushion of air held between them by rubber skirts. Even the missiles are hidden inside and rise from the deck to fire.',
    smooth: 1, hull: lines([0, 3.6, 50, 3.7, 100, 4.4], 2.6, { twin: [0.4, 0.9], sd: 0.97, sw: 0.95 }),
    parts: [['h', 24, 74, 0.84, 2.4, { lean: 1.2, ch: 2.6, rail: 0 }], ['b', 48, 63, 0.52, 'mod', 1, { top: 8.4, rail: 0 }], ['m', 45.4, 15.4, 'tower', { r: 0.7, at: 11.6, yards: [] }], ['g', 'giraffeamb', 45.4, 0, 11.8], ['g', 'ceros', 57, 0, 0.3], ['g', 'mass', 30, 0.3, 0.1]],
    guns: [['it76sr', 80.6, 0, 0.05], ['nsm', 36, 0.2, 0.05, { side: 1, face: 90 }], ['nsm', 27, 0.2, 0.05, { side: -1, face: 90 }], ['us50s', 66, 0.4, 0.1]], paint: undefined,
  },
  {
    id: 'rasmussen08', name: 'Knud Rasmussen', cls: 'Knud Rasmussen class', nation: 'Denmark', type: 'PG', role: 'Arctic patrol vessel', year: 2008, num: 'P570', dim: [71.8, 14.6, 4.9], t: [1720, 2050], kts: 17, power: '7,300 bhp, 1 shaft, diesel', crew: 18, range: '3,000 nm at 15 kts',
    blurb: 'Eighteen people keep watch over Greenland in her, and break ice as thick as a man\'s forearm on the way. A fast boat slides out of a slip in her stern to bring sick people from the settlements.',
    smooth: 1, hull: lines([0, 5.4, 34, 5.4, 35, 5.6, 72, 6.6, 100, 9], 6),
    parts: [['p', 18, 7.2], ['h', 36, 74, 0.94, 5, { lean: 0.5 }], ['h', 48, 73, 0.84, 2.6, { lean: 0.4 }], ['b', 59, 72, 0.9, 'mod', 1, { top: 18.6 }], ['f', 43, 15.4, 5, 5, { cap: 'box' }], ['m', 61, 31, 'tower', { r: 1.2, at: 24.4, yards: [23, 2.4] }], ['g', 'scanter', 61, 0, 24.6], ['g', 'ceros', 67, 0, 0.3], ['o', [53], 0.95, 7, 0.4]],
    guns: [['us76_62', 84, 0, 0.2], ['us50s', 57, 0.8, 0.1]],
  },
  {
    id: 'hamina98', name: 'Hamina', cls: 'Hamina class', nation: 'Finland', type: 'PG', role: 'Missile boat', year: 1998, num: '80', dim: [51, 8.5, 1.7], t: [230, 250], kts: 32, power: '14,700 bhp, 2 water jets, diesel', crew: 26, range: '500 nm at 30 kts',
    blurb: 'An aluminium hull under a house of carbon fibre, to be hidden among the skerries in the morning and out at sea in ten minutes. After the refit of 2018 she hunts submarines as well.',
    smooth: 1, hull: lines([0, 3, 50, 3.2, 100, 4.6], 4, { sd: 0.5, ent: 0.66 }),
    parts: [['h', 26, 72, 0.88, 2.4, { lean: 0.7, ch: 1 }], ['b', 56, 69, 0.74, 'mod', 1, { top: 8.6 }], ['h', 44, 56, 0.44, 2.6, { lean: 0.7, ch: 0.8 }], ['m', 50, 18, 'tower', { r: 0.8, at: 14, yards: [13, 1.6] }], ['g', 'trs3d', 50, 0, 14.2], ['g', 'ceros', 62, 0, 0.3], ['g', 'mass', 40, 0.5, 0.1]],
    guns: [['se57', 81, 0, 0.05], ['umkhonto', 75, 0, 0.05, { one: 1, face: 0 }], ['rbs15', [16, 5], 0.5, 0.05, { face: 12 }], ['us50s', 42, 0.6, 0.1]],
  },
  {
    id: 'rauma90', name: 'Rauma', cls: 'Rauma class', nation: 'Finland', type: 'PG', role: 'Missile boat', year: 1990, num: '70', dim: [48.5, 8, 1.5], t: [215, 240], kts: 34, power: '13,000 bhp, 2 water jets, diesel', crew: 19, range: '500 nm at 30 kts',
    blurb: 'Her camouflage of green and grey splinters is meant for granite and pine, not for the open sea. Water jets let her lie up in coves too shallow for a screw.',
    smooth: 1, hull: lines([0, 2.8, 50, 3, 100, 4.4], 4),
    parts: [['h', 40, 72, 0.8, 2.3, { lean: 0.4, ch: 0.8 }], ['b', 56, 69, 0.74, 'mod', 1, { top: 8 }], ['m', 52, 17, 'tower', { r: 0.6, at: 13, yards: [12, 1.6] }], ['g', 'scanter', 52, 0, 13.2], ['g', 'ceros', 62, 0, 0.3]],
    guns: [['uk40s', 81, 0, 0.1], ['rbs15', [22, 11], 0.5, 0.05, { face: 14 }], ['us50s', 49, 0.7, 0.1]],
  },
  {
    id: 'roussen05', name: 'Ypoploiarchos Roussen', cls: 'Roussen class, Super Vita', nation: 'Greece', type: 'PG', role: 'Fast missile craft', year: 2005, num: 'P67', dim: [62, 9.5, 2.6], t: [580, 668], kts: 35, power: '23,200 bhp, 4 shafts, diesel', crew: 45, range: '1,800 nm at 12 kts',
    blurb: 'A British design built at Elefsina for the narrow waters between the islands. The yard failed on the way, and the seventh boat came twenty years after the first was ordered.',
    smooth: 1, hull: lines([0, 3.6, 50, 3.8, 76, 4.4, 100, 6], 4.6),
    parts: escort({ house: [42, 73, 2.9], tier: 1.6, br: [59, 70.6, 10.4], tower: [48.6, 57, 0.44, 3, 1], mast: [53, 21, 15.6, 1, 'variant'] }, ['g', 'mirador', 65, 0, 0.3], ['g', 'scout', 61.6, 0, 0.3], ['g', 'srboc', 44, 0.6, 0.1]),
    guns: [['us76_62', 83, 0, 0.05], ['ram', 12, 0, 0.4], ['uk30b', 57.6, 0.76, 0.1], ['mm40', 33.6, 0.14, 0.05, { side: 1, face: 90 }], ['mm40', 25, 0.14, 0.05, { side: -1, face: 90 }]],
  },
  {
    id: 'mytishchi18', name: 'Mytishchi', cls: 'Karakurt class, Project 22800', nation: 'Russia', type: 'PG', role: 'Missile corvette', year: 2018, num: '567', dim: [67, 11, 3.3], t: [800, 870], kts: 30, power: '30,000 bhp, 3 shafts, diesel', crew: 50, range: '2,500 nm at 12 kts',
    blurb: 'Eight cruise missiles in a hull of eight hundred tons, but fit for the open sea, as the Buyans are not. Yards all over Russia launch them, and Ukraine has hit several, some of them before they were finished.',
    smooth: 1, hull: lines([0, 4, 50, 4.2, 76, 5, 100, 6.8], 5),
    parts: [['h', 24, 74, 0.92, 2.6, { lean: 0.6, ch: 1 }], ['b', 56, 71, 0.76, 'mod', 1, { top: 11.4 }], ['h', 48, 58, 0.62, 6.6, { lean: 1.2, ch: 2 }], ...faces('spy1f', [67, 11, 3.3], [48, 58, 0.62], -4.4, { ch: 2, in: 0.8 }), ['m', 53, 22.6, 'tower', { r: 0.9, at: 18, yards: [17, 2] }], ['g', 'crossdome', 53, 0, 18.2], ['g', 'puma', 66, 0, 0.3], ['g', 'cnsat', 34, 0, 0.1], ['g', 'pk10', 46, 0.6, 0.1]],
    guns: [['ru76_59', 83, 0, 0.05], ['uksk', 41, 0, 0.05], ['ak630', [27, 17], 0, 0.1]], labels: { ssm: 'Kalibr missiles' },
  },
  {
    id: 'bykov18', name: 'Vasily Bykov', cls: 'Bykov class, Project 22160', nation: 'Russia', type: 'PG', role: 'Patrol ship', year: 2018, num: '368', dim: [94, 14, 3.4], t: [1300, 1700], kts: 27, power: '12,000 bhp, 2 shafts, diesel', crew: 80, range: '6,000 nm at 12 kts', air: [['ka27', 1]],
    blurb: 'Meant for chasing pirates and then sent to war with one gun. A lorry with Tor missiles was lashed to the landing deck to make up for it, and sea drones sank her sister Sergey Kotov in 2024.',
    smooth: 1, hull: lines([0, 4.8, 30, 4.8, 60, 5, 78, 5.8, 100, 7.8], 7),
    parts: [['p', 14, 6.6], ['h', 27, 74, 0.96, 4.8, { lean: 0.8, ch: 1.4 }], ['h', 46, 72, 0.84, 2.2, { lean: 0.6 }], ['b', 60, 71.4, 0.8, 'mod', 1, { top: 15 }], ['h', 51, 59, 0.5, 4.4, { lean: 0.9, ch: 1.6 }], ['m', 55, 28, 'tower', { r: 1, at: 22, yards: [20.6, 2] }], ['g', 'crossdome', 55, 0, 22.2], ['f', 43, 13.6, 5, 4.4, { cap: 'box' }], ['g', 'puma', 67, 0, 0.3], ['g', 'pk10', 49, 0.7, 0.1]],
    guns: [['ru76_59', 84, 0, 0.05], ['gibka', 37, 0, 0.1], ['us50s', 58, 0.7, 0.1]],
  },
  {
    id: 'djebel02', name: 'Djebel Chenoua', cls: 'Djebel Chenoua class, C28A', nation: 'Algeria', type: 'PG', role: 'Missile corvette', year: 2002, num: '351', dim: [58.4, 8.5, 2.6], t: [500, 550], kts: 31, power: '15,000 bhp, 3 shafts, diesel', crew: 52, range: '1,000 nm at 15 kts',
    blurb: 'Drawn and welded together at Mers el-Kébir, with a Russian gun, Chinese missiles and German engines. Three were built, over a quarter of a century.',
    smooth: 1, hull: lines([0, 3.4, 50, 3.6, 76, 4.2, 100, 5.8], 4.4),
    parts: escort({ house: [40, 72, 2.7], tier: 1.8, br: [58, 69.6, 9.8], tower: [47, 55, 0.44, 2.4, 0.8], mast: [51, 20, 14.8, 0.9, 't363'] }, ['g', 'puma', 64, 0, 0.3], ['g', 'srboc', 43, 0.6, 0.1]),
    guns: [['ru76_59', 82, 0, 0.05], ['ak630', 11, 0, 0.3], ['noor', 31, 0.14, 0.05, { side: 1, face: 90 }], ['noor', 23, 0.14, 0.05, { side: -1, face: 90 }]], labels: { ssm: 'C-802 missiles' },
  },
  {
    id: 'saryu13', name: 'INS Saryu', cls: 'Saryu class', nation: 'India', type: 'PG', role: 'Offshore patrol vessel', year: 2013, num: 'P54', dim: [105, 12.9, 3.6], t: [1900, 2230], kts: 25, power: '21,500 bhp, 2 shafts, diesel', crew: 118, range: '6,000 nm at 16 kts', air: [['alouette3', 1]],
    blurb: 'Built at Goa to watch the wide sea round the Andaman Islands. Sri Lanka has two very like her, the largest ships of its navy.',
    smooth: 1, hull: lines([0, 5, 50, 5.2, 76, 5.8, 100, 8], 7),
    parts: escort({ deck: [11.4, 6.6], hang: [22.6, 37, 5], mid: 2.8, house: [47, 74, 4.8], tier: 2.4, br: [61, 72, 15.6], tower: [54, 60, 0.44, 3, 1.2], mast: [57, 30, 22.6, 1.2, 'scanter'], fun: [42, 15.4, 6, 5] }, ['g', 'lirod', 67, 0, 0.3], ['g', 'srboc', 50, 0.7, 0.1], ['o', [45.6], 0.92, 7, 0.4]),
    guns: [['us76_62', 84, 0, 0.05], ['ak630', 49, 0.8, 0.1]],
  },
  {
    id: 'otago10', name: 'HMNZS Otago (2010)', cls: 'Protector class (New Zealand)', nation: 'New Zealand', type: 'PG', role: 'Offshore patrol vessel', year: 2010, num: 'P148', dim: [85, 14, 3.6], t: [1700, 1900], kts: 22, power: '14,500 bhp, 2 shafts, diesel', crew: 49, range: '6,000 nm at 15 kts', air: [['sh2', 1]],
    blurb: 'Strengthened to push aside the loose ice of the far south, where she looks for ships fishing without leave. For some years she lay in harbour because there was nobody to sail her.',
    smooth: 1, hull: lines([0, 5.4, 34, 5.4, 60, 5.6, 78, 6.4, 100, 8.6], 6),
    parts: escort({ deck: [13.4, 7], hang: [26.4, 44, 5.4], mid: 3, house: [50, 75, 5], tier: 2.6, br: [61, 73, 16.8], fun: [47.4, 16, 5, 4.6] }, ['m', 60, 30, 'tower', { r: 1.1, at: 23, yards: [21.6, 2.4] }], ['g', 'scanter', 60, 0, 23.2], ['q', 'crane', 24.6, 24.6, { y: 0.88, side: -1, top: 14, to: [-7] }], ['o', [48], 0.94, 7, 0.4]),
    guns: [['us25m2', 84, 0, 0.3], ['us50s', 74, 0.7, 0.1]],
  },
  {
    id: 'dewolf21', name: 'HMCS Harry DeWolf', cls: 'Harry DeWolf class', nation: 'Canada', type: 'PG', role: 'Arctic and offshore patrol ship', year: 2021, num: '430', paint: 'rn80', dim: [103.6, 19, 5.7], t: [5700, 6615], kts: 17, power: '19,300 bhp diesel-electric, 2 shafts', crew: 65, range: '6,800 nm at 14 kts', air: [['cyclone', 1]],
    blurb: 'In her first year she sailed the Northwest Passage and went home through Panama, once round North America. A shed over the forecastle keeps the anchors and the men from freezing.',
    smooth: 1, hull: lines([0, 7.6, 40, 7.6, 60, 7.8, 78, 8.6, 78.2, 11, 100, 13], 7, { ent: 0.46 }),
    parts: [['p', 13, 9.4], ['h', 26, 44, 0.94, 6.6, { lean: 0.4 }], ['h', 44, 78, 0.96, 5.4, { lean: 0.4 }], ['h', 52, 76, 0.88, 5, { lean: 0.4 }], ['b', 61, 74.4, 1, 'mod', 1, { top: 25 }], ['f', 49, 22.6, 7, 5.4, { cap: 'box' }], ['m', 64, 40, 'tower', { r: 1.4, at: 32, yards: [30.4, 3] }], ['g', 'scanter', 64, 0, 32.2], ['q', 'crane', 24.4, 24.4, { y: 0.9, side: -1, top: 19, to: [-8] }], ['q', 'boats', 48, 57, { n: 1, y: 0.98, l: 8, shut: 1, z: 9 }]],
    guns: [['us25m2', 84, 0, 0.3], ['us50s', 58, 0.86, 0.1]],
  },
  {
    id: 'bertholf08', name: 'USCGC Bertholf', cls: 'Legend class', nation: 'USA', type: 'PG', role: 'National security cutter', year: 2008, num: '750', paint: 'yacht', dim: [127.4, 16.5, 5], t: [3800, 4600], kts: 28, power: '29,500 shp gas turbine and 19,900 bhp diesel, 2 shafts', crew: 113, range: '12,000 nm at 9 kts', air: [['hh65', 1]],
    blurb: 'The largest cutters of the Coast Guard, big enough to sail with a carrier group. One of them once caught a home-made submarine with eight tons of cocaine on board.',
    smooth: 1, hull: lines([0, 6, 40, 6, 60, 6.2, 78, 7, 100, 9.6], 8),
    parts: escort({ deck: [13, 8], hang: [25, 41, 5.8], mid: 3, house: [50, 74, 5.4], tier: 2.6, br: [62, 72, 17.6], tower: [54, 61, 0.46, 3.4, 1.4], mast: [57.6, 36, 27, 1.4, 'trs3d'], fun: [45.4, 18.6, 7.4, 5.6] }, ['m', 53, 30, 'pole', { yards: [27, 2] }], ['g', 'spq9b', 65, 0, 0.5], ['g', 'slq32v3', 51.6, 0.76, 0.1], ['g', 'srboc', 49, 0.7, 0.1], ['o', [44], 0.93, 7, 0.4]),
    guns: [['us57', 86, 0, 0.05], ['phalanx', 34, 0, 0.1], ['us50s', 73.6, 0.66, 0.1]],
  },
  {
    id: 'webber12', name: 'USCGC Bernard C. Webber', cls: 'Sentinel class', nation: 'USA', type: 'PG', role: 'Fast response cutter', year: 2012, num: '1101', paint: 'yacht', dim: [46.8, 8.1, 2.6], t: [320, 359], kts: 28, power: '11,500 bhp, 2 shafts, diesel', crew: 24, range: '2,500 nm at 12 kts',
    blurb: 'Every boat of the class bears the name of an enlisted man or woman who did something brave. Webber took a small lifeboat through the breakers in 1952 and brought thirty-two men home from a broken tanker.',
    smooth: 1, hull: lines([0, 2.6, 22, 2.6, 50, 3.2, 100, 5.2], 4),
    parts: [['h', 30, 72, 0.76, 2.3, { lean: 0.2 }], ['b', 47, 65, 0.74, 'mod', 1, { top: 9.6 }], ['m', 50, 18, 'lattice', { r: 0.8, at: 13.6, yards: [12.6, 1.8] }], ['g', 'sps73', 50, 0, 13.8], ['o', [10], 0, 6, 0.4]],
    guns: [['us25m2', 80, 0, 0.2], ['us50s', [68, 34], 0.66, 0.1]],
  },
  {
    id: 'vulcano21', name: 'Vulcano (2021)', cls: 'Vulcano class', nation: 'Italy', type: 'AK', role: 'Replenishment ship', year: 2021, num: ['A5335', { ink: 'red' }], dim: [193, 27.2, 8.4], t: [14000, 27200], kts: 20, power: '32,000 bhp, 2 shafts, diesel', crew: 167, range: '7,000 nm at 16 kts',
    blurb: 'Tanker, workshop and hospital in one double hull. A fire at the yard burned out her bridge, and parts of a sister\'s were used to mend her; in 2023 she lay off Egypt and treated the wounded from Gaza.',
    smooth: 1, hull: { form: 'box', z: [0, 9.4, 30, 9.4, 30, 8.6, 70, 8.6, 70, 11.6, 100, 14.6], bow: 'bulb', rake: 9, stern: 'transom', over: 3, ent: 0.38, run: 0.32, sd: 0.93, flare: 0.7 }, air: [['merlin', 2]],
    parts: [['p', 9.4, 11], ['h', 18, 36, 0.94, 7.6, { lean: 0.4 }], ['h', 22, 35, 0.84, 4, { lean: 0.4 }], ['f', 28, 31, 9, 7, { cap: 'box' }], ['h', 70, 86, 0.96, 6, { lean: 0.5 }], ['h', 71, 85, 0.9, 5.4, { lean: 0.5 }], ['b', 74, 84.4, 1, 'mod', 1, { top: 32 }], ['m', 78, 47, 'tower', { r: 1.6, at: 38, yards: [36.4, 3.4] }], ['g', 'scanter', 78, 0, 38.2], ['q', 'ras', 45, 45, { y: 0.5, top: 28, d: 3, to: [-7, 7] }], ['q', 'ras', 58, 58, { y: 0.5, top: 28, d: 3, to: [-7, 7] }], ['q', 'crane', 65, 65, { y: 0.6, side: 1, top: 22, to: [-14] }], ['q', 'stack', 48, 55, { w: 0.6, n: 1 }], ['q', 'boats', 72, 80, { n: 1, y: 0.98, l: 8, shut: 1, z: 12 }]],
    guns: [['il25', [88, 20.4], 0.6, 0.1]],
  },
  {
    id: 'chevallier23', name: 'Jacques Chevallier', cls: 'Jacques Chevallier class, BRF', nation: 'France', type: 'AK', role: 'Replenishment ship', year: 2023, num: 'A725', dim: [194, 27.4, 9], t: [16000, 31000], kts: 20, power: '32,000 bhp, 2 shafts, diesel', crew: 130, range: '7,000 nm at 16 kts',
    blurb: 'The French brother of the Vulcano, with fuel for the carrier\'s aircraft and a crew of only a hundred and thirty. The bow half of each ship was built in Italy.',
    smooth: 1, hull: { form: 'box', z: [0, 9.4, 30, 9.4, 30, 8.6, 70, 8.6, 70, 11.6, 100, 14.6], bow: 'bulb', rake: 9, stern: 'transom', over: 3, ent: 0.38, run: 0.32, sd: 0.93, flare: 0.7 }, air: [['nh90', 1]],
    parts: [['p', 9.4, 11], ['h', 18, 36, 0.94, 7.6, { lean: 0.4 }], ['h', 24, 35, 0.8, 4, { lean: 0.4 }], ['f', 28, 30, 9, 7, { cap: 'box' }], ['h', 70, 86, 0.96, 6, { lean: 0.5 }], ['h', 71, 85, 0.9, 5.4, { lean: 0.5 }], ['b', 74, 84.4, 1, 'mod', 1, { top: 32 }], ['m', 78, 45, 'tower', { r: 1.4, at: 37.6, yards: [36, 3] }], ['g', 'scanter', 78, 0, 37.8], ['q', 'ras', 44, 44, { y: 0.5, top: 28, d: 3, to: [-7, 7] }], ['q', 'ras', 57, 57, { y: 0.5, top: 28, d: 3, to: [-7, 7] }], ['q', 'crane', 65, 65, { y: 0.6, side: -1, top: 22, to: [-14] }], ['q', 'stack', 47, 54, { w: 0.6, n: 1 }], ['q', 'boats', 72, 80, { n: 1, y: 0.98, l: 8, shut: 1, z: 12 }]],
    guns: [['uk40s', 90, 0, 0.1], ['uk40s', 20.6, 0.5, 0.1, { side: 1 }], ['simbad', 87, 0.6, 0.1]],
  },
  {
    id: 'aotearoa20', name: 'HMNZS Aotearoa', cls: 'Aotearoa', nation: 'New Zealand', type: 'AK', role: 'Polar supply ship', year: 2020, num: 'A11', dim: [173.2, 24.5, 8.5], t: [12000, 26000], kts: 20, power: '14,500 bhp and electric, 2 shafts', crew: 64, range: '6,750 nm at 16 kts',
    blurb: 'Her bow leans back like an old battleship\'s to cut the waves of the Southern Ocean. Once a year she carries fuel through the ice to the bases in Antarctica.',
    smooth: 1, hull: { form: 'box', z: [0, 8.6, 30, 8.6, 30, 8, 68, 8, 68, 13, 100, 14], bow: 'plumb', rake: 1, stern: 'transom', over: 3, ent: 0.4, run: 0.32, sd: 0.93, flare: 0.5 }, air: [['sh2', 1]],
    parts: [['p', 9.6, 10], ['h', 19, 34, 0.94, 7, { lean: 0.3 }], ['h', 68.4, 86, 0.96, 5.6, { lean: 0.6 }], ['h', 69.4, 85, 0.88, 5.4, { lean: 0.6 }], ['b', 73, 84, 1, 'mod', 1, { top: 30 }], ['f', 28, 26, 8, 6, { cap: 'box' }], ['m', 77, 43, 'tower', { r: 1.4, at: 35.6, yards: [34, 3] }], ['g', 'scanter', 77, 0, 35.8], ['q', 'ras', 42, 42, { y: 0.5, top: 26, d: 3, to: [-7, 7] }], ['q', 'ras', 56, 56, { y: 0.5, top: 26, d: 3, to: [-7, 7] }], ['q', 'crane', 63, 63, { y: 0.6, side: 1, top: 20, to: [-12] }], ['q', 'stack', 45, 53, { w: 0.7, n: 1 }], ['q', 'boats', 70, 79, { n: 1, y: 0.98, l: 8, shut: 1, z: 13 }]],
    guns: [['us25m2', [89, 21], 0.5, 0.1]],
  },
  {
    id: 'uraga97', name: 'JDS Uraga', cls: 'Uraga class', nation: 'Japan', type: 'AK', role: 'Minesweeper tender', year: 1997, num: '463', dim: [141, 22, 5.4], t: [5650, 6850], kts: 22, power: '19,500 bhp, 2 shafts, diesel', crew: 170, range: '7,000 nm at 14 kts',
    blurb: 'Mother of the minesweepers: she feeds them, tows a sled for the sweeping helicopters through a door in the stern, and can lay a field herself. After the wave of 2011 she fed and housed people of the coast.',
    smooth: 1, hull: lines([0, 7.6, 36, 7.6, 60, 7.8, 78, 8.6, 100, 11.4], 8, { form: 'mod', sd: 0.94, sw: 0.7 }), air: [['mh53e', 1]],
    parts: [['p', 14, 10.4], ['h', 30, 44, 0.9, 7, { lean: 0.3 }], ['h', 44, 76, 0.94, 5, { lean: 0.3 }], ['h', 50, 75, 0.84, 5, { lean: 0.3 }], ['b', 62, 73.6, 0.92, 'mod', 1, { top: 24.6 }], ['f', 48, 22, 7, 5.6, { cap: 'box' }], ['m', 66, 40, 'lattice', { r: 1.8, at: 31.6, yards: [30, 3.4] }], ['g', 'ops14', 66, 0, 31.8], ['g', 'ops20', 70, 0, 0.4], ['g', 'fcs2', 58.6, 0, 0.4], ['o', [53], 0.95, 8, 0.4], ['k', 79.4, 0, 5, 8, 0.4]],
    guns: [['us76_62', 86.4, 0, 0.1], ['us50s', 78, 0.7, 0.1]],
  },
  {
    id: 'awaji17', name: 'JS Awaji', cls: 'Awaji class', nation: 'Japan', type: 'PG', role: 'Minesweeper', year: 2017, num: '304', dim: [66.8, 11, 2.7], t: [690, 780], kts: 14, power: '2,200 bhp, 2 shafts, diesel', crew: 54, range: '2,500 nm at 10 kts',
    blurb: 'A minesweeper must not be of steel. The Japanese built theirs of wood until 2012, longer than anyone, and then went over to glass fibre with this class.',
    smooth: 1, hull: lines([0, 3.6, 30, 3.6, 31, 5.4, 100, 7.4], 5),
    parts: [['h', 31, 73, 0.9, 2.6, { lean: 0.2 }], ['h', 44, 72, 0.8, 2.4, { lean: 0.2 }], ['b', 58, 71, 0.8, 'mod', 1, { top: 14 }], ['f', 44, 14.4, 5, 3.6, { cap: 'box' }], ['m', 60, 25, 'lattice', { r: 1, at: 19, yards: [18, 2] }], ['g', 'ops20', 60, 0, 19.2], ['k', 25, 0, 5, 9, -0.3], ['k', 8, 0.5, 4, 6, 0.3], ['o', [51], 0.9, 6, 0.4]],
    guns: [['us20', 82, 0, 0.3]],
  },
];
