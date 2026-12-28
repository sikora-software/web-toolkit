import type { Linter } from 'eslint';

export type AngularOptions = {
  prefix?: string | string[];
};

export declare const createConfig: (options?: AngularOptions) => Linter.Config[];

declare const config: Linter.Config[];

export default config;
