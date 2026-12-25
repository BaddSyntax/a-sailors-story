import type { ShipClass } from './shipdef.ts';

/** One line a ship: her id, then every weapon with its number of mounts; a minus stands before the number when all of them lie under water. */
export function carriesText(ships: Record<string, ShipClass>): string {
  const rows = Object.values(ships).map((c) => { const n = new Map<string, [number, boolean]>(); for (const m of c.mounts) { const q = n.get(m.w) ?? n.set(m.w, [0, false]).get(m.w)!; q[0]++; if (m.z > 0) q[1] = true; } return [c.id, ...[...n].map(([w, [k, dry]]) => `${w} ${dry ? k : -k}`)].join(' '); });
  return `/* The weapons of every ship. Written by tools/carry.mjs; do not edit. */\nexport const CARRIES = \`\n${rows.join('\n')}\n\`;\n`;
}
/** Weapon to the ships that carry it, in the order of the list, with the number of mounts. */
export function readCarries(text: string): Map<string, [string, number][]> {
  const out = new Map<string, [string, number][]>(); for (const l of text.split('\n')) { const q = l.trim().split(' '); for (let i = 1; i + 1 < q.length; i += 2) { const a = out.get(q[i]); if (a) a.push([q[0], +q[i + 1]]); else out.set(q[i], [[q[0], +q[i + 1]]]); } } return out;
}
