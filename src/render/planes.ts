import { RACK, type Peg } from './rackbook.ts';
import { roundsOf } from './rounds.ts';
import { BOMBS } from '../sim/planedefs.ts';
import { WEAPONS } from '../sim/weapons.ts';
import * as THREE from 'three';
import { HAZE, HAZE_GLSL, HAZE_MIX } from './haze.ts';
import { Geo } from './geo.ts';
import { HEAVY } from './planes_heavy.ts';
import { JETS, jet } from './planes_jets.ts';
export type { Jet } from './planes_jets.ts';
import { PROPS, propPlane } from './planes_prop.ts';
import { HELOS, helo } from './planes_helo.ts';
import { camoGLSL, camoTable } from './camo.ts';
import { craft, craftPipes, lit } from './airframe.ts';
import type { Craft } from './airframe.ts';
type Hung = NonNullable<Craft['stores']>[number];
import { CRAFTS } from './crafts.ts';
import { hungAs, FLOWN, missileGeo } from './missile_shapes.ts';
import { PLANES } from '../sim/planedefs.ts';
import type { Stage } from './missile_shapes.ts';
import { DRESS } from './airmarks.ts';
import { LEVEL } from './planes_base.ts';
import { FITS } from '../sim/fits.ts';
import type { Badge } from './airmarks.ts';
import { coated, liveryOf } from './liveries.ts';
import type { Livery } from './liveries.ts';
import { camoKind } from './camo.ts';
import { K, hex } from './geo.ts';

export { insignia } from './planes_base.ts';
export type { Mark, St, Sec } from './planes_base.ts';

