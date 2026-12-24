/* Catapults and cranes of ships with floatplanes, as built in the hull models. A test keeps the two in step. */
export interface Gear { /** middle of the beam, height of the rails, length, angle at rest; how far it trains outboard for the shot, if not the usual 1.15 rad; the turret it stands on */ cats: { x: number; y: number; z: number; l: number; rot: number; to?: number; on?: number; /** rise per metre towards the bow */ slope?: number }[]; /** foot of the boom, its reach, how far the tip is above the foot, angle at rest */ cranes: { x: number; y: number; z: number; l: number; up: number; rot: number }[]; shed?: { x: number; door: number }; wet?: boolean }
/** `shed`: a submarine keeps her aircraft in a hangar on the centre line. x of the middle of an aircraft inside it and x of the door. `wet`: no catapult, the crane puts the aircraft on the water and it takes off from there. */
export const GEAR: Record<string, Gear> = {
  iowa: { cats: [{ x: -113, y: 9.2, z: 8.03, l: 20.7, rot: 0.25 }, { x: -113, y: -9.2, z: 8.03, l: 20.7, rot: -0.25 }], cranes: [{ x: -132.8, y: 0, z: 9.92, l: 11.2, up: 4.88, rot: 0 }] },
  bismarck: { cats: [{ x: -13, y: 0, z: 9.83, l: 32, rot: 1.57 }], cranes: [{ x: -5, y: 12.4, z: 11.25, l: 11.03, up: 8.35, rot: -0.073 }, { x: -5, y: -12.4, z: 11.25, l: 11.03, up: 8.35, rot: 0.073 }] },
  grafspee: { cats: [{ x: -14.4, y: 0, z: 11.93, l: 13, rot: 0.3 }], cranes: [{ x: -2, y: 7.4, z: 12.50, l: 11.02, up: 4.50, rot: 3.087 }, { x: -2, y: -7.4, z: 12.50, l: 11.02, up: 4.50, rot: -3.087 }] },
  princewales: { cats: [{ x: -10.5, y: 0, z: 8.53, l: 27, rot: 1.57 }], cranes: [{ x: -4.4, y: 8.4, z: 15.20, l: 10.13, up: 3.80, rot: 2.983 }, { x: -4.4, y: -8.4, z: 15.20, l: 10.13, up: 3.80, rot: -2.983 }] },
  washington: { cats: [{ x: -88, y: 8.4, z: 7.93, l: 18, rot: 0.12 }, { x: -88, y: -8.4, z: 7.93, l: 18, rot: -0.12 }], cranes: [{ x: -108, y: 0, z: 9.56, l: 10.40, up: 4.84, rot: 0.000 }] },
  baltimore: { cats: [{ x: -78, y: 6.6, z: 7.83, l: 18, rot: 0.02 }, { x: -78, y: -6.6, z: 7.83, l: 18, rot: -0.02 }], cranes: [{ x: -95.4, y: 0, z: 9.76, l: 9.60, up: 4.74, rot: 0.000 }] },
  cleveland: { cats: [{ x: -72, y: 6.2, z: 7.53, l: 18, rot: 0.02 }, { x: -72, y: -6.2, z: 7.53, l: 18, rot: -0.02 }], cranes: [{ x: -88.6, y: 0, z: 9.56, l: 9.60, up: 4.74, rot: 0.000 }] },
  sanfrancisco: { cats: [{ x: -20, y: 6.6, z: 11.33, l: 17, rot: 0.02 }, { x: -20, y: -6.6, z: 11.33, l: 17, rot: -0.02 }], cranes: [{ x: -34.4, y: 0, z: 14.08, l: 13.40, up: 5.72, rot: 0.000 }] },
  scharnhorst: { cats: [{ x: -32, y: 0, z: 14.93, l: 16, rot: 0.25 }], cranes: [{ x: -22.6, y: 8.8, z: 12.40, l: 12.63, up: 3.60, rot: 0.063 }] },
  prinzeugen: { cats: [{ x: -4, y: 0, z: 13.63, l: 13.5, rot: 0.12 }], cranes: [{ x: 0.4, y: 8, z: 10.50, l: 11.20, up: 5.10, rot: 0.000 }, { x: 0.4, y: -8, z: 10.50, l: 11.20, up: 5.10, rot: 0.000 }] },
  southdakota: { cats: [{ x: -86, y: 8, z: 8.13, l: 18, rot: 0.12 }, { x: -86, y: -8, z: 8.13, l: 18, rot: -0.12 }], cranes: [{ x: -100.4, y: 0, z: 9.66, l: 10.40, up: 4.94, rot: 0.000 }] },
  rodney: { cats: [{ x: -2.6, y: 0, z: 13.03, l: 16.4, rot: 0, on: 2 }], cranes: [{ x: -13.5, y: 10.8, z: 13.9, l: 16.101, up: 5.6, rot: 3.03 }] },
  brooklyn: { cats: [{ x: -73, y: 6.2, z: 8.33, l: 18, rot: 0.02 }, { x: -73, y: -6.2, z: 8.33, l: 18, rot: -0.02 }], cranes: [{ x: -88.4, y: 0, z: 10.36, l: 9.60, up: 4.74, rot: 0.000 }] },
  tirpitz: { cats: [{ x: -13, y: 0, z: 9.83, l: 32, rot: 1.57 }], cranes: [{ x: -5, y: 12.4, z: 11.25, l: 11.03, up: 8.35, rot: -0.073 }, { x: -5, y: -12.4, z: 11.25, l: 11.03, up: 8.35, rot: 0.073 }] },
  yamato: { cats: [{ x: -109, y: 11, z: 8.543, l: 19, rot: 0.08 }, { x: -109, y: -11, z: 8.543, l: 19, rot: -0.08 }], cranes: [{ x: -125.2, y: 0, z: 12.556, l: 16.6, up: 5.844, rot: 0 }] },
  nagato: { cats: [{ x: -33, y: 11.4, z: 9.08, l: 19, rot: -0.06, to: 0.5 }], cranes: [{ x: -44.6, y: 13.4, z: 12.8, l: 12.265, up: 4.2, rot: -0.42 }] },
  kirishima: { cats: [{ x: -46, y: 9.6, z: 9.08, l: 19, rot: -0.05 }], cranes: [{ x: -44, y: -8, z: 13.5, l: 12.166, up: 4.5, rot: 2.976 }] },
  atago: { cats: [{ x: -28, y: 8.4, z: 9.51, l: 19, rot: 0 }, { x: -28, y: -8.4, z: 9.51, l: 19, rot: 0 }], cranes: [{ x: -24.4, y: 0, z: 14.1, l: 13.672, up: 3.5, rot: 3.039 }] },
  mogami: { cats: [{ x: -29, y: 8, z: 9.35, l: 19, rot: 0 }, { x: -29, y: -8, z: 9.35, l: 19, rot: 0 }], cranes: [{ x: -24.4, y: 0, z: 14.3, l: 14.269, up: 3.1, rot: 3.043 }] },
  belfast: { cats: [{ x: 17.6, y: 0, z: 7.73, l: 18.6, rot: 1.571 }], cranes: [{ x: 12.6, y: 9.2, z: 10.4, l: 13.219, up: 4.2, rot: 3.089 }, { x: 12.6, y: -9.2, z: 10.4, l: 13.219, up: 4.2, rot: -3.089 }] },
  i19: { cats: [{ x: 29, y: 0, z: 4.35, l: 24, rot: 0, to: 0, slope: 0.045 }], cranes: [{ x: 20, y: 1.5, z: 3.65, l: 9, up: 5.4, rot: 0 }], shed: { x: 9, door: 13.5 } },
  konigsberg: { cats: [{ x: 17.3, y: 0, z: 10.73, l: 12, rot: 0.35 }], cranes: [{ x: 21.6, y: 5.4, z: 11.6, l: 9.652, up: 3.8, rot: 3.038 }] },
};
