import { cls, pair } from './shipdef.ts';
import { form } from './shape.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
/** Port and starboard mounts that belong to one battery. */
const two = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string) => pair(w, x, y, z, face, arc, b).map((m) => ({ ...m, b }));

const nimitzHull = [[0, 0.72, 0.3, 11], [0.02, 0.8, 0.45, 11], [0.08, 0.92, 0.72, 11], [0.18, 1, 0.93, 11], [0.3, 1, 1, 11], [0.6, 1, 1, 11], [0.72, 0.96, 0.86, 11.4], [0.82, 0.8, 0.58, 12.6], [0.9, 0.62, 0.3, 14.4], [0.96, 0.46, 0.1, 16], [0.99, 0.3, 0.02, 17], [1, 0.05, 0, 17.4]];
const lbHull = form({ bow: 0.42, run: 0.24, stern: 0.6, swl: 0.4, z: [6.9, 6.6, 9.2], full: 2, flare: 0.6 });
const sprHull = [[0, 0.74, 0.62, 4.4], [0.02, 0.78, 0.68, 4.4], [0.08, 0.88, 0.82, 4.4], [0.142, 0.94, 0.9, 4.4], [0.146, 0.95, 0.91, 7.2], [0.28, 1, 0.99, 7.2], [0.5, 1, 1, 7.2], [0.62, 0.98, 0.93, 7.2], [0.72, 0.9, 0.74, 7.5], [0.81, 0.74, 0.5, 8.1], [0.89, 0.52, 0.27, 8.8], [0.95, 0.29, 0.1, 9.4], [0.985, 0.11, 0.02, 9.8], [1, 0.015, 0, 9.9]];
const phmHull = [[0, 0.84, 0.72, 2.3], [0.08, 0.92, 0.8, 2.3], [0.3, 1, 0.86, 2.45], [0.5, 1, 0.82, 2.65], [0.65, 0.94, 0.66, 2.9], [0.78, 0.76, 0.42, 3.2], [0.88, 0.5, 0.2, 3.5], [0.95, 0.26, 0.06, 3.7], [1, 0.03, 0, 3.8]];
const kirovHull = [[0, 0.85, 0.5, 7.1], [0.01, 0.93, 0.58, 7.1], [0.04, 0.965, 0.7, 7.1], [0.1, 0.98, 0.83, 7.1], [0.142, 0.99, 0.88, 7.1], [0.16, 1, 0.9, 9.5], [0.3, 1, 0.98, 9.5], [0.45, 1, 1, 9.5], [0.6, 1, 0.94, 9.5], [0.65, 0.99, 0.88, 9.5], [0.7, 0.965, 0.79, 9.7], [0.75, 0.92, 0.68, 10.1], [0.8, 0.85, 0.55, 10.7], [0.85, 0.75, 0.4, 11.6], [0.9, 0.61, 0.25, 12.8], [0.94, 0.45, 0.13, 13.9], [0.97, 0.28, 0.055, 14.8], [0.985, 0.17, 0.02, 15.2], [1, 0.02, 0, 15.6]];
const sovHull = [[0, 0.95, 0.6, 3.9], [0.015, 0.985, 0.68, 3.9], [0.06, 1, 0.8, 3.9], [0.15, 1, 0.92, 3.9], [0.3, 1, 1, 3.9], [0.5, 1, 0.99, 4], [0.58, 1, 0.94, 4.5], [0.64, 1, 0.87, 5.4], [0.69, 0.985, 0.79, 6.2], [0.74, 0.94, 0.68, 6.7], [0.79, 0.87, 0.55, 7.1], [0.84, 0.75, 0.41, 7.5], [0.89, 0.58, 0.26, 7.9], [0.935, 0.39, 0.13, 8.3], [0.97, 0.21, 0.045, 8.6], [0.99, 0.09, 0.01, 8.8], [1, 0.02, 0, 8.9]];
const udaHull = [[0, 0.72, 0.56, 5.8], [0.02, 0.77, 0.64, 5.8], [0.08, 0.87, 0.8, 5.8], [0.2, 0.98, 0.94, 5.8], [0.35, 1, 1, 5.8], [0.5, 1, 0.97, 6], [0.62, 0.97, 0.87, 6.7], [0.72, 0.89, 0.68, 7.3], [0.81, 0.74, 0.45, 7.9], [0.89, 0.53, 0.24, 8.4], [0.95, 0.31, 0.09, 8.7], [0.985, 0.12, 0.02, 8.9], [1, 0.015, 0, 9]];
const nanHull = [[0, 0.73, 0.62, 2.75], [0.15, 0.84, 0.8, 2.75], [0.28, 0.9, 0.88, 2.75], [0.45, 0.92, 0.9, 2.8], [0.505, 1, 0.88, 2.85], [0.655, 1, 0.76, 3.15], [0.73, 0.86, 0.6, 3.4], [0.8, 0.74, 0.44, 3.65], [0.86, 0.59, 0.28, 3.85], [0.92, 0.4, 0.13, 4.05], [0.96, 0.24, 0.05, 4.15], [0.985, 0.12, 0.015, 4.25], [1, 0.02, 0, 4.3]];

