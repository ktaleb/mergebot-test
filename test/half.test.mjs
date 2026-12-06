import { test } from 'node:test';
import assert from 'node:assert/strict';
import { half } from '../src/half.mjs';
test('half of 10 is 5', () => assert.equal(half(10), 5));
