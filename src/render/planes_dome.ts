import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

/** Radar dishes on radar planes. Each is built round its own axis, so that it can go round once every ten seconds or so. */
interface Dome { x: number; z: number; build: (g: Geo) => void }
const disc = (g: Geo, prof: P2[], col: (i: number) => V3) => g.skin(prof.map(([q, h]) => Array.from({ length: 48 }, (_, i): V3 => { const a = (i / 48) * 6.2832; return [Math.cos(a) * q, Math.sin(a) * q, h]; })), col, K.CANVAS);
/** Pale strip across a dark dish, where the aerial looks out. */
const strip = (g: Geo, st: P2[], q: number, col: V3) => { for (let i = 0; i < st.length - 1; i++) for (const s of [1, -1]) { const [a, za] = st[i], [b, zb] = st[i + 1], A: V3 = [q, s * a, za + 0.03], B: V3 = [q, s * b, zb + 0.03], D: V3 = [-q, s * a, za + 0.03], E: V3 = [-q, s * b, zb + 0.03]; if (s > 0) g.quad(A, B, E, D, col, K.CANVAS); else g.quad(D, E, B, A, col, K.CANVAS); } };
const thick = (R: number, h: number): P2[] => [[0.02, h], [R * 0.4, h * 0.91], [R * 0.75, h * 0.6], [R * 0.95, h * 0.22], [R, 0], [R * 0.95, -h * 0.22], [R * 0.75, -h * 0.6], [R * 0.4, -h * 0.91], [0.02, -h]];
export const DOMES: Record<string, Dome> = {
  e2: { x: -1.55, z: 3.45, build: (g) => { const r = 3.66, top = hex(0xa3aaac), low = hex(0xd8dad6), dk = hex(0x1b1f23); disc(g, [[0.02, 0.4], [r * 0.45, 0.36], [r * 0.8, 0.23], [r * 0.97, 0.07], [r, 0], [r * 0.97, -0.08], [r * 0.78, -0.24], [r * 0.4, -0.36], [0.02, -0.4]], (i) => (i < 4 ? shade(top, 1.05) : low)); g.box(0, 0, 0.36, 0.95, r * 1.1, 0.045, shade(top, 0.7), shade(top, 0.72), K.CANVAS); g.box(0, 0, 0.39, 0.5, 0.5, 0.05, dk, dk); } },
  e3: { x: -6.7, z: 6.15, build: (g) => { const pr = thick(4.57, 0.92); disc(g, pr, () => hex(0x2f3436)); strip(g, pr.slice(0, 5), 0.75, hex(0xc9ccc8)); } },
  a50: { x: -3.5, z: 6.35, build: (g) => { const pr = thick(5.25, 1.0); disc(g, pr, () => hex(0x8f979a)); strip(g, pr.slice(0, 5), 1.15, hex(0xd3d6d3)); } },
};
/** The dish as part of a parked aircraft. */
DOMES.e2d = DOMES.e2;
export const dome = (g: Geo, id: string) => { const d = DOMES[id], t = new Geo(); d.build(t); g.add(t, d.x, 0, d.z); };
