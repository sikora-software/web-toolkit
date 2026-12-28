// @ts-check

/** @type {typeof import('./imports.d.ts').default} */
const importConfig = {
  settings: {
    'import-x/parsers': {
      '@typescript-eslint/parser': ['.ts', '.tsx'],
    },

    'import-x/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },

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
        jsx: 'never',
        ts: 'never',
        tsx: 'never',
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
        ignoreDeclarationSort: true,
      },
    ],

    'import-x/no-duplicates': 'error',
    'import-x/no-self-import': 'error',

    'import-x/namespace': 'off',
    'import-x/default': 'off',
    'import-x/no-named-as-default': 'off',
    'import-x/no-named-as-default-member': 'off',
  },
};

export default importConfig;
