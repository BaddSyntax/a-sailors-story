import * as THREE from 'three';

/** Water drawn over what is already there and hidden by anything solid in front. The same settings as OVER in render/sea.ts. */
const OVER = { transparent: true, blending: THREE.NormalBlending, depthWrite: false, depthTest: true } as const;
/** Drawing order: solid things 0, the sea 5, its foam 6, then see-through parts above the water, such as rotor discs, which leave no depth for the sea to stop at. */
const SEA = 5, FOAM = 6, AFTER = 8, BEFORE = 4;
/** Keep the sea off the see-through parts of a ship and her aircraft: they come after it, or before it with the eye below. */
export function above(root: THREE.Object3D, under: boolean) { root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m && !Array.isArray(m) && m.transparent && !m.depthWrite) o.renderOrder = under ? BEFORE : AFTER; }); }

const NOISE = `float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
/** Sky and sea at the edge of sight. `d` is the way one looks, `u` 1 with the eye under water. */
const FAR = `vec3 farOff(vec3 d,float u){vec3 a=d.z>0.?mix(vec3(.50,.61,.67),vec3(.13,.25,.36),pow(min(1.,d.z*2.2),.6)):mix(vec3(.40,.52,.58),vec3(.03,.12,.17),pow(min(1.,-d.z*5.),.5));
vec3 b=mix(vec3(.022,.17,.215),d.z>0.?vec3(.09,.36,.39):vec3(.008,.07,.11),smoothstep(0.,d.z>0.?.8:.3,abs(d.z)));return mix(a,b,u);}`;

/** The sea round a ship on show: rippled and nearly opaque from above, a bright ceiling from below. */
export class Pool {
  m: THREE.Group; private sea: THREE.Mesh; private sky: THREE.Mesh; private foam: THREE.Mesh | null = null; private foamMat: THREE.ShaderMaterial;
  private u = { t: { value: 0 }, run: { value: 0 }, L: { value: 100 }, under: { value: 0 }, /** the surface across the eye, as a height on screen from -1 to 1: below it one looks through water */ line: { value: -9 }, clear: { value: 0 }, sun: { value: new THREE.Vector3(0.33, -0.58, 0.75) } };
  constructor() {
    const mat = new THREE.ShaderMaterial({ ...OVER, side: THREE.DoubleSide, uniforms: this.u,
      vertexShader: 'varying vec3 w;varying vec2 q;uniform float L;void main(){w=vec3(position.xy*L*70.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);q=gl_Position.yw;}',
      fragmentShader: `varying vec3 w;varying vec2 q;uniform float t,run,L,clear,line;uniform vec3 sun;${NOISE}${FAR}
      float H(vec2 p,float px){float s=sqrt(L/120.);p/=s;px/=s;float a=.0;a+=(n(p*.10+t*vec2(.05,.08))-.5)*3.*(1.-smoothstep(2.,8.,px));a+=(n(p*.34+t*vec2(.14,.2))-.5)*1.15*(1.-smoothstep(.7,3.,px));a+=(n(p*.95-t*vec2(.3,.16))-.5)*.44*(1.-smoothstep(.25,1.,px));a+=(n(p*2.6+t*vec2(.2,-.5))-.5)*.17*(1.-smoothstep(.1,.4,px));return a*s*.34;}
      void main(){vec2 p=w.xy+vec2(run,0.);float px=max(length(dFdx(p)),length(dFdy(p)))*.5,e=max(L/900.,px*.7),a=H(p,px);vec3 N=normalize(vec3(a-H(p+vec2(e,0.),px),a-H(p+vec2(0.,e),px),e));
        vec3 V=normalize(cameraPosition-w);bool below=cameraPosition.z<0.;if(clear<.5&&(q.x/q.y<line)!=below)discard;float d=length(w.xy),fade=exp(-max(0.,d-L)/(L*(below?1.3:9.))),al;vec3 c,back=farOff(-V,below?1.:0.);
        if(below){
          // From underneath: a window of light overhead, and a mirror of the deep outside it.
          vec3 M=vec3(N.xy,-N.z);float up=dot(V,M),win=smoothstep(.56,.78,up);vec3 deep=mix(vec3(.012,.12,.155),vec3(.035,.22,.25),clamp(.5+N.x*1.6+N.y*1.2,0.,1.)),lit=mix(vec3(.16,.48,.51),vec3(.55,.82,.82),smoothstep(-.75,.8,a/sqrt(L/120.)));
          c=mix(deep,lit,win);c+=vec3(.05,.13,.13)*pow(max(0.,N.x*.8+N.y*.6),2.);al=mix(.95,.6,win);
        }else{
          float f=.02+.98*pow(1.-clamp(dot(N,V),0.,1.),5.);vec3 R=reflect(-V,N);R.z=abs(R.z);vec3 S=farOff(R,0.);
          c=mix(vec3(.016,.075,.105)+vec3(.014,.040,.046)*clamp(.5+a*1.1/sqrt(L/120.),0.,1.),S,f);float g=pow(max(dot(R,sun),0.),190.);c+=vec3(1.,.95,.85)*g*.8*smoothstep(.02,.3,px);al=mix(.80,.99,smoothstep(.0,.45,f));
        }
        if(clear>.5){float edge=1.-smoothstep(.45,.72,d/L);gl_FragColor=vec4(c,(.16+.1*al)*edge);}else gl_FragColor=vec4(mix(back,c,fade),mix(1.,al,fade));
        #include <colorspace_fragment>
      }` });
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(1, 48), mat); this.sea.renderOrder = SEA; this.sea.frustumCulled = false;
    this.sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { line: this.u.line, inv: { value: new THREE.Matrix4() } }, vertexShader: 'varying vec4 q;varying float y;uniform mat4 inv;void main(){y=position.y;q=inv*vec4(position.xy,1.,1.);gl_Position=vec4(position.xy,.9999,1.);}',
      fragmentShader: `varying vec4 q;varying float y;uniform float line;${FAR}void main(){float e=y-line;gl_FragColor=vec4(farOff(normalize(q.xyz/q.w),step(e,0.))+vec3(.16,.2,.2)*(1.-smoothstep(0.,.012,abs(e))),1.);
      #include <colorspace_fragment>
      }` })); this.sky.renderOrder = -10; this.sky.frustumCulled = false;
    this.sky.onBeforeRender = (_r, _s, cam) => { const m = (this.sky.material as THREE.ShaderMaterial).uniforms.inv.value as THREE.Matrix4, v = cam.matrixWorld.clone().setPosition(0, 0, 0); m.copy((cam as THREE.PerspectiveCamera).projectionMatrixInverse).premultiply(v); };
    this.foamMat = new THREE.ShaderMaterial({ ...OVER, side: THREE.DoubleSide, uniforms: this.u, vertexShader: 'attribute float s;varying float o;varying vec2 w;void main(){o=s;w=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: `varying float o;varying vec2 w;uniform float t,run,L,under;${NOISE}void main(){vec2 p=w+vec2(run,0.);float k=1.-o,b=n(p*vec2(.45,1.3)+t*.2)*.6+n(p*vec2(1.7,3.4)-t*.35)*.4;float a=smoothstep(.50,.95,k*.62+b*.62)*.8+smoothstep(.86,1.,k)*.35;gl_FragColor=vec4(mix(vec3(.86,.92,.93),vec3(.42,.72,.72),under),min(.85,a));
      #include <colorspace_fragment>
      }` });
    this.m = new THREE.Group(); this.m.add(this.sky, this.sea); this.m.visible = false;
  }
  /** Lay the sea round a hull, with foam where the plating passes through the surface. */
  fit(L: number, hull: THREE.BufferGeometry) {
    this.u.L.value = L; this.u.run.value = 0; if (this.foam) { this.m.remove(this.foam); this.foam.geometry.dispose(); this.foam = null; } 
    const p = hull.getAttribute('position').array, q: number[] = [], s: number[] = [], w = 0.35 + L * 0.0035, Z = 0.02;
    for (let i = 0; i < p.length; i += 9) {
      const e: number[][] = []; for (let k = 0; k < 3; k++) { const a = i + k * 3, b = i + ((k + 1) % 3) * 3, za = p[a + 2] - Z, zb = p[b + 2] - Z; if (za < 0 === zb < 0) continue; const f = za / (za - zb); e.push([p[a] + (p[b] - p[a]) * f, p[a + 1] + (p[b + 1] - p[a + 1]) * f]); }
      if (e.length < 2) continue; const [a, b] = e, l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.02) continue; let nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l; const my = (a[1] + b[1]) / 2; if (ny * my < 0 || (Math.abs(my) < 0.01 && nx * a[0] < 0)) { nx = -nx; ny = -ny; }
      const c = [a[0] + nx * w, a[1] + ny * w], d = [b[0] + nx * w, b[1] + ny * w]; q.push(a[0], a[1], Z, b[0], b[1], Z, d[0], d[1], Z, a[0], a[1], Z, d[0], d[1], Z, c[0], c[1], Z); s.push(0, 0, 1, 0, 1, 1);
    }
    if (!q.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(s, 1)); this.foam = new THREE.Mesh(g, this.foamMat); this.foam.renderOrder = FOAM; this.foam.frustumCulled = false; this.m.add(this.foam);
  }
  set under(v: number) { this.u.under.value = v; } set line(v: number) { this.u.line.value = v; }
  /** Thin clear water and a plain background, for checking the artwork below the waterline. */
  set clear(v: boolean) { this.u.clear.value = v ? 1 : 0; this.sky.visible = !v; if (this.foam) this.foam.visible = !v; }
  step(dt: number, speed: number) { this.u.t.value += dt; this.u.run.value = (this.u.run.value + speed * dt) % 100000; }
}

/** Shared by everything seen in the water. */
export const eye = { line: { value: -9 }, on: { value: 0 }, t: { value: 0 } };
/** Make a ship's own material sink into the sea from above, and take the soft light of the deep from below. */
export function wet(m: THREE.Material) {
  const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => {
    old.call(m, s, r); Object.assign(s.uniforms, { eLine: eye.line, eOn: eye.on, eT: eye.t });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSea;varying vec3 vSeaN;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 seaP=vec4(transformed,1.);vec3 seaN=normal;
      #ifdef USE_INSTANCING
      seaP=instanceMatrix*seaP;seaN=mat3(instanceMatrix)*seaN;
      #endif
      vSea=(modelMatrix*seaP).xyz;vSeaN=vec3(seaN.z,gl_Position.yw);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSea;varying vec3 vSeaN;uniform float eLine,eOn,eT;\nfloat seaW(vec2 p){float a=0.;for(int i=0;i<3;i++){float f=float(i);p+=vec2(sin(p.y*1.3+eT*(.6+f*.2)+f),cos(p.x*1.1-eT*(.5+f*.17)));a+=1./max(.18,abs(sin(p.x+f)+cos(p.y)));}return a/3.;}')
      .replace('#include <tonemapping_fragment>', `if(eOn>.5&&vSea.z<0.){float d=-vSea.z;vec3 c=gl_FragColor.rgb;vec3 far=mix(vec3(.015,.085,.115),c*vec3(.5,.8,.85),exp(-d*.55));
        float lum=dot(c,vec3(.3,.59,.11));vec3 near=mix(c,vec3(lum),.12)*vec3(.74,1.0,.98)*1.35+vec3(.006,.035,.04);near+=vec3(.018,.036,.033)*(smoothstep(1.1,3.6,seaW(vec2(vSea.x+vSea.y*.35,vSea.y*.8-vSea.z*1.15)*.75))*exp(-d*.12))*clamp(.55+vSeaN.x*.6,.12,1.);
        gl_FragColor.rgb=mix(near,far,smoothstep(-.004,.004,vSeaN.y/vSeaN.z-eLine));}
      #include <tonemapping_fragment>`);
  };
  m.needsUpdate = true; return m;
}
