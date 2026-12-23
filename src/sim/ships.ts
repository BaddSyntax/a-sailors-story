import { WEAPONS } from './weapons.ts';

/** Ship-local axes: +x to the bow, +y to port, z up from the waterline, metres, origin amidships.
 *  `face` is degrees clockwise from the bow; the mount trains `arc` degrees either side of it. */
export interface MountDef { w: string; x: number; y: number; z: number; face: number; arc: number; b: string }
export interface BatteryDef { id: string; label: string; side: 'P' | 'S' | 'C'; mounts: number[] }
export interface RadarDef { name: string; /** km against a battleship */ range: number; h: number; fc: boolean }
export interface ShipClass {
  id: string; name: string; cls: string; nation: 'USA' | 'Germany'; era: string; type: 'BB' | 'DD' | 'SS'; year: number; blurb: string;
  L: number; B: number; T: number; std: number; full: number; speed: number; subSpeed?: number; power: string; crew: number; range: string;
  /** mm */ belt: number; deck: number; turret: number; tds: number;
  /** stern to bow: [fraction of length, deck half-beam, waterline half-beam (fractions of B/2), deck height m] */
  hull: number[][];
  /** armored citadel and superstructure extents along x */ citadel: [number, number]; superstr: [number, number, number, number];
  /** lookout / masthead height */ eye: number; top: number; /** tactical diameter, m */ turn: number; accel: number;
  radar: RadarDef[]; sonar?: { active: number; passive: number }; maxDepth?: number; battery?: number;
  searchlights: number; smoke: boolean; mounts: MountDef[]; batteries: BatteryDef[];
}

type Raw = Omit<ShipClass, 'batteries'>;
const LABEL: Record<string, string> = {};
function cls(r: Raw, labels: Record<string, string>): ShipClass {
  Object.assign(LABEL, labels);
  const batteries: BatteryDef[] = [];
  r.mounts.forEach((m, i) => {
    let b = batteries.find((q) => q.id === m.b);
    if (!b) batteries.push((b = { id: m.b, label: labels[m.b.replace(/\.[PS]$/, '')] ?? m.b, side: m.b.endsWith('.P') ? 'P' : m.b.endsWith('.S') ? 'S' : 'C', mounts: [] }));
    b.mounts.push(i);
    if (!WEAPONS[m.w]) throw new Error('unknown weapon ' + m.w);
  });
  return { ...r, batteries };
}
/** A mount and its mirror image. */
const pair = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef[] =>
  [{ w, x, y, z, face: -face, arc, b: b + '.P' }, { w, x, y: -y, z, face, arc, b: b + '.S' }];

const iowaHull = [[0, 0.30, 0.02, 6.4], [0.012, 0.42, 0.06, 6.4], [0.05, 0.58, 0.32, 6.4], [0.12, 0.76, 0.62, 6.4], [0.22, 0.93, 0.88, 6.4], [0.34, 1, 0.99, 6.5], [0.5, 1, 1, 6.8], [0.6, 0.985, 0.97, 7.2], [0.68, 0.9, 0.83, 7.7], [0.75, 0.72, 0.6, 8.2], [0.82, 0.5, 0.37, 9.0], [0.88, 0.335, 0.22, 9.7], [0.94, 0.2, 0.1, 10.5], [0.98, 0.1, 0.03, 11], [1, 0.015, 0, 11.3]];
const bisHull = [[0, 0.05, 0.0, 6.3], [0.015, 0.26, 0.05, 6.3], [0.05, 0.47, 0.32, 6.2], [0.1, 0.63, 0.54, 6.1], [0.18, 0.82, 0.77, 6.0], [0.28, 0.96, 0.95, 5.9], [0.38, 1, 1, 5.9], [0.55, 1, 1, 5.9], [0.66, 0.96, 0.92, 6.1], [0.75, 0.84, 0.74, 6.5], [0.83, 0.65, 0.5, 7.1], [0.9, 0.44, 0.27, 7.8], [0.95, 0.27, 0.12, 8.5], [0.985, 0.1, 0.02, 9.2], [1, 0.015, 0, 9.5]];
const fleHull = [[0, 0.52, 0.42, 3.0], [0.012, 0.62, 0.52, 3.0], [0.06, 0.74, 0.68, 3.0], [0.15, 0.87, 0.84, 3.0], [0.28, 0.98, 0.96, 3.1], [0.42, 1, 1, 3.3], [0.55, 0.99, 0.95, 3.7], [0.66, 0.9, 0.78, 4.2], [0.76, 0.73, 0.55, 4.8], [0.85, 0.52, 0.32, 5.4], [0.92, 0.32, 0.15, 5.9], [0.97, 0.15, 0.05, 6.4], [1, 0.015, 0, 6.8]];
const viiHull = [[0, 0.04, 0.02, 0.9], [0.05, 0.15, 0.18, 1.05], [0.14, 0.26, 0.42, 1.25], [0.26, 0.36, 0.72, 1.45], [0.4, 0.43, 0.96, 1.6], [0.52, 0.45, 1, 1.7], [0.64, 0.43, 0.94, 1.75], [0.76, 0.36, 0.7, 1.85], [0.86, 0.27, 0.42, 2.0], [0.94, 0.17, 0.17, 2.2], [1, 0.03, 0.02, 2.5]];

