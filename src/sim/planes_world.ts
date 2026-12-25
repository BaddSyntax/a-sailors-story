import { fleet, strike } from './planes_kit.ts';

/** More versions of aircraft made outside the United States, where the shape or the weapons differ. Models are in src/render/craft_world.ts, those of the first set in planes_big.ts. */
export const TUPOLEV_AIR = fleet({
  tu22m0: { name: 'Tu-22M0 Backfire-A', nation: 'USSR', year: 1969, kind: 'jet', job: 'Trials bomber', crew: 4, size: [41.5, 31.6], perf: [470, 825, 60, 13000, 5], body: [0.12, 2.5, 40], radar: 200, gas: 50000, heavy: true, blurb: 'First swing-wing Tupolev, still with the main wheels folding into pods behind the wing. Nine were built and used to train crews.', loads: [strike('bomb', '12 × FAB-500', 'fab500*12')] },
  tu22m2: { name: 'Tu-22M2 Backfire-B', nation: 'USSR', year: 1976, kind: 'jet', job: 'Naval missile bomber', crew: 4, size: [42.5, 34.3], perf: [480, 970, 65, 12600, 5.5], body: [0.12, 2.6, 40], radar: 250, guns: [0.012, 0.8], gas: 50000, heavy: true, blurb: 'The first Backfire built in number, with upright intakes like a Phantom\'s and two guns in the tail. The refuelling probe was taken off under the arms talks of 1979.', loads: [strike('ssm', '1 × Kh-22 anti-ship missile', 'kh22'), strike('two', '2 × Kh-22 anti-ship missiles', 'kh22*2'), strike('bomb', '24 × FAB-500', 'fab500*24')] },
  tu22m3m: { name: 'Tu-22M3M Backfire-C', nation: 'USSR', year: 2018, kind: 'jet', job: 'Naval missile bomber', crew: 4, size: [42.5, 34.3], perf: [480, 1080, 75, 13300, 5.8], body: [0.12, 2.6, 40], radar: 300, guns: [0.01, 0.8], gas: 53550, heavy: true, blurb: 'Rebuilt M3 with engines and electronics shared with the new Tu-160. It first flew in December 2018 and few have been converted.', loads: [strike('ssm', '2 × Kh-22 anti-ship missiles', 'kh22*2'), strike('three', '3 × Kh-22 anti-ship missiles', 'kh22*3'), strike('bomb', '24 × FAB-500', 'fab500*24')] },
});
export const WORLD_AIR = fleet({
});
