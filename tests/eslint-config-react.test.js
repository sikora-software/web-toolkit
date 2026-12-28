// @ts-check

import assert from 'node:assert/strict';
import { test } from 'node:test';

import config from '@sikora-software/eslint-config-react';

import { lintFixture, rulesOf } from './lint.js';

const results = await lintFixture('react', config);

test('accepts a clean component that imports without file extensions', () => {
  assert.deepEqual(rulesOf(results, 'Clean.tsx'), []);
});

test('reports hooks, accessibility and rendering mistakes', () => {
  assert.deepEqual(rulesOf(results, 'Broken.tsx'), [
    'jsx-a11y-x/alt-text',
    'jsx-a11y-x/click-events-have-key-events',
    'jsx-a11y-x/no-static-element-interactions',
    'no-console',
    'react-hooks/exhaustive-deps',
    'react-hooks/rules-of-hooks',
    'react-x/no-leaked-conditional-rendering',
  ]);
});

test('reports file extensions, missing files and wrong order in imports', () => {
  assert.deepEqual(rulesOf(results, 'imports.ts'), ['import-x/extensions', 'import-x/no-unresolved', 'import-x/order']);
});
