# @sikora-software/eslint-config-astro

## 0.5.0

### Minor Changes

- 029e14a: Report duplicate imports and self imports as errors instead of warnings
- 029e14a: Report unused variables in TypeScript and Astro files as errors instead of warnings

### Patch Changes

- 029e14a: Lint `<script>` blocks as TypeScript also when `typescript-eslint` is not installed directly, for example with pnpm
- Updated dependencies [029e14a]
- Updated dependencies [029e14a]
  - @sikora-software/eslint-config@0.4.0

## 0.4.0

### Minor Changes

- 557b976: Require `===` except in `null` comparisons and allow unused variables and caught errors that start with `_`

### Patch Changes

- 557b976: Report a missing `alt` once instead of twice
- Updated dependencies [557b976]
  - @sikora-software/eslint-config@0.3.0

## 0.3.0

### Minor Changes

- Resolve imports with the root `tsconfig.json` only, which makes linting much faster. Monorepos linted from the root that define `paths` in nested packages need to set the resolver's `project` option, see the README
- Lint `<script>` blocks in `.astro` files, which were silently skipped, and apply the strict and stylistic TypeScript rules that need no type information to `.astro` files

## 0.2.5

### Patch Changes

- fdb4ec8: Updated dependencies
- Updated dependencies [fdb4ec8]
  - @sikora-software/eslint-config@0.2.6

## 0.2.4

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @sikora-software/eslint-config@0.2.5

## 0.2.3

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @sikora-software/eslint-config@0.2.4

## 0.2.2

### Patch Changes

- 3a9a24d: Updated dependencies
- Updated dependencies [3a9a24d]
  - @sikora-software/eslint-config@0.2.3

## 0.2.1

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @sikora-software/eslint-config@0.2.2

## 0.2.0

### Minor Changes

- - **Plugin Registration**: Added `@typescript-eslint` plugin to `.astro` file configuration block.
  - **Embedded Scripts Support**: Added `tseslint.configs.disableTypeChecked` and turned off `no-undef` for embedded `.astro` script tags to prevent type-checking crashes.
  - **Import Adjustments**: Ignored `astro:` and `~icons/` imports in `import-x/no-unresolved`, and disabled noisy rules (`namespace`, `default`, `no-named-as-default`, `no-named-as-default-member`).
  - **Config Cleanup**: Removed redundant standalone TS file block and flattened `importPluginX.flatConfigs` objects.

## 0.1.3

### Patch Changes

- Updated dependencies
  - @sikora-software/eslint-config@0.2.1

## 0.1.2

### Patch Changes

- Updated dependencies
  - @sikora-software/eslint-config@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies
  - @sikora-software/eslint-config@0.1.1

## 0.1.0

### Minor Changes

- ff592ce: Initial public release of the Sikora Software web tooling packages.

### Patch Changes

- Updated dependencies [ff592ce]
  - @sikora-software/eslint-config@0.1.0
