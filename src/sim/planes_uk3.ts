import { cap, fleet, strike } from './planes_kit.ts';

/** British aircraft added in the fourth round. */
export const UK_THIRD_AIR = fleet({
  seafire17: { name: 'Seafire F.XVII', nation: 'Britain', year: 1945, kind: 'prop', job: 'Fighter', crew: 1, size: [9.82, 11.23], perf: [229, 336, 21.6, 10760, 2], body: [0.4, 1, 4], guns: [0.054, 1], gas: 312, blurb: 'Griffon engine, bubble hood and a hook in the tail. It came too late for the war, and reserve squadrons kept it until 1954.', loads: [cap(), strike('bomb', '500 lb bomb', 'uk500')] },
  seafire47: { name: 'Seafire FR.47', nation: 'Britain', year: 1948, kind: 'prop', job: 'Fighter-bomber', crew: 1, size: [10.46, 11.25], perf: [240, 393, 24.4, 13135, 1.9], body: [0.39, 1.05, 4], guns: [0.062, 1.4], gas: 550, blurb: 'Last of the Spitfire line, with two propellers turning against each other. From HMS Triumph it struck at Korea in July 1950, until deck landings had buckled most of the airframes.', loads: [cap(), strike('rocket', '8 × 60 lb rockets', 'rp3*8'), strike('bomb', '500 lb and 2 × 250 lb bombs', 'uk500 uk250*2')] },
});
