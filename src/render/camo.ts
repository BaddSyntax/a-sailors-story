import * as THREE from 'three';

/** Camouflage painted by the aircraft shader over parts in the top colour, so that it costs no triangles. pat: 0 broad blobs, 1 straight splinters, 2 small mottles, 3 bands across. */
export interface Camo { b: number; /** third colour */ c?: number; pat?: number; /** size of the patches, m */ size?: number; /** share of the second colour, 0 to 1 */ part?: number }
interface Row { a: THREE.Color; b: THREE.Color; c: THREE.Color; q: [number, number, number, number] }
const rows: Row[] = [], keys = new Map<string, number>();
/** Surface kind number for a paint scheme. Schemes must be registered while the modules load, before any material is made. */
export function camoKind(top: number, o: Camo): number {
  const k = JSON.stringify([top, o]); let i = keys.get(k); if (i === undefined) { i = rows.length; rows.push({ a: new THREE.Color(top), b: new THREE.Color(o.b), c: new THREE.Color(o.c ?? o.b), q: [o.pat ?? 0, o.size ?? 2.4, o.part ?? 0.5, o.c === undefined ? 0 : 1] }); keys.set(k, i); } return 100 + i;
}
/** The schemes as a little picture, a row for each: tables written into the shader itself are copied for every point drawn, which is very slow. */
let table: THREE.DataTexture | null = null;
export function camoTable(): THREE.DataTexture {
  if (table && table.image.height === Math.max(1, rows.length)) return table; const n = Math.max(1, rows.length), d = new Float32Array(n * 16); rows.forEach((r, i) => d.set([r.a.r, r.a.g, r.a.b, 0, r.b.r, r.b.g, r.b.b, 0, r.c.r, r.c.g, r.c.b, 0, ...r.q], i * 16));
  table = new THREE.DataTexture(d, 4, n, THREE.RGBAFormat, THREE.FloatType); table.needsUpdate = true; return table;
}
/** Shader text: the function that repaints one point. */
export function camoGLSL() {
  return `uniform highp sampler2D uCamo;
  vec3 camo(vec3 col,int i,vec3 p){vec4 q=texelFetch(uCamo,ivec2(3,i),0);vec3 A=texelFetch(uCamo,ivec2(0,i),0).rgb;vec2 u=vec2(p.x+p.z*.5,p.y+p.z*.35)/q.y;float a,b;
    if(q.x<.5){a=pn(u*1.+7.3)*.7+pn(u*2.1+3.1)*.3;b=pn(u*.9+31.7)*.7+pn(u*2.3+17.)*.3;}
    else if(q.x<1.5){vec2 c=vec2(u.x+floor(u.y*.7)*.63,u.y);a=abs(fract(c.x*.5+u.y*.35)-.5)+abs(fract(c.x*.31-u.y*.62+.2)-.5);b=fract(c.x*.37-u.y*.41);}
    else if(q.x<2.5){a=pn(u*3.+1.7)*.8+pn(u*7.)*.2;b=pn(u*3.3+23.);}
    else{a=abs(fract(u.x*.5+.28*sin(u.y*1.1))-.5)*2.;b=fract(u.x*.25);}
    float w=fwidth(a)*1.2+.004,m=smoothstep(1.-q.z-w,1.-q.z+w,a);vec3 t=mix(A,texelFetch(uCamo,ivec2(1,i),0).rgb,m);if(q.w>.5){float w2=fwidth(b)*1.2+.004;t=mix(t,texelFetch(uCamo,ivec2(2,i),0).rgb,smoothstep(.62-w2,.62+w2,b)*(1.-m));}
    return t*clamp(col.g/max(.001,A.g),.3,1.4);}`;
}
