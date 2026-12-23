/** Launch cell positions within a vertical launcher, in metres from the middle of the mount. Shared by the
 *  simulation (where the missile leaves the ship) and the models (which hatch swings open). */
const grid = (nx: number, ny: number, px: number, py: number, gapY = 0): [number, number][] => { const o: [number, number][] = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) o.push([(i - (nx - 1) / 2) * px, (j - (ny - 1) / 2) * py + (j < ny / 2 ? -gapY : gapY)]); return o; };
const mk41 = grid(8, 8, 1.06, 0.72, 0.28).filter((_, i) => i !== 24 && i !== 25 && i !== 32);
const deal = (c: [number, number][]) => { const n = c.length, step = n > 40 ? 13 : 7; return c.map((_, i) => c[(i * step) % n]); };
const m41 = deal(mk41), m29 = deal(grid(8, 4, 1.06, 0.72, 0.28).filter((_, i) => i !== 12 && i !== 13 && i !== 16));
export const CELLS: Record<string, [number, number][]> = {
  sm2vls: m41.slice(0, 45), tasm16: m41.slice(45), sm2b: m29.slice(0, 21), vlasroc8: m29.slice(21), san6s: grid(4, 2, 5, 5),
  tasm61: m41.slice(0, 45), vlasroc: m41.slice(45),
  sm2c: deal(grid(8, 4, 1.06, 0.72, 0.28)), sm6: deal(grid(8, 3, 1.06, 0.72)), essm: grid(8, 1, 1.06, 0.72), mst: grid(6, 2, 1.06, 0.8), aster30: deal(grid(8, 4, 0.95, 0.95, 0.2)), aster15: grid(8, 2, 0.95, 0.7), redut: deal(grid(8, 4, 0.95, 0.95, 0.2)), kalibr: grid(4, 2, 1.1, 1.1), tsirkon: grid(4, 2, 1.1, 1.1), oniks: grid(6, 4, 1.7, 1.2), hhq9: deal(grid(8, 6, 1.15, 1.05, 0.3)), yj18: deal(grid(8, 4, 1.15, 1.05)), yj21: grid(8, 1, 1.15, 1), granit24: grid(12, 2, 3.4, 11.6),
  tasmcap: grid(6, 2, 1.35, 1.7), ssn7: grid(4, 1, 3.3, 1), ssn19: grid(5, 4, 4.15, 3.55), san6: grid(4, 3, 3.7, 4.5), san9: grid(2, 2, 2.9, 2.9),
  mk48vls: grid(8, 2, 0.95, 1.5), mk57: grid(4, 1, 1.05, 1), seaceptor: grid(8, 4, 0.62, 0.62), seawolfvl: grid(8, 4, 0.62, 0.62), aster15q: grid(4, 2, 0.95, 0.95, 0.15), uksk: grid(4, 2, 1.1, 1.1, 0.1), shtilvl: grid(6, 2, 0.95, 0.95), hhq16: deal(grid(8, 4, 0.95, 0.95, 0.2)), barak1: grid(4, 2, 0.6, 0.6), barak8: grid(4, 2, 0.8, 0.8), brahmos: grid(4, 2, 1.1, 1.1, 0.1),
};
export const cellOf = (id: string, k: number): [number, number] => { const c = CELLS[id]; return c ? c[k % c.length] : [0, 0]; };
