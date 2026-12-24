import type { Plan } from './shipplan.ts';
import { PLANS_SOVIET_VARIANTS } from './plans_soviet_variants.ts';
import { PLANS_SOVIET_VARIANTS2 } from './plans_soviet_variants2.ts';
import { PLANS_SOVIET_DESTROYERS } from './plans_soviet_destroyers.ts';
import { PLANS_SOVIET_CRUISERS } from './plans_soviet_cruisers.ts';
import { PLANS_SOVIET_MODERN } from './plans_soviet_modern.ts';

/** All Russian and Soviet ships of the fourth round, and their neighbours'. */
export const PLANS_SOVIET: Plan[] = [...PLANS_SOVIET_VARIANTS, ...PLANS_SOVIET_VARIANTS2, ...PLANS_SOVIET_DESTROYERS, ...PLANS_SOVIET_CRUISERS, ...PLANS_SOVIET_MODERN];
