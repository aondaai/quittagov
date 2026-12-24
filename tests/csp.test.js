import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

test('o hash da CSP no render.yaml corresponde ao JSON-LD da home', async () => {
  const home = await readFile(new URL('index.html', root), 'utf8');
  const render = await readFile(new URL('render.yaml', root), 'utf8');
  const jsonLd = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);

  assert.ok(jsonLd, 'a home precisa de um bloco JSON-LD');
  JSON.parse(jsonLd[1]);
  const hash = createHash('sha256').update(jsonLd[1]).digest('base64');
  assert.ok(render.includes(`'sha256-${hash}'`), `atualize a CSP com 'sha256-${hash}'`);
});
