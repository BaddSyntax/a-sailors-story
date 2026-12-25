import * as THREE from 'three';
import { loneUniforms, scorched, shipMaterial, type ShipUniforms } from '../render/shipmodel.ts';
import type { MountModel } from '../render/mounts.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { Particles, PK } from '../render/particles.ts';
import { roundsOf } from '../render/rounds.ts';
import { clamp, DEG, wrap } from '../sim/math.ts';
import { elevLimits, holdElev } from '../sim/elevation.ts';
import { gapOf, ripple } from '../sim/salvo.ts';
import { BURN, isRocket } from '../render/salvolayer.ts';
import { WEAPONS, type DepthCharge, type Gun, type Missile, type Weapon } from '../sim/weapons.ts';
import { boreOf } from '../render/mouths.ts';
import { hasBooster, missileGeo, type Stage } from '../render/missile_shapes.ts';
import { cellOf, lidOf } from '../sim/cells.ts';
import { coldLaunch, engineOf } from '../sim/flightpath.ts';
import { exitOf, hatOf, hatsOf, type Exit } from '../sim/hatches.ts';
import { World, type Ship } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { funnelSmoke } from '../render/funnelsmoke.ts';
import type { Rigging } from '../sim/rigging.ts';
import { ignite, vent } from '../sim/fires.ts';
import { flow, shellHit, sink, torpedoHit } from '../sim/damage.ts';

/** Something to be heard: `size` is the bore in mm of a gun or a splash, the length in m of a missile, or how big a blast is. */
export type Noise = 'gun' | 'splash' | 'missile' | 'blast' | 'torpedo';
export type Trial = 'hit' | 'fire' | 'flood' | 'capsize' | 'burn';
export interface Pose { brg: number; elev: number; recoil: number; hp: number; cell?: number; /** missile hatch, 0 shut to 1 open */ open?: number; ammo?: number }
type Holder = Pick<MountModel, 'tx' | 'tz' | 'ys' | 'muzzle' | 'cells'> & Partial<Pick<MountModel, 'base' | 'barrel'>>;
/** What the range needs of a ship: a ShipModel, or a mount standing alone. */
export interface Rig { c: ShipClass; u?: ShipUniforms; assets?: { hull: { funnels: number[][] } }; root: THREE.Object3D; body: THREE.Object3D; hull: THREE.Object3D; groups: { idx: number[]; model: Holder }[]; pose(ps: Pose[], mpp: number): void; /** height of the floor it stands on, for a mount ashore */ floor?: number }
interface Shot { at: THREE.Vector3; v: THREE.Vector3; t: number; life: number; kind: 'shell' | 'missile' | 'torpedo' | 'bomb' | 'rocket' | 'junk'; cal: number; up: number; dir: THREE.Vector3; mesh?: THREE.Mesh; puff: number; /** out of a submarine, rocket not yet lit */ swim?: Exit; /** where a missile turns to */ to?: THREE.Vector3; /** a missile on its way: which one, whether the booster has gone, thrown out by gas and not yet lit, and the cell or tube it came from */ id?: string; clean?: boolean; cold?: boolean; vent?: { at: THREE.Vector3; up: THREE.Vector3; cell: boolean }; high?: boolean; /** the water under it when last looked at */ low: number; /** a tracer */ glow?: boolean; /** kg of explosive that goes off under water */ boom?: number }
const G = 9.81, V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** What a weapon is called on the firing buttons. */
export const sortOf = (w: Weapon) => (w.kind === 'gun' ? (w.rocket ? 'Rockets and mortars' : w.cal >= 100 ? 'Guns' : 'Light guns') : w.kind === 'msl' ? 'Missiles' : w.kind === 'torp' ? 'Torpedoes' : w.mine ? 'Mines' : w.fwd ? 'Rockets and mortars' : 'Depth charges');

