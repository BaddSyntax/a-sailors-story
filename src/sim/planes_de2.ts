import { asw, cap, fleet, scout, strike } from './planes_kit.ts';

/** German aircraft added in the second round. */
export const GERMAN_MORE_AIR = fleet({
  he60: { name: 'He 60C', nation: 'Germany', year: 1935, kind: 'prop', job: 'Reconnaissance floatplane', crew: 2, size: [11.5, 13.5], perf: [90, 123, 4, 5000, 4.4], body: [0.34, 0.95, 9], guns: [0.003, 0.1], float: true, gas: 300, blurb: 'The catapult scout of the pocket battleships and light cruisers before the Ar 196. Afterwards it watched the coasts of the Baltic, the Aegean and the Black Sea.', loads: [scout('Scout and spot')] },
  hs123: { name: 'Hs 123A-1', nation: 'Germany', year: 1936, kind: 'prop', job: 'Dive bomber and ground attack', crew: 1, size: [8.33, 10.5], perf: [110, 205, 15, 9000, 4.3], body: [0.38, 1.2, 6], guns: [0.012, 0.5], heavy: true, gas: 270, blurb: 'The last German biplane in front-line service. It could work from mud where nothing else moved, and the troops liked it so well that they asked for more in 1943.', loads: [strike('bomb', 'Four 50 kg bombs', 'sc50*4'), strike('big', 'SC 250 bomb', 'sc250')] },
  ar234: { name: 'Ar 234B-2 Blitz', nation: 'Germany', year: 1944, kind: 'jet', job: 'Jet bomber', crew: 1, size: [12.64, 14.41], perf: [290, 400, 13, 10000, 3.3], body: [0.13, 1.3, 9], heavy: true, gas: 3078, blurb: 'The first jet bomber. Reconnaissance flights over the Normandy beaches could not be caught, and in March 1945 it attacked the bridge at Remagen.', loads: [strike('bomb', 'Three SC 500 bombs', 'sc500*3'), strike('one', 'PC 1000 bomb', 'pc1000'), scout('Photo reconnaissance')] },
});
void asw; void cap;
