import * as THREE from 'three';
import { ShipModel, loneUniforms, shipMaterial } from '../render/shipmodel.ts';
import { mountModel } from '../render/mounts.ts';
import type { MountModel } from '../render/mounts.ts';
import { gearModel } from '../render/gearkit.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { GEARS } from '../sim/gear.ts';
import type { Geo } from '../render/geo.ts';
import { SHIPS } from '../sim/ships.ts';
import { DEG } from '../sim/math.ts';
import { PLANES } from '../sim/planedefs.ts';
import { DeckShow } from './deckshow.ts';
import { LandShow } from './landshow.ts';
import { plane, planeMaterial } from '../render/planes.ts';
import { Movers } from '../render/movers.ts';
import { Pool, above, eye, wet } from './pool.ts';
import { BowSea, felt, motion, seaway } from '../sim/seaway.ts';
import type { Seaway } from '../sim/seaway.ts';
import { windMs } from '../sim/weather.ts';
import { hullAt } from '../sim/shipdef.ts';
import { extent, infoOf, roundsOf, standOf } from './arms.ts';

export type Look = 'orbit' | 'top' | 'side' | 'below';
type Part = [Geo, number, number, number, number];
/** A thing on the floor beside a mount that has a name and can be picked. */
export interface Spot { i: number; name: string; at: THREE.Vector3 }

