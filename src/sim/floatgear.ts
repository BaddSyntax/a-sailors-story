/* Catapults and cranes of ships with floatplanes, as built in the hull models. A test keeps the two in step. */
export interface Gear { /** middle of the beam, height of the rails, length, angle at rest */ cats: { x: number; y: number; z: number; l: number; rot: number }[]; /** foot of the boom, its reach, how far the tip is above the foot, angle at rest */ cranes: { x: number; y: number; z: number; l: number; up: number; rot: number }[] }
export const GEAR: Record<string, Gear> = {
  iowa: { cats: [{ x: -113, y: 9.2, z: 8.03, l: 20.7, rot: 0.25 }, { x: -113, y: -9.2, z: 8.03, l: 20.7, rot: -0.25 }], cranes: [{ x: -132.8, y: 0, z: 9.92, l: 11.2, up: 4.88, rot: 0 }] },
  bismarck: { cats: [{ x: -13, y: 0, z: 9.83, l: 32, rot: 1.57 }], cranes: [{ x: -5, y: 12.4, z: 11.25, l: 11.03, up: 8.35, rot: -0.073 }, { x: -5, y: -12.4, z: 11.25, l: 11.03, up: 8.35, rot: 0.073 }] },
  grafspee: { cats: [{ x: -14.4, y: 0, z: 11.93, l: 13, rot: 0.3 }], cranes: [{ x: -2, y: 7.4, z: 12.50, l: 11.02, up: 4.50, rot: 3.087 }, { x: -2, y: -7.4, z: 12.50, l: 11.02, up: 4.50, rot: -3.087 }] },
  princewales: { cats: [{ x: -10.5, y: 0, z: 8.53, l: 27, rot: 1.57 }], cranes: [{ x: -4.4, y: 8.4, z: 15.20, l: 10.13, up: 3.80, rot: 2.983 }, { x: -4.4, y: -8.4, z: 15.20, l: 10.13, up: 3.80, rot: -2.983 }] },
  washington: { cats: [{ x: -88, y: 8.4, z: 7.93, l: 18, rot: 0.12 }, { x: -88, y: -8.4, z: 7.93, l: 18, rot: -0.12 }], cranes: [{ x: -108, y: 0, z: 9.56, l: 10.40, up: 4.84, rot: 0.000 }] },
  baltimore: { cats: [{ x: -86.23, y: 5.39, z: 8.58, l: 18, rot: 0.08 }, { x: -86.23, y: -5.39, z: 8.58, l: 18, rot: -0.08 }], cranes: [{ x: -96.49, y: 0, z: 11.25, l: 8.54, up: 4.2, rot: 2.78 }] },
  cleveland: { cats: [{ x: -78.12, y: 4.95, z: 8.35, l: 18, rot: 0.08 }, { x: -78.12, y: -4.95, z: 8.35, l: 18, rot: -0.08 }], cranes: [{ x: -87.42, y: 0, z: 11.02, l: 8.54, up: 4.2, rot: 2.78 }] },
  sanfrancisco: { cats: [{ x: -9, y: 5.4, z: 11.74, l: 17, rot: 0.3 }, { x: -9, y: -5.4, z: 11.74, l: 17, rot: -0.3 }], cranes: [{ x: -15, y: 0, z: 15.41, l: 8.49, up: 3, rot: 0.79 }] },
  scharnhorst: { cats: [{ x: -32, y: 0, z: 14.93, l: 16, rot: 0.25 }], cranes: [{ x: -22.6, y: 8.8, z: 12.40, l: 12.63, up: 3.60, rot: 0.063 }] },
  prinzeugen: { cats: [{ x: -4, y: 0, z: 13.63, l: 13.5, rot: 0.12 }], cranes: [{ x: 0.4, y: 8, z: 10.50, l: 11.20, up: 5.10, rot: 0.000 }, { x: 0.4, y: -8, z: 10.50, l: 11.20, up: 5.10, rot: 0.000 }] },
  southdakota: { cats: [{ x: -86, y: 8, z: 8.13, l: 18, rot: 0.12 }, { x: -86, y: -8, z: 8.13, l: 18, rot: -0.12 }], cranes: [{ x: -100.4, y: 0, z: 9.66, l: 10.40, up: 4.94, rot: 0.000 }] },
  rodney: { cats: [], cranes: [{ x: -39.6, y: 4.4, z: 14.50, l: 10.88, up: 6.00, rot: 2.843 }] },
  brooklyn: { cats: [{ x: -77.87, y: 4.95, z: 9.18, l: 18, rot: 0.08 }, { x: -77.87, y: -4.95, z: 9.18, l: 18, rot: -0.08 }], cranes: [{ x: -87.14, y: 0, z: 11.85, l: 8.54, up: 4.2, rot: 2.78 }] },
  tirpitz: { cats: [{ x: -13, y: 0, z: 9.83, l: 32, rot: 1.57 }], cranes: [{ x: -5, y: 12.4, z: 11.25, l: 11.03, up: 8.35, rot: -0.073 }, { x: -5, y: -12.4, z: 11.25, l: 11.03, up: 8.35, rot: 0.073 }] },
};
