// @ts-check

import assert from 'node:assert/strict';
import { test } from 'node:test';

import config from '@sikora-software/eslint-config-astro';

import { lintFixture, rulesOf } from './lint.js';

const results = await lintFixture('astro', config);

test('accepts a clean component', () => {
  assert.deepEqual(rulesOf(results, 'Clean.astro'), []);
});

test('reports frontmatter and accessibility mistakes', () => {
  assert.deepEqual(rulesOf(results, 'Broken.astro'), [
    '@typescript-eslint/consistent-type-definitions',
    '@typescript-eslint/explicit-function-return-type',
    '@typescript-eslint/no-unused-vars',
    'astro/jsx-a11y/alt-text',
  ]);
});

test('lints script blocks as TypeScript', () => {
  assert.deepEqual(rulesOf(results, 'Script.astro'), ['@typescript-eslint/explicit-function-return-type', 'eqeqeq']);
});
