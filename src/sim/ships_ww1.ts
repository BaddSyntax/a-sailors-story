import { both, build, lines, on } from './shape.ts';
import { pair } from './shipdef.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const RN = { main: 'Main battery', sec: 'Secondary guns', torp: 'Torpedoes', gun: 'Guns' };
const W = 'WW1';
/** Deck and waterline plans by share of the half-length and half-beam. No deck plan was to hand for these ships, so the ends follow their known type. */
type Plan = { d: [number, number][]; w: [number, number][] };
export const PLAN: Record<'rn' | 'hsf' | 'cl' | 'dd' | 'ca', Plan> = {
  rn: { d: [[-0.965, 0.3], [-0.9, 0.47], [-0.8, 0.67], [-0.65, 0.87], [-0.5, 0.965], [-0.3, 1], [0.2, 1], [0.4, 0.95], [0.55, 0.84], [0.7, 0.64], [0.82, 0.43], [0.92, 0.2], [0.99, 0.03]], w: [[-0.985, 0.04], [-0.9, 0.27], [-0.8, 0.51], [-0.65, 0.79], [-0.5, 0.94], [-0.3, 1], [0.15, 1], [0.35, 0.925], [0.5, 0.77], [0.65, 0.55], [0.8, 0.31], [0.92, 0.11], [1, 0.01]] },
  hsf: { d: [[-0.96, 0.36], [-0.9, 0.55], [-0.8, 0.75], [-0.65, 0.92], [-0.5, 0.985], [-0.35, 1], [0.3, 1], [0.48, 0.94], [0.62, 0.8], [0.75, 0.59], [0.86, 0.36], [0.94, 0.17], [0.992, 0.03]], w: [[-0.98, 0.06], [-0.9, 0.34], [-0.8, 0.6], [-0.65, 0.85], [-0.5, 0.96], [-0.35, 1], [0.25, 1], [0.42, 0.93], [0.57, 0.77], [0.7, 0.55], [0.83, 0.3], [0.93, 0.11], [1, 0.01]] },
  cl: { d: [[-0.965, 0.33], [-0.9, 0.52], [-0.8, 0.7], [-0.65, 0.87], [-0.45, 0.985], [-0.25, 1], [0.1, 1], [0.3, 0.95], [0.45, 0.85], [0.6, 0.69], [0.75, 0.47], [0.88, 0.24], [0.97, 0.07]], w: [[-0.975, 0.05], [-0.88, 0.3], [-0.75, 0.57], [-0.6, 0.8], [-0.4, 0.97], [-0.2, 1], [0.05, 1], [0.25, 0.9], [0.4, 0.74], [0.55, 0.55], [0.7, 0.36], [0.85, 0.17], [1, 0.01]] },
  dd: { d: [[-0.97, 0.42], [-0.9, 0.6], [-0.8, 0.74], [-0.6, 0.91], [-0.35, 1], [0.05, 1], [0.25, 0.95], [0.42, 0.83], [0.58, 0.66], [0.74, 0.44], [0.88, 0.22], [0.98, 0.05]], w: [[-0.98, 0.28], [-0.88, 0.5], [-0.75, 0.68], [-0.55, 0.88], [-0.3, 1], [0, 1], [0.2, 0.89], [0.4, 0.68], [0.6, 0.43], [0.8, 0.19], [1, 0.01]] },
  ca: { d: [[-0.965, 0.28], [-0.88, 0.5], [-0.78, 0.69], [-0.62, 0.88], [-0.45, 0.98], [-0.25, 1], [0.2, 1], [0.38, 0.94], [0.53, 0.8], [0.68, 0.6], [0.82, 0.36], [0.93, 0.15], [0.98, 0.05]], w: [[-0.975, 0.05], [-0.86, 0.32], [-0.74, 0.58], [-0.58, 0.82], [-0.4, 0.97], [-0.2, 1], [0.12, 1], [0.32, 0.9], [0.48, 0.72], [0.64, 0.49], [0.8, 0.25], [0.92, 0.09], [1, 0.01]] },
};
export const hullOf = (L: number, B: number, p: keyof typeof PLAN, z: [number, number][]) => { const k = (q: [number, number][]) => q.map(([a, b]): [number, number] => [a * L / 2, b * B / 2]); return lines(L, B, { d: k(PLAN[p].d), w: k(PLAN[p].w), z }); };
const share = (q: [number, number][], u: number) => { let i = 1; while (i < q.length - 1 && q[i][0] < u) i++; const [a, b] = q[i - 1], [c, d] = q[i]; return b + ((d - b) * (u - a)) / (c - a); };
/** Guns in the ship's side: they stand `inboard` metres inside the plating, whatever its curve. */
export const battery = (w: string, L: number, B: number, p: keyof typeof PLAN, xs: number[], z: number, inboard: number, face: (x: number) => number, arc: number, b = 'sec'): MountDef[] => xs.flatMap((x) => { const u = (x * 2) / L, y = +(((share(PLAN[p].d, u) * 0.7 + share(PLAN[p].w, u) * 0.3) * B) / 2 - inboard).toFixed(2); return pair(w, x, y, z, face(x), arc, b); });
const torp = (w: string, x: number, z = -3): MountDef[] => pair(w, x, 6, z, 90, 8, 'torp').map((m) => ({ ...m, b: 'torp' }));
export const gun = (w: string, x: number, z: number, face: number, arc = 145, b = 'main', y = 0): MountDef => ({ w, x, y, z, face, arc, b });
const line = (w: string, xs: number[], y: (x: number) => number, up: number, face: (x: number) => number, arc: number, b: string) => xs.flatMap((x) => both(w, x, y(x), up, face(x), arc, b));
export const FLEET_WW1: Record<string, ShipClass> = {
  dreadnought: build({
    id: 'dreadnought', name: 'HMS Dreadnought', cls: 'Dreadnought class', nation: 'Britain', era: W, type: 'BB', year: 1914,
    blurb: 'The ship that made every other battleship obsolete: ten big guns, turbines and 21 knots. By 1914 the newer ships outshoot her.',
    L: 160.6, B: 25, T: 8.1, std: 18120, full: 20730, speed: 21, power: '23,000 shp coal turbines, 4 shafts', crew: 773, range: '6,620 nm at 10 kts', belt: 279, deck: 55, turret: 279, tds: 0.2, magRisk: 2,
    hull: hullOf(160.6, 25, 'rn', [[-80.3, 5.1], [-30, 4.9], [27, 5.0], [27, 7.6], [80.3, 8.3]]), citadel: [-52, 45], superstr: [-36, 34, 5, 12], eye: 28, top: 38, turn: 415, accel: 0.035, radar: [], searchlights: 12, smoke: true,
    mounts: [gun('uk12_45', 36.6, 8.3, 0, 145), ...both('uk12_45', 11.7, 8.6, 0.7, 90, 83, 'main', true), gun('uk12_45', -16.4, 5.8, 180, 128), gun('uk12_45', -44.5, 5.7, 180, 145),
      ...[5, -2, -7].flatMap((x) => pair('uk12pdr', x, 4.4, 9.9, 90, 80, 'sec')), ...pair('uk12pdr', 29.6, 5.2, 7.9, 70, 85, 'sec'), ...pair('uk12pdr', 60, 4.4, 7.95, 50, 90, 'sec'), ...pair('uk12pdr', -66, 4.4, 5.15, 130, 90, 'sec'), ...torp('ukt1b', 44)],
  }, RN),
  ironduke: build({
    id: 'ironduke', name: 'HMS Iron Duke', cls: 'Iron Duke class', nation: 'Britain', era: W, type: 'BB', year: 1916,
    blurb: 'Jellicoe\'s flagship at Jutland. Ten 13.5-inch guns on the centerline, all able to fire on either beam.',
    L: 189.8, B: 27.4, T: 9, std: 25000, full: 29560, speed: 21.25, power: '29,000 shp coal turbines, 4 shafts', crew: 1022, range: '7,780 nm at 10 kts', belt: 305, deck: 64, turret: 279, tds: 0.25, magRisk: 2,
    hull: hullOf(189.8, 27.4, 'rn', [[-94.9, 5.4], [-40, 5.2], [0.5, 5.3], [0.5, 7.3], [50, 7.5], [94.9, 8.6]]), citadel: [-64, 58], superstr: [-45, 31, 6, 14], eye: 34, top: 44, turn: 740, accel: 0.032, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('uk135_45', 50, 8.2, 0, 145), gun('uk135_45', 37, 11.5, 0, 145), gun('uk135_45', -11.6, 6.2, 180, 140), gun('uk135_45', -42.2, 9.4, 180, 145), gun('uk135_45', -57, 6.1, 180, 145),
      ...battery('uk6_45c', 189.8, 27.4, 'rn', [52, 45.5, 37, 28.5, 20], 4.9, 1.25, (x) => 90 - (x - 20) * 0.8, 62, 'sec'), ...pair('uk6_45', 22, 9.4, 7.7, 85, 75, 'sec'), ...torp('ukt1b', 62)],
  }, RN),
  lion: build({
    id: 'lion', name: 'HMS Lion', cls: 'Lion class', nation: 'Britain', era: W, type: 'BB', year: 1916,
    blurb: 'Beatty\'s flagship, a "splendid cat". Faster than any battleship, with cruiser armor and powder handling that will not forgive a turret hit.',
    L: 213.4, B: 27, T: 8.4, std: 26270, full: 29680, speed: 27, power: '70,000 shp coal turbines, 4 shafts', crew: 997, range: '5,610 nm at 10 kts', belt: 229, deck: 45, turret: 229, tds: 0.2, magRisk: 6,
    hull: hullOf(213.4, 27, 'rn', [[-106.7, 5.3], [-60, 5.1], [-37, 5.2], [-37, 7.5], [40, 7.6], [106.7, 9]]), citadel: [-76, 66], superstr: [-62, 42, 6, 14], eye: 34, top: 45, turn: 1050, accel: 0.04, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('uk135_45', 58.6, 8.3, 0, 145), gun('uk135_45', 46.2, 11.7, 0, 145), gun('uk135_45', -6.6, 8.3, 180, 140), gun('uk135_45', -68.6, 6.1, 180, 135),
      ...[39, 34.4, 30].flatMap((x) => pair('uk4_50', x, 6.9, 7.72, 80, 78, 'sec')), ...pair('uk4_50', 33, 6, 10.6, 80, 78, 'sec'), ...[-33, -40, -47.5, -54].flatMap((x) => pair('uk4_50', x, 6.6, 7.9, 100, 78, 'sec')), ...torp('ukt1b', 70)],
  }, RN),
  konig: build({
    id: 'konig', name: 'SMS König', cls: 'König class', nation: 'Germany', era: W, type: 'BB', year: 1916,
    blurb: 'Head of the German line at Jutland. Thick armor and fine subdivision make her very hard to sink.',
    L: 175.4, B: 29.5, T: 9.2, std: 25390, full: 28600, speed: 21, power: '43,000 shp coal turbines, 3 shafts', crew: 1136, range: '8,000 nm at 12 kts', belt: 350, deck: 60, turret: 300, tds: 0.45,
    hull: hullOf(175.4, 29.5, 'hsf', [[-87.7, 4.7], [-37.5, 4.6], [-37.5, 6.9], [20, 6.9], [50, 7.1], [87.7, 7.9]]), citadel: [-52, 52], superstr: [-28, 28, 6, 14], eye: 32, top: 42, turn: 700, accel: 0.032, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('de305_50', 45.7, 7.8, 0, 140), gun('de305_50', 34.4, 11.0, 0, 145), gun('de305_50', 3.8, 7.7, 180, 125), gun('de305_50', -34.4, 8.6, 180, 145), gun('de305_50', -45.7, 5.3, 180, 140),
      ...battery('de15_45c', 175.4, 29.5, 'hsf', [30.5, 22, 13.5, 2.5, -10.5, -20, -28.5], 4.45, 1.25, (x) => 90 - x * 0.7, 62, 'sec'), ...pair('de88tb', -22.5, 4.4, 9.4, 100, 80, 'aa'), ...torp('det1b', 40)],
  }, { ...RN, aa: '8.8 cm guns' }),
  seydlitz: build({
    id: 'seydlitz', name: 'SMS Seydlitz', cls: 'Seydlitz class', nation: 'Germany', era: W, type: 'BB', year: 1916,
    blurb: 'Came home from Jutland with thousands of tons of water aboard and her forecastle awash. Nothing in the war took more punishment and floated.',
    L: 200.5, B: 28.5, T: 9.2, std: 24594, full: 28100, speed: 26.5, power: '67,700 shp coal turbines, 4 shafts', crew: 1068, range: '4,200 nm at 14 kts', belt: 300, deck: 60, turret: 250, tds: 0.45,
    hull: hullOf(200.5, 28.5, 'hsf', [[-100.2, 4.5], [-45.4, 4.3], [-45.4, 6.4], [32, 6.4], [32, 8.5], [100.2, 9.0]]), citadel: [-60, 62], superstr: [-36, 47, 6, 14], eye: 32, top: 42, turn: 900, accel: 0.04, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('de28_50', 54.6, 9.2, 0, 145), { ...gun('de28_50', 9.4, 7.1, 90, 105, 'main', -8.8), stow: 0 }, { ...gun('de28_50', -15, 7.1, -90, 105, 'main', 8.8), stow: 180 }, gun('de28_50', -41.4, 8.4, 180, 145), gun('de28_50', -52.8, 5.1, 180, 145),
      ...battery('de15_45c', 200.5, 28.5, 'hsf', [36, 28.5, 20.5], 3.95, 1.25, (x) => 80 - (x - 20) * 0.8, 62, 'sec'), ...battery('de15_45c', 200.5, 28.5, 'hsf', [1.5, -6.5, -26], 3.95, 1.25, (x) => 90 - x * 0.5, 62, 'sec'), ...pair('de88tb', -30.5, 4.2, 9.4, 100, 80, 'aa'), ...torp('det1b', 44)],
  }, { ...RN, aa: '8.8 cm guns' }),
  derfflinger: build({
    id: 'derfflinger', name: 'SMS Derfflinger', cls: 'Derfflinger class', nation: 'Germany', era: W, type: 'BB', year: 1916,
    blurb: 'Called the "Iron Dog" by the British. Fast, flush-decked and handsome, with four superfiring twin 30.5 cm turrets.',
    L: 210.4, B: 29, T: 9.2, std: 26180, full: 30700, speed: 26.5, power: '63,000 shp coal turbines, 4 shafts', crew: 1112, range: '5,600 nm at 14 kts', belt: 300, deck: 60, turret: 270, tds: 0.45,
    hull: hullOf(210.4, 29, 'hsf', [[-105.2, 4.5], [-50, 4.4], [20, 4.7], [65, 5.8], [105.2, 7.9]]), citadel: [-66, 58], superstr: [-28, 31, 7, 14], eye: 32, top: 42, turn: 950, accel: 0.04, radar: [], searchlights: 8, smoke: true,
    mounts: [gun('de305_50', 50.8, 7.4, 0, 145), gun('de305_50', 38, 10.7, 0, 145), gun('de305_50', -34.4, 8.2, 180, 145), gun('de305_50', -58.4, 5.2, 180, 145),
      ...[19.5, 11, 2.5, -7, -16.5, -25].flatMap((x) => pair('de15_45c', x, 11, 4.75, 90 - (x + 3) * 0.8, 62, 'sec')), ...pair('de88tb', 7.5, 5.2, 9.9, 85, 85, 'aa'), ...torp('det1b', 60)],
  }, { ...RN, aa: '8.8 cm guns' }),
  southampton: build({
    id: 'southampton', name: 'HMS Southampton', cls: 'Chatham class', nation: 'Britain', era: W, type: 'CL', year: 1916,
    blurb: 'Commodore Goodenough\'s light cruiser, first to sight the High Seas Fleet at Jutland. Eight 6-inch guns and a good lookout.',
    L: 139.6, B: 14.9, T: 4.9, std: 5400, full: 6000, speed: 25.5, power: '25,000 shp coal turbines, 4 shafts', crew: 475, range: '4,460 nm at 10 kts', belt: 51, deck: 19, turret: 20, tds: 0.05,
    hull: hullOf(139.6, 14.9, 'cl', [[-69.8, 4.2], [-28, 4.1], [-28, 6.5], [30, 6.6], [69.8, 7.8]]), citadel: [-45, 45], superstr: [-42, 36, 3, 8], eye: 26, top: 36, turn: 700, accel: 0.06, radar: [], searchlights: 4, smoke: true,
    mounts: [gun('uk6_45', 45.9, 7.0, 0), ...both('uk6_45', 28, 5.1, 0.2, 70, 80, 'main', true), ...both('uk6_45', 3, 6.1, 0.2, 90, 72, 'main', true), ...both('uk6_45', -32.4, 5, 0.2, 110, 70, 'main', true), gun('uk6_45', -47.4, 4.35, 180), ...torp('ukt1b', 34, -2)],
  }, { ...RN, main: '6" guns' }),
  frankfurt: build({
    id: 'frankfurt', name: 'SMS Frankfurt', cls: 'Wiesbaden class', nation: 'Germany', era: W, type: 'CL', year: 1916,
    blurb: 'Eight 15 cm guns and torpedo tubes. Her sister Wiesbaden drew the fire of the whole Grand Fleet at Jutland and would not go down for hours.',
    L: 145.3, B: 13.9, T: 5.8, std: 5180, full: 6601, speed: 27.5, power: '31,000 shp coal turbines, 2 shafts', crew: 474, range: '4,800 nm at 12 kts', belt: 60, deck: 40, turret: 50, tds: 0.1,
    hull: hullOf(145.3, 13.9, 'cl', [[-72.6, 4.0], [-50, 3.9], [27.5, 4.0], [27.5, 6.7], [72.6, 7.6]]), citadel: [-46, 48], superstr: [-51, 39, 3, 8], eye: 26, top: 36, turn: 680, accel: 0.065, radar: [], searchlights: 4, smoke: true,
    mounts: [...both('de15_45', 47, 2.5, 0.25, 15, 125, 'main', true), ...both('de15_45', 24.2, 5.2, 0.25, 75, 78, 'main', true), ...both('de15_45', -23.6, 5.1, 0.25, 105, 78, 'main', true), gun('de15_45', -42.4, 6.8, 180), gun('de15_45', -54.3, 4.2, 180), ...pair('de88tb', -35.4, 2, 6.8, 100, 80, 'aa').map((m) => ({ ...m, b: 'aa' })), ...both('det1', 8.6, 5.2, 0.2, 90, 60, 'torp', true)],
  }, { ...RN, main: '15 cm guns', aa: '8.8 cm guns' }),
  onslow: build({
    id: 'onslow', name: 'HMS Onslow', cls: 'Admiralty M class', nation: 'Britain', era: W, type: 'DD', year: 1916,
    blurb: 'Standard destroyer of the Grand Fleet. At Jutland she charged battlecruisers alone, was wrecked, and still fired her last torpedoes.',
    L: 83.3, B: 8.1, T: 2.9, std: 900, full: 1100, speed: 34, power: '25,000 shp steam turbines, 3 shafts', crew: 80, range: '2,100 nm at 15 kts', belt: 0, deck: 0, turret: 0, tds: 0,
    hull: hullOf(83.3, 8.1, 'dd', [[-41.6, 2.5], [-20, 2.3], [20.6, 2.7], [20.6, 4.9], [41.6, 5.7]]), citadel: [-16, 18], superstr: [-14, 25, 2, 5], eye: 12, top: 20, turn: 400, accel: 0.15, radar: [], searchlights: 1, smoke: true,
    mounts: [gun('uk4_40', 28.6, 5.35, 0), gun('uk4_40', 2.2, 4.3, 0, 150), gun('uk4_40', -32.2, 2.55, 180, 150), { ...gun('ukt2', -9.6, 2.7, 90, 180, 'torp'), stow: 180 }, { ...gun('ukt2', -19.6, 2.7, 90, 180, 'torp'), stow: 180 }],
  }, { ...RN, main: '4" guns' }),
  v29: build({
    id: 'v29', name: 'SMS V 29', cls: 'V 25 class torpedo boat', nation: 'Germany', era: W, type: 'DD', year: 1916,
    blurb: 'A torpedo carrier first and a gunboat second: six tubes and three light guns. She displaces barely a thousand tons.',
    L: 78.5, B: 8.3, T: 3.3, std: 812, full: 975, speed: 33.5, power: '23,500 shp steam turbines, 2 shafts', crew: 83, range: '1,080 nm at 20 kts', belt: 0, deck: 0, turret: 0, tds: 0,
    hull: hullOf(78.5, 8.3, 'dd', [[-39.2, 2.3], [-20, 2.1], [26.4, 2.4], [26.4, 4.1], [39.2, 4.6]]), citadel: [-16, 16], superstr: [-15, 18, 2, 5], eye: 11, top: 18, turn: 390, accel: 0.15, radar: [], searchlights: 1, smoke: true,
    mounts: [gun('de88tb', 28.4, 4.35, 0), gun('de88tb', -14.6, 3.9, 180, 150), gun('de88tb', -29.2, 2.35, 180, 150), ...both('det1', 21.6, 2.3, 0.25, 40, 60, 'torp', true), { ...gun('det2', -7.6, 2.5, 90, 180, 'torp'), stow: 180 }, { ...gun('det2', -21, 2.45, 90, 180, 'torp'), stow: 180 }],
  }, { ...RN, main: '8.8 cm guns' }),
};
