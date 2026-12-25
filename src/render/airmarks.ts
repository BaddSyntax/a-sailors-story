import { Geo, K, hex } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { MARKS_X, badges } from '#extra/marks.ts';
import type { ExtraBadge } from '#extra/marks.ts';

/** National markings, drawn flat round the origin (x = up or forward) as coloured triangles, then laid on a surface by the caller. */
export type Badge = ExtraBadge | 'nigeria' | 'iraq' | 'saudi' | 'israel' | 'star' | 'star42' | 'usaf' | 'lowvis' | 'cross' | 'iron' | 'sun' | 'sunw' | 'red' | 'russia' | 'roundel' | 'raf' | 'rafc' | 'raflow' | 'sea' | 'france' | 'francew' | 'aero' | 'italy' | 'fasci' | 'sweden' | 'china' | 'chinalow' | 'argentina' | 'canada' | 'anzac' | 'greece' | 'yugo' | 'star30' | 'ironw' | 'dutch' | 'norway' | 'denmark' | 'spain' | 'turkey' | 'india' | 'brazil' | 'colombia' | 'peru' | 'none';
export type Tri = [P2, P2, P2, V3, number];
const W = hex(0xe2e2dc), INK = hex(0x202833), RED = hex(0xa8262a), NAVY = hex(0x24325a), BLUE = hex(0x2f4c86), YEL = hex(0xd3b23a);
const ring = (o: Tri[], r0: number, r1: number, c: V3, lay = 0) => { const n = 24; for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832, p = (t: number, r: number): P2 => [Math.cos(t) * r, Math.sin(t) * r]; if (r0 > 0.001) { o.push([p(a, r0), p(a, r1), p(b, r1), c, lay]); o.push([p(a, r0), p(b, r1), p(b, r0), c, lay]); } else o.push([[0, 0], p(a, r1), p(b, r1), c, lay]); } };
const star = (o: Tri[], r: number, c: V3, lay = 1, k = 0.382, n = 5) => { const p = (i: number): P2 => { const a = (i / (n * 2)) * 6.2832, q = i % 2 ? r * k : r; return [Math.cos(a) * q, Math.sin(a) * q]; }; for (let i = 0; i < n * 2; i++) o.push([[0, 0], p(i), p(i + 1), c, lay]); };
const rect = (o: Tri[], x0: number, x1: number, y0: number, y1: number, c: V3, lay = 0) => { const n = Math.max(1, Math.round((y1 - y0) / Math.max(0.2, x1 - x0))); for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n; o.push([[x0, a], [x1, a], [x1, b], c, lay]); o.push([[x0, a], [x1, b], [x0, b], c, lay]); } };
const rings = (o: Tri[], l: [number, V3][]) => l.forEach(([r, c], i) => ring(o, l[i + 1]?.[0] ?? 0, r, c));
const DRAW: Record<Badge, (o: Tri[]) => void> = {
  star: (o) => { for (const s of [1, -1]) rect(o, -0.25, 0.25, s > 0 ? 0.95 : -2, s > 0 ? 2 : -0.95, W); ring(o, 0, 1, NAVY); star(o, 0.95, W); },
  ...badges({ ring, star, rect }),
  star42: (o) => { ring(o, 0, 1, NAVY); star(o, 0.96, W); },
  usaf: (o) => { for (const s of [1, -1]) { const q = (a: number, b: number) => (s > 0 ? [a, b] : [-b, -a]) as [number, number]; rect(o, -0.32, 0.32, ...q(0.95, 2.08), NAVY); rect(o, -0.25, 0.25, ...q(0.95, 2), W, 1); rect(o, -0.08, 0.08, ...q(0.95, 2), RED, 2); } ring(o, 0, 1.06, NAVY); star(o, 0.95, W, 2); },
  lowvis: (o) => { const c = hex(0x6d777d); for (const s of [1, -1]) for (const e of [0.18, -0.26]) rect(o, e, e + 0.08, s > 0 ? 0.95 : -2, s > 0 ? 2 : -0.95, c); ring(o, 0.92, 1, c); star(o, 0.92, c, 0); },
  cross: (o) => { const b = hex(0x17181a); rect(o, -0.32, 0.32, -1, 1, W); rect(o, -1, 1, -0.32, 0.32, W, 0.5); rect(o, -0.18, 0.18, -1, 1, b, 1); rect(o, -1, 1, -0.18, 0.18, b, 1.5); },
  iron: (o) => { const b = hex(0x17181a); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a), q = (x: number, y: number): P2 => [x * c - y * s, x * s + y * c]; for (const [k, col, l] of [[1.1, W, 0], [0.94, b, 1]] as [number, V3, number][]) { const e = k > 1 ? 0.12 : 0; o.push([q(0, 0), q(k, -0.38 - e), q(k, 0.38 + e), col, l]); o.push([q(0, 0), q(k * 0.35, 0.16 + e), q(k, 0.38 + e), col, l]); o.push([q(0, 0), q(k * 0.35, -0.16 - e), q(k, -0.38 - e), col, l]); } } },
  sun: (o) => ring(o, 0, 1, RED), sunw: (o) => rings(o, [[1.1, W], [0.95, RED]]),
  red: (o) => { star(o, 1.2, W, 0, 0.45); star(o, 1, RED, 1, 0.42); }, russia: (o) => { star(o, 1.3, RED, 0, 0.44); star(o, 1.18, W, 1, 0.42); star(o, 1.02, BLUE, 2, 0.4); star(o, 0.88, RED, 3, 0.38); },
  roundel: (o) => rings(o, [[1, NAVY], [0.42, RED]]), raf: (o) => rings(o, [[1.12, YEL], [1, NAVY], [0.62, W], [0.38, RED]]), rafc: (o) => rings(o, [[1.08, YEL], [1, NAVY], [0.6, W], [0.46, RED]]), raflow: (o) => rings(o, [[1, hex(0x3d5378)], [0.5, hex(0x9a4a48)]]), sea: (o) => rings(o, [[1, NAVY], [0.75, W], [0.4, RED]]),
  france: (o) => rings(o, [[1.08, YEL], [1, RED], [0.68, W], [0.36, BLUE]]), francew: (o) => rings(o, [[1, RED], [0.68, W], [0.36, BLUE]]), aero: (o) => { rings(o, [[1.08, YEL], [1, RED], [0.68, W], [0.36, BLUE]]); rect(o, -0.62, 0.62, -0.06, 0.06, INK, 1); rect(o, 0.36, 0.44, -0.3, 0.3, INK, 1.2); for (const s of [1, -1]) { rect(o, -0.6, -0.5, s > 0 ? 0 : -0.4, s > 0 ? 0.4 : 0, INK, 1.2); rect(o, -0.5, -0.25, s > 0 ? 0.32 : -0.42, s > 0 ? 0.42 : -0.32, INK, 1.2); } },
  italy: (o) => rings(o, [[1, hex(0x2f6b3f)], [0.68, W], [0.36, RED]]), fasci: (o) => { rings(o, [[1, INK], [0.9, W]]); for (const y of [-0.42, 0, 0.42]) { rect(o, -0.7, 0.7, y - 0.07, y + 0.07, INK, 1); rect(o, 0.25, 0.55, y + 0.05, y + 0.24, INK, 1.2); } },
  sweden: (o) => { ring(o, 0, 1.08, YEL); ring(o, 0, 0.92, BLUE, 1); for (const [x, y] of [[0.42, 0], [-0.28, 0.36], [-0.28, -0.36]] as P2[]) { rect(o, x - 0.18, x + 0.12, y - 0.2, y + 0.2, YEL, 2); for (const e of [-0.2, 0, 0.2]) o.push([[x + 0.1, y + e * 0.85 - 0.09], [x + 0.1, y + e * 0.85 + 0.09], [x + 0.34, y + e * 1.1], YEL, 2]); } },
  china: (o) => { for (const s of [1, -1]) { rect(o, -0.36, 0.36, s > 0 ? 0.5 : -1.95, s > 0 ? 1.95 : -0.5, YEL); rect(o, -0.28, 0.28, s > 0 ? 0.5 : -1.9, s > 0 ? 1.9 : -0.5, RED, 1); rect(o, -0.05, 0.05, s > 0 ? 0.5 : -1.95, s > 0 ? 1.95 : -0.5, YEL, 1.5); } star(o, 1.18, YEL, 2, 0.45); star(o, 1, RED, 3, 0.42); },
  chinalow: (o) => { const c = hex(0x5d6669); for (const s of [1, -1]) for (const e of [0.18, -0.26]) rect(o, e, e + 0.08, s > 0 ? 0.7 : -1.9, s > 0 ? 1.9 : -0.7, c); star(o, 1, c, 0, 0.42); }, argentina: (o) => rings(o, [[1, hex(0x6fa3cf)], [0.66, W], [0.34, hex(0x6fa3cf)]]), canada: (o) => { rings(o, [[1, NAVY], [0.75, W]]); star(o, 0.62, RED, 1, 0.45, 11); }, anzac: (o) => { rings(o, [[1, NAVY], [0.75, W]]); rect(o, -0.34, 0.02, -0.14, 0.3, RED, 1); rect(o, -0.05, 0.12, -0.4, 0.2, RED, 1.2); rect(o, 0.1, 0.5, -0.28, -0.12, RED, 1); },
  israel: (o) => { ring(o, 0, 1, W); star(o, 0.86, BLUE, 1, 0.577, 6); }, greece: (o) => rings(o, [[1, hex(0x3b78b5)], [0.66, W], [0.34, hex(0x3b78b5)]]), yugo: (o) => { rings(o, [[1, NAVY], [0.68, W], [0.36, RED]]); rect(o, -0.62, 0.62, -0.09, 0.09, W, 1); rect(o, -0.09, 0.09, -0.62, 0.62, W, 1.1); }, star30: (o) => { ring(o, 0, 1, NAVY); star(o, 0.96, W); ring(o, 0, 0.32, RED, 2); }, ironw: (o) => { rect(o, -1.12, 1.12, -1.12, 1.12, W, -0.5); DRAW.iron(o); },
  dutch: (o) => { const l = [hex(0xa8262a), W, BLUE]; for (let k = 0; k < 3; k++) for (let i = 0; i < 8; i++) { const a = 0.524 + ((k + i / 8) / 3) * 6.2832, b = 0.524 + ((k + (i + 1) / 8) / 3) * 6.2832; o.push([[0, 0], [Math.cos(a), Math.sin(a)], [Math.cos(b), Math.sin(b)], l[k], 0]); } ring(o, 0, 0.3, hex(0xd9782c), 1); },
  norway: (o) => { rings(o, [[1, BLUE], [0.93, W], [0.86, RED]]); rect(o, -0.36, 0.36, -0.8, 0.8, W, 1); rect(o, -0.2, 0.2, -0.83, 0.83, BLUE, 2); }, denmark: (o) => rings(o, [[1.1, W], [1, RED], [0.5, W]]), spain: (o) => rings(o, [[1, RED], [0.7, YEL], [0.38, RED]]), peru: (o) => rings(o, [[1, RED], [0.7, W], [0.4, RED]]), turkey: (o) => rings(o, [[1, RED], [0.7, W], [0.4, RED]]),
  india: (o) => rings(o, [[1, hex(0xd9822f)], [0.68, W], [0.36, hex(0x2f6b3f)]]), brazil: (o) => rings(o, [[1, hex(0x2f6b3f)], [0.78, YEL], [0.52, BLUE]]),
  colombia: (o) => { for (let i = 0; i < 24; i++) { const p = (q: number): P2 => [Math.cos((q / 24) * 6.2832 - Math.PI / 2) , Math.sin((q / 24) * 6.2832 - Math.PI / 2)]; o.push([[0, 0], p(i), p(i + 1), i < 12 ? YEL : i < 18 ? RED : BLUE, 0]); } star(o, 0.5, W); },
  nigeria: (o) => rings(o, [[1, hex(0x1f6b45)], [0.68, W], [0.36, hex(0x1f6b45)]]),
  saudi: (o) => rings(o, [[1, hex(0x1f5f38)], [0.8, W], [0.5, hex(0x1f5f38)]]),
  iraq: (o) => { for (const [k, c, l] of [[1.15, INK, 0], [0.86, hex(0x2f6b3f), 1]] as [number, V3, number][]) o.push([[k, 0], [-k / 2, k * 0.866], [-k / 2, -k * 0.866], c, l]); },
  none: () => {},
};
const cut = (o: Tri[], max: number): Tri[] => { const out: Tri[] = [], go = (t: Tri, d: number) => { const l = [0, 1, 2].map((i) => Math.hypot((t[i] as P2)[0] - (t[(i + 1) % 3] as P2)[0], (t[i] as P2)[1] - (t[(i + 1) % 3] as P2)[1])), m = Math.max(...l); if (d > 4 || m < max) { out.push(t); return; } const i = l.indexOf(m), a = t[i] as P2, b = t[(i + 1) % 3] as P2, c = t[(i + 2) % 3] as P2, e: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; go([a, e, c, t[3], t[4]], d + 1); go([e, b, c, t[3], t[4]], d + 1); }; for (const t of o) go(t, 0); return out; };
const sets = new Map<string, Tri[]>();
/** Lay a marking on a surface. `at` turns marking coordinates (metres) into a point on the skin and `n` is the way the skin faces there. */
export function lay(g: Geo, own: Badge, r: number, n: V3, at: (u: number, v: number, lift: number) => V3, fine = 0.7) {
  const kind = DRESS.as ?? own; DRESS.used.push(kind); const k = kind + fine; let t = sets.get(k); if (!t) { t = []; DRAW[kind](t); t = cut(t, fine); sets.set(k, t); }
  for (const [a, b, c, col, l] of t) { const e = 0.012 + l * 0.005, q = (p: P2) => at(p[0] * r, p[1] * r, e); g.tri(q(a), q(b), q(c), col, K.CANVAS, n, n, n); }
}

