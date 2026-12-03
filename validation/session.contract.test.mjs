import assert from 'node:assert/strict';
import {summarizeSession} from './session.mjs';
assert.deepStrictEqual(summarizeSession('standard', 3), {tier: 'standard', calls: 3});
assert.deepStrictEqual(summarizeSession('deep_review', 0), {tier: 'deep_review', calls: 0});
assert.throws(() => summarizeSession('unknown', 1), RangeError);
assert.throws(() => summarizeSession('standard', -1), RangeError);
