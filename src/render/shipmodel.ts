import { numbered } from './repaint.ts';
import { RigLayer, scrapRigs } from './riglayer.ts';
import type { Rigging } from '../sim/rigging.ts';
import { vent } from '../sim/fires.ts';
import type { Ship } from '../sim/world.ts';
import * as THREE from 'three';
import { HAZE, HAZE_GLSL, HAZE_MIX } from './haze.ts';
import { HatchLayer } from './hatchlayer.ts';
import { buildHull } from './hulls.ts';
import type { HullModel } from './hulls.ts';
import { ajar, mountModel, risen } from './mounts.ts';
import { coarse, farBarrel } from './coarse.ts';
import type { Door, MountModel } from './mounts.ts';
import { Flags } from './flagcloth.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { DEG, wrap } from '../sim/math.ts';
import { SHIPS, hullAt } from '../sim/ships.ts';
import { PLANS, isCase } from '../sim/shipplan.ts';
import { hullNo } from '../sim/listing.ts';
import type { ShipClass } from '../sim/ships.ts';
import { specOf } from '../sim/deck.ts';
import { GEAR } from '../sim/floatgear.ts';
import { FloatLayer } from './floatlayer.ts';
import type { Spin } from './yard.ts';
import { blindOf, clearOf, share, speedOf, usesOf } from './directors.ts';
import type { Aim, Tracker } from './directors.ts';
import { DeckLayer } from './decklayer.ts';
import { WellLayer } from './landinglayer.ts';
import { AMPH, newLanding } from '../sim/landing.ts';
import { holdElev } from '../sim/elevation.ts';

const NOISE = /* glsl */ `
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.1)*.27+vn(p*4.1+3.7)*.15+vn(p*8.3)*.08;}`;

export interface ShipUniforms { uAO: { value: THREE.Texture | null }; uAORect: { value: THREE.Vector4 }; uWater: { value: THREE.Color }; uWaterFx: { value: number }; uLit: { value: number }; uWet: { value: number }; uChar: { value: number }; /** scorched places: x, y, radius, how black */ uBurn: { value: THREE.Vector4[] }; uBurns: { value: number }; uSnow: { value: number }; /** water run in over the bow: x of its front, height of the deck at the stem, how much, and its clock */ uWash: { value: THREE.Vector4 }; /** x of its after end nearer the bow, rise of the deck for each metre aft, x of the stem, and how deep it is */ uWashB: { value: THREE.Vector4 }; /** 1 while she floats: nothing above her own waterline is ever drawn as under water */ uDry: { value: number }; /** boxes cut out of the ship while a lift is down or a hangar door is up */ uCutA: { value: THREE.Vector3[] }; uCutB: { value: THREE.Vector3[] }; uCuts: { value: number } }
/** Blackens the plating and planking where fires burn or have burned. Those below decks show at the opening they vent through. */
export function scorched(u: ShipUniforms, s: Ship) { const l = s.scorch, n = Math.min(l.length, 16); u.uBurns.value = n; let area = 0; for (let i = 0; i < n; i++) { const b = l[i], [x, y] = b.open ? [b.x, b.y] : vent(s, b.x, b.y); u.uBurn.value[i].set(x, y, b.open ? b.r * 1.5 : b.r * 1.2, b.open ? 1 : 0.9); area += b.r * b.r * 4; } /* a ship that has burned from end to end is black all over, not only in patches */ u.uChar.value = Math.max(0, Math.min(1.05, (1.5 * area) / (s.cls.L * s.cls.B) - 0.25)) * (n ? 1 : 0); }

/** Boxes that can be cut out of one ship at a time. */
export const CUTS = 12;
/** Standard PBR lighting plus planking, plating, weathering, baked AO and the look of anything under water. */
/** Four colours in wavy patches: green, brown, and thin strokes of sand and black along the borders between them. */
const FOUR = `vec3 merdc(vec3 p,float s){vec2 u=vec2(p.x+p.z*.35,p.y*.9+p.z*.75+(p.y>0.?.0:.3))+s*vec2(17.3,9.1);u.x*=.8;float a=vn(u*.95+vec2(vn(u*2.)*.6))*.75+vn(u*2.+5.)*.25,w=fwidth(a)+.006,b=vn(u*1.1+31.),v=fwidth(b)+.006;
  vec3 c=mix(vec3(.058,.082,.038),vec3(.105,.066,.042),smoothstep(.5-w,.5+w,a));float d=abs(a-.5);c=mix(c,vec3(.37,.30,.19),smoothstep(.045+w,.045-w,d)*smoothstep(.55-v,.55+v,b));return mix(c,vec3(.013),smoothstep(.05+w,.05-w,abs(a-.44))*smoothstep(.42+v,.42-v,b));}`;
