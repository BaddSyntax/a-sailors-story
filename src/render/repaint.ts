/* A ship of a class can be shown under a sister's number. The hull is built as always, with the number set here first. */
let to: string | null = null, from = '';
const figures = (t: string) => t.replace(/\D/g, '');
/** Run `make` with the hull number `now` in the place of the class ship's own, `was`. */
export function numbered<T>(was: string, now: string | undefined, make: () => T): T { if (now === undefined) return make(); to = now; from = figures(was); try { return make(); } finally { to = null; from = ''; } }
/** What to paint where the hull number goes. `can` tells which signs that lettering has. */
export function hullText(t: string, can: (ch: string) => boolean = () => true): string { if (to === null) return t; const f = figures(to); if (!f) return ''; if (/^\d+$/.test(t)) return f; const s = to.replace(/[^A-Z0-9]/g, ''); return [...s].every(can) ? s : f; }
/** Figures on a deck or an island: the hull number if that is what they were, or else a spot or the like, which stays. */
export const deckText = (t: string) => (to !== null && from && figures(t) === from ? figures(to) : t);
