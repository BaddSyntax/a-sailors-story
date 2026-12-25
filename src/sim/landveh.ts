import type { CraftRow } from './landing.ts';
import type { Vehicle } from './vehicles.ts';
import { BOOK_ARMS } from './landveh_arms.ts';
import { BOOK_TANKS } from './landveh_tanks.ts';
import { BOOK_CARS } from './landveh_cars.ts';
import { BOOK_GUNS } from './landveh_guns.ts';

/* Tanks, trucks, launchers and guns of the armies and coast defences, from one line each:
   id|name|nation|year|length of hull|length with gun or load|width|height|tons|crew|km/h|range km|troops|weapons|text
   A line that starts with # gives the type of all that follow, and what they are for. Metres. Speed of one that swims: road/water@draft. */
const book = `${BOOK_TANKS}\n${BOOK_CARS}\n${BOOK_ARMS}\n${BOOK_GUNS}`;

/** What can be measured on the model. */
export interface Size { len: number; long: number; beam: number; h: number }
export const LAND_SIZE: Record<string, Size> = {};
export const LAND_ROWS: CraftRow[] = [];
export const LAND_VEH: Record<string, Vehicle> = {};
let type = '', job = '';
for (const line of book.split('\n')) {
  if (!line.trim()) continue; if (line[0] === '#') { [type, job] = line.slice(1).split('|').map((q) => q.trim()); continue; }
  const [id, name, nation, year, len, long, beam, h, tons, crew, road, km, troops, arms, blurb, own] = line.split('|').map((q) => q.trim()), [kmh, wet] = road.split('/'), [sea, low] = (wet ?? '').split('@').map(Number);
  LAND_SIZE[id] = { len: +len, long: +long || +len, beam: +beam, h: +h };
  // The figures it moves by: in the water for one that swims, on the road for the others, which never enter it.
  LAND_ROWS.push([id, name, +len, +beam, (wet ? sea : +kmh) / 1.852, +troops, Math.round(30 + +tons * 4), wet ? Math.min(+km, 100) : +km, wet ? 80 : 0, 35, 0.3, wet ? { swims: true, low } : { land: true }]);
  LAND_VEH[id] = { nation, year: +year, type, job: own || job, blurb, tons: +tons, crew: +crew, road: +kmh, reach: +km, high: +h, ...(+long > +len ? { long: +long } : {}), ...(arms ? { arms } : {}) };
}
