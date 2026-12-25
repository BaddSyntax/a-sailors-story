import { clamp, smooth } from './math.ts';

/* The sea the wind raises, and how a hull moves in it. Everything here follows from place and time alone: it is for the
   picture, changes nothing in the battle, and the drawn rollers are the same ones the ships ride over. */

/** One train of long-crested waves. `k` radians a metre, `w` radians a second, `a` height above the mean, m, `dir` bearing it runs toward. */
export interface Train { k: number; w: number; a: number; dir: number; ph: number }
export interface Seaway { force: number; dir: number; /** height of the higher waves, trough to crest, m */ hs: number; /** m from crest to crest */ len: number; trains: Train[] }

//                 0  1    2    3    4   5   6   7    8    9    10   11   12
const HEIGHT = [0, 0.1, 0.2, 0.6, 1.1, 2.1, 3.2, 4.4, 5.9, 7.6, 9.4, 11.6, 14], LENGTH = [2, 4, 7, 14, 26, 46, 70, 98, 130, 165, 200, 235, 270];
const table = (t: number[], f: number) => { const q = clamp(f, 0, 12), i = Math.min(11, Math.floor(q)); return t[i] + (t[i + 1] - t[i]) * (q - i); };
/** Length against the main train, share of the height, how far it runs off the wind, and where it starts. */
const MIX = [[1, 1, 0, 0], [0.72, 0.7, 0.2, 2.1], [1.8, 0.6, -0.14, 4.4], [0.5, 0.42, -0.33, 1.3], [0.86, 0.45, 0.4, 5.2]];
const SHARE = 0.25 * Math.sqrt(2 / MIX.reduce((s, m) => s + m[1] * m[1], 0));

/** The waves for a wind of so many Beaufort blowing toward `dir`. */
export function seaway(force: number, dir: number): Seaway {
  const hs = table(HEIGHT, force), len = table(LENGTH, force);
  return { force, dir, hs, len, trains: MIX.map(([l, a, d, ph]) => { const k = 6.2832 / (len * l); return { k, w: Math.sqrt(9.81 * k), a: a * SHARE * hs, dir: dir + d, ph }; }) };
}
const phase = (q: Train, x: number, y: number, t: number) => q.k * (x * Math.sin(q.dir) + y * Math.cos(q.dir)) - q.w * t + q.ph;
/** Height of the surface, m. */
export const surface = (s: Seaway, x: number, y: number, t: number) => s.trains.reduce((h, q) => h + q.a * Math.cos(phase(q, x, y, t)), 0);

const sinc = (u: number) => (Math.abs(u) < 1e-3 ? 1 : Math.sin(u) / u), lever = (u: number) => (Math.abs(u) < 0.02 ? 1 : (3 * (Math.sin(u) - u * Math.cos(u))) / (u * u * u));
/** How much more, or less, a hull answers than she would to a slow wave, and how far she lags behind it. `r` is wave rate over her own. */
const answer = (r: number, damp: number): [number, number] => { const a = 1 - r * r, b = 2 * damp * r; return [1 / Math.hypot(a, b), Math.atan2(b, a)]; };

export interface Hull { L: number; B: number; T: number }
export interface Motion { /** m up */ heave: number; /** bow up, rad */ pitch: number; /** port side down, rad */ roll: number; /** how far the sea stands up the stem above the waterline, m */ bow: number }
/** How a ship lies at this moment: waves shorter than she is cancel out along her, long ones lift her bodily, and waves met near her own period set her going. */
export function motion(s: Seaway, c: Hull, x: number, y: number, hdg: number, v: number, t: number, depth = 0): Motion {
  let heave = 0, pitch = 0, roll = 0; const sn = Math.sin(hdg), cs = Math.cos(hdg), wp = 6.2832 / (2.5 * Math.sqrt(c.T)), wr = 6.2832 / (2.9 * Math.sqrt(c.B));
  for (const q of s.trains) {
    const f = q.k * Math.cos(q.dir - hdg), p = -q.k * Math.sin(q.dir - hdg), we = q.w - f * v, up = Math.sign(we) || 1, u = f * c.L * 0.45, b = p * c.B * 0.45, a = q.a * Math.exp(-q.k * (depth + c.T * 0.4)), P = phase(q, x, y, t);
    const [mp, lp] = answer(Math.abs(we) / wp, 0.42), [mr, lr] = answer(Math.abs(we) / wr, 0.14), wide = sinc(b);
    heave += a * mp * sinc(u) * wide * Math.cos(P + up * lp); pitch -= a * mp * f * lever(u) * wide * Math.sin(P + up * lp); roll += a * mr * p * sinc(u) * lever(b) * Math.sin(P + up * lr);
  }
  pitch = clamp(pitch, -0.3, 0.3); roll = clamp(roll, -0.7, 0.7);
  // At speed she also pushes up a wave of her own round the stem.
  const at = c.L * 0.46, bow = depth > 2 ? 0 : surface(s, x + sn * at, y + cs * at, t) * 1.1 + 0.05 * v * v / 9.81 * smooth(0, 6, v) - heave - pitch * at;
  return { heave, pitch, roll, bow };
}

/** Water at the bow, followed from one moment to the next. */
export class BowSea {
  /** water over the stem, m */ level = 0; /** how far aft its front has run, m */ run = 0; /** how far aft the last of it is, once the bow has shaken clear, m */ tail = 0; /** seas shipped so far */ shipped = 0; private last = 0; private armed = true;
  /** `up` is the sea at the stem, `free` the height of the deck there. Gives the strength of the spray thrown up now: mostly 0, up to 1 for a slap, and up to 1.8 when she drives her bow under. */
  step(dt: number, up: number, free: number, v: number, L: number) {
    if (dt <= 0) return 0; const rate = clamp((up - this.last) / dt, -12, 12), at = clamp(free * 0.45, 0.5, 4.2); this.last = up; let spray = 0;
    if (up < at * 0.5) this.armed = true; else if (this.armed && up > at && rate > 0.4) { this.armed = false; spray = clamp((rate * 0.55 + (up - at) * 0.3) * (0.25 + Math.max(0, v) / 11) * 0.6, 0, 1); }
    if (up > free) { if (this.level < 0.12) { this.run = 0; this.shipped++; spray = clamp(0.9 + (up - free) * 0.3 + Math.max(0, v) * 0.03 + rate * 0.05, 1, 1.8); } this.tail = 0; this.level = Math.max(this.level, Math.min(3.2, up - free + 0.25)); }
    else { this.level *= Math.exp(-dt / 4); this.tail += dt * (2 + Math.max(0, v) * 0.25); if (this.tail > this.run * 1.2) this.level = 0; }
    if (this.level > 0.02) this.run = Math.min(L * Math.min(0.5, 0.12 + this.level * 0.15), this.run + dt * (5 + Math.max(0, v) * 0.6)); else this.level = this.run = this.tail = 0;
    return spray;
  }
}
/** Wind felt aboard, m/s along the bow and out to port: the true wind and the ship's own way together. */
export function felt(windMs: number, dir: number, hdg: number, v: number): [number, number] { return [windMs * Math.cos(dir - hdg) - v, -windMs * Math.sin(dir - hdg)]; }
