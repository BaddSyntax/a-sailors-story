import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { ShipModel } from './shipmodel.ts';
import { CUTS, loneUniforms, shipMaterial } from './shipmodel.ts';
import { setTilt, stowed, tank, tilting, truck } from './landinglayer.ts';
import type { Landing } from '../sim/landing.ts';
import { AMPH, CRAFT } from '../sim/landing.ts';
import { hullAt } from '../sim/shipdef.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { HOLDS } from '#extra/holds.ts';
import { standing } from './decklayer.ts';
import { planeMaterial } from './planes.ts';

/* A look into a landing ship: the dock with her craft afloat in it and the vehicle deck, laid open by taking away everything above them. */

/** One stretch of deck: from aft to forward, half width, floor. */
export interface Room { x0: number; x1: number; half: number; z: number }
export interface Plan { /** dock that can be flooded */ dock: Room | null; /** for tanks and lorries */ cars: Room | null; /** where the ship is cut open */ top: number; /** height of the water in the dock, 0 when it is kept dry */ water: number }
/** Things standing in a room: what, where, and its floor. */
export interface Stand { kind: string; x: number; y: number; len: number; wide: number; wet: boolean }
const FLOOR = hex(0x5b5548), WALL = hex(0x8a959c), PLATE = hex(0x78848b), LINE = hex(0xb9a24a), NONE = new THREE.Matrix4().makeScale(0, 0, 0), CAR = { tank: [7, 3.4], truck: [6.6, 2.6] } as Record<string, [number, number]>;

export const hasWell = (c: ShipClass) => (!AMPH[c.id] && !!HOLDS[c.id]) || !!AMPH[c.id]?.dock && (!AMPH[c.id].dock!.run || !!HOLDS[c.id]);
export function planOf(c: ShipClass): Plan {
  if (!AMPH[c.id]) return { dock: null, cars: null, top: HOLDS[c.id].levels[0].top, water: 0 };
  const d = AMPH[c.id].dock!, L = c.L, wl = (a: number, b: number) => { let w = 99; for (let i = 0; i <= 12; i++) { const x = a + ((b - a) * i) / 12; w = Math.min(w, hullAt(c, x, true).hb, hullAt(c, x).hb); } return w; }, low = (a: number, b: number) => { let z = 99; for (let i = 0; i <= 12; i++) z = Math.min(z, hullAt(c, a + ((b - a) * i) / 12).z); return z; };
  if (d.at === 'bow') { const x0 = d.flat ? d.x - d.deep : Math.min(d.x - d.deep, -L * 0.28), x1 = d.flat ? d.x : d.x - 7, back = d.flat ? x1 : Math.max(x0 + 8, x1 - 8), half = Math.max(d.half, Math.min(wl(x0, back) - 1.3, c.B * 0.36)); return { dock: null, cars: { x0, x1: back, half, z: d.z }, top: Math.min(d.top, low(x0, back) - 0.15), water: 0 }; }
  /* nothing but swimmers: a dry tank deck with a gate */ if (AMPH[c.id].stock.every(([t]) => CRAFT[t].swims)) { const x0 = d.x + 2, x1 = Math.min(d.x + d.deep, L * 0.27); return { dock: null, cars: { x0, x1, half: Math.max(d.half, Math.min(wl(x0, x1) - 1.3, c.B * 0.36)), z: d.z }, top: Math.min(d.top, low(x0, x1) - 0.15), water: 0 }; }
  const end = d.x + d.deep, boats = AMPH[c.id].stock.some(([t]) => !CRAFT[t].swims && !CRAFT[t].air), dock = { x0: d.x, x1: end, half: d.half, z: d.z }, x1 = Math.min(end + 62, L * 0.27), cars = x1 - end > 16 ? { x0: end, x1, half: Math.min(Math.max(d.half, wl(end, x1) - 2.2), 11), z: d.z + 2 } : null;
  return { dock, cars, top: Math.min(d.top, low(d.x + 2, cars ? x1 : end) - 0.15), water: boats ? d.z + 1.7 : 0 };
}
/** Landing craft in the dock, longest farthest in; swimmers, then tanks and lorries on the vehicle deck. */
export function loadOf(c: ShipClass): Stand[] {
  const p = planOf(c), out: Stand[] = [], stock = AMPH[c.id].stock;
  if (p.dock) { const q = stock.filter(([t]) => !CRAFT[t].swims).flatMap(([t, n]) => Array.from({ length: n }, () => t)).sort((a, b) => CRAFT[b].len - CRAFT[a].len); let x = p.dock.x1 - 1.2; while (q.length) { const t = q[0], d = CRAFT[t], n = Math.min(Math.max(1, Math.floor((p.dock.half * 2 - 0.4) / (d.beam + 0.5))), q.filter((o) => o === t).length); if (x - d.len < p.dock.x0 + 0.4) break; for (let i = 0; i < n; i++) { q.splice(q.indexOf(t), 1); out.push({ kind: t, x: x - d.len / 2, y: (i - (n - 1) / 2) * (d.beam + 0.5), len: d.len, wide: d.beam, wet: true }); } x -= d.len + 1; } }
  const r = p.cars ?? p.dock!, swim = stock.filter(([t]) => CRAFT[t].swims).flatMap(([t, n]) => Array.from({ length: n }, () => t)), late = c.year > 1945; if (!p.cars) return out;
  /* a ramp comes up out of the dock at the after end */ const a = r.x0 + (p.dock ? 9 : 1), room = r.half * 2; let i = 0; for (let x = p.dock ? a : r.x1 - 1; swim.length || !stock.some(([t]) => CRAFT[t].walks); ) { const row = swim.length ? swim[0] : ['tank', 'truck', 'truck'][i++ % 3], [l] = CAR[row] ?? [CRAFT[row].len], s = p.dock ? 1 : -1, w = CAR[row]?.[1] ?? CRAFT[row].beam, cols = Math.max(1, Math.floor((room - 0.8) / Math.max(3.7, w + 0.4))), gap = (room - 0.4) / cols; if (p.dock ? x + l > r.x1 - 0.8 : x - l < r.x0 + 0.8) break; for (let k = 0; k < cols; k++) { if (CRAFT[row] && swim[0] !== row) break; if (CRAFT[row]) swim.shift(); out.push({ kind: row, x: x + (s * l) / 2, y: (k - (cols - 1) / 2) * gap, len: l, wide: w, wet: false }); } x += s * (l + 0.9); } void late; return out;
}

