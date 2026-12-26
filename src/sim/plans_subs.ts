import { subsOf } from './subplan.ts';
import { SUBS_USA } from './plans_subs_usa.ts';
import { SUBS_GB } from './plans_subs_gb.ts';
import { SUBS_DE, SUBS_IT, SUBS_JP } from './plans_subs_axis.ts';
import { SUBS_TODAY } from './plans_subs_today.ts';
import { SUBS_EUR, SUBS_FR } from './plans_subs_eur.ts';
import { SUBS_US2 } from './plans_subs_flights.ts';
import { SUBS_DE2, SUBS_GB2 } from './plans_subs_flights2.ts';
import { SUBS_IT2, SUBS_JP2, SUBS_SMALL } from './plans_subs_flights3.ts';
import { SUBS_SU2, SUBS_WORLD } from './plans_subs_flights4.ts';
import { SUBS_DE5, SUBS_FR5 } from './plans_subs_flights5.ts';
import { SUBS_GB6, SUBS_IT6, SUBS_JP6, SUBS_KUK6, SUBS_NEUTRAL6, SUBS_US6 } from './plans_subs_flights6.ts';
import { SUBPLANS_X } from '#extra/subs.ts';
import { SUBS_MORE } from './plans_subs_more.ts';
import { SUBS_CN, SUBS_USSR } from './plans_subs_ussr.ts';

/** Every submarine built from a plan. One file for each nation or group of nations. */
export const FLEET_SUBS = subsOf([...SUBS_TODAY, ...SUBS_USA, ...SUBS_GB, ...SUBS_DE, ...SUBS_JP, ...SUBS_IT, ...SUBS_FR, ...SUBS_EUR, ...SUBS_USSR, ...SUBS_CN, ...SUBS_MORE, ...SUBS_US2, ...SUBS_DE2, ...SUBS_GB2, ...SUBS_JP2, ...SUBS_IT2, ...SUBS_SMALL, ...SUBS_SU2, ...SUBS_WORLD, ...SUBS_FR5, ...SUBS_DE5, ...SUBS_GB6, ...SUBS_US6, ...SUBS_KUK6, ...SUBS_IT6, ...SUBS_JP6, ...SUBS_NEUTRAL6, ...SUBPLANS_X]);
