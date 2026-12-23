import { REFIT_USN } from './refit_usn.ts';
import { REFIT_WW1 } from './refit_ww1.ts';

/** Ships redrawn from measured drawings; they take the place of the earlier builders. */
export const REFIT = { ...REFIT_USN, ...REFIT_WW1 };
