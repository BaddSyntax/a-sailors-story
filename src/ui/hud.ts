import { drawLanding } from './landui.ts';
import type { View } from '../render/view.ts';
import { spot } from '../sim/command.ts';
import { cloudEcho, knows } from '../sim/ew.ts';
import type { Ship, World } from '../sim/world.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { clamp, DEG, KTS, wrap } from '../sim/math.ts';
import { RING_COLOR, rings } from './rings.ts';
import { km } from './foe.ts';
import { radarRange, sonarRange, eyeHeight, horizon } from '../sim/sensors.ts';
import { hullAt } from '../sim/ships.ts';
import { sweeping } from '../sim/undersea.ts';
import type { MslRun } from '../sim/missiles.ts';
import type { Plane } from '../sim/air.ts';

const FRIEND = '#8fd0ff', FOE = '#ff7b66', OWN = '#ffd98a';

/** 2D layer: symbols, arcs, tracks. Everything tactical that is not a picture of the sea. */
export class Hud {
  c: HTMLCanvasElement; g: CanvasRenderingContext2D; sweep = 0; blips = new Map<number, { t: number; b: number; d: number }>(); lastPing = 0; zoom = { radar: 0, sonar: 0 };
  constructor(c: HTMLCanvasElement) { this.c = c; this.g = c.getContext('2d')!; this.resize(); }
  resize() { const d = Math.min(2, devicePixelRatio || 1); this.c.width = innerWidth * d; this.c.height = innerHeight * d; this.g.setTransform(d, 0, 0, d, 0, 0); }

  private hull(v: View, s: Ship, x: number, y: number) { const g = this.g, k = 1 / v.mpp; g.save(); g.translate(v.sx(x), v.sy(y)); g.rotate(s.hdg - Math.PI / 2); g.beginPath(); for (let i = 0; i <= 20; i++) { const X = (i / 20 - 0.5) * s.cls.L * 0.999; g.lineTo(X * k, hullAt(s.cls, X).hb * k); } for (let i = 20; i >= 0; i--) { const X = (i / 20 - 0.5) * s.cls.L * 0.999; g.lineTo(X * k, -hullAt(s.cls, X).hb * k); } g.closePath(); g.restore(); }

