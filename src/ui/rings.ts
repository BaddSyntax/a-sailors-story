import type { Ship } from '../sim/world.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { aaReach } from '../sim/aa.ts';

export interface Ring { r: number; label: string; kind: 'attack' | 'air' | 'sub' | 'sense' }
export const RING_COLOR: Record<Ring['kind'], string> = { attack: '255,140,105', air: '120,205,255', sub: '150,230,160', sense: '225,225,205' };
/** How far everything aboard reaches: guns, torpedoes and missiles, then what guards the ship, then what sees. Broken weapons are left out. */
export function rings(s: Ship): Ring[] {
  const out: Ring[] = [], add = (r: number, label: string, kind: Ring['kind']) => { if (r < 60) return; const q = out.find((o) => o.kind === kind && Math.abs(o.r - r) < r * 0.03); if (q) { if (!q.label.includes(label)) q.label += `, ${label}`; } else out.push({ r, label, kind }); }, seen = new Set<string>();
  s.cls.mounts.forEach((m, i) => {
    if (s.mounts[i].hp <= 0 || seen.has(m.w)) return; seen.add(m.w); const w = WEAPONS[m.w], n = w.name.replace(/[,(].*/, '').trim();
    if (w.kind === 'gun') { if (w.cal >= 57) add(w.maxRange, n, 'attack'); if (aaReach(m.w)) add(aaReach(m.w), w.cal >= 57 ? `${n} against aircraft` : n, 'air'); }
    else if (w.kind === 'torp') add(w.range, n, w.asw ? 'sub' : 'attack'); else if (w.kind === 'dc') add(w.fwd ?? 0, n, 'sub'); else if (w.role === 'sam') add(w.range, n, 'air'); else add(w.range, n, w.role === 'asw' ? 'sub' : 'attack');
  });
  const so = s.cls.sonar; if (so) add(Math.max(so.active ?? 0, so.passive ?? 0), 'Sonar at best', 'sense');
  return out.sort((a, b) => a.r - b.r);
}
