import { skinFor } from './tailcode.ts';
import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { ShipModel } from './shipmodel.ts';
import { CUTS } from './shipmodel.ts';
import { plane, planeMaterial } from './planes.ts';
import { wearing } from './airmarks.ts';
import { PLANES } from '../sim/planedefs.ts';
import { GEAR } from '../sim/floatgear.ts';
import { SHEDS } from '../sim/sheds.ts';
import { specOf } from '../sim/deck.ts';
import { hullAt } from '../sim/shipdef.ts';
import type { ShipClass } from '../sim/shipdef.ts';

/** A hangar, or one bay of it, as it lies in the ship: from aft to forward, middle, half width, floor and clear height, ship metres. */
export interface Hold { x0: number; x1: number; y: number; half: number; z: number; h: number }
/** Hangars of battleships and cruisers with floatplanes, inside the houses beside their catapults or under the quarterdeck. */
const pair = (x0: number, x1: number, y: number, half: number, z: number, h: number): Hold[] => [1, -1].map((s) => ({ x0, x1, y: s * y, half, z, h }));
const BISMARCK: Hold[] = [...pair(-7.8, 3.8, 9.1, 2.9, 7.8, 5.1), { x0: -30, x1: -17.4, y: 0, half: 6.2, z: 7.8, h: 4.2 }];
export const HOLDS: Record<string, Hold[]> = {
  bismarck: BISMARCK, tirpitz: BISMARCK, belfast: pair(23.6, 36, 6, 2.9, 4.6, 4.3), princewales: pair(-3.8, 8.4, 7.2, 3, 6.5, 6.6),
  scharnhorst: [{ x0: -40.6, x1: -19.4, y: 0, half: 6.2, z: 7.8, h: 4.7 }], prinzeugen: [{ x0: -18.6, x1: 1.6, y: 0, half: 5, z: 5.8, h: 5.5 }], sanfrancisco: [{ x0: -46.4, x1: -33.4, y: 0, half: 6.3, z: 4.5, h: 5.8 }],
  cleveland: [{ x0: -82.4, x1: -61.4, y: 0, half: 5.6, z: 2.2, h: 4.8 }], baltimore: [{ x0: -94, x1: -70, y: 0, half: 5.8, z: 2.4, h: 4.8 }], brooklyn: [{ x0: -85.6, x1: -63.4, y: 0, half: 5.6, z: 2.8, h: 4.8 }], yamato: [{ x0: -112, x1: -84, y: 0, half: 8.2, z: 2.6, h: 5 }],
  alaska: pair(2.2, 14.6, 5.4, 2.5, 7.25, 5.3), h44: pair(-72.4, -59.2, 13.4, 3.9, 6.6, 6.3),
};
/** Helicopters side by side in the hangar under a flight deck: three where there are many. */
export const abreast = (c: ShipClass) => (c.air!.reduce((a, [, k]) => a + k, 0) > 4 ? 3 : 1);
/** Where the roof lies well above the doors: its height. */
const ROOF: Record<string, number> = { bunkerhill: 16, ticonderoga: 16, perry: 9.7, ohperry: 9.7 };
/** The bays of a ship that has them; none for a carrier, whose whole hangar deck is laid open, or a ship without a hangar. */
export function holdsOf(c: ShipClass): Hold[] {
  const sp = c.air?.length ? specOf(c.id) : undefined; if (sp && !sp.small) return [];
  if (sp) { const s = SHEDS[c.id], n = c.air!.reduce((a, [, k]) => a + k, 0); if (s.door !== undefined) return s.ys.map((y) => ({ x0: s.door!, x1: s.door! + (s.deep ?? 15.6), y, half: s.w! / 2, z: s.z, h: (ROOF[c.id] ?? s.z + s.h!) - s.z })); const l = sp.lifts[0].x, x1 = l + 6.6 + (Math.ceil(n / abreast(c)) - 1) * sp.hangar.step; return [{ x0: l - 6.6, x1, y: 0, half: Math.min(sp.hangar.half - 1, 6), z: sp.hangar.z, h: Math.max(sp.z, hullAt(c, l - 6.6).z, hullAt(c, x1).z) - sp.hangar.z + 0.02 }]; }
  const G = GEAR[c.id]?.shed, a = c.air?.[0]; if (G && a) { const s = Math.sign(G.x - G.door), l = a[1] * (PLANES[a[0]].len + 0.7) + 0.8, e = G.door + s * l; return [{ x0: Math.min(G.door, e), x1: Math.max(G.door, e), y: 0, half: 1.75, z: GEAR[c.id].cats[0].z - 0.35, h: 1.5 }]; }
  return a ? HOLDS[c.id] ?? [] : [];
}
/** Can one look into a hangar aboard her? */
export const hasHangar = (c: ShipClass) => { const sp = c.air?.length ? specOf(c.id) : undefined; return !!(sp && !sp.small) || holdsOf(c).length > 0; };