/** A submarine as a body of revolution: radius along the hull, axis depth, and how much of the crown is flat casing. */
export function subHull(L: number, B: number, axis: number, r: (t: number) => number, flat = 0.16): number[][] {
  const o: number[][] = []; for (let i = 0; i <= 20; i++) { const t = i / 20, R = Math.max(0.05, r(t) * B / 2), z = R - axis, wl = z > 0 ? Math.sqrt(Math.max(0, R * R - axis * axis)) : 0.02; o.push([t, z > 0 ? Math.max(0.02, Math.min(flat, (R / (B / 2)) * flat)) : 0.01, Math.max(0.01, wl / (B / 2)), Math.max(0.02, z)]); } return o;
}
const round = (nose: number, tail: number) => (t: number) => { const x = 1 - t; return x < nose ? Math.pow(1 - Math.pow(1 - x / nose, 2.2), 0.5) : t < tail ? Math.pow(Math.sin((t / tail) * Math.PI / 2), 0.85) * 0.98 + 0.02 : 1; };
export const SUBS: Record<string, { axis: number; /** depth of the screw, where it is not on the axis */ tail?: number; r: (t: number) => number }> = { losangeles: { axis: 2.75, r: round(0.07, 0.3) }, charlie: { axis: 1.55, r: round(0.11, 0.42) }, alfa: { axis: 2.1, r: round(0.2, 0.42) }, trafalgar: { axis: 2.75, r: round(0.12, 0.38) }, victor3: { axis: 1.6, r: round(0.12, 0.46) }, akula: { axis: 3, r: round(0.13, 0.42) }, kilo: { axis: 1.5, tail: 2.85, r: round(0.11, 0.4) }, oscar2: { axis: 3, r: round(0.12, 0.36) }, virginia: { axis: 2.9, r: round(0.08, 0.3) }, astute: { axis: 3, tail: 3.6, r: round(0.16, 0.42) }, type212: { axis: 1.7, r: round(0.16, 0.42) }, severodvinsk: { axis: 2.8, r: round(0.13, 0.38) } };
export const sh = (id: string, L: number, B: number, flat?: number) => subHull(L, B, SUBS[id].axis, SUBS[id].r, flat);

const US = { ciws: 'Phalanx', ssm: 'Harpoon', tlam: 'Tomahawk', tt: 'Mk 46 torpedoes', sam: 'Sea Sparrow', asroc: 'ASROC' };
const SU = { ciws: 'AK-630', rbu: 'RBU-6000', rbu1: 'RBU-1000', gun: '100 mm guns' };

