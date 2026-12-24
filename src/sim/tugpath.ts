/** Ways across a crowded deck for small vehicles: a cost grid and the cheapest path through it. Ship-local metres. */
export type P2 = [number, number];
/** A rectangle to keep out of: middle, heading, half length, half width. `soft` makes it dear to cross instead of shut. */
export interface Block { x: number; y: number; r: number; l: number; w: number; soft?: number }
const S = 1.25;
export class Grid {
  x0: number; y0: number; nx: number; ny: number; base: Float32Array;
  constructor(x0: number, y0: number, x1: number, y1: number, open: (x: number, y: number) => boolean) {
    this.x0 = x0; this.y0 = y0; this.nx = Math.ceil((x1 - x0) / S) + 1; this.ny = Math.ceil((y1 - y0) / S) + 1; this.base = new Float32Array(this.nx * this.ny); for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) this.base[j * this.nx + i] = open(x0 + i * S, y0 + j * S) ? 1 : Infinity;
  }
  private cell(x: number, y: number) { const i = Math.round((x - this.x0) / S), j = Math.round((y - this.y0) / S); return i < 0 || j < 0 || i >= this.nx || j >= this.ny ? -1 : j * this.nx + i; }
  /** What each cell costs to cross, keeping R clear of every block. */
  cost(blocks: Block[], R: number) {
    const { nx, ny } = this, c = this.base.slice();
    for (const q of blocks) {
      const m = q.soft ? 0 : R, C = Math.cos(q.r), N = Math.sin(q.r), ex = Math.abs(C) * q.l + Math.abs(N) * q.w + m, ey = Math.abs(N) * q.l + Math.abs(C) * q.w + m, i0 = Math.max(0, Math.ceil((q.x - ex - this.x0) / S)), i1 = Math.min(nx - 1, Math.floor((q.x + ex - this.x0) / S)), j0 = Math.max(0, Math.ceil((q.y - ey - this.y0) / S)), j1 = Math.min(ny - 1, Math.floor((q.y + ey - this.y0) / S));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * nx + i; if (c[k] === Infinity) continue; const dx = this.x0 + i * S - q.x, dy = this.y0 + j * S - q.y, u = Math.max(0, Math.abs(dx * C + dy * N) - q.l), v = Math.max(0, Math.abs(dy * C - dx * N) - q.w); if (u * u + v * v <= m * m) c[k] = q.soft ? Math.max(c[k], q.soft) : Infinity; }
    }
    return c;
  }
  /** Cheapest way from any of these points to any of those, or null. Gives way after every `n` cells. */
  *path(from: P2[], to: P2[], c: Float32Array, n: number): Generator<void, P2[] | null> {
    const { nx, ny } = this, As = from.map((p) => this.cell(...p)), Bs = to.map((p) => this.cell(...p)), ok = (k: number) => k >= 0 && c[k] !== Infinity, goals = Bs.filter(ok); if (!goals.length || !As.some(ok)) return null;
    const g = new Float32Array(nx * ny).fill(Infinity), prev = new Int32Array(nx * ny).fill(-1), done = new Uint8Array(nx * ny), heap: number[] = [], key: number[] = [], gs = goals.map((k) => [k % nx, Math.floor(k / nx)]);
    const h = (i: number, j: number) => { let m = Infinity; for (const [a, b] of gs) { const dx = Math.abs(i - a), dy = Math.abs(j - b); m = Math.min(m, Math.max(dx, dy) + 0.414 * Math.min(dx, dy)); } return m; };
    const push = (k: number, f: number) => { let i = heap.length; heap.push(k); key.push(f); while (i) { const p = (i - 1) >> 1; if (key[p] <= f) break; heap[i] = heap[p]; key[i] = key[p]; i = p; } heap[i] = k; key[i] = f; };
    const pop = () => { const top = heap[0], k = heap.pop()!, f = key.pop()!, n = heap.length; if (n) { let i = 0; for (;;) { let q = i * 2 + 1; if (q >= n) break; if (q + 1 < n && key[q + 1] < key[q]) q++; if (key[q] >= f) break; heap[i] = heap[q]; key[i] = key[q]; i = q; } heap[i] = k; key[i] = f; } return top; };
    As.forEach((k, e) => { if (ok(k) && e * 2 < g[k]) { g[k] = e * 2; push(k, e * 2 + h(k % nx, Math.floor(k / nx))); } }); let end = -1, count = 0;
    while (heap.length) {
      const k = pop(); if (done[k]) continue; done[k] = 1; if (goals.includes(k)) { end = k; break; } if (++count % n === 0) yield; const i = k % nx, j = Math.floor(k / nx);
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const I = i + di, J = j + dj; if (I < 0 || J < 0 || I >= nx || J >= ny) continue; const m = J * nx + I; if (done[m] || c[m] === Infinity) continue; const q = g[k] + (di && dj ? 1.414 : 1) * (c[m] + c[k]) / 2; if (q < g[m]) { g[m] = q; prev[m] = k; push(m, q + h(I, J)); } }
    }
    if (end < 0) return null; const l: P2[] = []; for (let k = end; k >= 0; k = prev[k]) l.push([this.x0 + (k % nx) * S, this.y0 + Math.floor(k / nx) * S]); l.reverse(); const first = As.indexOf(this.cell(...l[0])), last = Bs.indexOf(end); if (l.length < 2) l.push(l[0]); l[0] = from[first]; l[l.length - 1] = to[last]; yield;
    // Pull the string tight wherever the straight line is open.
    const line = (p: P2, q: P2) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(d / 0.6)); for (let i = 0; i <= n; i++) { const k = this.cell(p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n); if (k < 0 || c[k] !== 1) return false; } return true; };
    const o: P2[] = [l[0]]; let i = 0; while (i < l.length - 1) { let j = l.length - 1; while (j > i + 1 && !line(l[i], l[j])) j--; o.push(l[j]); i = j; } return o;
  }
}
