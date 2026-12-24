import { cap } from './craft_su.ts';
import type { Craft } from './airframe.ts';

type St = NonNullable<Craft['body']>[number];

/** Canopy stations [x, half width, top, sill, squareness?] with the front edge of the windscreen let down into the skin, so that no slot shows at its foot. */
export function glass(st: number[][]): St[] {
  const [x, w, top] = st[0];
  return cap([[x - 0.05, w * 0.7, top - 0.07, top - 0.12, 2.2], ...st] as Parameters<typeof cap>[0]);
}
