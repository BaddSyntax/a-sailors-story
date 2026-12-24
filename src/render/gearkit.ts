import { Geo, K, shade } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { Paint } from './mounts.ts';
import type { GearMaker, GearModel } from './gearparts.ts';
import { US } from './gear_us.ts';
import { USSR } from './gear_ussr.ts';
import { EU } from './gear_eu.ts';
import { AXIS } from './gear_axis.ts';
import { PLAN_GEAR } from './gear_plan.ts';
import { GEARS } from '../sim/gear.ts';

/** One radar, director or other fitting. The origin is where it stands on the ship; it faces +x.
 *  `top` turns about the vertical through (0, 0, tz); `base` stays put. */
export type { GearMaker, GearModel } from './gearparts.ts';
export const MAKERS: Record<string, GearMaker> = { ...US, ...USSR, ...EU, ...AXIS, ...PLAN_GEAR };
const cache = new Map<string, GearModel>();
export function gearModel(id: string, paint: string): GearModel {
  const key = id + '/' + paint; let m = cache.get(key); if (m) return m; const d = GEARS[id]; if (!d) throw new Error('unknown gear ' + id);
  const p = PAINT[paint] ?? PAINT.USA; m = MAKERS[id]?.(p) ?? stand(p, d.w, d.h, d.move !== 'fixed'); cache.set(key, m); return m;
}
/** Plain stand-in of the right size, for anything without its own model yet. */
function stand(p: Paint, w: number, h: number, turns: boolean): GearModel {
  const base = new Geo(), t = new Geo(), tz = turns ? 0.6 : 0; if (turns) base.cyl(0, 0, 0, tz, 0.35, 0.3, p.steel, p.roof); t.box(0, 0, 0, Math.min(0.6, w * 0.3), w, h, shade(p.steel, 0.8), p.roof, K.GRATE);
  if (!turns) { base.add(t); return { base, top: null, tz: 0 }; } return { base, top: t, tz };
}
