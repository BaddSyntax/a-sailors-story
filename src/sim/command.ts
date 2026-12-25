import type { Contact, Ship, World } from './world.ts';
import { WEAPONS } from './weapons.ts';
import { bearing, clamp, DEG, KTS, wrap } from './math.ts';

/* Who gives orders to whom. The senior ship of each side leads the group. If that is the player, the others do as
   he says; if it is not, he gets orders of his own, and is relieved if he keeps ignoring them. */
export type OrderKind = 'station' | 'move' | 'hold' | 'attack' | 'hunt' | 'withdraw';
export interface Order { kind: OrderKind; x: number; y: number; /** ship to keep station on */ ref: number; /** station, from the guide's bow */ brg: number; dist: number; target: number; t: number; /** the player's own orders: carried out by when, and whether he was seen to */ due: number; done: boolean }
const NEAR = (s: Ship) => (s.cls.year < 1950 ? 2500 : 5000);
const armed = (s: Ship, k: 'torp' | 'ssm' | 'gun') => s.cls.mounts.some((m, i) => { const q = WEAPONS[m.w], st = s.mounts[i]; return st.hp > 0 && st.ammo > 0 && (k === 'torp' ? q.kind === 'torp' && !(q.asw && q.warhead < 100) : k === 'ssm' ? q.kind === 'msl' && q.role === 'ssm' : q.kind === 'gun' && q.cal > 100); });
const hunter = (s: Ship) => !!s.cls.sonar && s.cls.type !== 'BB' && s.cls.type !== 'CV' && s.cls.type !== 'AK' && s.cls.mounts.some((m) => { const q = WEAPONS[m.w]; return q.kind === 'dc' || (q.kind === 'torp' && !!q.asw) || (q.kind === 'msl' && q.role === 'asw'); });

/** Senior ship afloat on a side: the biggest warship. Submarines work alone. */
export function flagship(w: World, side: number): Ship | null {
  let b: Ship | null = null; const f = w.flag[side]; if (f >= 0 && !w.ships[f].sunk && !w.ships[f].out) return w.ships[f]; for (const s of w.ships) if (s.side === side && !s.sunk && !s.out && s.cls.type !== 'AK' && s.cls.type !== 'SS' && (!b || s.cls.full > b.cls.full)) b = s; return b;
}
/** Ships that obey this one. */
export const command = (w: World, me: Ship) => (flagship(w, me.side) === me || w.flag[me.side] === me.id ? w.ships.filter((s) => s.side === me.side && s !== me && s.ai && !s.sunk) : []);
export function order(w: World, s: Ship, o: Partial<Order> & { kind: OrderKind }) {
  s.order = { x: s.x, y: s.y, ref: -1, brg: 0, dist: 0, target: -1, t: w.t, due: 0, done: false, ...o }; s.mind.until = 0;
}
/** Where a station is right now. */
export function spot(w: World, o: Order) { if (o.kind !== 'station' || o.ref < 0) { const c = o.target >= 0 ? w.contacts.map((m) => m.get(o.target)).find(Boolean) : undefined; return { x: c && o.kind !== 'move' ? c.x : o.x, y: c && o.kind !== 'move' ? c.y : o.y }; } const g = w.ships[o.ref], a = g.hdg + o.brg; return { x: g.x + Math.sin(a) * o.dist, y: g.y + Math.cos(a) * o.dist }; }
export function orderText(w: World, side: number, o: Order | null): string {
  if (!o) return 'At own discretion'; const c = o.target >= 0 ? w.contact(side, o.target) : undefined, name = c ? (c.src === 'visual' ? w.ships[c.id].name : `the contact bearing ${String(Math.round((bearing(w.ships.find((q) => !q.ai)?.x ?? 0, w.ships.find((q) => !q.ai)?.y ?? 0, c.x, c.y) / DEG + 360) % 360) % 360).padStart(3, '0')}°`) : 'the enemy', rel = Math.round(((o.brg / DEG + 360) % 360) / 45) % 8, where = ['ahead of', 'on the starboard bow of', 'to starboard of', 'on the starboard quarter of', 'astern of', 'on the port quarter of', 'to port of', 'on the port bow of'][rel];
  switch (o.kind) { case 'station': return `Keep station ${(o.dist / 1852).toFixed(o.dist < 3700 ? 1 : 0)} nm ${where} ${w.ships[o.ref].name}`; case 'move': return 'Proceed to the marked position'; case 'hold': return 'Hold this area'; case 'attack': return `Attack ${name}`; case 'hunt': return 'Hunt the submarine at the marked position'; default: return 'Withdraw from the action'; }
}

