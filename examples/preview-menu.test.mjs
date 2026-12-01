import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import { formatMenu } from './preview-menu.mjs';

test('prints the actual dated Campus menu fixture', async () => {
  const raw = await readFile(new URL('../servo-lunch-1day.json', import.meta.url), 'utf8');
  const output = formatMenu(JSON.parse(raw));
  assert.match(output, /^2025-11-18\n/);
  assert.match(output, /^- Cherry Crisp$/m);
});

test('normalizes whitespace and removes empty or repeated display entries', () => {
  const fixture = {result: [{strMenuForDate: '2025-11-18', menuRecipes: ' Rice, , Rice, Soup '}]};
  assert.equal(formatMenu(fixture), '2025-11-18\n- Rice\n- Soup');
});

test('rejects missing or unusable menu records', () => {
  assert.throws(() => formatMenu({result: []}), /no menu records/);
  assert.throws(() => formatMenu({result: [null]}), /missing/);
  assert.throws(() => formatMenu({result: [{strMenuForDate: '2025-11-18', menuRecipes: ','}]}), /no dishes/);
});
