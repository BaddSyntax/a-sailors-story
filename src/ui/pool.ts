import * as THREE from 'three';
import { OVER } from '../render/sea.ts';
import type { Seaway } from '../sim/seaway.ts';

/** Drawing order: solid things 0, the sea 5, its foam 6, then see-through parts above the water, such as rotor discs, which leave no depth for the sea to stop at. */
const SEA = 5, FOAM = 6, AFTER = 8, BEFORE = 4;
/** Keep the sea off the see-through parts of a ship and her aircraft: they come after it, or before it with the eye below. */
export function above(root: THREE.Object3D, under: boolean) { root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m && !Array.isArray(m) && m.transparent && !m.depthWrite) o.renderOrder = under ? BEFORE : AFTER; }); }

const NOISE = `float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
/** Sky and sea at the edge of sight. `d` is the way one looks, `u` 1 with the eye under water. */
const FAR = `vec3 farOff(vec3 d,float u){vec3 a=d.z>0.?mix(vec3(.50,.61,.67),vec3(.13,.25,.36),pow(min(1.,d.z*2.2),.6)):mix(vec3(.40,.52,.58),vec3(.03,.12,.17),pow(min(1.,-d.z*5.),.5));
vec3 b=mix(vec3(.022,.17,.215),d.z>0.?vec3(.09,.36,.39):vec3(.008,.07,.11),smoothstep(0.,d.z>0.?.8:.3,abs(d.z)));return mix(a,b,u);}`;

/** Rollers in the ship's own frame: wave number forward and to port, phase, height. All zero in a calm. */
const SW = { sw: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()) }, rough: { value: 0 }, /** the deck of the ship lying in it: height and slopes forward and to port, and whether there is one; its height at four places from stern to stem; her length and half her beam */ dk: { value: new THREE.Vector4() }, dh: { value: new THREE.Vector4() }, db: { value: new THREE.Vector2(1, 1) } };
/** The sea banks up along a ship's side and never stands on her deck. */
const BANK = `uniform vec4 dk,dh;uniform vec2 db;float bank(vec2 p,float h){if(dk.w<.5)return h;float u=clamp(p.x/db.x,-.5,.5),q=(u+.5)*3.,z=q<1.?mix(dh.x,dh.y,q):q<2.?mix(dh.y,dh.z,q-1.):mix(dh.z,dh.w,q-2.);vec2 o=max(vec2(0.),abs(p)-vec2(db.x*.5,db.y*sqrt(max(0.,1.-pow(abs(u)*2.,3.)))+.6));return min(h,z+dk.x+dk.y*p.x+dk.z*p.y-.5+length(o)*.7);}`;
export const SWELL = BANK + `uniform vec4 sw[5];uniform float rough;float swell(vec2 p){float h=0.;if(rough>0.)for(int i=0;i<5;i++)h+=sw[i].w*cos(dot(sw[i].xy,p)+sw[i].z);return bank(p,h);}`;
/** The same on the sheet, whose outer rings are too coarse for the shorter trains. */
const SHEET = `float sheet(vec2 p){float h=0.,g=max(length(p)*.07,.01);if(rough>0.)for(int i=0;i<5;i++)h+=sw[i].w*cos(dot(sw[i].xy,p)+sw[i].z)*smoothstep(2.5,5.,6.283/max(length(sw[i].xy),1e-4)/g);return bank(p,h);}`;
/** Fine near the ship, where the rollers are seen, and coarse out to the horizon; radii in ship lengths over 70. */
function disc() {
  const r = [0]; for (let q = 0; r[r.length - 1] < 70; ) { q = r[r.length - 1]; r.push(Math.min(70, q < 0.6 ? q + 0.02 : q < 14 ? q * 1.07 : q * 1.4)); } const N = 160, p: number[] = [], ix: number[] = [];
  r.forEach((d, j) => { for (let i = 0; i < N; i++) { const a = (i / N) * 2 * Math.PI; p.push((Math.cos(a) * d) / 70, (Math.sin(a) * d) / 70, 0); if (j) { const k = (i + 1) % N, A = (j - 1) * N, B = j * N; ix.push(A + i, B + i, B + k, A + i, B + k, A + k); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g;
}
const DROPS = 3600, STEPS = 96, LEVELS = 40;

/** The sea round a ship on show: rippled and nearly opaque from above, a bright ceiling from below. */
export class Pool {
  m: THREE.Group; private sea: THREE.Mesh; private sky: THREE.Mesh; private foam: THREE.Mesh | null = null; private foamMat: THREE.ShaderMaterial;
  private drops: THREE.Points; private fly = new Float32Array(DROPS * 5); private next = 0;
  private u = { ...SW, /** force of the wind, how much it ruffles the water, and where it blows to, forward and to port */ force: { value: 0 }, rip: { value: 1 }, wd: { value: new THREE.Vector2(-1, 0) }, hs: { value: 1 }, /** the sea texture of the game: slopes, height and foam */ tex: { value: null as THREE.Texture | null }, t: { value: 0 }, run: { value: 0 }, plain: { value: 0 }, L: { value: 100 }, under: { value: 0 }, /** the surface across the eye, as a height on screen from -1 to 1: below it one looks through water */ line: { value: -9 }, clear: { value: 0 }, sun: { value: new THREE.Vector3(0.33, -0.58, 0.75) } };
  constructor() {
    const mat = new THREE.ShaderMaterial({ ...OVER, side: THREE.DoubleSide, uniforms: this.u,
      vertexShader: SWELL + SHEET + 'varying vec3 w;varying vec2 q;uniform float L,hs;void main(){w=vec3(position.xy*L*70.,0.);w.z=sheet(w.xy)*exp(-max(0.,length(w.xy)-L*8.)/(L*2.))*smoothstep(0.,hs*12.,distance(w.xy,cameraPosition.xy));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);q=gl_Position.yw;}',
      fragmentShader: `uniform sampler2D tex;varying vec3 w;varying vec2 q;uniform float t,run,L,clear,line,force,rip,hs,plain;uniform vec2 wd;uniform vec3 sun;${SWELL}${NOISE}${FAR}
      float H(vec2 p,float px){float s=sqrt(L/120.);p/=s;px/=s;float a=.0;a+=(n(p*.10+t*vec2(.05,.08))-.5)*3.*(1.-smoothstep(2.,8.,px));a+=(n(p*.34+t*vec2(.14,.2))-.5)*1.15*(1.-smoothstep(.7,3.,px));a+=(n(p*.95-t*vec2(.3,.16))-.5)*.44*(1.-smoothstep(.25,1.,px));a+=(n(p*2.6+t*vec2(.2,-.5))-.5)*.17*(1.-smoothstep(.1,.4,px));return a*s*.34;}
      vec4 T(vec2 u){return texture2D(tex,u);}
      void main(){vec2 p=w.xy+vec2(run,0.);float px=max(length(dFdx(p)),length(dFdy(p)))*.5,e=max(L/900.,px*.7),a=H(p,px);vec2 gs=vec2(0.);float rel=0.;if(rough>0.){for(int i=0;i<5;i++){float r=dot(sw[i].xy,w.xy)+sw[i].z;gs+=sw[i].xy*sw[i].w*sin(r)*smoothstep(3.,9.,6.283/max(length(sw[i].xy),1e-4)/px);rel+=sw[i].w*cos(r);}rel=clamp(rel/(hs*.5+.05),-1.4,1.4);}
        // Rough water: chop, foam and streaks from the same texture as in play, laid along the wind.
        vec2 b=vec2(dot(p,wd),dot(p,vec2(-wd.y,wd.x))),chop=vec2(0.);vec4 A=vec4(.5),B=A,C=A,D=A,Z=A;float gale=smoothstep(3.5,6.5,force);
        if(rough>0.){vec2 Q=vec2(1.,.55);A=T(b*Q/38.+vec2(-t*.02,t*.006));Z=T(b*Q/12.7+vec2(t*.03,.4));B=T(b*Q/131.+vec2(-t*.011,.2));C=T(b/283.+vec2(-t*.006,.6));D=T(b/1300.);chop=((A.rg-.5)*.30+(Z.rg-.5)*.26+(B.rg-.5)*.62+(C.rg-.5)*.46)*smoothstep(2.,9.,force);chop=vec2(chop.x*wd.x-chop.y*wd.y,chop.x*wd.y+chop.y*wd.x);}
        vec3 N=normalize(vec3(rip*(1.-.45*gale)*vec2(a-H(p+vec2(e,0.),px),a-H(p+vec2(0.,e),px))/e+gs*1.25-chop,1.));
        vec3 V=normalize(cameraPosition-w);bool below=cameraPosition.z<0.;if(clear<.5&&(q.x/q.y<line)!=below)discard;float d=length(w.xy),fade=exp(-max(0.,d-L)/(L*(below?1.3:9.))),al;vec3 c,back=farOff(-V,below?1.:0.);
        if(plain>.5&&!below&&clear<.5){gl_FragColor=vec4(mix(back,vec3(.02,.105,.17),fade),mix(1.,.94,fade));
          #include <colorspace_fragment>
          return;}
        if(below){
          // From underneath: a window of light overhead, and a mirror of the deep outside it.
          vec3 M=vec3(N.xy,-N.z);float up=dot(V,M),win=smoothstep(.56,.78,up);vec3 deep=mix(vec3(.012,.12,.155),vec3(.035,.22,.25),clamp(.5+N.x*1.6+N.y*1.2,0.,1.)),lit=mix(vec3(.16,.48,.51),vec3(.55,.82,.82),smoothstep(-.75,.8,a/sqrt(L/120.)));
          c=mix(deep,lit,win);c+=vec3(.05,.13,.13)*pow(max(0.,N.x*.8+N.y*.6),2.);al=mix(.95,.6,win);
        }else{
          float f=.02+.98*pow(1.-clamp(dot(N,V),0.,1.),5.);vec3 R=reflect(-V,N);R.z=abs(R.z);vec3 S=farOff(R,0.);
          c=mix(vec3(.016,.075,.105)+vec3(.014,.040,.046)*clamp(.5+a*1.1/sqrt(L/120.),0.,1.),S,f);float g=pow(max(dot(R,sun),0.),190.);c+=vec3(1.,.95,.85)*g*.8*smoothstep(.02,.3,px);al=mix(.80,.99,smoothstep(.0,.45,f));
          if(rough>0.){ al=mix(al,1.,gale*.85);
            // Every roller has a lit face, a shaded back and a thin green top.
            float face=dot(gs,normalize(sun.xy))*5.2+rel*.26-dot(chop,normalize(sun.xy))*1.5;float lit=mix(1.,clamp(1.+face,.42,1.8),gale);c*=lit*mix(vec3(.62,1.,1.10),vec3(1.),clamp(lit*1.5-.5,0.,1.));c+=vec3(.006,.075,.070)*gale*smoothstep(.35,1.25,rel);
            float cap=smoothstep(2.5,9.5,force),gust=.65+.7*D.a,top=(B.b*.55+C.b*.65+A.b*.12)*gust+rel*gale*.24,th=mix(1.04,.86,cap),f=smoothstep(th,th+.15,top),br=A.a*.45+Z.a*.35+T(b/5.3).a*.2;
            f=smoothstep(.62-.26*f,.76-.16*f,br+.05)*smoothstep(0.,.25,f)*(.55+.45*f);
            // Streaks: thin torn lines of old foam, strung out down the wind.
            float y=b.y+(C.b-.5)*5.+(B.b-.5)*2.,g=T(vec2(b.x/340.,y/14.)).a*.55+T(vec2(b.x/190.+.37,y/8.)).a*.45,s=smoothstep(.56,.67,g)*smoothstep(.42,.62,A.a*.45+B.a*.55)*smoothstep(4.6,9.,force);
            c=mix(c,vec3(.74,.81,.83)*clamp(1.+face*.35,.7,1.1),clamp(f*(.45+.45*cap)+s*(.35+.3*br),0.,.92)*(1.-smoothstep(1.2,6.,px)*.75));}
        }
        if(clear>.5){float edge=1.-smoothstep(.45,.72,d/L);gl_FragColor=vec4(c,(.16+.1*al)*edge);}else gl_FragColor=vec4(mix(back,c,fade),mix(1.,al,fade));
        #include <colorspace_fragment>
      }` });
    this.sea = new THREE.Mesh(disc(), mat); this.sea.renderOrder = SEA; this.sea.frustumCulled = false;
    this.sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { line: this.u.line, inv: { value: new THREE.Matrix4() } }, vertexShader: 'varying vec4 q;varying float y;uniform mat4 inv;void main(){y=position.y;q=inv*vec4(position.xy,1.,1.);gl_Position=vec4(position.xy,.9999,1.);}',
      fragmentShader: `varying vec4 q;varying float y;uniform float line;${FAR}void main(){float e=y-line;gl_FragColor=vec4(farOff(normalize(q.xyz/q.w),step(e,0.))+vec3(.16,.2,.2)*(1.-smoothstep(0.,.012,abs(e))),1.);
      #include <colorspace_fragment>
      }` })); this.sky.renderOrder = -10; this.sky.frustumCulled = false;
    this.sky.onBeforeRender = (_r, _s, cam) => { const m = (this.sky.material as THREE.ShaderMaterial).uniforms.inv.value as THREE.Matrix4, v = cam.matrixWorld.clone().setPosition(0, 0, 0); m.copy((cam as THREE.PerspectiveCamera).projectionMatrixInverse).premultiply(v); };
    this.foamMat = new THREE.ShaderMaterial({ ...OVER, side: THREE.DoubleSide, uniforms: this.u, vertexShader: SWELL + 'attribute float s;varying float o;varying vec2 w;void main(){o=s;w=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(w,position.z+swell(w),1.);}',
      fragmentShader: `varying float o;varying vec2 w;uniform float t,run,L,under;${NOISE}void main(){vec2 p=w+vec2(run,0.);float k=1.-o,b=n(p*vec2(.45,1.3)+t*.2)*.6+n(p*vec2(1.7,3.4)-t*.35)*.4;float a=smoothstep(.50,.95,k*.62+b*.62)*.8+smoothstep(.86,1.,k)*.35;gl_FragColor=vec4(mix(vec3(.86,.92,.93),vec3(.42,.72,.72),under),min(.85,a));
      #include <colorspace_fragment>
      }` });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(DROPS * 3), 3)); g.setAttribute('a', new THREE.BufferAttribute(new Float32Array(DROPS * 2), 2));
    this.drops = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { px: { value: 1 } }, vertexShader: 'attribute vec2 a;varying float o;uniform float px;void main(){o=a.x;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=min(150.,a.y*px*projectionMatrix[1][1]/gl_Position.w);}',
      fragmentShader: `varying float o;${NOISE}void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),k=smoothstep(1.,.1,r+(n(p*2.3+o*9.)-.5)*.9);gl_FragColor=vec4(.90,.94,.95,k*o*.6);if(gl_FragColor.a<.01)discard;}` }));
    this.drops.frustumCulled = false; this.drops.renderOrder = AFTER; this.drops.visible = false; this.drops.onBeforeRender = (r) => { (this.drops.material as THREE.ShaderMaterial).uniforms.px.value = r.domElement.height / 2; };
    this.m = new THREE.Group(); this.m.add(this.sky, this.sea, this.drops); this.m.visible = false;
  }
  /** Lay the weather on the water. The ship heads north in it. */
  way(s: Seaway | null) {
    const u = this.u, f = s?.force ?? 0, on = !!s && s.hs > 0.15; u.force.value = f; u.rough.value = on ? 1 : 0; u.hs.value = s?.hs ?? 1; u.rip.value = s ? Math.min(1, 0.12 + f * 0.3) : 1; if (s) u.wd.value.set(Math.cos(s.dir), -Math.sin(s.dir)); this.drops.visible = on; this.fly.fill(0);
    if (!on) for (const q of u.sw.value) q.set(0, 0, 0, 0);
  }
  set plain(v: boolean) { this.u.plain.value = v ? 1 : 0; }
  set tex(v: THREE.Texture) { this.u.tex.value = v; }
  /** Her deck: height at four places from stern to stem, length and beam; none for a boat or a ship going down. */
  deck(z: number[] | null, L = 1, B = 1) { const u = this.u; u.dk.value.w = z ? 1 : 0; if (z) { u.dh.value.set(z[0], z[1], z[2], z[3]); u.db.value.set(L, B / 2); } }
  /** How she lies now, `lift` m up: returns how far she must be lifted further so that the sea comes no higher than her deck, the bow aside. */
  lie(r: THREE.Euler, lift: number) {
    const u = this.u, d = u.dk.value; if (!d.w) return 0; const h = u.dh.value, L = u.db.value.x, B = u.db.value.y; d.x = lift; d.y = Math.sin(-r.y); d.z = Math.sin(r.x); let e = 0;
    for (const [q, z] of [[-0.45, h.x], [-0.3, (h.x + h.y) / 2], [-0.15, h.y], [0, (h.y + h.z) / 2], [0.15, h.z]]) for (const s of [B, -B]) e = Math.max(e, this.open(q * L, s) - (z + lift + d.y * q * L + d.z * s) + 0.6); d.x += e * 0.75; return e * 0.75;
  }
  /** Height of the surface at a place, m. */
  height(x: number, y: number) { let h = this.open(x, y); const { dk, dh, db } = this.u, d = dk.value; if (d.w) { const L = db.value.x, z = dh.value, u = Math.max(-0.5, Math.min(0.5, x / L)), q = (u + 0.5) * 3, t = q < 1 ? z.x + (z.y - z.x) * q : q < 2 ? z.y + (z.z - z.y) * (q - 1) : z.z + (z.w - z.z) * (q - 2); h = Math.min(h, t + d.x + d.y * x + d.z * y - 0.5 + 0.7 * Math.hypot(Math.max(0, Math.abs(x) - L / 2), Math.max(0, Math.abs(y) - db.value.y * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u) * 2, 3))) - 0.6))); } return h; }
  /** The same with no ship there. */
  private open(x: number, y: number) { let h = 0; if (this.u.rough.value) for (const q of this.u.sw.value) h += q.w * Math.cos(q.x * x + q.y * y + q.z); return h; }
  /** the swell as the shaders know it, for whatever else lies on the water */ get swell() { const { sw, rough, dk, dh, db } = this.u; return { sw, rough, dk, dh, db }; }
  get clock() { return this.u.t.value; } get gone() { return this.u.run.value; }
  /** Put the rollers where they are now. */
  roll(s: Seaway) { const T = this.clock, R = this.gone; s.trains.forEach((q, i) => { const c = Math.cos(q.dir), n = Math.sin(q.dir); this.u.sw.value[i].set(q.k * c, -q.k * n, (q.k * c * R - q.w * T + q.ph) % (2 * Math.PI), q.a); }); }
  private drop(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number) { const j = (this.next = (this.next + 1) % DROPS); (this.drops.geometry.attributes.position as THREE.BufferAttribute).setXYZ(j, x, y, z); this.fly.set([vx, vy, vz, 1, size], j * 5); }
  /** Water breaking against something on deck, `w` m wide. */
  burst(x: number, z: number, w: number, k: number) { const R = Math.random; for (let i = Math.round(20 + 50 * k); i > 0; i--) this.drop(x + R(), (R() - 0.5) * w, z + R(), 2 * R(), (R() - 0.5) * 7, 2 + 6 * k * R(), 0.8 + 1.4 * R()); }
  /** what is left of the blow that throws the water up */ private jet = 0;
  /** Water thrown up on both sides of the stem, `hit` 0 to 1, and what is already in the air, carried by the wind felt aboard. */
  spray(dt: number, hit: number, L: number, hb: (x: number) => number, v: number, wx: number, wy: number) {
    const F = this.fly, P = this.drops.geometry.attributes.position as THREE.BufferAttribute, A = this.drops.geometry.attributes.a as THREE.BufferAttribute, R = Math.random, w = 0.6 + L * 0.006;
    this.jet = Math.max(hit > 0.05 ? hit : 0, this.jet * Math.exp(-dt / 0.35)); const J = this.jet; if (J > 0.05) for (let n = dt * (120 + 2000 * J * J) + R(); n >= 1; n--) { const q = R(), x = L * (0.492 - q * q * 0.1), s = R() < 0.5 ? 1 : -1, y = s * (hb(x) + 0.3), up = (3 + (9 + Math.min(7, L * 0.035)) * J * Math.sqrt(R())) * (1 - q * 0.4); this.drop(x, y, this.height(x, y) - 0.3, -v * (0.05 + 0.2 * R()), s * (1 + 7 * J * R()), up, w * (0.7 + 2.1 * J * R() + 0.6 * R())); }
    for (let j = 0; j < DROPS; j++) { const k = j * 5; if (F[k + 3] <= 0) { A.setXY(j, 0, 0); continue; } F[k + 3] -= dt * 0.55; F[k] += (wx - F[k]) * dt * 0.5; F[k + 1] += (wy - F[k + 1]) * dt * 0.5; F[k + 2] -= 9.8 * dt * 0.7; P.setXYZ(j, P.getX(j) + F[k] * dt, P.getY(j) + F[k + 1] * dt, P.getZ(j) + F[k + 2] * dt); A.setXY(j, Math.max(0, F[k + 3]), F[k + 4] * (1.6 - 0.8 * F[k + 3])); }
    P.needsUpdate = A.needsUpdate = true;
  }
  /** Half-breadth of the plating at STEPS places along her and LEVELS heights, m; -1 where there is none. */
  private girth = new Float32Array(STEPS * LEVELS); private ring: THREE.Mesh | null = null; private long = 1; private low = -6; private rise = 1;
  /** Foam along the line where the hull, lying as `r` and `z` say, meets the waves. */
  lace(r: THREE.Euler, z: number) {
    const m = this.ring; if (!m) return; const p = m.geometry.attributes.position as THREE.BufferAttribute, w = 0.5 + this.long * 0.006, sr = Math.sin(r.x), sp = Math.sin(-r.y); let n = 0;
    const put = (j: number, a: number, b: number, c: number) => p.setXYZ(j, a, b, c); for (const s of [1, -1]) for (let i = 0; i < STEPS; i++, n += 2) {
      const x = (i / (STEPS - 1) - 0.5) * this.long; let y = 2, h = 0, on = false; for (let k = 0; k < 2; k++) { h = this.height(x, s * y); const f = (h - z - x * sp - s * y * sr - this.low) / this.rise, j = Math.floor(f), a = this.girth[i * LEVELS + j], c = this.girth[i * LEVELS + j + 1]; on = j >= 0 && j < LEVELS - 1 && a >= 0 && c >= 0; if (!on) break; y = a + (c - a) * (f - j); }
      const k = on ? w * (0.7 + 0.8 * Math.max(0, i / STEPS)) : 0; put(n, x, on ? s * y : 0, on ? 0.05 : -99); put(n + 1, x + (i === STEPS - 1 ? k : 0), on ? s * (y + k) : 0, on ? 0.05 : -99);
    }
    // Where she is clear of the water or under it the line shrinks to its nearest end.
    for (const o of [0, STEPS * 2]) for (const d of [1, -1]) for (let i = d > 0 ? 1 : STEPS - 2; i >= 0 && i < STEPS; i += d) { const a = o + i * 2, b = o + (i - d) * 2; if (p.getZ(a) < -9 && p.getZ(b) > -9) for (const j of [a, a + 1]) put(j, p.getX(b), p.getY(b), 0.05); }
    p.needsUpdate = true;
  }
  private measure(L: number, p: ArrayLike<number>) {
    const G = this.girth.fill(-1), at = (x: number) => (x / L + 0.5) * (STEPS - 1); this.long = L; this.low = -L * 0.055; this.rise = (L * 0.15) / (LEVELS - 1);
    for (let i = 0; i < p.length; i += 9) { const z0 = Math.min(p[i + 2], p[i + 5], p[i + 8]), z1 = Math.max(p[i + 2], p[i + 5], p[i + 8]); for (let j = Math.max(0, Math.ceil((z0 - this.low) / this.rise)); j < LEVELS && this.low + j * this.rise <= z1; j++) {
      const Z = this.low + j * this.rise + 1e-4, e: number[][] = []; for (let k = 0; k < 3; k++) { const a = i + k * 3, b = i + ((k + 1) % 3) * 3, za = p[a + 2] - Z, zb = p[b + 2] - Z; if (za < 0 === zb < 0) continue; const f = za / (za - zb); e.push([p[a] + (p[b] - p[a]) * f, Math.abs(p[a + 1] + (p[b + 1] - p[a + 1]) * f)]); }
      if (e.length < 2) continue; const [a, b] = e[0][0] < e[1][0] ? e : [e[1], e[0]]; for (let q = Math.max(0, Math.ceil(at(a[0]) - 0.5)); q <= Math.min(STEPS - 1, Math.floor(at(b[0]) + 0.5)); q++) { const f = b[0] - a[0] < 1e-3 ? 0 : Math.max(0, Math.min(1, ((q / (STEPS - 1) - 0.5) * L - a[0]) / (b[0] - a[0]))); G[q * LEVELS + j] = Math.max(G[q * LEVELS + j], a[1] + (b[1] - a[1]) * f); }
    } }
    if (!this.ring) { const g = new THREE.BufferGeometry(), ix: number[] = [], s = new Float32Array(STEPS * 4).map((_, i) => i % 2); for (const o of [0, STEPS * 2]) for (let i = 0; i < STEPS - 1; i++) { const a = o + i * 2; ix.push(a, a + 1, a + 3, a, a + 3, a + 2); } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(STEPS * 12), 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1)); g.setIndex(ix); this.ring = new THREE.Mesh(g, this.foamMat); this.ring.renderOrder = FOAM; this.ring.frustumCulled = false; this.m.add(this.ring); }
  }
  /** Lay the sea round a hull, with foam where the plating passes through the surface. */
  fit(L: number, hull: THREE.BufferGeometry) {
    this.u.L.value = L; this.u.run.value = 0; if (this.foam) { this.m.remove(this.foam); this.foam.geometry.dispose(); this.foam = null; } 
    const p = hull.getAttribute('position').array, q: number[] = [], s: number[] = [], w = 0.35 + L * 0.0035, Z = 0.02; this.measure(L, p);
    for (let i = 0; i < p.length; i += 9) {
      const e: number[][] = []; for (let k = 0; k < 3; k++) { const a = i + k * 3, b = i + ((k + 1) % 3) * 3, za = p[a + 2] - Z, zb = p[b + 2] - Z; if (za < 0 === zb < 0) continue; const f = za / (za - zb); e.push([p[a] + (p[b] - p[a]) * f, p[a + 1] + (p[b + 1] - p[a + 1]) * f]); }
      if (e.length < 2) continue; const [a, b] = e, l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.02) continue; let nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l; const my = (a[1] + b[1]) / 2; if (ny * my < 0 || (Math.abs(my) < 0.01 && nx * a[0] < 0)) { nx = -nx; ny = -ny; }
      const c = [a[0] + nx * w, a[1] + ny * w], d = [b[0] + nx * w, b[1] + ny * w]; q.push(a[0], a[1], Z, b[0], b[1], Z, d[0], d[1], Z, a[0], a[1], Z, d[0], d[1], Z, c[0], c[1], Z); s.push(0, 0, 1, 0, 1, 1);
    }
    if (!q.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(s, 1)); this.foam = new THREE.Mesh(g, this.foamMat); this.foam.renderOrder = FOAM; this.foam.frustumCulled = false; this.m.add(this.foam);
  }
  set under(v: number) { this.u.under.value = v; } set line(v: number) { this.u.line.value = v; }
  /** Thin clear water and a plain background, for checking the artwork below the waterline. */
  set clear(v: boolean) { this.u.clear.value = v ? 1 : 0; this.sky.visible = !v; const r = this.u.rough.value > 0; if (this.foam) this.foam.visible = !v && this.edge && !r; if (this.ring) this.ring.visible = !v && r; }
  /** The foam line belongs to a ship on her marks: put away once she lists or settles. */ edge = true;
  step(dt: number, speed: number) { this.u.t.value += dt; this.u.run.value = (this.u.run.value + speed * dt) % 100000; }
}

/** Shared by everything seen in the water. */
export const eye = { line: { value: -9 }, on: { value: 0 }, t: { value: 0 } };
/** Make a ship's own material sink into the sea from above, and take the soft light of the deep from below. */
export function wet(m: THREE.Material) {
  const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => {
    old.call(m, s, r); Object.assign(s.uniforms, SW, { eLine: eye.line, eOn: eye.on, eT: eye.t });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSea;varying vec3 vSeaN;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 seaP=vec4(transformed,1.);vec3 seaN=normal;
      #ifdef USE_INSTANCING
      seaP=instanceMatrix*seaP;seaN=mat3(instanceMatrix)*seaN;
      #endif
      vSea=(modelMatrix*seaP).xyz;vSeaN=vec3(seaN.z,gl_Position.yw);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSea;varying vec3 vSeaN;uniform float eLine,eOn,eT;\n${SWELL}\nfloat seaW(vec2 p){float a=0.;for(int i=0;i<3;i++){float f=float(i);p+=vec2(sin(p.y*1.3+eT*(.6+f*.2)+f),cos(p.x*1.1-eT*(.5+f*.17)));a+=1./max(.18,abs(sin(p.x+f)+cos(p.y)));}return a/3.;}`)
      .replace('#include <tonemapping_fragment>', `float seaD=eOn>.5&&vSea.z<18.?swell(vSea.xy)-vSea.z:-1.;if(seaD>0.){float d=seaD;vec3 c=gl_FragColor.rgb;vec3 far=mix(vec3(.015,.085,.115),c*vec3(.5,.8,.85),exp(-d*.55));
        float lum=dot(c,vec3(.3,.59,.11));vec3 near=mix(c,vec3(lum),.12)*vec3(.74,1.0,.98)*1.35+vec3(.006,.035,.04);near+=vec3(.018,.036,.033)*(smoothstep(1.1,3.6,seaW(vec2(vSea.x+vSea.y*.35,vSea.y*.8-vSea.z*1.15)*.75))*exp(-d*.12))*clamp(.55+vSeaN.x*.6,.12,1.);
        gl_FragColor.rgb=mix(near,far,smoothstep(-.004,.004,vSeaN.y/vSeaN.z-eLine));}
      #include <tonemapping_fragment>`);
  };
  m.needsUpdate = true; return m;
}
