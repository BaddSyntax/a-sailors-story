import type { Fit } from './fits.ts';
export const FITS_US: Record<string, Fit> = {
  a10: { guns: [{ name: 'GAU-8 30 mm, seven barrels', n: 1, x: 0.6, y: 0, z: -0.45, aim: 'fwd' }] },
  f14: { guns: [{ name: 'M61 20 mm, six barrels', n: 1, x: 2.6, y: -0.55, z: -0.15, aim: 'fwd' }], tanks: [[1.6, 1011]] },
  xb70: { bays: [{ x0: 31, x1: 40, w: 1.2 }] },
  b17: { guns: [{ name: '12.7 mm Browning', n: 2, x: 1.2, y: 0, z: -0.75, aim: 'turret', def: true }, { name: '12.7 mm Browning', n: 2, x: 21.9, y: 0, z: 0.4, aim: 'aft', def: true }], bays: [{ x0: 7.4, x1: 10.4, w: 0.8 }] },
  b2: { bays: [{ x0: 6.5, x1: 13, w: 2.4, n: 2, rotary: true }] },
};
