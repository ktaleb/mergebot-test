import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quarter } from '../src/quarter.mjs';
test('quarter of 10 is 2.5', () => assert.equal(quarter(10), 2.5));
