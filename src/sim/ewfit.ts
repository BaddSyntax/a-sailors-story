import type { ShipClass } from './shipdef.ts';
import { WEAPONS } from './weapons.ts';
import { clamp, lerp } from './math.ts';

/* Jammers and chaff for ships of the missile age whose own entry says nothing about them. By 1970 every navy that expected missiles carried
   something against them; how good it was followed the date, the size of the ship and the purse. Fitted to the ships that were set by hand. */
const BASE: [number, number][] = [[1968, 0.2], [1975, 0.3], [1985, 0.4], [1995, 0.45], [2010, 0.52], [2022, 0.58]];
const PLAIN = /North Korea|Argentina|Iran|Pakistan|Nigeria|Thailand|Indonesia|Bangladesh|Venezuela|Colombia|Brazil|Peru|Chile|Egypt|Syria|Libya|Iraq|Malaysia|Bahrain|Kuwait|UAE|Oman/;
export function ewFit(c: ShipClass): Pick<ShipClass, 'ecm' | 'chaff' | 'defense'> | null {
  if (c.year < 1968 || c.maxDepth || c.type === 'SS' || c.type === 'AK' || c.type === 'PT' || c.ecm !== undefined) return null;
  const msl = c.mounts.flatMap((m) => { const w = WEAPONS[m.w]; return w.kind === 'msl' ? [w] : []; }); if ((c.type === 'PG' || c.type === 'CL') && !msl.length) return null; // patrol ships and old gun cruisers: none
  let i = 0; while (i < BASE.length - 2 && c.year > BASE[i + 1][0]) i++; const [y0, a] = BASE[i], [y1, b] = BASE[i + 1];
  const ecm = lerp(a, b, clamp((c.year - y0) / (y1 - y0), 0, 1)) * (c.type === 'PG' ? 0.85 : 1) * (PLAIN.test(c.nation) ? 0.7 : 1);
  const chaff = c.year < 1975 ? 12 : c.std < 900 ? 16 : c.std < 5000 ? 24 : c.std < 20000 ? 36 : 48;
  const sam = msl.filter((w) => w.role === 'sam'), best = Math.max(0, ...sam.map((w) => w.channels)), ciws = c.mounts.filter((m) => { const w = WEAPONS[m.w]; return w.kind === 'gun' && /phalanx|goalkeeper|ciws|ak.?630|dardo|730|1130|kashtan|kortik/i.test(w.name); }).length;
  return { ecm: Math.round(ecm * 100) / 100, chaff, defense: c.defense ?? Math.round((best * 0.5 + Math.min(ciws, 4) * 0.5 + (sam.length > 1 ? 0.5 : 0)) * 10) / 10 };
}
