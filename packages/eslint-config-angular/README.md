# @sikora-software/eslint-config-angular

[![npm version](https://img.shields.io/npm/v/@sikora-software/eslint-config-angular.svg?style=flat-square)](https://www.npmjs.com/package/@sikora-software/eslint-config-angular)
[![license](https://img.shields.io/npm/l/@sikora-software/eslint-config-angular.svg?style=flat-square)](https://github.com/sikora-software/web-toolkit/blob/main/LICENSE)

Shared ESLint configuration for Angular projects using TypeScript and
ESLint flat config.

This package extends `@sikora-software/eslint-config` with Angular-specific
linting, template, accessibility, and import rules.

## Installation

```bash
npm install --save-dev eslint @sikora-software/eslint-config-angular
```

## Usage

Create `eslint.config.js`:

```javascript
import config from '@sikora-software/eslint-config-angular';

export default config;
```

## What's included

- Shared JavaScript and TypeScript ESLint rules
- Angular TypeScript recommended rules
- Angular template recommended rules
- Angular template accessibility rules
- Inline Angular template processing
- Component selector validation
- Directive selector validation
- TypeScript-aware import rules
- Import ordering
- Import extension rules

## Default selectors

Components use:

`app-*`

Directives use:

`app*`

To use other prefixes, create the configuration with the `prefix` option:

```javascript
import { createConfig } from '@sikora-software/eslint-config-angular';

export default createConfig({ prefix: 'admin' });
```

It also accepts several prefixes, for example `prefix: ['app', 'ui']`.

## Monorepos

Import paths are resolved with the `tsconfig.json` in the directory where ESLint runs. If you run ESLint from a monorepo root and define `paths` in nested packages, point the resolver to them:

```javascript
import config from '@sikora-software/eslint-config-angular';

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
