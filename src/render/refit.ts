import { Slip } from './slip.ts';
import { REFIT_RN } from './refit_rn.ts';
import { REFIT_IJN } from './refit_ijn.ts';
import { REFIT_CV } from './refit_cv.ts';
import { REFIT_DESIGN } from './refit_design.ts';
import { REFIT_IJN2 } from './refit_ijn2.ts';
import { REFIT_KM } from './refit_km.ts';
import { REFIT_SMALL } from './refit_small.ts';
import { REFIT_USN } from './refit_usn.ts';
import { REFIT_WW1 } from './refit_ww1.ts';
import { REFIT_WW1B } from './refit_ww1b.ts';

/** Ships redrawn from measured drawings; they take the place of the earlier builders. */
const ALL = { ...REFIT_IJN, ...REFIT_IJN2, ...REFIT_RN, ...REFIT_KM, ...REFIT_USN, ...REFIT_CV, ...REFIT_SMALL, ...REFIT_WW1, ...REFIT_WW1B, ...REFIT_DESIGN };
export const REFIT = Object.fromEntries(Object.entries(ALL).map(([id, e]) => [id, { ...e, f: (c: Parameters<typeof e.f>[0]) => { const y = e.f(c); if (y instanceof Slip) y.finish(); return y; } }]));
