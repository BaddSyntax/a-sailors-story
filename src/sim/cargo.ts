/* Parts of merchant and supply ships, for plans: ['q', kind, from, to, options]. Here is what they are called and how much
   room they take; render/merch_kit.ts draws them. Positions are percent from the stern, widths shares of the beam, heights metres. */

export type CargoKind =
  | /** block of cabins, `n` decks high, windows in rows; `wing` puts a wheelhouse on top */ 'house'
  | /** row of `n` hatches with their covers */ 'hatch'
  | /** containers stacked `n` high in their guides */ 'stack'
  | /** mast or pair of posts with cargo booms, at `from` */ 'derrick'
  | /** deck crane on its pedestal, at `from` */ 'crane'
  | /** pipes, manifold, tank lids and vents of a tanker */ 'tank'
  | /** domes of a gas carrier, `n` of them */ 'dome'
  | /** replenishment station: posts, beam and hose saddles, at `from` */ 'ras'
  | /** ramp folded up at the stern, or one down the ship's side */ 'ramp'
  | /** platform on posts, for helicopters or cargo */ 'pad'
  | /** strip painted or cut along the ship's side */ 'band'
  | /** row of `n` lifeboats at their davits */ 'boats'
  | /** row of ventilator boxes */ 'vents'
  | /** deck of a yacht: rounded and raked in front, one long band of dark glass, the deck above reaching out over the stern end (`l` metres). `rake` slopes the front */ 'tier'
  | /** swimming pool let into the deck */ 'pool'
  | /** mast of a modern sailing yacht at `from`: `top`, foot of the sail `z`, `l` length of the boom; `n` square sails on curved yards instead */ 'sail';
export interface CargoOpt {
  n?: number; /** share of the beam */ w?: number; /** sideways, share of the half beam; both sides unless `side` */ y?: number; side?: 1 | -1;
  /** height of one deck, a hatch, a post or a pad, m */ h?: number; /** top above water, m */ top?: number; /** foot above water; for a band its lower and upper edge */ z?: number | number[]; col?: number;
  /** what the sides of a house look like: cabin windows, open promenade, balconies or bare */ look?: 'win' | 'prom' | 'bal' | 'bare'; /** rounded front, and back */ r?: 1 | 2; /** each deck this much shorter at both ends than the one below, m */ step?: number; /** width of the wheelhouse with its wings, share of the beam */ wing?: number; /** wings open to the sky */ open?: 1; /** roof laid like the weather deck, for walking on */ deck?: 1;
  /** booms or jibs, m along the ship from the post, aft negative */ to?: number[]; /** head of the topmast above water, m */ tm?: number; /** booms raised, degrees */ up?: number;
  /** a catwalk this high over a tank deck, m */ walk?: number; /** covers: canvas over boards, or steel in panels, or panels that roll to the side */ kind?: 'canvas' | 'steel' | 'roll'; /** length of a boat or container, m */ l?: number; /** covered boats of the 1980s and later */ shut?: 1; /** how far a front slopes back, m */ rake?: number; /** stacks not all equally high */ rough?: 1; /** a braced tower, m along the ship */ d?: number; /** windows cut in a band instead of a solid strip: distance between them, m */ gap?: number;
}
export type CargoPart = ['q', CargoKind, number, number, CargoOpt?];
export interface Box { x0: number; x1: number; w0: number; w1: number; y: number; h: number; thin?: boolean; /** foot, when not the deck below */ from?: number; glass?: boolean; level?: number }
/** Containers of the ordinary sort, m. */
export const BOX = { w: 2.44, h: 2.59 };
/** Room the part takes, in metres. `X` turns percent into metres, `B` is half the beam, `top` the height of whatever lies at a point. */
export function boxesOf(q: CargoPart, X: (v: number) => number, B: number, top: (x: number, y: number) => number): Box[] {
  const [, k, a, b, o = {}] = q, x0 = X(a), x1 = X(b), w = (o.w ?? 0.8) * B, ys = o.y ? (o.side ? [o.side * o.y * B] : [o.y * B, -o.y * B]) : [0], z = typeof o.z === 'number' ? o.z : undefined, out: Box[] = [];
  switch (k) {
    case 'house': {
      const n = o.n ?? 1, h = o.h ?? 2.7, st = o.step ?? 0;
      for (const y of ys) { let from = z; if (st) for (let i = 0; i < n; i++) { out.push({ x0: x0 + st * i, x1: x1 - st * i, w0: w * (1 - 0.05 * i), w1: w * (1 - 0.05 * i), y, h, from, level: i }); from = undefined; } else out.push({ x0, x1, w0: w, w1: w, y, h: h * n, from }); }
      if (o.wing) { const c = x1 - st * n - 0.6, l = Math.min(9, (x1 - x0) * 0.7); out.push({ x0: c - l, x1: c, w0: Math.min(w, o.open ? w * 0.8 : 99), w1: Math.min(w, o.open ? w * 0.8 : 99), y: 0, h: 2.9, glass: true, level: 99 }); } break;
    }
    case 'hatch': for (const y of ys) out.push({ x0, x1, w0: w, w1: w, y, h: o.h ?? 1.4, thin: true }); break;
    case 'stack': for (const y of ys) out.push({ x0, x1, w0: w, w1: w, y, h: (o.n ?? 3) * BOX.h + 1.2, thin: true, from: z }); break;
    case 'derrick': { const p = (o.y ?? 0) * B; out.push({ x0: x0 - 2, x1: x0 + 2, w0: p + 1.6, w1: p + 1.6, y: 0, h: 2.4, thin: true }); break; }
    case 'crane': for (const y of ys) out.push({ x0: x0 - 1.4, x1: x0 + 1.4, w0: 1.4, w1: 1.4, y, h: Math.max(1, (o.top ?? 20) - top(x0, y)), thin: true }); break;
    case 'tank': out.push({ x0, x1, w0: B * 0.25, w1: B * 0.25, y: 0, h: o.walk ? o.walk + 0.2 : 1.1, thin: true }); break;
    case 'dome': { const n = o.n ?? 5, s = (x1 - x0) / n; for (let i = 0; i < n; i++) out.push({ x0: x0 + s * i + 1, x1: x0 + s * (i + 1) - 1, w0: s * 0.46, w1: s * 0.46, y: 0, h: o.h ?? 16, thin: true }); break; }
    case 'ras': for (const y of ys) out.push({ x0: x0 - (o.d ?? 1.4) / 2 - 0.4, x1: x0 + (o.d ?? 1.4) / 2 + 0.4, w0: 0.9, w1: 0.9, y, h: Math.max(1, (o.top ?? 20) - top(x0, y)), thin: true }); break;
    case 'pad': out.push({ x0, x1, w0: w, w1: w, y: ys[0], h: 0.5, from: (z ?? top((x0 + x1) / 2, 0) + (o.h ?? 4)) - 0.5 }); break;
    case 'tier': for (const y of ys) out.push({ x0, x1, w0: w, w1: w, y, h: o.h ?? 3, from: z }); break;
    case 'pool': for (const y of ys) out.push({ x0, x1, w0: w, w1: w, y, h: 0.4, thin: true }); break;
    case 'sail': out.push({ x0: x0 - 1, x1: x0 + 1, w0: 1, w1: 1, y: 0, h: 2, thin: true }); break;
    case 'vents': for (const y of ys) out.push({ x0, x1, w0: 1.1, w1: 1.1, y, h: o.h ?? 2.2, thin: true }); break;
  }
  return out;
}
