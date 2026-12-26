import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { V3 } from './geo.ts';
import { PROPS } from './planes_prop.ts';
import { JBD, TUG } from '../sim/deck.ts';

/** Things that move about on a flight deck: tractors, blast deflectors, wires, deck crew, burner flames and steam. */
const YEL = hex(0xd8ae28), DK = hex(0x17191b), GREY = hex(0x767c7e);
/** Low yellow tow tractor. The hitch is at the back, -x. */
export function tractor(): Geo {
  const g = new Geo(), l = TUG.l, w = TUG.w, wheel = (x: number, s: number) => g.tube([x, s * (w / 2 - 0.34), 0.42], [x, s * (w / 2 - 0.02), 0.42], 0.42, 0.42, DK, 12, K.DARK);
  for (const x of [-1.25, 1.25]) for (const s of [1, -1]) { wheel(x, s); g.tube([x, s * (w / 2 - 0.02), 0.42], [x, s * (w / 2 - 0.01), 0.42], 0.2, 0.2, YEL, 8); }
  g.box(0, 0, 0.3, l, w - 0.72, 0.62, shade(YEL, 0.75), YEL, K.CANVAS); g.prism([[-l / 2, -w / 2], [l / 2 - 0.25, -w / 2], [l / 2, -w / 2 + 0.3], [l / 2, w / 2 - 0.3], [l / 2 - 0.25, w / 2], [-l / 2, w / 2]], 0.84, 1.12, YEL, shade(YEL, 1.12), K.CANVAS);
  g.box(0.95, 0, 1.12, 1.6, w - 0.5, 0.22, shade(YEL, 0.92), YEL, K.CANVAS); for (let i = 0; i < 4; i++) g.box(0.5 + i * 0.3, 0, 1.34, 0.14, w - 0.8, 0.03, DK, DK, K.DARK);
  g.box(-0.45, 0.42, 1.0, 1.0, 0.72, 0.14, DK, DK, K.DARK); g.box(-0.72, 0.42, 1.12, 0.5, 0.56, 0.16, DK, hex(0x33383a), K.CANVAS); g.box(-1.0, 0.42, 1.12, 0.1, 0.56, 0.55, DK, DK, K.CANVAS); g.tube([-0.2, 0.42, 1.1], [-0.36, 0.42, 1.5], 0.03, 0.03, DK, 5); g.tube([-0.42, 0.42, 1.44], [-0.36, 0.42, 1.52], 0.2, 0.2, DK, 10);
  man(g, -0.74, 0.42, 1.24, hex(0x3b62a8), true); g.box(-l / 2 - 0.12, 0, 0.42, 0.3, 0.3, 0.16, DK, DK); for (const s of [1, -1]) g.box(l / 2 + 0.01, s * 0.55, 0.92, 0.04, 0.2, 0.12, hex(0xe8e6da), hex(0xe8e6da), K.CANVAS); return g;
}
/** One of the deck crew, facing +x: coloured jersey, dark trousers, helmet. */
export function man(g: Geo, x: number, y: number, z: number, col: V3, sits = false, push = false) {
  const leg = hex(0x3c4046), skin = hex(0xb98f72), h = sits ? 0 : 0.82; if (sits) for (const s of [1, -1]) g.box(x + 0.22, y + s * 0.1, z, 0.5, 0.15, 0.16, leg, leg, K.CANVAS); else for (const s of [1, -1]) g.tube([x + s * 0.16, y + s * 0.09, z], [x, y + s * 0.09, z + h], 0.07, 0.09, leg, 5, K.CANVAS);
  const t = push ? 0.22 : 0; g.tube([x, y, z + h], [x + t, y, z + h + 0.58], 0.17, 0.19, col, 7, K.CANVAS); for (const s of [1, -1]) g.tube([x + t, y + s * 0.2, z + h + 0.5], push ? [x + t + 0.5, y + s * 0.18, z + h + 0.52] : [x + 0.2, y + s * 0.24, z + h + (sits ? 0.2 : 0.02)], 0.06, 0.05, col, 5, K.CANVAS); g.tube([x + t, y, z + h + 0.6], [x + t + 0.02, y, z + h + 0.84], 0.11, 0.1, skin, 7, K.CANVAS); g.tube([x + t, y, z + h + 0.73], [x + t, y, z + h + 0.9], 0.135, 0.09, col, 7, K.CANVAS);
}
/** Shutter across the mouth of a tunnel, one metre by one, to be stretched. */
export function gate(): Geo { const g = new Geo(), S = hex(0x5b6b7d); g.box(0, 0, 0, 0.4, 1, 1, S, S); for (const z of [0.18, 0.4, 0.62, 0.84]) g.box(0.24, 0, z, 0.12, 1, 0.03, shade(S, 0.7)); return g; }
/** Blast deflector lying flat behind its hinge, which is the origin. Turned up about y. */
export function deflector(): Geo {
  const g = new Geo(), n = 6, w = JBD.w / n; for (let i = 0; i < n; i++) { const y = -JBD.w / 2 + w * (i + 0.5); g.box(-JBD.l / 2, y, -0.1, JBD.l, w - 0.08, 0.12, shade(GREY, 0.8), GREY, K.DECK); for (const k of [0.3, 0.6]) g.box(-JBD.l * k, y, 0.02, 0.05, w - 0.3, 0.012, DK, DK, K.CANVAS); g.box(-JBD.l + 0.12, y, 0.02, 0.24, w - 0.1, 0.012, hex(0xb7a03a), hex(0xb7a03a), K.CANVAS); }
  for (let i = 0; i < 3; i++) for (const s of [-0.5, 0.5]) { const y = (i - 1) * w * 2 + s; g.tube([-0.35, y, -0.24], [-JBD.l * 0.82, y, -0.16], 0.09, 0.09, hex(0xa9aeae), 6); } return g;
}
/** A bar one metre long along +x, to be stretched. */
export const bar = (r: number, col: V3, seg = 6): Geo => { const g = new Geo(); g.tube([0, 0, 0], [1, 0, 0], r, r, col, seg); return g; };
export const pusher = (): Geo => { const g = new Geo(); man(g, 0, 0, 0, hex(0x3b5ea0), false, true); return g; };
/** One blade of a helicopter rotor, root at the origin, along +x. */
export function rotorBlade(R: number): Geo { const g = new Geo(), c = hex(0x2c3134), w = 0.22; g.cyl(0, 0, -0.08, 0.1, 0.42, 0.36, hex(0x3b4144), hex(0x565d60), K.STEEL, 1, 12); g.tube([0.1, 0, 0], [1.2, 0, 0], 0.09, 0.06, hex(0x54595b), 5, K.CANVAS, false); const q = (r: number, k: number, u = 0): V3 => [r, k, u - (r / R) * (r / R) * 0.12]; for (const [a, b, col] of [[0.9, R * 0.5, c], [R * 0.5, R * 0.965, c], [R * 0.965, R, hex(0xb59a3c)]] as [number, number, V3][]) { g.quad(q(a, -w), q(b, -w), q(b, w), q(a, w), shade(col, 1.25), K.CANVAS); g.quad(q(a, w, -0.04), q(b, w, -0.04), q(b, -w, -0.04), q(a, -w, -0.04), col, K.CANVAS); } return g; }

