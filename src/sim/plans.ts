import { fleetOf } from './shipplan.ts';
import { PLANS_BRITAIN } from './plans_britain.ts';
import { PLANS_EUROPE } from './plans_europe.ts';
import { PLANS_FRANCE } from './plans_france.ts';
import { PLANS_ITALY } from './plans_italy.ts';
import { PLANS_JAPAN } from './plans_japan.ts';
import { PLANS_JAPAN2 } from './plans_japan2.ts';
import { PLANS_JAPAN3 } from './plans_japan3.ts';
import { PLANS_RUSSIA } from './plans_russia.ts';
import { PLANS_RUSSIA2 } from './plans_russia2.ts';
import { PLANS_RUSSIA3 } from './plans_russia3.ts';
import { PLANS_JAPAN4 } from './plans_japan4.ts';
import { PLANS_ASIA } from './plans_asia.ts';
import { PLANS_JAPAN5 } from './plans_japan5.ts';
import { PLANS_RUSSIA4 } from './plans_russia4.ts';
import { PLANS_RUSSIA5 } from './plans_russia5.ts';
import { PLANS_JAPAN6 } from './plans_japan6.ts';
import { PLANS_RUSSIA6 } from './plans_russia6.ts';
import { PLANS_USA } from './plans_usa.ts';
import { PLANS_USA_CW } from './plans_usa_cw.ts';
import { PLANS_USA_IRON } from './plans_usa_iron.ts';
import { PLANS_USA_OLD } from './plans_usa_old.ts';
import { PLANS_USA_STEEL } from './plans_usa_steel.ts';
import { PLANS_USA_WW1 } from './plans_usa_ww1.ts';
import { PLANS_USA_WW2 } from './plans_usa_ww2.ts';

/** Every ship built from a plan. One file for each nation. */
export const FLEET_PLAN = fleetOf([...PLANS_USA, ...PLANS_USA_WW2, ...PLANS_USA_WW1, ...PLANS_USA_CW, ...PLANS_USA_OLD, ...PLANS_USA_STEEL, ...PLANS_USA_IRON, ...PLANS_BRITAIN, ...PLANS_FRANCE, ...PLANS_ITALY, ...PLANS_JAPAN, ...PLANS_JAPAN2, ...PLANS_JAPAN3, ...PLANS_JAPAN4, ...PLANS_ASIA, ...PLANS_JAPAN5, ...PLANS_RUSSIA4, ...PLANS_RUSSIA5, ...PLANS_JAPAN6, ...PLANS_RUSSIA6, ...PLANS_RUSSIA, ...PLANS_RUSSIA2, ...PLANS_RUSSIA3, ...PLANS_EUROPE]);
