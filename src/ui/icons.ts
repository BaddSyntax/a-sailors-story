const s = (b: string) => `<svg viewBox="0 0 48 32" fill="currentColor" aria-hidden="true">${b}</svg>`;
export const ICONS: Record<string, string> = {
  turret4: s('<path d="M3 7l3-3h14l5 5v14l-5 5H6l-3-3z"/><path d="M25 7.6h21v2.2H25zM25 12.6h22v2.2H25zM25 17.4h22v2.2H25zM25 22.4h21v2.2H25z"/>'),
  turret3: s('<path d="M4 9l3-3h13l5 5v10l-5 5H7l-3-3z"/><path d="M25 10h21v2.4H25zM25 14.8h22v2.4H25zM25 19.6h21V22H25z"/>'),
  turret2: s('<path d="M5 10l3-3h11l6 5v8l-6 5H8l-3-3z"/><path d="M25 11.6h21V14H25zM25 18h21v2.4H25z"/>'),
  dual: s('<path d="M10 9h13l4 3v8l-4 3H10z"/><path d="M27 12.4h13v2H27zM27 17.6h13v2H27z"/>'),
  single: s('<path d="M10 10h12l4 3v6l-4 3H10z"/><path d="M26 14.8h15v2.4H26z"/>'),
  aa: s('<circle cx="17" cy="21" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M17 20L36 5l1.4 1.8L19 22zM21 24L40 9l1.4 1.8L23 26z"/>'),
  torp: s('<path d="M8 12h27c5 0 8 2.6 8 4s-3 4-8 4H8c-2 0-3-2-3-4s1-4 3-4z"/><path d="M1 9l5 4v6l-5 4z"/>'),
  ssm: s('<path d="M4 21l22-10 14-4-9 10-21 9z"/><path d="M14 16l-3-9 8 5zM18 20l3 8 4-11zM2 23l5-1-3 5z"/>'),
  sam: s('<path d="M13 30L31 7l5-4-1 6-18 23z"/><path d="M15 21l-7 3 4 3zM21 26l1 6 4-10z"/><path d="M6 8q6-6 12 0M9 12q3-3 6 0" fill="none" stroke="currentColor" stroke-width="2"/>'),
  asw: s('<path d="M5 13L24 5l7 1-5 5-18 8z"/><path d="M30 13l6 7-5 1 9 7-3-8 4-1-7-7z"/><path d="M4 28q5-4 10 0t10 0 10 0 10 0" fill="none" stroke="currentColor" stroke-width="2"/>'),
  dc: s('<path d="M14 7h20v18H14z"/><path d="M14 12h20M14 20h20" stroke="#0b1a24" stroke-width="1.6"/><path d="M10 28q4-3 8 0t8 0 8 0 6 0" fill="none" stroke="currentColor" stroke-width="1.6"/>'),
};
