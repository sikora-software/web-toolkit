// @ts-check

import tailwindPlugin from 'eslint-plugin-better-tailwindcss';
import { getDefaultSelectors } from 'eslint-plugin-better-tailwindcss/defaults';

/** @type {typeof import('./index.d.ts').default} */
const tailwind = ({ entryPoint, files }) => [
  {
    ...(files && { files }),

    plugins: {
      'better-tailwindcss': tailwindPlugin,
    },

    settings: {
      'better-tailwindcss': {
        entryPoint,
        rootFontSize: 16,
        selectors: [
          ...getDefaultSelectors(),
          {
            kind: 'variable',
            name: '^.*(Class|Classes|CLASS)$',
            match: [{ type: 'strings' }],
          },
        ],
      },
    },

    rules: {
      'better-tailwindcss/enforce-canonical-classes': ['error', { collapse: false }],
      'better-tailwindcss/no-conflicting-classes': 'error',
      'better-tailwindcss/no-duplicate-classes': 'error',
    },
  },
];

export default tailwind;
