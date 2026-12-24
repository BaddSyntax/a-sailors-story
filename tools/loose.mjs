/* Finds parts of a ship that hang in the air: the drawn hull and its turning radars are cut into 0.3 m cells, and every group of cells that does not touch the ship is printed.
 *   node tools/loose.mjs id [id ...] | all [nation] | k/n (the k-th of n shares, to run two at once)
 * prints the cells of each piece and its place: x metres from amidships, y to port, z above water. A piece may lie hidden inside the hull: look at it before mending it. */
import { SHIPS } from '../src/sim/ships.ts';
import { buildHull } from '../src/render/hulls.ts';
const Q = 0.3, arg = process.argv.slice(2), [k, n] = (arg[0] ?? '').split('/').map(Number), every = Object.keys(SHIPS);
const ids = arg[0] === 'all' ? every.filter((i) => !arg[1] || SHIPS[i].nation === arg[1]) : n ? every.filter((_, i) => i % n === k) : arg;
for(const id of ids){ const c=SHIPS[id]; let h; try{h=buildHull(c)}catch(e){console.log(id,'ERR',e.message);continue} const V=new Map(); const parts=[]; 
 const add=(p,f)=>{ for(let i=0;i<p.length;i+=9){ const a=f(p[i],p[i+1],p[i+2]),b=f(p[i+3],p[i+4],p[i+5]),d=f(p[i+6],p[i+7],p[i+8]); const m=Math.max(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2]),Math.hypot(d[0]-b[0],d[1]-b[1],d[2]-b[2])); const s=Math.max(1,Math.ceil(m/(Q*0.9))); let prev=-1; const t=parts.length; parts.push(t); for(let u=0;u<=s;u++)for(let v=0;v<=s-u;v++){ const w=1-(u+v)/s,x=a[0]*w+b[0]*u/s+d[0]*v/s,y=a[1]*w+b[1]*u/s+d[1]*v/s,z=a[2]*w+b[2]*u/s+d[2]*v/s; if(z<-1.5) continue; const kx=(Math.round(x/Q)+600)*4000000+(Math.round(y/Q)+150)*2000+Math.round(z/Q)+100; V.set(kx,0); } } };
 add(h.geo.p,(x,y,z)=>[x,y,z]); for(const s of h.spins){ if(s.kind==='prop')continue; const A=s.rest-s.face||0,ca=Math.cos(s.kind==='search'?0:A),sa=Math.sin(s.kind==='search'?0:A); add(s.g.p,(x,y,z)=>[s.x+x*ca-y*sa,s.y+x*sa+y*ca,s.z+z]); }
 // flood
 const nb=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++)if(i||j||l)nb.push(i*4000000+j*2000+l); const comps=[]; for(const s of V.keys()){ if(V.get(s))continue; const st=[s]; V.set(s,1); let cnt=0,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]; while(st.length){ const q=st.pop(); cnt++; const x=Math.floor(q/4000000),r=q-x*4000000,y=Math.floor(r/2000),z=r-y*2000,p=[(x-600)*Q,(y-150)*Q,(z-100)*Q]; for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]);hi[i]=Math.max(hi[i],p[i])} for(const d of nb){ if(V.get(q+d)===0){V.set(q+d,1);st.push(q+d)} } } comps.push([cnt,lo,hi]); }
 comps.sort((a,b)=>b[0]-a[0]); const bad=comps.slice(1).filter(q=>q[0]>3); if(bad.length) console.log(id+': '+bad.slice(0,6).map(q=>`${q[0]}@x${q[1][0].toFixed(1)}..${q[2][0].toFixed(1)} y${q[1][1].toFixed(1)}..${q[2][1].toFixed(1)} z${q[1][2].toFixed(1)}..${q[2][2].toFixed(1)}`).join(' | ')+(bad.length>6?` +${bad.length-6}`:'')); }
console.log('END');
