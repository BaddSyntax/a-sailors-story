import * as THREE from 'three';
import { IslandLayer, isleGround } from '../render/islandlayer.ts';
import { beachMat } from '../render/landinglayer.ts';
import { Particles } from '../render/particles.ts';
import type { View } from '../render/view.ts';
import { AMPH, fromShore, type Zone, type ZoneDef } from '../sim/landing.ts';
import type { ShipClass } from '../sim/ships.ts';
import type { World } from '../sim/world.ts';

/* The piece of coast a landing ship lies off on her page: ahead of one that opens her bow, astern of the others. */
export function shoreOf(c: ShipClass): ZoneDef { const d = AMPH[c.id].dock, bow = d?.at === 'bow', w = Math.max(900, c.L * 3), isle = 700; return bow ? { x: 0, y: c.L / 2 + (d!.run ?? 0) + 90, hdg: 0, w, isle, side: 0, name: '' } : { x: 0, y: -(c.L / 2 + 280), hdg: Math.PI, w, isle, side: 0, name: '' }; }
/** Nobody defends it. The men form up at `a` metres along the beach and stay there. */
export function quiet(w: World, a: number, inland: number) { const g = w.ground!, p = fromShore(g.zone, a, -inland); g.sites = []; g.works = []; g.bare = true; g.show = true; g.goals[0].ax = p.x; g.goals[0].ay = p.y; g.goals[0].dir = g.zone.hdg; }
/** What is seen of it, in the axes of a ship that heads north: x forward, y to port. */
export class Shore {
  root = new THREE.Group(); private men: IslandLayer; private land: THREE.Mesh | null = null; private mat = beachMat();
  constructor(z: Zone, /** the ground itself, or only the men on it */ ground: boolean) {
    this.root.rotation.z = -Math.PI / 2; this.men = new IslandLayer({ x: 0, y: 0, mpp: 0.2, lag: 0, lightC: new THREE.Color(1, 1, 1), onScreen: () => true, parts: { add() {} } as unknown as Particles } as unknown as View); this.root.add(this.men.root);
    if (ground) { this.mat.transparent = true; this.mat.depthTest = true; this.mat.uniforms.mpp.value = 0.3; const m = (this.land = new THREE.Mesh(isleGround(z), this.mat)); m.position.set(z.x, z.y, 0); m.frustumCulled = false; m.renderOrder = 7; m.receiveShadow = false; this.root.add(m); }
  }
  step(w: World, dt: number) { this.mat.uniforms.time.value = w.t % 5000; this.men.update(w, dt); }
  dispose() { this.men.clear(); this.land?.geometry.dispose(); this.mat.dispose(); }
}
