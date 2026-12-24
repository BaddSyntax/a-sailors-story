import { fleetOf } from './shipplan.ts';
import { PLANS_BRITAIN } from './plans_britain.ts';
import { PLANS_EUROPE } from './plans_europe.ts';
import { PLANS_FRANCE } from './plans_france.ts';
import { PLANS_ITALY } from './plans_italy.ts';
import { PLANS_JAPAN } from './plans_japan.ts';
import { PLANS_RUSSIA } from './plans_russia.ts';
import { PLANS_USA } from './plans_usa.ts';
import { PLANS_USA_CV } from './plans_usa_cv.ts';
import { PLANS_USA_CW } from './plans_usa_cw.ts';
import { PLANS_USA_IRON } from './plans_usa_iron.ts';
import { PLANS_USA_OLD } from './plans_usa_old.ts';
import { PLANS_USA_STEEL } from './plans_usa_steel.ts';
import { PLANS_USA_WW1 } from './plans_usa_ww1.ts';
import { PLANS_USA_WW2 } from './plans_usa_ww2.ts';

/** Every ship built from a plan. One file for each nation. */
export const FLEET_PLAN = fleetOf([...PLANS_USA, ...PLANS_USA_WW2, ...PLANS_USA_WW1, ...PLANS_USA_CV, ...PLANS_USA_CW, ...PLANS_USA_OLD, ...PLANS_USA_STEEL, ...PLANS_USA_IRON, ...PLANS_BRITAIN, ...PLANS_FRANCE, ...PLANS_ITALY, ...PLANS_JAPAN, ...PLANS_RUSSIA, ...PLANS_EUROPE]);
