// @ts-check

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { format, resolveConfig } from 'prettier';

/**
 * @param {string} name
 * @param {string} filepath
 * @param {string} source
 */
const formatWith = async (name, filepath, source) => {
  const config = new URL(`../packages/${name}/index.js`, import.meta.url);
  const options = await resolveConfig(filepath, { config, editorconfig: false });

  return format(source, { ...options, filepath });
};

test('base: formats TypeScript', async () => {
  assert.equal(
    await formatWith('prettier-config', 'file.ts', 'const a = {b: "c"}\nconst f = x => x'),
    "const a = { b: 'c' };\nconst f = (x) => x;\n",
  );
});

test('angular: formats control flow in templates', async () => {
  assert.equal(
    await formatWith('prettier-config-angular', 'card.html', '@if(user){<p>{{user.name|uppercase}}</p>}'),
    '@if (user) {\n  <p>{{ user.name | uppercase }}</p>\n}\n',
  );
});

test('astro: formats frontmatter with single quotes', async () => {
  assert.equal(
    await formatWith('prettier-config-astro', 'Card.astro', '---\nconst a = "b"\n---\n<p   class="c">{a}</p>'),
    '---\nconst a = \'b\';\n---\n\n<p class="c">{a}</p>\n',
  );
});
