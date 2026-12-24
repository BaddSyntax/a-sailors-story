import * as THREE from 'three';
import { OVER, WakeRibbon, kelvinMaterial, skirtMaterial } from '../render/sea.ts';
import { smooth } from '../sim/math.ts';
import type { ShipClass } from '../sim/shipdef.ts';

/** Order of drawing: on the water and its foam, under the spray. */
const ON = 7, WHITE = new THREE.Color(1, 1, 1);
type Swell = Record<'sw' | 'rough', { value: unknown }>;
const LIFT = 'uniform vec4 sw[5];uniform float rough;float swell(vec2 p){float h=0.;if(rough>0.)for(int i=0;i<5;i++)h+=sw[i].w*cos(dot(sw[i].xy,p)+sw[i].z);return h;}';

/** Bow wave, wake and churned water of a ship on show, the same as in a battle but seen from any side and riding on the waves. The ship lies at the origin with her bow along x. */
export class Wash {
  root = new THREE.Group(); private kel: THREE.ShaderMaterial; private skirt: THREE.ShaderMaterial; private trail: THREE.ShaderMaterial; private own: THREE.BufferGeometry[] = []; private c: ShipClass; private bow: THREE.Mesh;
  constructor(c: ShipClass, skirt: THREE.BufferGeometry, tex: THREE.Texture, sea: Swell) {
    this.c = c; const B = c.B, L = c.L; const up = (m: THREE.ShaderMaterial, a: string, b: string) => { if (!m.vertexShader.includes(a)) throw new Error('wake shader has changed'); m.vertexShader = LIFT + m.vertexShader.replace(a, b); m.uniforms.sw = sea.sw; m.uniforms.rough = sea.rough; Object.assign(m, { ...OVER, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -40 }); return m; };
    // Seen aslant, the size of a pixel changes from place to place, so it is measured where it is needed.
    this.kel = up(kelvinMaterial(tex), 'vec4(p,0.05,1.)', `vec4(p,.06+swell(p+vec2(${(L * 0.47).toFixed(3)},0.)),1.)`); this.kel.fragmentShader = this.kel.fragmentShader.replace('B,L,mpp,k', 'B,L,k').replace('float X=', 'float mpp=max(length(dFdx(q)),length(dFdy(q)))*.6;float X='); const u = this.kel.uniforms; u.B.value = B; u.L.value = L; u.len.value = L * 5.5;
    this.skirt = up(skirtMaterial(tex), 'vec4(p,.06,1.)', 'vec4(p,.08+swell(p),1.)'); this.skirt.uniforms.B.value = B;
    const rib = new WakeRibbon(tex); rib.mesh.geometry.dispose(); this.trail = up(rib.mat, 'attribute vec4 w;varying vec4 q;void main(){q=w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      `uniform float v,run;varying vec4 q;void main(){float d=position.x*${(L * 5).toFixed(2)},age=d/max(v,.5),hw=${(B * 0.36).toFixed(3)}+sqrt(d)*${(0.34 * Math.sqrt(B / 12)).toFixed(4)};q=vec4(position.y,d-mod(run,41000.),max(0.,1.-age/${(60 + L * 0.9).toFixed(1)})*min(1.,v/7.)*min(1.,.35+d*.2)*(1.-smoothstep(.6,1.,position.x)),hw);vec2 p=vec2(${(-L * 0.44).toFixed(2)}-d,position.y*hw);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,.05+swell(p),1.);}`);
    this.trail.uniforms.v = u.v; this.trail.uniforms.run = { value: 0 }; for (const m of [this.kel, this.skirt, this.trail]) m.uniforms.light.value = WHITE;
    const fan = new THREE.PlaneGeometry(1, 2, 160, 40).translate(-0.5, 0, 0), strip = new THREE.PlaneGeometry(1, 2, 160, 6).translate(0.5, 0, 0); this.own.push(fan, strip);
    // Close to her the strips are short, further off long, so that the swell is followed where it is looked at.
    for (const g of this.own) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setX(i, x * Math.abs(x)); } }
    [fan, strip, skirt].forEach((g, i) => { const m = new THREE.Mesh(g, [this.kel, this.trail, this.skirt][i]); m.renderOrder = ON + i * 0.1; m.frustumCulled = false; if (!i) m.position.x = L * 0.47; this.root.add(m); }); this.bow = this.root.children[2] as THREE.Mesh;
  }
  /** `v` m/s through the water, `gone` metres run, `force` of the wind, `foils` 0 to 1 as she rises out of the water. */
  step(v: number, gone: number, force: number, foils: number) {
    const k = this.kel.uniforms; k.v.value = Math.max(1, v); k.k.value = (1 - 0.6 * smooth(4.5, 9, force)) * (1 - foils * 0.6); this.trail.uniforms.run.value = gone; this.trail.uniforms.k.value = 1;
    const s = this.skirt.uniforms; s.v.value = v; s.time.value = gone / Math.max(1, v); s.sea.value = force / 9; s.k.value = 1 - foils; this.bow.visible = foils < 0.99; this.root.children[0].visible = this.root.children[1].visible = v > 1.5;
  }
  dispose() { for (const g of this.own) g.dispose(); for (const m of [this.kel, this.skirt, this.trail]) m.dispose(); }
}
