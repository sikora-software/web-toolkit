import type { Linter } from 'eslint';

export type TailwindOptions = {
  entryPoint: string;
  files?: string[];
};

declare const tailwind: (options: TailwindOptions) => Linter.Config[];

export default tailwind;