/** Painted metal with panel lines, exhaust grime and a little wear. */
/** `bays` makes one that can be cut open below, where its bomb bays are (`userData.bays`: front, back, middle, half width; `roofs` their tops). */
export function planeMaterial(bays = false) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.08, side: THREE.DoubleSide, alphaToCoverage: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }); // Glass lets half the samples of a pixel through, which needs no sorting.
  if (bays) m.defines = { ...m.defines, BAYS: 1 }; if (bays) m.userData = { bays: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0)) }, roofs: { value: [0, 0, 0, 0, 0, 0] } };
  m.onBeforeCompile = (s) => {
    s.uniforms.uCamo = { value: camoTable() }; if (bays) { s.uniforms.uBay = m.userData.bays; s.uniforms.uRoof = m.userData.roofs; } Object.assign(s.uniforms, HAZE); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind;varying float vK;varying vec3 vP;varying vec3 vPN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vPN=normal;vK=kind;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      ${HAZE_GLSL}varying float vK;varying vec3 vP;varying vec3 vPN;float ph(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float pn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ph(i),ph(i+vec2(1,0)),f.x),mix(ph(i+vec2(0,1)),ph(i+vec2(1,1)),f.x),f.y);}
      ${camoGLSL()}${bays ? '\nuniform vec4 uBay[6];uniform float uRoof[6];' : ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
${bays ? 'for(int i=0;i<6;i++){vec4 b=uBay[i];if(vP.x<b.x&&vP.x>b.y&&abs(vP.y-b.z)<b.w&&vP.z<uRoof[i])discard;}' : ''}
      if(vK>99.)diffuseColor.rgb=camo(diffuseColor.rgb,int(vK-99.5),vP);if(!gl_FrontFacing&&(vK>4.2&&vK<4.8||vK>99.&&abs(fract(vK)-.3)<.1))diffuseColor.rgb=vec3(.022,.026,.028);else if(vK<9.5||vK>99.){float px=max(fwidth(vP.x),fwidth(vP.y)),n=1.-smoothstep(.05,.22,px);vec2 q=vP.xy/vec2(1.35,.95);q.x+=floor(q.y)*.37;float l=min(smoothstep(0.,.018+px*.6,.5-abs(fract(q.x)-.5)),smoothstep(0.,.025+px*.8,.5-abs(fract(q.y)-.5)));
      diffuseColor.rgb*=mix(1.,mix(.72,1.,l),n*.8)*(.9+.2*ph(floor(q)))*(.84+.32*pn(vP.xy*vec2(.35,1.6)));
      float soot=smoothstep(.45,.9,pn(vec2(vP.x*.25,vP.y*3.)))*smoothstep(1.,-5.,vP.x)*smoothstep(1.8,.2,abs(vP.y));diffuseColor.rgb*=1.-.3*soot;}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(vK>9.5&&vK<99.){roughnessFactor=.12;}')
      .replace('#include <opaque_fragment>', 'if(vK>9.5&&vK<99.)diffuseColor.a=.5;\n#include <opaque_fragment>\n' + HAZE_MIX);
  }; return m;
}
/** Height of the body axis above the deck for aircraft that bring their own wheels. */
export const stance = (id: string) => CRAFTS[id]?.gear?.h ?? (JETS[id] ?? HEAVY[id])?.gear?.h;
/** Where jet exhaust leaves an aircraft, in its own axes (x to the nose, y to port, z from the body axis), with the radius of each opening. Flame and smoke start here and go aft (-x). Empty for propellers and rotors. */
export function nozzles(id: string): { x: number; y: number; z: number; r: number }[] {
  if (CRAFTS[id]) return craftPipes(CRAFTS[id]); const j = JETS[id] ?? HEAVY[id], l: { x: number; y: number; z: number; r: number }[] = [], put = (x: number, y: number, z: number, r: number) => { for (const s of y ? [1, -1] : [1]) l.push({ x, y: s * y, z, r }); }; if (!j) return l;
  for (const [, x, y, z, r] of j.noz ?? []) put(x, y, z, r * 0.78); for (const q of j.pipes ?? []) put(...q); if (!l.length && !plane(id, 'flying').movers.some((m) => m.blades)) for (const p of j.pods ?? []) if (p.dark) { const e = p.st[p.st.length - 1]; put(e[0], e[5] ?? 0, (e[2] + e[3]) / 2, Math.max(0.15, (e[2] - e[3]) / 2)); } return l;
}
/** True for aircraft that light an afterburner on take-off. */
export const afterburner = (id: string) => (CRAFTS[id] ? lit(CRAFTS[id]) : !!(JETS[id] ?? HEAVY[id])?.burner);
/** The craft with each missile under its wings named, so that the right one is drawn. */
const armed = (id: string): Craft => { const c = CRAFTS[id]; if (!c.stores?.length) return c; const own = (PLANES[id]?.loads ?? []).flatMap((l) => l.stores.map((q) => q.w)); return { ...c, stores: c.stores.map((s): Hung => [s[0], s[1], s[2], s[3], s[4], s[5], s[6] ?? hungAs(s[3], s[4], own)]) }; };
const cache = new Map<string, Geo>();
/** Finds or makes a thing and keeps the last `n` used. */
function kept<T>(m: Map<string, T>, k: string, n: number, make: () => T): T { let v = m.get(k); if (v) m.delete(k); else v = make(); m.set(k, v); if (m.size > n) m.delete(m.keys().next().value!); return v; }
/** Builds a model in the markings of another navy. */
function dressed<T>(as: Badge | undefined, f: () => T, dull = false): T { DRESS.as = as ?? null; DRESS.used = []; DRESS.dull = dull; try { return f(); } finally { DRESS.as = null; DRESS.dull = false; } }
/** Stripes on the first fin, two thirds of the way up. */
function finFlash(c: Craft, l: Livery): Craft['flash'] {
  const f = c.fins?.[0]?.pts, col = l.flash; if (!f || !col || f.length < 2) return undefined; const z0 = f[0][0], z1 = f[f.length - 1][0], H = z1 - z0; if (H < 0.9) return undefined; const h = Math.min(0.62, H * 0.17), z = z0 + H * 0.6; let i = 0; while (i < f.length - 2 && f[i + 1][0] < z) i++; const k = (z - f[i][0]) / (f[i + 1][0] - f[i][0] || 1), a = f[i][1] + (f[i + 1][1] - f[i][1]) * k, b = f[i][2] + (f[i + 1][2] - f[i][2]) * k, wide = Math.min(h * 1.45, (b - a) * 0.5), x = a + (b - a) * 0.56 - wide / 2, n = col.length;
  return col.map((q, j) => (l.flat ? [x, x + wide, z + h / 2 - ((j + 1) * h) / n, z + h / 2 - (j * h) / n, q] : [x + (wide * j) / n, x + (wide * (j + 1)) / n, z - h / 2, z + h / 2, q]));
}
/** Patches laid over everything in the top colour, for models that are not built from a table. */
function patched(g: Geo, l: Livery): Geo {
  const p = l.paint; if (!p?.camo) return g; const k = camoKind(p.top, p.camo), q = hex(p.top), whole = g; for (const g of [whole, ...whole.movers.filter((m) => m.wing).map((m) => m.g)]) for (let i = 0; i < g.k.length; i++) { if (g.k[i] !== K.CANVAS && g.k[i] !== K.STEEL) continue; const m = g.c[i * 3 + 1] / Math.max(1e-4, q[1]); if (m > 0.4 && m < 1.45 && Math.abs(g.c[i * 3] - q[0] * m) + Math.abs(g.c[i * 3 + 2] - q[2] * m) < 0.005) g.k[i] = k; } return g;
}
/** Where a marking fits on the side of an aircraft that has none: a little behind the middle. */
function boom(c: Craft): Craft['side'] { const b = c.body, x = b[0][0] + (b[b.length - 1][0] - b[0][0]) * 0.62; let i = 0; while (i < b.length - 2 && b[i + 1][0] < x) i++; const k = (x - b[i][0]) / (b[i + 1][0] - b[i][0]), t = b[i][2] + (b[i + 1][2] - b[i][2]) * k, d = b[i][3] + (b[i + 1][3] - b[i][3]) * k; return [x, (t + d) / 2, Math.min(0.4, (t - d) * 0.34)]; }
/** An aircraft as another country paints it. */
function abroad(id: string, l: Livery, state: 'parked' | 'folded' | 'run' | 'flying'): Geo {
  const p = l.paint; if (CRAFTS[id]) { const a = armed(id); return craft({ ...a, mark: l.badge, markSide: l.badge, markLow: l.badge, paint: coated(a.paint, l), flash: finFlash(a, l), text: undefined, side: a.side ?? (a.badge ? undefined : boom(a)) }, state); }
  const j = JETS[id] ?? HEAVY[id]; if (j) return patched(jet({ ...(p ? { ...j, top: p.top, low: p.low } : j), fins: j.fins.map((f) => ({ ...f, col: undefined, band: undefined })) }, state), l); if (HELOS[id]) return patched(helo(p ? { ...HELOS[id], col: p.top, low: p.low } : HELOS[id], state), l); return patched(propPlane(p ? { ...PROPS[id], top: p.top, mid: p.mid ?? p.top, low: p.low } : PROPS[id], state), l);
}
/** id: the type, or `type@marking` for one in the markings of another navy (see wearing). state: parked on deck, folded for stowage, running up on deck, or flying with the wheels up. */
export function plane(skin: string, state: 'parked' | 'folded' | 'run' | 'flying'): Geo {
  return kept(cache, skin + state, 80, () => gunned(skin, state, build(skin, state)));
}
/** Adds the guns from the table; set by planefit.ts, which needs the finished shape to find where the barrels end. */
export const BARRELS: { add?: (g: Geo, id: string) => void; /** paints the code of an air wing, see tailcode.ts */ tail?: (g: Geo, code: string, k: number) => void } = {};
/** The plain shape in flight, without the guns of the table and without touching what is kept. */
export const shapeOf = (id: string): Geo => { const o = RACK.on; RACK.on = false; try { return build(id, 'flying'); } finally { RACK.on = o; } };
/** On its wheels with the tail down an aircraft is tilted, and only what its own drawing has can be shown. */
const tilted = (id: string) => !!(PROPS[id]?.tailwheel || CRAFTS[id]?.gear?.tail);
function gunned(skin: string, state: string, g: Geo): Geo { const id = skin.split('@')[0]; if (FITS[id]?.guns && (state === 'flying' || !tilted(id))) BARRELS.add?.(g, id); return g; }
function build(skin: string, state: 'parked' | 'folded' | 'run' | 'flying'): Geo {
  let g: Geo; { const [id, mark] = skin.split('@') as [string, Badge | undefined], tail = mark?.startsWith('#') ? mark : '', as = tail ? undefined : mark, l = as ? liveryOf(id, as) : undefined; DRESS.tail = !!tail; try { g = l ? dressed(l.badge, () => abroad(id, l, state), l.dull) : dressed(as, () => CRAFTS[id] ? craft(as ? { ...armed(id), mark: as, markSide: as, markLow: as, flash: undefined, text: undefined } : armed(id), state) : JETS[id] || HEAVY[id] ? jet(JETS[id] ?? HEAVY[id], state) : HELOS[id] ? helo(HELOS[id], state) : propPlane(PROPS[id], state)); } finally { DRESS.tail = false; } if (tail && !(PROPS[id]?.tailwheel && state !== 'flying')) BARRELS.tail?.(g, tail.slice(1, 3), +tail.slice(3)); } return g;
}
/** Flying with the wheels down; null for one whose wheels never move. */
export function wheelsDown(skin: string): Geo | null { const up = bare(skin, 'flying').g; LEVEL.on = true; let g: Geo; try { stripped.delete(skin + 'run'); g = bare(skin, 'run').g; } finally { LEVEL.on = false; stripped.delete(skin + 'run'); } const low = (q: Geo) => { let z = 9; for (let i = 2; i < q.p.length; i += 3) z = Math.min(z, q.p[i]); return z; }; return low(g) < low(up) - 0.25 ? g : null; }
const stripped = new Map<string, { g: Geo; pegs: Peg[] }>();
/** The aircraft without its weapons, and the places where they hang. */
export function bare(skin: string, state: 'parked' | 'folded' | 'run' | 'flying'): { g: Geo; pegs: Peg[] } {
  return kept(stripped, skin + state, 40, () => { const id = skin.split('@')[0], own = (PLANES[id]?.loads ?? []).flatMap((l) => l.stores.map((q) => q.w)); RACK.on = true; RACK.tanks = !!FITS[id]?.tanks; RACK.pegs = []; RACK.own = [...new Set(own)].map((w) => { const g = roundsOf(w)[0]?.model; if (!g) return [2, 0.15]; let a = 1e9, z = -1e9, r = 0; for (let i = 0; i < g.p.length; i += 3) { a = Math.min(a, g.p[i]); z = Math.max(z, g.p[i]); } const w0 = WEAPONS[w], b0 = BOMBS[w]; r = b0 ? b0.cal / 2000 : w0?.kind === 'msl' ? w0.dia / 2 : 0.225; return [z - a, r]; });
  try { return { g: gunned(skin, state, build(skin, state)), pegs: RACK.pegs }; } finally { RACK.on = false; } });
}
/** A missile in flight, nose forward, centred on the middle of the whole thing with its booster. The Ohka is an aircraft. */
export const missileModel = (id: string, stage: Stage = 'whole'): Geo => missileGeo(id, stage);
FLOWN.mxy7 = () => plane('ohka', 'flying');
