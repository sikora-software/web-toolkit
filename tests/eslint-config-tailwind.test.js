// @ts-check

import assert from 'node:assert/strict';
import { test } from 'node:test';

import react from '@sikora-software/eslint-config-react';
import tailwind from '@sikora-software/eslint-config-tailwind';

import { lintFixture, rulesOf } from './lint.js';

const config = [...react, ...tailwind({ entryPoint: 'src/styles.css' })];
const results = await lintFixture('tailwind', config);

test('accepts clean class names and keeps separate utilities', () => {
  assert.deepEqual(rulesOf(results, 'Clean.tsx'), []);
});

test('reports conflicting, duplicate and non-canonical class names', () => {
  assert.deepEqual(rulesOf(results, 'Broken.tsx'), [
    'better-tailwindcss/enforce-canonical-classes',
    'better-tailwindcss/no-conflicting-classes',
    'better-tailwindcss/no-duplicate-classes',
  ]);
});

test('fixes everything except conflicts', async () => {
  const fixed = await lintFixture('tailwind', config, { fix: true });

  assert.deepEqual(rulesOf(fixed, 'Broken.tsx'), ['better-tailwindcss/no-conflicting-classes']);
  assert.match(fixed.get('Broken.tsx')?.output ?? '', /'wrap-break-word'/);
});
