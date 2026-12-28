// @ts-check

import * as astroParser from 'astro-eslint-parser';
import eslintPluginAstro from 'eslint-plugin-astro';
import importPluginX from 'eslint-plugin-import-x';
import typescriptParser from '@typescript-eslint/parser';
import tseslint from 'typescript-eslint';

import baseConfig from '@sikora-software/eslint-config';
import importConfig from '@sikora-software/eslint-config/imports';

const untypedTypescriptRules = Object.assign(
  {},
  ...[...tseslint.configs.strict, ...tseslint.configs.stylistic]
    .filter((entry) => !('files' in entry))
    .map((entry) => entry.rules),
);

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...baseConfig,

  // Astro recommended configuration.
  ...eslintPluginAstro.configs['flat/recommended'],

  // Astro accessibility rules.
  ...eslintPluginAstro.configs['jsx-a11y-recommended'],

  // Astro-specific globals.
  {
    languageOptions: {
      globals: {
        astroHTML: 'readonly',
      },
    },
  },

  // Astro files.
  {
    files: ['**/*.astro'],
    processor: 'astro/client-side-ts',
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },

    languageOptions: {
      parser: astroParser,
      parserOptions: {
        parser: typescriptParser,
        extraFileExtensions: ['.astro'],
      },
    },

    rules: {
      ...untypedTypescriptRules,

      'no-unused-vars': 'off',

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/explicit-function-return-type': 'error',
    },
  },

  // Embedded scripts inside Astro files
  {
    files: ['**/*.astro/*.js', '**/*.astro/*.ts'],
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        projectService: false,
        sourceType: 'module',
      },
    },
    rules: {
      ...tseslint.configs.disableTypeChecked.rules,
      'no-undef': 'off',
    },
  },

  // Import rules.
  importPluginX.flatConfigs.recommended,
  importPluginX.flatConfigs.typescript,
  importConfig,
  {
    rules: {
      'import-x/no-unresolved': [
        'error',
        {
          ignore: ['^~icons/', '^astro:'],
        },
      ],
    },
  },

  // Ignore generated/build files.
  {
    ignores: ['dist', 'node_modules', '.astro', 'types.generated.d.ts', '.github', 'worker-configuration.d.ts'],
  },
];

export default config;
