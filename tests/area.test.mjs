import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBuiltUpNorms } from '../lib/aph-engine.ts';

const example = fraction => calculateBuiltUpNorms(100, 4, 0, 2, 'Urban', 2, fraction);

test('no lab discount is assumed without a sharing arrangement', () => {
  assert.equal(example().labDiscountAppliedSqm, 0);
  assert.equal(example().inaRequiredSqm, 1600);
  assert.deepEqual(example(-1), example(0));
});

test('at most 30 percent of lab space can be shared', () => {
  assert.equal(example(0.3).inaRequiredSqm, 1408);
  assert.deepEqual(example(0.8), example(0.3));
});
