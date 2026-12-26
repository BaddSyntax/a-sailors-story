import { aimsOf } from './directors.ts';
import * as THREE from 'three';
import { Particles, PK } from './particles.ts';
import { LAID, OVER, Sea, WakeRibbon, kelvinMaterial, sailMaterial, skirtMaterial } from './sea.ts';
import { breaks } from './boatwaves.ts';
import { bubbles } from '../sim/subs.ts';
import { funnelSmoke } from './funnelsmoke.ts';
import { ShipModel, scorched } from './shipmodel.ts';
import type { World, Ev, Ship } from '../sim/world.ts';
import { clamp, DEG, lerp, smooth } from '../sim/math.ts';
import { vent } from '../sim/fires.ts';
import { LandingLayer } from './landinglayer.ts';
import { sun, windMs } from '../sim/weather.ts';
import { BowSea, felt, motion, seaway } from '../sim/seaway.ts';
import type { Seaway } from '../sim/seaway.ts';
import { hullAt } from '../sim/shipdef.ts';
import { mountModel } from './mounts.ts';
import { StreamLayer } from './streamlayer.ts';
import { SalvoLayer } from './salvolayer.ts';
import { AirLayer, drawZ } from './airlayer.ts';
import type { AirObj } from '../sim/missiles.ts';
import { plane } from './planes.ts';
import { HAZE, real } from './haze.ts';
import { ShotLayer } from './shotlayer.ts';

export interface Quality { pixel: number; shadow: number; particles: number; wakes: boolean; weatherFx: boolean; brightness: number; /** waves and glitter, or a flat blue plane */ water?: boolean }
export const QUALITY: Record<string, Quality> = {
  low: { pixel: 1, shadow: 0, particles: 900, wakes: true, weatherFx: true, brightness: 1 },
  medium: { pixel: 1.5, shadow: 1024, particles: 2200, wakes: true, weatherFx: true, brightness: 1 },
  high: { pixel: 2, shadow: 2048, particles: 4500, wakes: true, weatherFx: true, brightness: 1 },
  ultra: { pixel: 3, shadow: 4096, particles: 8000, wakes: true, weatherFx: true, brightness: 1 },
};
/** The sea about a submarine's sail: foam, waves, narrow wake, and the periscope pushed up through the surface. */
interface Boat { foam: THREE.Mesh; kel: THREE.Mesh; wake: WakeRibbon; scope: THREE.Mesh; run: number }
interface Vis { boat: Boat | null; m: ShipModel; wake: WakeRibbon; kel: THREE.Mesh; skirt: THREE.Mesh; smokeAcc: number; stem: BowSea; /** height of the deck at the stem */ free: number; wash: number; /** metres run since the last bubbles */ cavAcc: number; /** metres run in all, which carries the foam astern */ run: number }

/** An eye beside the ships instead of overhead: where it is, where it looks (radians, from north and up), its height of view, and how far off lies what it looks at. */
export interface Eye { x: number; y: number; z: number; yaw: number; pitch: number; fov: number; d: number }
/** The sea falls away with distance: how far a thing `d` m off has sunk for an eye `h` m up. */
const below = (d: number, h: number) => { const o = d - 3570 * Math.sqrt(Math.max(h, 1)); return o > 0 ? (o * o) / 12742000 : 0; };

const LAY = new THREE.PlaneGeometry(1, 1), TUBE = new THREE.CylinderGeometry(0.11, 0.15, 1, 10).rotateX(Math.PI / 2).translate(0, 0, 0.5);