/** Read off the drawing the 1984 refit is built from. */
const iowaHull = [[0, 0.002, 0, 6.5], [0.0007, 0.081, 0.041, 6.5], [0.0026, 0.158, 0.079, 6.5], [0.0058, 0.227, 0.114, 6.49], [0.006, 0.23, 0.115, 6.49], [0.01, 0.285, 0.142, 6.49], [0.0151, 0.328, 0.164, 6.48], [0.02, 0.352, 0.176, 6.48], [0.0207, 0.355, 0.177, 6.48], [0.0267, 0.364, 0.182, 6.47], [0.0333, 0.403, 0.222, 6.46], [0.045, 0.473, 0.293, 6.45], [0.0667, 0.582, 0.42, 6.42], [0.1, 0.709, 0.571, 6.37], [0.1333, 0.802, 0.689, 6.32], [0.1667, 0.868, 0.788, 6.28], [0.2, 0.918, 0.866, 6.24], [0.2333, 0.953, 0.922, 6.21], [0.2667, 0.978, 0.962, 6.2], [0.3, 0.99, 0.984, 6.2], [0.3333, 0.999, 0.997, 6.2], [0.3667, 1, 1, 6.2], [0.4, 1, 1, 6.2], [0.4333, 1, 1, 6.2], [0.4667, 1, 1, 6.2], [0.5, 0.991, 1, 6.2], [0.5333, 0.973, 0.975, 6.2], [0.5667, 0.944, 0.922, 6.2], [0.6, 0.899, 0.856, 6.22], [0.6333, 0.837, 0.768, 6.3], [0.6667, 0.766, 0.676, 6.42], [0.7, 0.688, 0.579, 6.59], [0.7333, 0.607, 0.484, 6.91], [0.7667, 0.528, 0.39, 7.32], [0.8, 0.451, 0.306, 7.75], [0.8333, 0.377, 0.231, 8.19], [0.8667, 0.309, 0.164, 8.67], [0.9, 0.257, 0.105, 9.19], [0.9333, 0.21, 0.055, 9.76], [0.955, 0.184, 0.028, 10.16], [0.9667, 0.173, 0.018, 10.38], [0.98, 0.162, 0.01, 10.63], [0.9844, 0.158, 0.008, 10.71], [0.9879, 0.154, 0.006, 10.78], [0.9912, 0.142, 0.004, 10.84], [0.994, 0.124, 0.003, 10.89], [0.9941, 0.123, 0.003, 10.89], [0.9966, 0.098, 0.001, 10.94], [0.9985, 0.068, 0, 10.97], [0.9992, 0.05, 0, 10.99], [0.9994, 0.044, 0, 10.99], [0.9996, 0.038, 0, 10.99], [0.9996, 0.035, 0, 10.99], [0.9997, 0.031, 0, 11], [0.9998, 0.023, 0, 11], [0.9999, 0.016, 0, 11], [1, 0.008, 0, 11], [1, 0.002, 0, 11]];
export const FLEET3: Record<string, ShipClass> = {
  iowa84: cls({
    id: 'iowa84', name: 'USS Iowa (1984)', cls: 'Iowa class, modernized', nation: 'USA', era: 'Cold War', type: 'BB', year: 1984,
    blurb: 'Forty years old and back in service, with 32 Tomahawks and 16 Harpoons added to the 16-inch guns. Nothing else afloat can shrug off a missile the way she can.',
    L: 270.43, B: 32.96, T: 11.5, std: 48425, full: 57500, speed: 32.5, power: '212,000 shp, 4 shafts', crew: 1518, range: '14,800 nm at 20 kts', belt: 307, deck: 152, turret: 495, tds: 0.55, hull: iowaHull, citadel: [-78, 68], superstr: [-56, 29, 9.5, 21], eye: 40, top: 52, turn: 745, accel: 0.05,
    radar: [{ name: 'SPS-67 surface search', range: 50, h: 42, fc: false }, { name: 'Mk 13 fire control', range: 41, h: 35, fc: true }], airR: 330, ecm: 0.42, chaff: 40, decoys: 4, defense: 1.5, searchlights: 2, smoke: false,
    mounts: [
      one('us16_50', 61.2, 0, 7.2, 0, 150, 'main'), one('us16_50', 40.2, 0, 10.2, 0, 150, 'main'), one('us16_50', -66.4, 0, 6.8, 180, 150, 'main'),
      ...pair('us5_38t', 9.7, 10.6, 11.2, 90, 80, 'sec'), ...pair('us5_38t', 1.2, 12.2, 8.7, 90, 80, 'sec'), ...pair('us5_38t', -9, 10.2, 11.2, 90, 80, 'sec'),
      ...two('tasm', -14.6, 5.2, 13.2, 90, 180, 'tlam'), ...two('tasm', -19.1, 5.2, 13.2, 90, 180, 'tlam'), ...two('tasm', -41, 5.2, 10.84, 90, 180, 'tlam'), ...two('tasm', -47.2, 5.2, 10.84, 90, 180, 'tlam'),
      ...two('harpoon', -29, 8.1, 13.2, 90, 180, 'ssm'), ...two('harpoon', -33.2, 8.1, 13.2, 90, 180, 'ssm'),
      ...pair('phalanx', 12.2, 7, 18.22, 60, 120, 'ciws'), ...pair('phalanx', -24.8, 9, 15.42, 110, 110, 'ciws'),
    ],
  }, { ...US, main: '16" main battery', sec: '5" secondary' }),

  nimitz: cls({
    id: 'nimitz', name: 'USS Nimitz', cls: 'Nimitz class', nation: 'USA', era: 'Cold War', type: 'CV', year: 1986,
    blurb: 'Ninety thousand tons of nuclear-powered airfield. Her Tomcats, Intruders and Corsairs decide the battle hundreds of kilometres away.',
    L: 331.7, B: 40.84, T: 11.3, std: 73973, full: 91440, speed: 31.5, power: '260,000 shp, 2 reactors, 4 shafts', crew: 5621, range: 'Thirteen years between refuellings',
    air: [['f14', 24], ['a7', 24], ['a6', 10], ['s3', 10], ['ea6', 4], ['e2', 4], ['sh3', 6]],
    belt: 63, deck: 50, turret: 10, tds: 0.7, hull: nimitzHull, citadel: [-95, 90], superstr: [-164, 166, 18, 39], eye: 45, top: 62, turn: 1000, accel: 0.045, deckBeam: 45,
    radar: [{ name: 'SPS-10 surface search', range: 50, h: 50, fc: false }], airR: 400, sonar: { active: 0, passive: 6000 }, ecm: 0.38, chaff: 40, decoys: 6, defense: 3, searchlights: 0, smoke: false,
    mounts: [one('ssparrow', -156, 24.6, 17.2, -100, 130, 'sam'), one('ssparrow', -155, -21.5, 17.2, 100, 130, 'sam'), one('ssparrow', 100, -22.6, 17.2, 80, 120, 'sam'), one('phalanx', 106, 23.4, 17.2, -60, 130, 'ciws'), one('phalanx', 91.5, -22.4, 17.2, 60, 130, 'ciws'), one('phalanx', -134.5, 25.4, 17.2, -120, 130, 'ciws')],
  }, US),

  longbeach: cls({
    id: 'longbeach', name: 'USS Long Beach', cls: 'Long Beach', nation: 'USA', era: 'Cold War', type: 'CG', year: 1986,
    blurb: 'The first nuclear surface warship. Her tall block bridge once wore fixed radar panels; the 1980s gave her long-range Standard missiles and armored Tomahawk boxes aft.',
    L: 219.9, B: 22.3, T: 7.3, std: 15111, full: 16602, speed: 30.5, power: '80,000 shp, 2 reactors, 2 shafts', crew: 958, range: 'Unlimited by fuel', belt: 0, deck: 0, turret: 0, tds: 0.1, hull: lbHull, citadel: [-60, 60], superstr: [-66, 48, 6, 20], eye: 32, top: 50, turn: 900, accel: 0.07,
    radar: [{ name: 'SPS-67 surface search', range: 50, h: 44, fc: false }, { name: 'SPG-49 fire control', range: 45, h: 36, fc: true }], airR: 370, sonar: { active: 9000, passive: 15000 }, ecm: 0.42, chaff: 40, decoys: 4, defense: 5, noise: 1, searchlights: 0, smoke: false,
    mounts: [
      one('sm2er', 79, 0, 7.4, 0, 150, 'smf'), one('sm2er', 52.4, 0, 10.2, 0, 145, 'smf'), ...two('tasm', -76, 3.6, 6.8, 90, 180, 'tlam'), ...two('harpoon', -61.6, 2.2, 14.5, 90, 180, 'ssm'), one('asroc', -7.8, 0, 9.7, 90, 180, 'asroc'),
      ...pair('us5_38s', -22, 8.6, 6.9, 90, 80, 'gun'), ...pair('phalanx', -56.6, 4.2, 14.5, 120, 120, 'ciws'), ...two('mk32', 45, 8, 6.75, 90, 70, 'tt'),
    ],
  }, { ...US, smf: 'Standard SM-2ER', gun: '5" guns' }),

  spruance: cls({
    id: 'spruance', name: 'USS Spruance', cls: 'Spruance class', nation: 'USA', era: 'Cold War', type: 'DD', year: 1987,
    blurb: 'Quiet gas-turbine submarine hunter with a towed array and two Seahawks. The 61-cell launcher forward holds a cruiser’s worth of Tomahawks.',
    L: 171.7, B: 16.76, T: 6.3, std: 6156, full: 8040, speed: 32.5, power: '80,000 shp, 4 gas turbines, 2 shafts', crew: 324, range: '6,000 nm at 20 kts', air: [['sh60', 2]], belt: 0, deck: 0, turret: 0, tds: 0, hull: sprHull, citadel: [-40, 40], superstr: [-52, 36, 7.5, 16], eye: 26, top: 46, turn: 780, accel: 0.16,
    radar: [{ name: 'SPS-55 surface search', range: 45, h: 36, fc: false }, { name: 'SPQ-9A fire control', range: 37, h: 32, fc: true }], airR: 250, sonar: { active: 18000, passive: 24000 }, tow: { name: 'SQR-19 towed array', gain: 2.5, max: 16 }, ecm: 0.45, chaff: 36, decoys: 6, defense: 2, noise: 0.4, searchlights: 0, smoke: false,
    mounts: [
      one('us5_54', 55, 0, 8.45, 0, 150, 'gun'), one('us5_54', -72.4, 0, 4.6, 180, 150, 'gun'), one('tasm61', 40.8, 0, 7.75, 0, 180, 'tlam'), one('vlasroc', 40.8, 0, 7.76, 0, 180, 'asroc'), one('ssparrow', -58.6, 0, 7.4, 180, 145, 'sam'),
      ...two('harpoon', 0.6, 2.6, 12.9, 90, 180, 'ssm'), one('phalanx', 21.6, -4.8, 16.25, 60, 145, 'ciws'), one('phalanx', -26.2, 4.8, 16.25, -120, 145, 'ciws'), ...two('mk32', -44, 6.2, 4.5, 90, 45, 'tt'),
    ],
  }, { ...US, gun: '5" guns' }),

  pegasus: cls({
    id: 'pegasus', name: 'USS Pegasus', cls: 'Pegasus class hydrofoil', nation: 'USA', era: 'Cold War', type: 'PG', year: 1982,
    blurb: 'Rises out of the water on foils at 48 knots with eight Harpoons on her stern. Nothing chases her down, and she has nothing to stop a missile with.',
    L: 40, B: 8.6, T: 1.9, std: 198, full: 231, speed: 48, foil: 2.6, power: '18,000 shp gas turbine, water jets', crew: 22, range: '700 nm at 40 kts', belt: 0, deck: 0, turret: 0, tds: 0, hull: phmHull, citadel: [-14, 6], superstr: [-7, 9, 2.4, 6], eye: 9, top: 15.5, turn: 500, accel: 0.8,
    radar: [{ name: 'SPS-64 surface search', range: 37, h: 12, fc: false }, { name: 'Mk 92 fire control', range: 30, h: 11, fc: true }], airR: 40, ecm: 0.3, chaff: 12, searchlights: 0, smoke: false,
    mounts: [one('us76_62', 11.1, 0, 2.95, 0, 155, 'gun'), ...two('harpoon', -18, 1.85, 2.4, 20, 180, 'ssm')],
  }, { ...US, gun: '76 mm gun' }),

  losangeles: cls({
    id: 'losangeles', name: 'USS Providence', cls: 'Los Angeles class (VLS)', nation: 'USA', era: 'Cold War', type: 'SS', year: 1986,
    blurb: 'Fast, very quiet and armed for everything: Mk 48 torpedoes, Harpoon, and twelve Tomahawks in vertical tubes ahead of the sail.',
    L: 109.8, B: 10.1, T: 9.8, std: 6000, full: 6900, speed: 20, subSpeed: 32, power: '30,000 shp, S6G reactor', crew: 141, range: 'Unlimited by fuel', belt: 0, deck: 0, turret: 0, tds: 0, hull: sh('losangeles', 109.8, 10.1), citadel: [0, 0], superstr: [18.4, 27.6, 1, 9], eye: 8, top: 9, turn: 420, accel: 0.12,
    radar: [{ name: 'BPS-15', range: 30, h: 12, fc: false }], sonar: { active: 0, passive: 44000 }, tow: { name: 'TB-16 towed array', gain: 1.6, max: 12 }, maxDepth: 450, battery: 1e12, decoys: 6, noise: 0.16, searchlights: 0, smoke: false,
    mounts: [one('mk48', 32, 0, -4, 0, 120, 'tube'), one('harpoonsub', 32, 0, -4, 0, 180, 'ssm'), one('tasmcap', 43.2, 0, 1.2, 0, 180, 'tlam')],
  }, { ...US, tube: 'Mk 48 torpedoes' }),

  kirov: cls({
    id: 'kirov', name: 'Kirov', cls: 'Project 1144 Orlan', nation: 'USSR', era: 'Cold War', type: 'CG', year: 1981,
    blurb: 'Largest surface combatant built since the war apart from carriers. Twenty supersonic Granit missiles forward, and 96 long-range air-defense missiles to live long enough to fire them.',
    L: 252, B: 28.5, T: 9.1, std: 24100, full: 28000, speed: 32, power: '150,000 shp, 2 reactors plus oil-fired superheat', crew: 727, range: '14,000 nm at 30 kts', air: [['ka27', 2], ['ka25', 1]], belt: 60, deck: 40, turret: 10, tds: 0.35, hull: kirovHull, citadel: [-70, 90], superstr: [-73, 25, 11, 22], eye: 40, top: 55, turn: 1000, accel: 0.06,
    radar: [{ name: 'MR-212 surface search', range: 50, h: 40, fc: false }, { name: 'MR-145 fire control', range: 40, h: 28, fc: true }], airR: 300, sonar: { active: 15000, passive: 25000 }, ecm: 0.42, chaff: 40, decoys: 6, defense: 8, noise: 1.2, searchlights: 2, smoke: false,
    mounts: [
      one('ssn19', 37, 0, 9.9, 0, 180, 'granit'), one('san6', 55.3, 0, 10.3, 0, 180, 'fort'), ...two('san4', 17, 9.4, 13.4, 60, 130, 'osa'), one('ru100_59', -79.5, 0, 10, 180, 145, 'gun'), one('ru100_59', -68.6, 0, 12.6, 180, 140, 'gun'),
      { ...one('ssn14l', 74, 0, 10.8, 0, 180, 'metel'), rounds: 14 }, one('rbu6000', 101, 0, 13.6, 0, 180, 'rbu'), ...two('rbu1000', -64, 9, 10.7, 110, 90, 'rbu1'),
      ...pair('ak630', 40.6, 11.3, 11.8, 60, 110, 'ciws'), ...pair('ak630', 34, 11.3, 11.8, 80, 110, 'ciws'), ...pair('ak630', -92, 9.3, 9.8, 110, 110, 'ciws'), ...pair('ak630', -98, 9.3, 9.8, 120, 110, 'ciws'), ...two('ru533t5', -48, 11.4, 5, 90, 70, 'tt').map((m) => ({ ...m, stow: 0 })),
    ],
  }, { ...SU, granit: 'Granit (SS-N-19)', fort: 'Fort (SA-N-6)', osa: 'Osa-M (SA-N-4)', metel: 'Metel (SS-N-14)', tt: '53 cm torpedoes' }),

  sovremennyy: cls({
    id: 'sovremennyy', name: 'Sovremennyy', cls: 'Project 956 Sarych', nation: 'USSR', era: 'Cold War', type: 'DD', year: 1984,
    blurb: 'Built to kill ships. Eight sea-skimming Moskits at more than twice the speed of sound, and four 130 mm guns that fire like machine guns.',
    L: 156, B: 17.3, T: 6.5, std: 6200, full: 7800, speed: 33, power: '100,000 shp steam, 2 shafts', crew: 296, range: '10,500 nm at 14 kts', air: [['ka27', 1]], belt: 0, deck: 0, turret: 10, tds: 0, hull: sovHull, citadel: [-40, 40], superstr: [-53, 40, 7.5, 13], eye: 25, top: 40, turn: 780, accel: 0.13,
    radar: [{ name: 'MR-212 surface search', range: 45, h: 28, fc: false }, { name: 'Mineral targeting', range: 60, h: 19, fc: true }], airR: 230, sonar: { active: 5000, passive: 9000 }, ecm: 0.38, chaff: 30, decoys: 4, defense: 4, noise: 1.1, searchlights: 1, smoke: false,
    mounts: [
      one('ru130_70', 48.6, 0, 7.35, 0, 145, 'gun'), one('ru130_70', -57, 0, 5.05, 180, 145, 'gun'), ...two('ssn22', 20.6, 6.8, 5.75, 0, 180, 'moskit'), one('san7', 35.4, 0, 9.5, 0, 140, 'uragan'), one('san7', -45.2, 0, 6.65, 180, 140, 'uragan'),
      ...pair('ak630', 21.6, 3.9, 11.75, 60, 110, 'ciws'), ...pair('ak630', -24, 6.7, 9.05, 110, 110, 'ciws'), ...two('ru533t2', 3.4, 6.9, 4.15, 90, 75, 'tt').map((m) => ({ ...m, stow: 0 })), ...two('rbu1000', -41, 5.4, 6.7, 180, 110, 'rbu1'),
    ],
  }, { ...SU, gun: '130 mm guns', moskit: 'Moskit (SS-N-22)', uragan: 'Uragan (SA-N-7)', tt: '53 cm torpedoes' }),

  udaloy: cls({
    id: 'udaloy', name: 'Udaloy', cls: 'Project 1155 Fregat', nation: 'USSR', era: 'Cold War', type: 'DD', year: 1985,
    blurb: 'The Soviet answer to Spruance: big sonar, two Helix helicopters, and Rastrub rockets that drop a torpedo on a submarine fifty kilometres away.',
    L: 163.5, B: 19.3, T: 6.2, std: 6930, full: 7900, speed: 32, power: '120,000 shp, 4 gas turbines, 2 shafts', crew: 249, range: '10,500 nm at 14 kts', air: [['ka27', 2]], belt: 0, deck: 0, turret: 5, tds: 0, hull: [[0, 0.86, 0.6, 3.2], [0.015, 0.95, 0.68, 3.2], [0.04, 1, 0.77, 3.2], [0.15, 1, 0.92, 3.1], [0.25, 1, 0.98, 3.1], [0.335, 1, 1, 3.1], [0.347, 1, 1, 5.9], [0.5, 1, 0.99, 6], [0.6, 1, 0.92, 6.5], [0.68, 1, 0.8, 7.1], [0.75, 0.98, 0.66, 7.6], [0.8, 0.92, 0.54, 8], [0.85, 0.82, 0.41, 8.35], [0.9, 0.67, 0.26, 8.6], [0.94, 0.49, 0.14, 8.8], [0.97, 0.29, 0.055, 8.9], [0.985, 0.17, 0.02, 9], [1, 0.02, 0, 9]], citadel: [-40, 40], superstr: [-62, 32, 8, 14], eye: 25, top: 38, turn: 800, accel: 0.15,
    radar: [{ name: 'MR-212 surface search', range: 45, h: 28, fc: false }, { name: 'MR-145 fire control', range: 36, h: 18, fc: true }], airR: 230, sonar: { active: 16000, passive: 22000 }, tow: { name: 'MG-345 towed sonar', gain: 1.7, max: 15 }, ecm: 0.38, chaff: 30, decoys: 6, defense: 4, noise: 0.6, searchlights: 1, smoke: false,
    mounts: [
      one('ru100_59', 46, 0, 8.3, 0, 145, 'gun'), one('ru100_59', 36, 0, 10.5, 0, 142, 'gun'), ...two('ssn14', 22.6, 7.9, 6.85, 0, 180, 'metel'), one('san9', 58.6, 0, 9.5, 0, 180, 'kinzhal'), one('san9', -36.6, 0, 8.2, 0, 180, 'kinzhal'),
      ...pair('ak630', -25.6, 7.8, 8.35, 100, 110, 'ciws'), ...pair('ak630', -11.6, 7.8, 8.35, 100, 110, 'ciws'), ...two('rbu6000', -42.4, 5, 9.9, 150, 170, 'rbu'), ...two('ru533t4', -35, 7.2, 3.3, 90, 75, 'tt').map((m) => ({ ...m, stow: 0 })),
    ],
  }, { ...SU, metel: 'Rastrub (SS-N-14)', kinzhal: 'Kinzhal (SA-N-9)', tt: '53 cm torpedoes' }),

  charlie: cls({
    id: 'charlie', name: 'K-43', cls: 'Project 670A Skat (Charlie I)', nation: 'USSR', era: 'Cold War', type: 'SS', year: 1972,
    blurb: 'Creeps inside a carrier’s screen and fires eight Ametist missiles from under water, too close for the defenses to react.',
    L: 95, B: 10, T: 8, std: 3580, full: 4560, speed: 12, subSpeed: 24, power: '15,000 shp, 1 reactor', crew: 100, range: 'Unlimited by fuel', belt: 0, deck: 0, turret: 0, tds: 0, hull: sh('charlie', 95, 10, 0.3).map((q) => (q[0] > 0.73 && q[0] < 0.94 ? [q[0], 0.72, q[2], 2.72] : q)), citadel: [0, 0], superstr: [-1, 15, 1.4, 7.5], eye: 7, top: 8, turn: 380, accel: 0.07,
    radar: [{ name: 'MRK-50 Snoop Tray', range: 28, h: 10, fc: false }], sonar: { active: 0, passive: 22000 }, maxDepth: 350, battery: 1e12, decoys: 3, noise: 0.75, searchlights: 0, smoke: false,
    mounts: [one('ru5365', 42, 0, -3, 0, 100, 'tube'), one('ruset65', 42, 0, -4, 0, 100, 'asw'), ...two('ssn7', 32, 2.6, 1.6, 0, 180, 'ametist')],
  }, { tube: 'Anti-ship torpedoes', asw: 'SET-65 torpedoes', ametist: 'Ametist (SS-N-7)' }),

  alfa: cls({
    id: 'alfa', name: 'K-123', cls: 'Project 705K Lira (Alfa)', nation: 'USSR', era: 'Cold War', type: 'SS', year: 1979,
    blurb: 'Titanium hull, liquid-metal reactor, thirty-two men and forty-one knots. She can outrun some torpedoes, but everyone in the ocean hears her do it.',
    L: 81.4, B: 9.5, T: 7, std: 2300, full: 3180, speed: 14, subSpeed: 41, power: '40,000 shp, liquid-metal reactor', crew: 32, range: 'Unlimited by fuel', belt: 0, deck: 0, turret: 0, tds: 0, hull: sh('alfa', 81.4, 9.5), citadel: [0, 0], superstr: [2, 21, 1.6, 6.5], eye: 7, top: 8, turn: 260, accel: 0.32,
    radar: [{ name: 'MRK-55 Chibis', range: 28, h: 10, fc: false }], sonar: { active: 0, passive: 26000 }, maxDepth: 420, battery: 1e12, decoys: 6, noise: 1.3, searchlights: 0, smoke: false,
    mounts: [one('ru5365', 36, 0, -3, 0, 100, 'tube'), one('ruset65', 36, 0, -3.5, 0, 100, 'asw')],
  }, { tube: 'Anti-ship torpedoes', asw: 'SET-65 torpedoes' }),

  nanuchka: cls({
    id: 'nanuchka', name: 'Burya', cls: 'Project 1234 Ovod (Nanuchka I)', nation: 'USSR', era: 'Cold War', type: 'PG', year: 1975,
    blurb: 'Six Malakhit missiles with half-ton warheads on a 640-ton hull. Fire, turn and run for the coast.',
    L: 59.3, B: 11.8, T: 2.6, std: 580, full: 640, speed: 34, power: '30,000 bhp, 3 diesels', crew: 60, range: '2,500 nm at 12 kts', belt: 0, deck: 0, turret: 0, tds: 0, hull: nanHull, citadel: [-18, 8], superstr: [-20, 13.6, 4, 7.5], eye: 13, top: 20, turn: 420, accel: 0.25,
    radar: [{ name: 'Dubrava (Band Stand)', range: 60, h: 12.5, fc: true }, { name: 'Don 2', range: 35, h: 15, fc: false }], airR: 60, ecm: 0.3, chaff: 16, defense: 1, searchlights: 1, smoke: false,
    mounts: [...two('ssn9', 5.6, 4.5, 3.1, 0, 180, 'malakhit'), one('san4', 17, 0, 4.1, 0, 145, 'osa'), one('ru57t', -24.6, 0, 3, 180, 150, 'gun')],
  }, { malakhit: 'Malakhit (SS-N-9)', osa: 'Osa-M (SA-N-4)', gun: '57 mm guns' }),
};
