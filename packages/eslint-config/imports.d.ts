import type { Linter } from 'eslint';

declare const importConfig: Required<Pick<Linter.Config, 'settings' | 'rules'>>;

export default importConfig;
