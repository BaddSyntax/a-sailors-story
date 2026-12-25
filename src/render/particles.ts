import * as THREE from 'three';

export const PK = { SMOKE: 0, FIRE: 1, SPLASH: 2, CASING: 3, RING: 4, FOAM: 5, FLASH: 6, /** bubbles in the water */ BUBBLE: 7 };
interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; s0: number; s1: number; age: number; life: number; kind: number; r: number; g: number; b: number; a: number; rot: number; spin: number; drag: number }

/** All transient effects share one instanced draw using premultiplied alpha, so glow and smoke mix. */
export class Particles {
  max: number; /** height at which things start that do not say so themselves */ base = 0; list: P[] = []; mesh: THREE.Mesh; g: THREE.InstancedBufferGeometry; A: Float32Array; B: Float32Array; C: Float32Array; mat: THREE.ShaderMaterial;
  constructor(tex: THREE.Texture, max: number) {
    this.max = max; const g = (this.g = new THREE.InstancedBufferGeometry()), q = new THREE.PlaneGeometry(2, 2); g.index = q.index; g.setAttribute('position', q.attributes.position);
    this.A = new Float32Array(max * 4); this.B = new Float32Array(max * 4); this.C = new Float32Array(max * 4);
    for (const [n, a] of [['pA', this.A], ['pB', this.B], ['pC', this.C]] as const) g.setAttribute(n, new THREE.InstancedBufferAttribute(a, 4).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      /* foam and rings lie on the water and pass under ships; the rest is in the air above everything */ transparent: true, depthWrite: false, depthTest: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      uniforms: { t: { value: tex }, light: { value: new THREE.Color(1, 1, 1) }, sun: { value: new THREE.Vector2(0.5, 0.5) }, /** 1: seen from any side, with real heights; 0: the battle view from straight above */ tall: { value: 0 } },
      vertexShader: 'uniform float tall;attribute vec4 pA,pB,pC;varying vec2 v;varying vec4 c;varying vec4 d;void main(){v=position.xy;c=pB;d=pC;float a=pC.y,s=sin(a),k=cos(a);vec2 e=position.xy*vec2(1.,pC.x==3.?.24:1.);vec2 q=vec2(e.x*k-e.y*s,e.x*s+e.y*k)*pA.w;if(tall>.5){bool flat_=pC.x>3.5&&pC.x<5.5||pC.x>6.5;if(pC.x>1.5&&pC.x<2.5&&pA.z<=0.)q=vec2(e.x*pA.w*.5,(e.y+.8)*pA.w*1.5);vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);gl_Position=projectionMatrix*viewMatrix*vec4(flat_?vec3(pA.xy+q,.06):pA.xyz+R*q.x+U*q.y,1.);return;}gl_Position=projectionMatrix*viewMatrix*vec4(pA.xy+q,.04,1.);if(pC.x<3.5||(pC.x>5.5&&pC.x<6.5))gl_Position.z=-1.;}',
      fragmentShader: `uniform sampler2D t;uniform vec3 light;uniform vec2 sun;varying vec2 v;varying vec4 c;varying vec4 d;
      void main(){float r=length(v),k=d.x,age=d.z,s=d.w;if(r>1.&&k!=3.)discard;vec2 u=v*(k<.5?.085:.17)+vec2(s,s*1.7);float n=texture2D(t,u).a,n2=texture2D(t,u*2.7+.3).a;vec3 col=c.rgb;float a=0.;
        if(k<.5){float e=1.-r+(n-.5)*.95+(n2-.5)*.3;a=smoothstep(.05,.95,e)*smoothstep(1.,.55,r)*c.a;float g1=texture2D(t,u+sun*.035).a;float sh=.72+clamp((n-g1)*4.,-.4,.5)+dot(v,sun)*.22;col*=sh*light;gl_FragColor=vec4(col*a,a);}
        else if(k<1.5){float e=1.-r+(n-.5)*1.7;float f=smoothstep(.1,.8,e)*c.a;vec3 h=mix(vec3(1.3,.25,.03),vec3(3.,1.7,.6),smoothstep(.45,1.1,e));gl_FragColor=vec4(h*f*c.rgb*2.,f*.35);}
        else if(k<2.5){float an=atan(v.y,v.x);float sp=texture2D(t,vec2(an*.95+s,r*.22-age*.18)).a;float e=1.-r+(sp-.5)*1.3+(n2-.5)*.5;a=smoothstep(.16,.52,e)*c.a;float core=smoothstep(.6,0.,r);gl_FragColor=vec4(col*light*(.75+.35*core+.3*dot(v,sun))*a,a);}
        else if(k<3.5){a=step(abs(v.x),1.)*c.a;gl_FragColor=vec4(col*light*(1.-.6*abs(v.y))*a,a);}
        else if(k<4.5){a=smoothstep(.10,0.,abs(r-.86))*c.a*(1.-age)*(.35+.9*n);gl_FragColor=vec4(col*light*a,a);}
        else if(k<5.5){float th=mix(.38,.72,age);a=smoothstep(th,th+.18,n*.6+n2*.4)*smoothstep(1.,.5,r+(n-.5)*.5)*c.a;gl_FragColor=vec4(col*light*a,a);}
        else if(k<6.5){float f=pow(1.-r,2.2)*c.a;gl_FragColor=vec4(c.rgb*f,0.);}
        else{float b=texture2D(t,v*.55+vec2(s*3.,s)).a,h=texture2D(t,v*1.4+vec2(s,s*5.)).a;a=(smoothstep(.5+.2*age,.8+.12*age,b*.45+h*.55)*.9+.16*(1.-age))*smoothstep(1.,.35,r+(n-.5)*.4)*c.a;gl_FragColor=vec4(col*light*a,a);}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; g.instanceCount = 0;
  }
  add(kind: number, x: number, y: number, s0: number, s1: number, life: number, col: [number, number, number], a: number, o: { z?: number; vx?: number; vy?: number; vz?: number; spin?: number; drag?: number; rot?: number } = {}) {
    if (this.list.length >= this.max) this.list.splice(0, Math.ceil(this.max * 0.02));
    this.list.push({ x, y, z: o.z ?? this.base, vx: o.vx ?? 0, vy: o.vy ?? 0, vz: o.vz ?? 0, s0, s1, age: 0, life, kind, r: col[0], g: col[1], b: col[2], a, rot: o.rot ?? Math.random() * 6.28, spin: o.spin ?? 0, drag: o.drag ?? 0 });
  }
  update(dt: number, wx: number, wy: number, cx: number, cy: number) {
    let n = 0; const L = this.list; let j = 0;
    for (const p of L) {
      p.age += dt; if (p.age >= p.life) continue; L[j++] = p;
      const air = p.kind === PK.SMOKE ? 1 : 0, k = Math.exp(-p.drag * dt); p.vx = p.vx * k + wx * air * (1 - k); p.vy = p.vy * k + wy * air * (1 - k); p.x += p.vx * dt; p.y += p.vy * dt; p.vz *= k; p.z += p.vz * dt; p.rot += p.spin * dt;
      const t = p.age / p.life, e = 1 - Math.pow(1 - t, 2.4), i = n * 4; let a = p.a;
      if (p.kind === PK.SMOKE) a *= Math.min(1, p.age * 5) * Math.pow(1 - t, 1.3); else if (p.kind === PK.FOAM || p.kind === PK.BUBBLE) a *= 1 - t; else if (p.kind === PK.CASING) a *= t > 0.9 ? 0 : 1; else a *= 1 - t * t;
      this.A[i] = p.x - cx; this.A[i + 1] = p.y - cy; this.A[i + 2] = p.z; this.A[i + 3] = p.s0 + (p.s1 - p.s0) * (p.kind === PK.SMOKE ? Math.sqrt(t) : e);
      this.B[i] = p.r; this.B[i + 1] = p.g; this.B[i + 2] = p.b; this.B[i + 3] = a; this.C[i] = p.kind; this.C[i + 1] = p.rot; this.C[i + 2] = t; this.C[i + 3] = (p.life * 13.7 + p.s1) % 1; n++;
    }
    L.length = j; this.g.instanceCount = n; for (const k of ['pA', 'pB', 'pC']) { const at = this.g.attributes[k] as THREE.InstancedBufferAttribute; at.clearUpdateRanges(); at.addUpdateRange(0, n * 4); at.needsUpdate = true; }
  }
}
