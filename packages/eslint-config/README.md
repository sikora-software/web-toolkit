# @sikora-software/eslint-config

[![npm version](https://img.shields.io/npm/v/@sikora-software/eslint-config.svg?style=flat-square)](https://www.npmjs.com/package/@sikora-software/eslint-config)
[![license](https://img.shields.io/npm/l/@sikora-software/eslint-config.svg?style=flat-square)](https://github.com/sikora-software/web-toolkit/blob/main/LICENSE)

Shared ESLint configuration for JavaScript and TypeScript projects.

This package provides the base ESLint configuration.

## Installation

```bash
npm install --save-dev @sikora-software/eslint-config eslint
```

## Usage

```javascript
import config from '@sikora-software/eslint-config';

export default config;
```

## What's included

- ESLint recommended rules
- TypeScript ESLint strict type-checked and stylistic rules
- Explicit return types on every TypeScript function
- `type` instead of `interface`
- `===` everywhere except in `null` comparisons
- No unused variables, except names that start with `_`
- Browser and Node.js globals

## Requirements

- ESLint 10+
- TypeScript with a `tsconfig.json`

The TypeScript rules use type information, so every linted `.ts` file must be included in a `tsconfig.json`. ESLint reports a parsing error for files outside it. Add such files to `include`, or ignore them in `eslint.config.js`.

## Framework configurations

For framework-specific projects, use one of the following:

- `@sikora-software/eslint-config-astro`
- `@sikora-software/eslint-config-react`
- `@sikora-software/eslint-config-angular`

For Tailwind CSS projects, add `@sikora-software/eslint-config-tailwind` on top of any of them.

---

## Author

Created and maintained by [Mateusz Sikora](https://sikora.software).

## License

MIT
