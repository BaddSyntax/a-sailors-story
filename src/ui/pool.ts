import * as THREE from 'three';

/** Clear water round a ship on show: ripples and glints on top, the hull plainly visible beneath. */
export class Pool {
  m: THREE.Mesh; private u = { t: { value: 0 }, run: { value: 0 }, R: { value: 100 }, sun: { value: new THREE.Vector3(0.33, -0.58, 0.75) } };
  constructor() {
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u,
      vertexShader: 'varying vec3 w;uniform float R;void main(){w=vec3(position.xy*R,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader: `varying vec3 w;uniform float t,run,R;uniform vec3 sun;
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float H(vec2 p){float s=R/90.;p/=s;return n(p*.55+t*vec2(.12,.2))*.5+n(p*1.3-t*vec2(.23,.1))*.3+n(p*3.1+t*vec2(.1,-.35))*.2;}
      void main(){vec2 p=w.xy+vec2(run,0.);float e=R/320.,a=H(p);vec3 N=normalize(vec3((a-H(p+vec2(e,0.)))*1.1,(a-H(p+vec2(0.,e)))*1.1,1.));
        vec3 V=normalize(cameraPosition-w);bool under=V.z<0.;if(under)N.z=-N.z;float f=pow(1.-clamp(abs(dot(N,V)),0.,1.),4.),g=under?0.:pow(max(dot(reflect(-sun,N),V),0.),40.);
        float edge=1.-smoothstep(.62,1.,length(w.xy)/R);vec3 c=mix(vec3(.07,.27,.34),vec3(.56,.72,.8),f*.8)+(a-.5)*vec3(.12,.2,.22);
        gl_FragColor=vec4(c+g*.2,(.27+f*.38+g*.12+abs(a-.5)*.16)*edge);
        #include <colorspace_fragment>
      }` });
    this.m = new THREE.Mesh(new THREE.CircleGeometry(1, 72), mat); this.m.renderOrder = 5; this.m.frustumCulled = false; this.m.visible = false;
  }
  fit(L: number) { this.u.R.value = L * 0.72; this.u.run.value = 0; }
  step(dt: number, speed: number) { this.u.t.value += dt; this.u.run.value = (this.u.run.value + speed * dt) % 100000; }
}
