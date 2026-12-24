import { asw, cap, fleet, scout, strike } from './planes_kit.ts';

/** Italian, Balkan and Argentine aircraft added in the second round. */
export const ITALY_MORE_AIR = fleet({
  cr32: { name: 'CR.32', nation: 'Italy', year: 1934, kind: 'prop', job: 'Fighter', crew: 1, size: [7.47, 9.5], perf: [150, 191, 9, 7696, 2.8], body: [0.42, 0.9, 5], guns: [0.02, 0.4], heavy: true, gas: 260, blurb: 'Nimble biplane with a water-cooled engine and W-shaped struts that needed no wires. It was the main Italian fighter in Spain and still guarded the Aegean and East Africa in 1940.', loads: [cap(), strike('bomb', 'Two 50 kg bombs', 'sc50*2')] },
  pucara: { name: 'IA-58A Pucará', nation: 'Argentina', year: 1976, kind: 'prop', job: 'Light attack aircraft', crew: 2, size: [14.25, 14.5], perf: [230, 290, 18, 10000, 2.5], body: [0.28, 1.6, 12], guns: [0.012, 1.4], heavy: true, gas: 1035, blurb: 'Twin-turboprop attack aircraft made in Argentina for rough strips. It flew from Goose Green and Pebble Island in 1982, and one shot down a Royal Marines Scout helicopter.', loads: [strike('bomb', 'Three 500 lb bombs', 'mk82*3'), strike('rocket', 'Rocket pods', 'ffar*4'), scout()] },
});
void asw;