const FLOOR = hex(0x4d565b), WALL = hex(0x96a1a5), LINE = hex(0xb49a3a), GEAR_COL = hex(0x5d6a55), geos = new Map<string, { g: THREE.BufferGeometry; b: THREE.Box3 }>(), NONE = new THREE.Matrix4().makeScale(0, 0, 0); let mat: THREE.MeshStandardMaterial | null = null;
const folded = (id: string) => { let q = geos.get(id); if (!q) { const g = plane(id, 'folded').build(); g.computeBoundingBox(); geos.set(id, (q = { g, b: g.boundingBox! })); } return q; };
/** Places for `n` aircraft so long and wide in one bay, nose towards the bow: as many as fit. */
export function berths(h: Hold, n: number, l: number, w: number): [number, number][] {
  const X = h.x1 - h.x0 - 0.5, Y = h.half * 2 - 0.3, cols = Math.max(1, Math.floor((X + 0.4) / (l + 0.4))), rows = Math.max(1, Math.floor((Y + 0.3) / (w + 0.3))), m = Math.min(n, cols * rows), out: [number, number][] = [], used = Math.min(rows, Math.ceil(m / cols));
  for (let i = 0; i < m; i++) { const c = i % cols, r = Math.floor(i / cols); out.push([h.x1 - 0.3 - l / 2 - (cols > 1 ? (c * (X - l)) / (cols - 1) : (X - l) / 2), h.y + (used > 1 ? (r / (used - 1) - 0.5) * (Y - w) : 0)]); } return out;
}

/** What would hang in the air once the mast or roof under it is cut away: from aft to forward, the same across, from below to above. `~` across: the same on the other side. */
const LOOSE: Record<string, [number, number, number, number, number, number, '~'?][]> = {
  bismarck: [[3.7, 6.2, 11.2, 12.2, 17.8, 20, '~'], [-30.8, -29.8, -0.4, 0.4, 36, 43]], belfast: [[29.8, 32.3, 2, 3.2, 19, 20.4, '~']], bremen: [[-23.6, -22.9, -0.8, 0.5, 11.2, 12.2]], leander: [[-14.3, -13.6, 2.8, 3.5, 14.8, 16.4, '~']],
  dezeven: [[-31.7, -28.6, 3.7, 4.4, 19, 23.3, '~'], [-39.5, -37.3, -1.1, 1.1, 5.2, 5.9]], rogov: [[-35, -33.7, -0.8, 0.8, 25.3, 30.2]], bunkerhill: [[-29.6, -14.3, 5.9, 6.7, 16.05, 24, '~'], [-15.2, -14.8, -5.9, 5.9, 19.3, 20], [-26, -25, -0.8, 0.8, 23.8, 25.4], [-30.5, -30.1, -0.8, 0.8, 16.3, 17.9]],
  alaska: [[8.2, 14.5, 7.88, 10.6, 12.7, 17, '~']],
  slava: [[-56.6, -56.2, -1.7, 1.7, 15.4, 17], [-59.6, -58.6, 3.1, 3.5, 11.8, 12.2]], daring: [[-46.7, -46.3, -1.7, 1.7, 14.5, 16.1]], kortenaer: [[-24.8, -23.8, -0.5, 0.5, 11.2, 14]], nanchang: [[-56.3, -55.6, 6.7, 8, 15.1, 22.7, '~']], sovremennyy: [[-18.8, -18.4, 3.4, 5, 23.2, 24.8, '~']],
  sanantonio: [[-29.9, -28, -1.1, 1.1, 10.6, 11]], argonaut82: [[-12.8, -10.6, 3.1, 4.1, 18.1, 20.9, '~']], speijk: [[-11.9, -10.3, -1.7, 1.7, 13.6, 19.7], [-13.1, -11.8, 3.1, 4.4, 18.4, 22.1, '~']],
};
LOOSE.tirpitz = LOOSE.bismarck;
/** All that is cut out of a ship to look into her hangar: the bays up to the sky, what stands on the wall between two of them, and what would be left hanging. */
export function opening(c: ShipClass): [number[], number[]][] {
  const H = holdsOf(c), out: [number[], number[]][] = H.map((h) => [[h.x0, h.y - h.half, h.z], [h.x1, h.y + h.half, 400]]);
  if (H.length === 2 && SHEDS[c.id]?.door !== undefined) { const [a, b] = H[0].y < H[1].y ? H : [H[1], H[0]]; out.push([[a.x0, a.y + a.half - 0.01, a.z + a.h + 0.05], [a.x1, b.y - b.half + 0.01, 400]]); }
  for (const [x0, x1, y0, y1, z0, z1, two] of LOOSE[c.id] ?? []) { out.push([[x0, y0, z0], [x1, y1, z1]]); if (two) out.push([[x0, -y1, z0], [x1, -y0, z1]]); } return out;
}

