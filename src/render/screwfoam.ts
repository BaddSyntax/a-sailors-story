import * as THREE from 'three';

/* Cavitation seen from under water: bubbles torn off the tips of the propeller blades. They trail aft in spirals, spread, rise and vanish. All the motion is in the shader. */
const EACH = 700;
export class ScrewFoam {
  mesh: THREE.Points; private u = { t: { value: 0 }, /** how hard the screws cavitate, 0 to 1 */ k: { value: 0 }, H: { value: 800 }, len: { value: 30 } };
  /** One screw is x, y, z and its radius. */
  constructor(screws: [number, number, number, number][], L: number) {
    const n = screws.length * EACH, at = new Float32Array(n * 3), a = new Float32Array(n * 4); let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    screws.forEach(([x, y, z, r], j) => { for (let i = 0; i < EACH; i++) { const q = j * EACH + i; at.set([x, y, z], q * 3); a.set([R(), i % 3 ? Math.floor(R() * 4) / 4 : R(), r * (i % 3 ? 0.88 + R() * 0.14 : R() * 0.5), y < -0.1 ? -1 : 1], q * 4); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(at, 3)); g.setAttribute('a', new THREE.BufferAttribute(a, 4)); this.u.len.value = Math.min(46, L * 0.34);
    this.mesh = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u,
      vertexShader: `attribute vec4 a;uniform float t,k,H,len;varying float o;float h(float n){return fract(sin(n*127.1)*4375.5);}
      void main(){float f=fract(a.x+t*.22),reach=len*(.35+.65*k),x=f*reach,s=h(a.x*31.+a.y);float w=a.y*6.2832+a.w*(x*2.1/max(.6,a.z)-t*7.);float r=a.z*(1.+f*.55)+f*(s-.5)*1.6;
        vec3 p=position+vec3(-.25-x,cos(w)*r,sin(w)*r+f*f*1.7*s);o=k*pow(1.-f,1.3)*smoothstep(0.,.03,f)*step(p.z,-.06)*(.45+.55*s)*step(h(a.x*57.+a.y*3.),.25+.75*k);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=clamp((.09+.24*f+.14*s*f)*projectionMatrix[1][1]*H*.5/gl_Position.w*(1.+a.z*.35),1.,26.);}`,
      fragmentShader: `varying float o;void main(){vec2 v=gl_PointCoord*2.-1.;float r=dot(v,v);if(r>1.||o<.01)discard;float e=.3+.7*smoothstep(.3,.95,r)+.5*smoothstep(.16,0.,dot(v-vec2(-.3,-.35),v-vec2(-.3,-.35)));gl_FragColor=vec4(vec3(.62,.86,.86)*(.75+.35*e),min(1.,o*e*.9));
      #include <colorspace_fragment>
      }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; const v = new THREE.Vector2(); this.mesh.onBeforeRender = (r) => { this.u.H.value = r.getDrawingBufferSize(v).y; };
  }
  step(dt: number, k: number) { this.u.t.value = (this.u.t.value + dt) % 1000; this.u.k.value = k; this.mesh.visible = k > 0.01; }
  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); }
}
