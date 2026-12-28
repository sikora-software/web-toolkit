# @sikora-software/eslint-config-angular

## 0.5.0

### Minor Changes

- 029e14a: Report `use-lifecycle-interface`, duplicate imports and self imports as errors instead of warnings

### Patch Changes

- Updated dependencies [029e14a]
- Updated dependencies [029e14a]
  - @sikora-software/eslint-config@0.4.0

## 0.4.0

### Minor Changes

- 9770650: Add `createConfig` with a `prefix` option for component and directive selectors

## 0.3.0

### Minor Changes

- 557b976: Turn off import rules that TypeScript already covers and stop linting `index.html` as an Angular template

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

- Updated dependencies
  - @sikora-software/eslint-config@0.2.1

## 0.1.3

### Patch Changes

- - **Angular Class Compatibility**: Configured `@typescript-eslint/no-extraneous-class` to allow empty classes when decorated (e.g., `@Component`, `@Directive`, `@Injectable`).
  - **Config Cleanup**: Removed unnecessary `.tsx` and `.jsx` extensions from `import-x` parser settings and path resolution rules.
  - **Rule Deduplication**: Removed redundant `@typescript-eslint/consistent-type-definitions` and `@typescript-eslint/explicit-function-return-type` rules that are already provided by `@sikora-software/eslint-config`.
  - **Flat Config Structure**: Flattened `importPlugin.flatConfigs` objects into discrete configuration elements.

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
