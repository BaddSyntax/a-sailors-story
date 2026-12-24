import type { Contact, Ship, World } from './world.ts';
import type { ShipClass } from './shipdef.ts';
import { DT } from './world.ts';
import { clamp, KTS } from './math.ts';

/* What a submarine has to watch: the noise of her propeller, her air, and the snorkel that lets her run her diesels under water. */

/** Periscope depth, m. */
export const PERISCOPE = 12;
export const nuclear = (c: ShipClass) => !!c.maxDepth && (c.battery ?? 0) >= 1e9;
/** Boats with a snorkel: German ones from 1944, most others from the late forties. */
export const hasSnort = (c: ShipClass) => !!c.maxDepth && !nuclear(c) && c.year >= (c.nation === 'Germany' ? 1944 : 1947);
/** Snorkel up and the diesels running. */
export const snorting = (s: Ship) => s.snort && s.depth > 3 && s.depth < 14.5 && !s.sunk && !s.out && s.fuel > 0;

/** Speed in knots at which the propeller begins to cavitate: bubbles form and collapse with a roar. Water pressure holds it off, so a deep boat may go faster. */
export function cavSpeed(s: Ship) { const n = s.cls.noise, k = n === undefined ? (s.cls.year < 1920 ? 4.5 : s.cls.year < 1945 ? 5 : 6) : n < 0.1 ? 10 : n < 0.5 ? 8 : 6.5; return k * Math.sqrt((10.3 + s.depth) / (10.3 + PERISCOPE)); }
export const cavitating = (s: Ship) => !!s.cls.maxDepth && s.depth > 3 && s.spd / KTS > cavSpeed(s);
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
