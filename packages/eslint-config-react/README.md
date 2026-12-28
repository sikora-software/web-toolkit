# @sikora-software/eslint-config-react

[![npm version](https://img.shields.io/npm/v/@sikora-software/eslint-config-react.svg?style=flat-square)](https://www.npmjs.com/package/@sikora-software/eslint-config-react)
[![license](https://img.shields.io/npm/l/@sikora-software/eslint-config-react.svg?style=flat-square)](https://github.com/sikora-software/web-toolkit/blob/main/LICENSE)

Shared ESLint configuration for React projects using TypeScript, JSX, and
ESLint flat config.

This package extends `@sikora-software/eslint-config` with React-specific
linting rules.

## Installation

```bash
npm install --save-dev eslint @sikora-software/eslint-config-react
```

## Usage

Create `eslint.config.js`:

```javascript
import config from '@sikora-software/eslint-config-react';

export default config;
```

## What's included

- Shared JavaScript and TypeScript ESLint rules
- React recommended rules
- React JSX runtime rules
- React Hooks rules
- React Refresh rules
- JSX accessibility rules
- TypeScript-aware import rules
- Import ordering
- Import extension rules
- Project code-quality rules

## Monorepos

Import paths are resolved with the `tsconfig.json` in the directory where ESLint runs. If you run ESLint from a monorepo root and define `paths` in nested packages, point the resolver to them:

```javascript
import config from '@sikora-software/eslint-config-react';

export default [
  ...config,
  {
    settings: {
      'import-x/resolver': {
        typescript: { project: ['packages/*/tsconfig.json'] },
      },
    },
  },
];
```

---

## Author

Created and maintained by [Mateusz Sikora](https://sikora.software).

## License

MIT