/** Encyclopedia viewer: the same models as in play, seen from any angle. */
export class Showroom {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(12, 1, 10, 9000); m: ShipModel | null = null; p: THREE.Group | null = null; rot: Movers | null = null; pool = new Pool(); dim = { L: 1, B: 1, top: 1 }; id = ''; az = 0.6; el = 0.5; zoom = 1; /** the point being looked at, moved by panning */ at = new THREE.Vector3(); private dist = 1000; private mid = [0, 0]; mode: Look = 'orbit'; t = 0; idle = 0; r: THREE.WebGLRenderer; sun: THREE.DirectionalLight; private hemi: THREE.HemisphereLight;
  /** names of the rounds lying beside a mount */ spots: Spot[] = []; /** side of one square of the floor, m; 0 without a floor */ grid = 0;
  /** a part worked by the clock, for guns, hatches and aerials */ private work: ((t: number) => void) | null = null; private goal: { az: number; el: number; zoom: number; z: number } | null = null; private paper = new THREE.Color(0x1a2f3b); private floor: THREE.Mesh; private base = new THREE.Vector3(); /** true size of what stands on the floor */ private size: THREE.Vector3 | null = null;
  constructor(r: THREE.WebGLRenderer) {
    this.r = r; this.scene.background = this.paper; this.hemi = new THREE.HemisphereLight(0xdfeaf2, 0x4a5862, 1.35); this.hemi.position.set(0, 0, 1); this.scene.add(this.hemi); this.sun = new THREE.DirectionalLight(0xfff1dc, 3.4); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.06; this.scene.add(this.sun, this.sun.target, this.pool.m);
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { R: { value: 1 }, cell: { value: 1 } }, vertexShader: 'uniform float R;varying vec2 w;void main(){w=position.xy*R;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,0.,1.);}',
      fragmentShader: `uniform float R,cell;varying vec2 w;void main(){vec2 q=w/cell,f=fwidth(q),g=abs(fract(q-.5)-.5)/max(f,vec2(1e-5));float l=1.-min(min(g.x,g.y),1.),far=1.-smoothstep(.55,1.,length(w)/R);gl_FragColor=vec4(mix(vec3(.05,.09,.115),vec3(.13,.21,.25),l*.8*(1.-smoothstep(.2,.6,max(f.x,f.y)))),far*.9);
      #include <colorspace_fragment>
      }` })); this.floor.visible = false; this.floor.renderOrder = -5; this.scene.add(this.floor);
  }
  private air: DeckShow | null = null; private land: LandShow | null = null;
  /** The weather a ship is shown in: null is the usual quiet sea. */ private way: Seaway | null = null; private kts = 0; private stem = new BowSea();
  /** Set a sea: wind force 0 to 9 (null for the usual calm), where it comes from in degrees off the bow, positive to starboard, and her speed. It stays until changed. */
  sea(force: number | null, from = 0, kts?: number) { this.way = force === null ? null : seaway(force, (from + 180) * DEG); this.kts = kts ?? -1; this.stem = new BowSea(); this.rough(); }
  /** Landing ships work only in sheltered water, so they never get more than a ripple. */
  private rough() { this.pool.way(this.way && this.land && this.way.force > 2 ? seaway(2, this.way.dir) : this.way); if (this.m) { this.m.root.rotation.set(0, 0, 0); if (!this.land) this.m.root.position.z = 0; this.m.u.uWash.value.z = 0; } }
  /** Move the ship on her sea and let the flags fly. */
  private ride(dt: number, v: number) {
    const m = this.m!, c = m.c, s = this.way, [wx, wy] = felt(s ? windMs(s.force) : 3, s ? s.dir : Math.PI * 1.1, 0, v); m.flags.blow(dt, wx, wy); if (!s || this.land || s.hs <= 0.15) return; this.pool.roll(s);
    const o = motion(s, c, 0, this.pool.gone, 0, v, this.pool.clock), free = Math.max(0.6, hullAt(c, c.L * 0.46).z), hit = this.stem.step(dt, o.bow, free, v, c.L), b = this.stem; for (const r of [m.root, this.air?.root]) if (r) { r.position.z = o.heave; r.rotation.set(-o.roll, -o.pitch, 0); }
    m.u.uWash.value.set(c.L * 0.5 - b.run, free + b.level, Math.min(1, b.level / 0.35), this.pool.clock % 4000); this.pool.spray(dt, hit, c.L, (x) => hullAt(c, x, true).hb, v, wx, wy);
  }
  private wipe() { this.spots = []; this.grid = 0; this.work = null; this.goal = null; this.floor.visible = false; this.size = null; this.base.set(0, 0, 0); if (this.land) { this.scene.remove(this.land.root); this.land.dispose(); this.land = null; } if (this.air) { this.scene.remove(this.air.root); this.air.dispose(); this.air = null; } if (this.m) { this.scene.remove(this.m.root); this.m.dispose(); this.m = null; } if (this.p) { this.scene.remove(this.p); this.p.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); this.p = null; } this.rot = null; }
  showPlane(id: string, state: 'flying' | 'parked' | 'folded' | 'run' = 'flying') {
    const key = `p:${id}:${state}`; if (this.id === key) return; this.wipe(); this.id = key; const t = PLANES[id], g = (this.p = new THREE.Group()), mat = planeMaterial(), m = new THREE.Mesh(plane(id, state).build(), mat); m.castShadow = m.receiveShadow = true; g.add(m); this.rot = state === 'flying' || state === 'run' ? new Movers(id, g, mat) : null; this.pool.m.visible = false; this.scene.add(g); this.dim = { L: Math.max(t.len, t.span * 0.9), B: t.span, top: 2.5 }; this.light(this.dim.L * 1.3); this.zoom = 1;
  }
  /** A weapon mount by itself, guns raised a little. */
  showMount(id: string, paint = 'USA') { if (this.id === 'm:' + id) return; const m = mountModel(id, paint); this.lone('m:' + id, this.parts(m).map((q) => q.p), WEAPONS[id].size); }
  /** A radar, director or other fitting by itself. */
  showGear(id: string, paint = 'USA') { if (this.id === 'g:' + id) return; const m = gearModel(id, paint); this.lone('g:' + id, [[m.base, 0, 0, 0, 0], ...(m.top ? [[m.top, 0, 0, m.tz, 0] as Part] : [])], 4); }
  private parts(m: MountModel): { p: Part; is: 'base' | 'gun' | 'lid' }[] { const o: { p: Part; is: 'base' | 'gun' | 'lid' }[] = [{ p: [m.base, 0, 0, 0, 0], is: 'base' }]; if (m.barrel) for (const y of m.ys) o.push({ p: [m.barrel, m.tx, y, m.tz, -8 * DEG], is: 'gun' }); if (m.lid) for (const [x, y] of m.cells!) o.push({ p: [m.lid, x + m.hinge!, y, m.lidZ ?? 0.03, 0], is: 'lid' }); return o; }
  private put(parts: Part[]) { const g = (this.p = new THREE.Group()), mat = shipMaterial(loneUniforms()), geo = new Map<Geo, THREE.BufferGeometry>(), out: THREE.Mesh[] = []; for (const [q, x, y, z, a] of parts) { let b = geo.get(q); if (!b) geo.set(q, (b = q.build())); const m = new THREE.Mesh(b, mat); m.position.set(x, y, z); m.rotation.y = a; m.castShadow = m.receiveShadow = true; if (q.p.length) g.add(m); out.push(m); } this.pool.m.visible = false; this.scene.add(g); return out; }
  private lone(id: string, parts: Part[], L: number) { this.wipe(); this.id = id; this.put(parts); this.dim = { L: L * 1.6, B: L, top: L * 0.6 }; this.light(L * 3); this.zoom = 1; }
  /** Stand a set of parts on the measuring floor and frame them. */
  private stage(id: string, parts: Part[]) {
    this.wipe(); this.id = id; const ms = this.put(parts), a = new THREE.Vector3(1e9, 1e9, 1e9), b = new THREE.Vector3(-1e9, -1e9, -1e9); for (const [q, x, y, z] of parts) if (q.p.length) { const e = extent(q); a.min(new THREE.Vector3(e.a[0] + x, e.a[1] + y, e.a[2] + z)); b.max(new THREE.Vector3(e.b[0] + x, e.b[1] + y, e.b[2] + z)); }
    const s = b.clone().sub(a), L = Math.max(s.x, s.y * 1.1, s.z * 1.5); this.base.copy(a).add(b).multiplyScalar(0.5); this.size = s; this.dim = { L, B: Math.max(s.y, s.z * 0.8), top: s.z }; this.light(L * 1.5); this.zoom = 1;
    this.grid = L < 1.6 ? 0.1 : L < 40 ? 1 : 10; this.floor.visible = true; this.floor.position.set(this.base.x, this.base.y, a.z - 0.002 * L); const u = (this.floor.material as THREE.ShaderMaterial).uniforms; u.R.value = L * 1.5; u.cell.value = this.grid; return ms;
  }
  /** A weapon page: the mount with its rounds laid out beside it, or one round alone. */
  showWeapon(id: string, one = -1) {
    const key = `w:${id}:${one}`; if (this.id === key) return; const rs = roundsOf(id), m = one < 0 ? standOf(id) : null;
    if (one >= 0) { const e = extent(rs[one].model); this.stage(key, [[rs[one].model, -(e.a[0] + e.b[0]) / 2, 0, 0, 0]]); return; }
    const own = m ? this.parts(m) : [], parts = own.map((q) => q.p); let low = 0, side = 0, mx = 0; if (m) { low = 1e9; side = 1e9; let hi = -1e9, x0 = 1e9; for (const [q, x, y, z] of parts.slice(0, 1)) { const e = extent(q); low = Math.min(low, e.a[2] + z); side = Math.min(side, e.a[1] + y); x0 = Math.min(x0, e.a[0] + x); hi = Math.max(hi, e.b[0] + x); } if (m.barrel) hi += m.muzzle * 0.5; mx = (x0 + hi) / 2; }
    const box = rs.map((r) => extent(r.model)), long = Math.max(0.1, ...box.map((e) => e.b[0] - e.a[0])), wide = Math.max(0.05, ...box.map((e) => e.b[1] - e.a[1])), room = Math.max(wide * 0.7, m ? 0.35 : 0.1 * long); let y = m ? side - room - Math.max(0, 0.6 - wide) : 0;
    // Small rounds lie in a row nose to tail; long ones side by side.
    const row = rs.length > 1 && long < 2 && !!m, n0 = parts.length, tot = box.reduce((a, e) => a + e.b[0] - e.a[0], 0) + long * 0.35 * (rs.length - 1); let x = mx - tot / 2; const spots: Spot[] = [];
    rs.forEach((r, i) => { const e = box[i], l = e.b[0] - e.a[0], px = row ? x - e.a[0] : mx - (e.a[0] + e.b[0]) / 2; if (!row) y -= e.b[1]; const py = row ? y - wide / 2 : y; parts.push([r.model, px, py, low - e.a[2], 0]); spots.push({ i, name: r.name, at: new THREE.Vector3(px + (e.a[0] + e.b[0]) / 2, py + (m ? e.a[1] : 0), low + (m ? 0 : e.b[2] - e.a[2])) }); if (row) x += l + long * 0.35; else y += e.a[1] - room; });
    const ms = this.stage(key, parts); this.spots = spots; if (!m) return;
    const guns = ms.filter((_, i) => i < n0 && own[i].is === 'gun'), lids = ms.filter((_, i) => i < n0 && own[i].is === 'lid'), q = WEAPONS[id], hi = Math.min(q.kind === 'gun' ? infoOf(id).elevation?.[1] ?? q.maxElev : q.kind === 'msl' && q.launcher === 'arm' ? 55 : 30, 80) * DEG;
    this.work = (t) => { const e = (0.5 - 0.5 * Math.cos(t * 0.45)) * hi; for (const g of guns) g.rotation.y = -e; if (lids.length) { const T = 2.6, k = Math.floor(t / T) % lids.length, f = (t / T) % 1; lids.forEach((l, i) => { l.rotation.y = i === k ? 1.75 * Math.max(0, Math.min(1, Math.min(f * 4, (1 - f) * 4))) : 0; }); } }; this.work(this.t);
  }
  /** A page for a radar or director: aerials go round, directors look slowly from side to side. */
  showSet(id: string, paint: string) {
    const key = 'G:' + id; if (this.id === key) return; const d = GEARS[id], m = gearModel(id, paint), ms = this.stage(key, [[m.base, 0, 0, 0, 0], ...(m.top ? [[m.top, 0, 0, m.tz, 0] as Part] : [])]), top = ms[1]; if (top) this.work = (t) => { top.rotation.z = d.move === 'spin' ? -t * (d.w > 6 ? 0.75 : d.w > 3 ? 1.2 : 2) : d.move === 'track' ? Math.sin(t * 0.35) * 1.1 : 0; };
  }
  private light(L: number) { const c = this.sun.shadow.camera; c.left = c.bottom = -L * 0.56; c.right = c.top = L * 0.56; c.near = L * 0.05; c.far = L * 4; c.updateProjectionMatrix(); this.sun.shadow.normalBias = Math.min(0.06, L * 0.004); this.sun.position.set(this.base.x + L * 0.45, this.base.y - L * 0.8, this.base.z + L * 1.05); this.sun.target.position.copy(this.base); }
  show(id: string) { if (this.id === id) return; this.wipe(); this.id = id; this.m = new ShipModel(this.r, SHIPS[id]); this.m.u.uWaterFx.value = 0; wet(this.m.mat); this.scene.add(this.m.root); if (DeckShow.fits(id)) { this.air = new DeckShow(this.m); this.scene.add(this.air.root); } if (LandShow.fits(id)) { this.land = new LandShow(this.m); this.scene.add(this.land.root); } this.zoom = 1; this.dim = SHIPS[id]; this.pool.fit(SHIPS[id].L, this.m.assets.geo); this.pool.m.visible = true; this.light(SHIPS[id].L); this.stem = new BowSea(); this.rough(); }
  /** Metres on the model for one pixel on screen. */
  private get wpp() { return (2 * this.dist * Math.tan(6 * DEG)) / innerHeight / this.zoom; }
  /** Slide the model under the pointer. */
  pan(dx: number, dy: number) {
    this.idle = 0; this.goal = null; const e = this.cam.matrixWorld.elements, k = this.wpp, d = this.dim; this.at.x -= (e[0] * dx - e[4] * dy) * k; this.at.y -= (e[1] * dx - e[5] * dy) * k; this.at.z -= (e[2] * dx - e[6] * dy) * k;
    this.at.set(Math.max(-d.L * 0.55, Math.min(d.L * 0.55, this.at.x)), Math.max(-d.B, Math.min(d.B, this.at.y)), Math.max(-d.B, Math.min(d.top * 1.1, this.at.z)));
  }
  /** Zoom by a factor, keeping what is under (px, py) where it is. */
  zoomBy(f: number, px = this.mid[0], py = this.mid[1]) { const z = Math.max(0.6, Math.min(40, this.zoom * f)), k = 1 - z / this.zoom, dx = (px - this.mid[0]) * k, dy = (py - this.mid[1]) * k; this.zoom = z; this.pan(dx, dy); }
  /** One-finger drag: turns the model, or slides it in the flat top and side views. */
  swipe(dx: number, dy: number) { if (this.mode === 'orbit' || this.mode === 'below') this.drag(dx, dy); else this.pan(dx, dy); }
  view(m: Look) { this.goal = null; this.mode = m; this.zoom = 1; this.idle = 0; this.at.set(0, 0, 0); if (m === 'top') { this.az = -Math.PI / 2; this.el = 89.9 * DEG; } else if (m === 'side') { this.az = -Math.PI / 2; this.el = 1.5 * DEG; } else if (m === 'below') { this.az = -2.25; this.el = -0.24; this.at.z = this.m ? -this.m.c.T * 0.7 : 0; } else { this.az = -0.9; this.el = 0.5; } }
  /** Swing smoothly round to a view instead of jumping. */
  glide(m: Look) { const az = this.az, el = this.el, zoom = this.zoom, at = this.at.clone(); this.view(m); let d = (this.az - az) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; this.goal = { az: az + d, el: this.el, zoom: this.zoom, z: this.at.z }; this.az = az; this.el = el; this.zoom = zoom; this.at.copy(at); }
  drag(dx: number, dy: number) { this.goal = null; if (this.mode !== 'below') this.mode = 'orbit'; this.idle = 0; this.az -= dx * 0.006;
    // Slower as the eye goes through the surface, so that one can stop there and see both halves.
    const near = this.m ? Math.abs(this.cam.position.z) / this.dist : 1; this.el = Math.max(-1.35, Math.min(1.55, this.el + dy * 0.006 * Math.min(1, 0.16 + (near / 0.12) ** 2))); }
  /** Where a point of the scene is on screen, in pixels. */
  project(v: THREE.Vector3): [number, number] { const q = v.clone().project(this.cam); return [(q.x * 0.5 + 0.5) * innerWidth, (0.5 - q.y * 0.5) * innerHeight]; }
  /** Set lights, sky and water for where the camera is. `clear` keeps the plain look for contact sheets. */
  tint(clear = false) {
    const sea = !!this.m, D = this.cam.position.distanceTo(this.at), u = sea && !clear ? THREE.MathUtils.smoothstep(-this.cam.position.z / D, -0.02, 0.05) : 0; this.pool.clear = clear; const line = sea && !clear ? Math.max(-9, Math.min(9, -this.cam.position.z / D / 0.022)) : -9; this.pool.line = eye.line.value = line; this.pool.under = u; eye.on.value = sea && !clear ? 1 : 0; eye.t.value = this.t; this.scene.background = this.paper;
    if (this.m) for (const o of [this.m.root, this.air?.root]) if (o) above(o, this.cam.position.z < 0);
    this.hemi.intensity = 1.35 + u * 1.7; this.hemi.color.setHex(0xdfeaf2).lerp(new THREE.Color(0xbfeeee), u); this.hemi.groundColor.setHex(0x4a5862).lerp(new THREE.Color(0x7fb4b2), u); this.sun.intensity = 3.4 - u * 1.6;
  }
  render(dt: number, left: number, right: number, bottom: number, top = 0) {
    if (!this.m && !this.p) return; this.t += dt; this.idle += dt; const go = this.goal; if (go) { const k = 1 - Math.exp(-dt * 5); this.az += (go.az - this.az) * k; this.el += (go.el - this.el) * k; this.zoom += (go.zoom - this.zoom) * k; this.at.x -= this.at.x * k; this.at.y -= this.at.y * k; this.at.z += (go.z - this.at.z) * k; if (Math.abs(go.az - this.az) + Math.abs(go.el - this.el) + Math.abs(go.zoom - this.zoom) < 0.002) { this.az = go.az; this.el = go.el; this.zoom = go.zoom; this.goal = null; } }
    else if ((this.mode === 'orbit' || this.mode === 'below') && this.idle > 4 && this.zoom < 1.05 && Math.hypot(this.at.x, this.at.y) < 1) this.az += dt * 0.08;
    const c = this.dim, w = innerWidth, h = innerHeight, vw = Math.max(120, w - left - right), vh = Math.max(80, h - bottom - top); this.cam.aspect = w / h; const half = Math.tan(6 * DEG);
    const across = Math.max(Math.abs(Math.sin(this.az)), 0.35) * c.L, needW = (across * 1.12) / (2 * half * (vw / h)), needH = (Math.max(c.top * 1.7, c.L * 0.5 * Math.abs(Math.cos(this.az) * Math.sin(this.el)) * 2 + c.B)) / (2 * half * (vh / h)), q = this.size, sa = Math.abs(Math.sin(this.az)), ca = Math.abs(Math.cos(this.az)), se = Math.abs(Math.sin(this.el)), ce = Math.cos(this.el),
      D = (this.dist = q ? Math.max((sa * q.x + ca * q.y) * 1.12 / (vw / h), (se * (ca * q.x + sa * q.y) + ce * q.z) * 1.2 / (vh / h)) / (2 * half) + (ca * q.x + sa * q.y) * ce * 0.5 : Math.max(needW, needH)), a = this.at, b = this.base; this.mid = [left + vw / 2, top + vh / 2]; this.cam.zoom = this.zoom;
    const tz = this.m || this.id.startsWith('p:') ? c.top * 0.28 * Math.cos(this.el) * (this.el < 0 ? Math.max(0, 1 + this.el * 8) : 1) : 0, X = a.x + b.x, Y = a.y + b.y, Z = a.z + b.z; this.cam.position.set(X + Math.cos(this.az) * Math.cos(this.el) * D, Y + Math.sin(this.az) * Math.cos(this.el) * D, Z + Math.sin(this.el) * D + tz); this.cam.up.set(0, 0, 1); if (this.el > 1.5) this.cam.up.set(0, 1, 0); this.cam.near = D * (this.m ? 0.02 : 0.3); this.cam.far = D * (this.m ? 60 : 2.5); this.cam.lookAt(X, Y, Z + tz);
    this.cam.setViewOffset(w, h, (right - left) / 2, (bottom - top) / 2, w, h); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    this.work?.(this.t); this.air?.step(dt); this.land?.step(dt); const m0 = this.m; this.rot?.turn(dt); const slow = ((this.land ?? this.air)?.speed ?? 6) * 0.7, v = m0 && this.way && !this.land ? (this.kts >= 0 ? this.kts : m0.c.speed * 0.6) * 0.5144 : slow; this.pool.step(dt, v); if (m0) { this.ride(dt, v); m0.turn(dt, true, [], 0.05, 0.7); m0.pose(m0.c.mounts.map((m) => ({ brg: (m.stow ?? m.face) * DEG, elev: 0, recoil: 0, hp: 1 })), 0.05); } // Only search radars, screws and rotors turn here: guns, launchers and directors stay trained fore and aft.
    this.tint(); this.r.toneMappingExposure = 1; this.r.shadowMap.enabled = true; this.r.render(this.scene, this.cam);
  }
}
