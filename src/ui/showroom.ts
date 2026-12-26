import { outfit, type Outfit } from '../sim/outfit.ts';
import { AMPH } from '../sim/landing.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { Dipper } from '../render/dipper.ts';
import { TowShow } from './towshow.ts';
import { TestRange, type Rig, type Trial } from './range.ts';
import * as THREE from 'three';
import { ShipModel, loneUniforms, shipMaterial } from '../render/shipmodel.ts';
import { mountModel, swung } from '../render/mounts.ts';
import type { MountModel } from '../render/mounts.ts';
import { gearModel } from '../render/gearkit.ts';
import { headOf } from '../render/directors.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { GEARS } from '../sim/gear.ts';
import { Geo } from '../render/geo.ts';
import { SHIPS } from '../sim/ships.ts';
import { DEG, wrap } from '../sim/math.ts';
import { PLANES } from '../sim/planedefs.ts';
import { DeckShow } from './deckshow.ts';
import { LandShow } from './landshow.ts';
import { craftModel, stowedGeo } from '../render/landinglayer.ts';
import { shifterOf, stride } from '#extra/rigs.ts';
import { toward } from './toward.ts';
import { AirShow } from './airshow.ts';
import { bare, missileModel, plane, planeMaterial } from '../render/planes.ts';
import type { Stage } from '../render/missile_shapes.ts';
import { Movers } from '../render/movers.ts';
import { Wash } from './wash.ts';
import { specOf } from '../sim/deck.ts';
import { HangarView, hasHangar } from '../render/hangarview.ts';
import { HoldView, hasWell, wellView } from '../render/welldeck.ts';
import type { WellView } from '../render/welldeck.ts';
import { Pool, above, eye, wet } from './pool.ts';
import { BowSea, felt, motion, seaway } from '../sim/seaway.ts';
import type { Seaway } from '../sim/seaway.ts';
import { fell, newRigging, sailing, trimSails, type Rigging } from '../sim/rigging.ts';
import { windMs } from '../sim/weather.ts';
import { hullAt } from '../sim/shipdef.ts';
import { ScrewFoam } from '../render/screwfoam.ts';
import { extent, roundsOf, standOf } from './arms.ts';

export type Look = 'orbit' | 'top' | 'side' | 'below';
type Part = [Geo, number, number, number, number];
/** A thing on the floor beside a mount that has a name and can be picked. */
export interface Spot { i: number; name: string; at: THREE.Vector3 }

/** Encyclopedia viewer: the same models as in play, seen from any angle. */
/** A mount, or a round without one, standing on the measuring floor. */
function loneRig(id: string, root: THREE.Group, pivot: THREE.Group, m: MountModel | null, guns: THREE.Mesh[], lids: THREE.Mesh[], floor: number, L: number, from: THREE.Vector3): Rig {
  const q = WEAPONS[id], c = { id: 'liberty', L, B: L, T: 1, mounts: [{ w: id, x: from.x, y: from.y, z: from.z, face: 0, arc: 180, b: 'A' }] } as unknown as ShipClass, model = m ?? { tx: 0, tz: 0, ys: [0], muzzle: 0, cells: undefined, base: new Geo(), barrel: null };
  return { c, root, body: root, hull: root, groups: [{ idx: [0], model }], floor, pose: (ps) => { const p = ps[0]; pivot.rotation.z = q.train ? -p.brg : 0; guns.forEach((g, i) => { const e = p.elev * DEG, rc = m!.rigid ? 0 : p.recoil * Math.min(1.1, m!.muzzle * 0.07); g.rotation.y = -e; g.position.set(m!.tx - rc * Math.cos(e), m!.ys[i], m!.tz - rc * Math.sin(e)); }); lids.forEach((l, i) => { l.rotation.y = Math.max(p.cell !== undefined && p.cell % lids.length === i ? 1.75 * (p.open ?? 0) : 0, l.rotation.y - 0.05); }); } };
}

