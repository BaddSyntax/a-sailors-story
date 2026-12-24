import { fleetOf } from './shipplan.ts';
import { PLANS_BRITAIN } from './plans_britain.ts';
import { PLANS_EUROPE } from './plans_europe.ts';
import { PLANS_EUROPE2 } from './plans_europe2.ts';
import { PLANS_EUROPE3 } from './plans_europe3.ts';
import { PLANS_EUROPE4 } from './plans_europe4.ts';
import { PLANS_FRANCE } from './plans_france.ts';
import { PLANS_FRANCE2 } from './plans_france2.ts';
import { PLANS_FRANCE3 } from './plans_france3.ts';
import { PLANS_GERMANY } from './plans_germany.ts';
import { PLANS_GERMANY2 } from './plans_germany2.ts';
import { PLANS_GERMANY3 } from './plans_germany3.ts';
import { PLANS_ITALY } from './plans_italy.ts';
import { PLANS_ITALY2 } from './plans_italy2.ts';
import { PLANS_ITALY3 } from './plans_italy3.ts';
import { PLANS_JAPAN } from './plans_japan.ts';
import { PLANS_LATIN } from './plans_latin.ts';
import { PLANS_LATIN2 } from './plans_latin2.ts';
import { PLANS_RUSSIA } from './plans_russia.ts';
import { PLANS_USA } from './plans_usa.ts';

/** Every ship built from a plan. One file for each nation. */
export const FLEET_PLAN = fleetOf([...PLANS_USA, ...PLANS_BRITAIN, ...PLANS_FRANCE, ...PLANS_FRANCE2, ...PLANS_FRANCE3, ...PLANS_ITALY, ...PLANS_ITALY2, ...PLANS_ITALY3, ...PLANS_JAPAN, ...PLANS_RUSSIA, ...PLANS_EUROPE, ...PLANS_EUROPE2, ...PLANS_EUROPE3, ...PLANS_EUROPE4, ...PLANS_GERMANY, ...PLANS_GERMANY2, ...PLANS_GERMANY3, ...PLANS_LATIN, ...PLANS_LATIN2]);
