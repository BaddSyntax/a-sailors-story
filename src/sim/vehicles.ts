import { CRAFT } from './landing.ts';
import { VEHICLES_X } from '#extra/data.ts';
import { LAND_VEH } from './landveh.ts';

/** What the encyclopedia knows about each landing craft and vehicle, beyond the figures it moves by. */
export interface Vehicle { nation: string; year: number; type: string; job: string; blurb: string; /** made up for this game */ fiction?: boolean; arms?: string; tons?: number; legs?: number; crew?: number; /** km/h on a road */ road?: number; /** km on a road */ reach?: number; /** m high on the road */ high?: number; /** m long with its gun or load, where that is more than the hull */ long?: number }
const V = (nation: string, year: number, type: string, job: string, blurb: string, more: Partial<Vehicle> = {}): Vehicle => ({ nation, year, type, job, blurb, ...more }), BOAT = 'Landing craft', AIR = 'Air-cushion craft', SWIM = 'Amphibious vehicle';
export const VEHICLES: Record<string, Vehicle> = {
  lcvp: V('USA', 1942, BOAT, 'Boat for a platoon or a jeep', 'The plywood boat with a steel ramp that Andrew Higgins built in New Orleans. More than twenty thousand carried troops ashore in every American landing of the war.'),
  lcm3: V('USA', 1942, BOAT, 'Boat for one tank or truck', 'Steel boat big enough for a medium tank, carried on the decks of transports and lowered by their booms.'),
  lcm6: V('USA', 1944, BOAT, 'Boat for one tank or truck', 'The LCM(3) made longer in the middle, so that it floats higher with a heavy load. It stayed in use through the war in Vietnam.'),
  lcm8: V('USA', 1959, BOAT, 'Boat for a heavy tank', 'Larger successor of the LCM-6, made for the heavier tanks of the 1950s.'),
  lcu: V('USA', 1959, BOAT, 'Craft for several tanks', 'Almost a small ship, with bunks and a galley for the crew. It can stay out for days and drives over a beach with several tanks at a time.'),
  lcm9: V('Britain', 1965, BOAT, 'Boat for two tanks', 'British craft carried in the docks of Fearless and Intrepid. They landed troops at San Carlos in 1982.'),
  ondatra: V('USSR', 1971, BOAT, 'Boat for one tank', 'Small Soviet boat for one main battle tank, carried in the docks of the big landing ships.'),
  lvt4: V('USA', 1944, SWIM, 'Tracked troop carrier', 'Amphibian tractor with the engine moved forward and a ramp at the back, so that troops no longer had to climb over the sides under fire.'),
  lvtp7: V('USA', 1972, SWIM, 'Tracked troop carrier', 'Carries twenty-five Marines from the ship to well inland. Two water jets drive it through the surf. Later called the AAV-7.'),
  btr60: V('USSR', 1966, SWIM, 'Wheeled troop carrier', 'Eight-wheeled carrier of the Soviet naval infantry, with a water jet at the back and a small turret.', { arms: '14.5 mm and 7.62 mm machine guns', tons: 10.3, crew: 2, road: 80, reach: 500, high: 2.31 }),
  zbd05: V('China', 2006, SWIM, 'Tracked fighting vehicle', 'Lifts its bow on a plate and planes over the water, which makes it one of the fastest swimming armored vehicles.'),
  lcac: V('USA', 1984, AIR, 'Hovercraft for one heavy tank', 'Rides on a cushion of air at forty knots over water, sand and mud, so it can use most of the coasts in the world. It leaves from the docks of ships far out at sea.'),
  lebed: V('USSR', 1970, AIR, 'Hovercraft for one tank', 'Project 1206 Kalmar. The tank or carriers stand under a round roof and leave by a door in the bow; two airscrews in rings push from the stern, the cabin is to port and a twin 30 mm gun to starboard. Three fit in the dock of the Ivan Rogov class.'),
  tsaplya: V('USSR', 1985, AIR, 'Hovercraft for one battle tank', 'Project 1206.1 Murena, a longer and wider successor of the Lebed with a proper wheelhouse and two gun turrets. They worked on the Amur river; three were later built new for South Korea.'),
  gus: V('USSR', 1969, AIR, 'Hovercraft for a platoon', 'Project 1205 Skat, the first hovercraft that any navy built in numbers. Air for the lift fan goes in through the big tunnel amidships, and the two airscrews stand on the fins. Vehicles do not fit: she brings two dozen men ashore at fifty knots.'),
  srn6: V('Britain', 1965, AIR, 'Hovercraft for a platoon', 'Built at Cowes for the ferry across the Solent and soon bought by armed forces: Britain tried it in Borneo and Aden, and Iran, Iraq, Egypt and Saudi Arabia used it for patrols. Shown as painted for the Iranian Navy.'),
  bh7: V('Iran', 1970, AIR, 'Hovercraft for vehicles or troops', 'Large British hovercraft with a single airscrew more than six meters across on a tall leg. Iran bought six for the Gulf, some of them to carry anti-ship missiles, and has kept them flying for half a century.'),
  type726: V('China', 2009, AIR, 'Hovercraft for one heavy tank', 'Chinese hovercraft for the docks of the Type 071 ships, somewhat larger than the American LCAC.'),
  ...LAND_VEH, ...VEHICLES_X,
};
/** Those of them that the game has. */
export const vehicles = () => Object.keys(VEHICLES).filter((id) => CRAFT[id]);
