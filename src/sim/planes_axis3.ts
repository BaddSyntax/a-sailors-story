import { cap, fleet, scout, strike } from './planes_kit.ts';

/** German, Japanese and Italian aircraft added in the fourth round. */
export const AXIS_THIRD_AIR = fleet({
  bf109t: { name: 'Bf 109 T-2', nation: 'Germany', year: 1941, kind: 'prop', job: 'Fighter', crew: 1, size: [8.76, 11.08], perf: [200, 314, 14.5, 10500, 1.9], body: [0.39, 0.9, 4], guns: [0.034, 0.8], gas: 275, blurb: 'Built with longer wings for the carrier Graf Zeppelin, which was never finished. Without hook and catapult fittings the seventy built flew from short strips in Norway and at Heligoland.', loads: [cap(), strike('bomb', 'SC 250 bomb', 'sc250')] },
  n1k1j: { name: 'N1K1-J Shiden (George 11)', nation: 'Japan', year: 1944, kind: 'prop', job: 'Fighter', crew: 1, size: [8.89, 12], perf: [202, 315, 13, 12500, 4.4], body: [0.38, 1.05, 4], guns: [0.05, 1.2], heavy: true, gas: 517, blurb: 'The Kyofu floatplane put on wheels. The wing stayed at the middle of the body, so the legs had to be long and often gave way. It fought over Leyte and Luzon.', loads: [cap(), strike('bomb', 'Two 60 kg bombs', 'jp60*2')] },
  d4y3: { name: 'D4Y3 Suisei (Judy 33)', nation: 'Japan', year: 1944, kind: 'prop', job: 'Dive bomber', crew: 2, size: [10.22, 11.5], perf: [180, 310, 14, 10500, 5], body: [0.3, 0.85, 6], guns: [0.006, 0.3], gas: 716, blurb: 'Suisei with a radial engine, because the liquid-cooled one was hard to keep running. Many were used up as suicide aircraft off the Philippines and Okinawa.', loads: [strike('ap', '500 kg AP bomb', 'jp500'), strike('gp', '250 kg bomb', 'jp250'), scout()] },
});
