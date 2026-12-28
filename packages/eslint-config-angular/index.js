// @ts-check

import angular from 'angular-eslint';
import { defineConfig } from 'eslint/config';
import importPlugin from 'eslint-plugin-import-x';

import baseConfig from '@sikora-software/eslint-config';
import importConfig from '@sikora-software/eslint-config/imports';

/** @type {typeof import('./index.d.ts').createConfig} */
export const createConfig = ({ prefix = 'app' } = {}) =>
  defineConfig([
    ...baseConfig,

    // Angular TypeScript files.
    {
      files: ['**/*.ts'],
      extends: [...angular.configs.tsRecommended],
      processor: angular.processInlineTemplates,
      rules: {
        '@angular-eslint/directive-selector': [
          'error',
          {
            type: 'attribute',
            prefix,
            style: 'camelCase',
          },
        ],
        '@angular-eslint/component-selector': [
          'error',
          {
            type: 'element',
            prefix,
            style: 'kebab-case',
          },
        ],
        '@angular-eslint/use-lifecycle-interface': 'error',
        '@typescript-eslint/no-extraneous-class': [
          'error',
          {
            allowWithDecorator: true,
          },
        ],
      },
    },

    // Angular templates.
    {
      files: ['**/*.html'],
      ignores: ['**/index.html'],
      extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    },

    // Import rules.
    importPlugin.flatConfigs.recommended,
    importPlugin.flatConfigs.typescript,
    importConfig,

    // Build output.
    {
      ignores: ['dist', 'node_modules', '.angular'],
    },
  ]);

export default createConfig();
