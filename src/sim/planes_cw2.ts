import { asw, cap, fleet, load, scout, strike, tanker } from './planes_kit.ts';

/** British and Commonwealth aircraft added in the second round. */
const lift = (label = 'Transport run') => load('scout', label, 'scout'), watch = (label = 'Radar patrol') => load('aew', label, 'scout');
export const COMMON_AIR = fleet({
  vampire: { name: 'Vampire FB.5', nation: 'Britain', year: 1948, kind: 'jet', job: 'Fighter-bomber', crew: 1, size: [9.37, 11.58], perf: [300, 460, 20.6, 13045, 1.5], body: [0.24, 1, 4], guns: [0.075, 1.3], heavy: true, gas: 1215, blurb: 'Twin booms kept the jet pipe short, since the first engines had no thrust to waste. A Vampire was the first pure jet to land on a carrier, HMS Ocean, in December 1945.', loads: [cap(), strike('rocket', '8 × 60 lb rockets', 'rp3*8'), strike('bomb', '2 × 500 lb bombs', 'uk500*2')] },
});
void asw; void lift; void watch; void scout; void tanker;