export class Showroom {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(12, 1, 10, 9000); m: ShipModel | null = null; p: THREE.Group | null = null; rot: Movers | null = null; pool = new Pool(); dim = { L: 1, B: 1, top: 1 }; id = ''; az = 0.6; el = 0.5; zoom = 1; /** the point being looked at, moved by panning */ at = new THREE.Vector3(); private dist = 1000; private mid = [0, 0]; mode: Look = 'orbit'; t = 0; idle = 0; r: THREE.WebGLRenderer; sun: THREE.DirectionalLight; private hemi: THREE.HemisphereLight;
  /** names of the rounds lying beside a mount */ spots: Spot[] = []; /** side of one square of the floor, m; 0 without a floor */ grid = 0;
  /** a part worked by the clock, for guns, hatches and aerials */ private work: ((t: number) => void) | null = null; private goal: { az: number; el: number; zoom: number; z: number; x?: number; y?: number } | null = null; private paper = new THREE.Color(0x1a2f3b); private floor: THREE.Mesh; private base = new THREE.Vector3(); /** true size of what stands on the floor */ private size: THREE.Vector3 | null = null;
  constructor(r: THREE.WebGLRenderer, tex: THREE.Texture) { this.tex = tex; this.pool.tex = tex;
    this.r = r; this.scene.background = this.paper; this.hemi = new THREE.HemisphereLight(0xdfeaf2, 0x4a5862, 1.35); this.hemi.position.set(0, 0, 1); this.scene.add(this.hemi); this.sun = new THREE.DirectionalLight(0xfff1dc, 3.4); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.06; this.scene.add(this.sun, this.sun.target, this.pool.m);
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { R: { value: 1 }, cell: { value: 1 } }, vertexShader: 'uniform float R;varying vec2 w;void main(){w=position.xy*R;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,0.,1.);}',
      fragmentShader: `uniform float R,cell;varying vec2 w;void main(){vec2 q=w/cell,f=fwidth(q),g=abs(fract(q-.5)-.5)/max(f,vec2(1e-5));float l=1.-min(min(g.x,g.y),1.),far=1.-smoothstep(.55,1.,length(w)/R);gl_FragColor=vec4(mix(vec3(.05,.09,.115),vec3(.13,.21,.25),l*.8*(1.-smoothstep(.2,.6,max(f.x,f.y)))),far*.9);
      #include <colorspace_fragment>
      }` })); this.floor.visible = false; this.floor.renderOrder = -5; this.scene.add(this.floor);
  }
  private air: DeckShow | null = null; private land: LandShow | null = null;
  /** The weather a ship is shown in: null is the usual quiet sea. */ private way: Seaway | null = null; private now: Seaway | null = null; private kts = 0; private stem = new BowSea();
  /** Set a sea: wind force 0 to 9 (null for the usual calm), where it comes from in degrees off the bow, positive to starboard, and her speed in knots, her best if none is given. It stays until changed. */
  sea(force: number | null, from = 0, kts?: number) { this.way = force === null ? null : seaway(force, (from + 180) * DEG); this.kts = kts ?? -1; this.stem = new BowSea(); this.rough(); }
  /** told when a sea is picked with the test buttons: its force, 0 for calm */ onSea: ((force: number) => void) | null = null;
  /** speed through the water, m/s */ private spd = 0; private wash: Wash | null = null; private inside: HangarView | null = null; private hold: WellView | null = null;
  /** what the options leave on */ private look3 = { water: true, wakes: true, shadows: true };
  options(o: { water: boolean; wakes: boolean; shadows: boolean }) { this.look3 = o; this.pool.plain = !o.water; this.rough(); this.sun.castShadow = o.shadows; }
  private lap = (x: number, y: number) => this.pool.height(x, y);
  /** Landing ships work only in sheltered water, so they never get more than a ripple. */
  private rough() { this.now = !this.look3.water ? null : this.way && this.land && this.way.force > 2 ? seaway(2, this.way.dir) : this.way; this.pool.way(this.now); this.pool.deck(null); if (this.m) { this.m.u.uWash.value.z = 0; if (!this.range?.damaged) { this.m.body.rotation.set(0, 0, 0); if (!this.land) this.m.root.position.z = 0; } if (this.air) { this.air.root.position.z = 0; this.air.root.rotation.set(0, 0, 0); } } }
  /** Move the ship on her sea and let the flags fly. A damaged one already lies as the test range has put her, and the sea lifts her from there. */
  /** What she is making for: all she has, unless landing craft are in the water. */
  private get best() { const c = this.m!.c; if (this.rig && this.aloft) return Math.max(0, sailing(this.rig, 0)); /* she lies still off the beach */ if (this.land && !this.down && !this.deep) return 0; if (this.line?.out) return this.line.kind === 'dip' ? 0 : Math.min(c.speed, c.tow!.max * 0.8) * 0.5144; return (this.kts >= 0 ? this.kts : this.down ? c.subSpeed ?? c.speed : c.speed) * 0.5144; }
  /** how far she is under, and how far she means to go, m */ private deep = 0; private down = 0;
  /** How far down each order takes her: 0 at the surface, 1 with only her sail or island out of the water, 2 deep enough to cover the highest thing on her. */
  private depthOf(n: number) { const c = this.m!.c; return n === 2 ? Math.max(8, c.top + 5) : n ? c.semi ?? Math.max(1.5, Math.min(c.top - 1.5, c.eye - 2)) : 0; }
  /** Which of the three she has been told to do. */
  get dived() { return !this.down ? 0 : this.down < this.depthOf(2) - 0.1 ? 1 : 2; }
  /** The eye goes along with her. */
  dive(n: number) {
    const c = this.m?.c; if (!c?.maxDepth || this.range?.damaged || n === this.dived) return; const was = this.dived; this.look(false); this.down = this.depthOf(n); const keep = this.zoom, on = n === 2;
    if (on || was === 2) { this.view(on ? 'below' : 'orbit'); this.zoom = on ? Math.max(0.6, keep * 0.9) : keep; } if (on) { this.az = -0.8; this.el = -0.1; } else if (n) { this.goal = { az: this.az, el: 0.16, zoom: Math.max(c.semi ? 2.6 : 1.3, this.zoom), z: this.at.z, ...(c.semi ? { x: specOf(c.id)?.walls?.[0]?.x ?? c.L * -0.12, y: specOf(c.id)?.walls?.[0]?.y ?? 0 } : {}) }; } else if (was === 1 && c.semi) { this.goal = { az: this.az, el: 0.3, zoom: 1, z: this.at.z, x: 0 }; }
  }
  /** Takes her down or up, bow first, after the sea has had its way with her. */
  private sink(dt: number) {
    /* a landing ship shuts her doors first, and keeps them shut below */ if (this.land) { this.land.under = this.down > 0 || this.deep > 0; if (this.down && !this.deep && this.land.open) return; }
    const m = this.m!, c = m.c, D = Math.max(8, c.top + 5); if (!this.deep && !this.down) return; const gap = this.down - this.deep, v = Math.min(D / 9, 0.4 + Math.abs(gap) * 0.45), was = this.deep; this.deep = Math.abs(gap) < 0.03 ? this.down : was + Math.sign(gap) * Math.min(Math.abs(gap), v * dt);
    const s = this.now, rough = !!s && s.hs > 0.15, k = Math.exp(-this.deep / 6); if (rough) { m.root.position.z = (m.root.position.z) * k - this.deep; m.body.rotation.x *= k; m.body.rotation.y *= k; } else { m.root.position.z = -this.deep; m.body.rotation.set(0, 0, 0); } m.body.rotation.y += Math.min(0.09, 14 / c.L) * Math.max(-1, Math.min(1, gap / (D * 0.35)));
    const dry = this.deep < 0.3; if (this.air) this.air.root.visible = dry || !!c.semi; if (m.deck) m.deck.root.visible = dry || !!c.semi; m.flags.root.visible = dry; m.u.uDry.value = dry ? 1 : 0; if (this.mode === 'below') this.at.z += ((-c.T * 0.7 - this.deep) - this.at.z) * (1 - Math.exp(-dt * 3));
  }
  /** How far a hydrofoil is up on her foils, 0 to 1. */
  private get foils() { const c = this.m!.c; return c.foil && !this.range?.damaged ? Math.max(0, Math.min(1, (this.spd / (c.speed * 0.5144) - 0.35) / 0.3)) : 0; }
  /** masts and sails of the ship shown */ private rig: Rigging | null = null; /** where the wind comes from under sail, degrees off the bow to starboard */ private from = 130;
  private get aloft() { return !!this.rig && (this.rig.order > 0 || this.rig.set > 0.02); }
  /** Wind felt aboard: a light one from astern unless a sea has been picked, and a fresh breeze for a ship under sail. */
  private wind(v: number) { const s = this.now, sail = this.aloft; return felt(sail ? Math.max(9, s ? windMs(s.force) : 0) : s ? windMs(s.force) : 3, sail ? (this.from + 180) * DEG : s ? s.dir : Math.PI * 1.1, 0, v); }
  /** how far a ship that hangs in the air has turned, rad */ private round = 0;
  private ride(dt: number, v: number, hurt: boolean) {
    const m = this.m!, c = m.c, s = this.now, [wx, wy] = this.wind(v), rig = this.rig; if (c.hover) { this.round += c.hover * dt; if (!hurt) m.body.rotation.set(0, 0, -this.round); this.wash?.step(0, this.pool.gone, 0, 1); return; } m.flags.blow(dt, wx, wy); if (rig) { trimSails(c, rig, dt, wx, wy, 8); m.sail(rig, dt, Math.hypot(wx, wy)); if (!hurt) m.body.rotation.set(-rig.heel, 0, 0); } const heel = rig?.heel ?? 0; const up = this.foils, rise = (c.foil ?? 0) * up; this.wash?.step(v, this.pool.gone, s?.force ?? 0, up); if (rise && !hurt) m.root.position.z = rise; if (!s || s.hs <= 0.15) return; this.pool.roll(s); if (this.range) this.range.sea = this.lap; if (this.land) return;
    const o = motion(s, c, 0, this.pool.gone, 0, v, this.pool.clock), b = m.body.rotation, w = m.u.uWash.value; if (hurt) { this.pool.deck(null); m.root.position.z += o.heave; b.x -= o.roll; b.y -= o.pitch; w.z = 0; this.pool.lace(b, m.root.position.z); this.pool.spray(dt, 0, c.L, () => 0, v, wx, wy); return; }
    const calm = 1 - 0.8 * up; o.heave = o.heave * calm + rise; m.root.position.z = o.heave; b.set(-o.roll * calm - heel, -o.pitch * calm, 0); this.pool.deck(up > 0.2 || c.maxDepth ? null : [-0.5, -1 / 6, 1 / 6, 0.5].map((k) => hullAt(c, k * c.L * 0.98).z), c.L, c.B); o.heave += this.pool.lie(b, o.heave); m.root.position.z = o.heave; if (this.air) { this.air.root.position.z = o.heave; this.air.root.rotation.copy(b); }
    this.pool.lace(b, o.heave); const q = this.stem, free = Math.max(0.6, hullAt(c, c.L * 0.46).z), was = q.run, hit = up > 0.5 ? 0 : q.step(dt, o.bow, free, v, c.L), aft = (hullAt(c, c.L * 0.22).z - free) / (c.L * 0.24); w.set(c.L * 0.5 - q.run, free, up > 0.5 ? 0 : Math.min(1, q.level / 0.35), this.pool.clock % 4000); m.u.uWashB.value.set(c.L * 0.5 - q.tail, aft, c.L * 0.46, q.level);
    // The front of it breaks on every turret and house in its way.
    if (q.level > 0.3 && q.run > was) for (const d of c.mounts) { const s = c.L * 0.5 - d.x - c.B * 0.15; if (Math.abs(d.y) < c.B * 0.15 && s > was && s <= q.run) this.pool.burst(d.x + c.B * 0.15, free + aft * s + o.heave - d.x * Math.sin(b.y), c.B * 0.35, Math.min(1, q.level / 2)); } this.pool.spray(dt, hit, c.L, (x) => hullAt(c, x, true).hb, v, wx, wy); if (hit > 0.25) this.range?.plunge(hit);
  }
  /** hears what the weapons do */ ear: TestRange['ear'] = null;
  /** for the weapons of what is shown */ range: TestRange | null = null; private tex: THREE.Texture; private seen = 0;
  /** Points the weapons at a place on the screen. */
  aimAt(px: number, py: number) {
    this.ray.setFromCamera(new THREE.Vector2((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2), this.cam); const r = this.ray.ray; if (this.range) { this.seen = this.t; this.range.point(r); return; }
    // A director by itself: look at the floor under the pointer, or past it into the sky.
    if (!this.id.startsWith('G:')) return; const p = new THREE.Vector3(), b = this.base, L = this.dim.L; if (r.direction.z < -0.25 && r.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -this.floor.position.z), p)) this.gaze = { z: Math.atan2(p.y - b.y, p.x - b.x), e: Math.max(0, Math.min(1, Math.hypot(p.x - b.x, p.y - b.y) / L - 0.4)) * 0.8 }; else if (r.intersectPlane(new THREE.Plane(r.direction.clone(), -r.direction.dot(b)), p)) this.gaze = { z: Math.atan2(p.y - b.y, p.x - b.x), e: Math.max(0, Math.atan2(p.z - b.z, Math.hypot(p.x - b.x, p.y - b.y))) }; this.seen = this.t;
  }
  /** where a director standing alone is to look, rad */ private gaze: { z: number; e: number } | null = null;
  private ray = new THREE.Raycaster();
  /** Buttons that make sense for what is shown: [order, label]. */
  get orders(): [string, string][] {
    if (this.shifts) return [...(this.show2?.orders ?? []), ...this.shifts.s.shapes.map((n, i): [string, string] => ['shape:' + i, n])];
    const r = this.range, o: [string, string][] = []; if (this.show2) return this.show2.orders; if (!r) return o; if (!this.m) return [['fire:', 'Fire']]; const k = TestRange.sorts(this.m); for (const s of k) o.push(['fire:' + s, s]); if (k.length > 1) o.push(['fire:', 'Everything']);
    if (this.rig) { o.push(['sail:1', 'Set all sail'], ['sail:0.5', 'Topsails only'], ['sail:0', 'Furl sails'], ['wind:30', 'Wind ahead'], ['wind:90', 'Wind abeam'], ['wind:140', 'Wind on the quarter'], ['mast', 'Bring down a mast']); }
    if (this.m.c.maxDepth) o.push(['dive:0', 'Surface'], ['dive:1', 'Semi-submerged'], ['dive:2', 'Submerged']);
    if (this.air) o.push(['air:up', 'Launch aircraft'], ['air:down', 'Recover aircraft']); if (this.land) o.push(['land:out', 'Launch craft'], ['land:in', 'Recover craft']); for (const [f, n] of this.land ? [] : ([['', 'Calm'], ['3', 'Force 3'], ['6', 'Force 6'], ['9', 'Force 9']] as const)) o.push(['sea:' + f, n]); o.push(['hurt:hit', 'Shell hit'], ['hurt:fire', 'Fire on deck'], ['hurt:flood', 'Sink by flooding'], ['hurt:capsize', 'Capsize'], ['hurt:burn', 'Burn out'], ['mend', 'Repair']); return o;
  }
  order(o: string) {
    if (o.startsWith('shape:')) { if (this.shifts) { this.seen = this.t; this.change(+o.slice(6)); } return; }
    if (this.show2) { this.idle = 0; this.show2.order(o); return; } const [a, b] = o.split(':'); if (a === 'hurt') { this.look(false); this.deep = this.down = 0; } if (a === 'dive') this.dive(+b); if (a === 'fire') { this.seen = this.t; this.range?.fire(b); } else if (a === 'air') { if (b === 'up') this.air?.launch(); else this.air?.recover(); } else if (a === 'land') { if (b === 'out') this.land?.launch(); else this.land?.recover(); }
    else if (a === 'sail') this.rig!.order = +b; else if (a === 'wind') { this.from = +b; if (this.way) this.sea(this.way.force, this.from); } else if (a === 'mast') { const r = this.rig!, l = r.masts.map((m, i) => (m.fell < 0 ? i : -1)).filter((i) => i >= 0); if (l.length) fell(r, l[Math.floor(Math.random() * l.length)], this.from > 0 && this.aloft ? 1 : -1); }
    else if (a === 'sea') { this.sea(b ? +b : null, this.rig ? this.from : 35); this.onSea?.(b ? +b : 0); }
    else if (a === 'mend') { const id = this.id, keep = { az: this.az, el: this.el, zoom: this.zoom, at: this.at.clone(), mode: this.mode }; const fit = this.fit; this.id = ''; this.show(id, fit); this.az = keep.az; this.el = keep.el; this.zoom = keep.zoom; this.at.copy(keep.at); this.mode = keep.mode; } else if (a === 'hurt') { if (this.air) this.air.root.visible = false; if (this.land) { this.land.root.visible = false; } this.range?.start(b as Trial); }
  }
  private drop() { if (this.range) { this.range.dispose(); this.range = null; } }
  private line: TowShow | null = null;
  /** Whether she has a sonar to trail or let down, and whether it is out. */
  get sonar(): boolean | null { return this.line ? this.line.out : null; }
  get sonarName() { return !this.line ? '' : this.line.kind === 'dip' ? 'Dip sonar' : this.line.kind === 'fish' ? 'Tow sonar' : 'Tow array'; }
  stream(out: boolean) { if (this.line) this.line.out = out; }
  /** The graphics card prepares its programs beside the page, and the first picture waits for them, not the buttons. */
  private ready = false; private turn = 0; private fresh = false;
  private prepare() { this.ready = false; const n = ++this.turn, on = () => { if (n === this.turn) this.ready = true; }; this.tint(); this.r.shadowMap.enabled = true; this.r.compileAsync(this.scene, this.cam).then(on, on); }
  /** Gets a ship ready ahead of time, while nothing else is going on. */
  warm(id: string) { if (!this.m && !this.p) { this.show(id); this.fresh = false; this.prepare(); } }
  private wipe() { this.drop(); this.deep = this.down = 0; this.turn++; this.ready = false; this.fresh = true; this.start = 1; if (this.show2) { this.show2.dispose(); this.show2 = null; } if (this.line) { this.line.dispose(); this.line = null; } this.inside?.dispose(); this.inside = null; this.hold?.dispose(); this.hold = null; if (this.wash) { this.scene.remove(this.wash.root); this.wash.dispose(); this.wash = null; } this.gaze = null; if (this.cav) { this.scene.remove(this.cav.mesh); this.cav.dispose(); this.cav = null; } this.spots = []; this.grid = 0; this.work = null; this.goal = null; this.floor.visible = false; this.size = null; this.base.set(0, 0, 0); if (this.land) { this.scene.remove(this.land.root); this.land.dispose(); this.land = null; } if (this.air) { this.scene.remove(this.air.root); this.air.dispose(); this.air = null; } if (this.m) { this.scene.remove(this.m.root); this.m.dispose(); this.m = null; } if (this.p) { this.scene.remove(this.p); this.p.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); this.p = null; } this.rot = null; }
  private cav: ScrewFoam | null = null;
  showPlane(skin: string, look: 'flying' | 'parked' | 'folded' | 'run' | 'back' = 'flying') {
    const last = !this.same ? 1 : this.id.startsWith('p:') ? this.zoom : 1.7, key = `p:${skin}:${look}`, state = look === 'back' ? 'flying' : look; if (this.id === key) return; this.wipe(); this.id = key; const id = skin.split('@')[0], t = PLANES[id], g = (this.p = new THREE.Group()), mat = planeMaterial(), hull = planeMaterial(true), m = new THREE.Mesh((state === 'flying' && look !== 'back' ? bare(skin, state).g : plane(skin, state)).build(), hull); m.castShadow = m.receiveShadow = true; g.add(m); this.rot = state === 'flying' || state === 'run' ? new Movers(skin, g, mat) : null; if (look === 'back') { this.rot!.goal = 1; this.rot!.place(1); } this.pool.m.visible = false; this.scene.add(g); this.dim = { L: Math.max(t.len, t.span * 0.9), B: t.span, top: 2.5 }; this.light(this.dim.L * 1.3); this.zoom = this.start = last; if (this.same) this.dim = { L: Math.max(62, this.dim.L), B: Math.max(54, t.span * 0.87), top: 2.5 };
    if (state === 'flying' && look !== 'back') { this.show2 = new AirShow(id, g, mat, this.tex, this.rot, true); this.show2.wear(m, skin); this.show2.ear = (k, s) => this.ear?.(k, s); }
    if (state === 'flying' && t.dips) { const dip = new Dipper(g, mat); let last = this.t; const t0 = last; this.work = (now) => { dip.step(Math.min(0.1, now - last), (now - t0 + 28) % 30 < 16 && now - t0 > 1.9, 5.5, 7); last = now; }; }
  }
  /** A weapon mount by itself, guns raised a little. */
  showMount(id: string, paint = 'USA') { if (this.id === 'm:' + id) return; const m = mountModel(id, paint); this.lone('m:' + id, this.parts(m).map((q) => q.p), WEAPONS[id].size); }
  /** A missile by itself, for checking the artwork. */
  showMissile(id: string, stage: Stage = 'whole') { const key = `s:${id}:${stage}`; if (this.id !== key) this.lone(key, [[missileModel(id, stage), 0, 0, 0, 0]], 3); }
  /** A radar, director or other fitting by itself. */
  showGear(id: string, paint = 'USA', elev = 0) { const key = 'g:' + id + (elev || ''); if (this.id === key) return; const m = gearModel(id, paint), h = elev ? headOf(id, m) : null; this.lone(key, [[m.base, 0, 0, 0, 0], ...(h ? [[h.body, 0, 0, m.tz, 0], [h.head, h.x, 0, m.tz + h.z, -Math.min(elev, h.up)]] as Part[] : m.top ? [[m.top, 0, 0, m.tz, 0] as Part] : [])], 4); }
  private parts(m: MountModel): { p: Part; is: 'base' | 'gun' | 'lid' }[] { const o: { p: Part; is: 'base' | 'gun' | 'lid' }[] = [{ p: [m.base, 0, 0, 0, 0], is: 'base' }]; if (m.barrel) for (const y of m.ys) o.push({ p: [m.barrel, m.tx, y, m.tz, -8 * DEG], is: 'gun' }); if (m.lid) for (const [x, y] of m.cells!) o.push({ p: [m.lid, x + m.hinge!, y, m.lidZ ?? 0.03, 0], is: 'lid' }); for (const d of m.doors ?? []) o.push({ p: [d.on === 'house' ? swung(d) : d.g, d.x, d.y, d.z, d.pitch], is: 'lid' }); return o; }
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
    const ms = this.stage(key, parts); this.spots = spots; if (!WEAPONS[id]) return; /* bombs have no launcher to fire them from */ const p = this.p!, pivot = new THREE.Group(), here = m ? new THREE.Vector3() : new THREE.Vector3(mx, 0, low + 0.6); p.add(pivot); for (const q of ms.slice(0, n0)) if (q.parent === p) pivot.add(q); this.range = new TestRange(loneRig(id, p, pivot, m, ms.filter((_, i) => i < n0 && own[i].is === 'gun'), ms.filter((_, i) => i < n0 && own[i].is === 'lid'), low, this.dim.L, here), this.tex); this.range.ear = this.ear; this.scene.add(this.range.root); }
  /** A machine that changes its shape: which one it has now, and which it is going to. */
  private shape = 0; private want = 0; private still: (() => void) | null = null;
  get shifts() { return shifterOf(this.id.split(':')[1] ?? ''); }
  /** Shows it changing, starting from the shape it has now. */
  change(to: number) {
    if (this.id.endsWith(':turn')) { this.want = to; return; } const { s, at } = this.shifts!, last1 = s.shapes.length - 1; this.shape = at; this.want = to; const ps = s.pose(this.shape), all = new Geo(); for (const k of new Set([0, last1])) for (const q of s.pose(k)) all.add(q.g.moved(q.m), 0, 0, s.lowest(last1) - s.lowest(k));
    const ms = this.stage(`c:${this.id.split(':')[1]}:turn`, [[all, 0, 0, 0, 0], ...ps.map((q): Part => [q.g, 0, 0, 0, 0])]), low = s.lowest(last1); ms[0].visible = false; for (const q of ms) q.matrixAutoUpdate = false; let last = this.t;
    const set = () => { const up = low - s.lowest(this.shape); s.pose(this.shape).forEach((q, i) => { ms[i + 1].matrix.copy(q.m); ms[i + 1].matrix.elements[14] += up; ms[i + 1].matrixWorldNeedsUpdate = true; }); }; this.still = set; set();
    this.work = (t) => { const d = Math.min(0.1, t - last) / 4.5; last = t; if (this.shape === this.want) return; this.shape = toward(this.shape, this.want, d); set(); };
  }
  /** Holds the change at one moment, for checking the artwork. */
  freeze(t: number) { this.change(0); this.shape = this.want = t; this.still?.(); }
  /** A landing craft or vehicle on the floor. Walkers walk on the spot. */
  showCraft(id: string) {
    const key = 'c:' + id; if (this.id === key) return; const m = craftModel(id, 0), legs = m.legs ?? []; if (!legs.length) { this.stage(key, [[stowedGeo(id, 0), 0, 0, 0, 0]]); return; }
    const ms = this.stage(key, [[m.hull, 0, 0, 0, 0], ...legs.map((l): Part => [l.g, l.x, l.y, l.z, 0])]).slice(1); for (const q of ms) q.rotation.order = 'ZXY'; this.work = (t) => { const go = Math.max(0, Math.min(1, Math.sin(t * 0.5) * 4 + 2)); legs.forEach((l, i) => { const [a, b, c, up] = stride(l, t * 0.55, go); ms[i].rotation.set(b, c, a); ms[i].position.z = l.z + up; }); };
  }
  /** A page for a radar or director: aerials go round, directors look slowly from side to side. */
  showSet(id: string, paint: string) {
    const key = 'G:' + id; if (this.id === key) return; const d = GEARS[id], m = gearModel(id, paint), h = d.move === 'track' ? headOf(id, m) : null, ms = this.stage(key, [[m.base, 0, 0, 0, 0], ...(h ? [[h.body, 0, 0, m.tz, 0] as Part, [h.head, h.x, 0, m.tz + h.z, 0] as Part] : m.top ? [[m.top, 0, 0, m.tz, 0] as Part] : [])]), top = ms[1], head = h ? ms[2] : null; if (!top) return; let last = this.t; if (head) head.rotation.order = 'ZYX';
    this.work = (t) => {
      const dt = Math.min(0.1, t - last); last = t; if (d.move === 'spin') { top.rotation.z = -t * (d.w > 6 ? 0.75 : d.w > 3 ? 1.2 : 2); return; } if (d.move !== 'track') return;
      const g = this.gaze && t - this.seen < 20 ? this.gaze : { z: Math.sin(t * 0.35) * 1.1, e: 0.12 }, v = 1.6 * dt, a = top.rotation.z, off = wrap(g.z - a); top.rotation.z = a + Math.max(-v, Math.min(v, off));
      if (head && h) { const e = -head.rotation.y, z = top.rotation.z; head.rotation.set(0, -(e + Math.max(-v, Math.min(v, Math.min(h.up, g.e) - e))), z); head.position.set(Math.cos(z) * h.x, Math.sin(z) * h.x, m.tz + h.z); }
    };
  }
  private light(L: number) { const c = this.sun.shadow.camera; c.left = c.bottom = -L * 0.56; c.right = c.top = L * 0.56; c.near = L * 0.05; c.far = L * 4; c.updateProjectionMatrix(); this.sun.shadow.normalBias = Math.min(0.06, L * 0.004); this.sun.position.set(this.base.x + L * 0.45, this.base.y - L * 0.8, this.base.z + L * 1.05); this.sun.target.position.copy(this.base); }
  /** All aircraft at one scale, instead of each filling the view. */ same = false; /** zoom to begin a view with */ private start = 1; /** loads, flares and parachutists of an aircraft */ show2: AirShow | null = null;
  /** what the ship on show has been given: name, load, air group */ fit: Outfit = {};
  show(id: string, fit: Outfit = {}) { if (this.id === id && JSON.stringify(fit) === JSON.stringify(this.fit)) return; this.wipe(); this.id = id; this.fit = fit; const c = outfit(SHIPS[id], fit); this.m = new ShipModel(this.r, c); this.rig = newRigging(c); this.m.u.uWaterFx.value = 0; wet(this.m.mat); this.scene.add(this.m.root); const sc = this.m.spins.filter((q) => q.s.kind === 'prop').map((q): [number, number, number, number] => { let r = 0; for (let i = 0; i < q.s.g.p.length; i += 3) r = Math.max(r, Math.hypot(q.s.g.p[i + 1], q.s.g.p[i + 2])); return [q.s.x, q.s.y, q.s.z, r]; }); if (sc.length) { this.cav = new ScrewFoam(sc, c.L); this.scene.add(this.cav.mesh); } if (DeckShow.fits(id)) { this.air = new DeckShow(this.m); this.scene.add(this.air.root); } if (LandShow.fits(id)) { this.land = new LandShow(this.m); this.scene.add(this.land.root); } this.range = new TestRange(this.m, this.tex); this.range.ear = this.ear; this.scene.add(this.range.root); this.zoom = 1; this.dim = c; this.pool.fit(c.L, this.m.assets.geo); this.pool.m.visible = true; this.light(c.L); this.stem = new BowSea(); this.rough(); this.wash = new Wash(c, this.m.assets.skirt, this.tex, this.pool.swell); this.scene.add(this.wash.root); this.spd = this.best; if (c.tow) { this.line = new TowShow(c, this.m.assets.geo); this.scene.add(this.line.root); } if (hasHangar(c)) this.inside = new HangarView(this.m); if (hasWell(c)) this.hold = wellView(this.m); }
  /** Metres on the model for one pixel on screen. */
  /** metres to a pixel when a picture is drawn with another camera */ fine: number | null = null;
  private get wpp() { return (2 * this.dist * Math.tan(6 * DEG)) / innerHeight / this.zoom; }
  /** Slide the model under the pointer. */
  pan(dx: number, dy: number) {
    this.idle = 0; this.goal = null; const e = this.cam.matrixWorld.elements, k = this.wpp, d = this.dim; this.at.x -= (e[0] * dx - e[4] * dy) * k; this.at.y -= (e[1] * dx - e[5] * dy) * k; this.at.z -= (e[2] * dx - e[6] * dy) * k;
    /* as far as the beach, where there is one */ const far = this.land ? 520 : 0, side = this.land ? 300 : 0; this.at.set(Math.max(-d.L * 0.55 - far, Math.min(d.L * 0.55 + far, this.at.x)), Math.max(-d.B - side, Math.min(d.B + side, this.at.y)), Math.max(-d.B, Math.min(d.top * 1.1, this.at.z)));
  }
  /** Zoom by a factor, keeping what is under (px, py) where it is. */
  zoomBy(f: number, px = this.mid[0], py = this.mid[1]) { const z = Math.max(0.08, Math.min(40, this.zoom * f)), k = 1 - z / this.zoom, dx = (px - this.mid[0]) * k, dy = (py - this.mid[1]) * k; this.zoom = z; this.pan(dx, dy); }
  /** One-finger drag: turns the model, or slides it in the flat top and side views. */
  swipe(dx: number, dy: number) { if (this.mode === 'orbit' || this.mode === 'below') this.drag(dx, dy); else this.pan(dx, dy); }
  view(m: Look) { this.goal = null; this.mode = m; this.zoom = this.start; this.idle = 0; this.at.set(0, 0, 0); if (m === 'top') { this.az = -Math.PI / 2; this.el = 89.9 * DEG; } else if (m === 'side') { this.az = -Math.PI / 2; this.el = 1.5 * DEG; } else if (m === 'below') { this.az = -2.25; this.el = -0.24; this.at.z = this.m ? -this.m.c.T * 0.7 : 0; } else { this.az = -0.9; this.el = 0.5; } }
  /** Swing smoothly round to a view instead of jumping. */
  /** Whether there is a hangar to look into, and whether it stands open. */
  get hangar(): boolean | null { return this.inside ? this.inside.open : null; }
  /** The same for the dock and vehicle deck of a landing ship. */
  get well(): boolean | null { return this.hold ? this.hold.open : null; }
  get hangarName() { const h = this.inside; return h?.open ? h.names[h.at] : 'Hangar'; }
  /** Opens the hangar, goes one level down where there is another below, or closes it. */
  below() { const h = this.inside; if (!h) return; if (h.next()) { const f = h.focus; if (this.goal) { this.goal.z = f.z; this.goal.x = f.x; } else { this.at.z = f.z; this.at.x = f.x; } } else this.look(!h.open); }
  /** What the button for it says. */
  get wellName() { const h = this.hold; return h?.names.length && h.open ? (AMPH[this.m!.c.id] ? `Vehicle deck: ${h.names[h.at]}` : h.names[h.at]) : AMPH[this.m?.c.id ?? ''] ? 'Vehicle deck' : h?.names[0] ?? 'Vehicle deck'; }
  /** Opens the vehicle deck, goes one level down where there are several, or closes it. */
  dig() { const h = this.hold; if (!h) return; const on = h.open; if (h.next()) { if (!on) this.look(true, true); else if (this.goal) this.goal.z = h.focus.z; else this.at.z = h.focus.z; } else this.look(false, true); }
  /** Opens the hangar from above and goes up to it, or closes it again. */
  look(open: boolean, well = false) {
    const h = well ? this.hold : this.inside, o = well ? this.inside : this.hold; if (!h || h.open === open) return; if (open && o?.open) o.open = false; h.open = open; if (this.land) this.land.root.visible = !(open && well) || !!AMPH[this.m!.c.id]?.dock?.inside; if (this.air && !this.range?.damaged) this.air.root.visible = !(open && h.focus.flat); if (!open) { this.glide('orbit'); return; }
    const f = h.focus, to = -2.45; let d = (to - this.az) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; this.mode = 'orbit'; this.idle = 0; this.goal = { az: this.az + d, el: 0.95, zoom: Math.max(1, (this.m!.c.L * 0.85) / Math.max(24, f.span * (f.flat ? 1 : 1.5))), z: f.z, x: f.x };
  }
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
    if (!this.m && !this.p) return; if (this.fresh) { this.fresh = false; this.prepare(); } this.t += dt; this.idle += dt; const go = this.goal; if (go) { const k = 1 - Math.exp(-dt * 5); this.az += (go.az - this.az) * k; this.el += (go.el - this.el) * k; this.zoom += (go.zoom - this.zoom) * k; this.at.x += ((go.x ?? 0) - this.at.x) * k; this.at.y += ((go.y ?? 0) - this.at.y) * k; this.at.z += (go.z - this.at.z) * k; if (Math.abs(go.az - this.az) + Math.abs(go.el - this.el) + Math.abs(go.zoom - this.zoom) < 0.002) { this.az = go.az; this.el = go.el; this.zoom = go.zoom; this.at.x = go.x ?? 0; this.goal = null; } }
    else if ((this.mode === 'orbit' || this.mode === 'below') && this.idle > 4 && this.zoom < 1.05 && Math.hypot(this.at.x, this.at.y) < 1) this.az += dt * 0.08;
    const c = this.dim, w = innerWidth, h = innerHeight, vw = Math.max(120, w - left - right), vh = Math.max(80, h - bottom - top); this.cam.aspect = w / h; const half = Math.tan(6 * DEG);
    const across = Math.max(Math.abs(Math.sin(this.az)), 0.35) * c.L, needW = (across * 1.12) / (2 * half * (vw / h)), needH = (Math.max(c.top * 1.7, c.L * 0.5 * Math.abs(Math.cos(this.az) * Math.sin(this.el)) * 2 + c.B)) / (2 * half * (vh / h)), q = this.size, sa = Math.abs(Math.sin(this.az)), ca = Math.abs(Math.cos(this.az)), se = Math.abs(Math.sin(this.el)), ce = Math.cos(this.el),
      D = (this.dist = q ? Math.max((sa * q.x + ca * q.y) * 1.12 / (vw / h), (se * (ca * q.x + sa * q.y) + ce * q.z) * 1.2 / (vh / h)) / (2 * half) + (ca * q.x + sa * q.y) * ce * 0.5 : Math.max(needW, needH)), a = this.at, b = this.base; this.mid = [left + vw / 2, top + vh / 2]; /* far out the eye moves back, so that nothing is cut off */ const out = Math.min(1, this.zoom), E = D / out; this.cam.zoom = this.zoom / out;
    const tz = this.m || this.id.startsWith('p:') ? c.top * 0.28 * Math.cos(this.el) * (this.el < 0 ? Math.max(0, 1 + this.el * 8) : 1) : 0, X = a.x + b.x, Y = a.y + b.y, Z = a.z + b.z; this.cam.position.set(X + Math.cos(this.az) * Math.cos(this.el) * E, Y + Math.sin(this.az) * Math.cos(this.el) * E, Z + Math.sin(this.el) * E + tz); this.cam.up.set(0, 0, 1); if (this.el > 1.5) this.cam.up.set(0, 1, 0); this.cam.near = E * (this.m ? 0.02 : 0.05); this.cam.far = E * (this.m ? 60 : 6); this.cam.lookAt(X, Y, Z + tz);
    this.cam.setViewOffset(w, h, (right - left) / 2, (bottom - top) / 2, w, h); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    this.work?.(this.t); if (this.range) this.range.below = this.deep > 1 || this.down > 0; if (this.air) this.air.under = this.deep; const hurt = !!this.range?.damaged; if (!hurt) { this.air?.step(dt); if (this.land) { const h = this.hold instanceof HoldView ? this.hold : null; this.land.roof = h?.roof ?? Infinity; this.land.step(dt); h?.live(this.land.w.ships[0].landing!); } } if (this.range && this.range.aim && this.t - this.seen > 20) this.range.rest(); const m0 = this.m; this.rot?.turn(dt); this.show2?.step(dt); if (m0) { /* she stops when hit, and eases down for her landing craft */ const to = hurt ? 0 : this.best; this.spd += Math.max(-dt * 2.5, Math.min(dt * 1.5, to - this.spd)); } const v = m0 ? this.spd : 0; if (this.range) { this.range.run = v; this.range.wind = this.wind(v); this.range.rig = this.rig; this.range.steam = !this.aloft; this.range.blow = [this.aloft ? Math.max(5, this.now?.force ?? 0) : 2, (this.from + 180) * DEG]; } this.pool.step(dt, v); if (m0) { m0.point = this.range?.look ?? null; m0.turn(dt, !hurt, [], 0.05, hurt ? 0 : 1); } this.range?.step(dt, this.fine ?? this.wpp); this.line?.step(dt); this.inside?.step(this.air?.w.ships[0].floats?.below); this.hold?.step(); if (m0) { this.ride(dt, v, hurt); if (!hurt) this.sink(dt); } // Weapons and directors follow the pointer; left alone they go back to rest.
    this.cav?.step(dt, !hurt && this.cam.position.z < 0 ? Math.min(1, v / (m0!.c.speed * 0.5144)) : 0);
    this.pool.edge = (this.range?.upright ?? true) && !(m0 && (this.foils > 0.3 || this.deep > 0.5)); if (this.wash) this.wash.root.visible = this.look3.wakes && this.cam.position.z > 0 && this.deep < this.m!.c.top * 0.5; this.tint(); this.r.toneMappingExposure = 1; this.r.shadowMap.enabled = true; if (this.ready) this.r.render(this.scene, this.cam);
  }
}
