import { cap, fleet, strike } from './planes_kit.ts';

/** Soviet and Russian aircraft. */
export const SOVIET_AIR = fleet({
  mig21: { name: 'MiG-21bis Fishbed-N', nation: 'USSR', year: 1972, kind: 'jet', job: 'Fighter', crew: 1, size: [14.7, 7.15], perf: [470, 1200, 225, 17500, 1.3], body: [0.2, 1, 3], radar: 25, guns: [0.07, 0.9], gas: 2390, blurb: 'Small, fast and built by the thousand for half the world\'s air forces. Its radar and fuel both run out early.', loads: [cap('r60*4', 'Patrol, 4 R-60'), strike('bomb', '2 × FAB-500', 'fab500*2')] },
  mi24: { name: 'Mi-24D Hind-D', nation: 'USSR', year: 1973, kind: 'helo', job: 'Attack helicopter', crew: 3, size: [17.5, 17.3], perf: [140, 180, 12, 4500, 2.7], body: [0.35, 2, 15], guns: [0, 1.2], gas: 1700, blurb: 'Armoured gunship that can also carry eight soldiers. Its stub wings take rocket pods and anti-tank missiles.', loads: [strike('rocket', 'Rockets, 4 pods of S-5', 's5*32')] },
});
