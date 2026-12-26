import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { DeckShow } from '../ui/deckshow.ts';

test('troops walk to a helicopter on deck, fly to the beach and get out there', () => {
  const D = new DeckShow({ c: SHIPS.ocean, deck: { pose() {} }, floats: null } as never), w = D.w, d = w.ships[0].deck!; let boarded = 0, low = 99, first = -1;
  for (let i = 0; i < 1000; i++) { D.step(0.1); for (const p of d.planes) if (p.stick) boarded = Math.max(boarded, p.stick.n); for (const p of w.planes) if (p.flight.lift && p.mode === 'fly') low = Math.min(low, p.z); if (first < 0 && w.ground!.squads.length) { first = i; assert.ok(low < 3.6, `men out at ${low.toFixed(1)} m`); } }
  assert.ok(boarded >= 10, `${boarded} men aboard`); assert.ok(first > 0, 'nobody landed');
});
