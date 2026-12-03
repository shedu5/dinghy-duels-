import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeSession} from './session.mjs';
test('call count is preserved', () => {
  assert.equal(summarizeSession('standard', 3).calls, 3);
  assert.equal(summarizeSession('deep_review', 0).calls, 0);
});
test('invalid input is rejected', () => {
  assert.throws(() => summarizeSession('unknown', 1), RangeError);
  assert.throws(() => summarizeSession('standard', -1), RangeError);
});
