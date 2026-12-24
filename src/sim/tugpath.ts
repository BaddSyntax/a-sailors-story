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
  /** Cheapest way from a to b, or null. */
  path(a: P2, b: P2, c: Float32Array): P2[] | null {
    const { nx, ny } = this, A = this.cell(...a), B = this.cell(...b); if (A < 0 || B < 0) return null;
    if (c[A] === Infinity || c[B] === Infinity) return null;
    const g = new Float32Array(nx * ny).fill(Infinity), from = new Int32Array(nx * ny).fill(-1), done = new Uint8Array(nx * ny), heap: number[] = [], key: number[] = [], bi = B % nx, bj = Math.floor(B / nx);
    const h = (k: number) => { const dx = Math.abs((k % nx) - bi), dy = Math.abs(Math.floor(k / nx) - bj); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
    const push = (k: number, f: number) => { let i = heap.length; heap.push(k); key.push(f); while (i) { const p = (i - 1) >> 1; if (key[p] <= f) break; heap[i] = heap[p]; key[i] = key[p]; i = p; } heap[i] = k; key[i] = f; };
    const pop = () => { const top = heap[0], k = heap.pop()!, f = key.pop()!, n = heap.length; if (n) { let i = 0; for (;;) { let q = i * 2 + 1; if (q >= n) break; if (q + 1 < n && key[q + 1] < key[q]) q++; if (key[q] >= f) break; heap[i] = heap[q]; key[i] = key[q]; i = q; } heap[i] = k; key[i] = f; } return top; };
    g[A] = 0; push(A, h(A));
    while (heap.length) {
      const k = pop(); if (done[k]) continue; done[k] = 1; if (k === B) break; const i = k % nx, j = Math.floor(k / nx);
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const I = i + di, J = j + dj; if (I < 0 || J < 0 || I >= nx || J >= ny) continue; const n = J * nx + I; if (done[n] || c[n] === Infinity) continue; const q = g[k] + (di && dj ? 1.414 : 1) * (c[n] + c[k]) / 2; if (q < g[n]) { g[n] = q; from[n] = k; push(n, q + h(n)); } }
    }
    if (!done[B]) return null; const l: P2[] = []; for (let k = B; k >= 0; k = from[k]) l.unshift([this.x0 + (k % nx) * S, this.y0 + Math.floor(k / nx) * S]); l[0] = a; l[l.length - 1] = b;
    // Pull the string tight wherever the straight line is open.
    const line = (p: P2, q: P2) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(d / 0.6); for (let i = 0; i <= n; i++) { const k = this.cell(p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n); if (k < 0 || c[k] !== 1) return false; } return true; };
    const o: P2[] = [l[0]]; let i = 0; while (i < l.length - 1) { let j = l.length - 1; while (j > i + 1 && !line(l[i], l[j])) j--; o.push(l[j]); i = j; } return o;
  }
}
