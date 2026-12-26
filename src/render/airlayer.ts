import { skinFor } from './tailcode.ts';
import * as THREE from 'three';
import type { World } from '../sim/world.ts';
import type { AirObj, MslRun } from '../sim/missiles.ts';
import type { Plane } from '../sim/air.ts';
import { bare, missileModel, nozzles, planeMaterial } from './planes.ts';
import { drawHung, hang } from './hung.ts';
import { tankage } from '../sim/fits.ts';
import { dropTank } from './planefit.ts';
import { canopy, jumper } from './chute.ts';
import { wearing } from './airmarks.ts';
import { Dipper } from './dipper.ts';
import { Movers } from './movers.ts';
import { hasBooster } from './missile_shapes.ts';
import { boreOf } from './mouths.ts';
import { mountModel } from './mounts.ts';
import { engineOf } from '../sim/flightpath.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { PLANES } from '../sim/planedefs.ts';
import { PK } from './particles.ts';
import type { View } from './view.ts';
import { real } from './haze.ts';

interface AV { g: THREE.Group; mv: Movers | null; x: number; y: number; seen: number; bank: number; bare?: boolean; /** sonar on a cable under a helicopter: how far down, 0 to 1 */ dip?: Dipper; bub?: number; /** weapons still aboard, and what that drawing shows */ arms?: THREE.Mesh; has?: string; /** booster gone, wings out */ clean?: boolean; hdg: number; /** how far to port of the middle of its launcher it left, m */ side?: number }
/** Picture height: true altitude squeezed so that shadows still say how high something is. */
export const drawZ = (z: number) => real.on ? z : 6 + 150 * (1 - Math.exp(-z / 1800)) + Math.min(z, 30) * 0.4;