/** The hangar of a ship on show, laid open from above: what lies over it is cut away, and the rest of her stays as she is. */
export class HangarView {
  private m: ShipModel; private room = new THREE.Group(); private still = new THREE.Group(); private holds: Hold[]; private boxes: [number[], number[]][]; private flat: boolean; private on = false; private shown = -1; private own: THREE.BufferGeometry | null = null;
  constructor(m: ShipModel) {
    this.m = m; const c = m.c; this.holds = holdsOf(c); this.flat = !this.holds.length; mat ??= planeMaterial(); this.room.visible = false; this.room.add(this.still); m.body.add(this.room);
    if (this.flat) { const h = specOf(c.id)!.hangar; this.boxes = [[[-c.L, -200, h.z + 0.03], [c.L, 200, 400]]]; } else this.boxes = opening(c);
  }
  /** Middle of what is to be seen, and how much of it there is, m. */
  get focus() { const b = this.flat ? [specOf(this.m.c.id)!.hangar].map((h) => (this.at ? [h.nest!.x0, h.nest!.x1 + 60, h.nest!.z] : [h.x0, h.x1, h.z]))[0] : [Math.min(...this.holds.map((h) => h.x0)), Math.max(...this.holds.map((h) => h.x1)), this.holds[0].z]; const wide = this.flat ? 0 : Math.max(...this.holds.map((h) => Math.abs(h.y) + h.half)) * 1.5; return { x: (b[0] + b[1]) / 2, z: b[2] + 1, span: Math.max(b[1] - b[0], wide), flat: this.flat }; }
  /** What can be laid open one after another: the hangar, and one more below it on a ship that has two. */
  get names(): string[] { return this.flat && specOf(this.m.c.id)!.hangar.nest ? ['Hangar', 'Lower hangar'] : ['Hangar']; }
  /** which of them */ at = 0;
  /** The next one down. False when there is none, and it can be closed. */
  next() { if (!this.on || this.at + 1 >= this.names.length) return false; this.level(this.at + 1); return true; }
  private level(n: number) { this.at = n; if (!this.flat) return; const h = specOf(this.m.c.id)!.hangar; this.boxes[0][0][2] = (n ? h.nest!.z : h.z) + 0.03; if (this.m.deck) this.m.deck.low = n > 0; }
  get open() { return this.on; }
  set open(v: boolean) {
    if (v === this.on) return; this.on = v; this.level(0); const d = this.m.deck; this.room.visible = v && !this.flat; if (v && !this.own && !this.flat) this.build(); if (d) { d.cuts = v ? this.boxes : []; d.peek = v && !this.flat; d.rows = d.peek ? abreast(this.m.c) : 1; d.keel = v; d.hangar = v && this.flat; } else if (this.m.floats) this.m.floats.open = v ? (x, y, z) => !GEAR[this.m.c.id].shed && this.over(x, y, z) : null; if (!d) this.m.u.uCuts.value = 0; this.m.flags.root.children.forEach((f) => { f.visible = !v || !this.over(f.position.x, f.position.y, f.position.z); });
  }
  private over(x: number, y: number, z: number, r = 0.4) { return this.boxes.some(([a, b]) => x > a[0] - r && x < b[0] + r && y > a[1] - r && y < b[1] + r && z > a[2] + 0.5 - (a[2] > this.holds[0]?.z + 0.1 ? 0.7 : 0) && z < b[2] + r); }
  private build() {
    const g = new Geo(); for (const h of this.holds) {
      const l = h.x1 - h.x0, cx = (h.x0 + h.x1) / 2, t = 0.1; g.box(cx, h.y, h.z - 0.1, l, h.half * 2, 0.115, FLOOR, FLOOR, K.CANVAS); for (const s of [1, -1]) { g.box(cx, h.y + s * (h.half - t / 2), h.z, l, t, h.h, WALL, shade(WALL, 1.1)); for (let x = h.x0 + 1.4; x < h.x1 - 0.5; x += 2.2) g.box(x, h.y + s * (h.half - t - 0.06), h.z, 0.12, 0.12, h.h, shade(WALL, 0.85), WALL); g.box(cx, h.y + s * (h.half - t - 0.1), h.z + h.h * 0.72, l, 0.1, 0.1, shade(WALL, 0.7), WALL); }
      const door = GEAR[this.m.c.id]?.shed ? (GEAR[this.m.c.id].shed!.door > cx ? 1 : -1) : SHEDS[this.m.c.id]?.door !== undefined ? -1 : 0; for (const s of [1, -1]) if (s !== door) g.box(s > 0 ? h.x1 - t / 2 : h.x0 + t / 2, h.y, h.z, t, h.half * 2, h.h, WALL, shade(WALL, 1.1));
      if (h.half > 2) { g.box(cx, h.y, h.z + 0.016, l - 1, 0.12, 0.01, LINE, LINE, K.CANVAS); for (const s of [1, -1]) g.box(h.x1 - 0.65, h.y + s * (h.half - 0.75), h.z, 0.7, 0.9, 1.5, GEAR_COL, shade(GEAR_COL, 1.2)); }
    }
    this.own = g.build(); const r = new THREE.Mesh(this.own, mat!); r.castShadow = r.receiveShadow = true; this.room.add(r);
  }
  /** Floatplanes stowed below, `n` of each type. */
  private stock(below: Record<string, number>, least: number) {
    const L = Object.entries(below).flatMap(([t, n]) => Array.from({ length: n }, () => t)); while (L.length < least) L.push(this.m.c.air![0][0]); if (L.length === this.shown) return; this.shown = L.length; this.still.clear(); const c = this.m.c, sub = !!GEAR[c.id].shed;
    const size = L.map((t) => folded(skinFor(t, c))), l = Math.max(...size.map((q) => q.b.max.x - q.b.min.x), 1), w = Math.max(...size.map((q) => q.b.max.y - q.b.min.y), 1); let k = 0;
    // Bays are filled in turn, and in a submarine the innermost aircraft is the last to leave.
    const all = this.holds.map((h) => berths(h, L.length, l, w).map((p) => ({ p, h }))), order: { p: [number, number]; h: Hold }[] = []; for (let i = 0; all.some((a) => a[i]); i++) for (const a of all) if (a[i]) order.push(a[i]); if (sub) { const d = GEAR[c.id].shed!.door; order.sort((a, b) => Math.abs(b.p[0] - d) - Math.abs(a.p[0] - d)); }
    for (const { p, h } of order) { const q = size[k++]; if (!q) break; const m = new THREE.Mesh(q.g, mat!); m.castShadow = m.receiveShadow = true; m.position.set(p[0] - (q.b.max.x + q.b.min.x) / 2, p[1], h.z + 0.02 - q.b.min.z + (sub ? 0.33 : 0)); this.still.add(m); }
  }
  /** After everything has been put in its place: takes away what stands over the opening. */
  step(below?: Record<string, number>) {
    if (!this.on) return; const m = this.m, z = (im: THREE.InstancedMesh | null | undefined, i: number) => { if (im) { im.setMatrixAt(i, NONE); im.instanceMatrix.needsUpdate = true; } };
    if (!m.deck) { const u = m.u; this.boxes.slice(0, CUTS).forEach(([a, b], i) => { u.uCutA.value[i].set(a[0], a[1], a[2]); u.uCutB.value[i].set(b[0], b[1], b[2]); }); u.uCuts.value = this.boxes.length; this.stock(below ?? {}, GEAR[m.c.id].shed ? 0 : 1); }
    for (const g of m.groups) g.idx.forEach((mi, i) => { const d = m.c.mounts[mi]; if (!this.over(d.x, d.y, d.z)) return; z(g.base, i); const n = g.model.ys.length, k = g.model.cells?.length ?? 0; for (let j = 0; j < n; j++) z(g.barrel, i * n + j); for (let j = 0; j < k; j++) z(g.lids, i * k + j); for (const q of g.doors) z(q, i); });
    for (const q of m.spins) if (this.over(q.s.x, q.s.y, q.s.z)) { z(q.im, 0); z(q.tip, 0); }
  }
  dispose() { this.open = false; this.own?.dispose(); this.room.removeFromParent(); }
}
