/** Helpers for trying things out from the browser console in development. */
import type { World } from '../sim/world.ts';
export function install(get: () => World) {
  const W = window as unknown as Record<string, unknown>, B = (t: string) => [...document.querySelectorAll('button')].find((b) => b.textContent!.trim() === t), wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  W.go = async (name: string) => { B('Menu')?.click(); await wait(200); B('Battle')!.click(); await wait(200); ([...document.querySelectorAll('.card')] as HTMLElement[]).find((b) => b.textContent!.includes(name))!.click(); await wait(1000); };
  W.run = (s: number, f?: (w: World) => boolean) => { const w = get(); for (let i = 0; i < s * 10; i++) { w.step(); if (f?.(w)) break; } };
}
