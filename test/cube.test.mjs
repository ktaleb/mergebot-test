import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cube } from '../src/cube.mjs';
test('cube of 3 is 27', () => assert.equal(cube(3), 27));
test('cube keeps the sign', () => assert.equal(cube(-2), -8));
