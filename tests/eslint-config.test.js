// @ts-check

import assert from 'node:assert/strict';
import { test } from 'node:test';

import config from '@sikora-software/eslint-config';

import { lintFixture, rulesOf } from './lint.js';

const results = await lintFixture('base', config);

test('accepts clean code', () => {
  assert.deepEqual(rulesOf(results, 'clean.ts'), []);
});

test('reports type-aware and strict rules', () => {
  assert.deepEqual(rulesOf(results, 'broken.ts'), [
    '@typescript-eslint/consistent-type-definitions',
    '@typescript-eslint/explicit-function-return-type',
    '@typescript-eslint/no-floating-promises',
    'eqeqeq',
  ]);
});

test('reports unused variables in JavaScript and TypeScript', () => {
  assert.deepEqual(rulesOf(results, 'unused.js'), ['no-unused-vars']);
  assert.deepEqual(rulesOf(results, 'unused.ts'), ['@typescript-eslint/no-unused-vars']);
});