/** While a model is built for another navy than its own: the marking that replaces every other, with all lettering left off. `used` lists what has been drawn. */
export const DRESS: { as: Badge | null; used: Badge[]; /** the code of an air wing is painted on afterwards, so the one in the drawing is left off */ tail?: boolean } = { as: null, used: [] };
const MARKS: Record<string, (year: number) => Badge> = {
  USA: (y) => (y < 1942 ? 'star42' : y < 1947 ? 'star' : y < 1980 ? 'usaf' : 'lowvis'), Britain: (y) => (y < 1946 ? 'rafc' : y < 1985 ? 'sea' : 'raflow'), France: (y) => (y < 1945 ? 'francew' : 'aero'), Germany: (y) => (y < 1950 ? 'cross' : 'iron'), Italy: (y) => (y < 1945 ? 'fasci' : 'italy'), Japan: (y) => (y < 1945 ? 'sun' : 'sunw'),
  Nigeria: () => 'nigeria', Israel: () => 'israel', USSR: () => 'red', Russia: () => 'red', China: () => 'china', Netherlands: () => 'dutch', Canada: () => 'canada', Australia: () => 'anzac', 'New Zealand': () => 'anzac', India: () => 'india', Greece: () => 'greece', Sweden: () => 'sweden', Norway: () => 'norway', Denmark: () => 'denmark', Spain: () => 'spain', Turkey: () => 'turkey', Brazil: () => 'brazil', Argentina: () => 'argentina', Colombia: () => 'colombia', Peru: () => 'peru', Yugoslavia: () => 'yugo',
  ...MARKS_X, Iraq: () => 'iraq', 'Saudi Arabia': () => 'saudi',
};
/** The marking on aircraft of a navy, or none where it has not been drawn. */
export const markOf = (nation: string, year: number): Badge => MARKS[nation]?.(year) ?? 'none';
/** What an aircraft is drawn as aboard a ship of this navy: its own model, or `type@marking` where it flew for somebody else. */
export const wearing = (type: string, own: string, nation?: string, year = 1990) => { const n = (q: string) => (q === 'Russia' ? 'USSR' : q); return !nation || n(own) === n(nation) ? type : `${type}@${markOf(nation, year)}`; };