export class View {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 600); x = 0; y = 0; mpp = 1; q: Quality;
  sea = new Sea(); parts: Particles; hemi = new THREE.HemisphereLight(0xffffff, 0x203040, 1); sunL = new THREE.DirectionalLight(0xffffff, 3); vis = new Map<number, Vis>(); w = 1; h = 1;
  overlay: THREE.Mesh; ovMat: THREE.ShaderMaterial; flash = new THREE.PointLight(0xffb060, 0, 260, 1.6); water = new THREE.Color(); lightC = new THREE.Color(); time = 0; shake = 0; /** seconds since the last simulation step */ lag = 0; lines = new StreamLayer(this); salvos = new SalvoLayer(this); air = new AirLayer(this); land = new LandingLayer(this); shots = new ShotLayer(this); /** null: the view from overhead */ eye: Eye | null = null; cam3 = new THREE.PerspectiveCamera(45, 1, 1, 120000); /** draw the grid of nautical miles */ grid = false; private pix = 0.001; private fwd = new THREE.Vector3(); private side3 = new THREE.Vector3(); glare = 0; wrecks: { x: number; y: number; z: number; vx: number; vy: number; t: number }[] = [];
  constructor(canvas: HTMLCanvasElement, q: Quality) {
    this.q = q; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.r.localClippingEnabled = true; /* asking for errors waits for the graphics card */ this.r.debug.checkShaderErrors = !!(import.meta as { env?: { DEV?: boolean } }).env?.DEV;
    this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.shadowMap.type = THREE.PCFShadowMap; this.parts = new Particles(this.sea.tex, q.particles);
    this.hemi.position.set(0, 0, 1); this.scene.add(this.sea.mesh, this.hemi, this.sunL, this.sunL.target, this.parts.mesh, this.flash);
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.ShadowMaterial({ opacity: 0.38, ...LAID, depthTest: true })); sp.receiveShadow = true; sp.renderOrder = -4; sp.name = 'seaShadow'; this.scene.add(sp);
    this.ovMat = new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, uniforms: { t: { value: this.sea.tex }, off: { value: new THREE.Vector2() }, size: { value: new THREE.Vector2() }, time: { value: 0 }, rain: { value: 0 }, snow: { value: 0 }, fog: { value: 0 }, mpp: { value: 1 }, light: { value: new THREE.Color() }, bolt: { value: 0 }, /** 1: not from overhead, so no drops are seen striking */ side: { value: 0 }, wind: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `precision highp float;uniform sampler2D t;uniform vec2 off,size,wind;uniform float time,rain,snow,fog,mpp,bolt,side;uniform vec3 light;varying vec2 v;
      float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      void main(){vec2 p=v*size;vec3 c=vec3(.62,.67,.70)*light;float a=0.;
        if(fog>0.){float n=texture2D(t,(off+p/2100.)).a*.6+texture2D(t,(off*3.+p/700.)).a*.4;a=fog*(.32+.75*smoothstep(.3,.7,n))*mix(.75,1.,smoothstep(.1,.9,length(v)*1.4));}
        vec2 s=v*size/mpp;
        if(rain>0.){for(int i=0;i<3;i++){float f=float(i);vec2 g=s/(46.+f*17.)+f*3.7;vec2 id=floor(g),q=fract(g)-.5;float tt=time*(2.2+f*.4)+h(id)*9.;float ph=fract(tt);vec2 o=vec2(h(id+floor(tt)),h(id+7.+floor(tt)))-.5;q-=o*.7;
            float ring=smoothstep(.022,0.,abs(length(q)-ph*.13))*(1.-ph);a=max(a,ring*rain*.42*(1.-side));
            vec2 d=normalize(wind+vec2(.3,-1.));vec2 k=s/(28.+f*11.)+d*-time*(15.+f*5.);k=vec2(dot(k,vec2(-d.y,d.x))*4.,dot(k,d)*.42);vec2 ki=floor(k),kf=fract(k)-.5;float on=step(.86,h(ki+f*31.));a=max(a,on*smoothstep(.12,0.,abs(kf.x))*smoothstep(.5,.1,abs(kf.y))*rain*.20);}}
        if(snow>0.){for(int i=0;i<4;i++){float f=float(i);vec2 g=(s+wind*time*(38.+f*14.)+vec2(sin(time*.8+f)*8.,0.))/(30.+f*19.)+f*5.3;vec2 id=floor(g),q=fract(g)-.5-(vec2(h(id),h(id+3.))-.5)*.75;a=max(a,smoothstep(.055+f*.006,.0,length(q))*snow*.8*step(.35,h(id+9.)));}c=mix(c,vec3(.92)*light,.6);}
        c+=bolt*vec3(.7,.75,.9);a=max(a,bolt*.35);a*=1.;gl_FragColor=vec4(c,clamp(a,0.,.92));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    });
    this.overlay = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.ovMat); this.overlay.frustumCulled = false; this.overlay.renderOrder = 50; this.scene.add(this.overlay); this.setQuality(q);
  }
  setQuality(q: Quality) {
    this.q = q; this.r.shadowMap.enabled = q.shadow > 0; this.sunL.castShadow = q.shadow > 0; this.parts.max = Math.min(q.particles, this.parts.A.length / 4);
    if (q.shadow) { this.sunL.shadow.mapSize.set(q.shadow, q.shadow); this.sunL.shadow.map?.dispose(); (this.sunL.shadow as { map: unknown }).map = null; this.sunL.shadow.bias = -0.0006; this.sunL.shadow.normalBias = 0.06; this.sunL.shadow.radius = 2; }
    this.resize();
  }
  resize() { this.w = innerWidth; this.h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, this.q.pixel)); this.r.setSize(this.w, this.h, false); }
  clear() { for (const v of this.vis.values()) this.drop(v); this.vis.clear(); this.air.clear(); this.lines.clear(); this.salvos.clear(); this.shots.clear(); this.land.clear(); this.wrecks.length = 0; this.glare = 0; this.parts.list.length = 0; }
  private drop(v: Vis) { this.scene.remove(v.m.root, v.wake.mesh, v.kel, v.skirt); v.m.dispose(); v.wake.mesh.geometry.dispose(); v.wake.mat.dispose(); (v.kel.material as THREE.Material).dispose(); (v.skirt.material as THREE.Material).dispose(); const b = v.boat; if (b) { this.scene.remove(b.foam, b.kel, b.wake.mesh); b.wake.mesh.geometry.dispose(); b.wake.mat.dispose(); for (const m of [b.foam, b.kel, b.scope]) (m.material as THREE.Material).dispose(); } }
  sx(x: number) { return this.w / 2 + (x - this.x) / this.mpp; }
  sy(y: number) { return this.h / 2 - (y - this.y) / this.mpp; }
  /** waves of this weather, and the clock they run by */ way: Seaway = seaway(3, 0); private seaT = 0;
  /** ship whose hangar is laid open */ hangarOf = -1;
  /** A second look at the sea in a window: its centre in the world, its scale, and its place on the screen. */ inset: { x: number; y: number; mpp: number; px: number; py: number; w: number; h: number; id: number } | null = null; private drawn = new Set<number>(); private second = false;
  private inInset(x: number, y: number, m = 0) { const q = this.inset; return !!q && Math.abs(x - q.x) < (q.w / 2) * q.mpp + m && Math.abs(y - q.y) < (q.h / 2) * q.mpp + m; }
  /** The finer of the two scales at which this spot is being looked at. */ private near(x: number, y: number) { const m = this.scaleAt(x, y); return this.inInset(x, y, 60) ? Math.min(m, this.inset!.mpp) : m; }
  /** Metres to a pixel at a place. */ scaleAt(x: number, y: number, z = 0) { const e = this.eye; return e ? Math.max(0.012, Math.hypot(x - e.x, y - e.y, z - e.z) * this.pix) : this.mpp; }
  /** Where a place shows on the screen; null if it is behind the eye. */
  proj(x: number, y: number, z = 0): { x: number; y: number; mpp: number } | null {
    const e = this.eye; if (!e) return { x: this.sx(x), y: this.sy(y), mpp: this.mpp }; const d = Math.hypot(x - e.x, y - e.y), p = new THREE.Vector3(x - this.x, y - this.y, z - below(d, e.z)).applyMatrix4(this.cam3.matrixWorldInverse); if (p.z > -0.5) return null; p.applyMatrix4(this.cam3.projectionMatrix); return { x: (p.x * 0.5 + 0.5) * this.w, y: (0.5 - p.y * 0.5) * this.h, mpp: this.scaleAt(x, y, z) };
  }
  /** Compass direction from the middle of the screen to something out of view, for a pointer at its edge. */
  toward(x: number, y: number) { const e = this.eye!, a = Math.atan2(x - e.x, y - e.y) - e.yaw; return Math.atan2(Math.sin(a), Math.cos(a)); }
  private aimCam(e: Eye) {
    const c = this.cam3, k = Math.cos(e.pitch); c.fov = e.fov; c.aspect = this.w / this.h; c.near = clamp(e.d * 0.01, 0.4, 12); c.far = 130000; c.up.set(0, 0, 1); c.position.set(e.x - this.x, e.y - this.y, e.z); this.fwd.set(Math.sin(e.yaw) * k, Math.cos(e.yaw) * k, Math.sin(e.pitch)); c.lookAt(c.position.x + this.fwd.x, c.position.y + this.fwd.y, c.position.z + this.fwd.z);
    c.updateProjectionMatrix(); c.updateMatrixWorld(); this.side3.set(Math.cos(e.yaw), -Math.sin(e.yaw), 0); this.pix = (2 * Math.tan((e.fov * DEG) / 2)) / this.h; this.mpp = clamp(e.d * this.pix, 0.03, 2.5);
  }
  worldAt(px: number, py: number) {
    const e = this.eye; if (e) { const q = new THREE.Vector3((px / this.w) * 2 - 1, 1 - (py / this.h) * 2, 0.5).unproject(this.cam3).sub(this.cam3.position).normalize(), t = Math.min(40000, q.z < -1e-4 ? e.z / -q.z : 40000); return { x: e.x + q.x * t, y: e.y + q.y * t }; }
    return { x: this.x + (px - this.w / 2) * this.mpp, y: this.y - (py - this.h / 2) * this.mpp }; }
  onScreen(x: number, y: number, m = 200) {
    const e = this.eye; if (e) { const dx = x - e.x, dy = y - e.y, d = Math.hypot(dx, dy); if (d < m + 60 + e.z) return true; if (d > 60000) return false; const k = Math.hypot(this.fwd.x, this.fwd.y) || 1, f = (dx * this.fwd.x + dy * this.fwd.y) / k, s = Math.abs(dx * this.side3.x + dy * this.side3.y); return Math.abs(e.pitch) > 0.9 || (f > -m && s < Math.max(0, f) * (this.w / this.h) * Math.tan((e.fov * DEG) / 2) * 1.5 + m) || (!this.second && this.inInset(x, y, Math.min(m, 200))); }
    return Math.abs(x - this.x) < (this.w / 2) * this.mpp + m && Math.abs(y - this.y) < (this.h / 2) * this.mpp + m || (!this.second && this.inInset(x, y, Math.min(m, 200))); }

  private get(s: Ship): Vis {
    let v = this.vis.get(s.id); if (v) return v;
    const m = new ShipModel(this.r, s.cls), kel = new THREE.Mesh(new THREE.PlaneGeometry(1, 2, 24, 1).translate(-0.5, 0, 0), kelvinMaterial(this.sea.tex)), skirt = new THREE.Mesh(m.assets.skirt, skirtMaterial(this.sea.tex));
    // Kelvin quad: x runs from the bow (0) astern (-1), y is -1..1.
    (kel.material as THREE.ShaderMaterial).side = THREE.DoubleSide;
    kel.frustumCulled = skirt.frustumCulled = false; kel.renderOrder = -7; skirt.renderOrder = -5; const wake = new WakeRibbon(this.sea.tex);
    /* what hangs in the air leaves no mark on the sea, not even a shadow */ if (s.cls.hover) m.root.traverse((q) => { q.castShadow = false; }); this.scene.add(m.root, wake.mesh, kel, skirt); v = { m, wake, kel, skirt, boat: null, smokeAcc: 0, stem: new BowSea(), free: Math.max(0.6, hullAt(s.cls, s.cls.L * 0.46).z), wash: 0, cavAcc: 0, run: 0 }; this.vis.set(s.id, v);
    const sail = m.assets.hull.sail; if (sail) {
      const b: Boat = (v.boat = { foam: new THREE.Mesh(LAY, sailMaterial(this.sea.tex)), kel: new THREE.Mesh(kel.geometry, kelvinMaterial(this.sea.tex)), wake: new WakeRibbon(this.sea.tex), scope: new THREE.Mesh(TUBE, new THREE.MeshStandardMaterial({ color: 0x565d60, roughness: 0.6 })), run: 0 });
      for (const o of [wake.mesh, kel, skirt, b.wake.mesh, b.kel, b.foam]) { Object.assign(o.material as THREE.Material, OVER); (o.material as THREE.Material).side = THREE.DoubleSide; o.frustumCulled = false; }
      wake.mesh.renderOrder = kel.renderOrder = 1; b.wake.mesh.renderOrder = b.kel.renderOrder = 2; skirt.renderOrder = b.foam.renderOrder = 3; b.scope.position.x = sail.scope; b.scope.castShadow = true; m.body.add(b.scope); this.scene.add(b.foam, b.kel, b.wake.mesh);
    }
    return v;
  }

  /** Build models and compile shaders before the battle starts, so nothing hitches when a ship appears. */
  preload(w: World) { for (const s of w.ships) this.get(s); this.ready = false; const n = ++this.turn, on = () => { if (n === this.turn) this.ready = true; }; this.r.compileAsync(this.scene, this.cam).then(on, on); }
  /** False while the graphics card is still at work on what `preload` asked for. */ ready = true; private turn = 0;

  /** Lighting from the time of day and the weather. */
  sky(w: World) {
    const s = sun(w.hour), day = smooth(-8 * DEG, 12 * DEG, s.alt), cl = w.weather.cloud, night = 1 - smooth(-9 * DEG, 0, s.alt), alt = Math.max(s.alt, 15 * DEG), mo = w.moon;
    const useMoon = s.alt < -4 * DEG, az = useMoon ? 2.4 : s.az, el = useMoon ? 50 * DEG : alt, dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.cos(az) * Math.cos(el), Math.sin(el));
    const warm = 1 - smooth(4 * DEG, 28 * DEG, s.alt), sc = useMoon ? new THREE.Color(0.45, 0.58, 0.85) : new THREE.Color(1, lerp(0.95, 0.62, warm), lerp(0.86, 0.32, warm));
    const flare = w.stars.reduce((m, q) => w.t < q.t0 || w.t > q.until ? m : Math.max(m, clamp(1.3 - Math.hypot(q.x - this.x, q.y - this.y) / 2100, 0, 1) * Math.min(1, (w.t - q.t0) / 1.5, (q.until - w.t) / 8)), 0) * Math.min(1, 1700 / (this.w * this.mpp * 0.5)), br = this.q.brightness * (1 + 2.2 * flare * night), si = (useMoon ? 0.10 + 0.32 * mo : 3.1 * smooth(-3 * DEG, 14 * DEG, s.alt)) * (1 - 0.85 * cl) * br, ai = lerp(0.20 + 0.14 * mo, 0.95 + 0.75 * cl, day) * br, ac = new THREE.Color(lerp(0.42, 0.80, day), lerp(0.55, 0.90, day), lerp(0.85, 1.0, day)).lerp(new THREE.Color(0.86, 0.9, 0.94), cl * 0.6 * day);
    this.sunL.color.copy(sc); this.sunL.intensity = si; this.sunL.position.copy(dir).multiplyScalar(300); this.hemi.color.copy(ac); this.hemi.groundColor.set(0x18242c); this.hemi.intensity = ai * 0.92;
    const u = this.sea.mat.uniforms; u.sun.value.copy(dir); u.sunC.value.copy(sc).multiplyScalar(si * 0.75); u.amb.value.copy(ac).multiplyScalar(ai * 1.15); u.sky.value.copy(ac).multiplyScalar(ai * 0.5); u.cloud.value = cl;
    const dep = w.bottom(this.x, this.y); u.shallow.value = Math.exp(-dep / 28); u.grid.value = this.grid ? 1 : 0; const md = (v: number) => ((v % 9260) + 9260) % 9260; u.gr.value.set(md(this.x), md(this.y));
    const e = this.eye, seeing = Math.max(500, w.weather.vis); u.tri.value = e ? 1 : 0; HAZE.uHazeK.value = u.hazeK.value = e ? 2.4 / seeing : 0;
    if (e) { const gray = new THREE.Color(0.62, 0.68, 0.74), z = u.zen.value as THREE.Color, h = u.hor.value as THREE.Color; z.setRGB(0.13, 0.30, 0.62).lerp(gray, cl * 0.7).multiply(ac).multiplyScalar(ai * 0.72); h.setRGB(0.60, 0.72, 0.80).lerp(gray, cl * 0.7).multiply(ac).multiplyScalar(ai * 0.66).add(sc.clone().multiplyScalar(si * 0.05 * (0.4 + warm * 1.6))); HAZE.uHaze.value.copy(h); u.pix.value = this.pix; u.eye.value.set(e.x - this.x, e.y - this.y, e.z); (u.inv.value as THREE.Matrix4).copy(this.cam3.matrixWorld).setPosition(0, 0, 0).multiply(this.cam3.projectionMatrixInverse); }
    this.lightC.copy(ac).multiplyScalar(ai * 0.42).add(sc.clone().multiplyScalar(si * 0.18 * Math.max(0.3, dir.z)));
    this.water.setRGB(0.012, 0.055, 0.082).multiplyScalar(0.25 + ai + si * 0.7); this.r.toneMappingExposure = lerp(1.5, 1.0, day) * (1 + night * 0.25);
    return { dir, day };
  }

  render(w: World, seen: (s: Ship) => boolean, dt: number, simDt: number, seenAir: (o: AirObj) => boolean = () => true) {
    const r = this.r, q = this.inset, eye = this.eye; real.on = !!eye; if (eye) this.aimCam(eye); this.drawn.clear(); r.setScissorTest(false); r.setViewport(0, 0, this.w, this.h); this.pass(w, seen, dt, simDt, seenAir); if (!q) return;
    const { x, y, mpp, w: W, h: H } = this; this.second = true; this.eye = null; real.on = false; this.x = q.x; this.y = q.y; this.mpp = q.mpp; this.w = q.w; this.h = q.h; r.setViewport(q.px, H - q.py - q.h, q.w, q.h); r.setScissor(q.px, H - q.py - q.h, q.w, q.h); r.setScissorTest(true);
    this.pass(w, (s) => s.id === q.id || seen(s), 0, simDt, seenAir); this.second = false; this.x = x; this.y = y; this.mpp = mpp; this.w = W; this.h = H; this.eye = eye; real.on = !!eye; r.setScissorTest(false);
  }
  /** Draw the sea once. In the second pass nothing moves on that has moved already. */
  private pass(w: World, seen: (s: Ship) => boolean, dt: number, step: number, seenAir: (o: AirObj) => boolean) {
    let simDt = this.second ? 0 : step;
    this.time += dt; const W = this.w * this.mpp, H = this.h * this.mpp, wv = windMs(w.weather.wind) * 0.55, wx = Math.sin(w.weather.dir) * wv, wy = Math.cos(w.weather.dir) * wv, { dir } = this.sky(w);
    const shx = this.shake > 0.01 ? (Math.random() - 0.5) * this.shake * this.mpp * 8 : 0, shy = this.shake > 0.01 ? (Math.random() - 0.5) * this.shake * this.mpp * 8 : 0; this.shake *= Math.exp(-dt * 7);
    this.cam.left = -W / 2 + shx; this.cam.right = W / 2 + shx; this.cam.top = H / 2 + shy; this.cam.bottom = -H / 2 + shy; this.cam.position.set(0, 0, 300); this.cam.updateProjectionMatrix();
    const force = this.q.water === false ? 0 : w.weather.wind; this.sea.mat.uniforms.plain.value = this.q.water === false ? 1 : 0; if (this.way.force !== force || this.way.dir !== w.weather.dir) this.way = seaway(force, w.weather.dir); this.seaT = (this.seaT + simDt) % 1e5; const blow = windMs(w.weather.wind);
    this.sea.update(this.x, this.y, W, H, this.seaT, this.way); const eye = this.eye; this.parts.mat.uniforms.tall.value = eye ? 1 : 0;
    const ext = eye ? clamp(eye.d * 1.3, 90, 420) : Math.min(Math.hypot(W, H) / 2 + 30, 420), sh = this.q.shadow > 0 && this.mpp < 1.4 && this.sunL.intensity > 0.05; this.sunL.castShadow = sh;
    if (sh) { const c = this.sunL.shadow.camera; c.left = c.bottom = -ext; c.right = c.top = ext; c.near = 10; c.far = 1100; this.sunL.position.copy(dir).multiplyScalar(550); c.updateProjectionMatrix(); }
    (this.scene.getObjectByName('seaShadow') as THREE.Mesh).visible = sh;
    for (const s of w.ships) {
      const gone = s.sunk && s.sinkT > 130, mp = this.scaleAt(s.x, s.y), px = s.cls.L / mp, drop = eye ? below(Math.hypot(s.x - eye.x, s.y - eye.y), eye.z) : 0; const see = !gone && seen(s) && this.onScreen(s.x, s.y, s.cls.L * 7) && px > 5;
      let v = this.vis.get(s.id); if (!see) { if (v) { v.m.root.visible = v.kel.visible = v.skirt.visible = v.wake.mesh.visible = false; if (v.boat) v.boat.foam.visible = v.boat.kel.visible = v.boat.wake.mesh.visible = false; } continue; }
      simDt = this.drawn.has(s.id) ? 0 : step; this.drawn.add(s.id); v = this.get(s); const rt = v.m.root, sea = w.weather.wind, X = s.x + Math.sin(s.hdg) * s.spd * this.lag, Y = s.y + Math.cos(s.hdg) * s.spd * this.lag, foils = s.cls.foil && !s.sunk ? clamp((s.spd / (s.cls.speed * 0.5144) - 0.35) / 0.3, 0, 1) : 0, mo = motion(this.way, s.cls, X, Y, s.hdg, s.spd, this.seaT, s.depth), calm = s.cls.hover ? 0 : 1 - 0.75 * foils;
      const dive = s.depth, sk = s.sunk ? s.sinkT : 0; rt.visible = true; rt.position.set(X - this.x, Y - this.y, -dive - (sk ? Math.pow(sk / 130, 1.7) * (s.cls.T + 34) : 0) + mo.heave * calm - s.flood.reduce((a, b) => a + b, 0) * 0.14 * s.cls.T + (s.cls.foil ?? 0) * foils - drop);
      rt.rotation.z = Math.PI / 2 - s.hdg;
      v.m.body.rotation.set(-clamp(mo.roll * calm + s.list * 0.6 + (s.rig?.heel ?? 0) + s.rudder * s.spd * 0.0035 + (sk ? (s.capsized ? Math.min(2.5, sk * 0.07) : Math.min(0.5, sk * 0.008)) * (s.list >= 0 ? 1 : -1) : 0), s.capsized ? -3.1 : -1.2, s.capsized ? 3.1 : 1.2), clamp(-mo.pitch * calm - s.trim * 0.25 + (sk ? Math.min(0.22, sk * 0.003) * (s.id % 2 ? 1 : -1) : 0), -0.4, 0.4), 0);
      v.m.pose(s.mounts, mp); v.m.turn(simDt, s.radarOn && s.radarOk && !s.sunk && !s.out, s.sunk || s.out ? [] : aimsOf(w, s), mp, s.sunk || s.out ? 0 : Math.max(-0.5, s.spd / (s.cls.speed * 0.5144))); if (v.m.floats && s.floats) { v.m.floats.root.visible = mp < 2.5 && !s.sunk; if (v.m.floats.root.visible) v.m.floats.pose(s.floats, simDt); } if (v.m.deck && s.deck) { const D = v.m.deck, open = this.hangarOf === s.id; if (D.hangar !== open) { D.hangar = open; v.m.hull.visible = !open; for (const q of v.m.spins) { q.im.scale.setScalar(open ? 0 : 1); q.tip?.scale.setScalar(open ? 0 : 1); } for (const g of v.m.groups) { g.base.visible = !open; if (g.barrel) g.barrel.visible = !open; if (g.lids) g.lids.visible = !open; } } D.root.visible = mp < 5 && (!s.sunk || rt.position.z + s.deck.spec.z > 0); if (D.root.visible) { D.steam?.light.copy(this.lightC); D.pose(s.deck, simDt); } } const u = v.m.u; u.uWater.value.copy(this.water); u.uDry.value = !s.sunk && dive < 0.5 ? 1 : 0; u.uWet.value = Math.max(w.weather.rain * 0.8, s.cls.maxDepth ? 0.35 : 0); u.uSnow.value = w.weather.snow * 0.7; u.uChar.value = clamp(1 - s.hp / s.maxHp, 0, 1) * 0.3; scorched(u, s); u.uLit.value = w.ships.some((o) => o.lightOn && !o.sunk && o.side !== s.side && o.targetId === s.id) ? 1.1 : s.lightOn ? 0.12 : 0;
      if (v.m.well && s.landing) { rt.position.z -= s.landing.low; v.m.well.root.visible = mp < 3 || !!s.landing.spec.ramp; v.m.well.pose(s.landing); }
      const br = v.boat && breaks(v.m.assets.hull.sail!, dive), k = (br ? br.hull : s.cls.hover ? 0 : clamp(1 - dive / 6, 0, 1)) * (s.sunk ? clamp(1 - sk / 30, 0, 1) : 1), vs = Math.abs(s.spd), wk = this.q.wakes && px > 14; v.run += vs * simDt; v.kel.visible = wk && k > 0 && vs > 2.5; v.skirt.visible = this.q.wakes && k > 0 && px > 30;
      if (v.kel.visible) { const m = (v.kel.material as THREE.ShaderMaterial).uniforms, len = s.cls.L * 5.5; m.v.value = vs; m.run.value = v.run; m.len.value = len; m.B.value = s.cls.B; m.L.value = s.cls.L; m.light.value.copy(this.lightC); m.curve.value = -(s.rudder / (s.cls.turn / 2)) * 0.9; m.mpp.value = mp; m.k.value = k * clamp(1 - Math.abs(s.rudder) * 0.4, 0, 1) * (1 - 0.6 * smooth(4.5, 9, sea)); v.kel.position.set(rt.position.x + Math.sin(s.hdg) * s.cls.L * 0.47, rt.position.y + Math.cos(s.hdg) * s.cls.L * 0.47, 0); v.kel.rotation.z = rt.rotation.z; }
      if (v.skirt.visible) { const m = (v.skirt.material as THREE.ShaderMaterial).uniforms; m.v.value = vs * (1 + 0.3 * clamp(mo.bow / 3, -1, 1)); m.B.value = s.cls.B; m.time.value = v.run / Math.max(1, vs); m.light.value.copy(this.lightC); m.k.value = k; m.sea.value = clamp(sea / 9, 0, 1); v.skirt.position.set(rt.position.x, rt.position.y, 0); v.skirt.rotation.z = rt.rotation.z; }
      v.wake.mesh.visible = this.q.wakes && px > 8; v.wake.mat.uniforms.light.value.copy(this.lightC); v.wake.update(s.x + Math.sin(s.hdg) * s.spd * this.lag, s.y + Math.cos(s.hdg) * s.spd * this.lag, s.hdg, vs, w.t, s.cls.B, s.cls.L, this.x, this.y, s.sunk || s.cls.hover ? 0 : br ? br.hull : 1);
      if (v.boat && br) this.sail(v.boat, br, s, v, vs, w.t, simDt, px, wk);
      this.weather(v, s, mo.bow, simDt, px, k, foils);
      if (v.m.rig && s.rig) { v.m.rig.root.visible = mp < 4; if (v.m.rig.root.visible) v.m.sail(s.rig, simDt, Math.hypot(...felt(blow, w.weather.dir, s.hdg, s.spd))); }
      const F = v.m.flags; F.root.visible = mp < 1.3 && dive < 0.5 && !s.sunk && this.hangarOf !== s.id; if (F.root.visible && simDt > 0) F.blow(dt, ...felt(blow, w.weather.dir, s.hdg, s.spd));
      if (simDt > 0) this.screws(v, s, simDt); if (simDt > 0) this.shipSmoke(v, s, simDt, wx, wy, dive);
    }
    simDt = this.second ? 0 : step; this.land.update(w, simDt); this.air.update(w, seenAir, simDt); this.lines.update(w, seen, simDt); this.salvos.update(w, seen, simDt); this.shots.update(w, !!eye, (id) => { const s = w.ships[id]; return !s || seen(s); }); this.falling(simDt); this.bursts(w, simDt);
    const o = this.ovMat.uniforms, fx = this.q.weatherFx; o.time.value = this.time; o.rain.value = fx ? w.weather.rain : 0; o.snow.value = fx ? w.weather.snow : 0; o.side.value = eye ? 1 : 0; o.fog.value = eye ? 0 : w.weather.fog; o.mpp.value = this.mpp; o.size.value.set(W, H); o.wind.value.set(wx * 0.12, wy * 0.12); o.light.value.copy(this.lightC); const fr = (v: number) => v - Math.floor(v); o.off.value.set(fr((this.x - wx * w.t) / 2100), fr((this.y - wy * w.t) / 2100));
    o.bolt.value *= Math.exp(-dt * 9); if (w.weather.kind === 'storm' && Math.random() < dt * 0.05) o.bolt.value = 0.8;
    this.glare *= Math.exp(-dt * 0.9); if (this.glare > 0.02) o.bolt.value = Math.max(o.bolt.value, this.glare);
    this.overlay.visible = w.weather.fog + w.weather.rain + w.weather.snow > 0.01 || o.bolt.value > 0.01;
    this.flash.intensity *= Math.exp(-dt * 11);
    this.parts.mat.uniforms.light.value.copy(this.lightC).multiplyScalar(1.25); this.parts.mat.uniforms.sun.value.set(dir.x, dir.y); this.parts.update(simDt, wx, wy, this.x, this.y); this.parts.mesh.visible = this.mpp < 40;
    this.r.render(this.scene, eye ? this.cam3 : this.cam);
  }

  /** Spray thrown aside when the bow comes down on a sea, and green water run in over the forecastle. */
  private weather(v: Vis, s: Ship, up: number, dt: number, px: number, k: number, foils: number) {
    const b = v.stem, u = v.m.u.uWash.value, c = s.cls; if (k < 0.5 || s.sunk || foils > 0.5) { u.z = 0; return; } const hit = b.step(dt, up, v.free, s.spd, c.L); v.wash = (v.wash + dt) % 4000;
    const show = clamp(b.level / 0.35, 0, 1); u.set(c.L * 0.5 - b.run, v.free, show, v.wash); if (show > 0) v.m.u.uWashB.value.set(c.L * 0.5 - b.tail, (hullAt(c, c.L * 0.22).z - v.free) / (c.L * 0.24), c.L * 0.46, b.level); if (hit < 0.06 || this.mpp > 3 || px < 60) return;
    const P = this.parts, R = Math.random, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), w = clamp(c.B * 0.055, 0.35, 1.6), n = Math.round((6 + hit * 34 + Math.max(0, hit - 1) * 40) * clamp(this.q.particles / 2200, 0.45, 1.3) * clamp(1.4 / this.mpp, 0.4, 1)), white: [number, number, number] = [0.4, 0.42, 0.42];
    for (const side of [1, -1]) for (let i = 0; i < n; i++) {
      const f = R(), lx = c.L * (0.48 - f * 0.09), ly = side * (hullAt(c, lx, true).hb + 0.4), out = side * (1.5 + 8 * hit * (0.3 + R())), on = s.spd * (0.6 + 0.35 * R()), x = s.x + lx * sn - ly * cs, y = s.y + lx * cs + ly * sn, V = { vx: on * sn - out * cs, vy: on * cs + out * sn, drag: 1.1 };
      if (i % 4) P.add(PK.SMOKE, x, y, w * 0.8, w * (1.8 + 6.5 * hit * R()), 1 + R() * 1.3 + hit * 0.9, white, 0.45 + 0.35 * hit, V); else P.add(PK.SPLASH, x, y, w * 0.4, w * (0.9 + 1.3 * hit), 0.8 + R() * 0.6, white, 0.35, V);
    }
    // Driven under: the whole forecastle goes white, and the cloud blows back over the ship.
    if (hit > 0.95) for (let i = 0; i < n; i++) { const lx = c.L * (0.5 - R() * 0.1), ly = (R() - 0.5) * 2 * hullAt(c, lx, true).hb, on = s.spd * (0.5 + 0.3 * R()); P.add(i % 3 ? PK.SMOKE : PK.SPLASH, s.x + lx * sn - ly * cs, s.y + lx * cs + ly * sn, w * 1.2, w * (3 + 4 * R()) * hit, 1.4 + R() * 1.4, white, 0.55, { vx: on * sn, vy: on * cs, drag: 0.6 }); }
    for (const side of [1, -1]) P.add(PK.FOAM, s.x + c.L * 0.4 * sn - side * c.B * 0.42 * cs, s.y + c.L * 0.4 * cs + side * c.B * 0.42 * sn, w * 1.5, w * (3 + 4 * hit), 5 + 5 * hit, [0.72, 0.8, 0.82], 0.6);
  }

  /** Splash, waves and wake of the sail, or of a periscope once the sail is under. */
  private sail(b: Boat, q: ReturnType<typeof breaks>, s: Ship, v: Vis, vs: number, t: number, dt: number, px: number, wk: boolean) {
    const on = q.k > 0.01 && !s.sunk && px > 14, rt = v.m.root, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), top = v.m.assets.hull.sail!.lead.at(-1)![0], c = q.c, h = s.depth + q.scope - top + 0.5; b.run = (b.run + dt * vs) % 4100;
    b.scope.visible = q.scope > 0 && !s.sunk && h > 0; if (b.scope.visible) { b.scope.position.z = top - 0.5; b.scope.scale.z = h; }
    b.foam.visible = on && vs > 0.3; b.kel.visible = on && wk && vs > 1; b.wake.mesh.visible = on;
    if (b.foam.visible) { const m = (b.foam.material as THREE.ShaderMaterial).uniforms; m.x0.value = q.x; m.c.value = c; m.b.value = q.b; m.len.value = c * 2.5 + 4 + vs * 3; m.v.value = q.mast ? Math.min(vs, 4) : vs * 1.15; m.run.value = b.run; m.k.value = Math.min(1, q.k * (q.mast ? 2.2 : 1.15)); m.light.value.copy(this.lightC); b.foam.position.set(rt.position.x, rt.position.y, 0); b.foam.rotation.z = rt.rotation.z; }
    if (b.kel.visible) { const m = (b.kel.material as THREE.ShaderMaterial).uniforms; m.v.value = Math.max(vs, 2); m.run.value = v.run; m.L.value = c * 2.2; m.len.value = q.mast ? 26 : 30 + c * 6; m.B.value = q.b * 2; m.light.value.copy(this.lightC); m.curve.value = -(s.rudder / (s.cls.turn / 2)) * 0.9; m.mpp.value = this.mpp; m.k.value = q.k * (q.mast ? 1.2 : 2.2) * (1 + 2 * clamp(1 - vs / 6, 0, 1)); b.kel.position.set(rt.position.x + sn * q.x, rt.position.y + cs * q.x, 0); b.kel.rotation.z = rt.rotation.z; }
    b.wake.mat.uniforms.light.value.copy(this.lightC); b.wake.update(s.x + sn * s.spd * this.lag, s.y + cs * s.spd * this.lag, s.hdg, vs * 1.6, t, q.b * 2, Math.max(c, 7), this.x, this.y, s.sunk ? 0 : q.k, q.x - c);
  }

  /** Bubbles streaming from each propeller that cavitates. The deeper it turns, the less of them is seen from above. */
  private screws(v: Vis, s: Ship, dt: number) {
    const k = bubbles(s), m = this.near(s.x, s.y); if (k <= 0 || m > 1.6 || s.cls.L / m < 40 || !this.q.wakes && m > 0.8) return; const step = (1.3 + 2.2 * m + s.cls.B * 0.08) / Math.max(0.35, this.q.particles / 4500); v.cavAcc += Math.abs(s.spd) * dt; if (v.cavAcc < step) return; const n = Math.min(3, Math.floor(v.cavAcc / step)); v.cavAcc %= step;
    const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), R = Math.random; for (const { s: q } of v.m.spins) if (q.kind === 'prop') { const seen = (s.depth > 3 ? 0.85 : 0.32) * Math.exp(-Math.max(0, s.depth - q.z - 2) / 15) * k; if (seen < 0.04) continue; const r = 0.6 + s.cls.B * 0.035; for (let i = 0; i < n; i++) { const x = q.x - 1 - i * step - R() * step, y = q.y + (R() - 0.5) * r; this.parts.add(PK.BUBBLE, s.x + x * sn - y * cs, s.y + x * cs + y * sn, r * 0.8, r * (1.9 + k * 2.2), 3 + k * 7, [0.7, 0.8, 0.81], seen, { spin: (R() - 0.5) * 0.4 }); } }
  }
  private shipSmoke(v: Vis, s: Ship, dt: number, wx: number, wy: number, dive: number) {
    if (dive > 2) return; const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), at = (lx: number, ly: number) => ({ x: s.x + lx * sn - ly * cs, y: s.y + lx * cs + ly * sn });
    if (!s.sunk && !s.out && s.fuel !== 0 && this.near(s.x, s.y) < 12) v.smokeAcc = funnelSmoke(this.parts, s.cls, v.m.assets.hull.funnels, at, v.smokeAcc, dt, { run: s.spd / (s.cls.speed * 0.5144), ask: s.throttle, over: Math.hypot(wx - sn * s.spd, wy - cs * s.spd), vx: sn * s.spd, vy: cs * s.spd, mpp: this.near(s.x, s.y), rich: clamp(this.q.particles / 2800, 0.4, 1.3) });
    if (s.fires.length && this.near(s.x, s.y) < 40) this.burning(v, s, dt, at, wx, wy);
    if (s.smokeOn && Math.random() < dt * 5) { const p = at(-s.cls.L * 0.3, 0); this.parts.add(PK.SMOKE, p.x, p.y, 6, 80 + Math.random() * 50, 70 + Math.random() * 50, [0.75, 0.75, 0.74], 0.85, { drag: 0.5, z: 8, vz: 0.6 }); }
  }

  /** Flames and smoke where it burns. A fire below shows as smoke out of the openings nearest to it, and a glow. */
  private burning(v: Vis, s: Ship, dt: number, at: (x: number, y: number) => { x: number; y: number }, wx: number, wy: number) {
    const P = this.parts, R = Math.random, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), fl = { vx: sn * s.spd + wx * 0.25, vy: cs * s.spd + wy * 0.25 }, sm = { vx: sn * s.spd * 0.7 + wx * 0.2, vy: cs * s.spd * 0.7 + wy * 0.2, drag: 0.7 }, far = clamp(1.6 / this.near(s.x, s.y), 0.35, 1), lift = { vz: 0, z: 0 }; Object.assign(fl, lift); Object.assign(sm, lift);
    s.fires.forEach((f) => {
      const n = (k: number) => { const e = k * dt * far; return Math.min(4, Math.floor(e) + (R() < e % 1 ? 1 : 0)); }, open = f.deck === 'open', r = 0.9 + f.size * 1.5; let x = f.x, y = f.y;
      if (!open) [x, y] = vent(s, f.x, f.y); { const z = hullAt(s.cls, clamp(x, -s.cls.L * 0.49, s.cls.L * 0.49)).z + (open ? 0.6 : 2.5); Object.assign(fl, { z, vz: 2.5 }); Object.assign(sm, { z: z + 1, vz: 3.2 }); P.base = z; }
      if (open) for (let k = n(7 + f.size * 5); k > 0; k--) { const a = R() * 6.28, q = Math.sqrt(R()) * r, p = at(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.7); P.add(PK.FIRE, p.x, p.y, 0.5 + r * 0.22, (0.7 + r * 0.55) * (0.8 + R() * 0.6), 0.35 + R() * 0.5, [1, 1, 1], 0.95, fl); }
      else if (f.size > 0.4) { for (let k = n(1.5 + f.size * 1.5); k > 0; k--) { const p = at(x + (R() - 0.5) * 3, y + (R() - 0.5)); P.add(PK.FIRE, p.x, p.y, 0.4, 0.7 + f.size * 0.4 * R(), 0.3 + R() * 0.3, [1, 0.9, 0.8], 0.75, fl); } }
      if (R() < dt * 9 * far) { const p = at(x, y); P.add(PK.FLASH, p.x, p.y, r * (open ? 3 : 1.8), r * (open ? 3.4 : 2.2), 0.3, [1, 0.42, 0.12], (open ? 0.2 : 0.16) * Math.min(1, 0.4 + f.size * 0.5), { vx: sn * s.spd, vy: cs * s.spd }); }
      // Oil and petrol burn black; paint, mattresses and doused fires smoke gray.
      const g = open && f.size > 0.8 ? 0.035 : f.size > 0.8 ? 0.06 : 0.17, e = n((open ? 1.4 : 2) + f.size * 1.6); for (let k = 0; k < e; k++) { const a = R() * 6.28, q = R() * r * 0.8, p = at(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.6); P.add(PK.SMOKE, p.x, p.y, 0.8 + r * 0.5, (4 + r * 3.4) * (0.8 + R() * 0.7), 6 + f.size * 4 + R() * 7, [g, g * 0.95, g * 0.91], Math.min(0.62, 0.32 + f.size * 0.16), sm); }
    }); P.base = 0;
  }

  /** Shot-down aircraft trail smoke until they hit the water. */
  /** Heavy shells burst at the end of their flight and leave a dark puff that hangs there. */
  private bursts(w: World, dt: number) {
    if (dt <= 0 || this.mpp > 16) return; const P = this.parts, R = Math.random; let n = 0;
    for (const p of w.tracers) { if (p.cal < 57 || p.z1 === undefined || p.t1 > w.t || p.t1 <= w.t - dt || !this.onScreen(p.x1, p.y1, 100) || n++ > 60) continue; const z = drawZ(Math.max(20, p.z1)), k = p.cal / 127; P.add(PK.FLASH, p.x1, p.y1, 2 + k * 3, 5 + k * 5, 0.12, [1, 0.78, 0.45], 0.9, { z }); for (let i = 0; i < 3; i++) P.add(PK.SMOKE, p.x1 + (R() - 0.5) * 4, p.y1 + (R() - 0.5) * 4, 1.6 + k * 1.5, 6 + k * 5 + R() * 4, 9 + R() * 8, [0.1, 0.1, 0.105], 0.65, { z, drag: 1 }); }
  }
  private falling(dt: number) { if (dt <= 0) return; const P = this.parts; for (const q of this.wrecks) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z -= (20 + q.t * 14) * dt; if (this.mpp < 12) { P.add(PK.SMOKE, q.x, q.y, 2, 10 + Math.random() * 8, 9 + Math.random() * 6, [0.07, 0.065, 0.06], 0.6, { drag: 0.8, z: q.z }); P.add(PK.FIRE, q.x, q.y, 1.6, 3, 0.3, [1, 1, 1], 0.9, { z: q.z }); } if (q.z <= 0) { P.add(PK.SPLASH, q.x, q.y, 3, 11, 3, [0.93, 0.97, 1], 1); P.add(PK.FOAM, q.x, q.y, 5, 16, 40, [0.65, 0.74, 0.76], 0.8); } } this.wrecks = this.wrecks.filter((q) => q.z > 0); }

  private nuke(x: number, y: number, z: number, kt: number) {
    const P = this.parts, R = Math.random, c = Math.cbrt(kt), f = 75 * Math.pow(kt, 0.4), under = z < 0, warm: [number, number, number] = [0.5, 0.42, 0.36], white: [number, number, number] = [0.9, 0.9, 0.9];
    if (!under) { this.glare = Math.max(this.glare, Math.min(7, (2500 * c) / Math.max(400, Math.hypot(x - this.x, y - this.y) - this.w * this.mpp * 0.5))); P.add(PK.FLASH, x, y, f * 6, f * 14, 2.6, [1, 0.9, 0.7], 1); for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = R() * f * 0.5; P.add(PK.FIRE, x + Math.cos(a) * d, y + Math.sin(a) * d, f * 0.5, f * (0.9 + R() * 0.7), 4 + R() * 5, [1, 1, 1], 1, { vx: Math.cos(a) * f * 0.08, vy: Math.sin(a) * f * 0.08 }); } }
    // Shock front over the water, then the cloud and the spreading base surge.
    P.add(PK.RING, x, y, f, f + 340 * 16, 16, [0.95, 0.97, 1], 0.85, { drag: 0 }); P.add(PK.RING, x, y, f * 0.5, f + 340 * 11, 11, white, 0.5);
    for (let i = 0; i < 70; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * f * (under ? 1.4 : 1), q = R(), s = f * (0.5 + R() * 0.7), vv = f * 0.035 * (0.4 + R()); P.add(PK.SMOKE, x + Math.cos(a) * d, y + Math.sin(a) * d, s * 0.7, s * (2.4 + R() * 1.4), 160 + R() * 240, under || q > 0.5 ? white : warm, 0.85, { vx: Math.cos(a) * vv, vy: Math.sin(a) * vv, drag: 0.05 }); }
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283, s = f * 0.7; P.add(PK.SMOKE, x + Math.cos(a) * f, y + Math.sin(a) * f, s * 0.5, s * 2, 60 + R() * 60, white, 0.55, { vx: Math.cos(a) * f * 0.14, vy: Math.sin(a) * f * 0.14, drag: 0.03 }); }
    if (under) for (let i = 0; i < 8; i++) P.add(PK.SPLASH, x + (R() - 0.5) * f * 0.4, y + (R() - 0.5) * f * 0.4, f * 0.2, f * (1 + R() * 0.8), 14 + R() * 8, [0.96, 0.98, 1], 1); P.add(PK.FOAM, x, y, f, f * 3, 200, [0.7, 0.78, 0.8], 0.9); this.shake = 3;
  }

  /** Turn simulation events into effects. */
  effect(e: Ev, w: World, wx = 0, wy = 0) {
    // Seen from the side everything has its height: the muzzle, the deck where a shell strikes, the burst in the sky.
    const zs = 'ship' in e && w.ships[e.ship] ? w.ships[e.ship] : null; this.parts.base = !this.eye ? 0 : e.k === 'muzzle' ? e.z + 1 + (e.gun.cal / 1000) * 50 * Math.sin(e.elev * DEG) * 0.8 : e.k === 'hit' ? Math.max(3, e.z) : e.k === 'explode' ? (e.dry || zs ? 7 : 1) : e.k === 'mlaunch' || e.k === 'rocket' ? (zs && !(e.k === 'mlaunch' && e.sub) ? hullAt(zs.cls, 0).z + 4 : 1) : e.k === 'flak' || e.k === 'airkill' ? Math.max(1, e.z) : e.k === 'chaff' ? 60 : e.k === 'dirt' || e.k === 'craft' ? 2 : e.k === 'takeoff' ? 12 : 0; this.draw(e, w, wx, wy); this.parts.base = 0;
  }
  private draw(e: Ev, w: World, wx: number, wy: number) {
    const P = this.parts, R = Math.random, mpp = 'x' in e ? this.near(e.x, e.y) : this.mpp;
    if (e.k === 'muzzle' && e.gun.rocket) {
      // Those fired at the shore and at ships are drawn by the rocket layer; one sent up at aircraft leaves a trail here.
      if (!e.aa || !this.onScreen(e.x, e.y, 400) || mpp > 12) return; const sn = Math.sin(e.dir), cs = Math.cos(e.dir), n = Math.min(10, e.gun.barrels); for (let i = 0; i < n; i++) { const a = (R() - 0.5) * 0.12, u = sn + cs * a, q = cs - sn * a; for (let k = 0; k < 9; k++) P.add(PK.SMOKE, e.x + u * k * 13, e.y + q * k * 13, 0.6, 2.4 + R() * 2, 2 + k * 0.25, [0.84, 0.84, 0.83], 0.3, { vx: u * 6, vy: q * 6, drag: 1 }); P.add(PK.FLASH, e.x + u * 40, e.y + q * 40, 1.4, 1.8, 0.4, [1, 0.72, 0.36], 0.9, { vx: u * 170, vy: q * 170 }); }
    } else if (e.k === 'muzzle') {
      if (!this.onScreen(e.x, e.y, 400) || mpp > 12) return; const s = w.ships[e.ship], g = e.gun, mm = mountModel(g.id, this.vis.get(e.ship)?.m.assets.hull.paint ?? 'USA'), sn = Math.sin(e.dir), cs = Math.cos(e.dir), k = g.cal / 100, by = mm.ys[e.barrel % Math.max(1, mm.ys.length)] ?? 0, reach = mm.tx + mm.muzzle * Math.cos(e.elev * DEG), mx = e.x + sn * reach - cs * by, my = e.y + cs * reach + sn * by, sv = [Math.sin(s.hdg) * s.spd, Math.cos(s.hdg) * s.spd];
      if (g.bolt) { P.add(PK.FLASH, mx, my, 4 + k * 2, 6 + k * 3, 0.2, g.bolt, 1); return; } P.add(PK.FLASH, mx, my, 5 + k * 9, 7 + k * 12, 0.10 + k * 0.03, [1.0, 0.55, 0.2], 0.6 + Math.min(1, k * 0.4));
      for (let i = 0; i < (g.cal > 100 ? 5 : 1); i++) { const d = (i + 0.6) * k * 1.4; P.add(PK.FIRE, mx + sn * d, my + cs * d, k * 0.9, k * (2.1 - i * 0.22), 0.09 + k * 0.035 + R() * 0.05, [1, 1, 1], 1, { vx: sv[0] + sn * k * 14, vy: sv[1] + cs * k * 14 }); }
      if (g.cal > 60) for (let i = 0; i < 3 + k * 2; i++) { const sp = (10 + R() * 34) * Math.sqrt(k), sd = (R() - 0.5) * 9 * Math.sqrt(k); P.add(PK.SMOKE, mx + sn * R() * k * 2, my + cs * R() * k * 2, k * 0.8, k * (4 + R() * 3.4), 3 + k * 1.6 + R() * 3, [0.34, 0.29, 0.235], 0.5, { vx: sv[0] + sn * sp - cs * sd, vy: sv[1] + cs * sp + sn * sd, drag: 1.7 }); }
      if (g.casing && mpp < 0.35 && (g.cal > 60 || R() < 0.25)) { const len = g.cal * 0.0035, b = g.cal > 100 ? 4.2 : 1, sd = by >= 0 ? 1 : -1; P.add(PK.CASING, e.x - sn * b, e.y - cs * b, Math.max(0.09, len), Math.max(0.09, len), g.cal > 100 ? 9 : 3, [0.75, 0.55, 0.22], 1, { vx: sv[0] - sn * (2 + R() * 2) - cs * sd * R() * 2, vy: sv[1] - cs * (2 + R() * 2) + sn * sd * R() * 2, spin: (R() - 0.5) * 14, drag: 0.05 }); }
      if (g.cal > 100 && mpp < 3) { this.flash.position.set(mx - this.x, my - this.y, 14); this.flash.intensity = Math.max(this.flash.intensity, 900 * k * k); if (g.cal > 250) this.shake = Math.min(1.1, this.shake + 0.28 / Math.max(0.4, mpp)); }
    } else if (e.k === 'splash') {
      if (!this.onScreen(e.x, e.y)) return; const k = e.cal / 100, r = 1.1 + k * 3.4; if (e.cal < 60 && (mpp > 1.5 || R() < 0.4)) return;
      P.add(PK.FOAM, e.x, e.y, r * 0.8, r * 2.1, 9 + k * 4, [0.72, 0.8, 0.82], 0.85); P.add(PK.SPLASH, e.x, e.y, r * 0.25, r * 1.25, 1.5 + k * 0.7, [0.95, 0.98, 1], 1); if (k > 1) { P.add(PK.SPLASH, e.x, e.y, r * 0.15, r * 0.8, 2.2 + k * 0.8, [1, 1, 1], 1); P.add(PK.RING, e.x, e.y, r * 0.5, r * 3.4, 2.4 + k * 0.4, [0.5, 0.62, 0.66], 0.22); }
    } else if (e.k === 'dirt') {
      if (!this.onScreen(e.x, e.y)) return; const k = e.cal / 100; if (e.cal < 60 && (mpp > 1.5 || R() < 0.5)) return; P.add(PK.FLASH, e.x, e.y, 2 + k * 5, 3 + k * 8, 0.13, [1, 0.65, 0.3], 0.9);
      for (let i = 0; i < 3 + k * 3; i++) { const a = R() * 6.28, q = R() * 13 * Math.sqrt(k); if (i % 3 === 0) P.add(PK.FIRE, e.x, e.y, k, k * (1.6 + R() * 1.6), 0.25 + k * 0.05, [1, 1, 1], 1, { vx: Math.cos(a) * q, vy: Math.sin(a) * q }); P.add(PK.SMOKE, e.x, e.y, k * 1.2, k * (4.5 + R() * 4), 5 + k * 2 + R() * 5, i % 2 ? [0.30, 0.25, 0.18] : [0.12, 0.11, 0.1], 0.65, { vx: Math.cos(a) * q * 0.7, vy: Math.sin(a) * q * 0.7, drag: 1.1 }); }
    } else if (e.k === 'craft') {
      if (!this.onScreen(e.x, e.y)) return; P.add(PK.FLASH, e.x, e.y, 5, 9, 0.18, [1, 0.6, 0.25], 0.9); for (let i = 0; i < (e.dead ? 9 : 3); i++) { const a = R() * 6.28, q = R() * 7; P.add(PK.FIRE, e.x, e.y, 1, 3 + R() * 3, 0.4 + R() * 0.4, [1, 1, 1], 1, { vx: Math.cos(a) * q, vy: Math.sin(a) * q }); P.add(PK.SMOKE, e.x, e.y, 2, 6 + R() * 6, 6 + R() * 6, [0.09, 0.085, 0.08], 0.7, { vx: Math.cos(a) * q * 0.5, vy: Math.sin(a) * q * 0.5, drag: 1 }); } P.add(PK.FOAM, e.x, e.y, e.len * 0.4, e.len, e.dead ? 45 : 12, [0.7, 0.78, 0.8], 0.85);
    } else if (e.k === 'hit') {
      if (!this.onScreen(e.x, e.y)) return; const k = e.cal / 100, s = w.ships[e.ship], vx = Math.sin(s.hdg) * s.spd, vy = Math.cos(s.hdg) * s.spd; P.add(PK.FLASH, e.x, e.y, 3 + k * 8, 4 + k * 11, 0.16 + k * 0.04, [1, 0.6, 0.25], 0.9);
      for (let i = 0; i < 1 + k * 3; i++) { const a = R() * 6.28, q = R() * 14 * Math.sqrt(k); P.add(PK.FIRE, e.x, e.y, k * 0.6, k * (1.4 + R() * 1.7), 0.25 + k * 0.1 + R() * 0.2, [1, 1, 1], 1, { vx: vx + Math.cos(a) * q, vy: vy + Math.sin(a) * q }); if (e.cal > 60) P.add(PK.SMOKE, e.x, e.y, k, k * (4 + R() * 4), 5 + k * 2 + R() * 4, [0.09, 0.085, 0.08], 0.7, { vx: vx + Math.cos(a) * q * 0.6, vy: vy + Math.sin(a) * q * 0.6, drag: 1.2 }); }
      if (e.cal > 250) this.shake = Math.min(1.4, this.shake + 0.5 / Math.max(0.5, mpp));
    } else if (e.k === 'explode') {
      const k = e.size; for (let i = 0; i < 8 + k * 3; i++) { const a = R() * 6.28, q = R() * 9 * k; if (k > 4 || i % 2) P.add(PK.FIRE, e.x, e.y, k * 1.5, k * (3 + R() * 4), 0.5 + R() * 0.12 * k, [1, 1, 1], 1, { vx: Math.cos(a) * q, vy: Math.sin(a) * q, drag: 1 }); P.add(PK.SMOKE, e.x, e.y, k * 2, k * (9 + R() * 7), 12 + k * 3 + R() * 10, [0.08, 0.075, 0.07], 0.75, { vx: Math.cos(a) * q * 0.7, vy: Math.sin(a) * q * 0.7, drag: 1 }); }
      if (!e.dry) { P.add(PK.SPLASH, e.x, e.y, k * 2, k * 8, 4, [0.95, 0.98, 1], 1); P.add(PK.SPLASH, e.x, e.y, k, k * 5, 5.5, [1, 1, 1], 1); P.add(PK.FOAM, e.x, e.y, k * 4, k * 12, 30, [0.7, 0.78, 0.8], 0.9); } P.add(PK.RING, e.x, e.y, k * 3, k * 26, 2.6, [0.8, 0.88, 0.9], 0.5); P.add(PK.FLASH, e.x, e.y, k * 12, k * 16, 0.4, [1, 0.6, 0.25], 1); this.shake = Math.min(2, this.shake + 0.3 * k);
    } else if (e.k === 'under') {
      const q = clamp(1.4 - e.depth / 160, 0.35, 1.2), r = Math.sqrt(e.charge) * 1.1 * q; P.add(PK.RING, e.x, e.y, r * 0.5, r * 4, 1.2, [0.7, 0.85, 0.88], 0.5); P.add(PK.SPLASH, e.x, e.y, r * 0.4, r * 1.5, 3.4, [0.93, 0.97, 1], 0.95); P.add(PK.SPLASH, e.x, e.y, r * 0.2, r * 0.9, 4.4, [1, 1, 1], 1); P.add(PK.FOAM, e.x, e.y, r, r * 2.2, 40, [0.65, 0.76, 0.78], 0.9); this.shake = Math.min(1, this.shake + 0.12);
    } else if (e.k === 'plop') {
      if (!this.onScreen(e.x, e.y) || mpp > 14) return; const r = Math.max(0.7 + e.r * 0.16, mpp * 1.5); P.add(PK.SPLASH, e.x, e.y, r * 0.3, r * 1.7, 1.5, [0.95, 0.98, 1], 1); P.add(PK.FOAM, e.x, e.y, r * 0.8, r * 2.2, 8, [0.74, 0.83, 0.85], 0.8); P.add(PK.RING, e.x, e.y, r * 0.5, r * 4, 1.8, [0.7, 0.82, 0.85], 0.35);
    } else if (e.k === 'rocket') {
      if (!this.onScreen(e.x, e.y) || mpp > 14) return; const s = w.ships[e.ship], bx = -Math.sin(e.dir), by = -Math.cos(e.dir), vx = Math.sin(s.hdg) * s.spd * 0.5, vy = Math.cos(s.hdg) * s.spd * 0.5; P.add(PK.FLASH, e.x, e.y, 3, 6, 0.16, [1, 0.7, 0.35], 0.9);
      for (let i = 0; i < 3; i++) { const q = 6 + R() * 14, a = (R() - 0.5) * 5; P.add(PK.SMOKE, e.x, e.y, 0.8, 3.5 + R() * 3.5, 3 + R() * 3, [0.82, 0.81, 0.79], 0.4, { vx: vx + bx * q - by * a, vy: vy + by * q + bx * a, drag: 1.4 }); }
    } else if (e.k === 'breach') {
      if (!this.onScreen(e.x, e.y, 300) || mpp > 10) return; const q = Math.sqrt(e.len / 5); P.add(PK.SPLASH, e.x, e.y, 1.2 * q, 7 * q, 2.4, [0.95, 0.98, 1], 1); P.add(PK.SPLASH, e.x, e.y, 0.7 * q, 4 * q, 3, [1, 1, 1], 1); P.add(PK.FOAM, e.x, e.y, 3 * q, 12 * q, 26, [0.72, 0.82, 0.84], 0.9); P.add(PK.RING, e.x, e.y, 2 * q, 22 * q, 2.4, [0.8, 0.9, 0.92], 0.5);
    } else if (e.k === 'nuke') this.nuke(e.x, e.y, e.z, e.kt);
    else if (e.k === 'mlaunch') {
      if (!this.onScreen(e.x, e.y, 400) || mpp > 14) return; const s = w.ships[e.ship], q = Math.sqrt(e.len / 5), bx = -Math.sin(e.dir), by = -Math.cos(e.dir), vx = Math.sin(s.hdg) * s.spd * 0.5, vy = Math.cos(s.hdg) * s.spd * 0.5; if (e.sub) { P.add(PK.SPLASH, e.x, e.y, 2, 9 * q, 2.6, [0.95, 0.98, 1], 1); P.add(PK.FOAM, e.x, e.y, 5, 15, 30, [0.7, 0.8, 0.82], 0.8); }
      P.add(PK.FLASH, e.x, e.y, 9 * q, 16 * q, 0.5, [1, 0.7, 0.35], 1); for (let i = 0; i < (e.len < 2 ? 4 : 13); i++) { const a = R() * 6.28, sp = (e.vls ? 9 : 5) * R() * q; P.add(PK.SMOKE, e.x, e.y, 1.5 * q, (6 + R() * 8) * q, 5 + R() * 8, [0.8, 0.79, 0.77], 0.42, { vx: vx + (e.vls ? Math.cos(a) * sp : bx * sp * 4 + Math.cos(a) * sp * 0.6), vy: vy + (e.vls ? Math.sin(a) * sp : by * sp * 4 + Math.sin(a) * sp * 0.6), drag: 1.1 }); if (i < 6) P.add(PK.FIRE, e.x, e.y, q, 4 * q, 0.35 + R() * 0.3, [1, 1, 1], 1, { vx: vx + (e.vls ? 0 : bx * 14), vy: vy + (e.vls ? 0 : by * 14) }); }
      if (mpp < 3) { this.flash.position.set(e.x - this.x, e.y - this.y, 12); this.flash.intensity = 1500; }
    } else if (e.k === 'flak') { if (!this.onScreen(e.x, e.y) || mpp > 16) return; const k = e.size; P.add(PK.FLASH, e.x, e.y, 3 + k * 4, 6 + k * 6, 0.14, [1, 0.75, 0.4], 0.9); for (let i = 0; i < 2 + k * 2; i++) P.add(PK.SMOKE, e.x + (R() - 0.5) * k * 4, e.y + (R() - 0.5) * k * 4, 1.5 + k, 4 + k * 4 + R() * 3, 7 + R() * 7, [0.12, 0.12, 0.12], 0.6, { drag: 1 }); }
    else if (e.k === 'airkill') {
      if (!this.onScreen(e.x, e.y, 600)) return; const q = e.plane ? 1.4 : 1, vx = Math.sin(e.hdg) * e.v * 0.5, vy = Math.cos(e.hdg) * e.v * 0.5; P.add(PK.FLASH, e.x, e.y, 10 * q, 20 * q, 0.25, [1, 0.7, 0.35], 1); for (let i = 0; i < 10; i++) { const a = R() * 6.28, d = R() * 16; P.add(PK.FIRE, e.x, e.y, 1.5, 4 * q + R() * 5, 0.5 + R() * 0.5, [1, 1, 1], 1, { vx: vx * 0.4 + Math.cos(a) * d, vy: vy * 0.4 + Math.sin(a) * d, drag: 1.5 }); P.add(PK.SMOKE, e.x, e.y, 2, 9 * q + R() * 8, 9 + R() * 8, [0.08, 0.075, 0.07], 0.7, { vx: vx * 0.4 + Math.cos(a) * d * 0.7, vy: vy * 0.4 + Math.sin(a) * d * 0.7, drag: 1.4 }); }
      if (e.plane) { this.wrecks.push({ x: e.x, y: e.y, z: Math.min(900, e.z), vx, vy, t: 0 }); if (mpp < 0.6) { const col = plane(e.type, 'flying').c; for (let i = 0; i < 9; i++) P.add(PK.CASING, e.x, e.y, 0.5 + R(), 0.5 + R(), 5, [col[0] * 1.5, col[1] * 1.5, col[2] * 1.5], 1, { vx: vx + (R() - 0.5) * 40, vy: vy + (R() - 0.5) * 40, spin: (R() - 0.5) * 18, drag: 0.8 }); } }
    } else if (e.k === 'decoy') {
      if (!this.onScreen(e.x, e.y, 400) || mpp > 12) return; const z = drawZ(e.z), sn = Math.sin(e.hdg), cs = Math.cos(e.hdg); for (let i = 0; i < e.n; i++) { const s = i % 2 ? 1 : -1, back = 8 + i * 9, x = e.x - sn * back + cs * s * 6, y = e.y - cs * back - sn * s * 6, vx = sn * e.v * 0.45 + cs * s * 14, vy = cs * e.v * 0.45 - sn * s * 14;
        if (e.heat) { P.add(PK.FLASH, x, y, Math.max(1.6, mpp * 3), Math.max(1, mpp * 2), 2.6, [1, 0.86, 0.6], 1, { z, vx, vy, vz: -7, drag: 0.7 }); for (let k = 0; k < 5; k++) P.add(PK.SMOKE, x, y, 0.6, 3.5 + mpp, 3 + R() * 2, [0.92, 0.92, 0.92], 0.35, { z, vx: vx * (0.25 + k * 0.15), vy: vy * (0.25 + k * 0.15), vz: -4, drag: 0.9 }); }
        else for (let k = 0; k < 9; k++) P.add(PK.SMOKE, x + R() * 4, y + R() * 4, 0.25 + mpp * 0.3, 2 + mpp, 4 + R() * 3, [0.93, 0.95, 1], 0.5, { z, vx: vx * 0.3 + (R() - 0.5) * 9, vy: vy * 0.3 + (R() - 0.5) * 9, vz: -2 + R() * 2, drag: 1.2 }); }
    } else if (e.k === 'chaff') { if (!this.onScreen(e.x, e.y, 500) || mpp > 12) return; const a0 = R() * 6.28; for (let j = 0; j < 3; j++) { const a = a0 + j * 2.1, d = 90 + R() * 120, x = e.x + Math.cos(a) * d, y = e.y + Math.sin(a) * d; for (let i = 0; i < 7; i++) P.add(PK.SMOKE, x + (R() - 0.5) * 26, y + (R() - 0.5) * 26, 4, 17 + R() * 12, 16 + R() * 10, [0.95, 0.96, 0.98], 0.4, { drag: 1 }); P.add(PK.FLASH, x, y, 6, 12, 0.2, [1, 0.8, 0.5], 0.8); } }
    else if (e.k === 'takeoff') { if (e.jet && mpp < 2) for (let i = 0; i < 8; i++) P.add(PK.SMOKE, e.x, e.y, 1.5, 5 + R() * 5, 3 + R() * 3, [0.92, 0.93, 0.95], 0.4, { vx: (R() - 0.5) * 6, vy: (R() - 0.5) * 6 }); }
    else if (e.k === 'plunge') { for (let i = 0; i < 7; i++) P.add(PK.SPLASH, e.x + (Math.random() - 0.5) * 9, e.y + (Math.random() - 0.5) * 9, 1.5, 9, 1.8 + Math.random(), [0.92, 0.96, 1], 0.8); P.add(PK.RING, e.x, e.y, 3, 26, 3.5, [0.85, 0.92, 0.95], 0.6); P.add(PK.FOAM, e.x, e.y, 4, 14, 9, [0.75, 0.84, 0.86], 0.6); }
    else if (e.k === 'buoy') { P.add(PK.SPLASH, e.x, e.y, 1, 5, 1.6, [0.9, 0.95, 1], 0.85); P.add(PK.RING, e.x, e.y, 2, 12, 3, [0.85, 0.92, 0.95], 0.5); }
    else if (e.k === 'launch') { P.add(PK.SPLASH, e.x, e.y, 1, 4, 1.5, [0.9, 0.95, 1], 0.8); }
    else if (e.k === 'sunk') { const s = w.ships[e.ship]; if (seen(s, this)) for (let i = 0; i < 24; i++) { const a = R() * 6.28, d = R() * s.cls.L * 0.4; P.add(PK.FOAM, s.x + Math.cos(a) * d, s.y + Math.sin(a) * d, 5, 14 + R() * 20, 60 + R() * 60, [0.6, 0.68, 0.7], 0.7); } }
    void wx; void wy;
  }
  /** `trail`: 0 for a battery, 1 for a thin line of bubbles, 2 for a wake that everybody sees. */
  torpedoTrack(x: number, y: number, trail: number) { const wake = trail > 1; if (!trail) return; if (!wake) { if (this.near(x, y) < 2 && this.onScreen(x, y)) this.parts.add(PK.BUBBLE, x, y, 0.35, 1.1, 9, [0.75, 0.88, 0.9], 0.45); return; } if (this.near(x, y) < 6 && this.onScreen(x, y)) this.parts.add(PK.FOAM, x, y, wake ? 0.9 : 0.4, wake ? 2.6 : 1, wake ? 34 : 7, [0.75, 0.85, 0.88], wake ? 0.75 : 0.25); }
}
const seen = (s: Ship, v: View) => v.onScreen(s.x, s.y);
