import * as THREE from 'three';
import { Rng, clamp, smooth } from '../sim/math.ts';
import type { Seaway } from '../sim/seaway.ts';

/** Tiling sea texture: RG slope, B height, A foam noise. Built from a wind-driven spectrum along +x. */
export function seaTexture(n = 512) {
  const r = new Rng(77), re = new Float32Array(n * n), waves = 120, h = new Float32Array(n * n), sx = new Float32Array(n * n), sy = new Float32Array(n * n); void re;
  const cos = new Float32Array(4096), sin = new Float32Array(4096); for (let i = 0; i < 4096; i++) { cos[i] = Math.cos((i / 4096) * 6.283185); sin[i] = Math.sin((i / 4096) * 6.283185); }
  for (let w = 0; w < waves; w++) {
    const k = 3 * Math.pow(26, Math.pow(r.next(), 0.8)), th = r.gauss() * 0.62, kx = Math.round(k * Math.cos(th)), ky = Math.round(k * Math.sin(th)); if (!kx && !ky) continue;
    const K = Math.hypot(kx, ky), a = Math.pow(K, -1.35), ph = Math.floor(r.next() * 4096), sX = (kx * 4096) / n, sY = (ky * 4096) / n;
    for (let y = 0; y < n; y++) { const b = ph + y * sY; for (let x = 0; x < n; x++) { const q = (b + x * sX) & 4095, i = y * n + x, s = sin[q], c = cos[q] * a; h[i] += s * a; sx[i] += c * kx; sy[i] += c * ky; } }
  }
  let mh = 0, ms = 0; for (let i = 0; i < n * n; i++) { mh = Math.max(mh, Math.abs(h[i])); ms = Math.max(ms, Math.abs(sx[i]), Math.abs(sy[i])); }
  const lat = (c: number) => { const g = new Float32Array(c * c); for (let i = 0; i < c * c; i++) g[i] = r.next(); return (x: number, y: number) => { const fx = (x / n) * c, fy = (y / n) * c, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), q = (p: number, o: number) => g[((o % c) * c) + (p % c)]; return (q(ix, iy) * (1 - a) + q(ix + 1, iy) * a) * (1 - b) + (q(ix, iy + 1) * (1 - a) + q(ix + 1, iy + 1) * a) * b; }; };
  const oct = [lat(8), lat(16), lat(32), lat(64), lat(128)], d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; d[i * 4] = 127.5 + (sx[i] / ms) * 127; d[i * 4 + 1] = 127.5 + (sy[i] / ms) * 127; d[i * 4 + 2] = 127.5 + (h[i] / mh) * 127; d[i * 4 + 3] = 255 * (oct[0](x, y) * 0.34 + oct[1](x, y) * 0.26 + oct[2](x, y) * 0.19 + oct[3](x, y) * 0.13 + oct[4](x, y) * 0.08); }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
/** Everything that lies on the water is drawn straight after the sea and before any ship or aircraft. It blends, but it is not
 *  marked transparent: three draws solid things (aircraft on a deck) before transparent ones, and foam drawn after them shows on their wings. */
export const LAID = { transparent: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, depthWrite: false, depthTest: false } as const;
/** For boats: water that also runs over the parts of her that are under, and is hidden by the parts that are not. */
export const OVER = { transparent: true, blending: THREE.NormalBlending, depthWrite: false, depthTest: true } as const;
const TILES = [38, 131, 467, 1900, 9400];