export function shipMaterial(u: ShipUniforms) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.05, transparent: true, side: THREE.DoubleSide, /* else every ship is drawn twice, by two programs */ forceSinglePass: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, HAZE);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float kind;varying float vK;varying vec3 vL;varying vec3 vLN;varying float vWZ;varying vec3 vO,vON;uniform float uDry;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvK=kind;vO=position;vON=normal;vec4 lp=vec4(position,1.);vec3 ln=normal;\n#ifdef USE_INSTANCING\nlp=instanceMatrix*lp;ln=mat3(instanceMatrix)*ln;\n#endif\nvL=lp.xyz;vLN=ln;vWZ=(modelMatrix*lp).z;if(uDry>.5&&lp.z>0.)vWZ=max(vWZ,.01);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${HAZE_GLSL}uniform sampler2D uAO;uniform vec4 uAORect;uniform vec3 uWater;uniform float uWaterFx,uLit,uWet,uChar,uSnow;uniform vec4 uWash,uWashB;uniform vec4 uBurn[16];uniform int uBurns;uniform vec3 uCutA[12],uCutB[12];uniform int uCuts;varying float vK;varying vec3 vL;varying vec3 vLN;varying float vWZ;varying vec3 vO,vON;${NOISE}${FOUR}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      for(int i=0;i<12;i++){if(i>=uCuts)break;if(all(greaterThan(vL,uCutA[i]))&&all(lessThan(vL,uCutB[i])))discard;}
      int k=int(vK+.5);float px=max(fwidth(vL.x),fwidth(vL.y));
      if(k>10&&k<14){vec3 an=abs(vON);vec2 q=an.x>max(an.y,an.z)?vO.yz:an.y>an.z?vO.xz:vO.xy;float cs=k==13?.1:k==12?.17:.24;vec2 f=fract(q/cs);float w=max(fwidth(q.x),fwidth(q.y))/cs;if(w>.5?mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5:k==12?f.y>.5&&fract(q.x/.9)>.07:f.x>.3&&f.y>.3)discard;}vec3 c=k>=20?merdc(vO,float(k-20))*clamp(diffuseColor.g/.092,.3,1.3):diffuseColor.rgb;float up=smoothstep(.5,.9,vLN.z);
      float big=fbm(vL.xy*.09+vL.z*.31),fine=fbm(vL.xy*.9+vL.z);
      if(k==1||k==7||k==9){vec2 pq=k==9?vL.yx:vL.xy;float w=k==7?.13:.17;float r=pq.y/w,id=floor(r),L=7.3,s=pq.x/L+h1(id)*7.,sid=floor(s);
        float near=1.-smoothstep(.05,.22,px);
        float tone=mix(1.,.86+.3*h2(vec2(id,sid)),near);float seam=smoothstep(.0,.09+px*3.,abs(fract(r)-.5)*-1.+.5);
        float butt=smoothstep(0.,.006+px*.3,abs(fract(s)-.5)*-1.+.5);
        c*=tone*mix(1.,mix(k==7?.15:.5,1.,seam),near)*mix(1.,mix(.55,1.,butt),near);
        float strip=h2(vec2(floor(pq.y/1.1),floor(pq.x/21.)));c*=.94+.12*strip;
        c*=.82+.36*big;c=mix(c,vec3(dot(c,vec3(.33)))*1.08,.28*fine);}
      else if(k==6){float v=vL.z;c*=.86+.28*fbm(vec2(vL.x*.5,v*.12));float st=smoothstep(.55,.9,vn(vec2(vL.x*1.7,v*.25)))*smoothstep(5.,0.,v);c=mix(c,vec3(.2,.095,.05),st*.35);float pl=smoothstep(0.,.02+px,abs(fract(vL.x/7.5)-.5)*-1.+.5);c*=mix(.85,1.,pl);}
      else if(k==4){float g=mix(step(.35,fract(vL.x*3.))*step(.35,fract(vL.y*3.)),.42,smoothstep(.05,.3,px));c*=.45+.75*g;}
      else if(k==0||k==5){vec2 q=vL.xy/vec2(4.8,2.2);float pl=min(smoothstep(0.,.012+px*.25,abs(fract(q.x)-.5)*-1.+.5),smoothstep(0.,.02+px*.5,abs(fract(q.y)-.5)*-1.+.5));
        c*=mix(1.,mix(.84,1.,pl),(1.-smoothstep(.1,.4,px))*up*(k==5?1.:.35));c*=.84+.32*big;c*=.93+.14*fine;
        float ru=smoothstep(.70,.88,fbm(vL.xy*.55+13.+vL.z))*up;c=mix(c,vec3(.23,.12,.07),ru*(k==5?.16:.12));}
      else if(k==3){c*=.85+.3*fbm(vL.xy*2.);}
      float ao=1.;
      #ifndef USE_INSTANCING
      ao=texture2D(uAO,(vL.xy-uAORect.xy)*uAORect.zw).r;c*=mix(1.,ao,.35+.65*up);
      #endif
      c*=1.-.35*uWet*up;float ch=smoothstep(1.-uChar*.75,1.25-uChar*.6,fbm(vL.xy*.12+3.)+.12*fine);ch*=step(.01,uChar);if(uBurns>0){float rag=fbm(vL.xy*.33+vL.z*.2)*.9+.25*fine;for(int i=0;i<16;i++){if(i>=uBurns)break;vec4 b=uBurn[i];ch=max(ch,smoothstep(1.25,.45,length((vL.xy-b.xy)*vec2(.8,1.))/b.z+rag-.5)*b.w*.93);}}c=mix(c,vec3(.025,.023,.022),ch);
      c=mix(c,vec3(.8,.84,.88),uSnow*up*smoothstep(.25,.6,big+fine*.4)*ao);
      if(uWash.z>.01&&vL.z>0.){float dz=vL.z-uWash.y-uWashB.y*(uWashB.z-vL.x),T=uWashB.w,nz=smoothstep(.25,.6,vLN.z/max(length(vLN),1e-4));vec2 g=vec2(vL.x*.24+uWash.w*1.7,vL.y*.75);float j=vn(g)*.55+vn(g*vec2(2.6,2.2)+vec2(uWash.w*.9,3.))*.45,X=vL.x+(j-.5)*9.-abs(vL.y)*.3;
        float on=smoothstep(uWash.x-1.5,uWash.x+3.,X)*smoothstep(-3.,8.,uWashB.x-vL.x+(j-.5)*14.)*uWash.z,front=1.-smoothstep(uWash.x+1.,uWash.x+9.,X);
        // Lying on the deck, breaking against what stands on it, and pouring off over the side.
        float lie=nz*smoothstep(-1.4,-.6,dz)*(1.-smoothstep(T*.6+.1,T+.5,dz)),beat=(1.-nz)*smoothstep(-.05,.1,dz)*(1.-smoothstep(T*.1,T*1.2+.5,dz+(j-.5)*2.4))*(.25+.75*front)*smoothstep(.30,.75,vn(vec2((vL.x+vL.y)*1.5,dz*.55+uWash.w*1.9))+.35*front),pour=(1.-nz)*smoothstep(.05,-.1,dz)*smoothstep(-5.,-.2,dz+(vn(vec2(vL.x*.9,3.))-.5)*3.)*smoothstep(.40,.95,vn(vec2(vL.x*1.3,vL.z*.30+uWash.w*2.4))*.6+vn(vec2(vL.x*4.,vL.z*.8+uWash.w*4.5))*.4+.1);
        float f=clamp(front*.9+smoothstep(.50,.80,j)+beat*.6+pour,0.,1.);c=mix(c,mix(vec3(.07,.19,.20),vec3(.80,.86,.87),f),clamp(on*(lie*mix(mix(.25,.75,min(1.,T/1.4)),.95,f)+beat*.85+pour*.7),0.,.96));}
      diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.28,uWet*up);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uLit*vec3(1.,.97,.88);`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>\nif(uWaterFx>.5&&vWZ<0.){float d=-vWZ,sk=.17;if(!isOrthographic){d/=max(.05,abs((vec4(normalize(vViewPosition),0.)*viewMatrix).z));sk=.5;}gl_FragColor.rgb=mix(uWater,gl_FragColor.rgb*vec3(.55,.85,.9),exp(-d*.42));gl_FragColor.a=exp(-d*sk);}${HAZE_MIX}`);
  };
  return m;
}

