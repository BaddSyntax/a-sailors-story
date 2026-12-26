import type { Contact, Ship, World } from './world.ts';
import type { ShipClass } from './shipdef.ts';
import { DT } from './world.ts';
import { clamp, KTS } from './math.ts';

/* What a submarine has to watch: the noise of her propeller, her air, and the snorkel that lets her run her diesels under water. */

/** Periscope depth, m. */
export const PERISCOPE = 12;
/** Depth at which she can still see and breathe: periscope depth for a boat, and only the island above water for a big ship that dives. */
export const awash = (c: ShipClass) => c.semi ?? PERISCOPE;
/** The depth a first order to dive takes her to: out of sight from the surface, and clear of the bottom. 0 where there is not water enough. */
export function firstDive(c: ShipClass, bottom: number) { const max = Math.min(c.maxDepth ?? 0, room(c, bottom)), want = c.type === 'SS' ? Math.min((c.maxDepth ?? 0) * 0.6, c.year > 1950 ? 70 : 40) : c.top + 5, deep = Math.min(max, Math.ceil(want / 10) * 10); return deep < (c.semi ? awash(c) + 5 : c.T) ? 0 : deep; }
/** How far down she may go over a bottom this deep: a big ship reaches a long way below her own waterline. */
export const room = (c: ShipClass, bottom: number) => Math.max(0, bottom - (c.semi ? c.T + 5 : 8));
export const nuclear = (c: ShipClass) => !!c.maxDepth && (c.battery ?? 0) >= 1e9;
/** Boats with a snorkel: German ones from 1944, most others from the late forties. */
export const hasSnort = (c: ShipClass) => !!c.maxDepth && !nuclear(c) && c.year >= (c.nation === 'Germany' ? 1944 : 1947);
/** Snorkel up and the diesels running. */
export const snorting = (s: Ship) => s.snort && s.depth > 3 && s.depth < 14.5 && !s.sunk && !s.out && s.fuel > 0;

/** Speed in knots at which the propeller begins to cavitate: bubbles form and collapse with a roar. Water pressure holds it off, so a deep boat may go faster. */
export function cavSpeed(s: Ship) { const n = s.cls.noise, k = n === undefined ? (s.cls.year < 1920 ? 4.5 : s.cls.year < 1945 ? 5 : 6) : n < 0.1 ? 10 : n < 0.5 ? 8 : 6.5; return k * Math.sqrt((10.3 + s.depth) / (10.3 + PERISCOPE)); }
export const cavitating = (s: Ship) => !!s.cls.maxDepth && s.depth > 3 && s.spd / KTS > cavSpeed(s);
/** How thick the bubbles behind the screws are, 0 to 1. Surface ships cavitate too, from about three fifths of full speed. */
export function bubbles(s: Ship) {
  const v = Math.abs(s.spd) / KTS; if (s.sunk || s.out) return 0; if (s.cls.maxDepth && s.depth > 3) return cavitating(s) ? clamp(0.3 + (v / cavSpeed(s) - 1) * 1.2, 0.3, 1) : 0;
  const from = Math.max(11, s.cls.speed * 0.6); return v < from ? 0 : clamp(0.25 + (v - from) / Math.max(4, s.cls.speed * 0.5), 0.25, 1);
}
/** Torpedoes run by a battery leave no trail; those that burn fuel leave a thin line of bubbles, or a plain wake. */
const BATTERY = new Set('g7e4 g7e1 lut21 t5 fido ut40air at1 ru533t2 ru533t4 ru533t5 ruset65 ru400t set53 at2 test71 tigerfish stingray stingrayair mk37t mk44 dm1 dm2 sut dm2a4 e14 l4 l5 f17 a184 tp42 yu4 yu7 mu90'.split(' '));
export const trail = (w: { id: string; wake?: boolean }) => (w.wake ? 2 : BATTERY.has(w.id) ? 0 : 1);
/** How much louder the propeller is for it. */
export const cavNoise = (s: Ship) => (cavitating(s) ? 1.25 + clamp((s.spd / KTS / cavSpeed(s) - 1) * 4, 0, 1.5) : 1);
/** The boat's own noise in a word. */
export function noiseWord(s: Ship) { const v = s.spd / KTS; return snorting(s) ? 'diesels running' : cavitating(s) ? 'CAVITATING' : v < 4.5 ? 'silent' : v < cavSpeed(s) * 0.7 ? 'quiet' : 'moderate'; }

/** Hours the air lasts with the hatches shut. */
export const airHours = (c: ShipClass) => (nuclear(c) ? Infinity : c.year < 1920 ? 20 : c.year < 1950 ? 36 : 96);
export const airLeft = (s: Ship) => s.breath * airHours(s.cls);

/** Every step, once her depth is settled: battery, diesels and air. */
export function subStep(w: World, s: Ship) {
  const c = s.cls, up = s.depth <= 3, run = snorting(s), was = s.breath;
  if (up) s.energy = Math.min(1, s.energy + DT / 14400);
  // The diesels turn the screws and charge as well; the faster she goes the less is left for the battery.
  else if (run) s.energy = Math.min(1, s.energy + (DT / 21600) * clamp(1.4 - s.spd / KTS / 8, 0, 1));
  else { const f = s.spd / (c.subSpeed! * KTS); s.energy = Math.max(0, s.energy - (Math.abs(s.spd) * DT / c.battery!) * (0.6 + 9 * Math.abs(f * f * f))); }
  if (nuclear(c)) return; s.breath = clamp(s.breath + (up || run ? DT / 600 : -DT / (airHours(c) * 3600)), 0, 1);
  if (!s.ai) for (const q of [0.25, 0.1, 0]) if (s.breath <= q && was > q) w.msg(s.side, q ? `${s.name}: air for ${Math.round(q * airHours(c))} more hours` : `${s.name}: the air is foul. Surface or snorkel`, q > 0.2 ? 1 : 2);
}
/** Limit on speed, kts: the snorkel mast shakes itself to pieces at speed, and a crew short of air cannot work the boat. */
export const subLimit = (s: Ship) => (snorting(s) ? 8 : s.breath <= 0 && s.depth > 3 ? (s.cls.subSpeed ?? 8) / 2 : 99);

/** A computer captain with a flat battery and nobody near puts the snorkel up. */
export function aiSnort(w: World, s: Ship, t: Contact | null) {
  if (!hasSnort(s.cls)) return false; const near = t && Math.hypot(t.x - s.x, t.y - s.y) < 20000;
  s.snort = !near && !w.torps.some((q) => w.ships[q.from].side !== s.side && Math.hypot(q.x - s.x, q.y - s.y) < 6000) && s.energy < (s.snort ? 0.7 : 0.2); if (s.snort) s.orderDepth = PERISCOPE; return s.snort;
}