/** A ship in the encyclopedia put through her paces: weapons that follow the pointer and fire, and damage worked by the same rules as a battle. The ship lies at the origin with her bow along +x. */
export class TestRange {
  root = new THREE.Group(); private m: Rig; private ps: Pose[]; private parts: Particles; private shots: Shot[] = []; private due: { t: number; i: number; k: number }[] = []; private t = 0; private mat: THREE.Material; /** the same, but nothing below the deck shows */ private cut: THREE.Material | null = null; /** rounds fired by each mount */ private sent: number[] = []; /** launchers with a lid over each cell */ private lids: boolean[]; /** when each gun is loaded again */ private ready: number[] = []; /** charges sinking, and when they go off */ private deep: { x: number; y: number; z: number; t: number; q: number }[] = []; /** thrown-up water still to come */ private late: { t: number; f: () => void }[] = []; private streaks: [THREE.InstancedMesh, THREE.InstancedMesh]; private geo = new Map<string, THREE.BufferGeometry>();
  private w: World | null = null; private s: Ship | null = null; private rate = 1; private trial: Trial | null = null; private since = 0; private acc = 0; private fed = 0; private roll = 0; private pitch = 0; private low = 0; private heights = new Map<string, number>(); private ray = new THREE.Raycaster();
  /** where the pointer aims, or null for guns at rest */ aim: THREE.Vector3 | null = null; /** drawn-out look at elevation when aiming at the sea from above */ private lift = 0; /** with nobody aiming, the barrels stay raised until then */ private loose = 0;
  constructor(m: Rig, tex: THREE.Texture) {
    this.m = m; this.mat = shipMaterial(loneUniforms()); this.parts = new Particles(tex, 2600); this.parts.mat.uniforms.tall.value = 1; this.root.add(this.parts.mesh); this.streaks = [true, false].map((glow) => { const q = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 6).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial(glow ? { color: new THREE.Color(3.2, 1.5, 0.55), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } : { color: 0x2a2622 }), 500); q.frustumCulled = false; q.count = 0; this.root.add(q); return q; }) as [THREE.InstancedMesh, THREE.InstancedMesh]; this.ps = m.c.mounts.map((d) => ({ brg: (d.stow ?? d.face) * DEG, elev: 0, recoil: 0, hp: 1 })); this.lids = m.c.mounts.map((d) => { const w = WEAPONS[d.w]; return w.kind === 'msl' && w.launcher === 'vls' && !hatsOf(m.c, d) && !!m.groups.some((g) => g.model.cells?.length && g.idx.some((i) => m.c.mounts[i] === d)); });
  }
  /** told of everything that makes a noise */ ear: ((k: Noise, size: number) => void) | null = null;
  /** Kinds of weapon aboard, for the buttons. */
  static sorts(m: Rig) { return [...new Set(m.c.mounts.map((d) => sortOf(WEAPONS[d.w])))]; }
  /** Points the weapons along a ray from the camera: at the sea seen from above, or up beside the ship seen from the side. */
  point(ray: THREE.Ray) {
    const L = this.m.c.L, p = V(0, 0, 0); if (ray.direction.z < -0.25) { if (!ray.intersectPlane(new THREE.Plane(V(0, 0, 1), 0), p)) return; this.lift = clamp((Math.hypot(p.x / 1.4, p.y) / L - 0.1) / 0.55, 0, 1); }
    else { const n = ray.direction.clone(); if (!ray.intersectPlane(new THREE.Plane(n, 0), p)) return; this.lift = -1; }
    this.aim = p;
  }
  /** masts and sails, the same ones in a trial */ rig: Rigging | null = null; /** force and bearing of the wind off the bow, for a ship under sail */ blow: [number, number] = [2, 0]; /** fires drawn */ steam = true; private reek = 0; /** wind over the deck, m/s */ wind: [number, number] = [-2, 0.5];
  /** speed of the ship, m/s: what lies on the water drops astern */ run = 0;
  rest() { this.aim = null; }
  /** Fires every weapon of one kind that bears, or one weapon by its id with a # in front; all of them without a kind. If nobody is aiming, each fires the way it faces. Returns how many. */
  fire(sort = '') {
    const c = this.m.c; if (!this.aim) this.loose = Math.max(this.loose, this.t + 5); let n = 0;
    /* one torpedo at a time, from the tubes that have fired least */ let tube = -1; c.mounts.forEach((d, i) => { const w = WEAPONS[d.w]; if (w.kind === 'torp' && !(sort && (sort[0] === '#' ? d.w !== sort.slice(1) : sortOf(w) !== sort)) && this.ps[i].hp > 0 && !(this.s && this.s.mounts[i].hp <= 0) && this.want(i).bears && (tube < 0 || (this.sent[i] ?? 0) < (this.sent[tube] ?? 0))) tube = i; });
    c.mounts.forEach((d, i) => { const w = WEAPONS[d.w]; if ((sort && (sort[0] === '#' ? d.w !== sort.slice(1) : sortOf(w) !== sort)) || this.ps[i].hp <= 0 || (this.s && this.s.mounts[i].hp <= 0)) return; const q = this.want(i); if (!q.bears || (w.kind === 'torp' && i !== tube)) return; const hats = hatsOf(c, d); if (hats) { if (this.due.some((o) => o.i === i)) return; const p = this.ps[i], all = d.rounds ?? (w as Missile).rounds; if (!p.ammo) p.ammo = all; p.cell = hatOf(d, hats, all - p.ammo); p.open = 0; n++; this.due.push({ t: this.t + 2.4 + (n % 5) * 0.25, i, k: p.cell }); return; } n++;
      // Barrels of a turret fire a moment apart; light guns fire a burst.
      const wait = w.train ? clamp(Math.abs(wrap(q.brg - this.ps[i].brg)) / DEG / this.speed(w), 0, 6) + 0.25 : 0.1, tubes = w.kind === 'gun' ? w.barrels : w.kind === 'msl' && w.launcher === 'vls' ? (this.m.floor !== undefined ? 4 : 2) : w.kind === 'dc' && w.fwd ? w.tubes : w.kind === 'torp' ? 1 : Math.min(w.tubes, 4), burst = w.kind === 'gun' && w.rocket && w.barrels < 3 ? 4 : 1;
      if (w.kind === 'gun' && !w.rocket && !w.beam) { this.series(i, w, wait); return; }
      const first = this.sent[i] ?? 0, lid = this.lids[i] ? Math.max(0, 0.9 - wait) : 0; if (w.kind === 'msl') { if (this.due.some((o) => o.i === i)) return; this.sent[i] = first + tubes; } else if (w.kind === 'torp') this.sent[i] = first + 1;
      for (let r = 0; r < burst; r++) for (let q = 0, k = first; q < tubes; q++, k++) this.due.push({ t: this.t + wait + lid + r * (w.kind === 'gun' && w.rocket ? 1.4 : 0.09) + q * (w.kind === 'gun' ? (w.rocket ? gapOf(w) : 0.05) : w.kind === 'msl' ? (this.lids[i] ? 1.4 : 0.8) : w.kind === 'dc' && w.fwd ? ripple(w) : 0.45) + (n % 7) * 0.06, i, k }); });
    return n;
  }
  /** Guns fire as fast as they really can: a few seconds of it for a quick one, a single salvo for a slow one, and the next only when they are loaded again. */
  private series(i: number, w: Gun, wait: number) {
    const gap = 60 / w.rof, secs = w.rof >= 900 ? 1.6 : w.rof > 60 ? 2.4 : 5, n = Math.max(1, Math.floor(secs / gap)), t0 = Math.max(this.t + wait, this.ready[i] ?? 0); if (t0 > this.t + wait + Math.max(gap, secs) + 0.2) return; const quick = w.rof > 60;
    for (let r = 0; r < n; r++) for (let q = 0; q < w.barrels; q++) this.due.push({ t: t0 + r * gap + (quick ? (q * gap) / w.barrels : q * 0.05) + (quick ? (Math.random() - 0.5) * gap * 0.35 : Math.random() * 0.12), i, k: q });
    this.ready[i] = t0 + n * gap; if (!this.aim) this.loose = Math.max(this.loose, t0 + n * gap + 1);
  }
  /** the surface at a place, for a sea with waves on it */ sea: (x: number, y: number) => number = () => 0;
  /** A level aim as the gunner of a rolling ship must lay it: bearing and elevation, rad, measured on her deck. */
  private laid(brg: number, e: number): [number, number] { const v = V(Math.cos(brg) * Math.cos(e), -Math.sin(brg) * Math.cos(e), Math.sin(e)).applyQuaternion(this.m.body.quaternion.clone().invert()); return [Math.atan2(-v.y, v.x), Math.asin(clamp(v.z, -1, 1))]; }
  /** Where what mount `i` fires is bound for: the place aimed at, or far out along the way it faces. */
  private bound(i: number) { if (this.aim) return this.aim; const d = this.m.c.mounts[i], a = this.ps[i].brg; return V(d.x + Math.cos(a) * 1e4, d.y - Math.sin(a) * 1e4, 0); }
  private speed(w: Weapon) { return Math.max(w.train * 3, 14); }
  private want(i: number) {
    const d = this.m.c.mounts[i], w = WEAPONS[d.w], rest = (d.stow ?? d.face) * DEG; if (!this.aim) { const up = this.t < this.loose, along = Math.abs(Math.sin(rest)) < 0.5; /* tubes lie fore and aft at sea and are swung out to fire */ return { brg: up && w.kind === 'torp' && w.train && along ? (Math.abs(Math.sin(d.face * DEG)) > 0.5 ? d.face : i % 2 && Math.abs(d.y) < 1 ? 270 : d.y > 1 ? 270 : 90) * DEG : rest, elev: w.kind === 'gun' ? clamp(up ? Math.min(w.maxElev, w.rocket ? 32 : 14) : holdElev(w.id, 0), ...elevLimits(w.id)) : up && w.kind === 'msl' && w.launcher === 'arm' ? 35 : 0, bears: up }; } const dx = this.aim.x - d.x, dy = this.aim.y - d.y, lim = d.arc * DEG, sea = w.kind === 'gun' ? w.maxElev : w.kind === 'msl' && w.launcher === 'arm' ? 45 : 0, [lo, hi] = w.kind === 'gun' ? elevLimits(w.id) : [0, sea];
    const [rel, up] = this.laid(Math.atan2(-dy, dx), this.lift >= 0 ? this.lift * sea * DEG : Math.atan2(this.aim.z - d.z, Math.hypot(dx, dy))), off = wrap(rel - d.face * DEG);
    // Tubes and boxes that cannot turn have their own line; what they fire turns onto the target itself.
    const free = !w.train; return { brg: free ? rest : wrap(d.face * DEG + clamp(off, -lim, lim)), elev: clamp(up / DEG, lo, hi), bears: free || Math.abs(off) <= lim + 0.02 };
  }
  /** Damage by the rules of the game, speeded up so that an hour passes in a minute. */
  start(k: Trial) {
    const c = this.m.c; if (!this.w) { this.w = new World({ title: '', seed: 1 + Math.floor(Math.random() * 1e6), hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: Math.PI / 2, ai: false, speed: 0 }, { cls: 'liberty', side: 1, x: 90000, y: 0, hdg: 0, speed: 0, target: true, ai: false }] }); this.s = this.w.ships[0]; this.s.throttle = 0; }
    const w = this.w, s = this.s!, R = Math.random, side = this.aim && this.aim.y > 0 ? 1 : -1; if (s.sunk) return; if (k !== 'hit' || !this.trial) { this.since = 0; this.trial = k; }
    if (k === 'hit') { const g = WEAPONS[c.full > 9000 ? 'us16_50' : 'us5_38']; const gun = (g?.kind === 'gun' ? g : Object.values(WEAPONS).find((q) => q.kind === 'gun' && q.cal > (c.full > 9000 ? 280 : 100)))!; if (gun.kind === 'gun') { const x = (R() - 0.5) * c.L * 0.7, y = side * R() * c.B * 0.3; shellHit(w, s, { gun, from: 1, ap: c.belt > 100, x0: 0, y0: 0, x1: x, y1: y, t0: 0, t1: 0, shot: { vel: 480, fall: 0.35 } as never, bat: 0, seen: true }, x, y, this.top(x, y), R() < 0.5, true, Math.PI / 2); this.blast(x, y, gun.cal / 100); } this.rate = Math.max(this.rate, 6); }
    else if (k === 'fire') { const x = (R() - 0.5) * c.L * 0.6; ignite(w, s, x, side * R() * c.B * 0.2, 1.5, 'open'); this.blast(x, 0, 2); this.rate = 6; }
    else if (k === 'burn') { for (let i = 0; i < 3; i++) { const x = (i - 1) * c.L * 0.18 + (R() - 0.5) * 6; ignite(w, s, x, (R() - 0.5) * c.B * 0.3, 2.6, i % 2 ? 'inside' : 'open'); this.blast(x, 0, 3); } this.rate = 14; }
    else { this.strike(side); this.rate = 14; }
  }
  private strike(side: number, x = (Math.random() - 0.4) * this.m.c.L * 0.5) { this.ear?.('blast', 4); const t = Object.values(WEAPONS).find((q) => q.kind === 'torp' && q.warhead > 200 && !q.homing)!; if (t.kind === 'torp') torpedoHit(this.w!, this.s!, t, x, side); const y = (side * this.m.c.B) / 2; this.parts.add(PK.SPLASH, x, y, 2, 13, 2.8, [0.95, 0.98, 1], 1, { z: 5, vz: 12 }); this.parts.add(PK.SPLASH, x, y, 1, 8, 3.4, [1, 1, 1], 1, { z: 12, vz: 17 }); this.parts.add(PK.FLASH, x, y, 9, 16, 0.3, [1, 0.6, 0.3], 0.8, { z: 1 }); }
  /** Height of whatever is uppermost at a place on the ship. */
  private top(x: number, y: number) {
    const k = `${Math.round(x)},${Math.round(y)}`, h = this.heights.get(k); if (h !== undefined) return h; const b = this.m.body, r = b.rotation.clone(), z = this.m.root.position.z; b.rotation.set(0, 0, 0); this.m.root.position.z = 0; this.m.root.updateMatrixWorld(true); this.ray.set(V(x, y, 200), V(0, 0, -1)); const q = this.ray.intersectObject(this.m.hull, false)[0]?.point.z ?? 5; b.rotation.copy(r); this.m.root.position.z = z; this.m.root.updateMatrixWorld(true); this.heights.set(k, q); return q;
  }
  /** A place on the ship as she lies now, listing and settling. */
  private place(x: number, y: number, z: number) { return this.m.body.localToWorld(V(x, y, z)); }
  private blast(x: number, y: number, k: number) { this.ear?.('blast', k); const p = this.place(x, y, this.top(x, y)), P = this.parts, R = Math.random; P.add(PK.FLASH, p.x, p.y, 3 + k * 4, 4 + k * 6, 0.22, [1, 0.6, 0.25], 0.9, { z: p.z + 1 }); for (let i = 0; i < 3 + k * 3; i++) { const a = R() * 6.28, q = R() * 9; P.add(PK.FIRE, p.x, p.y, 0.6, k * (1.2 + R() * 1.5), 0.3 + R() * 0.4, [1, 1, 1], 1, { z: p.z + 1, vx: Math.cos(a) * q, vy: Math.sin(a) * q, vz: 3 + R() * 9, drag: 1 }); P.add(PK.SMOKE, p.x, p.y, 1, k * (2.5 + R() * 3), 4 + R() * 4, [0.09, 0.085, 0.08], 0.7, { z: p.z + 1, vx: Math.cos(a) * q * 0.5, vy: Math.sin(a) * q * 0.5, vz: 3 + R() * 5, drag: 0.8 }); } }
  /** One line for the page: how she is doing. */
  get state(): string {
    const s = this.s; if (!s) { let n = 1e9; for (const q of this.due) if (WEAPONS[this.m.c.mounts[q.i].w].kind === 'gun') n = Math.min(n, q.t - this.t); return n < 1e9 && n > 1.5 ? `Loading, ${Math.ceil(n)} s` : ''; } const w = this.w!, fl = s.flood.reduce((a, b) => a + b, 0), li = Math.abs(s.list) / DEG; if (s.sunk) return `${s.capsized ? 'Capsized' : 'Sinking'} after ${Math.max(1, Math.round((w.t - s.sinkT) / 60))} minutes`;
    return [`${Math.floor(w.t / 60)} min`, li > 1 ? `list ${li.toFixed(0)}° to ${s.list > 0 ? 'starboard' : 'port'}` : '', fl > 0.02 ? 'taking on water' : '', s.fire > 5 ? 'major fire' : s.fire > 0.1 ? 'on fire' : ''].filter(Boolean).join(', ') + (li <= 1 && fl <= 0.02 && s.fire <= 0.1 ? ', under control' : '');
  }
  get damaged() { return !!this.w; }
  /** Still floating on her marks. */
  get upright() { return Math.abs(this.roll) < 0.04 && Math.abs(this.pitch) < 0.006 && this.low < 0.4; }
  /** A missile leaves a submarine: up out of its hatch, or out of a torpedo tube and up through the sea. */
  private rise(i: number, k: number, out: Exit | null) {
    const c = this.m.c, d = c.mounts[i], w = WEAPONS[d.w] as Missile, p = this.ps[i], hats = hatsOf(c, d), P = this.parts, R = Math.random, mesh = this.model(d.w), turn = this.m.body.quaternion; p.recoil = 1; if (p.ammo) p.ammo--; const fwd = V(1, 0, 0).applyQuaternion(turn);
    if (hats) {
      const h = hats[k], at = this.place(h.x, h.y, this.top(h.x, h.y) - 0.5), a = h.lean ?? Math.PI / 2, up = V(Math.cos(a), 0, Math.sin(a)).applyQuaternion(turn); if (mesh) mesh.position.copy(at); for (let j = 0; j < 14; j++) { const q = R() * 6.28; P.add(PK.SMOKE, at.x, at.y, h.r, h.r * (2 + R() * 2.5), 1.8 + R() * 2, [0.92, 0.94, 0.95], 0.5, { z: at.z + 0.8, vx: Math.cos(q) * 3 * R(), vy: Math.sin(q) * 3 * R(), vz: 3 + R() * 7, drag: 1.2 }); }
      this.ear?.('torpedo', 1); this.shots.push({ at, v: up.multiplyScalar(out ? 21 : 14), t: 0, life: 9, kind: 'missile', to: this.bound(i), cal: w.dia, up: 1.3, dir: fwd, mesh, puff: 0, low: -9, swim: out ? 'hatch' : undefined, high: !!w.ballistic }); if (!out) this.light(at, w.len); return;
    }
    const at = this.place(c.L / 2 + 1.5, (R() - 0.5) * 1.2, -c.T * 0.5); this.ear?.('torpedo', 1); this.shots.push({ at, v: fwd.clone().multiplyScalar(c.speed * 0.2 + 9).setZ(2), t: 0, life: 14, kind: 'missile', to: this.bound(i), cal: w.dia, up: 1, dir: fwd, mesh, puff: 0, low: -9, swim: out!, high: w.role === 'asw' });
  }
  private light(at: THREE.Vector3, len: number) { const P = this.parts, R = Math.random, q = Math.sqrt(len / 5); this.ear?.('missile', len); P.add(PK.FLASH, at.x, at.y, 4 * q, 10 * q, 0.4, [1, 0.72, 0.36], 1, { z: at.z }); for (let j = 0; j < 14; j++) { const a = R() * 6.28; P.add(PK.SMOKE, at.x, at.y, 1.2 * q, (4 + R() * 4) * q, 3 + R() * 3, [0.72, 0.71, 0.69], 0.5, { z: at.z, vx: Math.cos(a) * 6 * R(), vy: Math.sin(a) * 6 * R(), vz: -8 * R(), drag: 1.1 }); } }
  private launch(i: number, k: number) {
    { const c = this.m.c, d = c.mounts[i]; if (c.maxDepth && WEAPONS[d.w].kind === 'msl') { const out = exitOf(c, d); if (out || hatsOf(c, d)) { this.rise(i, k, out); return; } } }
    const c = this.m.c, d = c.mounts[i], w = WEAPONS[d.w], p = this.ps[i], g: Holder = this.m.groups.find((q) => q.idx.includes(i))?.model ?? /* tubes below the waterline are not drawn */ { tx: 0, tz: 0, ys: [0], muzzle: 0 }, P = this.parts, R = Math.random, e = p.elev * DEG, sn = -Math.sin(p.brg), cs = Math.cos(p.brg), by = g.ys[k % Math.max(1, g.ys.length)] ?? 0, reach = g.tx + g.muzzle * Math.cos(e), at = this.place(d.x + cs * reach - sn * by, d.y + sn * reach + cs * by, d.z + g.tz + g.muzzle * Math.sin(e)), turn = this.m.body.quaternion, dir = V(cs * Math.cos(e), sn * Math.cos(e), Math.sin(e)).applyQuaternion(turn); p.recoil = 1; if (w.kind === 'gun' && w.rocket) { this.lob(i, k, w, at, p.brg, this.model(d.w), true); return; } if (w.kind === 'gun') { if (!w.beam) this.ear?.('gun', w.cal); } else if (w.kind === 'msl') this.ear?.('missile', w.len ?? 5); else this.ear?.('torpedo', 1);
    if (w.kind === 'gun') {
      const q = w.cal / 100; if (w.beam) { P.add(PK.FLASH, at.x, at.y, 1.5, 2, 0.6, [1, 0.35, 0.2], 1, { z: at.z }); return; } P.add(PK.FLASH, at.x, at.y, 1 + q * 5, 2 + q * 7, 0.09 + q * 0.03, [1, 0.55, 0.2], 0.9, { z: at.z }); for (let j = 0; j < (w.cal > 100 ? 5 : 1); j++) P.add(PK.FIRE, at.x + dir.x * j * q * 1.3, at.y + dir.y * j * q * 1.3, q * 0.8, q * (2 - j * 0.2), 0.1 + q * 0.04, [1, 1, 1], 1, { z: at.z + dir.z * j * q * 1.3, vx: dir.x * q * 14, vy: dir.y * q * 14, vz: dir.z * q * 14 });
      if (w.cal > 30) for (let j = 0; j < 1 + q * 2.5; j++) { const sp = (8 + R() * 26) * Math.sqrt(q), sd = (R() - 0.5) * 8 * Math.sqrt(q); P.add(PK.SMOKE, at.x, at.y, q * 0.7, q * (3 + R() * 3), 2 + q * 1.4 + R() * 2, [0.36, 0.31, 0.26], 0.5, { z: at.z, vx: dir.x * sp - sn * sd, vy: dir.y * sp + cs * sd, vz: dir.z * sp + R() * 2, drag: 1.7 }); }
      const lay = w.cal < 60 ? 0.012 : 0.004; dir.x += (R() - 0.5) * lay; dir.y += (R() - 0.5) * lay; dir.z += (R() - 0.5) * lay; this.shots.push({ at, v: dir.clone().multiplyScalar(Math.min(320, w.v0 * 0.45)), t: 0, life: 2.4, kind: 'shell', cal: w.cal, up: 0, dir, puff: 0, low: -9, /* only some rounds of a light gun carry a tracer; a big shell is a dark speck */ glow: w.cal < 80 && R() < 0.28 }); return;
    }
    if (w.kind === 'msl') { this.send(i, k, w, g, e); return; } const mesh = this.model(d.w);
    if (w.kind === 'torp') { if (g.base) { const b = boreOf(g, w, k, e); at.copy(this.place(d.x + cs * b.x - sn * b.y, d.y + sn * b.x + cs * b.y, d.z + b.z)); } this.shots.push({ at, v: V(cs * 21, sn * 21, 0), t: 0, life: 9, kind: 'torpedo', cal: 533, up: 0, dir: V(cs, sn, 0), mesh, puff: 0, low: -9 }); if (at.z > 0.5) P.add(PK.SMOKE, at.x, at.y, 0.5, 3, 1.4, [0.8, 0.8, 0.8], 0.4, { z: at.z }); }
    else { if (w.fwd) { this.lob(i, k, w, at, p.brg, mesh); return; } const far = w.throw > 5 ? 17 : 3, a = 0.9, b = d.face * DEG, h = V(Math.cos(b) * Math.cos(a), -Math.sin(b) * Math.cos(a), Math.sin(a)); this.shots.push({ at, v: h.multiplyScalar(far), t: 0, life: 14, kind: 'bomb', cal: 300, up: 0, dir, mesh, puff: 0, low: -9, boom: w.mine ? 0 : w.charge }); if (far > 10) P.add(PK.SMOKE, at.x, at.y, 0.8, 4, 2, [0.7, 0.69, 0.67], 0.5, { z: at.z }); }
  }
  /** A missile leaves its own cell, tube or rail. */
  private send(i: number, k: number, w: Missile, g: Holder, e: number) {
    const d = this.m.c.mounts[i], p = this.ps[i], P = this.parts, R = Math.random, sn = -Math.sin(p.brg), cs = Math.cos(p.brg), vls = w.launcher === 'vls', turn = this.m.body.quaternion, cold = vls && coldLaunch(w.id); if (g.cells?.length) p.cell = lidOf(w.id, k);
    const b = vls || !g.base ? { x: 0, y: 0, z: 0, up: e } : boreOf(g, w, k, e), [cx, cy] = vls ? cellOf(w.id, k) : [b.x, b.y], top = d.z + (g.cells ? 0.02 : 0), at = this.place(d.x + cs * cx - sn * cy, d.y + sn * cx + cs * cy, vls ? top - w.len / 2 : d.z + b.z), a = Math.max(0.02, b.up), up = (vls ? V(0, 0, 1) : V(cs * Math.cos(a), sn * Math.cos(a), Math.sin(a))).applyQuaternion(turn), mouth = at.clone().addScaledVector(up, w.len / 2), mesh = this.model(w.id, hasBooster(w.id) ? 'boost' : 'whole', this.m.floor !== undefined && vls ? top : null); if (mesh) { mesh.position.copy(at); mesh.quaternion.setFromUnitVectors(V(1, 0, 0), up); }
    const q = Math.sqrt(w.len / 5); if (!cold) P.add(PK.FLASH, mouth.x, mouth.y, 1.2 * q * q, 3 * q * q, 0.2, [1, 0.7, 0.35], 1, { z: mouth.z }); else { this.ear?.('torpedo', 1); for (let j = 0; j < 12; j++) { const h = R() * 6.28; P.add(PK.SMOKE, mouth.x, mouth.y, 0.8 * q, (2 + R() * 2.5) * q, 1.6 + R() * 1.6, [0.93, 0.94, 0.95], 0.5, { z: mouth.z, vx: Math.cos(h) * 4 * R(), vy: Math.sin(h) * 4 * R(), vz: 4 + R() * 9, drag: 1.3 }); } }
    this.shots.push({ at, v: up.clone().multiplyScalar(cold ? 19 : vls ? 7 : 12), t: 0, life: 9, kind: 'missile', to: this.bound(i), cal: w.dia ?? 300, up: vls ? 1.4 : 0.6, dir: up, mesh, puff: 0, low: -9, id: w.id, clean: !hasBooster(w.id), cold, vent: cold ? undefined : { at: mouth, up, cell: vls } });
  }
  /** Fire and smoke of the motor blown back out of the cell or the back of the tube while the missile climbs out. */
  private plume(q: Shot, dt: number) {
    const o = q.vent!, P = this.parts, R = Math.random, k = clamp((WEAPONS[q.id!] as Missile).len / 5, 0.3, 1.8) ** 0.8, n = (r: number) => { const e = r * dt; return Math.floor(e) + (R() < e % 1 ? 1 : 0); }, L = (WEAPONS[q.id!] as Missile).len, gone = q.at.distanceTo(o.at) - L * 0.5; if (gone > L * 2.5 || q.t > 1.2) { q.vent = undefined; return; }
    if (o.cell) { const f = 1 - Math.max(0, gone) / (L * 2.6); for (let j = n(70 * f); j > 0; j--) { const a = R() * 6.28, r = 0.25 + R() * 0.2; P.add(PK.FIRE, o.at.x + Math.cos(a) * r, o.at.y + Math.sin(a) * r, 0.3 * k, (0.7 + R() * 0.7) * k, 0.16 + R() * 0.16, [1, 1, 1], 1, { z: o.at.z + 0.1, vx: Math.cos(a) * 1.4, vy: Math.sin(a) * 1.4, vz: 7 + R() * 9 }); } for (let j = n(15); j > 0; j--) { const a = R() * 6.28, s = 2 + R() * 6; P.add(PK.SMOKE, o.at.x, o.at.y, 0.6 * k, (2 + R() * 2.2) * k, 1.4 + R() * 1.8, [0.8, 0.79, 0.77], 0.34, { z: o.at.z + 0.3, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: 1 + R() * 6, drag: 1.2 }); } return; }
    const x = o.at.x - o.up.x * L * 1.05, y = o.at.y - o.up.y * L * 1.05, z = o.at.z - o.up.z * L * 1.05; for (let j = n(26); j > 0; j--) { const s = 8 + R() * 12; P.add(PK.FIRE, x, y, 0.3 * k, 0.9 * k, 0.14 + R() * 0.1, [1, 1, 1], 0.9, { z, vx: -o.up.x * s, vy: -o.up.y * s, vz: -o.up.z * s }); P.add(PK.SMOKE, x, y, 0.6 * k, (2.5 + R() * 3) * k, 2.4 + R() * 2.4, [0.8, 0.79, 0.77], 0.42, { z, vx: -o.up.x * s + (R() - 0.5) * 4, vy: -o.up.y * s + (R() - 0.5) * 4, vz: R() * 2, drag: 1.4 }); }
  }
  /** The burnt-out booster falls away, and the missile flies on without it. */
  private shed(q: Shot) {
    q.clean = true; const id = q.id!, B = this.model(id, 'booster'); if (q.mesh) q.mesh.geometry = this.shape(id, 'cruise'); if (!B) return; const g = B.geometry; g.computeBoundingBox(); const c = g.boundingBox!.getCenter(V(0, 0, 0)), turn = new THREE.Quaternion().setFromUnitVectors(V(1, 0, 0), q.v.clone().normalize()); if (!g.userData.mid) { g.userData.mid = c.clone(); g.translate(-c.x, -c.y, -c.z); }
    const m: THREE.Vector3 = g.userData.mid, at = q.at.clone().add(m.clone().applyQuaternion(turn)); B.position.copy(at); B.quaternion.copy(turn); this.shots.push({ at, v: q.v.clone().multiplyScalar(0.55), t: 0, life: 14, kind: 'junk', cal: 200, up: 0, dir: V(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(), mesh: B, puff: 0, low: -9 }); for (let j = 0; j < 5; j++) this.parts.add(PK.SMOKE, at.x, at.y, 0.5, 2.4, 1.6, [0.8, 0.8, 0.79], 0.4, { z: at.z, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, vz: (Math.random() - 0.5) * 6 });
  }
  private shape(id: string, stage: Stage) { const k = id + '/' + stage; let b = this.geo.get(k); if (!b) this.geo.set(k, (b = missileGeo(id, stage).build())); return b; }
  /** A rocket or mortar bomb: out of its own tube, up in an arc and down round the place aimed at, or well off the ship if that is close by. */
  private lob(i: number, k: number, w: DepthCharge | Gun, at: THREE.Vector3, brg: number, mesh?: THREE.Mesh, rail = false) {
    const P = this.parts, R = Math.random, d = this.m.c.mounts[i], hot = isRocket(w.id), n = w.kind === 'gun' ? w.barrels : w.tubes, side = n > 1 ? (k % 2 ? 1 : -1) * w.size * 0.5 * (1 - Math.floor(k / 2) / Math.ceil(n / 2)) : 0, sn = -Math.sin(brg), cs = Math.cos(brg), from = this.place(d.x + cs * 0.8 - sn * side, d.y + sn * 0.8 + cs * side, d.z + w.size * 0.85); if (rail) from.copy(at); else at.copy(from);
    const aim = this.aim, D = aim ? clamp(Math.hypot(aim.x - from.x, aim.y - from.y), 60, 260) : 190, s = Math.min(D * 0.09, 14), a = Math.atan2(sn, cs), x = Math.cos(a) * D + (R() - 0.5) * 2 * s, y = Math.sin(a) * D + (R() - 0.5) * 2 * s, T = 2.6 + D / 90; this.shots.push({ at, v: V(x / T, y / T, (G * T) / 2 - from.z / T), t: 0, life: 14, kind: hot ? 'rocket' : 'bomb', cal: 130, up: 0, dir: V(cs, sn, 0), mesh, puff: 0, low: -9, boom: w.kind === 'dc' && !w.mine ? w.charge : 0 });
    this.ear?.(hot ? 'missile' : 'torpedo', 1.5); P.add(PK.FLASH, at.x, at.y, 1.2, 2.6, 0.14, [1, 0.7, 0.35], 0.9, { z: at.z }); for (let j = 0; j < (hot ? 4 : 2); j++) P.add(PK.SMOKE, at.x, at.y, 0.5, 2 + R() * 2.2, 2 + R() * 2, [0.8, 0.79, 0.77], 0.42, { z: at.z, vx: -cs * (4 + R() * 9) + (R() - 0.5) * 3, vy: -sn * (4 + R() * 9) + (R() - 0.5) * 3, vz: -1 - R() * 2, drag: 1.5 });
  }
  /** What a weapon sends out, ready to fly; `deck` hides whatever is still below that height. */
  private model(id: string, stage?: Stage, deck: number | null = null) {
    if (stage) { const m = new THREE.Mesh(this.shape(id, stage), deck === null ? this.mat : (this.cut ??= Object.assign(shipMaterial(loneUniforms()), { clippingPlanes: [new THREE.Plane(V(0, 0, 1), -deck)] }))); m.castShadow = true; this.root.add(m); return m; }
    const q = roundsOf(id).at(-1)?.model; if (!q) return undefined; let b = this.geo.get(id); if (!b) this.geo.set(id, (b = q.build())); const m = new THREE.Mesh(b, this.mat); m.castShadow = true; this.root.add(m); return m;
  }
  private lie = new THREE.Matrix4(); private turnTo = new THREE.Quaternion(); private along = new THREE.Vector3();
  private fly(dt: number) {
    for (const m of this.streaks) m.count = 0; this.under();
    const P = this.parts, R = Math.random, X = V(1, 0, 0); let j = 0; for (const q of this.shots) {
      q.t += dt; let gone = q.t > (this.m.floor === undefined ? q.life : q.kind === 'missile' || q.kind === 'junk' ? q.life : Math.min(q.life, 3)); const sp = q.v.length();
      if (q.swim) {
        const h = this.sea(q.at.x, q.at.y), wet = q.at.z < h; if (wet) { q.v.z = Math.min(q.swim === 'burn' ? 18 : 9, q.v.z + dt * 6); q.at.x -= this.run * dt; q.puff += dt * 22; while (q.puff > 1) { q.puff--; P.add(PK.FOAM, q.at.x + (R() - 0.5) * 2, q.at.y + (R() - 0.5) * 2, 0.4, 1.4 + R() * 1.4, 3, [0.74, 0.86, 0.88], 0.55); } } else { q.v.z -= G * dt; q.v.x *= 1 - dt; }
        if (wet && q.at.z + q.v.z * dt >= h) { this.splash(q.at, 2.6); this.splash(q.at, 1.6); this.ear?.('splash', 300); q.v.z = 13; q.v.x *= 0.35; }
        if (!wet && (q.swim === 'burn' || q.v.z < 5)) { q.swim = undefined; q.t = 0; q.v.setZ(Math.max(8, q.v.z)); this.light(q.at, q.high ? 9 : 5); }
      } else if (q.kind === 'missile' && q.cold) {
        q.v.z -= G * 1.4 * dt; if (q.v.z < 5) { q.cold = false; q.t = Math.max(0, q.up - 0.35); this.light(q.at, (WEAPONS[q.id!] as Missile).len); }
      } else if (q.kind === 'missile' && q.id) {
        const len = (WEAPONS[q.id] as Missile).len, eng = engineOf(q.id), big = clamp(len / 5, 0.3, 1.8), full = !q.clean || (eng !== 'jet' && q.t < 4), aim = (q.to ?? this.aim ?? V(1e4, 0, 0)).clone().setZ(0).normalize().setZ(q.high ? 1.8 : 0.12).normalize(), n = clamp(sp + (q.t < 0.7 && q.up > 1 ? 24 : full ? 60 : 25) * dt, 0, 210); q.v.normalize(); if (q.t > q.up) q.v.lerp(aim, 1 - Math.exp(-dt * 2.2)).normalize(); const u = q.v.clone(); q.v.multiplyScalar(n); const X = q.at.x - u.x * len * 0.5, Y = q.at.y - u.y * len * 0.5, Z = q.at.z - u.z * len * 0.5; if (q.vent) this.plume(q, dt); if (!q.clean && q.t > q.up + 1.5) this.shed(q);
        if (q.up > 1 && q.vent && Z < q.vent.at.z) { /* the tail is still in its cell */ }
        else if (full) { q.puff += dt * 45; while (q.puff > 1) { q.puff--; P.add(PK.SMOKE, X - q.v.x * dt * R(), Y - q.v.y * dt * R(), 0.4 * big, (1.7 + R() * 1.3) * big, 2 + R() * 1.8, [0.6, 0.6, 0.59], 0.36, { z: Z - q.v.z * dt * R(), drag: 1 }); } for (let k = 0; k < 3; k++) P.add(PK.FIRE, X - u.x * k * 0.5 * big, Y - u.y * k * 0.5 * big, (0.5 - k * 0.1) * big, 0.22 * big, 0.08, [1, 1, 1], 1, { z: Z - u.z * k * 0.5 }); }
        else if (eng === 'jet') { q.puff += dt * 12; if (q.puff > 1) { q.puff = 0; P.add(PK.SMOKE, X, Y, 0.18, 0.6, 0.5, [0.8, 0.8, 0.8], 0.1, { z: Z, drag: 1 }); } }
        else { q.puff += dt * 25; while (q.puff > 1) { q.puff--; P.add(PK.SMOKE, X - q.v.x * dt * R(), Y - q.v.y * dt * R(), 0.3 * big, 1.1 * big, 1.2, [0.78, 0.78, 0.77], 0.16, { z: Z - q.v.z * dt * R(), drag: 1 }); } P.add(PK.FIRE, X, Y, 0.3, 0.15, 0.06, [1, 1, 1], 0.8, { z: Z }); }
      } else if (q.kind === 'junk') { q.v.z -= G * dt; q.v.multiplyScalar(1 - 0.35 * dt); }
      else if (q.kind === 'missile') { const aim = (q.to ?? this.aim ?? V(1e4, 0, 0)).clone().setZ(0).normalize().setZ(q.high ? 1.8 : 0.12).normalize(), n = clamp(sp + 60 * dt, 0, 210); q.v.normalize(); if (q.t > q.up) q.v.lerp(aim, 1 - Math.exp(-dt * 2.2)).normalize(); q.v.multiplyScalar(n); q.puff += dt * 45; while (q.puff > 1) { q.puff--; P.add(PK.SMOKE, q.at.x - q.v.x * dt * R(), q.at.y - q.v.y * dt * R(), 0.5, 2.4 + R() * 1.6, 2.4 + R() * 2, [0.6, 0.6, 0.59], 0.4, { z: q.at.z - q.v.z * dt * R(), drag: 1 }); } P.add(PK.FIRE, q.at.x, q.at.y, 0.7, 0.3, 0.08, [1, 1, 1], 1, { z: q.at.z }); }
      else if (q.kind === 'torpedo') { const h = this.sea(q.at.x, q.at.y); if (q.at.z > h - 1.2) { q.v.z -= G * dt; if (q.at.z > h && q.at.z + q.v.z * dt <= h) { this.splash(q.at, 1.3); this.ear?.('splash', 200); } } else { /* down to its running depth, with the screws tearing the water into a twisting cord of bubbles that slowly widens and rises */ q.v.z = clamp((h - 2.2 - q.at.z) * 0.8, -1.2, 1.2); q.puff += dt * 70; const l = sp || 1, ux = q.v.x / l, uy = q.v.y / l; while (q.puff > 1) { q.puff--; const b = R() * dt * l, a = (q.t - b / l) * 26 + (R() < 0.5 ? 0 : Math.PI), e = 0.3; P.add(PK.BUBBLE, q.at.x - ux * (3.4 + b) - uy * Math.cos(a) * e, q.at.y - uy * (3.4 + b) + ux * Math.cos(a) * e, 0.14, 0.75 + R() * 0.35, 1.8 + R() * 1.6, [0.86, 0.95, 0.97], 0.85, { z: q.at.z + Math.sin(a) * e, vz: 0.35, vx: (R() - 0.5) * 0.3, vy: (R() - 0.5) * 0.3 }); if (R() < 0.1) P.add(PK.FOAM, q.at.x - ux * (6 + b), q.at.y - uy * (6 + b), 0.5, 1.7, 6, [0.72, 0.84, 0.87], 0.45); } } }
      else q.v.z -= G * dt; const z = q.at.z; q.at.addScaledVector(q.v, dt); if (q.kind === 'torpedo' && z < 0) q.at.x -= this.run * dt;
      if (q.kind === 'shell') { const m = this.streaks[q.glow ? 0 : 1], b = q.cal / 1000; if (m.count < 500 && !gone && (q.glow || q.cal > 60)) m.setMatrixAt(m.count++, this.lie.compose(q.at, this.turnTo.setFromUnitVectors(X, this.along.copy(q.v).normalize()), this.along.set(q.glow ? Math.min(sp * 0.03, q.t * sp) : b * 5, Math.max(b, q.glow ? 0.09 : 0.1) * 1.3, Math.max(b, q.glow ? 0.09 : 0.1) * 1.3))); }
      if (q.kind === 'rocket') { const lit = q.t < BURN * 0.7; q.puff += dt * (lit ? 40 : 12); while (q.puff > 1) { q.puff--; const b = dt * R(); P.add(PK.SMOKE, q.at.x - q.v.x * b, q.at.y - q.v.y * b, 0.25, lit ? 1.5 : 0.7, lit ? 2 : 0.8, [0.78, 0.78, 0.77], lit ? 0.28 : 0.13, { z: q.at.z - q.v.z * b, drag: 1 }); } if (lit) P.add(PK.FLASH, q.at.x, q.at.y, 0.7, 0.4, 0.06, [1, 0.72, 0.36], 1, { z: q.at.z }); }
      if ((q.kind === 'shell' || q.kind === 'bomb' || q.kind === 'rocket' || q.kind === 'junk') && z > q.low && q.at.z <= (q.low = this.sea(q.at.x, q.at.y))) { this.splash(q.at, q.kind === 'shell' ? 0.6 + q.cal / 90 : 1.6); if (q.cal > 60) this.ear?.('splash', q.cal); if (q.boom) this.deep.push({ x: q.at.x, y: q.at.y, z: q.low, t: this.t + (q.kind === 'rocket' ? 1.6 : 2.6) + R() * 0.5, q: clamp(Math.sqrt(q.boom / 130), 0.35, 1.5) }); gone = true; }
      if (q.mesh) { q.mesh.position.copy(q.at); if (q.kind === 'junk') q.mesh.rotateOnAxis(q.dir, dt * 4); else q.mesh.quaternion.setFromUnitVectors(X, q.v.clone().normalize()); if (gone) this.root.remove(q.mesh); } if (!gone) this.shots[j++] = q;
    } this.shots.length = j; for (const m of this.streaks) m.instanceMatrix.needsUpdate = true;
  }
  /** The bow drives into a sea: sheets of white water stand up on both sides of the stem, and a cloud of spray blows back over the forecastle. */
  plunge(hit: number, hb: (x: number) => number, z: number) {
    const P = this.parts, R = Math.random, L = this.m.c.L, k = clamp(hit, 0, 1.8), s0 = (1.2 + L * 0.018) * (0.5 + k * 0.6), wh: [number, number, number] = [0.93, 0.96, 0.98], throwUp = (4 + Math.min(16, L * 0.075)) * k; for (const s of [1, -1]) for (let i = Math.round(8 + 16 * k); i > 0; i--) { const q = R(), x = L * (0.49 - q * 0.13), out = s * (2 + 9 * k * R()); P.add(PK.SPLASH, x, s * (hb(x) + 0.5), s0 * 0.45, s0 * (1 + 0.9 * R()), 1.1 + 0.9 * R() + 0.4 * k, wh, 0.75, { z: Math.max(0.5, z * 0.35), vx: -2 - 3 * R(), vy: out, vz: throwUp * (0.35 + 0.65 * R()) * (1 - q * 0.45), drag: 0.9 }); }
    if (k > 0.7) for (let i = Math.round(14 * k); i > 0; i--) { const x = L * (0.485 - R() * 0.06), y = (R() - 0.5) * 2 * hb(x); P.add(PK.SMOKE, x, y, s0 * 0.7, s0 * (2 + 1.6 * R()), 1.8 + 1.6 * R(), [0.9, 0.93, 0.95], 0.42, { z: z + 1, vx: -4 - 7 * R(), vy: y * 0.2, vz: throwUp * (0.3 + 0.5 * R()), drag: 0.7 }); }
    P.add(PK.FOAM, L * 0.44, 0, s0 * 2, s0 * 4.5, 7, [0.75, 0.84, 0.86], 0.7, { z: 0 });
  }
  /** Charges go off below: the sea flashes white and heaves up in a dome, and then the plumes burst out of it. */
  private under() {
    const P = this.parts, R = Math.random; const go = this.late.filter((l) => l.t <= this.t); this.late = this.late.filter((l) => l.t > this.t); for (const l of go) l.f();
    const now = this.deep.filter((d) => d.t <= this.t); if (!now.length) return; this.deep = this.deep.filter((d) => d.t > this.t);
    for (const d of now) {
      const r = 9 * d.q, wh: [number, number, number] = [0.93, 0.97, 1]; this.ear?.('blast', 2.5 * d.q); P.add(PK.RING, d.x, d.y, r * 0.6, r * 5, 1.1, [0.75, 0.9, 0.94], 0.7, { z: d.z }); P.add(PK.FLASH, d.x, d.y, r * 0.8, r * 1.5, 0.22, [0.6, 0.85, 0.9], 0.5, { z: d.z + 0.5 }); P.add(PK.FOAM, d.x, d.y, r * 0.7, r * 1.9, 16, [0.76, 0.86, 0.88], 0.95, { z: d.z });
      for (let i = 0; i < 9; i++) { const a = R() * 6.28, e = Math.sqrt(R()) * r * 0.6; P.add(PK.SPLASH, d.x + Math.cos(a) * e, d.y + Math.sin(a) * e, r * 0.25, r * 0.5, 0.9, wh, 0.9, { z: d.z + r * 0.1, vz: r * 0.5 }); }
      this.late.push({ t: this.t + 0.45, f: () => { for (let i = 0; i < 16; i++) { const a = R() * 6.28, up = r * (1.1 + R() * 1.6), o = r * 0.35 * R(); P.add(PK.SPLASH, d.x + Math.cos(a) * o, d.y + Math.sin(a) * o, r * 0.16, r * (0.45 + R() * 0.35), 2 + R() * 1.5, wh, 0.95, { z: d.z + r * 0.2, vx: Math.cos(a) * o * 0.5, vy: Math.sin(a) * o * 0.5, vz: up, drag: 1 }); } for (let i = 0; i < 6; i++) P.add(PK.SMOKE, d.x + (R() - 0.5) * r, d.y + (R() - 0.5) * r, r * 0.4, r * (1 + R()), 4 + R() * 2, [0.9, 0.93, 0.95], 0.35, { z: d.z + r * (0.5 + R()), vz: 1.5, drag: 0.8 }); } });
    }
  }
  private splash(p: THREE.Vector3, r: number) { if (this.m.floor !== undefined) return; this.parts.add(PK.SPLASH, p.x, p.y, r * 0.3, r * 1.8, 1.5, [0.95, 0.98, 1], 1, { z: r + p.z, vz: r * 1.6 }); this.parts.add(PK.FOAM, p.x, p.y, r, r * 2.6, 7, [0.72, 0.8, 0.82], 0.8, { z: p.z }); this.parts.add(PK.RING, p.x, p.y, r * 0.5, r * 4, 2, [0.6, 0.72, 0.76], 0.3, { z: p.z }); }
  private burning(dt: number) {
    const s = this.s; if (!s) return; const P = this.parts, R = Math.random; for (const f of s.fires) { const open = f.deck === 'open', r = 0.9 + f.size * 1.5, [x, y] = open ? [f.x, f.y] : vent(s, f.x, f.y), n = (k: number) => { const e = k * dt; return Math.floor(e) + (R() < e % 1 ? 1 : 0); };
      for (let k = n(open ? 10 + f.size * 9 : f.size > 0.4 ? 3 + f.size * 3 : 0); k > 0; k--) { const a = R() * 6.28, q = Math.sqrt(R()) * r, X = x + Math.cos(a) * q, Y = clamp(y + Math.sin(a) * q * 0.6, -s.cls.B / 2, s.cls.B / 2), p = this.place(X, Y, this.top(X, Y)); if (p.z < 0) continue; P.add(PK.FIRE, p.x, p.y, 0.4 + r * 0.25, (0.6 + r * 0.5) * (0.7 + R() * 0.6), 0.5 + R() * 0.6, [1, 1, 1], 0.95, { z: p.z + 0.4, vz: 2 + f.size * 1.4 + R() * 2, vx: -0.8 }); }
      const g = open && f.size > 0.8 ? 0.035 : f.size > 0.8 ? 0.06 : 0.17; for (let k = n(2 + f.size * 2.2); k > 0; k--) { const p = this.place(x + (R() - 0.5) * r, y + (R() - 0.5) * r * 0.6, this.top(x, y)); if (p.z < 0) continue; P.add(PK.SMOKE, p.x, p.y, 0.8 + r * 0.5, (3.5 + r * 3) * (0.8 + R() * 0.7), 5 + f.size * 2 + R() * 4, [g, g * 0.95, g * 0.91], Math.min(0.62, 0.34 + f.size * 0.16), { z: p.z + 1.5, vz: 5 + f.size * 2, vx: -2.2, vy: 0.6, drag: 0.25 }); } }
  }
  step(dt: number, /** metres to a pixel */ mpp = 0.05) {
    dt = Math.min(dt, 0.1); this.t += dt; const m = this.m, c = m.c;
    if (this.w && this.s) {
      const w = this.w, s = this.s; if (this.rig) { s.rig = this.rig; w.weather.wind = this.blow[0]; w.weather.dir = s.hdg + this.blow[1]; } this.since += dt; this.acc += dt * (s.sunk ? 6 : this.rate); for (let n = 0; this.acc >= 0.1 && n < 60; n++) { this.acc -= 0.1; w.step(); for (const e of w.events) if (e.k === 'explode') this.blast(clamp(e.x - s.x, -c.L / 2, c.L / 2), 0, Math.min(6, e.size)); w.events.length = 0; } if (this.acc > 1) this.acc = 0; s.throttle = 0;
      // A ship that weathers the first blow gets another, so that the end can be seen.
      if (!s.sunk && this.since > this.fed) { this.fed = this.since + 7; if (this.since > 6) { if (this.trial === 'flood') { for (const x of [-0.3, 0, 0.3]) for (const d of [1, -1]) flow(s, x * c.L, d, 0.5, 200); if (this.since > 50) sink(w, s); } else if (this.trial === 'capsize') { this.strike(s.list > 0 ? -1 : 1); if (this.since > 50) { s.capsized = s.list < 0 ? -1 : 1; sink(w, s); } } else if (this.trial === 'burn') { ignite(w, s, (Math.random() - 0.5) * c.L * 0.6, 0, 2.5, Math.random() < 0.5 ? 'open' : 'inside'); if (this.since > 40) sink(w, s); } } }
      const sk = s.sunk ? s.sinkT : 0, fl = s.flood.reduce((a, b) => a + b, 0), dir = s.list >= 0 ? 1 : -1, k = 1 - Math.exp(-dt * 1.5); this.roll += (clamp(s.list + (sk ? (s.capsized ? Math.min(2.5, sk * 0.07) : Math.min(0.5, sk * 0.008)) * dir : 0), s.capsized ? -3.1 : -1.2, s.capsized ? 3.1 : 1.2) - this.roll) * k; this.pitch += (clamp(-s.trim * 0.25 + (sk ? Math.min(0.22, sk * 0.003) : 0), -0.4, 0.4) - this.pitch) * k; this.low += ((sk ? Math.pow(sk / 130, 1.7) * (c.T + 34) : 0) + fl * 0.14 * c.T - this.low) * k;
      if (m.u) scorched(m.u, s);
      m.body.rotation.set(-this.roll, this.pitch, 0); m.root.position.z = -this.low; m.root.updateMatrixWorld(true); s.mounts.forEach((q, i) => { if (q.hp <= 0) this.ps[i].hp = 0; }); if (!s.sunk || sk < 60) this.burning(dt);
    }
    const dead = this.s?.sunk; this.ps.forEach((p, i) => { if (p.hp <= 0) return; const w = WEAPONS[c.mounts[i].w], q = dead ? null : this.want(i), face = c.mounts[i].face * DEG; p.recoil = Math.max(0, p.recoil - dt * (w.kind === 'gun' && w.cal > 200 ? 0.7 : w.kind === 'gun' ? 3 : 0.5)); if (!q) return; const v = this.speed(w) * DEG * dt, cur = wrap(p.brg - face), to = wrap(q.brg - face); p.brg = wrap(face + (w.train ? cur + clamp(to - cur, -v, v) : to)); p.elev += clamp(q.elev - p.elev, -25 * dt, 25 * dt); });
    this.ps.forEach((p, i) => { if (!this.lids[i]) return; let next: (typeof this.due)[number] | undefined; for (const q of this.due) if (q.i === i && (!next || q.t < next.t)) next = q; if (next && next.t - this.t < 0.75) { const l = lidOf(c.mounts[i].w, next.k); if (p.cell !== l) { p.cell = l; p.open = 0; } p.open = Math.min(1, (p.open ?? 0) + dt / 0.6); } else p.open = p.recoil > 0.35 ? 1 : Math.max(0, (p.open ?? 0) - dt / 0.8); });
    this.ps.forEach((p, i) => { if (p.open === undefined || this.lids[i]) return; p.open = clamp(p.open + (this.due.some((q) => q.i === i) ? dt / 2 : p.recoil > 0 ? 0 : -dt / 3), 0, 1); }); const now = this.due.filter((q) => q.t <= this.t); this.due = this.due.filter((q) => q.t > this.t); if (!dead) for (const q of now) this.launch(q.i, q.k); this.fly(dt); const fun = m.assets?.hull.funnels; if (fun && this.steam && !dead && !(this.s && this.s.engine < 0.05)) this.reek = funnelSmoke(this.parts, c, fun, (x, y) => ({ x, y }), this.reek, dt, { run: this.run / (c.speed * 0.5144), ask: this.run / (c.speed * 0.5144), over: Math.hypot(...this.wind), vx: 0, vy: 0, mpp: 0.3, rich: 1 }); for (const p of this.parts.list) if (p.kind === PK.FOAM || p.kind === PK.RING || p.kind === PK.SPLASH || p.kind === PK.BUBBLE) p.x -= this.run * dt; for (const d of this.deep) d.x -= this.run * dt; this.parts.update(dt, this.wind[0], this.wind[1], 0, 0); m.pose(this.ps, mpp);
  }
  /** Where the directors should look: bearing clockwise from the bow and elevation, rad. */
  get look() { return this.aim && !this.s?.sunk ? { brg: Math.atan2(-this.aim.y, this.aim.x), elev: this.lift >= 0 ? this.lift * 0.7 : Math.max(0, Math.atan2(this.aim.z - this.m.c.T - 12, Math.hypot(this.aim.x, this.aim.y))) } : null; }
  dispose() { if (this.m.u) this.m.u.uBurns.value = 0; this.m.body.rotation.set(0, 0, 0); this.m.root.position.z = 0; this.parts.g.dispose(); this.parts.mat.dispose(); this.mat.dispose(); this.cut?.dispose(); for (const m of this.streaks) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); m.dispose(); } for (const g of this.geo.values()) g.dispose(); this.root.removeFromParent(); }
}
