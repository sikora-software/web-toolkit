# @sikora-software/eslint-config-react

## 0.4.0

### Minor Changes

- 029e14a: Remove the 300-line file limit
- 029e14a: Import `.jsx` and `.tsx` files without the extension, which TypeScript accepts by default, instead of requiring it
- 029e14a: Report every rule as an error instead of a warning, except `react-hooks/incompatible-library`

### Patch Changes

- Updated dependencies [029e14a]
- Updated dependencies [029e14a]
  - @sikora-software/eslint-config@0.4.0

## 0.3.0

### Minor Changes

- 557b976: Report React Hooks problems once instead of twice and catch values such as `0` leaking from conditional rendering

### Patch Changes

- Updated dependencies [557b976]
  - @sikora-software/eslint-config@0.3.0

## 0.2.0

### Minor Changes

- Resolve imports with the root `tsconfig.json` only, which makes linting much faster. Monorepos linted from the root that define `paths` in nested packages need to set the resolver's `project` option, see the README

## 0.1.9

### Patch Changes

- fdb4ec8: Updated dependencies
- Updated dependencies [fdb4ec8]
  - @sikora-software/eslint-config@0.2.6

## 0.1.8

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @sikora-software/eslint-config@0.2.5

## 0.1.7

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @sikora-software/eslint-config@0.2.4

## 0.1.6

### Patch Changes

- 3a9a24d: Updated dependencies
- Updated dependencies [3a9a24d]
  - @sikora-software/eslint-config@0.2.3

## 0.1.5

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @sikora-software/eslint-config@0.2.2

## 0.1.4

### Patch Changes

- - **Import Rule Adjustments**: Changed `import-x/extensions` to require explicit file extensions for `jsx` and `tsx` imports (`always`), while keeping `js` and `ts` extensionless (`never`).
  - **Import Ordering & Validation**: Updated `import-x/order` severity to `error` and reorganized import groups. Disabled `import-x/namespace` to reduce noise.
  - **Flat Config Cleanup**: Flattened `importPlugin.flatConfigs` directly into the array instead of spreading them into a custom block.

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
