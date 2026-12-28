# @sikora-software/eslint-config-tailwind

[![npm version](https://img.shields.io/npm/v/@sikora-software/eslint-config-tailwind.svg?style=flat-square)](https://www.npmjs.com/package/@sikora-software/eslint-config-tailwind)
[![license](https://img.shields.io/npm/l/@sikora-software/eslint-config-tailwind.svg?style=flat-square)](https://github.com/sikora-software/web-toolkit/blob/main/LICENSE)

Shared ESLint configuration for Tailwind CSS projects using ESLint flat config.

This package adds Tailwind CSS rules on top of any framework configuration.

## Installation

```bash
npm install --save-dev @sikora-software/eslint-config-tailwind eslint tailwindcss
```

## Usage

Add it after your framework configuration in `eslint.config.js`:

```javascript
import astro from '@sikora-software/eslint-config-astro';
import tailwind from '@sikora-software/eslint-config-tailwind';

export default [...astro, ...tailwind({ entryPoint: 'src/styles/global.css' })];
```

It works the same way with `@sikora-software/eslint-config-angular` and `@sikora-software/eslint-config-react`.

## Options

- `entryPoint` (required) — path to the stylesheet that imports Tailwind CSS, relative to the directory where ESLint runs
- `files` — glob patterns to limit the rules to, by default every file the framework configuration lints

## What's included

- Canonical class names, for example `break-words` → `wrap-break-word` and `min-w-[60rem]` → `min-w-240`
- Conflicting class names, for example `p-4 p-6`
- Duplicate class names, for example `mt-2 mt-2`
- Automatic fixes for canonical and duplicate class names with `eslint --fix`
- Class names in variables ending with `Class`, `Classes` or `CLASS`

Separate utilities are never merged, because `text-lg leading-relaxed` and `text-lg/relaxed` behave differently when a responsive text size follows.

## Requirements

- ESLint 10+
- Tailwind CSS 4.1.17+

---

## Author

Created and maintained by [Mateusz Sikora](https://sikora.software).

## License

MIT
