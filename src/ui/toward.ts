/** One step of at most `d` from `at` to `to`, never past it. A machine with three shapes goes on to the third. */
export const toward = (at: number, to: number, d: number) => (to > at ? Math.min(to, at + d) : Math.max(to, at - d));
