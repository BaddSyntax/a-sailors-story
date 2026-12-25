import * as THREE from 'three';
import { BOMBS, PLANES, type PlaneType } from '../sim/planedefs.ts';
import { WEAPONS, type Missile } from '../sim/weapons.ts';
import { engineOf } from '../sim/flightpath.ts';
import { ARMS } from './arms.ts';
import type { Geo } from '../render/geo.ts';
import { canopy, jumper } from '../render/chute.ts';
import { drawHung, hang, nextOff, sizeOf, type Hung } from '../render/hung.ts';
import { hasBooster, missileGeo } from '../render/missile_shapes.ts';
import { Particles, PK } from '../render/particles.ts';
import { roundsOf } from '../render/rounds.ts';
import { selfDefence } from '../sim/airguard.ts';
import { jumpers } from '../sim/airborne.ts';
import type { Movers } from '../render/movers.ts';
import type { Noise } from './range.ts';
import { FITS, tankage } from '../sim/fits.ts';
import { bayModel, baysOf, dropTank, muzzles, noseX, type Muzzle } from '../render/planefit.ts';
import { afterburner, nozzles, planeMaterial, wheelsDown } from '../render/planes.ts';
import { flameGeo, flameMat } from '../render/deckgear.ts';

interface Loose { m: THREE.Object3D; v: THREE.Vector3; t: number; w: string; kind: 'bomb' | 'missile' | 'rocket' | 'man' | 'flare' | 'junk' | 'shot'; lit?: boolean; wait: number; open?: number; puff: number }
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** An aircraft in the encyclopedia with its loads: hang one on, let it go piece by piece, throw out flares, or drop parachutists. */
export class AirShow {
  root = new THREE.Group(); private parts: Particles; private t: PlaneType; private id: string; private mat: THREE.Material; private at = 0; private used: Record<string, number> = {}; private mesh: THREE.Mesh | null = null; private loose: Loose[] = []; private geo = new Map<string, THREE.BufferGeometry>(); private rot: Movers | null; private back = -1; private flares = 0; private chaff = 0; private jump = 0; private clock = 0; private beat = 0;
  ear: ((k: Noise, size: number) => void) | null = null; /** in the air, so that things can be let go */ private up: boolean;
  constructor(id: string, on: THREE.Group, mat: THREE.Material, tex: THREE.Texture, rot: Movers | null, up: boolean) { this.id = id; this.t = PLANES[id]; this.mat = mat; this.rot = rot; this.up = up; this.parts = new Particles(tex, 1400); this.parts.mat.uniforms.tall.value = 1; this.root.add(this.parts.mesh); on.add(this.root); this.draw(); }
  /** which load hangs on it */ get load() { return this.at; }
  private get stores() { return this.t.loads[this.at]?.stores ?? []; }
  private left(w: string) { return (this.stores.find((s) => s.w === w)?.n ?? 0) - (this.used[w] ?? 0); }
  private draw() { const g = drawHung(this.id, this.stores, this.used, this.rot?.swings ? this.rot.back : 0, this.tanks, this.open > 0.02); if (this.mesh) { this.mesh.geometry.dispose(); this.root.remove(this.mesh); this.mesh = null; } if (!g.p.length) return; this.mesh = new THREE.Mesh(g.build(), this.open > 0.02 ? this.lamp : this.mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.root.add(this.mesh); }
  /** Skin of the aircraft with the wheels up, and with them down. */
  private skin: THREE.Mesh | null = null; private name = ''; private legs: Geo | null | undefined; private down = false; private geos: THREE.BufferGeometry[] = []; private flames: THREE.InstancedMesh | null = null; private doors: THREE.Mesh | null = null; private open = 0; private doorsTo = 0; private keep = 0; private tanks: 'none' | 'on' | 'gone' = 'none'; private hot: THREE.MeshBasicMaterial | null = null; private salvo: { l: Muzzle[]; t: number; k: number } | null = null;
  /** The mesh of the aircraft, whose material can be cut open (see planeMaterial). */
  wear(m: THREE.Mesh, name: string) { this.skin = m; this.name = name; }
  private get boxes() { return this.skin ? baysOf(this.id, hang(this.id, this.stores).some((q) => q.bay)) : []; }
  /** Paint seen by the lamps of an open bay, which the sun does not reach. */
  private get lamp() { if (!this.lit2) { this.lit2 = planeMaterial(); this.lit2.emissive.setHex(0x3a403a); } return this.lit2; } private lit2: ReturnType<typeof planeMaterial> | null = null;
  private bays(f: number) {
    this.open = f; const u = (this.skin?.material as THREE.Material | undefined)?.userData as { bays?: { value: THREE.Vector4[] }; roofs?: { value: number[] } }, l = this.boxes; if (!u?.bays) return; u.bays.value.forEach((v, i) => { const b = f > 0.02 ? l[i] : undefined; v.set(b?.a ?? 0, b?.b ?? 0, b?.y ?? 0, b?.w ?? 0); u.roofs!.value[i] = b ? b.top - 0.05 : -99; });
    if (this.doors) { this.root.remove(this.doors); this.doors.geometry.dispose(); this.doors = null; } if (f > 0.02 && l.length) { this.doors = new THREE.Mesh(bayModel(this.id, f, !FITS[this.id]?.bays).build(), this.lamp); this.root.add(this.doors); } this.draw();
  }
  private gear(down: boolean) { if (!this.skin || (this.legs === undefined && (this.legs = wheelsDown(this.name)) === null) || !this.legs) return; if (!this.geos.length) this.geos = [this.skin.geometry, this.legs.build()]; this.down = down; this.skin.geometry = this.geos[down ? 1 : 0]; }
  private burn(on: boolean) { if (this.flames) { this.root.remove(this.flames); this.flames.geometry.dispose(); this.flames = null; } if (!on) return; const l = nozzles(this.id), f = (this.flames = new THREE.InstancedMesh(flameGeo(), flameMat(), l.length)); (f.material as THREE.MeshBasicMaterial).color.setScalar(0.55); f.frustumCulled = false; f.renderOrder = 5; this.root.add(f); }
  /** Shells on their way: short bright streaks. */
  private shoot(dt: number) {
    const s = this.salvo; if (!s) return; s.t -= dt; const every = s.l.some((m) => /GAU|M61|M134|M197|minigun|vulcan/i.test(m.g.name)) ? 0.035 : 0.08; s.k += dt / every; this.hot ??= new THREE.MeshBasicMaterial({ color: 0xffd48a, fog: false });
    while (s.k > 1) { s.k--; for (const m of s.l) { const mm = +(/(\d+(?:\.\d+)?) mm/.exec(m.g.name)?.[1] ?? 12.7), big = mm > 35; if (big && Math.random() > (mm > 60 ? 0.05 : 0.18)) continue; const d = m.dir, j = () => (Math.random() - 0.5) * 0.02, e = new THREE.Mesh(this.streak(), this.hot), k = big ? 1.15 + (mm > 60 ? 0.6 : 0.2) : 0.35; e.position.set(m.at[0] + d[0] * k, m.at[1] + d[1] * k, m.at[2] + d[2] * k); const v = V(d[0] + j(), d[1] + j(), d[2] + j()).multiplyScalar(130); e.quaternion.setFromUnitVectors(V(1, 0, 0), v.clone().normalize()); e.scale.setScalar(Math.max(1.3, Math.min(3, mm / 20))); this.root.add(e); this.loose.push({ m: e, v, t: 0, w: '', kind: 'shot', wait: 0, puff: 0 }); this.parts.add(PK.FLASH, e.position.x, e.position.y, 0.6 + mm / 50, 1, 0.1, [1, 0.85, 0.55], 1, { z: e.position.z }); if (mm >= 20) this.parts.add(PK.SMOKE, e.position.x, e.position.y, 0.15 + mm / 200, 0.7, 0.7, [0.8, 0.8, 0.78], 0.22, { z: e.position.z, vx: -40 }); this.ear?.('torpedo', big ? 3 : 1); } }
    if (s.t <= 0) this.salvo = null;
  }
  private streak() { let g = this.geo.get('shot'); if (!g) this.geo.set('shot', (g = new THREE.CylinderGeometry(0.045, 0.045, 3.4, 5).rotateZ(Math.PI / 2))); return g; }
  /** Buttons that make sense for this aircraft. */
  get orders(): [string, string][] {
    const o: [string, string][] = this.t.loads.map((l, i): [string, string] => ['load:' + i, (i === this.at ? '✓ ' : '') + l.label]); if (!this.up) return o; const bay = hang(this.id, this.stores).some((q) => q.bay);
    for (const s of this.stores) if (ARMS[s.w]) o.push(['fire:' + s.w, `${BOMBS[s.w] && !BOMBS[s.w].rocket || WEAPONS[s.w]?.kind === 'torp' || WEAPONS[s.w]?.kind === 'dc' ? 'Drop' : 'Fire'} ${ARMS[s.w].name.replace(/\s*\(.*/, '')}, ${this.left(s.w)} left`]); if (this.stores.length) o.push(['fire:', bay ? 'Drop the whole load' : 'Everything']);
    const guns = muzzles(this.id); if (guns.some((q) => !q.g.def)) o.push(['guns:0', 'Fire guns']); if (guns.some((q) => q.g.def)) o.push(['guns:1', 'Fire defensive guns']);
    if (this.boxes.length) o.push(['bay:', this.doorsTo ? 'Close bomb bay' : 'Open bomb bay']); if (tankage(this.id)) o.push(['tank:' + (this.tanks === 'on' ? 'drop' : 'on'), this.tanks === 'on' ? 'Let the drop tanks go' : 'Hang drop tanks']);
    if (this.skin && (this.legs ??= wheelsDown(this.name))) o.push(['gear:' + (this.down ? '' : '1'), this.down ? 'Wheels up' : 'Wheels down']); if (afterburner(this.id) && nozzles(this.id).length) o.push(['burn:' + (this.flames ? '' : '1'), this.flames ? 'Afterburner off' : 'Afterburner']);
    const d = selfDefence(this.t); if (d.flares) o.push(['self:flare', 'Flares']); if (d.chaff) o.push(['self:chaff', d.flares ? 'Chaff' : 'Foil strips']); if (jumpers(this.id)) o.push(['chute:', 'Drop paratroopers']);
    if (this.rot?.swings) o.push(...(this.rot.parts.some((p) => p.m.tip) ? [['wing:0', 'Rotors up'], ['wing:1', 'Rotors forward']] : [['wing:0', 'Wings spread'], ['wing:1', 'Wings back']]) as [string, string][]); return o;
  }
  order(o: string) {
    const [a, b] = o.split(':'); if (a === 'load') { this.at = +b; this.used = {}; this.bays(this.open); }
    else if (a === 'guns') this.salvo = { l: muzzles(this.id).filter((q) => !!q.g.def === (b === '1')), t: 1.8, k: 1 }; else if (a === 'bay') this.doorsTo = this.doorsTo ? 0 : 1; else if (a === 'gear') this.gear(!!b); else if (a === 'burn') this.burn(!!b);
    else if (a === 'tank') { if (b === 'on') this.tanks = 'on'; else { for (const q of hang(this.id, this.stores, true)) if (q.w.startsWith('tank:')) { const m = new THREE.Mesh(this.shape(q.w, () => dropTank(+q.w.slice(5))), this.mat); m.position.set(q.x, q.y, q.z); m.castShadow = true; this.root.add(m); this.loose.push({ m, v: V(-2, Math.sign(q.y) * 0.8, -3), t: 0, w: '', kind: 'junk', wait: 0, puff: 0 }); } this.tanks = 'gone'; } this.draw(); } else if (a === 'fire') { if (b) this.release(b, 0); else { let k = 0; for (const s of this.stores) for (let n = this.left(s.w); n > 0; n--) this.release(s.w, k++ * (BOMBS[s.w]?.rocket ? 0.07 : 0.22)); } this.draw(); }
    else if (a === 'self') { if (b === 'flare') this.flares = 8; else this.chaff = 6; this.clock = 0; } else if (a === 'chute') this.jump = Math.min(jumpers(this.id), 16); else if (a === 'wing' && this.rot) this.rot.goal = +b;
  }
  private shape(k: string, f: () => Geo) { let g = this.geo.get(k); if (!g) this.geo.set(k, (g = f().build())); return g; }
  /** One weapon off its rack, or out of the bay, `wait` seconds from now. */
  private release(w: string, wait: number) {
    if (this.left(w) <= 0) return; const q = nextOff(this.id, this.stores, w, this.used[w] ?? 0, this.tanks !== 'none'); this.used[w] = (this.used[w] ?? 0) + 1; if (!q) return; if (q.bay && this.skin && this.boxes.length) { if (this.open < 0.9) wait += 0.7; this.keep = Math.max(this.keep, wait + 1.6); } const msl = WEAPONS[w]?.kind === 'msl', rocket = !!BOMBS[w]?.rocket, m = new THREE.Mesh(msl ? this.shape(w, () => missileGeo(w, hasBooster(w) ? 'boost' : 'whole')) : this.shape(w, () => roundsOf(w)[0].model), this.mat), at = this.place(q), c = msl ? [0, 0, 0] : sizeOf(w).c; m.castShadow = true; m.position.set(at[0] - c[0], at[1] - c[1], q.z - c[2]); m.visible = false; this.root.add(m);
    this.loose.push({ m, v: V(rocket ? 30 : 0, 0, msl ? -1 : rocket ? 0 : -1.5), t: 0, w, kind: msl ? 'missile' : rocket ? 'rocket' : 'bomb', wait, puff: 0 });
  }
  private place(q: Hung): [number, number] { return [q.x, q.y]; }
  private leap() { const g = new THREE.Group(), side = this.jump % 2 ? 1 : -1, m = new THREE.Mesh(this.shape('man', jumper), this.mat), c = new THREE.Mesh(this.shape('chute', canopy), this.mat); c.scale.setScalar(0.03); m.castShadow = c.castShadow = true; g.add(m, c); const helo = this.t.kind === 'helo', dr = FITS[this.id]?.doors, n = noseX(this.id), ramp = dr?.ramp && (!dr.side || this.jump % 4 < 2); if (ramp) g.position.set(-this.t.len * 0.3, side * 0.5, -this.t.len * 0.04); else g.position.set(dr?.side ? n - dr.side : -this.t.len * (helo ? 0.12 : 0.2), side * Math.min(1.9, this.t.len * 0.06), -this.t.len * 0.03); this.root.add(g); this.loose.push({ m: g, v: V(-4, side * 3, -1), t: 0, w: '', kind: 'man', wait: 0, open: 0, puff: 0 }); }
  step(dt: number) {
    dt = Math.min(dt, 0.1); const P = this.parts, R = Math.random, fast = this.t.kind === 'helo' ? 25 : this.t.kind === 'jet' ? 90 : 60; if (this.rot && Math.abs(this.rot.back - this.back) > 0.02) { this.back = this.rot.back; if (this.rot.parts.some((p) => p.m.wing)) this.draw(); } this.clock -= dt; this.shoot(dt); this.keep -= dt; const goal = this.doorsTo || this.keep > 0 ? 1 : 0; if (Math.abs(goal - this.open) > 0.001) this.bays(goal > this.open ? Math.min(1, this.open + dt / 0.6) : Math.max(0, this.open - dt / 0.6));
    if (this.flames) { const o = new THREE.Object3D(), l = nozzles(this.id); this.beat += dt; l.forEach((q, i) => { o.position.set(q.x, q.y, q.z); o.scale.set((3.2 + q.r * 5) * (1 + 0.1 * Math.sin(this.beat * 47 + i * 2)), q.r * 1.1, q.r * 1.1); o.updateMatrix(); this.flames!.setMatrixAt(i, o.matrix); }); this.flames.instanceMatrix.needsUpdate = true; }
    if (this.clock <= 0) { const y = Math.min(1.5, this.t.len * 0.05), x = -this.t.len * 0.32;
      if (this.flares > 0) { this.flares--; this.clock = 0.35; for (const s of [1, -1]) { const m = new THREE.Object3D(); m.position.set(x, s * y, -0.5); this.root.add(m); this.loose.push({ m, v: V(-8, s * 11, -9), t: 0, w: '', kind: 'flare', wait: 0, puff: 0 }); } this.ear?.('torpedo', 1); }
      else if (this.chaff > 0) { this.chaff--; this.clock = 0.3; for (let i = 0; i < 26; i++) P.add(PK.SMOKE, x, (R() - 0.5) * 2, 0.1, 0.35 + R() * 1.2, 2 + R() * 2, [0.93, 0.95, 1], 0.5, { z: -0.4 + (R() - 0.5), vx: -fast * 0.8 + R() * 14, vy: (R() - 0.5) * 14, vz: (R() - 0.7) * 9, drag: 1.5 }); }
      else if (this.jump > 0) { this.leap(); this.jump--; this.clock = 0.55; } }
    let j = 0; for (const q of this.loose) {
      if (q.wait > 0) { q.wait -= dt; this.loose[j++] = q; continue; } if (!q.m.visible) { q.m.visible = true; if (q.kind === 'rocket') this.ear?.('missile', 1.5); } q.t += dt; const p = q.m.position, len = q.w ? sizeOf(q.w).l : 1, kg = Math.max(0.35, Math.min(1.6, len / 4));
      if (q.kind === 'shot') { /* flies straight */ } else if (q.kind === 'bomb') { q.v.z -= 9.81 * dt; q.v.x -= 1.6 * dt; q.m.rotation.y = Math.min(1.2, Math.atan2(-q.v.z, fast + q.v.x)); }
      else if (q.kind === 'junk') { q.v.z -= 9.81 * dt; q.v.x -= 12 * dt; q.m.rotation.y += dt * 4; }
      else if (q.kind === 'missile' || q.kind === 'rocket') {
        const m = WEAPONS[q.w] as Missile | undefined, hold = q.kind === 'rocket' ? 0 : m?.role === 'aam' && len < 3.2 ? 0.05 : 0.7; if (q.t < hold) q.v.z -= 7 * dt; else { if (!q.lit) { q.lit = true; if (q.kind === 'missile') this.ear?.('missile', len); } q.v.z *= Math.exp(-3 * dt); q.v.x += (q.kind === 'rocket' ? 160 : engineOf(q.w) === 'jet' ? 16 : 55) * dt; const hot = q.kind === 'rocket' ? q.t < 0.9 : engineOf(q.w) !== 'jet', x = p.x - len * 0.52; if (hot) { P.add(PK.FIRE, x, p.y, 0.32 * kg, 0.14, 0.07, [1, 1, 1], 1, { z: p.z }); q.puff += dt * 50; while (q.puff > 1) { q.puff--; P.add(PK.SMOKE, x - q.v.x * dt * R(), p.y, 0.25 * kg, (0.9 + R() * 0.8) * kg, 1 + R(), [0.85, 0.85, 0.84], 0.32, { z: p.z, vx: -fast, drag: 0 }); } } }
      } else if (q.kind === 'flare') { q.v.z -= 4 * dt; q.v.x -= fast * 0.55 * dt; q.v.y *= Math.exp(-1.2 * dt); P.add(PK.FLASH, p.x, p.y, 0.9, 1.6, 0.08, [1, 0.86, 0.6], 1, { z: p.z }); P.add(PK.FIRE, p.x, p.y, 0.35, 0.2, 0.1, [1, 1, 1], 1, { z: p.z }); q.puff += dt * 34; while (q.puff > 1) { q.puff--; P.add(PK.SMOKE, p.x, p.y, 0.25, 1.1, 1.6 + R(), [0.92, 0.92, 0.92], 0.3, { z: p.z, vx: q.v.x * 0.6, vz: -2 }); } }
      else { const k = q.t > 1 ? (q.open = Math.min(1, (q.open ?? 0) + dt / 1.1)) : 0; q.m.children[1].scale.set(0.05 + 0.95 * k * k, 0.05 + 0.95 * k * k, 0.2 + 0.8 * Math.sqrt(k)); q.v.x += (-(12 + 10 * (1 - k)) - q.v.x) * Math.min(1, dt * 1.5); q.v.y *= Math.exp(-dt); q.v.z += ((k > 0.3 ? -5.5 : -14) - q.v.z) * Math.min(1, dt * (k > 0.3 ? 2 : 0.7)); q.m.children[0].rotation.y = 0.12 * Math.sin(q.t * 2); }
      p.addScaledVector(q.v, dt); if (q.t > (q.kind === 'shot' ? 0.8 : q.kind === 'man' ? 22 : q.kind === 'flare' ? 3 : q.kind === 'missile' ? 6 : 8)) { this.root.remove(q.m); continue; } this.loose[j++] = q;
    } this.loose.length = j; P.update(dt, 0, 0, 0, 0);
  }
  dispose() { this.lit2?.dispose(); this.hot?.dispose(); this.flames?.geometry.dispose(); this.doors?.geometry.dispose(); this.geos[1]?.dispose(); if (this.skin && this.geos[0]) this.skin.geometry = this.geos[0]; this.mesh?.geometry.dispose(); for (const g of this.geo.values()) g.dispose(); this.parts.g.dispose(); this.parts.mat.dispose(); this.root.removeFromParent(); }
}
