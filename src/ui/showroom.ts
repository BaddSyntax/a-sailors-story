import * as THREE from 'three';
import { ShipModel, loneUniforms, shipMaterial } from '../render/shipmodel.ts';
import { mountModel } from '../render/mounts.ts';
import { gearModel } from '../render/gearkit.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { Geo } from '../render/geo.ts';
import { SHIPS } from '../sim/ships.ts';
import { DEG } from '../sim/math.ts';
import { PLANES } from '../sim/planedefs.ts';
import { DeckShow } from './deckshow.ts';
import { LandShow } from './landshow.ts';
import { plane, planeMaterial } from '../render/planes.ts';
import { Movers } from '../render/movers.ts';
import { Pool } from './pool.ts';

/** Encyclopedia viewer: the same models as in play, seen from any angle. */
export class Showroom {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(12, 1, 10, 9000); m: ShipModel | null = null; p: THREE.Group | null = null; rot: Movers | null = null; pool = new Pool(); dim = { L: 1, B: 1, top: 1 }; id = ''; az = 0.6; el = 0.5; zoom = 1; /** the point being looked at, moved by panning */ at = new THREE.Vector3(); private dist = 1000; private mid = [0, 0]; mode: 'orbit' | 'top' | 'side' = 'orbit'; t = 0; idle = 0; r: THREE.WebGLRenderer; sun: THREE.DirectionalLight;
  constructor(r: THREE.WebGLRenderer) {
    this.r = r; this.scene.background = new THREE.Color(0x1a2f3b); const hemi = new THREE.HemisphereLight(0xdfeaf2, 0x4a5862, 1.35); hemi.position.set(0, 0, 1); this.scene.add(hemi); this.sun = new THREE.DirectionalLight(0xfff1dc, 3.4); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.06; this.scene.add(this.sun, this.sun.target, this.pool.m);
  }
  private air: DeckShow | null = null; private land: LandShow | null = null;
  private wipe() { if (this.land) { this.scene.remove(this.land.root); this.land.dispose(); this.land = null; } if (this.air) { this.scene.remove(this.air.root); this.air.dispose(); this.air = null; } if (this.m) { this.scene.remove(this.m.root); this.m.dispose(); this.m = null; } if (this.p) { this.scene.remove(this.p); this.p.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); this.p = null; } this.rot = null; }
  showPlane(id: string) {
    if (this.id === id) return; this.id = id; this.wipe(); const t = PLANES[id], g = (this.p = new THREE.Group()), mat = planeMaterial(), m = new THREE.Mesh(plane(id, 'flying').build(), mat); m.castShadow = m.receiveShadow = true; g.add(m); this.rot = new Movers(id, g, mat); this.pool.m.visible = false; this.scene.add(g); this.dim = { L: Math.max(t.len, t.span * 0.9), B: t.span, top: 2.5 }; this.light(this.dim.L * 1.3); this.zoom = 1;
  }
  /** A weapon mount by itself, guns raised a little. */
  showMount(id: string, paint = 'USA') { if (this.id === 'w:' + id) return; const m = mountModel(id, paint), parts: [Geo, number, number, number, number][] = [[m.base, 0, 0, 0, 0]]; if (m.barrel) for (const y of m.ys) parts.push([m.barrel, m.tx, y, m.tz, -8 * DEG]); if (m.lid) for (const [x, y] of m.cells!) parts.push([m.lid, x + m.hinge!, y, m.lidZ ?? 0.03, 0]); this.lone('w:' + id, parts, WEAPONS[id].size); }
  /** A radar, director or other fitting by itself. */
  showGear(id: string, paint = 'USA') { if (this.id === 'g:' + id) return; const m = gearModel(id, paint); this.lone('g:' + id, [[m.base, 0, 0, 0, 0], ...(m.top ? [[m.top, 0, 0, m.tz, 0] as [Geo, number, number, number, number]] : [])], 4); }
  private lone(id: string, parts: [Geo, number, number, number, number][], L: number) {
    this.id = id; this.wipe(); const g = (this.p = new THREE.Group()), mat = shipMaterial(loneUniforms()); for (const [q, x, y, z, a] of parts) if (q.p.length) { const m = new THREE.Mesh(q.build(), mat); m.position.set(x, y, z); m.rotation.y = a; m.castShadow = m.receiveShadow = true; g.add(m); }
    this.pool.m.visible = false; this.scene.add(g); this.dim = { L: L * 1.6, B: L, top: L * 0.6 }; this.light(L * 3); this.zoom = 1;
  }
  private light(L: number) { const c = this.sun.shadow.camera; c.left = c.bottom = -L * 0.56; c.right = c.top = L * 0.56; c.near = 1; c.far = L * 4; c.updateProjectionMatrix(); this.sun.position.set(L * 0.45, -L * 0.8, L * 1.05); }
  show(id: string) { if (this.id === id) return; this.id = id; this.wipe(); this.m = new ShipModel(this.r, SHIPS[id]); this.m.u.uWaterFx.value = 0; this.scene.add(this.m.root); if (DeckShow.fits(id)) { this.air = new DeckShow(this.m); this.scene.add(this.air.root); } if (LandShow.fits(id)) { this.land = new LandShow(this.m); this.scene.add(this.land.root); } this.zoom = 1; this.dim = SHIPS[id]; this.pool.fit(SHIPS[id].L * (this.land ? 1.7 : 1)); this.pool.m.visible = true; this.light(SHIPS[id].L); }
  /** Metres on the model for one pixel on screen. */
  private get wpp() { return (2 * this.dist * Math.tan(6 * DEG)) / innerHeight / this.zoom; }
  /** Slide the model under the pointer. */
  pan(dx: number, dy: number) {
    this.idle = 0; const e = this.cam.matrixWorld.elements, k = this.wpp, d = this.dim; this.at.x -= (e[0] * dx - e[4] * dy) * k; this.at.y -= (e[1] * dx - e[5] * dy) * k; this.at.z -= (e[2] * dx - e[6] * dy) * k;
    this.at.set(Math.max(-d.L * 0.55, Math.min(d.L * 0.55, this.at.x)), Math.max(-d.B, Math.min(d.B, this.at.y)), Math.max(-d.B, Math.min(d.top * 1.1, this.at.z)));
  }
  /** Zoom by a factor, keeping what is under (px, py) where it is. */
  zoomBy(f: number, px = this.mid[0], py = this.mid[1]) { const z = Math.max(0.6, Math.min(40, this.zoom * f)), k = 1 - z / this.zoom, dx = (px - this.mid[0]) * k, dy = (py - this.mid[1]) * k; this.zoom = z; this.pan(dx, dy); }
  /** One-finger drag: turns the model, or slides it in the flat top and side views. */
  swipe(dx: number, dy: number) { if (this.mode === 'orbit') this.drag(dx, dy); else this.pan(dx, dy); }
  view(m: 'orbit' | 'top' | 'side') { this.mode = m; this.zoom = 1; this.idle = 0; this.at.set(0, 0, 0); if (m === 'top') { this.az = -Math.PI / 2; this.el = 89.9 * DEG; } else if (m === 'side') { this.az = -Math.PI / 2; this.el = 1 * DEG; } else { this.az = -0.9; this.el = 0.5; } }
  drag(dx: number, dy: number) { this.mode = 'orbit'; this.idle = 0; this.az -= dx * 0.006; this.el = Math.max(-0.35, Math.min(1.55, this.el + dy * 0.006)); }
  render(dt: number, left: number, right: number, bottom: number, top = 0) {
    if (!this.m && !this.p) return; this.t += dt; this.idle += dt; if (this.mode === 'orbit' && this.idle > 4 && this.zoom < 1.05 && this.at.lengthSq() < 1) this.az += dt * 0.08;
    const c = this.dim, w = innerWidth, h = innerHeight, vw = Math.max(120, w - left - right), vh = h - bottom - top; this.cam.aspect = w / h; const half = Math.tan(6 * DEG);
    const across = Math.max(Math.abs(Math.sin(this.az)), 0.35) * c.L, needW = (across * 1.12) / (2 * half * (vw / h)), needH = (Math.max(c.top * 1.7, c.L * 0.5 * Math.abs(Math.cos(this.az)) * Math.sin(this.el) * 2 + c.B)) / (2 * half * (vh / h)), D = (this.dist = Math.max(needW, needH)), a = this.at; this.mid = [left + vw / 2, top + vh / 2]; this.cam.zoom = this.zoom;
    const tz = c.top * 0.28 * Math.cos(this.el); this.cam.position.set(a.x + Math.cos(this.az) * Math.cos(this.el) * D, a.y + Math.sin(this.az) * Math.cos(this.el) * D, a.z + Math.sin(this.el) * D + tz); this.cam.up.set(0, 0, 1); if (this.el > 1.5) this.cam.up.set(0, 1, 0); this.cam.near = D * 0.3; this.cam.far = D * 2; this.cam.lookAt(a.x, a.y, a.z + tz);
    this.cam.setViewOffset(w, h, (right - left) / 2, (bottom - top) / 2, w, h); this.cam.updateProjectionMatrix();
    this.air?.step(dt); this.land?.step(dt); const m0 = this.m; this.rot?.turn(dt); this.pool.step(dt, ((this.land ?? this.air)?.speed ?? 6) * 0.7); if (m0) { m0.turn(dt, true, [], 0.05, 0.7); m0.pose(m0.c.mounts.map((m) => ({ brg: (m.stow ?? m.face) * DEG, elev: 0, recoil: 0, hp: 1 })), 0.05); } // Only search radars, screws and rotors turn here: guns, launchers and directors stay trained fore and aft.
    this.r.toneMappingExposure = 1; this.r.shadowMap.enabled = true; this.r.render(this.scene, this.cam);
  }
}
