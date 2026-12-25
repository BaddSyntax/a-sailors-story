import type { ShipClass } from './shipdef.ts';

/** One air group a ship carried, or was meant to carry. The first choice is always what her plan gives. */
export interface Wing { /** short name for the menu: "CVW-11", "Falklands", "Trials" */ name: string; year?: number; air: [string, number][]; /** never embarked: a trial or a proposal */ trial?: boolean; /** worked out, not from a source: shown in red */ assumed?: boolean; note?: string }

/** Other air groups of a ship, beside the one in her plan. */
export const WINGS: Record<string, Wing[]> = {};
/** Ships whose own air group (`air` in the plan) is an estimate. */
export const GUESSED_AIR = new Set<string>([]);

/** All groups she can be shown with, her own first. */
export const wingsOf = (c: ShipClass): Wing[] => (!c.air?.length ? [] : [{ name: 'As built into the game', year: c.year, air: c.air, assumed: GUESSED_AIR.has(c.id) }, ...(WINGS[c.id] ?? [])]);