export class Sea {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; tex: THREE.Texture;
  constructor() {
    this.tex = seaTexture();
    this.mat = new THREE.ShaderMaterial({
      depthWrite: false, depthTest: false,
      uniforms: { t: { value: this.tex }, off: { value: TILES.map(() => new THREE.Vector4()) }, size: { value: new THREE.Vector2() }, wind: { value: 4 }, rot: { value: new THREE.Vector2(1, 0) }, sun: { value: new THREE.Vector3(0.4, 0.3, 0.8) }, sunC: { value: new THREE.Color() }, amb: { value: new THREE.Color() }, sky: { value: new THREE.Color() }, shallow: { value: 0 }, cloud: { value: 0 }, mpp: { value: 1 }, /** trains of rollers: wave number east and north, phase at the middle of the picture, height */ sw: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()) }, hs: { value: 1 }, rip: { value: 1 }, blown: { value: 0 }, plain: { value: 0 }, /** seen from the side: 1, the way from a point of the screen to a direction, the eye over the middle of the picture, and the angle a pixel covers */ tri: { value: 0 }, inv: { value: new THREE.Matrix4() }, eye: { value: new THREE.Vector3() }, pix: { value: 0.001 }, /** sky overhead and at the horizon, haze for each metre */ zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, hazeK: { value: 0 }, /** a grid of nautical miles, and where its lines fall */ grid: { value: 0 }, gr: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader: `precision highp float;uniform sampler2D t;uniform vec4 off[5];uniform vec2 size,rot;uniform float wind,shallow,cloud,mpp,hs,rip,blown,plain;uniform vec4 sw[5];uniform vec3 sun,sunC,amb,sky,eye,zen,hor;uniform float tri,pix,hazeK,grid;uniform mat4 inv;uniform vec2 gr;varying vec2 v;
      /** Sky in direction d: haze, blue, clouds, sun or moon, stars. */
      vec3 heaven(vec3 d,float fine){float h=max(d.z,0.);vec3 c=mix(hor,zen,pow(min(1.,h*1.5),.55));float s=max(dot(d,normalize(sun)),0.);
        c+=sunC*(.10*pow(s,9.)+.25*pow(s,90.))*(1.-cloud*.8);if(fine>.5){float st=dot(zen,vec3(1.));if(st<.12&&cloud<.8){vec3 g=d*190.,i=floor(g);float r=fract(sin(dot(i,vec3(12.9898,78.233,37.719)))*43758.5453);c+=step(.9965,r)*smoothstep(.45,.0,length(fract(g)-.5))*(.25+2.*fract(r*913.))*vec3(.8,.9,1.)*(1.-st*8.)*smoothstep(.02,.2,h);}c+=sunC*3.*smoothstep(.99985,.99992,s)*(1.-cloud);}
        if(cloud>.02&&h>.004){vec2 q=d.xy/(h+.09)*.055;float n=texture2D(t,q+off[4].xy*.3).a*.55+texture2D(t,q*2.7+.31).a*.3+texture2D(t,q*7.1+.7).a*.15,e=mix(.62,.12,cloud),k=smoothstep(e,e+.2,n)*smoothstep(.004,.10,h),l=smoothstep(e,e+.45,n);
          vec3 lit=(amb*.62+sunC*.24*(1.-cloud*.6)),dark=amb*.36;c=mix(c,mix(lit,dark,l*(.35+.65*cloud)),k*.92);}
        return c;}
      /** Lines a nautical mile apart, every fifth one heavier. */
      vec3 lines(vec3 c,vec2 P,float m){vec2 g=(P+gr)/1852.,d=abs(fract(g-.5)-.5)*1852.,k=abs(fract(g/5.-.5)-.5)*9260.;float w=max(m,.01),a=smoothstep(1.3*w,.3*w,min(d.x,d.y))*smoothstep(9.,26.,1852./m)*.17,b=smoothstep(1.9*w,.7*w,min(k.x,k.y))*smoothstep(9.,26.,9260./m)*.34;return mix(c,vec3(.55,.75,.78)*max(dot(amb,vec3(.33)),.16),max(a,b));}
      vec2 W(vec2 p){return vec2(p.x*rot.x+p.y*rot.y,-p.x*rot.y+p.y*rot.x);}
      vec4 S(vec2 u){return texture2D(t,u);}
      void main(){vec2 P0=v*size;float mp=mpp,T=0.;vec3 V=vec3(0.,0.,1.);
        if(tri>.5){vec4 q=inv*vec4(v*2.,1.,1.);vec3 d=normalize(q.xyz/q.w);if(d.z>-.00004){gl_FragColor=vec4(heaven(d,1.),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          return;}
          T=eye.z/-d.z;P0=eye.xy+d.xy*T;mp=T*pix/sqrt(max(-d.z,.012));V=-d;}
        float hz=tri>.5?exp(-T*hazeK):1.;
        if(plain>.5){vec3 pc=mix(vec3(.018,.085,.145),vec3(.03,.21,.25),shallow)*(amb+sunC*max(0.,sun.z)*.8);if(grid>.5)pc=lines(pc,P0,mp);gl_FragColor=vec4(mix(hor,pc,hz),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        return;}
        vec2 p=W(P0);float w=clamp(wind/9.,0.05,1.3);
        vec2 Q=vec2(1.,.5);vec4 a=S(off[0].xy+p*Q/38.),a2=S(off[0].zw-p.yx/61.),b=S(off[1].xy+p*Q/131.),b2=S(off[1].zw+p/203.+.3),c=S(off[2].xy+p/467.),d=S(off[3].xy+p/1900.),e=S(off[4].xy+p/9400.);
        float gust=.65+.7*d.a;
        // Rollers, the same ones the ships ride over, bent a little so that no crest is ruled with a straight edge.
        vec2 P=P0,gS=vec2(0.);float hS=0.,wob=(c.b-.5)*.9+(d.b-.5)*.8;for(int i=0;i<5;i++){float q=dot(sw[i].xy,P)+sw[i].z+wob;float wa=sw[i].w*(tri>.5?smoothstep(4.,12.,6.283/max(length(sw[i].xy),1e-4)/mp):1.);hS+=wa*cos(q);gS-=sw[i].xy*wa*sin(q);}
        float rel=clamp(hS/(hs*.5+.05),-1.4,1.4),big=smoothstep(3.5,6.,wind)*smoothstep(12.,5.,mp);
        // Light airs ruffle the surface only in patches.
        float air=rip*mix(smoothstep(.36,.62,d.a*.7+c.a*.3),1.,smoothstep(1.,3.5,wind));
        vec4 z=S(off[0].xy*3.+p*Q/12.667);vec2 s=((a.rg-.5)*.5+(a2.gr-.5)*.45+(z.rg-.5)*.6)*(.45+.4*w)+((b.rg-.5)*.22+(b2.rg-.5)*.2)*(.2+.8*w)+(c.rg-.5)*.16*w;s*=air*gust*.95*(1.-.93*smoothstep(3.,14.,mp));
        float ff=1.-.95*smoothstep(3.,14.,mp);float h=ff*air*((a.b-.5)*.4+(a2.b-.5)*.35+(z.b-.5)*.3+(b.b-.5)*.22+(b2.b-.5)*.2+(c.b-.5)*.2*w);
        vec2 sl=vec2(s.x*rot.x-s.y*rot.y,s.x*rot.y+s.y*rot.x)+gS*1.35;vec3 n=normalize(vec3(-sl,1.));
        vec3 deep=mix(vec3(.010,.052,.085),vec3(.03,.21,.23),shallow);deep=mix(deep,vec3(.035,.062,.072),cloud*.55);
        float sh=mix(1.,1.-smoothstep(.34,.70,texture2D(t,off[4].xy+p/9400.,3.5).a*.75+e.a*.25)*.5,1.-abs(cloud*2.-.9));sh=clamp(sh,0.,1.);
        vec3 L=amb+sunC*sh*max(0.,sun.z)*.8;
        vec3 col=deep*L*max(.46,1.+h*(.5+.5*w)+rel*big*.20-dot(gS,rot)*2.7*big)*(.92+.16*d.a);
        col+=vec3(.010,.050,.048)*L*big*smoothstep(.35,1.2,rel);
        col+=deep*sunC*sh*clamp(dot(n.xy,sun.xy)*3.4+.02,-.7,1.6)*1.1;
        col+=vec3(.012,.055,.055)*L*smoothstep(.08,.5,h)*(.3+w*.6);
        float fr=.022+.04*(1.-air)+.55*pow(1.-n.z,1.5);col+=sky*fr;
        if(tri>.5){vec3 nn=normalize(vec3(-sl*.8,1.));float cs=max(dot(nn,V),0.),F=.02+.98*pow(1.-cs,5.)/(1.+5.*w*(1.-smoothstep(0.,.25,V.z)));vec3 R=reflect(-V,nn);R.z=abs(R.z)+.02;col=mix(col,heaven(normalize(R),0.)*mix(1.,.72,cloud*.4),clamp(F,0.,.92));}
        vec3 Hv=normalize(V+vec3(sun.xy,max(.08,sun.z)));vec2 need=-Hv.xy/Hv.z;float rough=.0028+.012*w+min(mp,20.)*.0004;float gl=exp(-dot(sl-need,sl-need)/rough);col+=sunC*sh*gl*(.30+.5*smoothstep(1.5,.1,mp))*smoothstep(0.,.15,sun.z);
        float crest=(b.b*.55+b2.b*.3+c.b*.35+a.b*.12)*gust+rel*big*.17,cap=smoothstep(2.5,9.5,wind);
        float th=mix(1.06,.84,cap),br=a.a*.45+z.a*.35+S(off[0].xy*7.+p*Q/5.43).a*.2,f=smoothstep(th,th+.16,crest);f=smoothstep(.62-.24*f,.74-.16*f,br+.05)*smoothstep(0.,.25,f)*(.55+.45*f)*(wind>3.5?mix(1.,.30+.95*smoothstep(.36,.66,S(off[0].zw*3.+p.yx/9.).a*.55+z.a*.45),big):1.);
        float str=0.,bend=p.y+(c.b-.5)*15.+(b.b-.5)*4.+(b2.b-.5)*4.;if(wind>4.6){float lane=S(vec2(p.x/900.,bend/150.)+off[4].xy).a*.55+S(vec2(p.x/420.,bend/70.)+off[3].xy).a*.45;str=smoothstep(.50,.78,lane+(d.a-.5)*.25)*smoothstep(4.6,9.,wind)*smoothstep(.34,.70,a.a*.4+z.a*.35+b.a*.25)*smoothstep(9.,4.,mp);}
        // Spindrift: tops torn off and driven down the wind.
        float spin=0.;if(wind>6.5){spin=smoothstep(.48,.92,S(vec2(p.x/420.-blown*2.,bend/120.)).a*.55+S(vec2(p.x/180.-blown*5.,bend/52.)).a*.45+rel*.16)*smoothstep(6.5,10.,wind)*smoothstep(6.,2.,mp);}
        float far=smoothstep(3.,18.,mp);f=mix(f,cap*.10*(.6+.8*mix(d.a,.5,smoothstep(10.,40.,mp))),far);
        col=mix(col,vec3(.60,.69,.72)*L*.8,clamp(f*(.35+.5*cap)+str*(.24+.30*cap)+spin*.30,0.,.88));
        col*=.93+.14*e.a;if(grid>.5)col=lines(col,P0,mp);gl_FragColor=vec4(mix(hor,col,hz),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
  }
  /** Offsets are wrapped in double precision so the sea stays crisp far from the origin. */
  update(cx: number, cy: number, w: number, h: number, t: number, way: Seaway) {
    const wind = way.force, windDir = way.dir;
    const u = this.mat.uniforms, ux = Math.sin(windDir), uy = Math.cos(windDir), rx = cx * ux + cy * uy, ry = -cx * uy + cy * ux, fr = (v: number) => v - Math.floor(v);
    u.size.value.set(w, h); u.rot.value.set(ux, uy); u.wind.value = wind; u.mpp.value = w / innerWidth;
    const mpp = w / innerWidth; u.hs.value = way.hs; u.rip.value = 0.05 + 0.95 * smooth(0, 4.2, wind + 0.55 * Math.min(1, wind)); u.blown.value = fr(t * (0.09 + wind * 0.012));
    way.trains.forEach((q, i) => { const kx = q.k * Math.sin(q.dir), ky = q.k * Math.cos(q.dir), seen = clamp((6.2832 / q.k / mpp - 5) / 10, 0, 1); (u.sw.value[i] as THREE.Vector4).set(kx, ky, (kx * cx + ky * cy - q.w * t + q.ph) % 6.283185307, q.a * seen); });
    // The small stuff stays where it is and only shimmers: matching layers slide slowly against each other. If it all
    // travelled with the wind, every ship would look as if she were being dragged sideways. Only the rollers run.
    TILES.forEach((T, i) => { const o = u.off.value[i] as THREE.Vector4; if (i === 0) o.set(fr((rx - t * 0.6) / T), fr(ry * 0.5 / T), fr((-ry + t * 0.12) / 61), fr((-rx - t * 0.6) / 61)); else if (i === 1) o.set(fr((rx - t * 0.7) / T), fr((ry * 0.5 + t * 0.15) / T), fr((rx + t * 0.7) / 203), fr((ry - t * 0.15) / 203)); else o.set(fr(rx / T), fr(ry / T), 0, 0); });
  }
}

/** Kelvin wake, evaluated from the classical stationary-phase solution in ship coordinates. */
export function kelvinMaterial(tex: THREE.Texture) {
  return new THREE.ShaderMaterial({
    ...LAID, uniforms: { v: { value: 10 }, len: { value: 600 }, B: { value: 20 }, L: { value: 200 }, light: { value: new THREE.Color(1, 1, 1) }, curve: { value: 0 }, t: { value: tex }, mpp: { value: 1 }, k: { value: 1 }, /** metres run: the crests go along with the ship, the foam and the unevenness stay in the water and drop astern */ run: { value: 0 } },
    vertexShader: 'uniform float len,curve;varying vec2 q;void main(){q=vec2(-position.x*len,position.y*len*.42);vec2 p=vec2(-q.x,q.y+curve*q.x*q.x*.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.05,1.);}',
    fragmentShader: `precision highp float;uniform float v,len,B,L,mpp,k,run;uniform vec3 light;uniform sampler2D t;varying vec2 q;
    void main(){vec2 w=vec2(q.x-mod(run,49910.),q.y);float X=q.x+.001,Y=abs(q.y)+.02,D=X*X-8.*Y*Y;float g=9.81/(v*v);float lam=6.283/g;
      float edge=Y/(X*.3536);if(edge>1.12||X<.5)discard;float s=sqrt(max(D,0.));float a=0.,foam=0.;
      float t1=(X-s)/(4.*Y),t2=(X+s)/(4.*Y);
      float jog=(texture2D(t,w/70.).a-.5)*1.5;float p1=g*sqrt(1.+t1*t1)*(X+Y*t1),p2=g*sqrt(1.+t2*t2)*(X+Y*t2)+jog;
      float near=smoothstep(.60,.97,edge)*smoothstep(1.12,.98,edge)*(.45+1.1*texture2D(t,w/310.).a)*(.62+.76*texture2D(t,w/62.).a);
      float dl=6.283/(g*(1.+t2*t2));
      a+=cos(p2)*near*1.15*smoothstep(mpp*1.5,mpp*4.,dl);a+=cos(p1)*.34*smoothstep(1.05,.5,edge)*smoothstep(mpp*1.5,mpp*4.,lam);
      float fade=(1.+.8*smoothstep(L*.6,0.,X))/sqrt(1.+X/(L*.55))*smoothstep(len,len*.35,X)*smoothstep(0.,B*.6,X);
      a*=fade*smoothstep(2.5,11.,v)*k;
      float n=texture2D(t,w/23.).a,n2=texture2D(t,w/7.).a;
      foam=smoothstep(.86,.98,edge)*smoothstep(1.08,1.,edge)*smoothstep(L*1.1,0.,X)*smoothstep(.40,.62,n*.6+n2*.4+.12*cos(p2))*smoothstep(4.,13.,v)*k;
      float hi=max(a,0.),lo=max(-a,0.);float al=clamp(hi*.26+lo*.30+foam*.8,0.,.9);vec3 c=mix(mix(vec3(.004,.02,.03),vec3(.42,.52,.55),step(0.,a)),vec3(.8,.86,.88),clamp(foam*1.2,0.,1.))*light;
      gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  });
}

/** Foam clinging to the hull and thrown from the bow. */
export function skirtMaterial(tex: THREE.Texture) {
  return new THREE.ShaderMaterial({
    ...LAID, side: THREE.DoubleSide, uniforms: { v: { value: 10 }, B: { value: 20 }, time: { value: 0 }, light: { value: new THREE.Color(1, 1, 1) }, t: { value: tex }, k: { value: 1 }, sea: { value: 0.3 } },
    vertexShader: 'attribute vec2 s;uniform float v,B,sea;varying vec2 q;varying float o;void main(){q=position.xy;o=s.x;float a=1.-s.y;float bow=exp(-pow((a-.09)/.10,2.))*.62+smoothstep(.02,.9,a)*.24;float w=.5+B*(bow*clamp(v/15.,0.,1.25)+.05*sea);vec2 p=position.xy+vec2(-w*.45*step(.5,s.x),position.z*w*s.x);q=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,.06,1.);}',
    fragmentShader: `uniform sampler2D t;uniform float v,time,k,sea;uniform vec3 light;varying vec2 q;varying float o;void main(){vec2 f=vec2(q.x+time*v,q.y);float n=texture2D(t,f/19.).a*.6+texture2D(t,f.yx/6.3+.4).a*.4;float th=mix(.30,.68,o);float a=smoothstep(th,th+.2,n)*smoothstep(1.,.55,o)*(clamp(v/9.,0.,1.)*.95+sea*.3);gl_FragColor=vec4(vec3(.82,.88,.9)*light,a*k);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,
  });
}

/** Water breaking on a boat's sail or periscope: white at the leading edge, a collar down the sides, two short arms and a strip of foam astern. */
export function sailMaterial(tex: THREE.Texture) {
  return new THREE.ShaderMaterial({
    ...OVER, side: THREE.DoubleSide, uniforms: { x0: { value: 0 }, c: { value: 8 }, b: { value: 1 }, len: { value: 40 }, v: { value: 5 }, run: { value: 0 }, k: { value: 1 }, light: { value: new THREE.Color(1, 1, 1) }, t: { value: tex } },
    vertexShader: 'uniform float x0,c,b,len;varying vec2 q;void main(){float m=b*3.+1.;q=vec2((position.x+.5)*(len+m)-m,position.y*2.*(b*3.+1.+len*.4));gl_Position=projectionMatrix*modelViewMatrix*vec4(x0-q.x,q.y,.06,1.);}',
    fragmentShader: `uniform sampler2D t;uniform float c,b,len,v,run,k;uniform vec3 light;varying vec2 q;
    void main(){float X=q.x,Y=abs(q.y),s=clamp(v/7.,0.,1.3),f=X/c;
      float h=b*(f<.35?sqrt(max(0.,1.-(1.-f/.35)*(1.-f/.35))):pow(max(0.,1.-(f-.35)*(f-.35)/.4225),.6));
      vec2 u=vec2(X-run,q.y);float n=texture2D(t,u/11.).a*.5+texture2D(t,u.yx/3.7+.4).a*.3+texture2D(t,u/1.9+.2).a*.2;
      float r=length(vec2(max(-X,0.)*1.5,max(0.,Y-h)*(X<0.?.8:1.)))/(b*(.35+1.1*s)*exp(-max(X,0.)/(c*.45+1.))+.18+.12*b);
      float a=smoothstep(1.,.15,r)*step(X,c)*(.45+.8*s);
      float ya=b*(1.+.5*s)+X*.33,w=.16+.10*b+.045*X;a=max(a,step(0.,X)*exp(-(Y-ya)*(Y-ya)/(w*w))*exp(-X/(c*.9+v*1.1))*(.25+.7*s));
      float d=X-c*.75;a=max(a,step(0.,d)*smoothstep(1.,.3,Y/(b*.75+.12+d*.035))*exp(-d/(c*1.2+v*2.6))*(.35+.6*s));
      a*=smoothstep(len,len*.7,X);float th=mix(.80,.34,clamp(a,0.,1.));float o=smoothstep(th,th+.24,n)*smoothstep(0.,.25,a)*k;if(b>.5&&X>0.&&X<c)o*=smoothstep(h-.3,h-.05,Y);if(o<.01)discard;
      gl_FragColor=vec4(vec3(.82,.88,.9)*light,clamp(o,0.,.95));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  });
}

/** Turbulent wake left along the track actually sailed. */
export class WakeRibbon {
  mesh: THREE.Mesh; pts: { x: number; y: number; h: number; t: number; v: number; b: number }[] = []; N = 110; pos: Float32Array; at: Float32Array; mat: THREE.ShaderMaterial;
  constructor(tex: THREE.Texture) {
    this.pos = new Float32Array(this.N * 6); this.at = new Float32Array(this.N * 8);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('w', new THREE.BufferAttribute(this.at, 4).setUsage(THREE.DynamicDrawUsage));
    const ix: number[] = []; for (let i = 0; i < this.N - 1; i++) { const b = i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } g.setIndex(ix);
    this.mat = new THREE.ShaderMaterial({ ...LAID, side: THREE.DoubleSide, uniforms: { t: { value: tex }, light: { value: new THREE.Color(1, 1, 1) }, k: { value: 1 } },
      vertexShader: 'attribute vec4 w;varying vec4 q;void main(){q=w;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D t;uniform vec3 light;uniform float k;varying vec4 q;void main(){float u=abs(q.x),n=texture2D(t,vec2(q.y/41.,q.x*q.w/17.)).a*.42+texture2D(t,vec2(q.y/13.,q.x*q.w/6.)).a*.34+texture2D(t,vec2(q.y/4.6,q.x*q.w/2.3)).a*.24;float a=q.z;
        float th=mix(.66,.40,a*a);float f=smoothstep(th-.04,th+.26,n)*smoothstep(1.,.5,u)*a;float smoothW=smoothstep(1.,.5,u)*(.16+.2*a)*smoothstep(0.,.2,a);
        vec3 c=mix(vec3(.16,.33,.37),vec3(.8,.87,.89),clamp(f*1.4,0.,1.))*light;gl_FragColor=vec4(c,clamp(f*.78+smoothW,0.,.9)*k);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -6;
  }
  /** `x0` is where along her the wake starts, `k` how much of it there is, 0 while nothing of her breaks the surface. */
  update(x: number, y: number, h: number, v: number, t: number, B: number, L: number, cx: number, cy: number, k: number, x0 = -L * 0.44) {
    const life = 60 + L * 0.9, sx = x + Math.sin(h) * x0, sy = y + Math.cos(h) * x0, last = this.pts[0], q = v * k;
    if (!last && k > 0) for (let i = 1; i < 40; i++) { const d = i * L * 0.11; this.pts.push({ x: sx - Math.sin(h) * d, y: sy - Math.cos(h) * d, h, t: t - d / Math.max(1, v), v: q, b: B }); }
    if (!last || Math.hypot(sx - last.x, sy - last.y) > L * 0.11) { this.pts.unshift({ x: sx, y: sy, h, t, v: q, b: B }); if (this.pts.length > this.N - 1) this.pts.pop(); }
    const P = [{ x: sx, y: sy, h, t, v: q, b: B }, ...this.pts]; let run = -(x * Math.sin(h) + y * Math.cos(h)) % 41000;
    for (let i = 0; i < this.N; i++) {
      const p = P[Math.min(i, P.length - 1)], age = t - p.t, a = i >= P.length ? 0 : Math.max(0, 1 - age / life) * Math.min(1, p.v / 7) * Math.min(1, 0.35 + i), hw = p.b * 0.36 + Math.sqrt(Math.max(0, age * p.v)) * 0.34 * Math.sqrt(p.b / 12), nx = Math.cos(p.h), ny = -Math.sin(p.h);
      if (i) { const o = P[Math.min(i, P.length - 1) - 1] ?? p; run += Math.hypot(o.x - p.x, o.y - p.y); }
      for (const s of [0, 1]) { const k = s ? 1 : -1, j = (i * 2 + s) * 3, m = (i * 2 + s) * 4; this.pos[j] = p.x + nx * hw * k - cx; this.pos[j + 1] = p.y + ny * hw * k - cy; this.pos[j + 2] = 0.03; this.at[m] = k; this.at[m + 1] = run; this.at[m + 2] = a; this.at[m + 3] = hw; }
    }
    const g = this.mesh.geometry; g.attributes.position.needsUpdate = true; g.attributes.w.needsUpdate = true;
  }
}