export const SHIPS: Record<string, ShipClass> = {
  iowa: cls({
    id: 'iowa', name: 'USS Iowa', cls: 'Iowa class', nation: 'USA', era: 'WW2', type: 'BB', year: 1944,
    blurb: 'Fast battleship built to run with the carriers. Nine 16-inch guns, radar fire control and 33 knots.',
    L: 270.43, B: 32.96, T: 11.02, std: 48110, full: 57540, speed: 32.5, power: '212,000 shp, 4 shafts', crew: 1921, range: '15,000 nm at 15 kts',
    belt: 307, deck: 152, turret: 495, tds: 0.55, hull: iowaHull, citadel: [-78, 68], superstr: [-56, 29, 9.5, 21], eye: 40, top: 50, turn: 745, accel: 0.05,
    radar: [{ name: 'SG surface search', range: 41, h: 38, fc: false }, { name: 'Mk 8 fire control', range: 37, h: 35, fc: true }], searchlights: 4, smoke: true,
    mounts: [
      { w: 'us16_50', x: 59.5, y: 0, z: 7.9, face: 0, arc: 150, b: 'main' }, { w: 'us16_50', x: 39, y: 0, z: 11.0, face: 0, arc: 150, b: 'main' }, { w: 'us16_50', x: -64, y: 0, z: 7.0, face: 180, arc: 150, b: 'main' },
      ...pair('us5_38t', 10, 12.2, 9.4, 90, 80, 'sec'), ...pair('us5_38t', 0.5, 10.2, 12.2, 90, 80, 'sec'), ...pair('us5_38t', -9.5, 12.2, 9.4, 90, 80, 'sec'), ...pair('us5_38t', -20, 10.2, 12.2, 90, 80, 'sec'), ...pair('us5_38t', -31, 12.2, 9.4, 90, 80, 'sec'),
      ...pair('us40q', 74, 6.2, 8.9, 70, 100, 'aa40'), ...pair('us40q', 24, 7.2, 14, 80, 85, 'aa40'), ...pair('us40q', 13, 7.2, 17, 80, 85, 'aa40'), ...pair('us40q', -15, 6.6, 16, 90, 80, 'aa40'), ...pair('us40q', -24.5, 7, 16, 90, 80, 'aa40'), ...pair('us40q', -38, 7.6, 13, 95, 80, 'aa40'), ...pair('us40q', -49, 7.6, 12, 100, 85, 'aa40'), ...pair('us40q', -85, 9.5, 7.4, 110, 95, 'aa40'), ...pair('us40q', -126, 5.2, 7.4, 135, 100, 'aa40'),
      { w: 'us40q', x: 39.5, y: 0, z: 15.6, face: 0, arc: 150, b: 'aa40.P' },
      ...[100, 97, 93].flatMap((x) => pair('us20', x, 3 + (100 - x) * 0.2, 9.9, 60, 90, 'aa20')),
      ...[48, 45, 42, 33, 30, 27, 5, -4, -14.5, -26, -41, -44, -72, -76, -80, -92, -96, -100, -104, -108].flatMap((x) => pair('us20', x, x > 40 ? 13.4 : x > 26 ? 14.9 : x > -50 ? 15.6 : x > -81 ? 14.7 : x > -101 ? 12.6 : 11.2, 7.6, 90, 85, 'aa20')),
    ],
  }, { main: '16" main battery', sec: '5" secondary', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon' }),

  bismarck: cls({
    id: 'bismarck', name: 'Bismarck', cls: 'Bismarck class', nation: 'Germany', era: 'WW2', type: 'BB', year: 1941,
    blurb: 'Broad, steady and heavily subdivided. Superb optics, but limited radar and weak deck armor by later standards.',
    L: 251, B: 36, T: 9.9, std: 41700, full: 50900, speed: 29, power: '138,000 shp, 3 shafts', crew: 2092, range: '8,525 nm at 19 kts',
    belt: 320, deck: 95, turret: 360, tds: 0.62, hull: bisHull, citadel: [-85, 85], superstr: [-50, 38, 10, 20], eye: 36, top: 48, turn: 870, accel: 0.045,
    radar: [{ name: 'FuMO 23 Seetakt', range: 18, h: 30, fc: false }], sonar: { active: 0, passive: 9000 }, searchlights: 7, smoke: true,
    mounts: [
      { w: 'de38_52', x: 69, y: 0, z: 7.0, face: 0, arc: 145, b: 'main' }, { w: 'de38_52', x: 50, y: 0, z: 10.2, face: 0, arc: 145, b: 'main' }, { w: 'de38_52', x: -57, y: 0, z: 10.0, face: 180, arc: 145, b: 'main' }, { w: 'de38_52', x: -75, y: 0, z: 6.6, face: 180, arc: 145, b: 'main' },
      ...pair('de15_55', 26.5, 12.8, 6.7, 60, 80, 'sec'), ...pair('de15_55', 6.5, 14.2, 6.7, 90, 75, 'sec'), ...pair('de15_55', -24, 13.6, 6.7, 115, 80, 'sec'),
      ...pair('de105_65', 17, 13.4, 9.2, 80, 80, 'flak'), ...pair('de105_65', -4.5, 14.6, 9.2, 90, 80, 'flak'), ...pair('de105_65', -33.5, 13, 9.2, 100, 80, 'flak'), ...pair('de105_65', -42.5, 11.2, 9.2, 110, 80, 'flak'),
      ...pair('de37', 33, 6.4, 13, 70, 95, 'aa37'), ...pair('de37', 20.5, 7, 16, 80, 85, 'aa37'), ...pair('de37', -12, 9.6, 12, 90, 80, 'aa37'), ...pair('de37', -47, 5, 13, 120, 90, 'aa37'),
      ...pair('de20', 24, 3.4, 19, 60, 90, 'aa20'), ...pair('de20', 8, 9, 14.5, 90, 85, 'aa20'), ...pair('de20', -17, 8.2, 12.5, 90, 85, 'aa20'), ...pair('de20', -36, 6.2, 13, 100, 85, 'aa20'), ...pair('de20', -43, 5.4, 13, 110, 85, 'aa20'), ...pair('de20', 37, 9, 7.4, 60, 85, 'aa20'),
    ],
  }, { main: '38 cm main battery', sec: '15 cm secondary', flak: '10.5 cm flak', aa37: '3.7 cm flak', aa20: '2 cm flak' }),

  fletcher: cls({
    id: 'fletcher', name: 'USS Fletcher', cls: 'Fletcher class', nation: 'USA', era: 'WW2', type: 'DD', year: 1943,
    blurb: 'The definitive American destroyer: five 5-inch guns, ten torpedoes, depth charges, radar and 38 knots.',
    L: 114.73, B: 12.07, T: 4.19, std: 2325, full: 2924, speed: 38, power: '60,000 shp, 2 shafts', crew: 273, range: '6,500 nm at 15 kts',
    belt: 19, deck: 13, turret: 6, tds: 0, hull: fleHull, citadel: [-22, 20], superstr: [-34, 30, 4, 8], eye: 22, top: 28, turn: 870, accel: 0.14,
    radar: [{ name: 'SG surface search', range: 36, h: 24, fc: false }, { name: 'Mk 4 fire control', range: 29, h: 16, fc: true }], sonar: { active: 2700, passive: 4000 }, searchlights: 2, smoke: true,
    mounts: [
      { w: 'us5_38s', x: 37.6, y: 0, z: 5.1, face: 0, arc: 148, b: 'main' }, { w: 'us5_38s', x: 30, y: 0, z: 7.4, face: 0, arc: 148, b: 'main' }, { w: 'us5_38s', x: -20.8, y: 0, z: 5.9, face: 180, arc: 145, b: 'main' }, { w: 'us5_38s', x: -31.2, y: 0, z: 5.9, face: 180, arc: 145, b: 'main' }, { w: 'us5_38s', x: -39.3, y: 0, z: 3.2, face: 180, arc: 150, b: 'main' },
      { w: 'mk15', x: 2.4, y: 0, z: 6.0, face: 90, arc: 180, b: 'torp' }, { w: 'mk15', x: -11.3, y: 0, z: 6.0, face: 90, arc: 180, b: 'torp' },
      { w: 'us40t', x: -26, y: 0, z: 8.7, face: 180, arc: 160, b: 'aa40' }, { w: 'us40t', x: 26, y: 0, z: 8.6, face: 0, arc: 130, b: 'aa40' },
      ...pair('us20', 21.5, 4.4, 5.6, 80, 85, 'aa20'), ...pair('us20', 18.5, 4.6, 5.6, 80, 85, 'aa20'), ...pair('us20', -4, 5.1, 3.6, 90, 85, 'aa20'), { w: 'us20', x: -50, y: 0, z: 3.2, face: 180, arc: 120, b: 'aa20.S' },
      { w: 'dcrail', x: -55, y: 2.4, z: 3.1, face: 180, arc: 10, b: 'dc' }, { w: 'dcrail', x: -55, y: -2.4, z: 3.1, face: 180, arc: 10, b: 'dc' },
      ...[-43.5, -46, -48.5].flatMap((x) => pair('kgun', x, 4.3, 3.1, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' }))),
    ],
  }, { main: '5" main battery', torp: '21" torpedoes', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon', dc: 'Depth charges' }),

  typeVII: cls({
    id: 'typeVII', name: 'U-96', cls: 'Type VIIC', nation: 'Germany', era: 'WW2', type: 'SS', year: 1941,
    blurb: 'The workhorse of the U-boat arm. Fast on the surface, slow and blind below it. Stealth is the only armor.',
    L: 67.1, B: 6.2, T: 4.8, std: 749, full: 851, speed: 17, subSpeed: 7.6, power: '2,800 hp diesel / 750 hp electric', crew: 44, range: '8,500 nm at 10 kts',
    belt: 0, deck: 0, turret: 0, tds: 0, hull: viiHull, citadel: [0, 0], superstr: [-3, 6, 1.5, 6], eye: 6, top: 6.5, turn: 330, accel: 0.06,
    radar: [], sonar: { active: 0, passive: 16000 }, maxDepth: 230, battery: 80 * 1852, searchlights: 0, smoke: false,
    mounts: [
      { w: 'g7e4', x: 30, y: 0, z: -2.5, face: 0, arc: 40, b: 'bow' }, { w: 'g7e1', x: -30, y: 0, z: -2, face: 180, arc: 40, b: 'stern' },
      { w: 'de88_45', x: 8.6, y: 0, z: 1.75, face: 0, arc: 140, b: 'gun' }, { w: 'de20', x: -1.4, y: 0, z: 4.6, face: 180, arc: 150, b: 'aa20' },
    ],
  }, { bow: 'Bow torpedoes', stern: 'Stern torpedo', gun: '8.8 cm deck gun', aa20: '2 cm flak' }),
};

/** Half-beam and deck height at a local x, by linear interpolation of the hull stations. */
export function hullAt(c: ShipClass, x: number, waterline = false): { hb: number; z: number } {
  const t = x / c.L + 0.5, h = c.hull;
  if (t <= 0 || t >= 1) return { hb: 0, z: 0 };
  let i = 1; while (h[i][0] < t) i++;
  const a = h[i - 1], b = h[i], f = (t - a[0]) / (b[0] - a[0]), k = waterline ? 2 : 1;
  return { hb: (a[k] + (b[k] - a[k]) * f) * c.B / 2, z: a[3] + (b[3] - a[3]) * f };
}
