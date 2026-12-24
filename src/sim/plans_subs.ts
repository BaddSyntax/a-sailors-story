import { subsOf } from './subplan.ts';
import { SUBS_USA } from './plans_subs_usa.ts';
import { SUBS_GB } from './plans_subs_gb.ts';

/** Every submarine built from a plan. One file for each nation or group of nations. */
export const FLEET_SUBS = subsOf([...SUBS_USA, ...SUBS_GB]);
