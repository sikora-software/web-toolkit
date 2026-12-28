// @ts-check

import assert from 'node:assert/strict';
import { test } from 'node:test';

import config, { createConfig } from '@sikora-software/eslint-config-angular';

import { lintFixture, rulesOf } from './lint.js';

const selectorRules = ['@angular-eslint/component-selector', '@angular-eslint/directive-selector'];

const results = await lintFixture('angular', config);

test('accepts a clean template', () => {
  assert.deepEqual(rulesOf(results, 'clean.html'), []);
});

test('reports template and accessibility mistakes', () => {
  assert.deepEqual(rulesOf(results, 'broken.html'), [
    '@angular-eslint/template/alt-text',
    '@angular-eslint/template/banana-in-box',
    '@angular-eslint/template/click-events-have-key-events',
    '@angular-eslint/template/interactive-supports-focus',
  ]);
});

test('lints inline templates', () => {
  assert.deepEqual(rulesOf(results, 'inline.ts'), ['@angular-eslint/template/alt-text']);
});

test('does not lint index.html as a template', () => {
  assert.equal(results.has('index.html'), false);
});

test('expects the app prefix by default', () => {
  assert.deepEqual(rulesOf(results, 'app.ts'), []);
  assert.deepEqual(rulesOf(results, 'admin.ts'), selectorRules);
});

test('expects a custom prefix', async () => {
  const custom = await lintFixture('angular', createConfig({ prefix: 'admin' }));

  assert.deepEqual(rulesOf(custom, 'admin.ts'), []);
  assert.deepEqual(rulesOf(custom, 'app.ts'), selectorRules);
});

test('accepts several prefixes', async () => {
  const custom = await lintFixture('angular', createConfig({ prefix: ['app', 'admin'] }));

  assert.deepEqual(rulesOf(custom, 'admin.ts'), []);
  assert.deepEqual(rulesOf(custom, 'app.ts'), []);
});
