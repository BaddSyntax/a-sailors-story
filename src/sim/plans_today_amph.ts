/** Landing ships since the 1990s: docks, helicopter decks and ships with bow doors. Heights and the places of houses were scaled from photographs. Their docks and craft stand in landing.ts. */
import type { DeckSpec } from './deck.ts';
import type { Plan } from './shipplan.ts';
import { cells } from './plan_kit.ts';
import { PLANS_EUROPE_CV } from './plans_europe_cv.ts';

/** Deck of a ship with helicopters only: spots along one line, metres from the middle. */
const spots = (y: number, xs: number[], types: string[], L: number): Partial<DeckSpec> => ({ lane: y, lanes: [y - 2, y + 2, y - 4, y + 4], launch: [{ x: -L * 0.3, y, r: 0, run: L * 0.6 }], land: { x: -L * 0.42, y, r: 0, run: L * 0.3 }, park: [], fwd: [], helo: xs.map((x, i) => ({ x, y, r: 0, t: types[i] ?? '' })) });
const JC = PLANS_EUROPE_CV.find((p) => p.id === 'juancarlos')!;

export const PLANS_TODAY_AMPH: Plan[] = [
  {
    id: 'mistral06', name: 'Mistral (2006)', cls: 'Mistral class', nation: 'France', type: 'CV', role: 'Amphibious assault ship', year: 2006, num: 'L9013', dim: [199, 32, 6.3], t: [16500, 21500], kts: 18.8, power: '19,000 shp electric, 2 pods', crew: 160, range: '10,800 nm at 15 kts',
    blurb: 'Dock, hospital, staff rooms and hangar in a box that turns on two swivelling pods. Two built for Russia were never handed over after 2014 and went to Egypt.',
    air: [['nh90', 8], ['gazelle', 6]], smooth: 1, hull: { z: [0, 17.4, 88, 17.4, 89, 16, 100, 16.4], rake: 9, bow: 'raked', stern: 'transom', ports: 0, sd: 0.97, sw: 0.66, form: 'cr', ent: 0.34, full: 2.6, over: 2 },
    fd: { z: 19.2, port: [0.6, 15.9, 84, 15.9, 97, 10], star: [0.6, 15.9, 84, 15.9, 97, 10], hangar: [16, 74, 11, 12], sides: 'hull', flare: 9, marks: 'plain', lifts: [[5.4, 0, 14, 14], [44, -10.4, 13, 11]], num: '13',
      isle: [-11.8, [['h', 52, 78, 4, 6.4, { lean: 0.3 }], ['h', 54, 76, 3.6, 3, { lean: 0.3 }], ['b', 68, 75.6, 3.8, 'mod', 1, { top: 32.4 }], ['f', 58, 33.4, 7, 5, { cap: 'box' }], ['m', 65, 48, 'tower', { at: 39.6, r: 1.6, yards: [37, 4, 43, 3] }], ['g', 'trs3d', 65, 0, 39.8], ['g', 'syracuse', 62, 1.6, 0.4], ['g', 'syracuse', 54.6, 0, 0.4], ['g', 'n3rm20', 72, 0, 0.4]]],
      spec: spots(4.6, [72, 40, 8, -26, -60, -84], ['nh90', 'nh90', '', '', 'gazelle', ''], 199) },
    parts: [], guns: [['simbad', 95, 0.5, 0.1, { side: 1 }], ['simbad', 3, 0.86, 0.1, { side: -1 }], ['fr20', 90, 0.72, 0.1]],
  },
  { ...JC, id: 'canberra14', name: 'HMAS Canberra (2014)', cls: 'Canberra class', nation: 'Australia', role: 'Helicopter dock ship', year: 2014, num: 'L02', dim: [230.8, 32, 7.1], t: [23000, 27500], kts: 20, crew: 358, range: '9,000 nm at 15 kts', blurb: 'The Spanish ship with an Australian island on top. She kept the ski jump because it was cheaper to leave it than to draw a new bow, but only helicopters fly from her.', air: [['mh60r', 4], ['ch47', 4]], fd: { ...JC.fd!, num: '02', spec: { ...spots(5, [66, 38, 10, -18, -46, -74], ['mh60r', 'mh60r', '', '', 'ch47', ''], 230), ramp: JC.fd!.spec!.ramp } }, guns: [['us25m2', 2.4, 0.92], ['us25m2', 77, 0.96, 0.1, { side: 1 }]] },
  { ...JC, id: 'anadolu23', name: 'TCG Anadolu', cls: 'Anadolu class', nation: 'Turkey', year: 2023, num: 'L400', dim: [232, 32, 6.9], t: [24660, 27436], crew: 261, blurb: 'Meant for the F-35B, from whose programme Turkey was shut out in 2019. Drones are to use her ski jump instead.', air: [['sh60', 10]], fd: { ...JC.fd!, num: '400', spec: { ...spots(5, [66, 38, 10, -18, -46, -74], ['sh60', 'sh60', '', '', 'sh60', ''], 232), ramp: JC.fd!.spec!.ramp } }, guns: [['phalanx', 2.4, 0.86, 0.1, { side: 1 }], ['phalanx', 91, 0.3, 0.1, { side: 1 }], ['ram', 2.4, 0.8, 0.1, { side: -1 }], ['us25m2', 77, 0.96, 0.1, { side: 1 }]] },
  {
    id: 'trieste24', name: 'Trieste (2024)', cls: 'Trieste', nation: 'Italy', type: 'CV', role: 'Amphibious assault ship', year: 2024, num: ['L9890', { ink: 'red' }], dim: [245, 36, 7.2], t: [25800, 38000], kts: 25, power: '102,000 shp gas turbine and diesels, 2 shafts', crew: 460, range: '7,000 nm at 16 kts',
    blurb: 'Largest warship built in Italy since the war, with two islands like the British carriers, a ski jump for the F-35B and a dock for landing craft.',
    air: [['f35b', 8], ['merlin', 6]], smooth: 1, hull: { z: [0, 17, 88, 17, 89, 15.6, 100, 16], rake: 11, bow: 'raked', stern: 'transom', ports: 0, sd: 0.95, sw: 0.6, form: 'cr', over: 2 },
    fd: { ...JC.fd!, z: 19, port: [0.6, 20, 76, 20, 88.4, 15], star: [0.6, 17.8, 76, 17.8, 82, 14, 88.4, 7], hangar: [14, 74, 11, 12], lifts: [[28, -21.4, 15, 10], [66.6, -21.4, 15, 10]], num: '90', isle: [-14, [['h', 38, 48, 3.6, 7.4, { lean: 0.4 }], ['h', 39.4, 47, 3.2, 3.6, { lean: 0.3 }], ['f', 41.4, 34, 6, 4.6, { cap: 'box' }], ['m', 45.4, 44, 'tower', { at: 37.6, r: 1.4, yards: [36, 3] }], ['g', 'smartl', 45.4, 0, 37.8], ['h', 54, 64.6, 3.6, 7.4, { lean: 0.4 }], ['b', 57.6, 63.6, 3.7, 'mod', 1, { top: 32 }], ['f', 55.6, 34, 5, 4.4, { cap: 'box' }], ['h', 57.4, 61, 2.6, 4, { ch: 1, lean: 0.4 }], ['m', 59.2, 48, 'tower', { at: 41, r: 1.4, yards: [39, 3] }], ['g', 'kronos', 59.2, 0, 41.2]]], spec: { ...JC.fd!.spec, helo: [{ x: -84, y: -6, r: 0, t: 'merlin' }, { x: 80, y: -5, r: 0, t: 'merlin' }] } },
    parts: [], guns: [['it76sr', 92, 0, 0.9], ['it76sr', 3.4, 0.62, 0.1, { side: -1 }], ['it76sr', 3.4, 0.7, 0.1, { side: 1 }], ['il25', 3, 0.3, 0.1]],
  },
  {
    id: 'dokdo07', name: 'ROKS Dokdo', cls: 'Dokdo class', nation: 'South Korea', type: 'CV', role: 'Amphibious assault ship', year: 2007, num: '6111', dim: [199, 31, 7], t: [14300, 19500], kts: 23, power: '32,000 bhp, 2 shafts, diesel', crew: 330, range: '10,000 nm at 18 kts',
    blurb: 'Named after rocks that Korea holds and Japan claims. For years there were no helicopters of her own to put on her deck.',
    air: [['sh60', 7]], smooth: 1, hull: { z: [0, 14.4, 88, 14.4, 89, 13.4, 100, 14.4], rake: 9, bow: 'raked', stern: 'transom', ports: 0, sd: 0.96, sw: 0.44, form: 'cr', ent: 0.46, full: 2.6, over: 2 },
    fd: { z: 16.4, port: [0.6, 15.4, 82, 15.4, 90, 12], star: [0.6, 15.4, 82, 15.4, 90, 12], hangar: [18, 74, 10, 9], sides: 'hull', flare: 8, marks: 'plain', lifts: [[30, -10.6, 18, 9.4], [71, -10.6, 18, 9.4]], num: '11',
      isle: [-11.4, [['h', 38, 66, 4, 6.4, { lean: 0.4 }], ['h', 40, 65, 3.6, 3.4, { lean: 0.3 }], ['b', 58, 64.8, 3.8, 'mod', 1, { top: 30 }], ['f', 45.6, 31, 8, 5, { cap: 'box' }], ['m', 53.4, 45, 'tower', { at: 37.4, r: 1.6, yards: [35, 4] }], ['g', 'smartl', 53.4, 0, 37.6], ['h', 40.4, 42, 2, 2], ['g', 'scanter', 61, 0, 0.4]]],
      spec: spots(5, [68, 38, 6, -28, -62], ['sh60', 'sh60', '', '', 'sh60'], 199) },
    parts: [], guns: [['goalkeeper', 93, 0, 0.1], ['goalkeeper', 3.6, 0.6, 0.1, { side: 1 }], ['ram', 3.6, 0.6, 0.1, { side: -1 }]],
  },
  {
    id: 'osumi98', name: 'JDS Ōsumi', cls: 'Ōsumi class', nation: 'Japan', type: 'CV', role: 'Tank landing ship', year: 1998, num: '4001', dim: [178, 25.8, 6], t: [8900, 14000], kts: 22, power: '26,000 bhp, 2 shafts, diesel', crew: 137, range: '6,000 nm at 18 kts',
    blurb: 'Called a tank landing ship, though she has no bow doors and looks like a small carrier. Neighbours worried when they saw her flat deck; half of it is a car park.',
    air: [['ch47', 2], ['sh60', 2]], smooth: 1, hull: { z: [0, 12.6, 88, 12.8, 100, 14], rake: 9, bow: 'raked', stern: 'transom', ports: 0, sd: 0.96, sw: 0.62, form: 'cr', ent: 0.34, full: 2.6, over: 2 },
    fd: { z: 14.6, port: [0.6, 12.8, 80, 12.8, 90, 9.4], star: [0.6, 12.8, 80, 12.8, 90, 9.4], hangar: [50, 74, 8, 8], sides: 'hull', flare: 8, marks: 'plain', lifts: [[34, 0, 13, 6], [76, 0, 13, 6]], num: '01', col: 0x50565a, stuff: 'steel',
      isle: [-9.6, [['h', 43, 66, 3, 6, { lean: 0.3 }], ['h', 45, 65, 2.8, 3.2, { lean: 0.3 }], ['b', 58, 64.8, 3.1, 'mod', 1, { top: 27.6 }], ['f', 49, 28, 7, 4, { cap: 'box' }], ['m', 55, 42, 'tower', { at: 33.6, r: 1.4, yards: [32, 3.4] }], ['g', 'ops14', 55, 0, 33.8], ['g', 'ops28', 60.6, 0, 0.4]]],
      spec: spots(3.6, [48, 12, -28, -64], ['sh60', '', 'ch47', ''], 178) },
    parts: [], guns: [['phalanx', 93.6, 0, 0.1], ['phalanx', 41.4, 0.74, 0.1, { side: -1 }]],
  },
  {
    id: 'type075', name: 'Hainan (2021)', cls: 'Type 075', nation: 'China', type: 'CV', role: 'Amphibious assault ship', year: 2021, num: '31', dim: [232, 34, 7.6], t: [30000, 36000], kts: 22, power: '48,000 bhp, 2 shafts, diesel', crew: 700, range: '9,000 nm at 15 kts',
    blurb: 'China\'s answer to the American Wasp, launched ten months after her keel was laid. Thirty helicopters, sixty armoured vehicles and three big hovercraft fit inside.',
    air: [['z8', 8], ['z20', 6], ['z10', 6]], smooth: 1, hull: { z: [0, 17.6, 88, 17.6, 89, 16, 100, 16.4], rake: 10, bow: 'raked', stern: 'transom', ports: 0, sd: 0.97, sw: 0.66, form: 'cr', ent: 0.34, full: 2.6, over: 2 },
    fd: { z: 19.6, port: [0.6, 16.9, 86, 16.9, 96, 12], star: [0.6, 16.9, 86, 16.9, 96, 12], hangar: [14, 76, 11, 11], sides: 'hull', flare: 9, marks: 'plain', lifts: [[4.6, 0, 16, 16], [38, -21.4, 15, 9]], num: '31',
      isle: [-12.8, [['h', 44, 70, 4, 7, { lean: 0.4 }], ['h', 45.6, 69, 3.7, 3.6, { lean: 0.3 }], ['b', 60.6, 68.6, 3.8, 'mod', 1, { top: 34 }], ['f', 49.6, 35, 8, 5, { cap: 'box' }], ['m', 57.6, 52, 'tower', { at: 42, r: 1.6, yards: [40, 4, 46, 3] }], ['g', 't382', 57.6, 0, 42.2], ['g', 't364', 53.6, 0, 1], ['g', 'cnsat', 47, 1.4, 0.4], ['g', 't347g', 66, 0, 0.4]]],
      spec: spots(5.4, [88, 56, 24, -8, -40, -72], ['z20', 'z8', '', '', 'z8', ''], 232) },
    parts: [], guns: [['cn1130', 94, 0.44, 0.1, { side: 1 }], ['hhq10', 94, 0.44, 0.1, { side: -1 }], ['cn1130', 2, 0.86, 0.1, { side: -1 }], ['hhq10', 2, 0.86, 0.1, { side: 1 }]],
  },
  {
    id: 'albion03', name: 'HMS Albion (2003)', cls: 'Albion class', nation: 'Britain', type: 'AK', role: 'Assault ship', year: 2003, num: 'L14', dim: [176, 28.9, 7.1], t: [14600, 19560], kts: 18, power: '20,900 shp electric, 2 shafts', crew: 325, range: '8,000 nm at 15 kts', arm: [0, 0, 0],
    blurb: 'She followed Fearless, thirty-eight years old when she was relieved. Eight landing craft, sixty-seven vehicles and a staff to command it all sail in one hull; in 2024 she was laid up for want of sailors.',
    smooth: 1, hull: { z: [0, 11.4, 52, 11.4, 53, 14, 100, 16], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 1, over: 2 },
    parts: [['p', 13, 11], ['p', 32, 11], ['h', 52, 84, 0.96, 6.4, { lean: 0.4 }], ['h', 54, 82, 0.9, 3.4, { lean: 0.3 }], ['b', 73, 82, 0.96, 'mod', 1, { top: 28 }], ['f', 57, 32, 8, 5, { y: 0.4, cap: 'box' }], ['h', 62, 71, 0.5, 3], ['m', 77, 46, 'tower', { at: 36.4, r: 1.8, yards: [35, 4] }], ['g', 't996', 77, 0, 36.6], ['m', 63.6, 42, 'tower', { at: 36, r: 1.2, yards: [34, 3] }], ['g', 'scot', 66.4, 0.42, 0.4], ['g', 't1007', 80, 0, 0.4], ['g', 'seagnat', 55, 0.84, 0.1], ['d', 57, 63, 8, 12.6, [60]], ['d', 65, 71, 8, 12.6, [68]]],
    guns: [['phalanx', 87.6, 0, 0.1], ['phalanx', 54, 0, 0.1], ['uk20b', 86, 0.8, 0.1], ['uk20b', 83.2, 0.8, 0.1]],
  },
  {
    id: 'largsbay06', name: 'RFA Largs Bay', cls: 'Bay class', nation: 'Britain', type: 'AK', role: 'Dock landing ship', year: 2006, num: 'L3006', dim: [176.6, 26.4, 5.8], t: [11600, 16160], kts: 18, power: '15,000 bhp diesel-electric, 2 pods', crew: 70, range: '8,000 nm at 15 kts', arm: [0, 0, 0],
    blurb: 'A ferry for an army, sailed by civilians. She carried help to Haiti after the earthquake of 2010 and a year later was sold to Australia, where she is HMAS Choules.',
    smooth: 1, hull: { z: [0, 10.6, 57, 10.6, 58, 13, 100, 14.6], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 1, over: 2 },
    parts: [['p', 12, 11], ['h', 58, 84, 0.96, 6, { lean: 0.3 }], ['h', 60, 83, 0.9, 5.6, { lean: 0.3 }], ['b', 73, 82.4, 1, 'mod', 1, { top: 30 }], ['f', 61.6, 32, 7, 4, { y: 0.5, cap: 'box' }], ['m', 76.4, 42, 'tower', { at: 35, r: 1.4, yards: [34, 3] }], ['g', 't1007', 76.4, 0, 35.2], ['q', 'crane', 46, 46, { y: 0.7, side: -1, top: 21, to: [-14] }], ['q', 'crane', 34, 34, { y: 0.7, side: 1, top: 21, to: [14] }], ['q', 'stack', 24, 32, { w: 0.6, n: 1 }], ['q', 'boats', 62, 71, { n: 1, y: 0.98, l: 8, shut: 1, z: 13 }]],
    guns: [['uk30b', [87.4, 56], 0.7, 0.1]],
  },
  {
    id: 'rotterdam98', batch: ['rotterdam98', 'Rotterdam', 'The first ship, on two shafts, with davits for smaller craft'], name: 'Rotterdam (1998)', cls: 'Rotterdam class', nation: 'Netherlands', type: 'AK', role: 'Dock landing ship', year: 1998, num: 'L800', dim: [166, 25, 5.9], t: [9500, 12750], kts: 19, power: '16,300 shp electric, 2 shafts', crew: 124, range: '6,000 nm at 12 kts', arm: [0, 0, 0],
    blurb: 'The Netherlands and Spain drew her together. She has fought pirates off Somalia, once with her small guns against a dhow full of explosives.',
    smooth: 1, hull: { z: [0, 11, 41, 11, 42, 13.4, 100, 15], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 1, over: 2 },
    parts: [['p', 11, 10.4], ['p', 29, 10.4], ['h', 41, 84, 0.96, 5.6, { lean: 0.4 }], ['h', 43, 82, 0.9, 3, { lean: 0.3 }], ['b', 72, 82, 0.96, 'mod', 1, { top: 27 }], ['f', 52, 29, 7, 4, { y: 0.6, cap: 'box' }], ['m', 75.6, 42, 'tower', { at: 34, r: 1.6, yards: [33, 4] }], ['g', 'da08', 75.6, 0, 34.2], ['m', 60, 36, 'pole', { yards: [33, 3] }], ['g', 'scout', 80, 0, 0.4], ['g', 'scot', 66, 0.5, 0.4], ['g', 'srboc', 69, 0.86, 0.1], ['d', 56, 63, 8, 12.4, [59.6]]],
    guns: [['goalkeeper', 87.4, 0, 0.2], ['goalkeeper', 45.6, 0, 0.1], ['us20', [83.2, 48], 0.8, 0.1]],
  },
  {
    id: 'dewitt07', name: 'Johan de Witt (2007)', cls: 'Rotterdam class', batch: ['rotterdam98', 'Johan de Witt', 'Ten metres longer, on swivelling pods, with a staff on board'], nation: 'Netherlands', type: 'AK', role: 'Dock landing ship', year: 2007, num: 'L801', dim: [176.4, 29.2, 5.9], t: [11500, 15500], kts: 19, power: '14,700 shp electric, 2 pods', crew: 146, range: '10,000 nm at 12 kts', arm: [0, 0, 0],
    blurb: 'Broader sister of Rotterdam with rooms for four hundred staff officers. Her dock is short, but heavier landing craft hang in openings of her sides.',
    smooth: 1, hull: { z: [0, 11, 43, 11, 44, 13.6, 100, 15.4], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 1, over: 2 },
    parts: [['p', 11, 11], ['p', 30, 11], ['h', 43, 85, 0.96, 6.4, { lean: 0.4 }], ['h', 45, 83, 0.9, 3.2, { lean: 0.3 }], ['b', 73, 83, 0.96, 'mod', 1, { top: 28.6 }], ['f', 53, 31, 7, 4, { y: 0.6, cap: 'box' }], ['m', 76.6, 44, 'tower', { at: 35.4, r: 1.6, yards: [34, 4] }], ['g', 'variant', 76.6, 0, 35.6], ['m', 61, 38, 'tower', { at: 33, r: 1, yards: [31, 3] }], ['g', 'scout', 81, 0, 0.4], ['g', 'scot', 67, 0.5, 0.4], ['g', 'srboc', 70, 0.86, 0.1], ['d', 52, 60, 6.4, 12.6, [56]], ['d', 62, 70, 6.4, 12.6, [66]]],
    guns: [['goalkeeper', 88, 0, 0.2], ['goalkeeper', 47.4, 0, 0.1], ['us50s', [84.2, 50], 0.8, 0.1]],
  },
  {
    id: 'galicia98', name: 'Galicia (1998)', cls: 'Galicia class', nation: 'Spain', type: 'AK', role: 'Dock landing ship', year: 1998, num: 'L51', dim: [160, 25, 5.9], t: [9500, 13815], kts: 20, power: '12,500 bhp, 2 shafts, diesel', crew: 189, range: '6,000 nm at 12 kts', arm: [0, 0, 0],
    blurb: 'Spanish half of the project with the Netherlands. When the tanker Prestige sank off Galicia in 2002 she carried men and shovels to clean the beaches of her own province.',
    smooth: 1, hull: { z: [0, 11, 42, 11, 43, 13.4, 100, 15], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 1, over: 2 },
    parts: [['p', 11.4, 10], ['p', 30, 10], ['h', 42, 84, 0.96, 5.4, { lean: 0.3 }], ['h', 44, 82, 0.9, 3, { lean: 0.3 }], ['b', 72, 82, 0.96, 'mod', 1, { top: 26.4 }], ['f', 53, 29.6, 7, 4, { y: 0.6, cap: 'box' }], ['m', 76, 42, 'tower', { at: 33.4, r: 1.6, yards: [32, 4] }], ['g', 'aws6', 76, 0, 33.6], ['g', 'scout', 80.4, 0, 0.4], ['g', 'scot', 64, 0.5, 0.4], ['g', 'srboc', 69, 0.86, 0.1], ['q', 'boats', 56, 66, { n: 1, y: 0.98, l: 8, shut: 1, z: 13 }]],
    guns: [['us20', [87, 45], 0.7, 0.1]],
  },
  {
    id: 'endurance00', name: 'RSS Endurance (2000)', cls: 'Endurance class', nation: 'Singapore', type: 'AK', role: 'Landing platform dock', year: 2000, num: '207', dim: [141, 21, 5], t: [6500, 8500], kts: 17, power: '14,700 bhp, 2 shafts, diesel', crew: 65, range: '5,000 nm at 15 kts', arm: [0, 0, 0],
    blurb: 'Called a tank landing ship, with a dock astern and a gate in the bow as well. She sailed round the world in 2000, first of her navy to do so, and Thailand bought one like her.',
    smooth: 1, hull: { z: [0, 9.4, 38, 9.4, 39, 11.4, 100, 13.4], rake: 7, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 0, over: 2 },
    parts: [['p', 12, 9.4], ['p', 28, 8.6], ['h', 38, 78, 0.96, 5.2, { lean: 0.5 }], ['h', 58, 76, 0.88, 3, { lean: 0.4 }], ['b', 66, 75.4, 0.96, 'mod', 1, { top: 23.6 }], ['f', 50, 25, 6, 3.6, { y: 0.6, cap: 'box' }], ['m', 69.4, 37, 'tower', { at: 29.6, r: 1.4, yards: [28.6, 3] }], ['g', 'elm2238', 69.4, 0, 29.8], ['k', 56, 0, 8, 14, 0.5], ['g', 'srboc', 64, 0.84, 0.1], ['d', 58, 66, 7.4, 11, [62]]],
    guns: [['it76sr', 87, 0, 0.05], ['simbad', 80.6, 0.7, 0.1], ['us25m2', 46, 0.84, 0.1]],
  },
  {
    id: 'makassar07', name: 'KRI Makassar', cls: 'Makassar class', nation: 'Indonesia', type: 'AK', role: 'Landing platform dock', year: 2007, num: '590', dim: [122, 22, 4.9], t: [7300, 11394], kts: 16, power: '5,300 bhp, 2 shafts, diesel', crew: 126, range: '10,000 nm at 12 kts', arm: [0, 0, 0],
    blurb: 'A simple and cheap dock ship by a Korean yard, two built at Busan and the next at Surabaya. The Philippines, Peru, Myanmar and the Emirates took to it as well.',
    smooth: 1, hull: { z: [0, 9.6, 40, 9.6, 41, 12, 100, 14], rake: 7, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'box', ports: 0, over: 2 },
    parts: [['p', 11.6, 9], ['p', 29, 9], ['h', 40, 82, 0.94, 5.4, { lean: 0.3 }], ['h', 58, 81, 0.88, 5.6, { lean: 0.3 }], ['b', 70, 80, 0.98, 'mod', 1, { top: 27.6 }], ['f', 50, 26, 6, 4, { y: 0.5, cap: 'box' }], ['m', 74, 39, 'tower', { at: 32.4, r: 1.2, yards: [31, 3] }], ['g', 'scout', 74, 0, 32.6], ['q', 'boats', 58, 68, { n: 1, y: 0.98, l: 8, shut: 1, z: 12 }]],
    guns: [['uk40s', 88, 0, 0.1], ['us20', [84, 45], 0.8, 0.1], ['simbad', 57, 0.6, 0.1]],
  },
  {
    id: 'yushan23', name: 'ROCS Yu Shan', cls: 'Yushan class', nation: 'Taiwan', type: 'AK', role: 'Landing platform dock', year: 2023, num: '1401', dim: [153, 23, 6.1], t: [10600, 13000], kts: 21, power: '26,000 bhp, 2 shafts, diesel', crew: 190, range: '7,000 nm at 12 kts', arm: [0, 0, 0],
    blurb: 'Named after the highest mountain of Taiwan. She is to supply the garrisons on the outer islands, and carries more missiles than most dock ships, for nobody expects her to be left in peace.',
    smooth: 1, hull: { z: [0, 10, 41, 10, 42, 12, 82, 12, 82, 9.8, 100, 11.4], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 0, over: 2 },
    parts: [['p', 12, 10], ['p', 29, 9.4], ['h', 41, 80, 0.97, 6, { lean: 1 }], ['h', 60, 78, 0.86, 3, { lean: 0.6 }], ['b', 68, 77, 0.88, 'mod', 1, { top: 25.4 }], ['f', 53, 27, 7, 4, { y: 0.5, cap: 'box' }], ['h', 66, 72, 0.4, 4, { ch: 1.4, lean: 0.6 }], ['m', 69, 41, 'tower', { at: 34, r: 1.4, yards: [32.6, 3] }], ['g', 'smarts', 69, 0, 34.2], ['g', 'stir12', 74.6, 0, 0.4], ['g', 'srboc', 63, 0.8, 0.1], ['d', 56, 64, 7.4, 11.4, [60]]],
    guns: [['it76sr', 90, 0, 0.05], cells('haegung', 84.8, 0.3), ['phalanx', 79.4, 0, 0.1], ['phalanx', 45, 0, 0.1], ['us20', 79, 0.76, 0.1]],
  },
  {
    id: 'cheonwangbong14', name: 'ROKS Cheon Wang Bong', cls: 'Cheon Wang Bong class, LST-II', nation: 'South Korea', type: 'AK', role: 'Landing ship', year: 2014, num: '686', dim: [126.9, 19.4, 5.4], t: [4900, 7140], kts: 23, power: '29,300 bhp, 2 shafts, diesel', crew: 120, range: '8,000 nm at 12 kts', arm: [0, 0, 0],
    blurb: 'Faster than her type used to be, since she stays off the beach and sends her tanks in by landing craft. Named, like her sisters, after a mountain peak.',
    smooth: 1, hull: { z: [0, 8.6, 36, 8.6, 37, 10.4, 100, 12.4], rake: 7, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 0, over: 2 },
    parts: [['p', 12, 9], ['p', 27, 8.4], ['h', 37, 78, 0.96, 5, { lean: 0.7 }], ['h', 58, 76, 0.86, 3, { lean: 0.5 }], ['b', 66, 75.4, 0.9, 'mod', 1, { top: 22 }], ['f', 50, 23, 6, 3.6, { y: 0.56, cap: 'box' }], ['m', 69.4, 36, 'tower', { at: 28.6, r: 1.4, yards: [27, 3] }], ['g', 'smart2', 69.4, 0, 28.8], ['g', 'scanter', 73, 0, 0.4], ['g', 'srboc', 62, 0.8, 0.1], ['d', 55, 63, 6.4, 10, [59]]],
    guns: [['it40t', 85.6, 0, 0.1], cells('haegung', 80.6, 0.2), ['us50s', [76.8, 42], 0.8, 0.1]],
  },
  {
    id: 'canterbury07', name: 'HMNZS Canterbury (2007)', cls: 'Canterbury', nation: 'New Zealand', type: 'AK', role: 'Multi-role transport', year: 2007, num: 'L421', dim: [131, 23.4, 5.4], t: [7000, 9000], kts: 19.6, power: '12,000 bhp, 2 shafts, diesel', crew: 78, range: '8,000 nm at 16 kts', arm: [0, 0, 0],
    blurb: 'Drawn from a ferry of the Irish Sea, and in her first years the Southern Ocean showed her owners why that was a mistake. After changes she serves well, most of all after storms and earthquakes.',
    smooth: 1, hull: { z: [0, 11.6, 34, 11.6, 34, 12.4, 100, 14.4], rake: 8, bow: 'raked', stern: 'transom', sd: 0.96, sw: 0.86, form: 'mod', ports: 1, over: 2 },
    parts: [['p', 11, 10], ['h', 23, 50, 0.96, 6, { lean: 0.3 }], ['h', 50, 80, 0.94, 5.6, { lean: 0.3 }], ['h', 52, 79, 0.86, 3, { lean: 0.3 }], ['b', 69, 78.4, 0.98, 'mod', 1, { top: 27 }], ['f', 44, 28, 7, 5, { cap: 'box' }], ['m', 73, 40, 'tower', { at: 32, r: 1.2, yards: [31, 3] }], ['g', 'scout', 73, 0, 32.2], ['q', 'crane', 30, 30, { y: 0.8, side: -1, top: 26, to: [-12] }], ['q', 'boats', 53, 63, { n: 1, y: 0.98, l: 8, shut: 1, z: 12.4 }]],
    guns: [['us25m2', 87, 0, 0.1], ['us50s', 81.6, 0.8, 0.1]],
  },
  {
    id: 'gren18', name: 'Ivan Gren', cls: 'Ivan Gren class, Project 11711', nation: 'Russia', type: 'AK', role: 'Landing ship', year: 2018, num: '135', dim: [135, 16.5, 5], t: [5000, 6600], kts: 18, power: '10,000 bhp, 2 shafts, diesel', crew: 100, range: '3,500 nm at 16 kts', arm: [0, 0, 0],
    blurb: 'Thirteen years passed between keel and flag. Her deck magnetised itself so badly at first that the navy would not take her; when she does land, pontoons are to be hung before the bow so that tanks need not swim.',
    smooth: 1, hull: { z: [0, 7.8, 60, 7.8, 80, 8.4, 88, 10.4, 100, 12.6], rake: 7, bow: 'raked', stern: 'transom', sd: 0.94, sw: 0.8, form: 'mod', ports: 1 },
    parts: [['p', 11, 8.4], ['h', 23, 46, 0.86, 5.6, { lean: 0.4 }], ['h', 46, 63, 0.94, 5.6, { lean: 0.3 }], ['h', 47, 62, 0.84, 5.4, { lean: 0.3 }], ['b', 53, 61.6, 0.9, 'mod', 1, { top: 24 }], ['f', 41, 21, 7, 5, { cap: 'box' }], ['m', 55.4, 34, 'tower', { at: 28.6, r: 1.2, yards: [27, 3] }], ['g', 'crossdome', 55.4, 0, 28.8], ['g', 'cnsat', 48.6, 0.4, 0.4], ['k', 69, 0, 6, 12, 0.3], ['g', 'pk10', 50, 0.76, 0.1], ['o', [36], 0.94, 7, 0.4]],
    guns: [['ak630', 26, 0.66, 0.1], ['palma', 80, 0, 0.6]],
  },
  {
    id: 'tianzhushan', name: 'Tianzhu Shan', cls: 'Type 072A', nation: 'China', type: 'AK', role: 'Tank landing ship', year: 2004, num: '911', dim: [119.5, 16.4, 3.2], t: [3770, 4800], kts: 17, power: '9,600 bhp, 2 shafts, diesel', crew: 120, range: '3,000 nm at 14 kts', arm: [0, 0, 0],
    blurb: 'Bow doors for ten tanks and a landing deck for helicopters. About fifteen were built around 2004 in three yards at once, which made Taiwan count.',
    smooth: 1, hull: { z: [0, 6.6, 70, 6.6, 84, 8, 100, 10.6], rake: 7, bow: 'raked', stern: 'transom', sd: 0.94, sw: 0.8, form: 'mod', ports: 1 },
    parts: [['p', 10, 7.4], ['h', 21, 44, 0.94, 5.4, { lean: 0.3 }], ['h', 23, 43, 0.84, 2.8, { lean: 0.3 }], ['b', 34, 42.6, 0.9, 'mod', 1, { top: 19.4 }], ['f', 26.6, 19, 6, 4.6, { cap: 'box' }], ['m', 37, 30, 'tower', { at: 23.8, r: 1.1, yards: [22.6, 3] }], ['g', 't360', 37, 0, 24], ['h', 48, 76, 0.4, 0.8], ['g', 'srboc', 32, 0.7, 0.1], ['o', [29], 0.94, 6, 0.4]],
    guns: [['cn37a', 86, 0, 0.6]],
  },
  {
    id: 'shardul07', name: 'INS Shardul', cls: 'Shardul class', nation: 'India', type: 'AK', role: 'Tank landing ship', year: 2007, num: 'L16', dim: [125, 17.5, 4], t: [4000, 5650], kts: 16, power: '12,000 bhp, 2 shafts, diesel', crew: 156, range: '4,000 nm at 14 kts', arm: [0, 0, 0],
    blurb: 'Three built at Calcutta after the British landing ships of the 1960s, with room for eleven tanks and five hundred men. They also carry water to islands in the dry season.',
    smooth: 1, hull: { z: [0, 7, 68, 7, 82, 8.4, 100, 11], rake: 7, bow: 'raked', stern: 'transom', sd: 0.94, sw: 0.8, form: 'mod', ports: 1 },
    parts: [['p', 11, 8], ['h', 22, 44, 0.94, 5.6, { lean: 0.3 }], ['h', 26, 43, 0.86, 5.4, { lean: 0.3 }], ['b', 34, 42.6, 0.94, 'mod', 1, { top: 22 }], ['f', 28, 22.6, 6, 5, { cap: 'box' }], ['m', 37.4, 33, 'tower', { at: 26.4, r: 1.1, yards: [25, 3] }], ['g', 'scout', 37.4, 0, 26.6], ['k', 60, 0, 6, 12, 0.3], ['g', 'srboc', 32, 0.76, 0.1], ['o', [30], 0.94, 7, 0.4]],
    guns: [['bm14', 84, 0.36, 0.1], ['ak630', [79, 24], 0.64, 0.1]],
  },
];
