import { test } from 'node:test';
import assert from 'node:assert/strict';
import { abs } from '../src/math.mjs';
test('abs of a negative is positive', () => assert.equal(abs(-4), 4));
test('abs of a positive is itself', () => assert.equal(abs(4), 4));
