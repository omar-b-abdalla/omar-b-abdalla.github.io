import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, createRunners, ORIGIN } from '../src/lib/optimizers.mjs';

const dist = (p, t) => Math.hypot(p[0] - t[0], p[1] - t[1]);

test('every optimizer ends near a fixed target', () => {
  const target = [700, 300];
  const runners = createRunners();
  for (let i = 0; i < 400; i += 1) advance(runners, target, () => 0);
  for (const r of runners) {
    const limit = r.name === 'AdamW' ? 120 : 15;   // weight decay keeps AdamW between the target and the origin
    assert.ok(dist(r.p, target) < limit, `${r.name} is ${dist(r.p, target).toFixed(1)} away`);
  }
});

test('AdamW settles closer to the origin than Adam does', () => {
  const target = [900, 100];
  const runners = createRunners();
  for (let i = 0; i < 400; i += 1) advance(runners, target, () => 0);
  const adam = runners.find((r) => r.name === 'Adam'), adamw = runners.find((r) => r.name === 'AdamW');
  assert.ok(dist(adamw.p, ORIGIN) < dist(adam.p, ORIGIN));
});

test('Muon never takes a step longer than 11', () => {
  const runners = createRunners();
  const muon = runners.find((r) => r.name === 'Muon');
  for (let i = 0; i < 100; i += 1) {
    const before = muon.p.slice();
    advance(runners, [100, 400], () => 0);
    assert.ok(dist(before, muon.p) <= 11 + 1e-9);
  }
});

test('trails keep at most 26 points', () => {
  const runners = createRunners();
  for (let i = 0; i < 60; i += 1) advance(runners, [500, 250], () => 0);
  runners.forEach((r) => assert.equal(r.trail.length, 26));
});
