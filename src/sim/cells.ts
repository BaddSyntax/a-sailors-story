/** Launch cell positions within a vertical launcher, in metres from the middle of the mount. Shared by the
 *  simulation (where the missile leaves the ship) and the models (which hatch swings open). */
const grid = (nx: number, ny: number, px: number, py: number, gapY = 0): [number, number][] => { const o: [number, number][] = []; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) o.push([(i - (nx - 1) / 2) * px, (j - (ny - 1) / 2) * py + (j < ny / 2 ? -gapY : gapY)]); return o; };
/* Mk 41: a module is 2.62 m along the ship and 3.2 m across, two rows of four cells athwartships with the exhaust
 * uptake between them. Modules stand two abreast. The reloading crane takes three cells of one row. */
export const MK41 = { l: 2.62, w: 3.2, row: 0.8, col: 0.76 };
/** Module centres: `n` along the ship, `m` abreast, first the foremost, port side first. */
export const modules = (n: number, m: number): [number, number][] => { const o: [number, number][] = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) o.push([((n - 1) / 2 - i) * MK41.l, ((m - 1) / 2 - j) * MK41.w]); return o; };
const fill = (mods: [number, number][]) => mods.flatMap(([x, y]) => [1, -1].flatMap((s) => [1.5, 0.5, -0.5, -1.5].map((k): [number, number] => [x + s * MK41.row, y + k * MK41.col])));
const deal = (c: [number, number][]) => { const n = c.length, step = n > 40 ? 13 : 7; return c.map((_, i) => c[(i * step) % n]); };
/** Cells given up to the crane, counted from place `at` in the list. */
const craned = (c: [number, number][], at: number) => c.filter((_, i) => i < at || i > at + 2);
const m41 = deal(craned(fill(modules(4, 2)), 53)), m29 = deal(craned(fill(modules(2, 2)), 13)), three = fill(modules(2, 2).slice(0, 3));
/** Cells in a circle, as in the revolving launchers of Soviet descent. */
const ring = (n: number, r: number) => Array.from({ length: n }, (_, k): [number, number] => [Math.cos((k * 2 * Math.PI) / n) * r, Math.sin((k * 2 * Math.PI) / n) * r]);
const at = (ys: number[], n: number, px: number) => ys.flatMap((y) => Array.from({ length: n }, (_, i): [number, number] => [(i - (n - 1) / 2) * px, y]));
/** The four wide tubes for hypersonic missiles that took the place of the Zumwalt's forward gun. */
/** How far the deck over them is raised, m. */
export const CPS_DECK = 1.5;
export const CPS_TUBES: [number, number][] = [[2.6, 1.75], [-2.6, -1.75], [2.6, -1.75], [-2.6, 1.75]];
export const CELLS: Record<string, [number, number][]> = {
  sm2vls: m41.slice(0, 45), tasm16: m41.slice(45), sm2b: m29.slice(0, 21), vlasroc8: m29.slice(21), san6s: grid(4, 2, 5, 5),
  tasm61: m41.slice(0, 45), vlasroc: m41.slice(45),
  sm2c: deal(fill(modules(2, 2))), sm2d: deal(three), sm6: deal(fill(modules(3, 1))), mst24: deal(fill(modules(3, 1))), essm: fill(modules(1, 1)), asrocm: fill(modules(1, 1)), mst: fill(modules(3, 1)).filter((_, i) => i % 4 < 2).map(([x, y]) => [x, y - MK41.col]), /* three to a tube; one tube after another */ cps: [0, 1, 2].flatMap((k) => CPS_TUBES.map(([x, y]): [number, number] => [x + Math.cos(k * 2.0944) * 0.54, y + Math.sin(k * 2.0944) * 0.54])), mstvpt: [1.5, -1.5].flatMap((x) => [0, 1, 2, 3, 4, 5].map((k): [number, number] => [x + Math.cos(k * 1.0472) * 0.66, Math.sin(k * 1.0472) * 0.66])),
  aster30: deal(at([1.87, 0.43, -0.43, -1.87], 8, 0.65)), aster15: at([0.72, -0.72], 8, 0.65), redut: deal(grid(8, 4, 0.95, 0.95, 0.2)), kalibr: grid(4, 2, 1.1, 1.1), tsirkon: grid(4, 2, 1.1, 1.1), oniks: grid(6, 4, 1.7, 1.2), hhq9: deal(grid(8, 6, 1.15, 1.05, 0.3)), yj18: deal(grid(8, 4, 1.15, 1.05)), yj21: grid(8, 1, 1.15, 1), granit24: grid(12, 2, 3.4, 11.6),
  rifm: grid(3, 2, 3.6, 3.6), cdome: grid(5, 2, 0.44, 0.5), umkhonto: grid(4, 2, 0.55, 0.6),
  tasmcap: grid(6, 2, 1.35, 1.7), ssn7: grid(4, 1, 3.3, 1), ssn19: grid(5, 4, 4.15, 3.55), san6: grid(4, 3, 3.7, 4.5), san9: grid(2, 2, 2.9, 2.9),
  essm56: grid(2, 6, 1.3, 0.42), mk48vls: grid(8, 2, 0.95, 1.5), mk57: grid(4, 1, 1.02, 1), mk57sm2: grid(4, 1, 1.02, 1), mk57mst: grid(4, 1, 1.02, 1), mk57asr: grid(4, 1, 1.02, 1), seaceptor: grid(8, 4, 0.62, 0.62), seawolfvl: grid(8, 4, 0.62, 0.62), aster15q: at([0.72, -0.72], 4, 0.65), uksk: grid(4, 2, 1.1, 1.1, 0.1), shtilvl: grid(6, 2, 0.95, 0.95), hhq16: deal(grid(8, 4, 0.95, 0.95, 0.2)), barak1: grid(4, 2, 0.6, 0.6), barak8: grid(4, 2, 0.8, 0.8), brahmos: grid(4, 2, 1.1, 1.1, 0.1),
  aster30q: at([0.72, -0.72], 4, 0.65), micavl: grid(4, 2, 0.62, 0.62, 0.1), mdcn: at([0.8, -0.8], 4, 0.72), sm2q: fill(modules(1, 1)), tc2n: grid(4, 2, 0.75, 0.75), hhq16q: grid(4, 2, 0.95, 0.95, 0.2), sayyad: grid(3, 2, 1, 1), navvab: grid(4, 2, 0.6, 0.6), hyunmoo: grid(3, 2, 2.1, 1.9),
  hhq9r: ring(6, 0.82), rifm8: ring(1, 0.9), hhq9u: deal(grid(4, 4, 1.15, 1.05)), yj18u: grid(4, 4, 1.15, 1.05), haegung: grid(4, 2, 0.8, 0.8), redshark: grid(4, 2, 0.8, 0.8),
};
/** Evolved Sea Sparrows lie four to a cell of the common launchers. */
export const packOf = (id: string) => (id === 'essm' || id === 'mk57' ? 4 : 1);
/** A launcher part of whose cells hold something else is called "missile@launcher:from-to". */
export const partOf = (id: string) => { const m = /^(\w+)@(\w+):(\d+)-(\d+)$/.exec(id); return m ? { w: m[1], old: m[2], a: +m[3], b: +m[4] } : null; };
/** Which cell, and so which hatch, round number `k` comes out of; every cell in turn. */
export const lidOf = (id: string, k: number) => (CELLS[id] ? Math.floor(k / packOf(id)) % CELLS[id].length : 0);
export const cellOf = (id: string, k: number): [number, number] => { const c = CELLS[id]; if (!c) return [0, 0]; const [x, y] = c[lidOf(id, k)]; if (packOf(id) === 1) return [x, y]; const q = k % 4; return [x + (q < 2 ? 0.15 : -0.15), y + (q % 2 ? 0.15 : -0.15)]; };
