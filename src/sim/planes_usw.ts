import { fleet, scout, strike } from './planes_kit.ts';

/** American aircraft of the Second World War. */
export const US_WW2_AIR = fleet({
  b17: { name: 'B-17G Flying Fortress', nation: 'USA', year: 1943, kind: 'prop', job: 'Heavy bomber', crew: 10, size: [22.66, 31.63], perf: [158, 250, 4, 10850, 10], body: [0.12, 2.8, 45], guns: [0.016, 0.4], heavy: true, gas: 6900, blurb: 'Thirteen guns and a name for bringing its crews home. Early models tried to stop the Japanese at Midway and in the Solomons, bombing ships from high up and hitting very few.', loads: [strike('bomb', '8 × 1,000 lb bombs', 'gp1000*8'), scout()] },
});
