import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bellmanStep, binomialPmf, birthdayShared, standardizedMeans, zeroValues } from '../src/lib/note-figures.mjs';

test('the birthday probability first passes 1/2 at 23 people', () => {
  assert.ok(birthdayShared(22) < 0.5 && birthdayShared(23) > 0.5);
  assert.equal(Math.round(birthdayShared(23) * 1000), 507);
});

test('binomial probabilities sum to 1 and match a hand value', () => {
  const pmf = binomialPmf(10, 0.3);
  assert.ok(Math.abs(pmf.reduce((a, b) => a + b, 0) - 1) < 1e-12);
  assert.ok(Math.abs(pmf[3] - 120 * 0.3 ** 3 * 0.7 ** 7) < 1e-12);
  assert.ok(Math.abs(binomialPmf(1000, 0.5).reduce((a, b) => a + b, 0) - 1) < 1e-9);
});

test('standardized sample means have mean near 0 and variance near 1', () => {
  const z = standardizedMeans('exponential', 30, 4000, 7);
  const m = z.reduce((a, b) => a + b, 0) / z.length;
  const v = z.reduce((a, b) => a + (b - m) ** 2, 0) / z.length;
  assert.ok(Math.abs(m) < 0.06 && Math.abs(v - 1) < 0.08);
});

test('value iteration reproduces the textbook utilities of the 4 x 3 world', () => {
  let v = zeroValues();
  let step;
  for (let i = 0; i < 200; i++) { step = bellmanStep(v, 1); v = step.values; }
  const r = (k) => Math.round(v[k] * 1000) / 1000;
  assert.equal(r('0,0'), 0.705);
  assert.equal(r('2,2'), 0.918);
  assert.equal(r('3,0'), 0.388);
  assert.equal(step.policy['0,0'], 'up');
});
