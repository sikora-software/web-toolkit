// @ts-check

import reactX from 'eslint-plugin-react-x';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11yX from 'eslint-plugin-jsx-a11y-x';
import importPlugin from 'eslint-plugin-import-x';
import typescriptParser from '@typescript-eslint/parser';

import baseConfig from '@sikora-software/eslint-config';
import importConfig from '@sikora-software/eslint-config/imports';

const duplicateHookRules = Object.fromEntries(
  Object.keys(reactHooks.configs.flat.recommended.rules)
    .map((rule) => rule.replace('react-hooks/', 'react-x/'))
    .filter((rule) => rule in (reactX.configs.recommended.rules ?? {}))
    .map((rule) => [rule, 'off']),
);

/** @param {Partial<import('eslint').Linter.RulesRecord>} [rules] */
const warningsAsErrors = (rules = {}) =>
  Object.fromEntries(Object.entries(rules).map(([rule, entry]) => [rule, entry === 'warn' ? 'error' : entry]));

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...baseConfig,

  // React.
  {
    files: ['**/*.{js,jsx,ts,tsx}'],

    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        version: 'detect',
      },
    },

    plugins: {
      'react-x': reactX,
    },

    rules: {
      ...warningsAsErrors(reactX.configs.recommended.rules),
    },
  },
  {
    files: ['**/*.{ts,tsx}'],

    rules: {
      'react-x/no-leaked-conditional-rendering': 'error',
    },
  },

  // React Hooks.
  {
    files: ['**/*.{jsx,tsx}'],

    ...reactHooks.configs.flat.recommended,

    rules: {
      ...warningsAsErrors(reactHooks.configs.flat.recommended.rules),
      'react-hooks/incompatible-library': 'warn',
      ...duplicateHookRules,
    },
  },

  // JSX accessibility.
  {
    files: ['**/*.{jsx,tsx}'],

    plugins: {
      'jsx-a11y-x': jsxA11yX,
    },

    rules: {
      ...jsxA11yX.configs.recommended.rules,
    },
  },

  // React Fast Refresh.
  {
    files: ['**/*.{jsx,tsx}'],

    plugins: {
      'react-refresh': reactRefresh,
    },

    rules: {
      'react-refresh/only-export-components': [
        'error',
        {
          allowConstantExport: true,
        },
      ],
    },
  },

  // Imports.
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.typescript,
  importConfig,

  // React-specific project rules.
  {
    files: ['**/*.{jsx,tsx}'],

    rules: {
      'no-console': 'error',
    },
  },

  // Build output.
  {
    ignores: ['dist', 'node_modules'],
  },
];

export default config;
