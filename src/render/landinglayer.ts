import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { LAID } from './sea.ts';
import { CUTS, loneUniforms, shipMaterial } from './shipmodel.ts';
import type { ShipUniforms } from './shipmodel.ts';
import { PK } from './particles.ts';
import type { View } from './view.ts';
import { IslandLayer, isleGround } from './islandlayer.ts';
import { NOSE, stride, walker, type Leg } from '#extra/rigs.ts';
import { MERDC, abrams, hmmwv, lvtp7 } from './tracks.ts';
import { HOLDS } from '#extra/holds.ts';
import { ART, vehicle } from './vehicles.ts';
import { hover } from './hovercraft.ts';
import { AMPH, CRAFT, GATE, LAND, berthOf, fromShore, shoreAt, sunken, wade } from '../sim/landing.ts';
import type { Inside, Amph, Craft, Landing, Zone } from '../sim/landing.ts';
import { hullAt } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import type { World } from '../sim/world.ts';

/* Landing craft, the docks and doors they use, and the strip of shore they go to. */
const GREY = hex(0x6d777c), SEA = hex(0x55636f), GREEN = hex(0x4f573f), DARK = hex(0x15181a), DECK = hex(0x3e464a), RUB = hex(0x25282a), SOV = hex(0x7b8a92), TAN = hex(0x5d5a45), KHAKI = hex(0x6a6448), SKIN = hex(0x9a7a5e);
const rr = (l: number, w: number, c: number): P2[] => [[l, -w + c], [l, w - c], [l - c, w], [-l + c, w], [-l, w - c], [-l, -w + c], [-l + c, -w], [l - c, -w]];
const mirror = (h: P2[]): P2[] => [...h.map(([a, b]): P2 => [a, -b]), ...[...h].reverse()];

interface Model { hull: Geo; load: Geo; /** walking machines */ legs?: Leg[]; ramp: { g: Geo; x: number; z: number; shut: number; down: number } | null; fans: V3[]; fan: Geo | null; /** raised on dry land */ dry: number; /** splash board: hinge x and z, and the angle it is stowed at */ vane?: { g: Geo; x: number; z: number; stow: number }; /** what leaves it on the beach: a path of points, seconds after the ramp is down, m/s */ cargo?: Cargo[]; /** centre line of each water jet, m out */ jets?: number }
interface Cargo { g: Geo; /** seen before it moves off */ shown: boolean; path: V3[]; t0: number; v: number }
/** Men standing in ranks, seen from above as helmets and shoulders. */
function men(g: Geo, x0: number, x1: number, half: number, z: number, step = 1.1) { for (let x = x0; x <= x1; x += step) for (let y = -half; y <= half + 0.01; y += Math.max(0.7, (half * 2) / Math.max(1, Math.round((half * 2) / 0.85)))) { g.box(x, y, z, 0.34, 0.5, 1.35, KHAKI, KHAKI, K.CANVAS); g.cyl(x, y, z + 1.35, z + 1.62, 0.16, 0.16, GREEN, GREEN, K.CANVAS, 0.6, 6); } }
/** A tank or lorry for the well of a craft. */
export function tank(g: Geo, x: number, y: number, z: number, k = 1) { for (const s of [1, -1]) g.box(x, y + s * 1.35 * k, z, 6.2 * k, 0.55 * k, 0.95 * k, RUB, RUB); g.box(x, y, z + 0.45 * k, 6.3 * k, 2.6 * k, 0.85 * k, TAN, shade(TAN, 1.1)); g.prism(rr(1.9 * k, 1.25 * k, 0.6 * k).map(([a, b]): P2 => [a + x - 0.3 * k, b + y]), z + 1.3 * k, z + 2.05 * k, TAN, shade(TAN, 1.12), K.STEEL, rr(1.6 * k, 1 * k, 0.5 * k).map(([a, b]): P2 => [a + x - 0.4 * k, b + y])); g.tube([x + 1.4 * k, y, z + 1.65 * k], [x + 5.6 * k, y, z + 1.75 * k], 0.11 * k, 0.08 * k, TAN, 6); }
export function truck(g: Geo, x: number, y: number, z: number, k = 1) { for (const q of [-1.9, -0.7, 1.9]) for (const s of [1, -1]) g.tube([x + q * k, y + s * 0.8 * k, z + 0.5 * k], [x + q * k, y + s * 1.15 * k, z + 0.5 * k], 0.5 * k, 0.5 * k, RUB, 10); g.box(x - 0.9 * k, y, z + 0.9 * k, 4 * k, 2.3 * k, 1.7 * k, GREEN, shade(GREEN, 1.15), K.CANVAS); g.box(x + 1.9 * k, y, z + 0.8 * k, 1.5 * k, 2.1 * k, 1.5 * k, TAN, shade(TAN, 1.1)); g.box(x + 2.66 * k, y, z + 1.55 * k, 0.04, 1.8 * k, 0.6 * k, DARK, DARK, K.GLASS); }

