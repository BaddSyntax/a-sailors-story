import { fleetOf } from './shipplan.ts';
import { PLANS_USA } from './plans_usa.ts';
import { PLANS_FRANCE } from './plans_france.ts';

/** Every ship built from a plan. One file for each nation. */
export const FLEET_PLAN = fleetOf([...PLANS_USA, ...PLANS_FRANCE]);
