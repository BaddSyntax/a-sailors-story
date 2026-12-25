import { PLANS_CIVIL_BOX } from './plans_civil_box.ts';
import { PLANS_CIVIL_CARGO } from './plans_civil_cargo.ts';
import { PLANS_CIVIL_LINER } from './plans_civil_liner.ts';
import { PLANS_YACHTS } from './plans_yachts.ts';
import { PLANS_CIVIL_TANK } from './plans_civil_tank.ts';
import { PLANS_MSC } from './plans_msc.ts';
import { PLANS_REPLEN } from './plans_replen.ts';

/** Merchant, sealift and replenishment ships. */
export const PLANS_CIVIL = [...PLANS_CIVIL_CARGO, ...PLANS_CIVIL_TANK, ...PLANS_CIVIL_BOX, ...PLANS_CIVIL_LINER, ...PLANS_YACHTS, ...PLANS_MSC, ...PLANS_REPLEN];
