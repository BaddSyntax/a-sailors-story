import type { Eye } from '../render/view.ts';
import { clamp, wrap } from '../sim/math.ts';

export type Look3 = 'top' | 'target' | 'back' | 'orbit' | 'free' | 'shot';
/** Something to look at: where it is, how big, and which way it goes. */
export interface Mark { x: number; y: number; z: number; size: number; hdg: number; /** climb, radians */ up?: number }
export const LOOKS: [Look3, string, string][] = [['top', 'Overhead', 'F1'], ['target', 'To target', 'F2'], ['back', 'From target', 'F3'], ['orbit', 'Around', 'F4'], ['free', 'Free look', 'F5'], ['shot', 'Follow shot', 'F6']];
const FOV = 45, LOW = 2;

/** The camera of the 3D views. Give it what is being looked at every frame and it says where the eye is. */
export class Rig {
  mode: Look3 = 'top'; /** round the unit: from which side, how high, and how far in lengths of it */ az = 0; el = 0.32; far = 1.7; /** moved off the middle, m */ px = 0; py = 0; pz = 0; /** the free eye */ fx = 0; fy = 0; fz = 40; yaw = 0; pitch = 0; /** what the eye did last */ last: Eye | null = null; private ox = 0; private oy = 0; private oz = 0; private ly = 0; private lp = 0; private fresh = true; private moving = new Set<string>();
  set(m: Look3, unit: Mark | null) {
    if (m === 'free') { const e = this.last ?? (unit ? { x: unit.x - 260, y: unit.y - 260, z: 110, yaw: Math.PI / 4, pitch: -0.28 } : null); if (e) { this.fx = e.x; this.fy = e.y; this.fz = e.z; this.yaw = e.yaw; this.pitch = e.pitch; } }
    if (m === 'orbit' && this.mode !== 'orbit') { this.az = this.last && this.mode !== 'top' ? this.last.yaw + Math.PI : (unit?.hdg ?? 0) + 0.75; this.el = 0.32; this.far = 1.7; }
    if (m === 'target' || m === 'back' || m === 'shot') { this.az = 0; this.el = 0; this.far = m === 'shot' ? 1 : 1.5; } this.px = this.py = this.pz = 0; this.fresh = this.mode === 'top' || m === 'shot' || this.mode === 'shot'; this.mode = m; if (m === 'top') this.last = null;
  }
  /** One finger or the left button. */
  drag(dx: number, dy: number) { const k = 0.0052; if (this.mode === 'free') { this.yaw -= dx * k * 0.55; this.pitch = clamp(this.pitch + dy * k * 0.55, -1.5, 1.3); } else { this.az += dx * k * (this.mode === 'orbit' ? 1 : 0.7); this.el = clamp(this.el + dy * k * 0.8, this.mode === 'orbit' ? 0.005 : -0.3, 1.5); } }
  /** Two fingers or the right button: slide the picture. */
  pan(dx: number, dy: number, pix: number) {
    const e = this.last; if (!e) return; const s = Math.sin(e.yaw), c = Math.cos(e.yaw), k = Math.max(0.02, e.d * pix); if (this.mode === 'free') { const m = Math.max(0.15, this.fz * pix * 2); this.fx -= dx * m * c; this.fy += dx * m * s; this.fz = clamp(this.fz + dy * m, LOW, 12000); return; }
    this.px -= dx * k * c; this.py += dx * k * s; const up = Math.cos(e.pitch); if (up > 0.75) this.pz = clamp(this.pz + dy * k, -30, 3000); else { this.px += dy * k * s; this.py += dy * k * c; }
  }
  /** Above 1 draws back, below 1 goes nearer. In free look the eye flies ahead or back. */
  zoom(f: number) { if (this.mode === 'free') this.fly(-Math.log(f) * Math.max(20, this.fz * 1.6), 0, 0); else this.far = clamp(this.far * f, 0.18, 60); }
  private fly(on: number, side: number, up: number) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), k = Math.cos(this.pitch); this.fx += on * s * k + side * c; this.fy += on * c * k - side * s; this.fz = clamp(this.fz + on * Math.sin(this.pitch) + up, LOW, 12000); }
  key(k: string, down: boolean) { if (/^(arrow(up|down|left|right)|pageup|pagedown)$/.test(k)) { if (down) this.moving.add(k); else this.moving.delete(k); return true; } return false; }
  step(dt: number, unit: Mark | null, target: Mark | null): Eye | null {
    if (this.mode === 'top') return null; const has = (k: string) => (this.moving.has(k) ? 1 : 0), side = has('arrowright') - has('arrowleft'), on = has('arrowup') - has('arrowdown'), rise = has('pageup') - has('pagedown');
    if (this.mode === 'free') { const v = Math.max(25, this.fz * 1.4) * dt; if (side || on || rise) this.fly(on * v, side * v, rise * v); return (this.last = { x: this.fx, y: this.fy, z: this.fz, yaw: this.yaw, pitch: this.pitch, fov: FOV, d: clamp(this.fz / Math.max(0.12, -Math.sin(this.pitch)), 20, 2500) }); }
    if (side || on) this.drag(-side * dt * 240, on * dt * 160); if (rise) this.zoom(Math.exp(-rise * dt));
    const a = this.mode === 'back' ? target : unit, b = this.mode === 'back' ? unit : this.mode === 'target' ? target : null; if (!a) return this.last; const R = Math.max(14, a.size) * this.far;
    let x: number, y: number, z: number, yaw: number, pitch: number, d = R; const cx = a.x + this.px, cy = a.y + this.py, cz = a.z + a.size * 0.045 + this.pz;
    if (this.mode === 'orbit') { x = cx + Math.sin(this.az) * Math.cos(this.el) * R; y = cy + Math.cos(this.az) * Math.cos(this.el) * R; z = cz + Math.sin(this.el) * R; yaw = Math.atan2(cx - x, cy - y); pitch = Math.atan2(cz - Math.max(LOW, z), Math.hypot(cx - x, cy - y)); }
    else {
      // Behind the near one, looking over it at the far one, which sits a little above the middle of the picture.
      const h = b ? Math.atan2(b.x - a.x, b.y - a.y) : a.hdg, shot = this.mode === 'shot', dir = h + this.az, up = clamp((shot ? 0.2 : 0.19) + this.el, 0.02, 1.45), q = shot ? 0.12 : 0.16; x = cx - Math.sin(dir + (this.az ? 0 : q)) * Math.cos(up) * R; y = cy - Math.cos(dir + (this.az ? 0 : q)) * Math.cos(up) * R; z = cz + Math.sin(up) * R; const zz = Math.max(LOW, z);
      if (b && !this.az) { const D = Math.hypot(b.x - x, b.y - y); yaw = Math.atan2(b.x - x, b.y - y); pitch = clamp(Math.atan2(b.z + 10 - zz, D) - 0.09, -1.2, 1.2); if (D < R * 2.5) { yaw = Math.atan2(cx - x, cy - y); pitch = Math.atan2(cz - zz, Math.hypot(cx - x, cy - y)); } }
      else { yaw = Math.atan2(cx - x, cy - y); pitch = Math.atan2(cz - zz, Math.hypot(cx - x, cy - y)) * (shot ? 0.8 : 0.45); }
    }
    z = Math.max(LOW, z); // Changes glide; what the unit itself does is followed at once.
    const tx = x - a.x, ty = y - a.y, tz = z - a.z; if (this.fresh || Math.hypot(tx - this.ox, ty - this.oy) > 9000) { this.ox = tx; this.oy = ty; this.oz = tz; this.ly = yaw; this.lp = pitch; this.fresh = false; } else { const k = 1 - Math.exp(-dt * 9); this.ox += (tx - this.ox) * k; this.oy += (ty - this.oy) * k; this.oz += (tz - this.oz) * k; this.ly += wrap(yaw - this.ly) * k; this.lp += (pitch - this.lp) * k; }
    return (this.last = { x: a.x + this.ox, y: a.y + this.oy, z: Math.max(LOW, a.z + this.oz), yaw: this.ly, pitch: this.lp, fov: FOV, d });
  }
}
