import { cap, fleet, strike } from './planes_kit.ts';

/** Soviet aircraft added in the fourth round. */
export const EAST_THIRD_AIR = fleet({
  i153: { name: 'I-153 Chaika', nation: 'USSR', year: 1939, kind: 'prop', job: 'Fighter', crew: 1, size: [6.17, 10], perf: [160, 240, 15, 10700, 2.5], body: [0.5, 0.8, 4], guns: [0.024, 0.4], gas: 210, blurb: 'Biplane with a gull upper wing and wheels that fold away. Baltic and Black Sea Fleet regiments sent it against minesweepers and landing barges with rockets under the wings.', loads: [strike('rocket', '8 × 82 mm rockets', 'rs82*8'), cap()] },
  mig3: { name: 'MiG-3', nation: 'USSR', year: 1941, kind: 'prop', job: 'Fighter', crew: 1, size: [8.25, 10.2], perf: [190, 345, 13, 12000, 2.1], body: [0.34, 0.9, 4], guns: [0.02, 0.4], gas: 463, blurb: 'Fast high up and heavy low down, where most of the fighting was. The Black Sea Fleet used it over Sevastopol and Odessa in 1941.', loads: [cap(), strike('bomb', 'Two FAB-100 bombs', 'fab100*2')] },
});
