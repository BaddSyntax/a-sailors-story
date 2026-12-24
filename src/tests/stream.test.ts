import test from 'node:test';
import assert from 'node:assert/strict';
import { LINE, StreamLayer } from '../render/streamlayer.ts';

test('a towed line follows the track of the ship and keeps its length', () => {
  const v = { scene: { add() {}, remove() {} }, mpp: 0.7, x: 0, y: 0, lag: 0.05, onScreen: () => true, parts: { add() {} } }, L = new StreamLayer(v as never), s = { id: 1, x: 0, y: 0, hdg: 0.3, spd: 6, tow: 1, sunk: false, out: false, depth: 0, cls: { L: 130, tow: { name: 'SQR-18 towed array', max: 14 } } };
  for (let i = 0; i < 3000; i++) {
    if (i > 800) s.hdg += 0.002; s.x += Math.sin(s.hdg) * 0.6; s.y += Math.cos(s.hdg) * 0.6; L.update({ ships: [s] } as never, () => true, 0.1); if (i % 500 !== 2 && i !== 2999) continue;
    const p = (L as unknown as { map: Map<number, { pos: Float32Array }> }).map.get(1)!.pos, at = (k: number) => [(p[k * 6] + p[k * 6 + 3]) / 2, (p[k * 6 + 1] + p[k * 6 + 4]) / 2]; let len = 0; for (let k = 1; k < 96; k++) len += Math.hypot(at(k)[0] - at(k - 1)[0], at(k)[1] - at(k - 1)[1]);
    assert.ok(Math.abs(len / LINE.array - 1) < 0.05, `${len.toFixed(0)} m long`); assert.ok(Math.hypot(at(0)[0] - s.x, at(0)[1] - s.y) < 67, 'starts at the stern');
  }
});