/** Open boat with a ramp for a bow. */
function barge(L: number, B: number, o: { col: V3; side: number; draft: number; aft: number; house: [number, number, number, number, number]; well?: V3; twin?: boolean }): Model {
  const g = new Geo(), h = L / 2, b = B / 2, c = o.col, f = h - 0.5, wall = Math.min(0.55, B * 0.1), sheer = o.side * 0.22, fl = 0.12;
  g.prism(mirror([[-h, b * 0.92], [-h + 0.4, b], [f - L * 0.12, b], [f, b * 0.88]]), -o.draft, fl, shade(c, 0.7), o.well ?? shade(DECK, 2.1), K.DECK, mirror([[-h, b * 0.95], [-h + 0.4, b], [f - L * 0.08, b], [f, b * 0.94]]));
  for (const s of [1, -1]) { g.prism([[-h + o.aft, s * b], [f, s * b * 0.97], [f, s * (b * 0.97 - wall)], [-h + o.aft, s * (b - wall)]], fl, o.side, c, shade(c, 1.12)); g.prism([[f - L * 0.2, s * b], [f, s * b * 0.97], [f, s * (b * 0.97 - wall)], [f - L * 0.2, s * (b - wall)]], o.side, o.side + sheer, c, shade(c, 1.12)); g.tube([-h, s * (b + 0.04), o.side * 0.75], [f, s * b * 0.98, o.side * 0.8 + sheer], 0.09, 0.09, shade(c, 0.55), 5); for (let x = -h + o.aft + 1.4; x < f - 1; x += 2.4) g.box(x, s * (b + 0.04), 0.1, 0.12, 0.1, o.side * 0.7, shade(c, 0.85)); }
  g.prism(mirror([[-h, b * 0.95], [-h + 0.4, b], [-h + o.aft, b]]), fl, o.side, c, shade(DECK, 1.15), K.DECK); const [hx, hy, hl, hw, hh] = o.house; g.box(hx, hy, o.side, hl, hw, hh, c, shade(c, 1.12)); if (hh > 1.3) { for (const s of [1, -1]) g.box(hx, hy + (s * hw) / 2, o.side + hh * 0.55, hl * 0.7, 0.04, hh * 0.25, DARK, DARK, K.GLASS); g.box(hx + hl / 2, hy, o.side + hh * 0.55, 0.04, hw * 0.75, hh * 0.25, DARK, DARK, K.GLASS); g.tube([hx, hy, o.side + hh], [hx, hy, o.side + hh + 2.2], 0.05, 0.03, DARK, 5); } else { g.box(hx, hy, o.side, hl * 0.5, 0.45, 1.5, KHAKI, GREEN, K.CANVAS); }
  for (const s of o.twin ? [1, -1] : [0]) { g.tube([-h + 0.5, s * b * 0.5, -o.draft + 0.35], [-h - 0.2, s * b * 0.5, -o.draft + 0.3], 0.38, 0.38, DARK, 10); g.box(-h - 0.35, s * b * 0.5, -o.draft - 0.05, 0.3, 0.08, 0.9, DARK); }
  const r = new Geo(), rl = o.side + sheer + 0.35; r.box(0.09, 0, 0, 0.18, (b * 0.94 - wall * 0.3) * 2, rl, c, shade(c, 1.1)); for (let i = 1; i < 6; i++) r.box(-0.04, 0, (rl * i) / 6, 0.1, (b * 0.94 - wall) * 2, 0.09, shade(c, 0.7), c); return { hull: g, load: new Geo(), ramp: { g: r, x: f, z: 0.02, shut: 0.12, down: 1.95 }, fans: [], fan: null, dry: 0.3 };
}
/** Tracked or wheeled swimmer: a box that is mostly under water. */
function swimmer(L: number, B: number, o: { col: V3; low: number; top: number; nose: number; tail: number; open?: boolean; wheels?: number; turret: [number, number, number, number]; gun: number }): Model {
  const g = new Geo(), h = L / 2, b = B / 2, c = o.col, m = -0.15, t = o.turret;
  g.prism(rr(h, b, 0.12).map(([x, y]): P2 => [x > 0 ? x - o.nose * 0.75 : x + o.tail * 0.6, y]), -o.low + 0.45, m, shade(c, 0.75), c, K.STEEL, rr(h, b, 0.12)); g.prism(rr(h, b, 0.12), m, o.top, c, shade(c, 1.1), K.STEEL, rr(h, b * 0.9, 0.2).map(([x, y]): P2 => [x > 0 ? x - o.nose : x + o.tail * 0.4, y]));
  if (o.wheels) for (let i = 0; i < o.wheels; i++) { const x = -h + 1.1 + ((L - 2.4) * i) / (o.wheels - 1); for (const s of [1, -1]) g.tube([x, s * (b - 0.3), -o.low + 0.5], [x, s * (b + 0.05), -o.low + 0.5], 0.52, 0.52, RUB, 12); } else for (const s of [1, -1]) { const tx = L * 0.4; g.prism([[-tx, s * (b - 0.45)], [tx, s * (b - 0.45)], [tx, s * (b + 0.02)], [-tx, s * (b + 0.02)]], -o.low, o.open ? o.top * 0.55 : -o.low + 0.85, RUB, RUB, K.SLAT, o.open ? undefined : [[-tx - 0.4, s * (b - 0.45)], [tx + 0.5, s * (b - 0.45)], [tx + 0.5, s * (b + 0.02)], [-tx - 0.4, s * (b + 0.02)]]); if (o.open) g.prism([[-tx, s * (b - 0.5)], [tx * 0.9, s * (b - 0.5)], [tx * 0.9, s * (b + 0.04)], [-tx, s * (b + 0.04)]], o.top * 0.55, o.top * 0.7, RUB, RUB, K.SLAT); }
  const load = new Geo(); if (o.open) { g.box(-L * 0.12, 0, o.top - 0.02, L * 0.56, B * 0.56, 0.05, DARK, shade(DARK, 1.6), K.DARK); for (const s of [1, -1]) { g.box(-L * 0.12, s * B * 0.29, o.top, L * 0.58, 0.12, 0.5, c, shade(c, 1.1)); g.box(L * 0.05, s * B * 0.27, o.top + 0.1, 0.5, 0.05, 0.8, c); g.tube([L * 0.05, s * B * 0.27, o.top + 0.8], [L * 0.05 + 1.3, s * B * 0.3, o.top + 0.85], 0.04, 0.03, DARK, 5); } g.box(L * 0.26, 0, o.top - 0.1, L * 0.16, B * 0.7, 0.55, c, shade(c, 1.1)); men(load, -L * 0.36, L * 0.1, B * 0.2, o.top - 0.75, 0.85); }
  else { for (const s of [1, -1]) g.box(-L * 0.2, s * B * 0.15, o.top, L * 0.36, B * 0.27, 0.07, shade(c, 0.9), shade(c, 0.95)); g.cyl(L * 0.18, -t[1], o.top - 0.05, o.top + 0.22, 0.42, 0.42, c, shade(c, 1.15), K.STEEL, 0.8, 10); g.box(L * 0.02, B * 0.36, o.top, 1.1, 0.3, 0.3, DARK, DARK, K.SLAT); men(load, -L * 0.3, -L * 0.3, 0.3, o.top - 0.75, 0.9); }
  if (t[2]) { g.cyl(t[0], t[1], o.top - 0.05, o.top + t[3], t[2], t[2], c, shade(c, 1.15), K.STEEL, 0.72, 14); g.tube([t[0] + t[2] * 0.6, t[1], o.top + t[3] * 0.55], [t[0] + t[2] * 0.6 + o.gun, t[1], o.top + t[3] * 0.62], 0.07, 0.05, DARK, 6); } g.tube([-h * 0.7, -b * 0.6, o.top], [-h * 0.8, -b * 0.6, o.top + 2.2], 0.03, 0.02, DARK, 4);
  return { hull: g, load, ramp: null, fans: [], fan: null, dry: o.low };
}
/** Air-cushion craft: skirt, deck, side houses, and ducted propellers astern. */
function cushion(L: number, B: number, o: { col: V3; fan: number; side: number; cab: number; /** has a ramp of its own at the bow */ open?: boolean; load: (g: Geo) => void }): Model {
  const g = new Geo(), h = L / 2, b = B / 2, c = o.col, D = 1.55; g.prism(rr(h - 0.3, b - 0.3, 1.8), 0.04, D, RUB, RUB, K.CANVAS, rr(h, b, 2.1)); const ring = rr(h - 0.15, b - 0.15, 1.95); ring.forEach((a, i) => { const e = ring[(i + 1) % ring.length], l = Math.hypot(e[0] - a[0], e[1] - a[1]), n = Math.max(1, Math.round(l / 1.5)); for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (e[0] - a[0]) * f, y = a[1] + (e[1] - a[1]) * f; g.tube([x * 0.985, y * 0.985, 0.02], [x, y, D * 0.75], 0.4, 0.34, shade(RUB, 1.25), 6, K.CANVAS); } });
  g.prism(rr(h - 0.7, b - 0.7, 1.6), D, D + 0.45, c, DECK, K.DECK); for (const y of [-1, 0, 1]) g.box(0.6, y * (b - o.side - 1.4) * 0.8, D + 0.46, L * 0.72, 0.12, 0.02, hex(0xc9b14a), hex(0xc9b14a), K.CANVAS); const z = D + 0.45;
  for (const s of [1, -1]) {
    const y = s * (b - 0.9 - o.side / 2); g.prism([[-h + 5.4, y - o.side / 2], [h - 6.5, y - o.side / 2], [h - 6.5, y + o.side / 2], [-h + 5.4, y + o.side / 2]], z, z + 1.8, c, shade(c, 1.12), K.STEEL); for (let i = 0; i < 4; i++) { g.box(-h + 8 + i * 2.9, y + (s * o.side) / 2, z + 0.4, 1.9, 0.06, 0.95, shade(c, 0.45), c, K.SLAT); g.cyl(-h + 8 + i * 2.9, y, z + 1.8, z + 2.0, 0.85, 0.85, DARK, DARK, K.DARK, 1, 12); }
    g.tube([h - 5.2, y, z], [h - 5.2, y, z + 1.3], 0.62, 0.62, c, 10); g.tube([h - 5.3, y, z + 1.3], [h - 6.7, y, z + 1.6], 0.55, 0.45, c, 10); 
  }
  const cy = -(b - 0.9 - o.side / 2); g.box(h - 9, cy, z + 1.8, o.cab, o.side * 0.95, 1.7, c, shade(c, 1.15)); g.box(h - 9 + o.cab / 2, cy, z + 2.4, 0.05, o.side * 0.85, 0.75, DARK, DARK, K.GLASS); for (const s of [1, -1]) g.box(h - 9 + 0.2, cy + s * o.side * 0.475, z + 2.4, o.cab * 0.75, 0.05, 0.75, DARK, DARK, K.GLASS); g.box(h - 9.6, cy, z + 3.5, 0.2, 1.6, 0.25, WHITE2, WHITE2); g.tube([h - 10, cy, z + 3.5], [h - 10, cy, z + 5.6], 0.05, 0.03, DARK, 5); g.box(h - 9.6, -cy, z + 1.8, o.cab * 0.7, o.side * 0.8, 1.2, c, shade(c, 1.12));
  if (!o.open) g.box(h - 0.5, 0, D + 0.1, 0.25, B * 0.52, 1.5, c, shade(c, 1.1)); g.box(-h + 0.7, 0, D + 0.1, 0.25, B * 0.24, 1.2, c, shade(c, 1.1));
  const r = o.fan, fans: V3[] = [1, -1].map((s): V3 => [-h + 2.6, s * (b - 0.6 - r), z + r + 0.35]), N = 22; for (const [x, y, zz] of fans) { for (let i = 0; i < N; i++) { const q = (a: number, k: number, X: number): V3 => [X, y + Math.cos(a) * k, zz + Math.sin(a) * k], u = (i / N) * 6.2832, v = ((i + 1) / N) * 6.2832; g.quad(q(u, r + 0.2, x - 0.8), q(u, r + 0.12, x + 0.8), q(v, r + 0.12, x + 0.8), q(v, r + 0.2, x - 0.8), c, K.STEEL); g.quad(q(v, r, x - 0.8), q(v, r, x + 0.8), q(u, r, x + 0.8), q(u, r, x - 0.8), shade(c, 0.6), K.STEEL); g.quad(q(u, r, x + 0.8), q(u, r + 0.12, x + 0.8), q(v, r + 0.12, x + 0.8), q(v, r, x + 0.8), shade(c, 1.2), K.STEEL); g.quad(q(u, r + 0.2, x - 0.8), q(u, r, x - 0.8), q(v, r, x - 0.8), q(v, r + 0.2, x - 0.8), shade(c, 1.1), K.STEEL); } g.box(x, y, z, 1.2, 0.9, 0.7, c); g.tube([x + 0.9, y, zz], [x - 0.5, y, zz], 0.3, 0.34, c, 10); g.box(x + 0.5, y, z + 0.2, 0.2, 0.22, r, c); for (const e of [-0.45, 0.45]) { g.box(x - 1.2, y + e * r, zz - r * 0.85, 0.75, 0.09, r * 1.7, shade(c, 0.9), c); g.box(x - 0.95, y + e * r, zz - r * 0.9, 0.3, 0.12, 0.2, c); } }
  const fan = new Geo(); for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.2832, C = Math.cos(a), S = Math.sin(a), p = (k: number, w: number, x: number): V3 => [x, C * k - S * w, S * k + C * w]; fan.quad(p(0.2, -0.18, 0.1), p(r * 0.95, -0.2, 0.06), p(r * 0.95, 0.2, -0.06), p(0.2, 0.18, -0.1), DARK, K.STEEL); } fan.tube([0.3, 0, 0], [-0.2, 0, 0], 0.3, 0.36, shade(c, 0.6), 10);
  const load = new Geo(), lift = new Geo(); o.load(load); lift.add(load, 0, 0, z); return { hull: g, load: lift, ramp: null, fans, fan, dry: 0 };
}
const WHITE2 = hex(0xc8cdce);
const models = new Map<string, Model>();
/** Origin amidships on the waterline, +x forward. */
export function craftModel(id: string, kind = 0): Model {
  const key = id === 'lvtp7' || id === 'lcac' ? id + kind % 4 : id; let m = models.get(key); if (m) return m; const d = CRAFT[id], L = d.len, B = d.beam; if (ART[id]) { m = { hull: new Geo(), load: new Geo(), ramp: null, fans: [], fan: null, dry: d.low ?? 0 }; const v = vehicle(id), low = d.low ?? 0, w = ART[id].vane; m.hull.add(v.g, 0, 0, -low); if (v.vane) m.vane = { g: v.vane, x: w!.x, z: w!.z - low, stow: w!.stow }; models.set(key, m); return m; }
  switch (id) {
    case 'lcvp': m = barge(L, B, { col: SEA, side: 1.25, draft: 0.65, aft: 2.6, house: [-L / 2 + 2.9, 0.75, 0.9, 0.9, 0.5] }); men(m.load, -L / 2 + 4.3, L / 2 - 1.2, 1, 0.12); break;
    case 'lcm3': m = barge(L, B, { col: SEA, side: 1.6, draft: 0.9, aft: 3.6, house: [-L / 2 + 2, 0, 1.6, 1.7, 1.25], twin: true }); truck(m.load, 0.6, 0, 0.12); break;
    case 'lcm6': m = barge(L, B, { col: GREY, side: 1.7, draft: 0.95, aft: 3.8, house: [-L / 2 + 2, 0, 1.8, 1.9, 1.3], twin: true }); truck(m.load, 0.8, 0, 0.12); break;
    case 'lcm8': m = barge(L, B, { col: GREY, side: 2, draft: 1.15, aft: 5, house: [-L / 2 + 2.6, 0, 2.4, 2.8, 2.1], twin: true }); tank(m.load, 1.6, 0, 0.12); break;
    case 'lcm9': m = barge(L, B, { col: hex(0x5e6a6c), side: 2.1, draft: 1.2, aft: 5.4, house: [-L / 2 + 2.8, 0, 2.8, 3.4, 2.3], twin: true }); tank(m.load, 0.2, 0, 0.12); men(m.load, L / 2 - 6.5, L / 2 - 2.5, 1.8, 0.12); break;
    case 'ondatra': m = barge(L, B, { col: SOV, side: 1.8, draft: 1.05, aft: 5, house: [-L / 2 + 2.6, 0, 2.2, 2.6, 2], twin: true }); tank(m.load, 1.6, 0, 0.12, 0.9); break;
    case 'lcu': { m = barge(L, B, { col: GREY, side: 2.5, draft: 1.5, aft: 10, house: [-L / 2 + 5.4, -2.3, 4.6, 3, 3.6], twin: true }); m.hull.box(-L / 2 + 5, 1.9, 2.5, 6.4, 3.4, 1.9, GREY, shade(GREY, 1.1)); m.hull.cyl(-L / 2 + 6.6, 2.4, 4.4, 6, 0.5, 0.5, GREY, DARK, K.DARK, 1, 12); tank(m.load, 11, 0, 0.12); tank(m.load, 2.6, 0, 0.12); truck(m.load, -5.6, 0, 0.12); break; }
    case 'lvt4': m = swimmer(L, B, { col: hex(0x5b6666), low: 1.35, top: 1.05, nose: 0.7, tail: 0.3, open: true, turret: [0, 0, 0, 0], gun: 0 }); break;
    case 'lcac': m = cushion(L, B, { col: GREY, fan: 1.85, side: 2.5, cab: 3.2, open: true, load: (g) => men(g, -9.2, -7.4, 2.1, 0, 0.9) }); aboard(m, L / 2, 2, kind % 4); break;
    case 'type726': m = cushion(L, B, { col: hex(0x8b9599), fan: 2.05, side: 2.9, cab: 3.6, load: (g) => { tank(g, 4.6, 0, 0); truck(g, -4.4, 0, 0); } }); break;
    case 'lebed': case 'tsaplya': case 'gus': case 'srn6': case 'bh7': m = byAir(id); break;
    default: if (d.walks) { const q = walker(id); m = { hull: q.hull, load: new Geo(), ramp: null, fans: [], fan: null, dry: d.low!, legs: q.legs }; } else m = tractor(d.low!, kind % 4);
  }
  models.set(key, m); return m;
}
/** The amphibian tractor. Its people leave over the stern door, round both sides, and go on up the beach. */
function tractor(low: number, kind: number): Model {
  const t = lvtp7(MERDC[kind]), hull = new Geo(), squad = (s: number): Cargo => { const g = new Geo(); for (let i = 0; i < 6; i++) { const x = -i * 1.5, y = (i % 2 ? 0.35 : -0.35) * s; g.box(x, y, 0.75, 0.3, 0.46, 0.7, GREEN, GREEN, K.CANVAS); g.box(x, y, 0, 0.24, 0.36, 0.75, KHAKI, KHAKI, K.CANVAS); g.cyl(x, y, 1.45, 1.75, 0.15, 0.13, GREEN, GREEN, K.CANVAS, 0.7, 6); g.box(x + 0.25, y + 0.1, 1.05, 0.7, 0.05, 0.08, DARK); } return { g, shown: false, path: [[-4, s * 0.4, -low], [-8, s * 0.5, -low], [-9.5, s * 4, -low], [-6, s * 5, -low], [160, s * 14, -low]], t0: s > 0 ? 1 : 3, v: 2.6 }; };
  hull.add(t.hull, 0, 0, -low); return { hull, load: new Geo(), ramp: { g: t.door, x: -3.88, z: 1.02 - low, shut: 0, down: -1.95 }, fans: [], fan: null, dry: low, vane: { g: t.vane, x: 3.99, z: 1.84 - low, stow: 4.16 }, cargo: [squad(1), squad(-1)], jets: 1.33 };
}
/** What an LCAC carries: a tank, or four light trucks. They drive off over the bow ramp and on inland. */
function aboard(m: Model, h: number, z: number, kind: number) {
  const run = (g: Geo, x: number, y: number, t0: number, v: number): Cargo => ({ g, shown: true, path: [[x, y, z], [h - 1.5, y, z], [h + 2.8, y, 0.05], [h + 30, y * 1.6, 0.05], [700, y * 9, 0.05]], t0, v }); m.cargo = kind % 2 ? [0, 1, 2, 3].map((i) => run(hmmwv(MERDC[(i + kind) % 4], (i + kind) % 3 === 0), i < 2 ? 3.4 : -2.6, i % 2 ? -1.75 : 1.75, 2 + i * 5, 5)) : [run(abrams(MERDC[kind]), -0.4, 0, 2, 4)];
  const g = new Geo(); g.box(1.9, 0, -0.16, 3.9, 7.2, 0.16, GREY, shade(DECK, 1.5), K.DECK); for (const y of [-2.6, -1, 1, 2.6]) g.box(1.9, y, 0, 3.7, 0.5, 0.05, shade(GREY, 0.8), shade(GREY, 0.8), K.GRATE); m.ramp = { g, x: h - 0.75, z: z - 0.05, shut: -1.42, down: 0.5 };
}

