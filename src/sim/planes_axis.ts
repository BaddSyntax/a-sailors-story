import { cap, fleet, scout, strike } from './planes_kit.ts';

/** German aircraft of the Second World War. */
export const AXIS_AIR = fleet({
  bf109: { name: 'Bf 109 G-6', nation: 'Germany', year: 1943, kind: 'prop', job: 'Fighter', crew: 1, size: [8.95, 9.92], perf: [280, 340, 18, 11500, 1.5], body: [0.38, 0.95, 4], guns: [0.045, 0.9], gas: 290, blurb: 'The most-built fighter of the war. Quick and small, but too short-legged to stay long over the sea.', loads: [cap(), strike('bomb', 'SC 250 bomb', 'sc250')] },
});
void scout;