/** Aircraft and missiles, their shadows and trails. */
export class AirLayer {
  v: View; map = new Map<number, AV>(); geo = new Map<string, THREE.BufferGeometry>(); mat = planeMaterial(); /** boosters falling away */ private junk: { m: THREE.Mesh; x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number }[] = [];
  constructor(v: View) { this.v = v; }
  private build(id: string, f: () => { build(): THREE.BufferGeometry } | null) { let g = this.geo.get(id); if (!g) { const q = f(); if (!q) return null; g = q.build(); this.geo.set(id, g); } return g; }
  /** The spent booster drops behind and tumbles into the sea. */
  private shed(m: MslRun) {
    const g = this.build('b' + m.w.id, () => missileModel(m.w.id, 'booster')); if (!g) return; const s = Math.sin(m.hdg), c = Math.cos(m.hdg), q = new THREE.Mesh(g, this.mat); q.castShadow = true; q.rotation.order = 'ZYX'; q.rotation.z = Math.PI / 2 - m.hdg; this.v.scene.add(q); this.junk.push({ m: q, x: m.x, y: m.y, z: Math.max(10, m.z), vx: s * m.v * 0.5, vy: c * m.v * 0.5, vz: 2, t: 0 });
  }
  private fall(dt: number) {
    const v = this.v; this.junk = this.junk.filter((q) => { q.t += dt; q.vz -= 9.81 * dt; const k = 1 - Math.min(0.9, 0.35 * dt); q.vx *= k; q.vy *= k; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.m.position.set(q.x - v.x, q.y - v.y, drawZ(Math.max(0, q.z))); q.m.rotation.y += dt * 3.1; q.m.rotation.x += dt * 1.7; if (q.z > 0 && q.t < 40) return true; v.scene.remove(q.m); if (v.onScreen(q.x, q.y) && v.mpp < 4) { v.parts.add(PK.SPLASH, q.x, q.y, 0.8, 4, 1.6, [0.95, 0.98, 1], 1); v.parts.add(PK.FOAM, q.x, q.y, 1, 4, 8, [0.72, 0.8, 0.82], 0.7); } return false; });
  }
  /** What is left under the wings: drawn again when something has gone, or the wings have swung. */
  private hang(a: AV, p: Plane) {
    const k = a.mv?.swings && !a.mv.parts.some((q) => q.m.tip) ? Math.round(a.mv.back * 4) / 4 : 0, l = p.flight.load.stores, used: Record<string, number> = {}; for (const s of l) used[s.w] = s.n - (p.stores.find((q) => q.w === s.w)?.n ?? 0); const on = p.tanks ? 'on' : tankage(p.type.id) ? 'gone' : 'none', has = (p.tanks ? '+' : '') + p.type.id + '/' + p.flight.load.id + l.map((s) => s.w + s.n + '-' + used[s.w]).join() + k; if (a.has === has) return; if (a.has?.startsWith('+') && !p.tanks) for (const q of hang(p.type.id, l, true)) if (q.w.startsWith('tank:')) { const g = this.build(q.w, () => dropTank(+q.w.slice(5))); if (!g) continue; const s = Math.sin(p.hdg), c = Math.cos(p.hdg), m = new THREE.Mesh(g, this.mat); m.rotation.order = 'ZYX'; m.rotation.z = Math.PI / 2 - p.hdg; this.v.scene.add(m); this.junk.push({ m, x: p.x + s * q.x - c * q.y, y: p.y + c * q.x + s * q.y, z: p.z, vx: s * p.v * 0.9, vy: c * p.v * 0.9, vz: -2, t: 0 }); } a.has = has; if (a.arms) { a.g.remove(a.arms); a.arms = undefined; } if ((!l.length && !p.tanks) || !PLANES[p.type.id]) return;
    const g = this.build(has, () => drawHung(p.type.id, l, used, k, on)); if (!g) return; a.arms = new THREE.Mesh(g, this.mat); a.arms.castShadow = true; a.g.add(a.arms);
  }
  private men: THREE.InstancedMesh[] = [];
  /** Parachutists on their way down. */
  private chutes(w: World) {
    const l = w.ground?.chutes ?? [], v = this.v; if (!l.length || v.mpp > 4) { for (const m of this.men) m.visible = false; return; } if (!this.men.length) this.men = [jumper(), canopy()].map((g) => { const m = new THREE.InstancedMesh(g.build(), this.mat, 700); m.frustumCulled = false; m.castShadow = true; v.scene.add(m); return m; });
    const n = Math.min(700, l.length), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { const c = l[i], f = Math.max(0.03, Math.min(1, (c.t - 1) / 1.2)); o.position.set(c.x - v.x, c.y - v.y, 1.9 + drawZ(c.z) - drawZ(0)); o.rotation.set(0, 0, i * 1.7); o.scale.setScalar(1); o.updateMatrix(); this.men[0].setMatrixAt(i, o.matrix); o.scale.set(f, f, 0.3 + 0.7 * f); o.updateMatrix(); this.men[1].setMatrixAt(i, o.matrix); } for (const m of this.men) { m.count = n; m.visible = true; m.instanceMatrix.needsUpdate = true; }
  }
  /** Roostertails: a jet that goes over 500 mph (224 m/s) within some ten metres of the sea throws up a fan of spray behind each engine, highest when it is lowest, and leaves a white streak on the water. */
  private plume(p: Plane, id: string, x0: number, y0: number, gone: number) {
    const v = this.v, P = v.parts, R = Math.random, k = Math.min(1, Math.max(0, (14 - p.z) / 4)) * Math.min(1, Math.max(0, (p.v - 205) / 25)); if (k <= 0 || gone > 400) return;
    let e = this.pipes.get(id); if (!e) { const l = nozzles(id); e = l.length ? [...new Map(l.map((q) => [Math.round(q.y * 2), { x: q.x, y: q.y }])).values()] : [{ x: -p.type.len * 0.4, y: 0 }]; this.pipes.set(id, e); }
    const s = Math.sin(p.hdg), c = Math.cos(p.hdg), n = Math.min(real.on ? 48 : 14, Math.max(1, Math.round(gone / Math.max(1.5, v.mpp * 4.5)))), w = Math.max(1, v.mpp * 1.3);
    for (const q of e) for (let i = 0; i < n; i++) { const f = (i + R()) / n, back = q.x + 2 - p.z * 0.4, X = x0 + (p.x - x0) * f + back * s - q.y * c, Y = y0 + (p.y - y0) * f + back * c + q.y * s, side = (R() - 0.5) * 6 + Math.sign(q.y) * 2.2, on = p.v * (0.08 + 0.1 * R()), up = R() ** 0.7;
      /* the fan itself: fine drops thrown up and to the sides, thinning out as they rise */ P.add(PK.SMOKE, X, Y, 0.35 * w, (1.8 + 3.6 * up) * w, 1.1 + 1.3 * up, [0.9, 0.95, 0.98], (0.52 - 0.22 * up) * k, { z: 0.4, vx: on * s - side * c, vy: on * c + side * s, vz: (5 + 25 * up) * k, drag: 1.7 });
      /* the streak it leaves on the water */ if (i % 3 === 0) P.add(PK.FOAM, X + (R() - 0.5) * 2.5, Y + (R() - 0.5) * 2.5, 1.4 * w, 4.6 * w, 4 + R() * 3, [0.8, 0.88, 0.9], 0.4 * k); }
  }
  private pipes = new Map<string, { x: number; y: number }[]>();
  clear() { for (const m of this.men) { this.v.scene.remove(m); m.geometry.dispose(); } this.men = []; for (const q of this.junk) this.v.scene.remove(q.m); this.junk = []; for (const a of this.map.values()) this.v.scene.remove(a.g); this.map.clear(); }
  update(w: World, seen: (o: AirObj) => boolean, simDt: number) {
    const v = this.v, P = v.parts, near = v.mpp < 1.6, stamp = v.time;
    const each = (o: AirObj, id: string, len: number, skin = id) => {
      const vis = seen(o) && v.onScreen(o.x, o.y, 300); let a = this.map.get(o.uid); if (!vis) { if (a) { a.g.visible = false; a.seen = stamp; a.x = o.x; a.y = o.y; } return; }
      if (!a) { const g = new THREE.Group(), pl = o.kind === 'plane', bg = pl ? this.build(skin, () => bare(skin, 'flying').g) : this.build('m' + id, () => { return missileModel((o as MslRun).w.id, 'boost'); }), m = new THREE.Mesh(bg!, this.mat); m.castShadow = true; g.add(m); const mv = pl ? new Movers(skin, g, this.mat) : null; v.scene.add(g); a = { g, mv, x: o.x, y: o.y, seen: stamp, bank: 0, hdg: o.hdg }; if (!pl && (o as MslRun).out && (o as MslRun).t < 2) { const [mi, k] = (o as MslRun).out!, d = w.ships[(o as MslRun).from]?.cls.mounts[mi], q = d && WEAPONS[d.w]; if (q?.kind === 'msl') a.side = boreOf(mountModel(d.w, 'USA'), q, k, 0).y; } this.map.set(o.uid, a); }
      const swim = o.kind === 'msl' && !!(o as MslRun).swim; if ((swim && o.z < 0) || o.z < -1.5) { a.g.visible = false; a.seen = stamp; a.x = o.x; a.y = o.y; if (simDt > 0 && near && (a.bub = (a.bub ?? 0) + simDt) > 0.12) { a.bub = 0; const d = 1 + Math.min(4, -o.z / 12); P.add(PK.FOAM, o.x + (Math.random() - 0.5) * d, o.y + (Math.random() - 0.5) * d, 0.5, 1.2 + d, 5, [0.66, 0.8, 0.82], 0.5); } return; }
      if (o.kind === 'msl' && !a.clean && !swim && (o as MslRun).t > 4) { a.clean = true; if (near && hasBooster(id) && (o as MslRun).t < 6) this.shed(o as MslRun); (a.g.children[0] as THREE.Mesh).geometry = this.build('c' + id, () => missileModel(id, 'cruise'))!; }
      a.seen = stamp; const show = len / v.mpp > 3; a.g.visible = show; const z = o.kind === 'plane' && w.strip && (o as Plane).flight.strip && o.z < 60 ? 1.5 + ((drawZ(60) - 1.5) * o.z) / 60 : swim ? 1 + o.z * 1.2 : drawZ(o.z);
      if (show) { let dh = o.hdg - a.hdg; while (dh > Math.PI) dh -= 6.2832; while (dh < -Math.PI) dh += 6.2832; if (simDt > 0) a.bank += (Math.max(-1.1, Math.min(1.1, (dh / simDt) * o.v * 0.075)) - a.bank) * Math.min(1, simDt * 3); const sd = a.side ? a.side * Math.max(0, 1 - (o as MslRun).t / 3) : 0; a.g.position.set(o.x + Math.sin(o.hdg) * o.v * v.lag - v.x - Math.cos(o.hdg) * sd, o.y + Math.cos(o.hdg) * o.v * v.lag - v.y + Math.sin(o.hdg) * sd, z); a.g.rotation.set(0, 0, 0); a.g.rotation.order = 'ZYX'; a.g.rotation.z = Math.PI / 2 - o.hdg; a.g.rotation.x = o.kind === 'plane' ? a.bank : 0; a.g.rotation.y = swim ? -Math.atan2(Math.max(4, o.vz), Math.max(1, o.v)) : -Math.atan2(o.vz, Math.max(30, o.v)) * 0.8; if (o.kind === 'plane') { if (len / v.mpp > 14) this.hang(a, o as Plane); } if (a.mv?.swings) a.mv.aim(o.v, (o as Plane).type.max); a.mv?.turn(simDt); if (o.kind === 'plane' && (o as Plane).type.dips) { a.dip ??= new Dipper(a.g, this.mat); const down = !!(o as Plane).dip && o.z < 40, was = a.dip.k; a.dip.step(simDt, down, z); if (was < 0.6 && a.dip.k >= 0.6 && near) { P.add(PK.SPLASH, o.x, o.y, 0.6, 3, 1.6, [0.92, 0.97, 1], 0.9); P.add(PK.RING, o.x, o.y, 1, 14, 2.5, [0.85, 0.92, 0.95], 0.5); } } }
      a.hdg = o.hdg; const mv = Math.hypot(o.x - a.x, o.y - a.y);
      if (simDt > 0 && mv > 0.5) {
        if (swim) { P.add(PK.SMOKE, o.x, o.y, 0.8, 3.5, 1.6, [0.93, 0.95, 0.96], 0.4, { drag: 1 }); a.x = o.x; a.y = o.y; } else if (o.kind === 'msl') { const m = o as MslRun, eng = engineOf(m.w.id), boost = m.t < 4 || (eng === 'rocket' && (m.air || m.w.speed > 500)), gap = Math.max(boost ? 5 : 9, v.mpp * 7), n = Math.min(14, Math.floor(mv / gap)); if (v.mpp < 30 && mv < 4000 && (boost || eng !== 'jet')) for (let i = 0; i <= n; i++) { const f = (i + Math.random()) / (n + 1), x = a.x + (o.x - a.x) * f, y = a.y + (o.y - a.y) * f, s = Math.max(boost ? 2.2 : 0.8, v.mpp * 1.6); P.add(PK.SMOKE, x, y, s * 0.5, s * (boost ? 4.5 : 2.2), boost ? 9 + Math.random() * 8 : 1.8, [0.86, 0.86, 0.85], boost ? 0.42 : 0.16, { drag: 0.6, z: o.z }); } if (boost || eng === 'ramjet') { const b = Math.max(boost ? 1.6 : 0.9, v.mpp * 2.5); P.add(PK.FLASH, o.x - Math.sin(o.hdg) * m.w.len * 0.6, o.y - Math.cos(o.hdg) * m.w.len * 0.6, b, b * 1.2, 0.06, [1, 0.7, 0.35], 0.9, { z: o.z }); } a.x = o.x; a.y = o.y; }
        else { const p = o as Plane; if (o.z < 14 && o.v > 200 && v.mpp < 6) this.plume(p, id, a.x, a.y, mv); if (near && p.hp < p.type.hp * 0.75) P.add(PK.SMOKE, o.x, o.y, 1.2, 7, 7, [0.1, 0.1, 0.1], 0.5, { z: o.z }); if (near && p.dip && Math.random() < 0.35) { const h = Math.random() * 6.283; P.add(PK.FOAM, o.x + Math.cos(h) * 6, o.y + Math.sin(h) * 6, 1, 3, 1.4, [0.82, 0.9, 0.92], 0.3, { vx: Math.cos(h) * 5, vy: Math.sin(h) * 5 }); } if (near && p.dip) P.add(PK.RING, o.x + (Math.random() - 0.5) * 4, o.y + (Math.random() - 0.5) * 4, 3, 13, 1, [0.8, 0.88, 0.9], 0.18); a.x = o.x; a.y = o.y; }
      }
    };
    for (const p of w.planes) if (p.bolt === undefined) { /* the Ohka is gone from under its bomber */ const gone = p.type.id === 'g4m2e' && !p.stores.some((q) => q.n > 0), a = gone ? this.map.get(p.uid) : undefined; if (a && !a.bare) { v.scene.remove(a.g); this.map.delete(p.uid); } const home = p.flight.flag ?? w.ships[p.flight.home]?.cls, id = gone ? 'betty' : p.type.id; each(p, id, p.type.len, p.flight.flag ? wearing(id, p.type.nation, home?.nation, home?.year) : skinFor(id, w.ships[p.flight.home]?.cls)); const b = gone ? this.map.get(p.uid) : undefined; if (b) b.bare = true; } for (const m of w.missiles) each(m, m.w.id, m.w.len);
    this.chutes(w); if (this.junk.length) this.fall(simDt); for (const [id, a] of this.map) if (a.seen !== stamp) { v.scene.remove(a.g); this.map.delete(id); }
  }
}
