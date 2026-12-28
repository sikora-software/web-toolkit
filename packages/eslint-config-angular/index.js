// @ts-check

import angular from 'angular-eslint';
import { defineConfig } from 'eslint/config';
import importPlugin from 'eslint-plugin-import-x';

import baseConfig from '@sikora-software/eslint-config';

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
    {
      settings: {
        'import-x/parsers': { '@typescript-eslint/parser': ['.ts'] },
        'import-x/resolver': {
          node: { extensions: ['.js', '.ts'] },
          typescript: {
            alwaysTryTypes: true,
            project: 'tsconfig.json',
          },
        },
      },

      rules: {
        'import-x/extensions': [
          'error',
          'ignorePackages',
          {
            '': 'never',
            js: 'never',
            ts: 'never',
          },
        ],

        'import-x/order': [
          'error',
          {
            groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index']],

            pathGroups: [
              {
                pattern: '@/**',
                group: 'internal',
              },
            ],

            pathGroupsExcludedImportTypes: ['builtin'],

            alphabetize: {
              order: 'asc',
              caseInsensitive: true,
            },

            'newlines-between': 'always',
          },
        ],

        'sort-imports': [
          'error',
          {
            ignoreCase: false,
            ignoreDeclarationSort: true,
            ignoreMemberSort: false,
            memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
            allowSeparatedGroups: false,
          },
        ],

        'import-x/namespace': 'off',
        'import-x/default': 'off',
        'import-x/no-named-as-default': 'off',
        'import-x/no-named-as-default-member': 'off',
      },
    },

    // Build output.
    {
      ignores: ['dist', 'node_modules', '.angular'],
    },
  ]);

export default createConfig();
