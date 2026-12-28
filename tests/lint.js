// @ts-check

import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

import { ESLint } from 'eslint';

/**
 * @param {string} fixture
 * @param {import('eslint').Linter.Config[]} config
 * @param {{ fix?: boolean }} [options]
 */
export const lintFixture = async (fixture, config, { fix = false } = {}) => {
  const cwd = fileURLToPath(new URL(`./fixtures/${fixture}/`, import.meta.url));

  process.chdir(cwd);

  const eslint = new ESLint({ cwd, overrideConfigFile: true, overrideConfig: config, fix });
  const results = await eslint.lintFiles(['src']);

  return new Map(results.map((result) => [basename(result.filePath), result]));
};

/**
 * @param {Map<string, import('eslint').ESLint.LintResult>} results
 * @param {string} file
 */
export const rulesOf = (results, file) => {
  const result = results.get(file);

  if (!result) {
    throw new Error(`${file} was not linted. Linted files: ${[...results.keys()].join(', ')}`);
  }

  return [
    ...new Set(
      result.messages.map(
        ({ ruleId, message, severity }) => `${ruleId ?? message}${severity === 1 ? ' (warning)' : ''}`,
      ),
    ),
  ].sort();
};
