import * as THREE from 'three';
import type { Rigging } from '../sim/rigging.ts';
import { clamp } from '../sim/math.ts';
import { Geo, K, hex } from './geo.ts';
import type { V3 } from './geo.ts';

/** One mast as the builder made it. Heights are above the waterline, x from amidships; it leans aft by `lean(z)`. */
export interface RigPart { x: number; z0: number; top: number; w: number; big: number; col: V3; lean: (z: number) => number; /** heights and half lengths of the yards, lowest first */ yards: [number, number][]; gaff: number; /** end of the bowsprit, on the mast that has the jibs */ sprit?: V3; hb: number; /** mast, shrouds and stays: goes over the side in one piece */ g: Geo }

const CLOTH = hex(0xc9c0a6), bend = `uniform float uSet,uLow,uBeat;uniform vec2 uFill;attribute vec3 aIn;attribute vec4 aBel;attribute vec2 aCell;varying vec2 vCell;
vec3 canvas(vec3 p){float st=aBel.w>.1&&aBel.w<.5?uLow:uSet,f=aBel.w>.5?uFill.y:uFill.x,l=length(aBel.xyz),slack=1.-abs(f);vec3 q=mix(aIn,p,st)+aBel.xyz*(f*(.6+.4*st)*st);
 float s=sin(aCell.x*1.7+aCell.y*2.3-uBeat*2.1)*.55+sin(aCell.x*.9-aCell.y*3.1-uBeat*3.3)*.45;return q+aBel.xyz*s*st*(.035+.34*slack);}`;
