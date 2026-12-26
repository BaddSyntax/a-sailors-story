import type { DeckPlane, DeckSpec } from '../sim/deck.ts';

/* Movements in the hangar of the aircraft that start through the bow. The ship only counts who is down there; this shows how they get from the lift to their places and from there to the catapult. */
interface Seat { x: number; y: number; z: number; way: [number, number][] }
/** m/s on the floor and of the lift */
const DRIVE = 2.4, RISE = 1.6;
export class Nest {
  /** beds this side of the wall, nearest the bow first, port and starboard */ private beds: [number, number][][]; private rows: Seat[][] = [[], []]; /** behind the door in the wall */ private back = -1; private lift: Seat | null = null; private waiting = 0; private up = 0; private n = 0; private ready = -1; private lead: { way: [number, number][]; t: number } | null = null;
  readonly x: number; private door: number; private lo: number; private hi: number;
  constructor(s: DeckSpec) { const h = s.hangar, n = h.nest!; this.door = h.annex!.x1 + 0.3; this.x = this.door + 11.2; this.lo = n.z; this.hi = h.z; this.beds = [1, -1].map((e) => n.beds.filter((b) => b.y * e > 0 && b.x > this.door).map((b): [number, number] => [b.x, b.y]).sort((a, b) => b[0] - a[0])); }
  /** Height of the lift above its own floor. */
  get plate() { return this.up; }
  /** `n` stand below, not counting `who` on the catapult, which stands at x. */
  step(dt: number, n: number, who: DeckPlane | undefined, jump = false) {
    const free = () => { const k = this.rows[0].length <= this.rows[1].length ? 0 : 1; return this.rows[k].length < this.beds[k].length ? k : -1; };
    if (this.back < 0 || jump || Math.abs(n - this.n) > 4) { this.rows = [[], []]; this.back = n; this.lift = null; this.waiting = this.up = 0; this.lead = null; for (let k = free(); k >= 0 && this.back > 0; k = free()) { const [x, y] = this.beds[k][this.rows[k].length]; this.rows[k].push({ x, y, z: this.lo, way: [] }); this.back--; } this.n = n; this.ready = who?.id ?? -1; }
    let more = n - this.n; this.n = n; const id = who?.id ?? -1;
    if (id !== this.ready) { this.ready = id; this.lead = null; if (who && more < 0) { const from: [number, number][] = [[this.x, 0], [who.x, 0]]; if (this.back > 0) { this.back--; from.unshift([this.door - 12, 0]); } else { const l = this.rows[0].length >= this.rows[1].length ? this.rows[0] : this.rows[1], q = l.pop(); if (q) from.unshift([q.x, q.y], [this.x, q.y]); } more++; this.lead = { way: from, t: 0 }; } }
    if (more > 0) this.waiting += more; for (; more < 0; more++) { if (this.back > 0) this.back--; else (this.rows[0].length >= this.rows[1].length ? this.rows[0] : this.rows[1]).pop(); }
    if (this.lead) { this.lead.t += dt; if (this.lead.t > 8 || !who || who.v > 0) this.lead = null; }
    /* one at a time on the floor by the lift */ const busy = this.rows.some((l) => l.some((q) => q.way.length)) || !!this.lead, place = (q: Seat, k: number) => { const b = this.beds[k][this.rows[k].length]; q.way = [[this.x, b[1]], b]; this.rows[k].push(q); };
    if (!this.lift && this.waiting) { if (busy) this.up = Math.max(0, this.up); else if ((this.up = Math.min(this.hi - this.lo, this.up + RISE * dt)) >= this.hi - this.lo) { this.waiting--; this.lift = { x: this.x, y: 0, z: this.hi, way: [] }; } }
    else if (this.lift) { const q = this.lift; if (!q.way.length && this.up > 0) { this.up = Math.max(0, this.up - RISE * dt); q.z = this.lo + this.up; } else if (!q.way.length) { const k = free(); if (k >= 0) { this.lift = null; place(q, k); } else q.way = [[this.door - 12, 0]]; } else if (this.go(q, dt)) { this.lift = null; this.back++; } }
    else if (!busy && this.back > 0) { const k = free(); if (k >= 0) { this.back--; const q: Seat = { x: this.door - 12, y: 0, z: this.lo, way: [] }; place(q, k); q.way.unshift([this.x, 0]); } }
    for (const l of this.rows) for (const q of l) this.go(q, dt);
  }
  private go(q: Seat, dt: number) { let m = DRIVE * dt; while (q.way.length && m > 0) { const [x, y] = q.way[0], d = Math.hypot(x - q.x, y - q.y); if (d <= m) { q.x = x; q.y = y; m -= d; q.way.shift(); } else { q.x += ((x - q.x) / d) * m; q.y += ((y - q.y) / d) * m; m = 0; } } return !q.way.length; }
  /** Everybody to be drawn, apart from the one on the catapult. */
  seats(): { x: number; y: number; z: number }[] { return [...this.rows[0], ...this.rows[1], ...(this.lift ? [this.lift] : [])].filter((q) => q.x > this.door - 11.9); }
  /** Where the one that is brought to the catapult is by now. */
  onWay(p: DeckPlane): { x: number; y: number } { if (!this.lead) return p; const w = this.lead.way, k = this.lead.t / 8, L = w.slice(1).map((b, i) => Math.hypot(b[0] - w[i][0], b[1] - w[i][1])), all = L.reduce((a, b) => a + b, 0); let d = k * k * (3 - 2 * k) * all; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const t = d / L[i]; return { x: w[i][0] + (w[i + 1][0] - w[i][0]) * t, y: w[i][1] + (w[i + 1][1] - w[i][1]) * t }; } d -= L[i]; } return p; }
}