/** AI ships carrying out an order. Returns true if it has steered the ship; false leaves her captain to fight as he sees fit. */
export function obey(w: World, s: Ship, t: Contact | null, steer: (s: Ship, hdg: number, thr: number) => void): boolean {
  const o = s.order; if (!o) return false; const max = s.cls.speed * KTS, dive = () => { if (s.cls.type === 'SS') s.orderDepth = s.cls.year > 1950 ? 70 : w.light > 0.4 ? 12 : 0; };
  if (o.kind === 'attack') { if (o.target >= 0 && (w.ships[o.target].sunk || w.ships[o.target].out)) { w.msg(s.side, `${s.name}: target destroyed, awaiting orders`, 1); s.order = null; return false; } if (t) return false; dive(); steer(s, bearing(s.x, s.y, o.x, o.y), 0.85); if (Math.hypot(o.x - s.x, o.y - s.y) < 2500) { o.kind = 'hold'; w.msg(s.side, `${s.name}: nothing here, searching the area`, 1); } return true; }
  if (o.kind === 'hunt') { if (t && w.ships[t.id].cls.maxDepth) return false; dive(); const age = w.t - o.t, d = Math.hypot(o.x - s.x, o.y - s.y), r = 1500 + age * 1.2; steer(s, d > r * 1.3 ? bearing(s.x, s.y, o.x, o.y) : bearing(o.x, o.y, s.x, s.y) + 1.7 * (s.id % 2 ? 1 : -1), d > 9000 ? 0.85 : s.cls.year < 1950 ? 0.42 : 0.45); return true; }
  if (o.kind === 'station') {
    const g = w.ships[o.ref]; if (g.sunk || g.out) { s.order = null; return false; } dive(); const p = spot(w, o), v = g.spd, x = p.x + Math.sin(g.hdg) * v * 45, y = p.y + Math.cos(g.hdg) * v * 45, d = Math.hypot(p.x - s.x, p.y - s.y);
    steer(s, d < 350 ? g.hdg : bearing(s.x, s.y, x, y), clamp((v + (Math.hypot(x - s.x, y - s.y) - v * 45) / 50) / max, 0.15, 1)); return true;
  }
  if (o.kind === 'withdraw') { let x = 0, y = 0; for (const c of w.contacts[s.side].values()) { const d = Math.max(500, Math.hypot(c.x - s.x, c.y - s.y)); x += (s.x - c.x) / (d * d); y += (s.y - c.y) / (d * d); } dive(); s.smokeOn = s.cls.smoke && w.contacts[s.side].size > 0; steer(s, x || y ? Math.atan2(x, y) : bearing(s.x, s.y, w.fields[s.side].x, w.fields[s.side].y), 1); return true; }
  const d = Math.hypot(o.x - s.x, o.y - s.y); dive(); if (o.kind === 'move') { steer(s, bearing(s.x, s.y, o.x, o.y), clamp(d / 1500, 0.35, 0.8)); if (d < 700) { o.kind = 'hold'; w.msg(s.side, `${s.name}: on station`, 1); } return true; }
  steer(s, d > 2200 ? bearing(s.x, s.y, o.x, o.y) : bearing(o.x, o.y, s.x, s.y) + 1.75, 0.35); return true;
}

