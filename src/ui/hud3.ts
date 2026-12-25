import type { Ship, World } from '../sim/world.ts';
import type { View } from '../render/view.ts';
import type { Plane } from '../sim/air.ts';
import type { MslRun } from '../sim/missiles.ts';
import { knows } from '../sim/ew.ts';
import { spot } from '../sim/command.ts';
import { drawZ } from '../render/airlayer.ts';
import { Hud } from './hud.ts';

const FRIEND = '#8fd0ff', FOE = '#ff7b66', OWN = '#ffd98a';

/** Names and marks over the 3D views. */
export function hud3(g: CanvasRenderingContext2D, w: World, v: View, me: Ship | null, watch: boolean, note: string) {
  g.clearRect(0, 0, v.w, v.h); const side = me?.side ?? 0, used: { x: number; y: number }[] = [];
  const label = (t: string, x: number, y: number, col: string, on = false) => { if (!on && used.some((q) => Math.abs(q.x - x) < 70 && Math.abs(q.y - y) < 13)) return false; used.push({ x, y }); g.font = `600 ${on ? 13 : 12}px "Segoe UI",Roboto,sans-serif`; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.75)'; g.fillStyle = col; g.strokeText(t, x, y); g.fillText(t, x, y); return true; };
  const tick = (x: number, y: number, col: string, r = 5) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - r, y - r * 1.5); g.lineTo(x + r, y - r * 1.5); g.closePath(); g.fillStyle = col; g.strokeStyle = 'rgba(4,14,20,.8)'; g.lineWidth = 1.5; g.stroke(); g.fill(); };
  const inside = (p: { x: number; y: number } | null) => !!p && p.x > -40 && p.y > -40 && p.x < v.w + 40 && p.y < v.h + 40;
  const near = [...w.ships].sort((a, b) => Math.hypot(a.x - v.x, a.y - v.y) - Math.hypot(b.x - v.x, b.y - v.y));
  for (const s of near) {
    if (s.sunk) continue; const mine = watch || (!!me && s.side === me.side); let x = s.x, y = s.y, t = s.name, live = true, on = false; if (!mine) { const c = me && w.contact(me.side, s.id); if (!c || !knows(me!, c)) continue; const vis = c.src === 'visual' && c.live, age = Math.min(60, w.t - c.t); if (!vis) { x = c.x + c.vx * age; y = c.y + c.vy * age; t = c.live ? { radar: 'Radar contact', sonar: 'Sonar contact', esm: 'Radar emission', visual: s.name }[c.src] : 'Lost contact'; } live = c.live; on = me!.targetId === s.id; }
    const col = s === me ? OWN : s.side === side ? FRIEND : FOE, p = v.proj(x, y, s.depth > 2 ? 0 : 2 + s.cls.L * 0.17), d = Math.hypot(x - v.eye!.x, y - v.eye!.y); if (!p || !inside(p)) { if (on) edge(g, v, x, y, `${t}, ${(Math.hypot(x - me!.x, y - me!.y) / 1000).toFixed(1)} km`); continue; } g.globalAlpha = live ? 1 : 0.55;
    if (s.cls.L / p.mpp < 60 || !live) tick(p.x, p.y - 3, col); if (s !== me || watch) label(`${t}${d > 1500 ? `  ${(d / 1000).toFixed(d < 9950 ? 1 : 0)} km` : ''}`, p.x, p.y - 15, col, on);
    if (on) { const q = v.proj(x, y, s.cls.L * 0.06)!; if (q) { const r = Math.max(16, Math.min(190, (s.cls.L * 0.56) / q.mpp)), h = Math.max(12, Math.min(90, (s.cls.L * 0.15) / q.mpp)); g.strokeStyle = '#ff5a44'; g.lineWidth = 2; for (const a of [1, -1]) for (const b of [1, -1]) { g.beginPath(); g.moveTo(q.x + a * r, q.y + b * (h - 9)); g.lineTo(q.x + a * r, q.y + b * h); g.lineTo(q.x + a * (r - 9), q.y + b * h); g.stroke(); } } } g.globalAlpha = 1;
  }
  const flown = new Set<number>();
  for (const o of [...w.planes, ...w.missiles]) {
    const mine = o.side === side, tr = w.airTracks[side].get(o.uid); if (!watch && !mine && !tr) continue; const p = v.proj(o.x, o.y, drawZ(o.z)); if (!inside(p)) { if (me && me.airPick === o.uid) edge(g, v, o.x, o.y, 'Aircraft'); continue; } const col = mine ? FRIEND : FOE;
    if (o.kind === 'plane') { const q = o as Plane, px = q.type.len / p!.mpp; if (px < 9) { g.fillStyle = col; g.beginPath(); g.arc(p!.x, p!.y, 2.2, 0, 7); g.fill(); } if (!flown.has(q.flight.id) && p!.mpp < 26) { flown.add(q.flight.id); label(mine || watch || tr?.src === 'visual' ? q.type.name.replace(/^\S+ /, '') : 'Aircraft', p!.x, p!.y - Math.max(12, px * 0.35 + 8), col); } }
    else if ((o as MslRun).w.len / p!.mpp < 14) { g.strokeStyle = mine ? '#d6efff' : '#ff4a30'; g.lineWidth = 1.4; const r = 4; g.beginPath(); g.moveTo(p!.x - r, p!.y); g.lineTo(p!.x, p!.y - r); g.lineTo(p!.x + r, p!.y); g.lineTo(p!.x, p!.y + r); g.closePath(); g.stroke(); }
    if (me && me.airPick === o.uid) { g.strokeStyle = '#ff5a44'; g.lineWidth = 2; g.strokeRect(p!.x - 16, p!.y - 16, 32, 32); }
  }
  for (const p of w.torps) { if (p.aliveT < 0) continue; const own = watch || (!!me && w.ships[p.from].side === me.side), close = !!me && Math.hypot(p.x - me.x, p.y - me.y) < (p.w.wake ? 2200 : 700) * Math.max(0.35, w.light); if (!own && !close) continue; const q = v.proj(p.x, p.y); if (inside(q) && q!.mpp > 0.08) tick(q!.x, q!.y - 2, own ? '#bfe6ff' : '#ff5a44', 4); }
  const cross = (x: number, y: number, col: string) => { const p = v.proj(x, y); if (!inside(p)) return; g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); g.ellipse(p!.x, p!.y, 11, 4.5, 0, 0, 7); g.moveTo(p!.x, p!.y); g.lineTo(p!.x, p!.y - 20); g.stroke(); };
  if (me && !me.sunk) { if (me.waypoint) cross(me.waypoint.x, me.waypoint.y, 'rgba(255,217,138,.9)'); for (const b of me.bats) if (b.aim) cross(b.aim.x, b.aim.y, '#ff5a44'); const od = w.boss >= 0 && me.order && me.order.kind !== 'withdraw' ? spot(w, me.order) : null; if (od) cross(od.x, od.y, 'rgba(255,190,80,.95)'); }
  if (note) { g.font = '600 14px "Segoe UI",Roboto,sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.8)'; g.fillStyle = '#e9e4d4'; const y = v.w <= 640 ? 250 : 84; g.strokeText(note, v.w / 2, y); g.fillText(note, v.w / 2, y); }
}
/** An arrow at the edge of the screen to what is out of view. */
function edge(g: CanvasRenderingContext2D, v: View, x: number, y: number, t: string) {
  const e = Hud.pin(v, x, y); if (!e.off) return; g.save(); g.translate(e.x, e.y); g.rotate(e.a); g.beginPath(); g.moveTo(13, 0); g.lineTo(-7, 9); g.lineTo(-3, 0); g.lineTo(-7, -9); g.closePath(); g.fillStyle = '#ff5a44'; g.strokeStyle = 'rgba(4,14,20,.8)'; g.lineWidth = 2; g.stroke(); g.fill(); g.restore(); g.font = '600 12px "Segoe UI",sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.75)'; g.strokeText(t, e.x, e.y + 24); g.fillStyle = '#ffb7a6'; g.fillText(t, e.x, e.y + 24);
}