/** Hovercraft drawn in a file of their own. What stands in the hold drives out over the bow door. */
function byAir(id: string): Model {
  const q = hover(id)!, m: Model = { hull: q.hull, load: new Geo(), ramp: q.ramp ?? null, fans: q.air, fan: q.screw, dry: 0 }; if (q.hold) { const { z, xs, end } = q.hold, low = CRAFT.btr60.low!; m.cargo = xs.map((x, i) => { const g = new Geo(); g.add(craftModel('btr60').hull, 0, 0, low); return { g, shown: false, path: [[x, 0, z], [end - 1.5, 0, z], [end + 3, 0, 0.05], [end + 30, i ? -8 : 8, 0.05], [700, i ? -90 : 90, 0.05]] as V3[], t0: 2 + i * 6, v: 4 }; }); } return m;
}

const geos = new Map<string, THREE.BufferGeometry>(), built = (k: string, g: Geo) => { let q = geos.get(k); if (!q) geos.set(k, (q = g.build())); return q; };
interface One { g: THREE.Group; legs: THREE.Mesh[]; /** strides taken */ walk: number; /** 0 standing, 1 striding out */ go: number; ramp: THREE.Mesh | null; load: THREE.Mesh | null; vane: THREE.Mesh | null; cargo: THREE.Mesh[]; fans: THREE.Mesh[]; a: number; r: number; /** splash board, 1 up */ s: number; /** s since the ramp went down on the beach */ t: number; used: boolean }
export interface Pose { x: number; y: number; z: number; /** counter-clockwise */ rot: number; v: number; ramp: boolean; full: boolean; /** on dry land */ ashore: boolean; /** still inside a ship or on her falls: no wake */ quiet: boolean; /** nose down, rad */ pitch?: number; /** climbing out of the water, 0 to 1 */ rise?: number; /** m its nose has gone since it drove into the water */ wet?: number; /** which of four liveries or loads */ kind?: number }
/** A set of craft and the water they churn up. The same set serves the battle and the encyclopedia. */
export class CraftSet {
  root = new THREE.Group(); u: ShipUniforms = loneUniforms(); light: { value: THREE.Color }; private mat = shipMaterial(this.u); private map = new Map<number, One>(); private foam: THREE.InstancedMesh; private A = new Float32Array(120 * 4); private fm: THREE.ShaderMaterial; private n = 0; private o = new THREE.Object3D(); /** water thrown up over the nose of a swimmer */ private crest: THREE.InstancedMesh; private cm: THREE.ShaderMaterial; private K = new Float32Array(40); private nk = 0;
  constructor() {
    this.fm = new THREE.ShaderMaterial({ ...LAID, side: THREE.DoubleSide, uniforms: { time: { value: 0 }, light: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: 'attribute vec4 q;varying vec2 p;varying vec4 f;void main(){f=q;p=position.xy;vec3 s=q.w>2.5?vec3(position.xy*vec2(q.y,q.z*.5+2.4),0.):q.w>1.5?vec3((position.x-1.)*.5*(q.y+4.+q.x*7.)+q.y*.5+1.5,position.y*(q.z*.5+1.8+q.x*.3*(1.-position.x)),0.):q.w>.5?vec3((position.xy)*vec2(q.y*.5+4.,q.z*.5+4.),0.):vec3((position.x-1.)*.5*(q.y*.6+q.x*7.)+q.y*.42,position.y*(q.z*.5+1.+q.x*.55*(1.-position.x)),0.);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(s,1.);}',
      fragmentShader: `uniform float time;uniform vec3 light;varying vec2 p;varying vec4 f;float h(vec2 a){vec3 q=fract(vec3(a.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 a){vec2 i=floor(a),r=fract(a);r=r*r*(3.-2.*r);return mix(mix(h(i),h(i+vec2(1,0)),r.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),r.x),r.y);}
      void main(){float a;if(f.w>2.5){vec2 m=p*vec2(f.y,f.z*.5+2.4);float r=length(p*vec2(1.,1.)+vec2(.35,0.));a=smoothstep(1.,.45,r)*smoothstep(.25,.6,n(m*1.6-vec2(time*1.5,0.))*.6+n(m*4.+time)*.4+f.x*.25)*f.x*.95;}
        else if(f.w>1.5){float l=f.y+4.+f.x*7.,X=(p.x-1.)*.5*l+f.y*.5+1.5,Y=abs(p.y*(f.z*.5+1.8+f.x*.3*(1.-p.x))),d=-X-f.y*.5+.4;vec2 m=vec2(X+time*(f.x+1.5),Y);float s=n(m*vec2(1.1,2.2))*.55+n(m*vec2(2.6,4.6)+7.)*.45,j=0.;
          if(d>0.){float w=.34+d*.055;j=exp(-pow((Y-1.33)/w,2.))*smoothstep(.16,.5,s+.35*exp(-d*.12))*smoothstep(0.,.8,d)*smoothstep(l-f.y-1.5,l*.3,d);}
          float e=f.z*.5+.25+max(0.,f.y*.5-X)*.16,b=exp(-pow((Y-e)/(.3+max(0.,f.y*.5-X)*.03),2.))*step(X,f.y*.5)*smoothstep(-f.y,f.y*.2,X)+exp(-pow((X-f.y*.5-.5+Y*Y*.16)/.55,2.))*smoothstep(e+.5,e-.6,Y);
          a=clamp(j+b*smoothstep(.2,.65,s)*.9,0.,1.)*clamp(f.x/2.,0.,1.)*.9;}
        else if(f.w>.5){vec2 m=p*vec2(f.y*.5+4.,f.z*.5+4.);float d=max(abs(p.x),abs(p.y)),e=smoothstep(1.,.72,length(p)*.35+d*.65);float s=n(m*.9+normalize(m+.01)*-time*5.)*.6+n(m*2.3-time*2.)*.4;a=e*smoothstep(.36,.75,s+.12)*.85;}
        else{float l=f.y*.6+f.x*7.;vec2 m=vec2((p.x-1.)*.5*l+time*f.x,p.y*3.);float s=n(m*vec2(.55,1.3))*.55+n(m*vec2(1.6,2.7)+7.)*.45,g=(p.x+1.)*.5,w=smoothstep(1.,.45,abs(p.y)),v=smoothstep(.18,.0,abs(abs(p.y)-.8+.1*g));a=(w*smoothstep(.62-.4*g,.95-.35*g,s+.18*g)+v*.35*s)*smoothstep(0.,.35,g)*clamp(f.x/2.2,0.,1.)*.85;}
        gl_FragColor=vec4(vec3(.84,.9,.92)*light,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    const g = new THREE.PlaneGeometry(2, 2); g.setAttribute('q', new THREE.InstancedBufferAttribute(this.A, 4)); this.foam = new THREE.InstancedMesh(g, this.fm, 120); this.foam.frustumCulled = false; this.foam.renderOrder = -5; this.foam.count = 0; this.root.add(this.foam); this.light = this.fm.uniforms.light as { value: THREE.Color };
    this.cm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.fm.uniforms, vertexShader: 'attribute float q;varying vec2 p;varying float f;void main(){p=uv;f=q;float a=(uv.x-.5)*2.7,h=q*(1.-.55*abs(uv.x-.5)*2.),v=uv.y;vec3 s=vec3(cos(a)*1.15+(1.-v)*.5-v*v*h*.55-.75,sin(a)*(1.95-v*.35),v*h*(1.1-.35*v*v)-.05);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(s,1.);}',
      fragmentShader: `uniform float time;uniform vec3 light;varying vec2 p;varying float f;float h(vec2 a){vec3 q=fract(vec3(a.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 a){vec2 i=floor(a),r=fract(a);r=r*r*(3.-2.*r);return mix(mix(h(i),h(i+vec2(1,0)),r.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),r.x),r.y);}
      void main(){float s=n(vec2(p.x*16.,p.y*3.-time*2.2))*.6+n(vec2(p.x*37.,p.y*7.-time*4.))*.4,a=smoothstep(.0,.35,s+.75-p.y*1.1)*smoothstep(0.,.14,p.x)*smoothstep(1.,.86,p.x)*smoothstep(1.02,.7,p.y+s*.3)*min(1.,f*2.5);gl_FragColor=vec4(mix(vec3(.50,.64,.68),vec3(.88,.94,.96),smoothstep(.1,.75,p.y+s*.5-.2))*light,a*.92);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    const w = new THREE.PlaneGeometry(1, 1, 18, 5); w.setAttribute('q', new THREE.InstancedBufferAttribute(this.K, 1)); this.crest = new THREE.InstancedMesh(w, this.cm, 40); this.crest.frustumCulled = false; this.crest.renderOrder = 6; this.crest.count = 0; this.root.add(this.crest);
  }
  begin(dt: number) { this.n = this.nk = 0; this.fm.uniforms.time.value = (this.fm.uniforms.time.value + dt) % 1000; for (const q of this.map.values()) q.used = false; }
  put(key: number, id: string, p: Pose, dt: number) {
    const kind = p.kind ?? key % 4, m = craftModel(id, kind), d = CRAFT[id]; let q = this.map.get(key); if (!q) {
      const g = new THREE.Group(), add = (k: string, geo: Geo) => { const e = new THREE.Mesh(built(id + kind + k, geo), this.mat); e.castShadow = e.receiveShadow = true; g.add(e); return e; }; add('', m.hull); const load = m.load.p.length ? add('l', m.load) : null, ramp = m.ramp ? add('r', m.ramp.g) : null; if (ramp) ramp.position.set(m.ramp!.x, 0, m.ramp!.z); const vane = m.vane ? add('v', m.vane.g) : null; if (vane) vane.position.set(m.vane!.x, 0, m.vane!.z); g.rotation.order = 'ZYX';
      q = { g, ramp, load, vane, cargo: (m.cargo ?? []).map((e, i) => add('c' + i, e.g)), legs: (m.legs ?? []).map((l, i) => { const e = add('g' + i, l.g); e.position.set(l.x, l.y, l.z); e.rotation.order = 'ZXY'; return e; }), walk: 0, go: 0, s: 0, t: 0, fans: m.fans.map((f) => { const e = add('f', m.fan!); e.position.set(...f); return e; }), a: 0, r: 0, used: true }; this.root.add(g); this.map.set(key, q);
    }
    q.used = true; q.g.position.set(p.x, p.y, p.z + (p.rise ?? (p.ashore ? 1 : 0)) * m.dry); q.g.rotation.set(0, p.pitch ?? (d.air || p.quiet || p.ashore ? 0 : -Math.min(0.05, p.v * 0.006)), p.rot); if (q.load) q.load.visible = p.full; q.a += dt * (p.ashore && p.v < 0.1 ? 4 : 26); for (const f of q.fans) f.rotation.x = q.a; if (q.ramp) { q.r += Math.max(-dt / 5, Math.min(dt / 5, (p.ramp ? 1 : 0) - q.r)); const r = m.ramp!; q.ramp.rotation.y = r.shut + (r.down - r.shut) * q.r; } if (q.vane) { q.s += Math.max(-dt / 3, Math.min(dt / 3, (p.ashore ? 0 : 1) - q.s)); q.vane.rotation.y = m.vane!.stow + (0.2 - m.vane!.stow) * q.s; }
    if (m.legs) { q.go += Math.max(-dt * 2, Math.min(dt * 2, Math.min(1, Math.abs(p.v) * 1.5) - q.go)); q.walk = (q.walk + dt * Math.max(-1.1, Math.min(1.1, p.v / (1.2 * m.legs[0].reach)))) % 1; m.legs.forEach((l, i) => { const [a, b, c, up] = stride(l, q!.walk, q!.go); q!.legs[i].rotation.set(b, c, a); q!.legs[i].position.z = l.z + up; }); }
    if (q.cargo.length) { q.t = p.ramp ? (q.r >= 1 ? q.t + dt : 0) : 0; q.cargo.forEach((e, i) => { const c = m.cargo![i], u = (q!.t - c.t0) * c.v; e.visible = p.full && (c.shown || u > 0); if (e.visible) follow(e, c.path, Math.max(0, u)); }); }
    if (m.jets && p.wet !== undefined && p.wet > 0 && this.n < 118) { const k = Math.sin(Math.min(1, p.wet / 13) * Math.PI), C = Math.cos(p.rot) * d.len * 0.42, S = Math.sin(p.rot) * d.len * 0.42; if (k > 0.02) { this.lay(p.x + C, p.y + S, p.rot, k, 3.4, d.beam, 3); this.wave(p.x + C, p.y + S, p.rot, k * 1.25); } if (p.wet > d.len) this.lay(p.x, p.y, p.rot, Math.min(2.6, (p.wet - d.len) * 0.25), d.len, d.beam, 2); }
    if (p.quiet || (p.ashore && !d.air) || (!d.air && Math.abs(p.v) < 0.4) || this.n > 118) return; const lay = (w: number) => this.lay(p.x, p.y, p.rot, Math.min(Math.abs(p.v), 16), d.len, d.beam, w); if (d.air && !p.ashore) lay(1); if (Math.abs(p.v) > 0.4 && !p.ashore) { lay(m.jets ? 2 : 0); if (m.jets) this.wave(p.x + Math.cos(p.rot) * d.len * 0.45, p.y + Math.sin(p.rot) * d.len * 0.45, p.rot, Math.min(0.45, Math.abs(p.v) * 0.13)); }
  }
  private wave(x: number, y: number, rot: number, h: number) { if (this.nk > 39) return; this.K[this.nk] = h; this.o.position.set(x, y, 0); this.o.rotation.z = rot; this.o.updateMatrix(); this.crest.setMatrixAt(this.nk++, this.o.matrix); }
  private lay(x: number, y: number, rot: number, v: number, l: number, b: number, w: number) { this.A.set([v, l, b, w], this.n * 4); this.o.position.set(x, y, 0); this.o.rotation.z = rot; this.o.updateMatrix(); this.foam.setMatrixAt(this.n++, this.o.matrix); }
  end() { for (const [k, q] of this.map) if (!q.used) { this.root.remove(q.g); this.map.delete(k); } this.foam.count = this.n; this.foam.instanceMatrix.needsUpdate = true; this.foam.geometry.attributes.q.needsUpdate = true; this.crest.count = this.nk; this.crest.instanceMatrix.needsUpdate = true; this.crest.geometry.attributes.q.needsUpdate = true; }
  dispose() { this.mat.dispose(); this.fm.dispose(); this.foam.geometry.dispose(); this.foam.dispose(); this.cm.dispose(); this.crest.geometry.dispose(); this.crest.dispose(); }
}

/** Puts something `u` metres along a path, looking the way it goes. */
function follow(e: THREE.Object3D, path: V3[], u: number) { for (let i = 0; i + 1 < path.length; i++) { const [a, b] = [path[i], path[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (u > l && i + 2 < path.length) { u -= l; continue; } const f = Math.min(1, u / l); e.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); e.rotation.order = 'ZYX'; e.rotation.set(0, u > 0 ? Math.atan2(a[2] - b[2], Math.hypot(b[0] - a[0], b[1] - a[1])) : 0, u > 0 ? Math.atan2(b[1] - a[1], b[0] - a[0]) : 0); return; } }
/** A craft as it stands in the dock: everything stowed. */
export function stowed(id: string, kind: number) { const k = id + kind + '#'; let q = geos.get(k); if (!q) geos.set(k, (q = stowedGeo(id, kind).build())); return q; }
/** The same as loose surfaces, not yet made ready for drawing. */
export function stowedGeo(id: string, kind: number): Geo { const m = CRAFT[id].walks ? { ...craftModel(id, kind), ...walker(id, true) } : craftModel(id, kind), g = new Geo(), t = (e: Geo, x: number, z: number, a: number) => { const o = new Geo(); o.add(e); const C = Math.cos(a), S = Math.sin(a), turn = (v: number[], from: number) => { for (let i = from; i < v.length; i += 3) { const X = v[i], Z = v[i + 2]; v[i] = X * C + Z * S; v[i + 2] = Z * C - X * S; } }; turn(o.p, 0); turn(o.n, 0); g.add(o, x, 0, z); }; g.add(m.hull); g.add(m.load); if (m.ramp) t(m.ramp.g, m.ramp.x, m.ramp.z, m.ramp.shut); if (m.vane) t(m.vane.g, m.vane.x, m.vane.z, m.vane.stow); for (const c of m.cargo ?? []) if (c.shown) g.add(c.g, ...c.path[0]); if (m.fan) for (const f of m.fans) g.add(m.fan, ...f); for (const l of m.legs ?? []) g.add(l.g, l.x, l.y, l.z); return g; }

/** The ramp between the levels of a big landing ship: hinged at its forward end, it drops to the deck below or rises to the one above. */
export function tilting(I: Inside): Geo { const g = new Geo(), R = I.ramp, l = R.x1 - R.x0, w = R.y1 - R.y0, A = hex(0x6a7276), T = hex(0x565e62), Y = hex(0xc9a63a); g.box(-l / 2, 0, -0.7, l - 0.2, w - 0.3, 0.7, A, T, K.GRATE); for (const s of [1, -1]) g.box(-l / 2, s * (w / 2 - 0.5), 0, l - 0.4, 0.5, 0.06, Y, Y, K.CANVAS); for (let x = 2; x < l; x += 3) g.box(-x, 0, 0, 0.3, w - 2.4, 0.05, shade(T, 0.75), shade(T, 1.25)); return g; }
export function setTilt(m: THREE.Object3D, I: Inside, tip: number) { const R = I.ramp, a = Math.atan2(tip > 0 ? (R.hi - R.z) * tip : (R.z - R.lo) * tip, R.x1 - R.x0); m.position.set(R.x1, (R.y0 + R.y1) / 2, R.z + 0.02); m.rotation.y = a; m.scale.x = 1 / Math.cos(a); }
const MUD = hex(0x3a4246), LAMP = hex(0xd8d2b4);
/** The well inside a landing ship, her gate or bow doors, and the boats at her davits. */
export class WellLayer {
  private inner: [THREE.Vector3, THREE.Vector3] | null = null; root = new THREE.Group(); private room = new THREE.Group(); private gate: THREE.Mesh | null = null; private doors: THREE.Mesh[] = []; /** a nose that tips up, and the lengths of the ramp behind it */ private nose: { door: THREE.Mesh; ramp: THREE.Mesh[] } | null = null; private tilt = 0; private boats: THREE.Mesh[]; private queue: THREE.Mesh[] = []; private kind = ''; private tip: THREE.Mesh | null = null; private u: ShipUniforms; private own: ShipUniforms; private cut: [THREE.Vector3, THREE.Vector3] | null = null; private mat: THREE.MeshStandardMaterial; private ramp: THREE.Mesh | null = null; private falls: THREE.Mesh[] = []; private c: ShipClass;
  constructor(c: ShipClass, u: ShipUniforms) {
    this.c = c;
    this.u = u; const lone = loneUniforms(); this.own = { ...u, uAO: lone.uAO, uAORect: lone.uAORect, uCutA: lone.uCutA, uCutB: lone.uCutB, uCuts: lone.uCuts }; const mat = (this.mat = shipMaterial(this.own)), spec = AMPH[c.id], d = spec.dock, mesh = (g: Geo, to: THREE.Object3D) => { const m = new THREE.Mesh(g.build(), mat); m.castShadow = m.receiveShadow = true; to.add(m); return m; };
    this.boats = spec.davits.map((v) => { const b = craftModel(v.craft), g = new Geo(); g.add(b.hull); const r = b.ramp; if (r) { const t = new Geo(); t.add(r.g); g.add(t, r.x, 0, r.z); } const m = mesh(g, this.root); m.position.set(v.x, v.y, v.z); return m; }); this.root.add(this.room); this.room.visible = false;
    if (spec.ramp) {
      // The long ramp: two girders with a grating on them, a lip at the far end.
      const { l, w: b } = spec.ramp, g = new Geo(), A = hex(0x6a7276), T = hex(0x4a5154); g.box(l / 2, 0, 0.42, l, b, 0.16, A, T, K.GRATE); for (const s of [1, -1]) { g.box(l / 2, s * (b / 2 - 0.2), 0, l, 0.35, 0.95, A, shade(A, 1.1)); g.box(l / 2, s * b * 0.17, 0.05, l, 0.2, 0.38, shade(A, 0.8), A); } for (let x = 1; x < l; x += 2.2) g.box(x, 0, 0.12, 0.18, b - 0.6, 0.3, shade(A, 0.8), A); g.box(l + 0.6, 0, 0.3, 1.3, b, 0.14, A, T, K.GRATE); this.ramp = mesh(g, this.root);
      for (const s of [1, -1]) { const f = new Geo(); f.tube([0, 0, 0], [0, 0, -1], 0.07, 0.07, hex(0x1a1e20), 5); const m = mesh(f, this.root); m.position.set(c.L / 2 + 9, s * 2.3, 19.1); m.visible = false; this.falls.push(m); }
    }
    if (!d) return;
    const g = new Geo(), steel = MUD, q = d.at === 'stern' ? 1 : -1, L = c.L / 2, end = d.x + q * d.deep, H = d.top, w = d.half - 0.03, z0 = d.z, face = shade(steel, 1.5);
    if (d.run) {
      // The hold: floor, ribbed walls, roof and after bulkhead, open to the front once the nose is out of the way.
      const f = d.z, b = NOSE!.hinge[0], x1 = d.x + 2, W = 24, wall = shade(steel, 1.3); const I = d.inside, fl = (a: number, b: number, y0: number, y1: number, z = f) => g.quad([a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z], hex(0x4d5257), K.DECK); if (I) { /* open where the ramp goes down */ const R = I.ramp, dim = shade(steel, 0.9); fl(end, R.x0, -W, W); fl(R.x0, R.x1, R.y1, W); fl(R.x1, x1, -W, W); fl(R.x0 - 20, R.x1, -W, R.y1, R.lo); g.quad([R.x1, -W, R.lo], [R.x1, R.y1, R.lo], [R.x1, R.y1, f], [R.x1, -W, f], dim, K.STEEL); g.quad([R.x0, R.y1, R.lo], [R.x0, R.y1, f], [R.x1, R.y1, f], [R.x1, R.y1, R.lo], dim, K.STEEL); this.tip = mesh(tilting(I), this.room); } else fl(end, x1, -W, W); g.quad([end, -W, H], [end, W, H], [b, W, H], [b, -W, H], shade(steel, 0.8), K.STEEL); g.quad([end, -W, f], [end, W, f], [end, W, H], [end, -W, H], shade(steel, 0.7), K.STEEL); g.quad([b, -30, H], [b, 30, H], [b, 26, 47.4], [b, -26, 47.4], shade(wall, 0.8), K.STEEL);
      for (const s of [1, -1]) { g.quad([end, s * W, f], [b, s * W, f], [b, s * W, H], [end, s * W, H], wall, K.STEEL); g.quad([b, s * W, f], [b, s * 30.2, f], [b, s * 30.2, H], [b, s * W, H], shade(wall, 0.9), K.STEEL); for (let x = b - 3; x > end; x -= 9) { g.box(x, s * (W - 0.4), f, 1.2, 0.8, H - f, shade(wall, 0.8)); g.box(x - 4.5, s * (W - 0.3), H - 3, 3, 0.3, 0.6, LAMP, LAMP, K.CANVAS); } g.box((end + b) / 2, s * (W - 1.2), f + 12, b - end, 2.2, 0.4, wall, wall, K.GRATE); }
      const fr = HOLDS[c.id]?.front; if (fr) { fr.draw(g); for (const q of fr.berths) { const m = new THREE.Mesh(stowed(q.kind, 0), this.mat); m.castShadow = m.receiveShadow = true; m.position.set(q.x, q.y, q.z + (CRAFT[q.kind].low ?? 0)); m.rotation.z = q.r ?? 0; this.room.add(m); } }
      g.add(NOSE!.cheeks(true)); const dg = new Geo(); dg.add(NOSE!.door(), -b, 0, -NOSE!.hinge[1]); const door = mesh(dg, this.room); door.position.set(b, 0, NOSE!.hinge[1]); this.nose = { door, ramp: Array.from({ length: NOSE!.n }, (_, i) => mesh(NOSE!.ramp(i), this.room)) }; this.cut = [new THREE.Vector3(b + 0.02, -c.B, f - 0.38), new THREE.Vector3(L + 3, c.B, 60)]; /* and the end plate of the hull behind the nose */ this.inner = [new THREE.Vector3(end, -W, f + 0.02), new THREE.Vector3(b + 0.1, W, 47.4)];
    } else if (d.at === 'stern') {
      const zd = hullAt(c, -L * 0.9998).z, rake = d.x + L, X = (z: number) => -L + rake * (1 - Math.max(0, z) / zd) + 0.03; for (const s of [1, -1]) { g.quad([X(z0), s * w, z0], [end, s * w, z0], [end, s * w, H], [X(H), s * w, H], face, K.STEEL); for (let x = d.x + 3; x < end; x += 4) g.box(x, s * (w - 0.12), z0, 0.25, 0.2, H - z0, shade(face, 0.8)); g.box((d.x + end) / 2, s * (w - 0.35), z0 + (H - z0) * 0.55, d.deep - 2, 0.7, 0.14, face, face, K.GRATE); for (let x = d.x + 6; x < end; x += 9) g.box(x, s * (w - 0.2), H - 1.2, 1.4, 0.2, 0.3, LAMP, LAMP, K.CANVAS); }
      g.quad([X(z0), -w, z0], [end, -w, z0], [end, w, z0], [X(z0), w, z0], hex(0x5b4e3a), K.DECK); g.quad([X(H), -w, H], [X(H), w, H], [end, w, H], [end, -w, H], shade(steel, 0.8), K.STEEL); g.quad([end, -w, z0], [end, -w, H], [end, w, H], [end, w, z0], shade(steel, 0.6), K.STEEL);
      const p = new Geo(), h = H - z0 - 0.1; p.box(0, 0, 0, 0.35, w * 2, h, shade(GREY, 0.95), GREY); for (let i = 0; i <= 8; i++) p.box(-0.26, -w + 0.2 + ((2 * w - 0.4) * i) / 8, 0, 0.2, 0.2, h, GREY); for (let i = 1; i < 12; i++) p.box(0.2, 0, (h * i) / 12, 0.08, w * 1.8, 0.1, shade(GREY, 0.6)); this.gate = mesh(p, this.room); this.gate.position.set(X(z0) + 0.1, 0, z0); this.tilt = -Math.atan((X(z0) - X(H)) / (H - z0)); this.cut = [new THREE.Vector3(-L - 2, -d.half, z0 - 0.05), new THREE.Vector3(d.x + 1.2, d.half, H)];
    } else {
      // The whole shell of the bow opens: a floor and a roof close off the space, a frame stands at the hinges.
      const xa = d.flat ? d.x : d.x - 7, lo = z0 - 0.3, hi = d.top + 0.45, side = (x: number, z: number) => { const a = hullAt(c, x), b = hullAt(c, x, true), k = Math.min(1, Math.max(0, z / a.z)); return Math.max(0.01, Math.min(d.flat ? w + 0.05 : 99, b.hb + (a.hb - b.hb) * k)); }, tip = d.flat ? xa + 0.6 : L - 0.02, xs = Array.from({ length: 12 }, (_, i) => xa + ((tip - xa) * i) / 11);
      for (const [z, col] of [[lo, hex(0x4d4538)], [hi, steel]] as [number, V3][]) for (let i = 0; i < 11; i++) g.quad([xs[i], -side(xs[i], z), z], [xs[i + 1], -side(xs[i + 1], z), z], [xs[i + 1], side(xs[i + 1], z), z], [xs[i], side(xs[i], z), z], col, K.DECK);
      for (const s of [1, -1]) { g.quad([xa, s * w, lo], [xa, s * side(xa, lo), lo], [xa, s * side(xa, hi), hi], [xa, s * w, hi], face, K.STEEL); g.quad([xa, s * w, lo], [end, s * w, lo], [end, s * w, hi], [xa, s * w, hi], face, K.STEEL); for (let x = xa - 5; x > end; x -= 8) g.box(x, s * (w - 0.1), H - 0.9, 1.2, 0.15, 0.25, LAMP, LAMP, K.CANVAS); } g.quad([end, -w, lo], [xa, -w, lo], [xa, w, lo], [end, w, lo], hex(0x5b4e3a), K.DECK); g.quad([end, -w, hi], [xa, -w, hi], [xa, w, hi], [end, w, hi], shade(steel, 0.8), K.STEEL); g.quad([end, -w, lo], [end, w, lo], [end, w, hi], [end, -w, hi], shade(steel, 0.6), K.STEEL);
      const p = new Geo(), h = H - z0 + 0.3; p.box(0, 0, 0, 0.25, w * 2 - 0.1, h, shade(GREY, 0.95), GREY); for (let i = 1; i < 9; i++) p.box(-0.15, 0, (h * i) / 9, 0.08, w * 1.8, 0.09, shade(GREY, 0.6)); this.gate = mesh(p, this.room); this.gate.position.set(xa + 0.2, 0, lo + 0.1);
      if (!d.flat) for (const s of [1, -1]) { const e = new Geo(), y0 = side(xa, (lo + hi) / 2), P = (x: number, z: number, k = 0): V3 => [x - xa, s * (side(x, z) - k) - s * y0, z], zs = [lo, (lo + hi) / 2, hi], col = c.nation === 'USSR' ? SOV : c.year < 1946 ? hex(0x5b6a78) : GREY; for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) { e.quad(P(xs[i], zs[j]), P(xs[i + 1], zs[j]), P(xs[i + 1], zs[j + 1]), P(xs[i], zs[j + 1]), col, K.STEEL); } for (const z of zs) for (let i = 0; i < 10; i += 1) e.tube(P(xs[i], z, 0.15), P(xs[i + 1], z, 0.15), 0.12, 0.12, shade(col, 0.7), 4); const m = mesh(e, this.room); m.position.set(xa, s * y0, 0); this.doors.push(m); }
      this.cut = [new THREE.Vector3(xa + 0.02, d.flat ? -w : -c.B, lo), new THREE.Vector3(L + 3, d.flat ? w : c.B, hi)];
    }
    mesh(g, this.room);
  }
  /** The craft waiting inside, one kind at a time. */
  private line(l: Landing) {
    const I = l.spec.dock!.inside; if (I) { let n = 0; for (const [type, all] of l.spec.stock) { const left = l.stock.find((q) => q.type === type)!.n; I.of(type).forEach((b, i) => { if (i < all - left || b.z < I.ramp.z || b.x < 96) return; let m = this.queue[n]; if (!m) { m = new THREE.Mesh(undefined, this.mat); m.castShadow = m.receiveShadow = true; this.room.add(m); this.queue.push(m); } n++; m.visible = true; m.geometry = stowed(type, 0); m.position.set(b.x, b.y, b.z + (CRAFT[type].low ?? 0)); m.rotation.z = b.r ?? 0; }); } for (; n < this.queue.length; n++) this.queue[n].visible = false; if (this.tip) setTilt(this.tip, I, l.tip); return; }
    const dry = l.low < l.spec.dock!.z + 0.3, own = l.stock.find((q) => q.type === l.type), s = /* tractors stand on the dry floor, the rest in the flooded dock */ (dry ? l.stock.find((q) => CRAFT[q.type].swims) : undefined) ?? own ?? l.stock.find((q) => q.n > 0 && (dry || !CRAFT[q.type].swims)); if (s) this.kind = s.type; const q = l.stock.find((e) => e.type === this.kind), all = l.spec.stock.find((e) => e[0] === this.kind)?.[1] ?? 0, d = CRAFT[this.kind], z0 = l.spec.dock!.z; let n = 0;
    /* with the dock flooded they are on the vehicle deck forward */ if (q && d && (dry || !d.swims)) for (let i = 0; i < q.n; i++) { const b = berthOf(l.spec, q.type, i, all); if (!b.shown) continue; let m = this.queue[n]; if (!m) { m = new THREE.Mesh(undefined, this.mat); m.castShadow = m.receiveShadow = true; this.room.add(m); this.queue.push(m); } n++; m.visible = true; m.geometry = stowed(q.type, (((all - 1 - i) % 4) + 4) % 4); m.position.set(b.x, b.y, d.swims ? z0 + d.low! : Math.max(z0 + (d.air ? 0 : craftModel(q.type).dry), l.low)); m.rotation.z = l.spec.dock!.at === 'stern' && (d.swims || d.air) ? Math.PI : 0; }
    for (; n < this.queue.length; n++) this.queue[n].visible = false;
  }
  /** The bow ramp on its way: along the deck until its foot is at the stem, then down on the falls. */
  private slide(r: number, o: NonNullable<Amph['ramp']>) {
    const c = this.c, tip = c.L / 2 - 0.4, D = (x: number) => hullAt(c, x).z + 0.12, ease = (f: number) => { f = Math.min(1, Math.max(0, f)); return f * f * (3 - 2 * f); }, a = o.x + (tip - o.x) * ease(r / 0.6), za = D(a), far = Math.min(tip, a + o.l), flat = far - a > 2 ? Math.atan2(D(far) - za, far - a) : 0, k = ease((r - 0.6) / 0.4), t = flat + (-Math.asin(Math.min(0.9, o.drop / o.l)) - flat) * k;
    this.ramp!.position.set(a, 0, za); this.ramp!.rotation.y = -t; for (const f of this.falls) { const u = f.position.x - a, z = za + u * Math.tan(t) + 0.8; f.visible = r > 0.5 && u < o.l; f.scale.z = Math.max(0.1, f.position.z - z); }
  }
  pose(l: Landing) {
    if (this.ramp) this.slide(l.ramp, l.spec.ramp!);
    this.boats.forEach((b, i) => { b.visible = l.davit[i]; }); const u = this.u, c = this.cut; this.own.uWater = u.uWater; if (!c) return; let n = u.uCuts.value; for (let i = 0; i < n; i++) if (u.uCutA.value[i].equals(c[0])) { n = i; break; } const open = l.gate > 0.002; this.room.visible = open; if (open && n < CUTS) { u.uCutA.value[n].copy(c[0]); u.uCutB.value[n].copy(c[1]); n++; } if (open && this.inner && n < CUTS) { u.uCutA.value[n].copy(this.inner[0]); u.uCutB.value[n].copy(this.inner[1]); n++; } u.uCuts.value = n; if (!open) return; this.line(l);
    if (this.nose) {
      // First the nose goes up, then the three lengths of the ramp slide out over one another and tip down to the water.
      const e = (a: number, b: number) => { const t = Math.min(1, Math.max(0, (l.gate - a) / (b - a))); return t * t * (3 - 2 * t); }, { x, z, l: len } = NOSE!, out = e(0.4, 0.85), tip = e(0.55, 1) * Math.atan2(z + 1.4, l.spec.dock!.run!), k = -26 * (1 - out); this.nose.door.rotation.y = -1.02 * e(0, 0.5); this.nose.ramp.forEach((r, i) => { const at = k + i * (len - 1) * out; r.position.set(x + at * Math.cos(tip), 0, z + 0.05 - Math.max(0, at) * Math.sin(tip) - i * 0.06 * out + (1 - out) * (2 - i) * 0.1); r.rotation.y = tip; }); return;
    }
    if (this.doors.length) { const a = Math.min(1, l.gate / 0.55), r = Math.max(0, (l.gate - 0.5) / 0.5); this.doors.forEach((d, i) => { d.rotation.z = (i ? -1 : 1) * a * 1.95; }); this.gate!.rotation.y = r * 1.72; } else if (l.spec.dock!.flat) this.gate!.rotation.y = 1.95 * l.gate; else this.gate!.rotation.y = this.tilt + (-Math.PI / 2 - GATE - this.tilt) * l.gate;
  }
  dispose() { for (const m of this.queue) m.geometry = none; this.root.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); this.mat.dispose(); }
}

const none = new THREE.BufferGeometry();
/** A strip of coast: surf, wet and dry sand, and scrub behind it. */
function beach(z: Zone) {
  const cols = 260, off = [-420, -200, -90, -40, -14, 0, 10, 26, 60, 110, 190, 320, 600, 1000], p: number[] = [], d: number[] = [], ix: number[] = [], R = off.length + 6; let n = 0;
  for (let i = 0; i <= cols; i++) { const a = (i / cols - 0.5) * z.w * 1.3, s = Math.max(-LAND - 700, shoreAt(z, a)), back = -LAND, rows: [number, number][] = []; for (const o of off) rows.push([s - o, 0]); for (const o of [60, 25, 0, -20, -120, -300]) rows.push([back + o, 1]); const mid = (s + back) / 2; for (const [r, side] of rows) { const y = side ? Math.min(mid, r) : Math.max(mid, r), q = fromShore(z, a, side && r < back ? r : y); p.push(q.x - z.x, q.y - z.y, 0.04); d.push(Math.min(s - (side && r < back ? r : y), (side && r < back ? r : y) - back)); n++; } if (i < cols) for (let j = 0; j < R - 1; j++) { const b = i * R + j; ix.push(b, b + R, b + 1, b + 1, b + R, b + R + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(d, 1)); g.setIndex(ix); void n; return g;
}
export const beachMat = () => new THREE.ShaderMaterial({ ...LAID, side: THREE.DoubleSide, uniforms: { time: { value: 0 }, light: { value: new THREE.Color(1, 1, 1) }, mpp: { value: 1 } }, vertexShader: 'attribute float d;varying float D;varying vec2 w;void main(){D=d;w=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform float time,mpp;uniform vec3 light;varying float D;varying vec2 w;float h(vec2 a){vec3 q=fract(vec3(a.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 a){vec2 i=floor(a),r=fract(a);r=r*r*(3.-2.*r);return mix(mix(h(i),h(i+vec2(1,0)),r.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),r.x),r.y);}
  void main(){float b=n(w/61.)*.6+n(w/17.)*.4,f=n(w/3.1)*.5+n(w/1.1)*.5;f=mix(f,.5,smoothstep(.4,3.,mpp));float d=D+(b-.5)*7.;vec3 c;float a=1.;
    if(d<0.){a=smoothstep(-400.,-8.,d)*.72;c=mix(vec3(.05,.24,.27),vec3(.32,.47,.40),smoothstep(-130.,0.,d));
      float s=0.;for(int i=0;i<3;i++){float k=fract(time*.028+float(i)*.333+n(w/140.)*.25),x=mix(-62.,4.,k);s+=smoothstep(5.5,0.,abs(d-x))*k*smoothstep(.22,.6,n(vec2(w/9.)+float(i)*9.+time*.12)+k*.2);}
      c=mix(c,vec3(.9,.94,.95),clamp(s,0.,1.));a=max(a*step(.001,a),clamp(s,0.,1.)*.9);}
    else{vec3 sand=mix(vec3(.50,.43,.31),vec3(.62,.55,.41),b)*(.88+.24*f);c=mix(vec3(.30,.26,.20),sand,smoothstep(3.,16.,d));float sc=smoothstep(.42,.6,n(w/33.)+smoothstep(50.,190.,d)-.55);
      vec3 gr=mix(vec3(.17,.21,.11),vec3(.29,.31,.17),mix(n(w/88.+3.),n(w/310.+3.),smoothstep(3.,12.,mpp)))*(.75+.5*f);gr=mix(gr,vec3(.10,.15,.08),mix(smoothstep(.58,.70,n(w/21.+40.)),smoothstep(.45,.75,n(w/160.+40.))*.6,smoothstep(2.,9.,mpp))*smoothstep(150.,260.,d));c=mix(c,gr,sc);float t=abs(d-240.-n(w/210.)*60.);c=mix(c,vec3(.45,.39,.28),smoothstep(5.,3.,t));float sw=smoothstep(.0,3.,d-1.-2.*sin(time*.25+w.x*.02));c=mix(vec3(.75,.8,.8),c,sw);}
    gl_FragColor=vec4(c*light*1.05,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` });

/** Landing craft and shores in the battle view. */
export class LandingLayer {
  private v: View; private set = new CraftSet(); private shores = new Map<Zone, THREE.Mesh>(); private mat = beachMat(); /** whose eyes: craft of the other side show only when seen */ side = -1; isle: IslandLayer;
  constructor(v: View) { this.v = v; this.isle = new IslandLayer(v); v.scene.add(this.isle.root); v.scene.add(this.set.root); this.set.u.uWaterFx.value = 1; }
  clear() { this.isle.clear(); for (const m of this.shores.values()) { this.v.scene.remove(m); m.geometry.dispose(); } this.shores.clear(); this.set.begin(0); this.set.end(); }
  update(w: World, dt: number) {
    const v = this.v; this.mat.uniforms.time.value = w.t % 5000; this.mat.uniforms.light.value.copy(v.lightC); this.mat.uniforms.mpp.value = v.mpp;
    for (const z of w.zones) { let m = this.shores.get(z); if (!m) { m = new THREE.Mesh(z.isle ? isleGround(z) : beach(z), this.mat); m.frustumCulled = false; m.renderOrder = -9; v.scene.add(m); this.shores.set(z, m); } m.position.set(z.x - v.x, z.y - v.y, 0); }
    this.isle.update(w, dt); const s = this.set; s.light.value.copy(v.lightC); s.u.uWater.value.copy(v.water); s.begin(dt); for (const c of w.craft) if (v.mpp < 3 && (this.side < 0 || c.seen[this.side] || w.over >= 0) && v.onScreen(c.x, c.y, 120)) {
      s.put(c.uid, c.def.id, craftPose(w, c, c.x + Math.sin(c.hdg) * c.v * v.lag - v.x, c.y + Math.cos(c.hdg) * c.v * v.lag - v.y, Math.PI / 2 - c.hdg), dt);
      /* air that comes up from one walking below */ if (sunken(c) && dt > 0 && Math.random() < dt * 1.2) v.parts.add(PK.FOAM, c.x + (Math.random() - 0.5) * 5, c.y + (Math.random() - 0.5) * 5, 0.8, 3.5, 3.5, [0.75, 0.84, 0.86], 0.35);
      if (c.hp < c.def.hp * 0.55 && dt > 0 && Math.random() < dt * 3) v.parts.add(PK.SMOKE, c.x, c.y, 1, 8, 8, [0.09, 0.085, 0.08], 0.6, { drag: 1 });
    } s.end();
  }
}
/** How a craft is drawn: ramp, load, and whether it stands on the beach. */
export function craftPose(w: World, c: Craft, x: number, y: number, rot: number, full = c.troops > 0): Pose {
  let dry = false, rise = 0; const g = c.def.low ? Math.max(14, c.def.low * 4) : 5; if (c.def.inland) for (const z of w.zones) { const dx = c.x - z.x, dy = c.y - z.y, sn = Math.sin(z.hdg), cs = Math.cos(z.hdg), a = dx * cs - dy * sn; if (Math.abs(a) < z.w / 2) { const off = -(dx * sn + dy * cs) - shoreAt(z, a); if (off < 2) dry = true; if (off < g - 2) rise = Math.max(rise, Math.min(1, (g - 2 - off) / g)); } }
  const quiet = sunken(c) || c.st === 'out' || c.st === 'dock' || c.st === 'lower' || c.st === 'hoist'; const l = w.ships[c.home]?.landing, e = l ? wade(l, c) : null; return { x, y, z: e ? e.z : c.z, kind: c.slot % 4, ...(e ? { pitch: e.pitch, wet: e.wet } : c.def.low && rise > 0 && rise < 1 ? { pitch: (c.st === 'back' ? 0.12 : -0.12) * Math.sin(rise * Math.PI) } : {}), rise, rot, v: c.v, ramp: c.st === 'ashore', full, ashore: dry, quiet };
}