export class WellView {
  protected m: ShipModel; protected room = new THREE.Group(); protected p: Plan; protected boxes: [number[], number[]][] = []; protected on = false; protected built = false; protected own: THREE.BufferGeometry[] = []; protected mat: THREE.Material | null = null; private sea: THREE.Material | null = null;
  constructor(m: ShipModel) {
    this.m = m; const p = (this.p = planOf(m.c)); this.room.visible = false; m.body.add(this.room); this.boxes = [[[-m.c.L, -200, p.top], [m.c.L, 200, 400]], ...[p.dock, p.cars].filter((r): r is Room => !!r).map((r): [number[], number[]] => [[r === p.dock ? -m.c.L : r.x0 - 0.05, -r.half, r.z - 0.05], [r.x1 + 0.05, r.half, 400]])];
  }
  /** Names of the levels, where there are several to go through, and the one being looked at. */
  names: string[] = []; at = 0;
  /** On to the next level down, or closed after the last. */
  next(): boolean { return !this.on; }
  get focus() { const { dock, cars } = this.p, x0 = (dock ?? cars)!.x0, x1 = (cars ?? dock)!.x1; return { x: (x0 + x1) / 2, z: this.p.top, span: x1 - x0, flat: true }; }
  get open() { return this.on; }
  set open(v: boolean) {
    if (v === this.on) return; this.on = v; if (v && !this.built) this.build(); this.room.visible = v; const m = this.m; /* what is cut away casts no shadow into the hold */ m.hull.castShadow = !v; if (m.deck) { m.deck.root.visible = !v; m.deck.peek = v; } if (m.well) m.well.root.visible = !v; if (!v) m.u.uCuts.value = 0; m.flags.root.children.forEach((f) => { f.visible = !v || f.position.z < this.p.top; });
  }
  protected build() {
    this.built = true; const c = this.m.c, p = this.p, g = new Geo(), T = p.top, rooms = [p.dock, p.cars].filter((r): r is Room => !!r);
    // The plate she is cut at, open over the rooms.
    const hb = (x: number) => { const a = hullAt(c, x), l = hullAt(c, x, true); return Math.max(0.04, (a.z > T ? l.hb + ((a.hb - l.hb) * T) / a.z : a.hb) - 0.06); }, stops = [...new Set([...Array.from({ length: 41 }, (_, i) => (-0.497 + (0.982 * i) / 40) * c.L), ...rooms.flatMap((r) => [Math.max(-0.497 * c.L, r.x0), r.x1])])].sort((a, b) => a - b);
    for (let i = 0; i + 1 < stops.length; i++) { const a = stops[i], b = stops[i + 1]; if (b - a < 0.001) continue; const m = (a + b) / 2, r = rooms.find((q) => m > (q === p.dock ? -c.L : q.x0) && m < q.x1), w = r?.half ?? 0; for (const s of [1, -1]) { const y0 = Math.min(w, hb(a)), y1 = Math.min(w, hb(b)), P = (x: number, y: number): [number, number, number] => [x, s * y, T - 0.01]; if (s > 0) g.quad(P(a, y0), P(b, y1), P(b, hb(b)), P(a, hb(a)), PLATE, K.DECK); else g.quad(P(b, y1), P(a, y0), P(a, hb(a)), P(b, hb(b)), PLATE, K.DECK); } }
    for (const r of rooms) {
      const l = r.x1 - r.x0, cx = (r.x0 + r.x1) / 2, h = T - r.z - 0.03; g.box(cx, 0, r.z - 0.03, l, r.half * 2, 0.03, FLOOR, FLOOR, K.DECK); for (const s of [1, -1]) { g.box(cx, s * (r.half - 0.06), r.z, l, 0.12, h, WALL, shade(WALL, 1.15)); for (let x = r.x0 + 1.5; x < r.x1; x += 3) g.box(x, s * (r.half - 0.18), r.z, 0.16, 0.14, h, shade(WALL, 0.85), WALL); }
      if (r === p.dock) for (const s of [1, -1]) { /* timber battens along the dock, and walkways above */ for (const z of [0.8, 1.6, 2.4]) if (z < h) g.box(cx, s * (r.half - 0.3), r.z + z, l, 0.12, 0.3, hex(0x7a6648), hex(0x8d7753)); if (r.half > 6.4 && h > 5) g.box(cx, s * (r.half - 0.55), r.z + h * 0.72, l, 0.9, 0.12, WALL, shade(WALL, 1.1), K.GRATE); }
      else for (let x = r.x0 + (p.dock ? 10 : 2); x < r.x1 - 1; x += 3.4) for (let y = -r.half + 1; y < r.half - 0.6; y += 2.4) g.box(x, y, r.z, 0.22, 0.22, 0.02, shade(FLOOR, 0.6), shade(FLOOR, 0.6));
      const next = rooms.some((q) => q !== r && Math.abs(q.x0 - r.x1) < 0.1), bow = !p.dock; if (!next) g.box(r.x1 - 0.06, 0, r.z, 0.12, r.half * 2, h, bow ? shade(WALL, 0.8) : WALL, shade(WALL, 1.1)); if (r !== p.dock && !p.dock) g.box(r.x0 + 0.06, 0, r.z, 0.12, r.half * 2, h, WALL, shade(WALL, 1.1));
    }
    if (p.dock && p.cars) { const x = p.cars.x0, z0 = p.dock.z, z1 = p.cars.z, w = Math.min(p.dock.half - 1, 4.4), a = x - 7; /* ramp from the dock up to the vehicle deck, and the step beside it */ g.quad([a, -w, z0 + 0.02], [x + 0.1, -w, z1 + 0.02], [x + 0.1, w, z1 + 0.02], [a, w, z0 + 0.02], shade(FLOOR, 1.2), K.GRATE); for (const s of [1, -1]) { const q: [number, number, number][] = [[a, s * w, z0], [x, s * w, z0], [x, s * w, z1]]; if (s > 0) g.tri(q[1], q[0], q[2], WALL, K.STEEL); else g.tri(q[0], q[1], q[2], WALL, K.STEEL); } g.box(x + 0.03, 0, z0, 0.06, p.dock.half * 2, z1 - z0, shade(WALL, 0.9), WALL); if (p.cars.half > p.dock.half) for (const s of [1, -1]) g.box(x + 0.05, s * (p.dock.half + p.cars.half) / 2, z1, 0.12, p.cars.half - p.dock.half, T - z1 - 0.03, WALL, shade(WALL, 1.1)); for (const s of [1, -1]) g.box((p.cars.x0 + p.cars.x1) / 2, s * (p.cars.half - 0.5), z1 + 0.005, p.cars.x1 - p.cars.x0 - 1, 0.14, 0.015, LINE, LINE, K.CANVAS); }
    if (p.dock) { /* the gate, let down behind her */ const D = p.dock, h = AMPH[c.id].dock!.top - D.z, w = D.half * 2 - 0.1, x = -c.L / 2 + 0.2; g.box(x - h / 2, 0, D.z - 0.5, h, w, 0.4, shade(WALL, 0.9), WALL, K.DECK); for (let i = 0; i <= 6; i++) g.box(x - h / 2, -w / 2 + 0.2 + ((w - 0.4) * i) / 6, D.z - 0.75, h, 0.2, 0.25, shade(WALL, 0.7)); }
    const cars = new Geo(); this.mat = shipMaterial(loneUniforms()); const put = (q: THREE.BufferGeometry, x: number, y: number, z: number, turn = false) => { const o = new THREE.Mesh(q, this.mat!); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); if (turn) o.rotation.z = Math.PI; this.room.add(o); };
    loadOf(c).forEach((s, i) => { const d = CRAFT[s.kind], z = (s.wet ? p.dock : p.cars)!.z; if (s.kind === 'tank') tank(cars, s.x, s.y, z); else if (s.kind === 'truck') truck(cars, s.x, s.y, z); else put(stowed(s.kind, i % 4), s.x, s.y, s.wet ? (p.water || z) : z + (d.low ?? 0), !!p.dock); });
    for (const q of [g, cars]) { if (!q.p.length) continue; const b = q.build(); this.own.push(b); put(b, 0, 0, 0); }
    if (p.water && p.dock) { const D = p.dock, x0 = -c.L / 2 - 0.2, l = D.x1 - x0, q = new THREE.PlaneGeometry(l, D.half * 2 - 0.1); this.own.push(q); this.sea = new THREE.MeshStandardMaterial({ color: 0x1f5a66, transparent: true, opacity: 0.72, roughness: 0.15, metalness: 0.1 }); const o = new THREE.Mesh(q, this.sea); o.receiveShadow = true; o.position.set(x0 + l / 2, 0, p.water); this.room.add(o); }
  }
  /** After everything has been put in its place: takes away what stands above the cut. */
  step() {
    if (!this.on) return; const m = this.m, u = m.u, z = (im: THREE.InstancedMesh | null | undefined, i: number) => { if (im) { im.setMatrixAt(i, NONE); im.instanceMatrix.needsUpdate = true; } }, T = this.p.top; this.boxes.slice(0, CUTS).forEach(([a, b], i) => { u.uCutA.value[i].set(a[0], a[1], a[2]); u.uCutB.value[i].set(b[0], b[1], b[2]); }); u.uCuts.value = Math.min(CUTS, this.boxes.length);
    for (const g of m.groups) g.idx.forEach((mi, i) => { if (m.c.mounts[mi].z < T - 0.5) return; z(g.base, i); const n = g.model.ys.length, k = g.model.cells?.length ?? 0; for (let j = 0; j < n; j++) z(g.barrel, i * n + j); for (let j = 0; j < k; j++) z(g.lids, i * k + j); for (const q of g.doors) z(q, i); });
    for (const q of m.spins) if (q.s.z > T) { z(q.im, 0); z(q.tip, 0); }
  }
  dispose() { this.open = false; for (const g of this.own) g.dispose(); this.mat?.dispose(); this.sea?.dispose(); this.room.removeFromParent(); }
}