  private symbol(v: View, s: Ship, x: number, y: number, col: string, label: string, live: boolean) {
    const g = this.g, px = s.cls.L / v.mpp, X = v.sx(x), Y = v.sy(y); if (X < -60 || Y < -60 || X > v.w + 60 || Y > v.h + 60) return;
    g.globalAlpha = live ? 1 : 0.5;
    if (px < 34) { g.save(); g.translate(X, Y); g.rotate(s.hdg); const n = { BB: 11, CV: 12, CG: 10, PG: 6, CA: 10, CL: 9, DD: 8, PT: 5, SS: 7, AK: 9 }[s.cls.type], w = n * (s.cls.type === 'AK' || s.cls.type === 'CV' ? 0.55 : 0.42); g.beginPath(); g.moveTo(0, -n * 1.25); g.quadraticCurveTo(w * 1.1, -n * 0.2, w * 0.8, n); g.lineTo(-w * 0.8, n); g.quadraticCurveTo(-w * 1.1, -n * 0.2, 0, -n * 1.25); g.fillStyle = col; g.strokeStyle = 'rgba(4,14,20,.9)'; g.lineWidth = 1.5; if (s.cls.type === 'SS') { g.fillStyle = 'rgba(6,18,26,.6)'; g.strokeStyle = col; } g.fill(); g.stroke(); g.restore(); g.strokeStyle = col; g.lineWidth = 1.4; const lead = (s.spd * 90) / v.mpp; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.sin(s.hdg) * lead, Y - Math.cos(s.hdg) * lead); g.stroke(); }
    g.font = '600 12px "Segoe UI",Roboto,sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.75)'; g.fillStyle = col; const dy = Math.max(24, Math.min(px * 0.5 * Math.abs(Math.cos(s.hdg)) + s.cls.B / v.mpp + 14, 200)); if (px < 700) { g.strokeText(label, X, Y + dy); g.fillText(label, X, Y + dy); }
    g.globalAlpha = 1;
  }

  /** Where a contact sits on screen, pinned to the edge with an arrow when it is out of view. */
  static pin(v: View, x: number, y: number) {
    const at = v.eye ? v.proj(x, y, 8) : null, way = v.eye ? v.toward(x, y) : 0, X = v.eye ? (at?.x ?? -1) : v.sx(x), Y = v.eye ? (at?.y ?? -1) : v.sy(y), small = v.w < 1000 || v.h < 520, port = v.w <= 640 && v.h > v.w, l = port ? 45 : small ? 250 : 252, r = v.w - (port ? 45 : small ? 185 : 285), t = port ? 250 : 74, b = v.h - (port ? 300 : small ? 165 : 215); if (X > 0 && X < v.w && Y > 0 && Y < v.h) return { x: X, y: Y, off: false, a: 0 };
    const cx = v.w / 2, cy = v.h / 2, dx = v.eye ? Math.sin(way) * 100 : X - cx, dy = v.eye ? -Math.cos(way) * 100 : Y - cy, k = Math.min(dx > 0 ? (r - cx) / dx : dx < 0 ? (l - cx) / dx : 9e9, dy > 0 ? (b - cy) / dy : dy < 0 ? (t - cy) / dy : 9e9); return { x: cx + dx * k, y: cy + dy * k, off: true, a: Math.atan2(dy, dx) };
  }

  /** Numbers along two edges for the grid lines, in nautical miles from the middle of the area. */
  private miles(v: View) {
    const g = this.g, px = 1852 / v.mpp, n = [1, 2, 5, 10, 20].find((q) => q * px > 56) ?? 50, m = 1852 * n; g.font = '10.5px "Segoe UI",Roboto,sans-serif'; g.fillStyle = 'rgba(200,226,230,.75)';
    g.textAlign = 'center'; for (let i = Math.ceil((v.x - (v.w / 2) * v.mpp) / m); v.sx(i * m) < v.w; i++) { const k = i * n; g.fillText(k ? `${Math.abs(k)}${k > 0 ? 'E' : 'W'}` : '0', v.sx(i * m), 11); }
    g.textAlign = 'left'; for (let i = Math.ceil((v.y - (v.h / 2) * v.mpp) / m); v.sy(i * m) > 0; i++) { const k = i * n; g.fillText(k ? `${Math.abs(k)}${k > 0 ? 'N' : 'S'}` : '0', 3, v.sy(i * m) - 3); }
  }

  draw(w: World, v: View, me: Ship | null, selected: number, watch: boolean) {
    const g = this.g; g.clearRect(0, 0, v.w, v.h); if (v.grid) this.miles(v);
    if (me && !me.sunk) {
      const X = v.sx(me.x), Y = v.sy(me.y);
      if (selected >= 0) this.arcs(v, me, selected, X, Y); if (this.rings) this.circles(v, me, X, Y);
      const od = w.boss >= 0 && me.order && me.order.kind !== 'withdraw' ? spot(w, me.order) : null; if (od) { const a = v.sx(od.x), b = v.sy(od.y), r = 11; g.strokeStyle = me.order!.done ? 'rgba(125,205,140,.8)' : 'rgba(255,190,80,.95)'; g.lineWidth = 2; g.beginPath(); g.moveTo(a, b - r); g.lineTo(a + r, b); g.lineTo(a, b + r); g.lineTo(a - r, b); g.closePath(); g.stroke(); g.setLineDash([3, 8]); g.lineWidth = 1; g.beginPath(); g.moveTo(X, Y); g.lineTo(a, b); g.stroke(); g.setLineDash([]); }
      if (me.waypoint) { const a = v.sx(me.waypoint.x), b = v.sy(me.waypoint.y); g.strokeStyle = 'rgba(255,217,138,.7)'; g.setLineDash([7, 7]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(X, Y); g.lineTo(a, b); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(a, b, 7, 0, 7); g.moveTo(a - 11, b); g.lineTo(a + 11, b); g.moveTo(a, b - 11); g.lineTo(a, b + 11); g.stroke(); }
      if (me.depth > 1.5) { this.hull(v, me, me.x, me.y); g.strokeStyle = OWN; g.lineWidth = 1.5; g.stroke(); }
      if (v.mpp > 12) { const r = horizon(eyeHeight(me)) / v.mpp; g.strokeStyle = 'rgba(233,228,212,.16)'; g.lineWidth = 1; g.beginPath(); g.arc(X, Y, r, 0, 7); g.stroke(); }
    }
    // Shells in flight.
    for (const p of w.shells) { if (w.t < p.t0 || (p.gun.rocket && v.mpp < 14)) continue; const k = (w.t - p.t0) / (p.t1 - p.t0), x = p.x0 + (p.x1 - p.x0) * k, y = p.y0 + (p.y1 - p.y0) * k; if (p.gun.cal < 60 && v.mpp > 8) continue; const X = v.sx(x), Y = v.sy(y); if (X < 0 || Y < 0 || X > v.w || Y > v.h) continue; const l = Math.max(3, Math.min(26, (p.shot.v * 0.022) / v.mpp)), a = Math.atan2(p.x1 - p.x0, p.y1 - p.y0); g.strokeStyle = p.gun.cal < 60 ? 'rgba(255,196,110,.85)' : 'rgba(255,240,214,.95)'; g.lineWidth = p.gun.cal > 250 ? 2.4 : 1.3; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - Math.sin(a) * l, Y + Math.cos(a) * l); g.stroke(); }
    for (const p of w.torps) { if (p.aliveT < 0) continue; const own = watch || (me && w.ships[p.from].side === me.side), near = me && Math.hypot(p.x - me.x, p.y - me.y) < (p.w.wake ? 2200 : 700) * Math.max(0.35, w.light); if (!own && !near) continue; const X = v.sx(p.x), Y = v.sy(p.y); g.strokeStyle = own ? '#bfe6ff' : '#ff5a44'; g.lineWidth = 2; const l = Math.max(9, 7 / v.mpp); g.beginPath(); g.moveTo(X, Y); g.lineTo(X - Math.sin(p.hdg) * l, Y + Math.cos(p.hdg) * l); g.stroke(); if (!own && v.mpp > 1) { g.beginPath(); g.arc(X, Y, 9, 0, 7); g.stroke(); } }
    for (const p of w.tracers) { if (w.t < p.t0 || v.mpp > 6) continue; const k = (w.t - p.t0) / (p.t1 - p.t0); if (k > 1) continue; const l = p.cal < 60 ? 0.12 : 0.03, X = v.sx(p.x0 + (p.x1 - p.x0) * k), Y = v.sy(p.y0 + (p.y1 - p.y0) * k); if (X < -50 || Y < -50 || X > v.w + 50 || Y > v.h + 50) continue; const k2 = Math.max(0, k - l); if (p.cal === 1) { g.strokeStyle = 'rgba(190,240,255,.55)'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(v.sx(p.x0), v.sy(p.y0)); g.lineTo(v.sx(p.x1), v.sy(p.y1)); g.stroke(); continue; } g.strokeStyle = p.cal < 60 ? 'rgba(255,186,96,.9)' : 'rgba(255,238,210,.8)'; g.lineWidth = p.cal < 60 ? 1.2 : 1.6; g.beginPath(); g.moveTo(X, Y); g.lineTo(v.sx(p.x0 + (p.x1 - p.x0) * k2), v.sy(p.y0 + (p.y1 - p.y0) * k2)); g.stroke(); }
    drawLanding(g, w, (x) => v.sx(x), (y) => v.sy(y), v.mpp, me?.side ?? 0, watch); this.air(w, v, me, watch);
    // Star shells: a pool of white light drifting down on a parachute.
    for (const q of w.stars) { if (w.t < q.t0 || w.t > q.until) continue; const X = v.sx(q.x), Y = v.sy(q.y), R = 1700 / v.mpp; if (X < -R || Y < -R || X > v.w + R || Y > v.h + R) continue; const k = Math.min(1, (w.t - q.t0) / 1.5, (q.until - w.t) / 8), gr = g.createRadialGradient(X, Y, 0, X, Y, R); gr.addColorStop(0, `rgba(255,250,226,${0.42 * k})`); gr.addColorStop(0.06, `rgba(240,240,220,${0.2 * k})`); gr.addColorStop(1, 'rgba(210,220,220,0)'); g.fillStyle = gr; g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); g.fillStyle = `rgba(255,255,244,${0.95 * k})`; g.beginPath(); g.arc(X, Y, Math.max(2.4, 4 / v.mpp), 0, 7); g.fill(); }
    // Mines this side has plotted.
    if (v.mpp < 26) for (const q of w.mines) { if (!(watch || (me && q.known[me.side]))) continue; const X = v.sx(q.x), Y = v.sy(q.y); if (X < -10 || Y < -10 || X > v.w + 10 || Y > v.h + 10) continue; const r = Math.min(6, Math.max(2.2, 9 / v.mpp)), side = me ? q.side === me.side : q.side === 0; g.strokeStyle = g.fillStyle = side ? 'rgba(143,208,255,.9)' : 'rgba(255,123,102,.95)'; g.lineWidth = 1.2; g.beginPath(); g.arc(X, Y, r * 0.6, 0, 7); g.fill(); g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * 0.7854; g.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); g.lineTo(X - Math.cos(a) * r, Y - Math.sin(a) * r); } g.stroke(); }
    // Sweep wires.
    if (v.mpp < 8) for (const s of w.ships) if (s.swept > 0 && !s.sunk && (watch || (me && s.side === me.side))) { const wd = (s.cls.sweep!.w / 2) * s.swept, L = s.cls.L / 2; g.strokeStyle = sweeping(s) ? 'rgba(255,217,138,.8)' : 'rgba(255,217,138,.4)'; g.lineWidth = 1.2; for (const q of [1, -1]) { const a = w.toWorld(s, -L, q * 2), b = w.toWorld(s, -L - 60 * s.swept, q * wd * 0.8), c = w.toWorld(s, -L - 420 * s.swept, q * wd); g.beginPath(); g.moveTo(v.sx(a.x), v.sy(a.y)); g.quadraticCurveTo(v.sx(b.x), v.sy(b.y), v.sx(c.x), v.sy(c.y)); g.stroke(); g.fillStyle = 'rgba(214,96,52,.95)'; g.beginPath(); g.arc(v.sx(c.x), v.sy(c.y), 3, 0, 7); g.fill(); } }
    // Searchlight beams.
    for (const s of w.ships) if (s.lightOn && !s.sunk && s.targetId >= 0) { const o = w.ships[s.targetId], a = Math.atan2(o.x - s.x, o.y - s.y), L = Math.hypot(o.x - s.x, o.y - s.y), X = v.sx(s.x), Y = v.sy(s.y), R = Math.min(9000, L * 1.15) / v.mpp, gr = g.createRadialGradient(X, Y, 0, X, Y, R); gr.addColorStop(0, 'rgba(225,238,255,.30)'); gr.addColorStop(1, 'rgba(225,238,255,.04)'); g.fillStyle = gr; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, R, a - Math.PI / 2 - 0.022, a - Math.PI / 2 + 0.022); g.closePath(); g.fill(); }
    const edge: { x: number; y: number }[] = [];
    for (const s of w.ships) {
      if (s.sunk) continue; const nm = s.name.replace(/^USS /, '');
      if (watch || (me && s.side === me.side)) { this.symbol(v, s, s.x, s.y, s === me ? OWN : s.side === 0 ? FRIEND : FOE, nm, true); if (watch && s.depth > 1.5) { this.hull(v, s, s.x, s.y); g.strokeStyle = s.side ? FOE : FRIEND; g.lineWidth = 1; g.stroke(); } continue; }
      if (!me) continue; const c = w.contact(me.side, s.id); if (!c || !knows(me, c)) continue; const age = w.t - c.t, x = c.x + c.vx * Math.min(age, 60), y = c.y + c.vy * Math.min(age, 60);
      const vis = c.src === 'visual' && c.live; this.symbol(v, s, vis ? s.x : x, vis ? s.y : y, FOE, vis ? nm : c.live ? `${c.src === 'radar' ? 'Radar' : c.src === 'esm' ? 'Radar emission' : 'Sonar'} contact` : `Lost ${Math.round(age / 60)} min`, c.live);
      const e = Hud.pin(v, x, y); if (e.off) { g.save(); g.translate(e.x, e.y); g.rotate(e.a); g.beginPath(); g.moveTo(13, 0); g.lineTo(-7, 9); g.lineTo(-3, 0); g.lineTo(-7, -9); g.closePath(); g.fillStyle = me.targetId === s.id ? '#ff5a44' : 'rgba(255,123,102,.65)'; g.strokeStyle = 'rgba(4,14,20,.8)'; g.lineWidth = 2; g.stroke(); g.fill(); g.restore(); g.font = '600 12px "Segoe UI",sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; const tx = `${vis ? nm + ' ' : ''}${(Math.hypot(x - me.x, y - me.y) / 1000).toFixed(1)} km`; let ly = e.y + 25; while (edge.some((q) => Math.abs(q.x - e.x) < 90 && Math.abs(q.y - ly) < 14)) ly += 14; edge.push({ x: e.x, y: ly }); g.strokeText(tx, e.x, ly); g.fillStyle = FOE; g.fillText(tx, e.x, ly); }
      if (!vis) { g.strokeStyle = 'rgba(255,123,102,.4)'; g.setLineDash([4, 5]); g.beginPath(); g.arc(v.sx(x), v.sy(y), Math.max(16, (c.err + (c.live ? 0 : age * 5)) / v.mpp), 0, 7); g.stroke(); g.setLineDash([]); }
      if (me.targetId === s.id) { const X = v.sx(vis ? s.x : x), Y = v.sy(vis ? s.y : y), r = Math.max(20, Math.min(170, (s.cls.L * 0.6) / v.mpp)); g.strokeStyle = '#ff5a44'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.7854; g.beginPath(); g.arc(X, Y, r, a - 0.35, a + 0.35); g.stroke(); } }
    }
    // Compass and scale bar.
    const nice = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000].find((q) => q / v.mpp > 70) ?? 100000, L = nice / v.mpp, bx = 14, by = watch ? v.h - 20 : v.w <= 640 && v.h > v.w ? (document.querySelector<HTMLElement>('#bats')?.offsetTop ?? v.h - 275) - 12 : (document.querySelector<HTMLElement>('.bl')?.offsetTop ?? v.h - 230) - 10; g.strokeStyle = 'rgba(233,228,212,.8)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx, by - 5); g.lineTo(bx, by); g.lineTo(bx + L, by); g.lineTo(bx + L, by - 5); g.stroke(); g.font = '12px "Segoe UI",sans-serif'; g.textAlign = 'left'; g.fillStyle = 'rgba(233,228,212,.9)'; g.fillText(nice >= 1000 ? `${nice / 1000} km` : `${nice} m`, bx + 5, by - 7);
  }

  /** Aircraft and missile symbols. A flight carries one label. */
  private air(w: World, v: View, me: Ship | null, watch: boolean) {
    const g = this.g, side = me?.side ?? 0, labelled = new Set<number>(); g.font = '600 11px "Segoe UI",Roboto,sans-serif'; g.textAlign = 'center';
    // Chaff clouds, towed arrays and refueling hoses.
    for (const c of w.clouds) if (watch || c.side === side) { const X = v.sx(c.x), Y = v.sy(c.y), r = Math.max(7, 70 / v.mpp); g.strokeStyle = `rgba(226,232,240,${0.15 + 0.5 * cloudEcho(w, c)})`; g.lineWidth = 1.2; g.setLineDash([2, 5]); g.beginPath(); g.arc(X, Y, r, 0, 7); g.stroke(); g.setLineDash([]); }
    for (const s of w.ships) if (s.tow > 0 && !s.sunk && (watch || s.side === side) && v.mpp < 14) { const a = w.toWorld(s, -s.cls.L / 2, 0), b = w.toWorld(s, -s.cls.L / 2 - 1700 * s.tow, 0), swing = (s.rudder ?? 0) * 220, X = v.sx(a.x), Y = v.sy(a.y); g.strokeStyle = 'rgba(160,214,240,.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo((X + v.sx(b.x)) / 2 + Math.cos(s.hdg) * swing / v.mpp, (Y + v.sy(b.y)) / 2 + Math.sin(s.hdg) * swing / v.mpp, v.sx(b.x), v.sy(b.y)); g.stroke(); }
    if (v.mpp < 2.5) for (const p of w.planes) if (p.hose && (watch || p.side === side)) { const t = w.planes.find((q) => q.uid === p.tanker); if (!t) continue; const nose = p.type.len * 0.45, tail = t.type.len * 0.5; g.strokeStyle = 'rgba(20,26,30,.9)'; g.lineWidth = Math.max(1, 0.25 / v.mpp); g.beginPath(); g.moveTo(v.sx(p.x + Math.sin(p.hdg) * nose), v.sy(p.y + Math.cos(p.hdg) * nose)); g.lineTo(v.sx(t.x - Math.sin(t.hdg) * tail), v.sy(t.y - Math.cos(t.hdg) * tail)); g.stroke(); }
    for (const b of w.buoys) if (watch || b.side === side) { const X = v.sx(b.x), Y = v.sy(b.y); if (X < 0 || Y < 0 || X > v.w || Y > v.h) continue; const hot = b.heard && w.t - b.heard.t < 6, col = hot ? '255,150,80' : '143,208,255', r = v.mpp > 60 ? 2 : 4.5;
      if (hot) { const k = (w.t % 3) / 3; g.strokeStyle = `rgba(${col},${0.8 * (1 - k)})`; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, r + 22 * k, 0, 7); g.stroke(); }
      g.fillStyle = `rgba(${col},${hot ? 0.95 : 0.35})`; g.strokeStyle = `rgba(${col},.95)`; g.lineWidth = 1.4; g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill(); g.stroke(); if (v.mpp > 60) continue; g.beginPath(); g.moveTo(X, Y - r); g.lineTo(X, Y - r - 7); g.stroke(); if (v.mpp < 20) { g.fillStyle = `rgba(${col},1)`; g.fillText(String(b.n), X + 11, Y - 4); } }
    // Helicopters with their sonar down.
    for (const p of w.planes) if (p.dip && (watch || p.side === side)) { const X = v.sx(p.x), Y = v.sy(p.y), R = Math.max(26, Math.min(170, 900 / v.mpp)); g.lineWidth = 1.6; for (const o of [0, 0.5]) { const k = (w.t / 2.6 + o) % 1; g.strokeStyle = `rgba(255,190,90,${0.6 * (1 - k)})`; g.beginPath(); g.arc(X, Y, R * k, 0, 7); g.stroke(); } }
    for (const o of [...w.planes, ...w.missiles]) {
      const mine = o.side === side, tr = w.airTracks[side].get(o.uid); if (!watch && !mine && !tr) continue; const X = v.sx(o.x), Y = v.sy(o.y); if (X < -20 || Y < -20 || X > v.w + 20 || Y > v.h + 20) continue; const col = mine ? FRIEND : FOE;
      if (o.kind === 'plane') {
        const p = o as Plane, px = p.type.len / v.mpp; if (px < 16) { const s = 6; g.save(); g.translate(X, Y); g.rotate(p.hdg); g.beginPath(); g.moveTo(0, -s * 1.2); g.lineTo(s, s * 0.8); g.lineTo(0, s * 0.25); g.lineTo(-s, s * 0.8); g.closePath(); g.fillStyle = col; g.strokeStyle = 'rgba(4,14,20,.9)'; g.lineWidth = 1.5; g.stroke(); g.fill(); g.restore(); }
        if (!labelled.has(p.flight.id)) { labelled.add(p.flight.id); const n = w.planes.filter((q) => q.flight === p.flight).length, t = `${mine || tr?.src === 'visual' || watch ? p.type.name.replace(/^\S+ /, '') : 'Aircraft'}${n > 1 ? ' ×' + n : ''}`; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.75)'; g.fillStyle = col; const dy = Math.max(18, px * 0.6 + 12); g.strokeText(t, X, Y + dy); g.fillText(t, X, Y + dy); }
      } else { const m = o as MslRun; if (m.w.len / v.mpp < 26) { const l = 7, sn = Math.sin(m.hdg), cs = Math.cos(m.hdg); g.strokeStyle = mine ? '#d6efff' : '#ff4a30'; g.lineWidth = m.air ? 1.6 : 2.6; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - sn * l * 1.6, Y + cs * l * 1.6); g.stroke(); if (!m.air) { g.beginPath(); g.moveTo(X + sn * 3, Y - cs * 3); g.lineTo(X - cs * 4 - sn * 4, Y - sn * 4 + cs * 4); g.lineTo(X + cs * 4 - sn * 4, Y + sn * 4 + cs * 4); g.closePath(); g.fillStyle = g.strokeStyle; g.fill(); } } if (!mine && !m.air && !watch) { g.strokeStyle = 'rgba(255,74,48,.8)'; g.lineWidth = 1.2; g.beginPath(); g.arc(X, Y, 11, 0, 7); g.stroke(); } }
      if (me && me.airPick === o.uid) { g.strokeStyle = '#ff5a44'; g.lineWidth = 2; g.strokeRect(X - 14, Y - 14, 28, 28); }
    }
  }

  private arcs(v: View, me: Ship, bi: number, X: number, Y: number) {
    const g = this.g, def = me.cls.batteries[bi], w = WEAPONS[me.cls.mounts[def.mounts[0]].w], reach = w.kind === 'gun' ? w.maxRange : w.kind === 'torp' || w.kind === 'msl' ? w.range : w.fwd ?? 110, R = reach / v.mpp, seen = new Set<string>();
    for (const mi of def.mounts) { const m = me.cls.mounts[mi], key = `${m.face}/${m.arc}`; if (seen.has(key)) continue; seen.add(key); if (me.mounts[mi].hp <= 0) continue; const a = me.hdg + m.face * DEG - Math.PI / 2; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, R, a - m.arc * DEG, a + m.arc * DEG); g.closePath(); g.fillStyle = 'rgba(255,217,138,.045)'; g.fill(); g.strokeStyle = 'rgba(255,217,138,.32)'; g.lineWidth = 1; g.stroke(); }
    g.setLineDash([3, 6]); for (const mi of def.mounts) { const m = me.mounts[mi]; if (m.hp <= 0) continue; const md = me.cls.mounts[mi], sn = Math.sin(me.hdg), cs = Math.cos(me.hdg), px = v.sx(me.x + md.x * sn - md.y * cs), py = v.sy(me.y + md.x * cs + md.y * sn), a = me.hdg + m.brg; g.strokeStyle = m.onTarget ? (m.load <= 0 ? 'rgba(127,230,150,.75)' : 'rgba(255,217,138,.5)') : 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.sin(a) * Math.min(R, 2600), py - Math.cos(a) * Math.min(R, 2600)); g.stroke(); } g.setLineDash([]);
    const b = me.bats[bi]; if (b.aim) { const x = v.sx(b.aim.x), y = v.sy(b.aim.y); g.strokeStyle = '#ff5a44'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 10, 0, 7); g.moveTo(x - 15, y); g.lineTo(x + 15, y); g.moveTo(x, y - 15); g.lineTo(x, y + 15); g.stroke(); }
  }

  /** Circles for everything the ship can reach, each with its name on the rim. */ rings = false;
  private circles(v: View, me: Ship, X: number, Y: number) {
    const g = this.g, l = rings(me); g.font = '600 11.5px "Segoe UI",Roboto,sans-serif'; g.textAlign = 'center'; const put: { x: number; y: number; w: number }[] = [];
    const boxes = [...document.querySelectorAll('.tl,.tc,.tr,.tv,.br,.bats,.bl,.airp')].map((e) => e.getBoundingClientRect()).filter((o) => o.width > 0); // keep the names clear of the panels
    l.forEach((q, i) => {
      const R = q.r / v.mpp, col = RING_COLOR[q.kind]; if (R < 14 || R > Math.hypot(v.w, v.h) * 1.5) return; g.strokeStyle = `rgba(${col},.8)`; g.lineWidth = 1.5; g.setLineDash(q.kind === 'air' ? [10, 5] : q.kind === 'sub' ? [2, 5] : q.kind === 'sense' ? [2, 10] : []); g.beginPath(); g.arc(X, Y, R, 0, 7); g.stroke(); g.setLineDash([]);
      const t = `${q.label}, ${km(q.r)}`, tw = g.measureText(t).width + 12; let spot: { x: number; y: number; w: number } | null = null;
      for (let k = 0; k < 24 && !spot; k++) { const a = -0.5 + ((k + 1) >> 1) * (k % 2 ? 0.26 : -0.26) + (i % 3) * 0.12, x = X + Math.cos(a - 1.2) * R, y = Y + Math.sin(a - 1.2) * R; if (x > tw / 2 + 6 && x < v.w - tw / 2 - 6 && y > 20 && y < v.h - 20 && !boxes.some((o) => x + tw / 2 > o.left && x - tw / 2 < o.right && y + 10 > o.top && y - 10 < o.bottom) && !put.some((o) => Math.abs(o.x - x) < (o.w + tw) / 2 && Math.abs(o.y - y) < 19)) spot = { x, y, w: tw }; }
      if (!spot) return; put.push(spot); g.fillStyle = 'rgba(6,18,26,.82)'; g.fillRect(spot.x - tw / 2, spot.y - 9, tw, 18); g.fillStyle = `rgb(${col})`; g.fillText(t, spot.x, spot.y + 4);
    });
  }
  /** The target window: what is flying at the target, and what each hit just did. */
  window(w: World, v: View, me: Ship) {
    const q = v.inset, g = this.g; if (!q) return; const X = (x: number) => q.px + q.w / 2 + (x - q.x) / q.mpp, Y = (y: number) => q.py + q.h / 2 - (y - q.y) / q.mpp; g.save(); g.beginPath(); g.rect(q.px, q.py, q.w, q.h); g.clip(); g.clearRect(q.px, q.py, q.w, q.h);
    const dash = (x: number, y: number, a: number, l: number, c: string, wd: number) => { g.strokeStyle = c; g.lineWidth = wd; g.beginPath(); g.moveTo(X(x), Y(y)); g.lineTo(X(x) - Math.sin(a) * l, Y(y) + Math.cos(a) * l); g.stroke(); };
    for (const p of w.shells) { if (w.t < p.t0) continue; const k = (w.t - p.t0) / (p.t1 - p.t0); dash(p.x0 + (p.x1 - p.x0) * k, p.y0 + (p.y1 - p.y0) * k, Math.atan2(p.x1 - p.x0, p.y1 - p.y0), p.gun.cal < 60 ? 7 : 14, p.gun.cal < 60 ? 'rgba(255,196,110,.9)' : 'rgba(255,240,214,.95)', p.gun.cal > 250 ? 2.6 : 1.5); }
    for (const p of w.torps) if (p.aliveT > 0 && w.ships[p.from].side === me.side) dash(p.x, p.y, p.hdg, Math.max(9, 7 / q.mpp), '#bfe6ff', 2);
    for (const m of w.missiles) if (!m.dead && (m.side === me.side || w.airTracks[me.side].get(m.uid)?.live)) dash(m.x, m.y, m.hdg, Math.max(12, m.w.len / q.mpp), m.side === me.side ? '#d6efff' : '#ff4a30', 2.4);
    for (const p of w.tracers) { if (w.t < p.t0 || p.t1 <= w.t) continue; const k = (w.t - p.t0) / (p.t1 - p.t0); dash(p.x0 + (p.x1 - p.x0) * k, p.y0 + (p.y1 - p.y0) * k, Math.atan2(p.x1 - p.x0, p.y1 - p.y0), 7, 'rgba(255,186,96,.9)', 1.2); }
    g.font = '600 11.5px "Segoe UI",Roboto,sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.85)'; const o = w.ships[q.id], rows: number[] = [];
    if (o) for (let i = w.strikes.length - 1; i >= 0 && rows.length < 4; i--) { const k = w.strikes[i], age = w.t - k.t; if (age > 5) break; if (k.ship !== q.id || k.by !== me.id) continue; const p = w.toWorld(o, k.x, k.y), t = k.need >= 5 ? (k.pen ? `Through ${Math.round(k.need)} mm` : `Stopped by ${Math.round(k.need)} mm`) : k.what.startsWith('Near') ? 'Near miss' : 'Hit'; let y = Y(p.y) - 12 - age * 5; while (rows.some((r) => Math.abs(r - y) < 13)) y -= 13; rows.push(y); g.globalAlpha = clamp(2 - age / 2.5, 0, 1); g.fillStyle = k.pen ? '#a8efb4' : '#ffb089'; const x = clamp(X(p.x), q.px + 50, q.px + q.w - 50); g.strokeText(t, x, y); g.fillText(t, x, y); g.globalAlpha = 1; }
    g.restore();
  }

  /** PPI radar or sonar plot, own ship centred, north up. */
  scope(c: HTMLCanvasElement, w: World, me: Ship, mode: 'radar' | 'sonar', dt: number, ping: () => void) {
    const g = c.getContext('2d')!, S = c.width, R = S / 2 - 4, m = S / 2, green = mode === 'radar' ? '120,255,150' : '255,190,90'; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(2,10,8,.9)'; g.beginPath(); g.arc(m, m, R + 3, 0, 7); g.fill();
    const ok = mode === 'radar' ? me.radarOk && me.radarOn && me.depth < 1 : !!me.cls.sonar, modern = me.cls.year > 1950, range = this.zoom[mode] || (mode === 'radar' ? Math.max(20000, ...me.cls.radar.map((r) => r.range * 1000)) : modern ? 40000 : Math.max(me.cls.sonar?.active ? 4000 : 0, me.cls.sonar?.active ? 0 : (me.cls.sonar?.passive ?? 4000)));
    g.strokeStyle = `rgba(${green},.25)`; g.lineWidth = 1.5; for (const k of [0.33, 0.66, 1]) { g.beginPath(); g.arc(m, m, R * k, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(m - R, m); g.lineTo(m + R, m); g.moveTo(m, m - R); g.lineTo(m, m + R); g.stroke();
    g.fillStyle = `rgba(${green},.8)`; g.font = `${S * 0.055}px sans-serif`; g.textAlign = 'center'; g.fillText('N', m, S * 0.085); g.textAlign = 'left'; g.fillText(`${Math.round(range / 1000)} km`, m + 5, m + R - 6);
    if (!ok) { g.textAlign = 'center'; g.font = `${S * 0.08}px sans-serif`; g.fillText(mode === 'radar' ? (me.depth >= 1 ? 'SUBMERGED' : me.radarOk ? 'SILENT' : 'OUT OF ACTION') : '', m, m - 8); return; }
    const old = this.sweep; this.sweep = (this.sweep + dt * (mode === 'radar' ? 1.6 : 1.1)) % 6.2832; const a = this.sweep;
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(${green},${0.32 * (1 - i / 26)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(m, m); g.lineTo(m + Math.sin(a - i * 0.022) * R, m - Math.cos(a - i * 0.022) * R); g.stroke(); }
    if (mode === 'sonar' && a < old && me.cls.sonar?.active && me.spd / KTS < 26) ping();
    for (const o of w.ships) { if (o === me || o.sunk) continue; const d = Math.hypot(o.x - me.x, o.y - me.y), b = Math.atan2(o.x - me.x, o.y - me.y), rr = mode === 'radar' ? radarRange(w, me, o) : sonarRange(w, me, o), crossed = Math.abs(wrap(a - b)) < 0.09; if (crossed && d < rr && d < range) this.blips.set(o.id, { t: performance.now(), b: b + (mode === 'sonar' && !me.cls.sonar?.active ? (Math.random() - 0.5) * 0.06 : 0), d }); }
    if (mode === 'radar') for (const c of w.airTracks[me.side].values()) { if (!c.live) continue; const o = w.air(c.uid); if (!o) continue; const d = Math.hypot(o.x - me.x, o.y - me.y), b = Math.atan2(o.x - me.x, o.y - me.y); if (d < range && Math.abs(wrap(a - b)) < 0.09) this.blips.set(1e6 + o.uid, { t: performance.now(), b, d }); }
    for (const [id, q] of this.blips) { const age = (performance.now() - q.t) / 5200; if (age > 1) { this.blips.delete(id); continue; } const r = (q.d / range) * R, passive = mode === 'sonar' && !me.cls.sonar?.active; g.strokeStyle = `rgba(${green},${1 - age})`; g.lineWidth = passive ? 3 : id >= 1e6 ? 3.5 : 7; g.lineCap = 'round'; g.beginPath(); if (passive) { g.moveTo(m + Math.sin(q.b) * R * 0.75, m - Math.cos(q.b) * R * 0.75); g.lineTo(m + Math.sin(q.b) * R, m - Math.cos(q.b) * R); } else g.arc(m, m, r, q.b - Math.PI / 2 - 0.05, q.b - Math.PI / 2 + 0.05); g.stroke(); }
    g.fillStyle = `rgb(${green})`; g.beginPath(); g.arc(m, m, 3, 0, 7); g.fill(); g.strokeStyle = `rgba(${green},.6)`; g.lineWidth = 2; g.beginPath(); g.moveTo(m, m); g.lineTo(m + Math.sin(me.hdg) * R * 0.14, m - Math.cos(me.hdg) * R * 0.14); g.stroke();
  }
}