/** How a tail-wheel aircraft sits on deck: the point it leans about (from the body axis) and how far nose up. The same sums as in propPlane. */
export function tailDown(id: string): { x: number; z: number; a: number } | null { const o = PROPS[id], w = o?.gear ?? o?.stand; if (!o || !w || !o.tailwheel) return null; const [d, , z] = w, [t, h] = o.tailwheel, a = Math.atan2(h - 0.01 - z, t - d); return { x: o.n - d + Math.sin(a) * 1.95, z: z + o.dz, a }; }
/** Burner flame one unit long and one unit in radius, trailing along -x: blue at the pipe, orange, then nothing. */
export function flameGeo(): THREE.BufferGeometry {
  const p: number[] = [], c: number[] = [], n = 10, cone = (st: [number, number, V3][]) => { for (let k = 0; k < st.length - 1; k++) for (let i = 0; i < n; i++) { const [a, ra, ca] = st[k], [b, rb, cb] = st[k + 1], P = (x: number, r: number, j: number) => [x, Math.cos((j / n) * 6.2832) * r, Math.sin((j / n) * 6.2832) * r]; for (const [v, col] of [[P(a, ra, i), ca], [P(b, rb, i), cb], [P(b, rb, i + 1), cb], [P(a, ra, i), ca], [P(b, rb, i + 1), cb], [P(a, ra, i + 1), ca]] as [number[], V3][]) { p.push(...v); c.push(...col); } } };
  cone([[0.02, 0.78, [0.5, 0.42, 0.75]], [-0.3, 0.86, [0.75, 0.36, 0.2]], [-0.65, 0.6, [0.4, 0.13, 0.03]], [-1, 0.12, [0, 0, 0]]]); cone([[0.02, 0.5, [0.8, 0.8, 1]], [-0.22, 0.42, [0.9, 0.75, 0.55]], [-0.5, 0.1, [0.25, 0.1, 0.03]]]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g;
}
export const flameMat = () => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });

/** Soft round puffs that always face the viewer, in one draw call. */
export class Puffs {
  mesh: THREE.InstancedMesh; n = 0; light = new THREE.Color(1, 1, 1); private a: THREE.InstancedBufferAttribute; private max: number; private m = new THREE.Matrix4();
  constructor(max: number) {
    this.max = max; const g = new THREE.PlaneGeometry(1, 1); this.a = new THREE.InstancedBufferAttribute(new Float32Array(max), 1); g.setAttribute('alpha', this.a);
    this.mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { light: { value: this.light } }, vertexShader: 'attribute float alpha;varying float A;varying vec2 v;void main(){A=alpha;v=position.xy*2.;vec4 c=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);c.xy+=position.xy*length(instanceMatrix[0].xyz)*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*c;}', fragmentShader: 'uniform vec3 light;varying float A;varying vec2 v;void main(){float d=1.-smoothstep(0.,1.,length(v));gl_FragColor=vec4(vec3(.93,.95,.96)*light,d*d*A);}' }), max);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; this.mesh.count = 0;
  }
  add(x: number, y: number, z: number, size: number, alpha: number) { if (this.n >= this.max || alpha <= 0.004) return; this.m.makeScale(size, size, size).setPosition(x, y, z); this.mesh.setMatrixAt(this.n, this.m); this.a.setX(this.n++, alpha); }
  done() { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = this.a.needsUpdate = true; this.n = 0; }
  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); this.mesh.dispose(); }
}
