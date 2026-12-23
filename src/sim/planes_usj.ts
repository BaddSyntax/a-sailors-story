import { cap, fleet, strike } from './planes_kit.ts';

/** American aircraft from 1950. */
export const US_JET_AIR = fleet({
  f4: { name: 'F-4J Phantom II', nation: 'USA', year: 1966, kind: 'jet', job: 'Fleet defense fighter', crew: 2, size: [17.77, 11.71], perf: [500, 1230, 200, 16600, 2], body: [0.17, 1.6, 15], radar: 90, gas: 5500, blurb: 'Two engines, two men, eight missiles and no gun. The Phantom was the fleet\'s fighter from 1961 until the Tomcat replaced it.', loads: [cap('aim7*4 aim9*4', 'Patrol, 4 Sparrow, 4 Sidewinder'), strike('bomb', '6 × Mk 83', 'mk83*6 aim7*2')] },
});
