import { mountModel } from '../render/mounts.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { isCase } from '../sim/shipplan.ts';

/** Room a mount takes when it trains: behind, ahead, half width, bottom and top of what overhangs the foot, and the radius of the ring it stands on. Nothing for casemates and hull tubes. */
export function measure(w: string): number[] | null {
  const k = WEAPONS[w]; if (isCase(w) || (k.kind === 'torp' && k.size < 1)) return null; const m = mountModel(w, 'USA'), p = m.base.p; if (!p.length || m.plain) return null;
  let b = 0, f = 0, h = 0, r = 0; for (let i = 0; i < p.length; i += 3) { b = Math.max(b, -p[i]); f = Math.max(f, p[i]); h = Math.max(h, Math.abs(p[i + 1])); r = Math.max(r, Math.hypot(p[i], p[i + 1])); }
  let lo = 99, hi = 0; for (let i = 0; i < p.length; i += 3) { if (Math.hypot(p[i], p[i + 1]) > r * 0.6) { lo = Math.min(lo, p[i + 2]); hi = Math.max(hi, p[i + 2]); } } let low = 99; for (let i = 2; i < p.length; i += 3) low = Math.min(low, p[i]); const ring: number[] = []; for (let i = 0; i < p.length; i += 3) if (p[i + 2] < low + 0.35) ring.push(Math.hypot(p[i], p[i + 1])); ring.sort((a, c) => a - c); return [b, f, h, lo, hi, Math.min(ring[Math.floor(ring.length * 0.75)], h)].map((v) => +v.toFixed(1));
}