/** A sail as a net of points: full, taken in, and the way it fills. */
interface Net { full: (u: number, v: number) => V3; furled: (u: number, v: number) => V3; belly: (u: number, v: number) => V3; aft: boolean; /** a course, the last to be set and the first to come in */ low?: boolean; nu: number; nv: number }
function cloth(nets: Net[], seed: number) {
  const p: number[] = [], q: number[] = [], b: number[] = [], c: number[] = [], ix: number[] = []; nets.forEach((n, k) => { const o = p.length / 3; for (let i = 0; i <= n.nu; i++) for (let j = 0; j <= n.nv; j++) { const u = i / n.nu, v = j / n.nv; p.push(...n.full(u, v)); q.push(...n.furled(u, v)); b.push(...n.belly(u, v), n.aft ? 1 : n.low ? 0.25 : 0); c.push(u * 7 + k * 19 + seed * 57, v * 5); if (i < n.nu && j < n.nv) { const a = o + i * (n.nv + 1) + j; ix.push(a, a + 1, a + n.nv + 1, a + 1, a + n.nv + 2, a + n.nv + 1); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aIn', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('aBel', new THREE.Float32BufferAttribute(b, 4)); g.setAttribute('aCell', new THREE.Float32BufferAttribute(c, 2)); g.setIndex(ix); return g;
}
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
interface Turning { /** where it is slung from */ at: V3; boom: boolean; spar: THREE.BufferGeometry; sail: THREE.BufferGeometry }
interface Built { mast: THREE.BufferGeometry; parts: Turning[]; jibs: THREE.BufferGeometry | null }
const made = new WeakMap<RigPart, Built>();
/** Lets go of the drawn masts and sails of a ship that is no longer kept. */
export function scrapRigs(l: RigPart[]) { for (const m of l) { const b = made.get(m); if (!b) continue; b.mast.dispose(); b.jibs?.dispose(); for (const p of b.parts) { p.spar.dispose(); p.sail.dispose(); } made.delete(m); } }
function build(m: RigPart, i: number): Built {
  let r = made.get(m); if (r) return r; const parts: Turning[] = [], B = m.big;
  m.yards.forEach(([z, w], k) => {
    const g = new Geo(); for (const s of [1, -1]) { g.tube([0, 0, 0], [0, s * w, 0], 0.17 * B, 0.08, m.col, 6); /* what stays on the yard when the sail is in */ g.tube([0.05, 0, 0.12], [0.05, s * w * 0.93, 0.06], 0.22 * B, 0.09, CLOTH, 5, K.CANVAS); }
    const foot = k ? m.yards[k - 1][0] + 0.35 : m.z0 + Math.max(3.2, (m.top - m.z0) * 0.15), W = k ? m.yards[k - 1][1] * 0.94 : w * 0.95, h = z - foot, d = h * 0.3;
    // The foot is cut in a curve and the cloth is fullest a little below the middle.
    parts.push({ at: [m.lean(z) + 0.7, 0, z], boom: false, spar: g.build(), sail: cloth([{ nu: 20, nv: 12, aft: false, low: !k, full: (u, v) => { const a = u * 2 - 1; return [0.1, a * (w * 0.95 + (W - w * 0.95) * v), -0.1 - v * h * (1 - 0.1 * (1 - a * a))]; }, furled: (u, v) => { const a = u * 2 - 1, t = v * 5.5; return [0.12 + Math.sin(t) * 0.24 * B, a * w * 0.93, 0.02 - (1 - Math.cos(t)) * 0.2 * B * (1.35 - Math.abs(a))]; }, belly: (u, v) => { const a = u * 2 - 1; return [d * Math.sin(Math.PI * Math.min(1, 0.06 + v * 0.8)) * (1 - 0.72 * a * a * a * a), 0, d * 0.12 * v]; } }], i * 3 + k) });
  });
  if (m.gaff) { const H = m.top - m.z0, a = m.z0 + H * 0.45, z1 = m.z0 + H * 0.12, tack: V3 = [0, 0, 0], clew: V3 = [-m.gaff + 0.4, 0, H * 0.01], throat: V3 = [0, 0, a - 2.5 - z1], peak: V3 = [-m.gaff * 0.75 + 0.4, 0, a + H * 0.05 - z1], g = new Geo(); g.tube(tack, clew, 0.18 * B, 0.1, m.col, 6); g.tube(throat, peak, 0.13 * B, 0.07, m.col, 6);
    parts.push({ at: [m.x - 0.4, 0, z1], boom: true, spar: g.build(), sail: cloth([{ nu: 10, nv: 9, aft: true, full: (u, v) => mix(mix(throat, peak, u), mix(tack, clew, u * 0.97), v * 0.97), furled: (u, v) => { const q = mix(mix(throat, peak, u), mix(tack, clew, u), v); return [q[0] * 0.07 - 0.15, Math.sin(v * 40 + u * 9) * 0.12, q[2]]; }, belly: (u, v) => [0, Math.sin(Math.PI * u * 0.9) * m.gaff * 0.16 * (0.4 + 0.6 * Math.sin(Math.PI * v)), 0] }], i * 3 + 7) }); }
  let jibs: THREE.BufferGeometry | null = null; if (m.sprit) { const e = m.sprit, H = m.top - m.z0, root: V3 = [m.x + 3, 0, m.z0 + 2.2]; jibs = cloth([[1, 0.76], [0.62, 0.58], [0.26, 0.42]].map(([o, f]): Net => {
    const tack: V3 = mix(root, e, 0.35 + 0.65 * o), head: V3 = [m.lean(m.z0 + H * f) + 0.9, 0, m.z0 + H * f], T = mix(tack, head, 0.05), D = mix(tack, head, 0.86), clew: V3 = [T[0] + (D[0] - T[0]) * 0.8, 0, T[2] + 1.2], reach = Math.hypot(clew[0] - T[0], clew[2] - T[2]);
    return { nu: 10, nv: 7, aft: true, full: (u, v) => mix(mix(T, D, u), clew, v * (1 - u)), furled: (u, v) => { const q = mix(T, D, u * 0.3); return [q[0], Math.sin(v * 6.28) * 0.2, q[2] + 0.12 + Math.cos(v * 6.28) * 0.2]; }, belly: (u, v) => [0, reach * (0.18 * Math.sin(Math.PI * Math.min(1, v)) + 0.3 * v) * (1 - u), 0] };
  }), i * 3 + 11); }
  r = { mast: m.g.build(), parts, jibs }; made.set(m, r); return r;
}

/** Masts, yards and sails of one ship: braced to the wind, filled or shaking, shot through, or gone over the side. */
export class RigLayer {
  root = new THREE.Group(); private parts: RigPart[]; private masts: { g: THREE.Group; turn: { o: THREE.Object3D; boom: boolean }[]; sails: THREE.Mesh[]; u: { uSet: { value: number }; uLow: { value: number }; uBeat: { value: number }; uFill: { value: THREE.Vector2 }; uTorn: { value: number } }; mats: THREE.Material[] }[] = []; private beat = 0;
  constructor(parts: RigPart[], wood: THREE.Material) {
    this.parts = parts; parts.forEach((m, i) => {
      const b = build(m, i), g = new THREE.Group(), u = { uSet: { value: 0 }, uLow: { value: 0 }, uBeat: { value: i * 2 }, uFill: { value: new THREE.Vector2(1, 1) }, uTorn: { value: 0 } }; g.position.set(m.x, 0, m.z0); const in_ = new THREE.Group(); in_.position.set(-m.x, 0, -m.z0); g.add(in_);
      const torn = 'uniform float uTorn;varying vec2 vCell;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float holes(){vec2 k=floor(vCell),f=fract(vCell)-.5;float h=hs(k),a=atan(f.y,f.x);return (length(f)+.07*sin(a*5.+h*20.)+.04*sin(a*9.))-(uTorn>h*.95+.02?.16+.55*(uTorn-h*.95):-1.);}';
      const rig = <T extends THREE.Material>(t: T, lit: boolean): T => { t.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${bend}`).replace('#include <begin_vertex>', 'vCell=aCell;vec3 transformed=canvas(position);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${torn}`).replace(lit ? '#include <map_fragment>' : '#include <clipping_planes_fragment>', (q) => `${q}\nfloat hq=holes();if(hq<0.)discard;${lit ? 'diffuseColor.rgb*=mix(.28,1.,smoothstep(0.,.1,hq));diffuseColor.rgb*=.93+.07*smoothstep(.0,.06,abs(fract(vCell.x*2.)-.5));' : ''}`); }; t.customProgramCacheKey = () => 'sail' + lit; return t; };
      const mat = rig(new THREE.MeshStandardMaterial({ color: 0xf2ebd6, /* light comes through the cloth */ emissive: 0x24211a, roughness: 0.95, side: THREE.DoubleSide, flatShading: true }), true), depth = rig(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }), false), sails: THREE.Mesh[] = [];
      const add = (to: THREE.Object3D, geo: THREE.BufferGeometry, sail: boolean) => { const o = new THREE.Mesh(geo, sail ? mat : wood); o.castShadow = true; o.receiveShadow = !sail; o.frustumCulled = false; if (sail) { o.customDepthMaterial = depth; sails.push(o); } to.add(o); };
      add(in_, b.mast, false); const turn = b.parts.map((p) => { const o = new THREE.Group(); o.position.set(...p.at); in_.add(o); add(o, p.spar, false); add(o, p.sail, true); return { o, boom: p.boom }; }); if (b.jibs) add(in_, b.jibs, true); this.root.add(g); this.masts.push({ g, turn, sails, u, mats: [mat, depth] });
    });
  }
  pose(r: Rigging, dt: number, /** wind felt aboard, m/s */ wind: number) {
    this.beat = (this.beat + dt * (1.2 + clamp(wind, 0, 30) * 0.16)) % 6283; this.masts.forEach((q, i) => {
      const s = r.masts[i], m = this.parts[i]; if (!s) return; const set = s.fell >= 0 ? Math.min(0.35, Math.max(0.12, r.set)) : r.set; q.u.uSet.value = clamp(set * 2, 0, 1); q.u.uLow.value = clamp(set * 2 - 1, 0, 1); q.u.uTorn.value = s.fell >= 0 ? 0.6 : s.torn; q.u.uFill.value.set(r.fill, (r.boom < 0 ? -1 : 1) * Math.max(0.35, Math.abs(r.fill))); q.u.uBeat.value = this.beat + i * 2;
      for (const t of q.turn) t.o.rotation.z = t.boom ? r.boom * -1 : r.trim;
      if (s.fell < 0) { q.g.visible = true; q.g.rotation.x = 0; q.g.position.set(m.x, 0, m.z0); return; }
      // It leans, goes with a rush, and hangs over the side until it is cut away and slides under.
      const k = clamp(s.fell / 4.5, 0, 1), gone = s.held > 0 ? 0 : s.fell - 100; q.g.visible = gone < 9; q.g.rotation.x = -s.side * (k * k * k * 1.68 + (k >= 1 ? Math.sin(s.fell * 1.1) * 0.025 : 0)); q.g.position.set(m.x - gone * 1.5, s.side * (k * m.hb * 0.5 + gone * 2), m.z0 - k * 0.4 - gone * gone * 0.35);
    });
  }
  /** Whether something at `x` went with a mast. */
  lost(r: Rigging, x: number, z: number) { return this.parts.some((m, i) => r.masts[i]?.fell >= 0 && z > m.z0 + 4 && x < m.x + 2.5 && x > m.x - Math.max(2.5, m.gaff + 1.5)); }
  dispose() { for (const q of this.masts) for (const m of q.mats) m.dispose(); }
}
