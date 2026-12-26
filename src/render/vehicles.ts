import { ART_X } from '#extra/vehicles.ts';
import { drawn } from './vehkit.ts';
import type { Art } from './vehkit.ts';
import { VEH_SU } from './veh_su.ts';
import { VEH_US } from './veh_us.ts';
import { VEH_EU } from './veh_eu.ts';
import { VEH_ASIA } from './veh_asia.ts';
import { VEH_SAM } from './veh_sam.ts';
import { VEH_GUNS } from './veh_guns.ts';
import { VEH_CARS } from './veh_cars.ts';

/** Every vehicle drawn with the kit, by its id in CRAFT. */
export const ART: Record<string, Art> = { ...VEH_SU, ...VEH_US, ...VEH_EU, ...VEH_ASIA, ...VEH_SAM, ...VEH_GUNS, ...VEH_CARS, ...ART_X };
const made = new Map<string, ReturnType<typeof drawn>>();
/** The model on its wheels: +x ahead, z = 0 the ground. */
export function vehicle(id: string) { let v = made.get(id); if (!v) made.set(id, (v = drawn(ART[id]))); return v; }