/** The same for a ship drawn level by level: every press goes one level down. */
export class HoldView extends WellView {
  private sets: THREE.Group[] = []; private air: THREE.Material | null = null; private stood: { o: THREE.Mesh; kind: string; i: number }[] = []; private tips: THREE.Mesh[] = []; private plan;
  constructor(m: ShipModel) { super(m); this.plan = HOLDS[m.c.id]; this.names = this.plan.levels.map((l) => l.name); this.pick(0); }
  get focus() { const { x0, x1 } = this.plan; return { x: (x0 + x1) / 2, z: this.p.top, span: x1 - x0, flat: true }; }
  next() { if (!this.on) { this.pick(0); return true; } if (this.at + 1 >= this.names.length) return false; this.pick(this.at + 1); return true; }
  /** height of the cut: whoever is above it is out of the picture */ get roof() { return this.on ? this.p.top : Infinity; }
  /** Those on their way out are gone from their places, and the ramp lies as it does in the ship. */
  live(l: Landing) { const I = l.spec.dock?.inside; if (!I || !this.on) return; for (const q of this.stood) q.o.visible = q.i >= (l.spec.stock.find((e) => e[0] === q.kind)?.[1] ?? 0) - (l.stock.find((e) => e.type === q.kind)?.n ?? 0); for (const t of this.tips) setTilt(t, I, l.tip); }
  private pick(i: number) { const was = this.on, l = this.plan.levels[i]; if (was) this.open = false; this.at = i; this.p = { ...this.p, top: l.top }; this.boxes = [[[-this.m.c.L, -200, l.top], [this.m.c.L, 200, 400]], ...l.cuts]; this.sets.forEach((s, k) => { s.visible = k === i; }); if (was) this.open = true; }
  protected build() {
    this.built = true; this.mat = shipMaterial(loneUniforms()); const put = (to: THREE.Group, q: THREE.BufferGeometry, x: number, y: number, z: number, r: number) => { const o = new THREE.Mesh(q, this.mat!); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); o.rotation.z = r; to.add(o); return o; }, I = AMPH[this.m.c.id]?.dock?.inside, ramp = I ? tilting(I).build() : null; if (ramp) this.own.push(ramp);
    this.sets = this.plan.levels.map((l, i) => { const s = new THREE.Group(), g = new Geo(); s.visible = i === this.at; l.draw(g); const b = g.build(); this.own.push(b); put(s, b, 0, 0, 0, 0); if (ramp && I) { const t = put(s, ramp, 0, 0, 0, 0); setTilt(t, I, 0); this.tips.push(t); } for (const q of l.berths) { if (CRAFT[q.kind]) { const o = put(s, stowed(q.kind, 0), q.x, q.y, q.z + (CRAFT[q.kind].low ?? 0), q.r ?? 0), i = I ? I.of(q.kind).findIndex((e) => e.x === q.x && e.y === q.y && e.z === q.z) : -1; if (i >= 0) this.stood.push({ o, kind: q.kind, i }); } else { const o = new THREE.Mesh(standing(q.kind, 'folded'), (this.air ??= planeMaterial())); o.castShadow = o.receiveShadow = true; o.position.set(q.x, q.y, q.z); o.rotation.z = q.r ?? 0; s.add(o); } } this.room.add(s); return s; });
  }
}
/** The view that suits a ship. */
export const wellView = (m: ShipModel): WellView => (HOLDS[m.c.id] ? new HoldView(m) : new WellView(m));
