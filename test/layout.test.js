import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../public/style.css', import.meta.url), 'utf8');

test('date input uses its associated visible-to-screen-reader label', () => {
  assert.match(html, /<label class="sr-only" for="new-due-date">Due date \(optional\)<\/label>\s*<input id="new-due-date" type="date">/);
  assert.doesNotMatch(html, /<input id="new-due-date"[^>]*aria-label=/);
});

test('narrow add form gives the task field its own row and wraps long task rows', () => {
  assert.match(css, /@media \(max-width: 30rem\)\s*\{[^}]*form\s*\{\s*display: grid;\s*grid-template-columns: minmax\(0, 1fr\) auto;[^}]*\}[^}]*#new-todo\s*\{\s*grid-column: 1 \/ -1;\s*width: 100%;[^}]*\}[^}]*li\s*\{\s*flex-wrap: wrap;/s);
  assert.match(css, /@media \(max-width: 30rem\)[\s\S]*?li label\s*\{\s*flex: 1 1 100%;/);
});
