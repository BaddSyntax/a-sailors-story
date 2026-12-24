import * as THREE from 'three';
import { FLAGS } from './flags.ts';
import type { R } from './flags.ts';
import { clamp, smooth } from '../sim/math.ts';

/** A flag on its staff: hoist in ship metres and the size of the cloth. */
export interface FlagSpot { nation: string; x: number; /** metres to port of the middle line */ y?: number; z: number; s: number }
/** The ensign flown in a given year. */
export const ensign = (nation: string, year: number): R[] => FLAGS[nation + (year < 1918 ? '-old' : year < 1950 ? '-mid' : '')] ?? FLAGS[nation] ?? FLAGS.Germany;

const W = 96, H = 64, cloth = new Map<string, THREE.DataTexture>();
/** Painted pixels of an ensign, bottom row first. */
export function paint(l: R[]) {
  const d = new Uint8Array(W * H * 4).fill(255); for (const [a, b, w, h, c] of l) for (let y = Math.max(0, Math.round(b * H)); y < Math.min(H, Math.round((b + h) * H)); y++) for (let x = Math.max(0, Math.round(a * W)); x < Math.min(W, Math.round((a + w) * W)); x++) { const i = (y * W + x) * 4; d[i] = c >> 16; d[i + 1] = (c >> 8) & 255; d[i + 2] = c & 255; } return d;
}
function texture(nation: string, year: number) {
  const l = ensign(nation, year), key = JSON.stringify(l); let t = cloth.get(key); if (t) return t;
  t = new THREE.DataTexture(paint(l), W, H); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; cloth.set(key, t); return t;
}

/** How a cloth hangs in so many m/s of wind: 0 limp, 1 straight out. */
export const spread = (wind: number) => smooth(0.4, 11, wind);
const SHEET = new THREE.PlaneGeometry(1, 1, 14, 3).translate(0.5, 0, 0);
// Seen from straight above an upright flag would be a line, so the cloth leans as it always has here.
const BEND = `vec3 fly(vec2 q,float s,vec4 w,float beat){float u=q.x,L=s*1.5,k=w.z,a=(1.-k)*1.38+.05;vec2 d=w.xy,n=vec2(-d.y,d.x);
  float r=sin(u*(5.+3.*k)-beat+q.y*.9)*.7+sin(u*(9.+4.*k)-beat*1.6+1.7-q.y*1.3)*.3,A=L*u*(.045+.10*k*(1.-.45*k))*r+L*.05*(1.-k)*sin(u*11.);
  vec2 p=d*u*L*cos(a)+n*(A+q.y*s*.46);return vec3(p,-u*L*sin(a)*.92+q.y*s*.62+.05*s*k*sin(u*7.-beat*1.2)*u);}`;

/** The flags of one ship or one place ashore, streaming along the wind felt there. */
export class Flags {
  root = new THREE.Group(); private u = { uFly: { value: new THREE.Vector4(-1, 0, 1, 0) }, uBeat: { value: 0 } }; private mats: THREE.Material[] = []; private k = -1; private d = [-1, 0];
  constructor(spots: FlagSpot[], year: number) {
    for (const f of spots) {
      const bend = (m: THREE.Material) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u, { uSize: { value: f.s } }); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform vec4 uFly;uniform float uBeat,uSize;${BEND}`).replace('#include <begin_vertex>', 'vec3 transformed=fly(position.xy,uSize,uFly,uBeat);'); }; this.mats.push(m); return m; };
      const o = new THREE.Mesh(SHEET, bend(new THREE.MeshStandardMaterial({ map: texture(f.nation, year), roughness: 0.95, side: THREE.DoubleSide, flatShading: true }))); o.customDepthMaterial = bend(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide })); o.position.set(f.x, f.y ?? 0, f.z); o.castShadow = true; o.frustumCulled = false; this.root.add(o);
    }
  }
  /** Wind along x and y of whatever carries the flags, m/s. */
  blow(dt: number, wx: number, wy: number) {
    const v = Math.hypot(wx, wy), k = spread(v), e = this.k < 0 ? 1 : 1 - Math.exp(-dt * 1.6); this.k = this.k < 0 ? k : this.k + (k - this.k) * e;
    if (v > 0.2) { this.d[0] += (wx / v - this.d[0]) * e; this.d[1] += (wy / v - this.d[1]) * e; } const l = Math.hypot(this.d[0], this.d[1]); if (l < 0.05) { this.d[0] = wx / (v || 1); this.d[1] = wy / (v || 1) || 0.1; } else this.u.uFly.value.set(this.d[0] / l, this.d[1] / l, this.k, 0);
    this.u.uBeat.value = (this.u.uBeat.value + dt * (0.8 + clamp(v, 0, 35) * 0.75)) % 62831.853;
  }
  dispose() { for (const m of this.mats) m.dispose(); }
}
