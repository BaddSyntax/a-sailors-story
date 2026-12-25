import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { SHIPS } from '../sim/ships.ts';
import { buildHull } from '../render/hulls.ts';
import { breaks, SCOPE_DEPTH } from '../render/boatwaves.ts';
import { kelvinMaterial, skirtMaterial, WakeRibbon } from '../render/sea.ts';
import { openScope, scopesOf, screensOf } from '../ui/sensors.ts';

const boats = Object.values(SHIPS).filter((c) => c.type === 'SS');

test('water is laid down before solid things, so it never shows on an aircraft', () => {
  const t = new THREE.Texture(); for (const m of [kelvinMaterial(t), skirtMaterial(t), new WakeRibbon(t).mat]) { assert.equal(m.transparent, false); assert.equal(m.blending, THREE.CustomBlending); assert.equal(m.depthWrite, false); assert.equal(m.blendSrcAlpha, THREE.OneFactor); }
});

test('every submarine has a sail for the sea to break on, and it is where the model has it', () => {
  for (const c of boats) {
    const h = buildHull(c), s = h.sail; assert.ok(s, `${c.id} has no sail line`); const top = s.lead.at(-1)![0], z = (s.lead[0][0] + top) / 2 + (c.L < 30 ? 0.1 : 0.3), b = breaks(s, z), P = h.geo.p; let front = -1e9;
    // Where the model's own skin, tubes and wires aside, meets the water at half the sail's height.
    for (let i = 0; i < P.length; i += 9) { const v = [0, 3, 6].map((k) => [P[i + k], P[i + k + 1], P[i + k + 2]]); if (Math.min(...v.map((q) => q[2])) > z || Math.max(...v.map((q) => q[2])) < z) continue; if (Math.max(...v.map((q) => Math.abs(q[1]))) > s.w * 1.3 || Math.max(...v.map((q) => q[2])) - Math.min(...v.map((q) => q[2])) < 0.05) continue; const x = v.reduce((a, q) => a + q[0], 0) / 3; if (Math.abs(x - b.x) < 3) front = Math.max(front, x); }
    assert.ok(Math.abs(front - b.x) < 1.6, `${c.id}: water breaks at ${b.x.toFixed(1)}, sail begins at ${front.toFixed(1)}`); const midget = c.L < 30; assert.ok(b.c > (midget ? 0.8 : 2) && b.c < 45 && b.b > (midget ? 0.15 : 0.5) && b.b < c.B / 2, c.id); assert.ok(b.x < c.L * 0.45, c.id);
  }
});

test('the splash moves from bow to sail to periscope as a boat dives, and then there is none', () => {
  for (const c of boats) {
    const s = buildHull(c).sail!, deck = s.lead[0][0], top = s.lead.at(-1)![0], up = breaks(s, 0), sail = breaks(s, (deck + 0.5 + top - 1) / 2 + 0.1);
    assert.equal(up.hull, 1); assert.equal(up.k, 0); if (c.L > 30) { assert.equal(sail.hull, 0, c.id); assert.ok(sail.k > 0.6 && !sail.mast, c.id); } // a midget's sail is lower than one wave
    const awash = breaks(s, c.L < 30 ? 0.6 : deck * 0.75); assert.ok(awash.hull > 0 && awash.hull < 1 && awash.k > 0 && awash.k < 1, c.id);
    const p = breaks(s, 12.5); assert.ok(p.mast && p.hull === 0 && p.k > 0 && p.k < 0.5 && p.b < 0.5, c.id); assert.ok(p.scope > 0.5, c.id);
    const down = breaks(s, SCOPE_DEPTH + 4); assert.deepEqual([down.hull, down.k, down.scope], [0, 0, 0], c.id);
    let k = up; for (let d = 0; d < 20; d += 0.1) { const q = breaks(s, d); assert.ok(Math.abs(q.hull - k.hull) < 0.25 && Math.abs(q.k - k.k) < 0.25, `${c.id} jumps at ${d.toFixed(1)}`); k = q; }
  }
});

test('a ship is only offered the scopes she carries', () => {
  for (const c of Object.values(SHIPS)) {
    const l = scopesOf(c), o = openScope(c), q = screensOf(c); assert.equal(l.includes('radar'), c.radar.length > 0, c.id); assert.equal(l.includes('sonar'), !!c.sonar, c.id);
    if (l.length) assert.ok(o && l.includes(o), c.id); else assert.equal(o, null, c.id); assert.equal(q.radar, c.radar.length > 0, c.id); assert.equal(q.sonar, !!c.sonar, c.id);
  }
  assert.equal(openScope(SHIPS.typeVII, 'radar'), 'sonar'); assert.equal(openScope(SHIPS.kirishima, 'radar'), null); assert.equal(openScope(SHIPS.spruance, 'sonar'), 'sonar'); assert.equal(openScope(SHIPS.losangeles), 'sonar');
  assert.deepEqual(screensOf(SHIPS.tarawa, undefined, 3), { radar: true, sonar: true, trace: false }); assert.deepEqual(screensOf(SHIPS.iowa, { radar: 1e5 }), { radar: true, sonar: false, trace: false });
});