/** Uniforms for a part shown on its own, away from any ship. */
export function loneUniforms(): ShipUniforms {
  const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; const v = () => Array.from({ length: CUTS }, () => new THREE.Vector3());
  return { uAO: { value: t }, uAORect: { value: new THREE.Vector4(0, 0, 1, 1) }, uWater: { value: new THREE.Color(0x0a2230) }, uWaterFx: { value: 0 }, uLit: { value: 0 }, uWet: { value: 0 }, uChar: { value: 0 }, uBurn: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, 1, 0)) }, uBurns: { value: 0 }, uSnow: { value: 0 }, uWash: { value: new THREE.Vector4() }, uWashB: { value: new THREE.Vector4() }, uDry: { value: 1 }, uCutA: { value: v() }, uCutB: { value: v() }, uCuts: { value: 0 } };
}

const aoWidth = (c: ShipClass) => Math.max(c.B, (c.deckBeam ?? 0) * 2) + 6;
/** Render a top-down height map of the static ship and turn it into ambient occlusion. */
function bakeAO(r: THREE.WebGLRenderer, geo: THREE.BufferGeometry, c: ShipClass) {
  const W = Math.min(2048, r.capabilities.maxTextureSize), wx = c.L + 6, wy = aoWidth(c), H = Math.max(64, Math.round((W * wy) / wx));
  const rt = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const out = new THREE.WebGLRenderTarget(W, H, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  const cam = new THREE.OrthographicCamera(-wx / 2, wx / 2, wy / 2, -wy / 2, 0, 120); cam.position.z = 80;
  const hm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float z;void main(){z=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float z;void main(){float h=clamp((z+15.)/75.,0.,.9999)*255.;gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.);}' });
  const sc = new THREE.Scene(); sc.add(new THREE.Mesh(geo, hm));
  const ao = new THREE.ShaderMaterial({
    uniforms: { t: { value: rt.texture }, px: { value: new THREE.Vector2(1 / wx, 1 / wy) } }, depthTest: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D t;uniform vec2 px;varying vec2 v;float H(vec2 u){vec4 c=texture2D(t,u);return c.a<.5?-15.:(floor(c.r*255.+.5)+c.g)/255.*75.-15.;}
    void main(){float h=H(v),o=0.;for(int i=0;i<20;i++){float a=float(i)*.31416+fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)*.3;vec2 d=vec2(cos(a),sin(a));float m=0.;
      for(int j=1;j<=9;j++){float r=.16*pow(1.55,float(j));float e=H(v+d*r*px)-h;m=max(m,e/sqrt(e*e+r*r)*(1.-r/11.));}o+=m;}
      gl_FragColor=vec4(vec3(pow(clamp(1.-o/20.*.95,0.,1.),1.15)),1.);}`,
  });
  const quad = new THREE.Scene(); quad.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ao));
  const old = r.getRenderTarget(), cc = new THREE.Color(), ca = r.getClearAlpha(), sh = r.shadowMap.enabled; r.getClearColor(cc); r.shadowMap.enabled = false;
  r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(sc, cam); r.setRenderTarget(out); r.render(quad, cam);
  r.setRenderTarget(old); r.setClearColor(cc, ca); r.shadowMap.enabled = sh;
  rt.dispose(); hm.dispose(); ao.dispose(); for (const s of [sc, quad]) s.traverse((o) => { const g = (o as THREE.Mesh).geometry; if (g && g !== geo) g.dispose(); });
  return { out, tex: out.texture, rect: new THREE.Vector4(-wx / 2, -wy / 2, 1 / wx, 1 / wy) };
}

interface ClassAssets { hull: HullModel; geo: THREE.BufferGeometry; ao: { out: THREE.WebGLRenderTarget; tex: THREE.Texture; rect: THREE.Vector4 }; /** ships drawn with it now */ use: number; skirt: THREE.BufferGeometry; tris: number; spins: { s: Spin; geo: THREE.BufferGeometry; tip?: THREE.BufferGeometry }[]; /** what each director cannot see past, worked out when first needed */ blind?: Map<Spin, boolean[]> }
const assets = new Map<string, ClassAssets>();
const mountGeo = new Map<MountModel, MountGeo>();
/** Hulls and mounts that nothing shows any more are kept for a quick return, but only the last few: a big ship takes tens of megabytes, and an hour in the encyclopedia would fill the memory. */
const KEEP = 6, KEEP_MOUNTS = 90;
function tidy() {
  let idle = [...assets.values()].filter((a) => !a.use).length; for (const [id, a] of assets) { if (idle <= KEEP) break; if (a.use) continue; idle--; assets.delete(id); a.geo.dispose(); a.skirt.dispose(); a.ao.out.dispose(); for (const q of a.spins) { q.geo.dispose(); q.tip?.dispose(); } scrapRigs(a.hull.rigs); }
  let spare = [...mountGeo.values()].filter((g) => !g.use).length; for (const [m, g] of mountGeo) { if (spare <= KEEP_MOUNTS) break; if (g.use) continue; spare--; mountGeo.delete(m); for (const q of [g, g.far, g.mid]) { q?.base.dispose(); q?.barrel?.dispose(); } g.lid?.dispose(); for (const d of m.doors ?? []) { doorGeo.get(d)?.dispose(); doorGeo.delete(d); } }
}
/** How many hulls and mounts are held, for the tests. */
export const held = () => ({ hulls: assets.size, mounts: mountGeo.size });

/** Strip of foam geometry hugging the waterline; `s` runs 0 at the hull to 1 outboard. */
function skirtGeo(c: ShipClass) {
  const p: number[] = [], s: number[] = [], ix: number[] = [], N = 60;
  for (const side of [1, -1]) for (let i = 0; i <= N; i++) { const x = (i / N - 0.5) * c.L * 0.998, h = hullAt(c, x, true).hb; for (const o of [0, 1]) { p.push(x, side * Math.max(0, h - 0.35), side); s.push(o, i / N); } if (i < N) { const b = (side > 0 ? 0 : (N + 1) * 2) + i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(s, 2)); g.setIndex(ix); return g;
}

/** The number the class's own ship wears. */
const ownNo = (c: ShipClass) => { const n = PLANS[c.id]?.num; return hullNo(c) ?? (typeof n === 'string' ? n : n?.[0]) ?? PLANS[c.id]?.fd?.num ?? ''; };
export function classAssets(r: THREE.WebGLRenderer, c: ShipClass) {
  const key = c.no === undefined ? c.id : `${c.id}#${c.no}`; let a = assets.get(key);
  if (!a) { const hull = numbered(ownNo(c), c.no, () => buildHull(SHIPS[c.id] ?? c)), geo = hull.geo.build(); a = { hull, geo, ao: bakeAO(r, geo, c), use: 0, skirt: skirtGeo(c), spins: hull.spins.filter((s) => s.g.p.length).map((s) => ({ s, geo: (s.tip?.body ?? s.g).build(), tip: s.tip?.head.build() })), tris: hull.geo.p.length / 9 }; }
  else assets.delete(key); assets.set(key, a); /* the last one asked for stands last */
  return a;
}
export const allClasses = () => Object.values(SHIPS);

interface MountGeo { use: number; base: THREE.BufferGeometry; barrel: THREE.BufferGeometry | null; lid: THREE.BufferGeometry | null; /** simpler forms, made when first seen from afar; `mid` for light guns once their finest parts are under a pixel */ far?: { base: THREE.BufferGeometry; barrel: THREE.BufferGeometry | null }; mid?: { base: THREE.BufferGeometry; barrel: THREE.BufferGeometry | null } }
const doorGeo = new WeakMap<Door, THREE.BufferGeometry>();
interface MountGroup { base: THREE.InstancedMesh; barrel: THREE.InstancedMesh | null; lids: THREE.InstancedMesh | null; /** doors over a gun at rest */ doors: THREE.InstancedMesh[]; model: MountModel; idx: number[]; size: number; geo: MountGeo; far: 0 | 1 | 2; /** how far each lid stands open */ ajar?: Float32Array }

/** Vertical cells, deck boxes and fixed tubes are part of the ship. Only trainable mounts turn. */
const NONE = new THREE.Matrix4().makeScale(0, 0, 0);
export const fixedMount = (w: string) => { const q = WEAPONS[w]; return q.kind !== 'gun' && !q.train; };

/** Index of the turret a light mount or its tub stands on, or -1. */
export const riding = (c: ShipClass, i: number) => { const m = c.mounts[i], s = WEAPONS[m.w].size; return m.z < 0 || s > 3 ? -1 : c.mounts.findIndex((q) => WEAPONS[q.w].kind === 'gun' && WEAPONS[q.w].size > 4 && q.z > 0 && m.z > q.z + 2 && m.z < q.z + 6 && Math.hypot(q.x - m.x, q.y - m.y) < WEAPONS[q.w].size * 0.9); };

/** Everything drawn for one ship. Mounts of a type share two instanced meshes. */
export class ShipModel {
  /** masts and sails */ rig: RigLayer | null = null;
  root = new THREE.Group(); body = new THREE.Group(); c: ShipClass; u: ShipUniforms; mat: THREE.MeshStandardMaterial; groups: MountGroup[] = []; hull: THREE.Mesh; assets: ClassAssets; deck: DeckLayer | null = null; spins: { s: Spin; im: THREE.InstancedMesh; a: number; /** boom stretched to this many times its length */ k: number; /** part that tips up, its angle, and how long it has had nothing to look at */ tip?: THREE.InstancedMesh; e: number; idle: number; tr?: Tracker; /** set it stands on and turns with */ lead?: number }[] = []; /** turn every director this way instead: bearing from the bow, clockwise, and elevation, rad */ point: { brg: number; elev: number } | null = null; floats: FloatLayer | null = null; /** landing craft dock and davits */ well: WellLayer | null = null; hatches: HatchLayer | null = null; flags: Flags;
  private carry: number[]; private o = new THREE.Object3D(); private q = new THREE.Object3D(); private m = new THREE.Matrix4();
  constructor(r: THREE.WebGLRenderer, c: ShipClass) {
    this.c = c; const a = (this.assets = classAssets(r, c)); a.use++;
    this.u = { uAO: { value: a.ao.tex }, uAORect: { value: a.ao.rect }, uWater: { value: new THREE.Color(0x0a2230) }, uWaterFx: { value: 1 }, uLit: { value: 0 }, uWet: { value: 0 }, uChar: { value: 0 }, uBurn: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, 1, 0)) }, uBurns: { value: 0 }, uSnow: { value: 0 }, uWash: { value: new THREE.Vector4() }, uWashB: { value: new THREE.Vector4() }, uDry: { value: 1 }, uCutA: { value: Array.from({ length: CUTS }, () => new THREE.Vector3()) }, uCutB: { value: Array.from({ length: CUTS }, () => new THREE.Vector3()) }, uCuts: { value: 0 } };
    this.mat = shipMaterial(this.u); this.hull = new THREE.Mesh(a.geo, this.mat); this.hull.castShadow = this.hull.receiveShadow = true; this.body.add(this.hull); this.root.add(this.body); this.flags = new Flags(a.hull.flags, c.year); this.body.add(this.flags.root); this.flags.blow(0, -5, 1);
    this.carry = c.mounts.map((m, i) => riding(c, i)); this.o.rotation.order = 'ZYX'; this.q.rotation.order = 'ZYX';
    const by = new Map<string, number[]>(); c.mounts.forEach((m, i) => { if (m.z > 0) by.set(m.w, [...(by.get(m.w) ?? []), i]); });
    for (const [w, idx] of by) {
      const model = mountModel(w, a.hull.side && isCase(w) ? a.hull.side : a.hull.paint); let g = mountGeo.get(model); if (g) mountGeo.delete(model); else g = { use: 0, base: model.base.build(), barrel: model.barrel?.build() ?? null, lid: model.lid?.build() ?? null }; mountGeo.set(model, g); g.use++;
      const mk = (geo: THREE.BufferGeometry, n: number) => { const im = new THREE.InstancedMesh(geo, this.mat, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; this.body.add(im); return im; };
      const sz = WEAPONS[w].size;
      this.groups.push({ base: mk(g.base, idx.length), barrel: g.barrel ? mk(g.barrel, idx.length * model.ys.length) : null, lids: g.lid ? mk(g.lid, idx.length * model.cells!.length) : null, doors: (model.doors ?? []).map((d) => { let b = doorGeo.get(d); if (!b) doorGeo.set(d, (b = d.g.build())); return mk(b, idx.length); }), model, idx, geo: g, far: 0, size: sz < 0.9 ? 1 : sz < 2.1 && WEAPONS[w].kind !== 'torp' ? 2 : 4 });
    }
    for (const { s, geo, tip } of a.spins) { const top = tip ? new THREE.InstancedMesh(tip, this.mat, 1) : undefined; if (top) { top.castShadow = top.receiveShadow = true; top.frustumCulled = false; this.body.add(top); } const im = new THREE.InstancedMesh(geo, this.mat, 1); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; this.body.add(im); this.spins.push({ s, im, a: s.kind === 'search' ? (s.x * 7.3) % 6.28 : s.rest - s.face, k: 1, tip: top, e: 0, idle: 99, tr: s.kind === 'track' && (!s.gear || usesOf(s.gear).length) ? { s } : undefined }); }
    this.spins.forEach((q, i) => { if (q.s.kind !== 'track') return; const j = this.spins.findIndex((o) => o !== q && o.s.kind === 'track' && o.s.z < q.s.z - 0.2 && o.s.z > q.s.z - 9 && Math.hypot(o.s.x - q.s.x, o.s.y - q.s.y) < 0.35 && usesOf(o.s.gear ?? '').length); if (j >= 0 && j !== i) { q.lead = j; q.tr = undefined; } }); this.turn(0, false, [], 0.1);
    if (a.hull.rigs.length) { this.rig = new RigLayer(a.hull.rigs, this.mat); this.body.add(this.rig.root); }
    if (specOf(c.id) && c.air) { this.deck = new DeckLayer(c, this.u, a.hull.geo); this.body.add(this.deck.root); }
    if (GEAR[c.id]) { this.floats = new FloatLayer(this); this.body.add(this.floats.root); }
    if (AMPH[c.id]) { this.well = new WellLayer(c, this.u); this.body.add(this.well.root); this.well.pose(newLanding(c.id)!); }
    if (HatchLayer.fits(c)) { this.hatches = new HatchLayer(c, a.geo, this.mat, a.hull.geo.c.slice(0, 3) as [number, number, number]); this.body.add(this.hatches.root); }
    this.pose(c.mounts.map((m) => ({ brg: (m.stow ?? m.face) * DEG, elev: 0, recoil: 0, hp: 1 })), 0.1);
  }
  /** Search aerials go round while the radars are up; directors share out `aims` and go back to rest when there is nothing left to look at. */
  turn(dt: number, up: boolean, aims: Aim[], mpp: number, /** shaft speed, 1 for full ahead */ shaft = 1) {
    this.hatches?.turn(dt);
    const pt = this.point, ts = this.spins.filter((q) => q.tr), use = ts.length > 0 && (pt || aims.length > 0); if (use && !this.assets.blind) { const b = (this.assets.blind = new Map<Spin, boolean[]>()), p = this.assets.hull.geo.p; for (const q of ts) b.set(q.s, blindOf(q.s, p)); }
    if (use) for (const q of ts) q.tr!.blind = this.assets.blind!.get(q.s);
    const jobs = new Map<unknown, { brg: number; elev: number } | null>(); if (pt) for (const q of ts) jobs.set(q, { brg: clearOf(q.tr!.blind, pt.brg), elev: pt.elev }); else share(ts.map((q) => q.tr!), aims).forEach((a, i) => jobs.set(ts[i], a));
    for (const q of this.spins) {
      q.im.visible = mpp < (q.s.kind === 'prop' ? 0.4 : 1.8); if (q.s.stows && !this.floats?.crane) q.im.visible = false; if (q.tip) q.tip.visible = q.im.visible; if (!q.im.visible) continue;
      if (q.s.kind === 'prop') { q.a = (q.a + q.s.rate * shaft * dt) % 6.2832; this.o.position.set(q.s.x, q.s.y, q.s.z); this.o.rotation.set(q.a, 0, 0); this.o.updateMatrix(); q.im.setMatrixAt(0, this.o.matrix); q.im.instanceMatrix.needsUpdate = true; continue; }
      if (q.s.kind === 'ride') continue; if (q.s.kind === 'search') { if (up) q.a = (q.a - q.s.rate * dt) % 6.2832; }
      else if (q.s.kind === 'cat' || q.s.kind === 'crane' || q.s.kind === 'door') { /* worked by the floatplane crews */ } else {
        const L = q.lead !== undefined ? this.spins[q.lead] : q, j = jobs.get(L); q.idle = j ? 0 : q.idle + dt; if (j || q.idle > 8) { const v = speedOf(L.s.gear ?? '') * dt, d = wrap((j ? -j.brg : q.s.rest) - q.s.face - q.a), e = Math.max(-0.05, Math.min(q.s.tip?.up ?? 0, j?.elev ?? 0)) - q.e; q.a += Math.max(-v, Math.min(v, d)); q.e += Math.max(-v, Math.min(v, e)); }
        if (q.tip) { const t = q.s.tip!; this.o.position.set(q.s.x + Math.cos(q.a) * t.x, q.s.y + Math.sin(q.a) * t.x, q.s.z + t.z); this.o.rotation.set(0, -q.e, q.a); this.o.updateMatrix(); q.tip.setMatrixAt(0, this.o.matrix); q.tip.instanceMatrix.needsUpdate = true; }
      }
      this.o.position.set(q.s.x, q.s.y, q.s.z); this.o.rotation.set(0, 0, q.a); this.o.scale.x = q.k; this.o.updateMatrix(); this.o.scale.x = 1; q.im.setMatrixAt(0, this.o.matrix); q.im.instanceMatrix.needsUpdate = true;
    }
  }
  /** brg is clockwise from the bow, so it is negated for the counter-clockwise z rotation. */
  pose(ms: { brg: number; elev: number; recoil: number; hp: number; cell?: number; open?: number; ammo?: number; load?: number }[], mpp: number, /** metres to a pixel, which picks the full or the simple form of the mounts */ fine = mpp) {
    for (const q of this.spins) if (q.s.kind === 'ride') { this.o.position.set(q.s.x, q.s.y, q.s.z); this.o.rotation.set(0, 0, -(ms[q.s.on!].brg - this.c.mounts[q.s.on!].face * DEG)); this.o.updateMatrix(); q.im.setMatrixAt(0, this.o.matrix); q.im.instanceMatrix.needsUpdate = true; }
    if (this.hatches) { this.hatches.root.visible = mpp < 1; this.hatches.pose(ms, this.c); }
    for (const g of this.groups) {
      const show = g.size / mpp > 1.6; g.base.visible = show; if (g.barrel) g.barrel.visible = show; if (g.lids) g.lids.visible = show && mpp < 1; for (const q of g.doors) q.visible = show; if (!show) continue;
      const far = fine > (g.far === 2 ? 0.09 : 0.1) ? 2 : g.size < 4 && fine > (g.far ? 0.025 : 0.028) ? 1 : 0; if (far !== g.far) { g.far = far; const f = far === 1 ? (g.geo.mid ??= { base: coarse(g.model.base, 0.045).build(), barrel: g.model.barrel ? coarse(g.model.barrel, 0.045).build() : null }) : far ? (g.geo.far ??= { base: coarse(g.model.base).build(), barrel: g.model.barrel ? farBarrel(g.model.barrel, WEAPONS[this.c.mounts[g.idx[0]].w].kind === 'gun').build() : null }) : g.geo; g.base.geometry = f.base; if (g.barrel) g.barrel.geometry = f.barrel!; }
      const fix = fixedMount(this.c.mounts[g.idx[0]].w);
      g.idx.forEach((mi, i) => {
        const d = this.c.mounts[mi], s = ms[mi], o = this.o, q = this.q, brg = fix ? (d.stow ?? d.face) * DEG : s.brg;
        const up = g.model.down ? risen(s.elev, s.recoil, wrap(s.brg - (d.stow ?? d.face) * DEG)) : 1, el = g.model.down ? Math.max(holdElev(d.w, s.elev), 8) * up : g.model.round ? 0 : holdElev(d.w, s.elev), j = this.carry[mi]; if (j < 0) o.position.set(d.x, d.y, d.z); else { const e = this.c.mounts[j], t = -(ms[j].brg - e.face * DEG), X = d.x - e.x, Y = d.y - e.y; o.position.set(e.x + X * Math.cos(t) - Y * Math.sin(t), e.y + X * Math.sin(t) + Y * Math.cos(t), d.z); } o.rotation.set(s.hp <= 0 ? 0.06 : 0, s.hp <= 0 ? 0.05 : 0, -brg); if (d.w === 'kaiten' && s.ammo === 0) o.position.z = -500; o.updateMatrix(); g.base.setMatrixAt(i, o.matrix);
        if (g.barrel) g.model.ys.forEach((y, k) => { if (g.model.round && ((s.load ?? 0) > 0.5 || s.ammo === 0 || s.hp <= 0)) { g.barrel!.setMatrixAt(i * g.model.ys.length + k, NONE); return; } const rc = g.model.rigid ? 0 : s.recoil * Math.min(1.1, g.model.muzzle * 0.07); q.position.set(g.model.tx - rc * Math.cos(el * DEG), y, g.model.tz - (g.model.down ?? 0) * (1 - up)); q.rotation.set(0, s.hp <= 0 ? 0.12 : -el * DEG, 0); q.updateMatrix(); g.barrel!.setMatrixAt(i * g.model.ys.length + k, this.m.multiplyMatrices(o.matrix, q.matrix)); });
      });
      if (g.doors.length) {
const D = g.model.doors!; g.idx.forEach((mi, i) => { const d = this.c.mounts[mi], s = ms[mi], rest = (d.stow ?? d.face) * DEG, k = risen(s.elev, s.recoil, wrap(s.brg - rest)), o = this.o; for (const on of ['deck', 'house'] as const) { const sick = on === 'house' && s.hp <= 0; o.position.set(d.x, d.y, d.z); o.rotation.set(sick ? 0.06 : 0, sick ? 0.05 : 0, -(on === 'deck' ? rest : s.brg)); o.updateMatrix(); D.forEach((r, j) => { if (r.on !== on) return; this.q.position.set(r.x, r.y, r.z); this.q.rotation.set(r.turn * ajar(r, k), r.pitch, 0); this.q.updateMatrix(); g.doors[j].setMatrixAt(i, this.m.multiplyMatrices(o.matrix, this.q.matrix)); }); } }); for (const q of g.doors) q.instanceMatrix.needsUpdate = true;
      }
      if (g.lids && g.lids.visible) {
        const { cells, hinge, lidZ } = g.model, n = cells!.length;
        g.idx.forEach((mi, i) => { const d = this.c.mounts[mi], s = ms[mi], a = -(fix ? (d.stow ?? d.face) * DEG : s.brg), ca = Math.cos(a), sa = Math.sin(a); const now = (g.ajar ??= new Float32Array(g.idx.length * n)); for (let k = 0; k < n; k++) { const to = (s.cell ?? -1) % n === k && s.cell! >= 0 ? s.open ?? Math.min(1, s.recoil * 3) : 0, open = (now[i * n + k] = Math.max(to, now[i * n + k] - 0.03)); const X = cells![k][0] + hinge!, Y = cells![k][1]; this.q.position.set(d.x + X * ca - Y * sa, d.y + X * sa + Y * ca, d.z + (lidZ ?? 0.03)); this.q.rotation.set(0, open * 1.75, a); this.q.updateMatrix(); g.lids!.setMatrixAt(i * n + k, this.q.matrix); } });
        g.lids.instanceMatrix.needsUpdate = true;
      }
      g.base.instanceMatrix.needsUpdate = true; if (g.barrel) g.barrel.instanceMatrix.needsUpdate = true;
    }
  }
  /** Sets masts and sails as they are, and takes down the flags that went with a mast. */
  sail(r: Rigging, dt: number, wind: number) { if (!this.rig) return; this.rig.pose(r, dt, wind); for (const f of this.flags.root.children) f.visible = !this.rig.lost(r, f.position.x, f.position.z); }
  dispose() { this.mat.dispose(); this.rig?.dispose(); this.flags.dispose(); this.deck?.dispose(); this.floats?.dispose(); this.well?.dispose(); this.hatches?.dispose(); for (const q of this.spins) { q.tip?.dispose(); q.im.dispose(); } for (const g of this.groups) { g.base.dispose(); g.barrel?.dispose(); g.lids?.dispose(); for (const q of g.doors) q.dispose(); g.geo.use--; } this.assets.use--; tidy(); }
}
