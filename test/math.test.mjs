import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, mul, sub, div, mod } from '../src/math.mjs';
test('add', () => assert.equal(add(2, 3), 5));
test('mul', () => assert.equal(mul(2, 3), 6));
test('sub', () => assert.equal(sub(5, 3), 2));
test('div', () => assert.equal(div(6, 3), 2));
test('div by zero throws', () => assert.throws(() => div(1, 0), RangeError));
test('mod is never negative', () => assert.equal(mod(-1, 3), 2));