/** The senior officer keeps the player busy. Every ten seconds. */
export function admiral(w: World) {
  const me = w.ships.find((s) => !s.ai); if (!me || me.sunk || me.out || w.over >= 0) return; const f = flagship(w, me.side), had = w.boss; w.boss = f && f !== me && me.cls.type !== 'SS' && me.cls.type !== 'AK' ? f.id : -1;
  if (had >= 0 && w.boss < 0 && w.ships[had].side === me.side) { me.order = null; w.msg(me.side, `${w.ships[had].name} is gone. ${me.name} has command of the group`, 2); return; } if (w.boss < 0 || !f) return;
  const o = me.order, near = NEAR(me), at = o ? spot(w, o) : null, d = at ? Math.hypot(at.x - me.x, at.y - me.y) : 0;
  if (o) {
    const ok = o.kind === 'station' || o.kind === 'hunt' || o.kind === 'move' ? d < near : o.kind === 'attack' ? w.t - o.t > 45 && (me.lastFired > o.t + 20 || d < (me.cls.year < 1950 ? 11000 : 30000)) : Math.abs(wrap(me.hdg - bearing(w.contacts[me.side].values().next().value?.x ?? f.x, w.contacts[me.side].values().next().value?.y ?? f.y, me.x, me.y))) < 1.2 && me.spd > me.cls.speed * KTS * 0.4;
    if (ok && !o.done) { o.done = true; w.duty.done++; w.msg(me.side, `${f.name}: well done, ${o.kind === 'station' ? 'keep station' : 'carry on'}`, 0); }
    if (ok) o.due = Math.max(o.due, w.t + 180); if (!ok && o.done && o.kind === 'station' && d > near * 2) { o.done = false; o.due = w.t + 240; }
    if (!ok && w.t > o.due) { w.duty.failed++; o.due = w.t + 300; w.msg(me.side, w.duty.failed >= 3 ? `${f.name}: you are relieved of your command` : `${f.name}: you have not carried out your orders. ${orderText(w, me.side, o)}`, 2); if (w.duty.failed >= 3) { w.over = 1 - me.side; w.why = 'Relieved of command for disregarding orders'; } return; }
  }
  if (o && w.t - o.t < 150) return;
  const foes = [...w.contacts[me.side].values()].filter((c) => !w.ships[c.id].sunk && !w.ships[c.id].out && w.t - c.t < 240), to = (c: Contact) => Math.hypot(c.x - me.x, c.y - me.y), sub = foes.filter((c) => w.ships[c.id].cls.maxDepth && to(c) < 40000).sort((a, b) => to(a) - to(b))[0], prize = foes.filter((c) => w.ships[c.id].cls.type !== 'SS').sort((a, b) => w.ships[b.id].cls.full - w.ships[a.id].cls.full || to(a) - to(b))[0];
  let want: Partial<Order> & { kind: OrderKind }, why = '';
  const closest = (c: Contact) => !w.ships.some((s) => s.side === me.side && s !== me && s !== f && !s.sunk && !s.out && hunter(s) && Math.hypot(s.x - c.x, s.y - c.y) < to(c) * 0.7);
  if (me.hp < me.maxHp * 0.3 || me.flood.reduce((a, b) => a + b, 0) > 2.6) { want = { kind: 'withdraw' }; why = 'You are badly hurt.'; }
  else if (sub && hunter(me) && closest(sub)) { want = { kind: 'hunt', target: sub.id, x: sub.x, y: sub.y }; }
  else if (prize && (armed(me, 'torp') || armed(me, 'ssm') || armed(me, 'gun')) && (f.cls.type !== 'CV' || to(prize) < (me.cls.year < 1950 ? 22000 : 110000))) want = { kind: 'attack', target: prize.id, x: prize.x, y: prize.y };
  else { const big = me.cls.type === 'BB' || me.cls.type === 'CA'; want = { kind: 'station', ref: f.id, brg: (big ? 180 : me.id % 2 ? 40 : -40) * DEG, dist: (me.cls.year < 1950 ? 1852 : 5556) * (big ? 1.2 : 1) }; }
  if (o && o.kind === want.kind && (want.kind === 'station' || want.kind === 'withdraw' || o.target === (want.target ?? -1))) { if (want.x !== undefined) { o.x = want.x; o.y = want.y!; } return; }
  order(w, me, want); const go = spot(w, me.order!), far = Math.hypot(go.x - me.x, go.y - me.y); me.order!.due = w.t + Math.max(420, (Math.max(0, far - near) / (me.cls.speed * KTS * 0.6)) * 1.6 + 240); w.msg(me.side, `Orders from ${f.name}: ${why ? why + ' ' : ''}${orderText(w, me.side, me.order)}`, 2);
}
