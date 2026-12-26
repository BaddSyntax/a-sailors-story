import type { ExtraNation } from '#extra/data.ts';
import type { Hat } from './hatches.ts';
import './weapons_subs.ts';
import { WEAPONS } from './weapons.ts';

/** Ship-local axes: +x to the bow, +y to port, z up from the waterline, metres, origin amidships.
 *  `face` is degrees clockwise from the bow; the mount trains `arc` degrees either side of it. */
export interface MountDef { w: string; x: number; y: number; z: number; face: number; arc: number; b: string; /** bearing when idle, if not `face` */ stow?: number; /** missiles carried, if not the launcher's usual load */ rounds?: number; /** torpedoes in a salvo, if the boat's tubes differ from the weapon's usual number */ tubes?: number; /** its place in the plan the ship was built from */ from?: string; /** hatches of a submarine that its missiles leave by */ hats?: Hat[] }
export interface BatteryDef { id: string; label: string; side: 'P' | 'S' | 'C'; mounts: number[] }
export interface RadarDef { name: string; /** km against a battleship */ range: number; h: number; fc: boolean }
export type ShipType = 'BB' | 'CV' | 'CG' | 'CA' | 'CL' | 'DD' | 'PG' | 'PT' | 'SS' | 'AK';
export const TYPE_NAME: Record<ShipType, string> = { BB: 'Battleship', CV: 'Aircraft carrier', CG: 'Missile cruiser', CA: 'Heavy cruiser', CL: 'Light cruiser', DD: 'Destroyer', PG: 'Missile boat', PT: 'Torpedo boat', SS: 'Submarine', AK: 'Merchant ship' };
export type Nation = ExtraNation | 'USA' | 'Germany' | 'Britain' | 'Japan' | 'USSR' | 'Russia' | 'China' | 'Netherlands' | 'France' | 'Italy' | 'Austria-Hungary' | 'Canada' | 'Australia' | 'New Zealand' | 'India' | 'Pakistan' | 'Sweden' | 'Norway' | 'Denmark' | 'Finland' | 'Estonia' | 'Latvia' | 'Poland' | 'Spain' | 'Portugal' | 'Greece' | 'Turkey' | 'Yugoslavia' | 'Romania' | 'Bulgaria' | 'Belgium' | 'Argentina' | 'Brazil' | 'Chile' | 'Peru' | 'Colombia' | 'Venezuela' | 'Mexico' | 'Ecuador' | 'Uruguay' | 'Thailand' | 'Indonesia' | 'Malaysia' | 'Singapore' | 'Philippines' | 'South Korea' | 'North Korea' | 'Taiwan' | 'Vietnam' | 'Israel' | 'Egypt' | 'Iran' | 'Iraq' | 'Saudi Arabia' | 'Bahrain' | 'Kuwait' | 'UAE' | 'Oman' | 'Libya' | 'Algeria' | 'South Africa' | 'Nigeria' | 'Confederate States';
export interface ShipClass {
  /** rides over the water on a cushion of air: no screws below, out of a torpedo's reach */ cushion?: boolean;
  id: string; name: string; /** number of a sister ship, when shown as one: painted in the place of the usual one */ no?: string; cls: string; /** what to call the type, when TYPE_NAME does not fit */ role?: string; nation: Nation; era: string; type: ShipType; year: number; blurb: string;
  /** one version of a class built or refitted in several: id of the family's first version, what this one is called ("Flight IIA"), and how it differs. The first version names itself. */ batch?: [string, string, string];
  L: number; B: number; T: number; std: number; full: number; speed: number; subSpeed?: number; power: string; crew: number; range: string;
  /** mm */ belt: number; deck: number; turret: number; tds: number;
  /** stern to bow: [fraction of length, deck half-beam, waterline half-beam (fractions of B/2), deck height m] */
  hull: number[][];
  /** armored citadel and superstructure extents along x */ citadel: [number, number]; superstr: [number, number, number, number];
  /** lookout / masthead height */ eye: number; top: number; /** tactical diameter, m */ turn: number; accel: number;
  radar: RadarDef[]; sonar?: { active: number; passive: number }; /** towed array: reach against the hull set, and the best speed to listen at, kts */ tow?: { name: string; gain: number; max: number }; maxDepth?: number; /** a big ship that can run with only her island out of the water: how far down that is, m */ semi?: number; battery?: number; /** mine clearance: swept width m, fastest sweeping speed kts, what it can sweep, and minehunting sonar reach m */ sweep?: { w: number; max: number; kinds: string[]; hunt?: number };
  searchlights: number; smoke: boolean; /** half-width over sponsons, m, when wider than the hull */ deckBeam?: number; /** multiplies the chance of a magazine explosion */ magRisk?: number;
  /** aircraft carried: type and number */ air?: [string, number][]; /** air search radar range against one fighter, km */ airR?: number;
  /** chance that chaff and jamming defeat one missile */ ecm?: number; chaff?: number; /** torpedo decoys */ decoys?: number; /** extra missiles an attacker should allow for its defenses */ defense?: number;
  /** height the hull rises at full speed on hydrofoils, m */ foil?: number;  /** hangs in the air over one spot and only turns, at this many rad/s */ hover?: number;
  /** radiated noise relative to a merchant ship at 15 knots */ noise?: number; mounts: MountDef[]; batteries: BatteryDef[];
}

export type Raw = Omit<ShipClass, 'batteries'>;
const LABEL: Record<string, string> = {};
export function cls(r: Raw, labels: Record<string, string>): ShipClass {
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
export const pair = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef[] =>
  [{ w, x, y, z, face: -face, arc, b: b + '.P' }, { w, x, y: -y, z, face, arc, b: b + '.S' }];

/** Half-beam and deck height at a local x, by linear interpolation of the hull stations. */
export function hullAt(c: ShipClass, x: number, waterline = false): { hb: number; z: number } {
  const t = x / c.L + 0.5, h = c.hull;
  if (t <= 0 || t >= 1) return { hb: 0, z: 0 };
  let i = 1; while (h[i][0] < t) i++;
  const a = h[i - 1], b = h[i], f = (t - a[0]) / (b[0] - a[0]), k = waterline ? 2 : 1;
  return { hb: (a[k] + (b[k] - a[k]) * f) * c.B / 2, z: a[3] + (b[3] - a[3]) * f };
}
