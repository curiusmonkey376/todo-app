import test from 'node:test';
import assert from 'node:assert/strict';
import { createTheme } from '../public/theme.js';

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    values,
  };
}

test('uses a valid saved theme before the system preference', () => {
  const storage = memoryStorage({ 'todo-theme': 'light' });
  const theme = createTheme({ getStorage: () => storage, prefersDark: () => true });
  assert.equal(theme.current, 'light');
  assert.deepEqual([...storage.values.keys()], ['todo-theme']);
});

test('uses the system preference when the saved theme is invalid or missing', () => {
  for (const saved of [null, 'blue', '{}']) {
    const storage = memoryStorage(saved === null ? {} : { 'todo-theme': saved });
    assert.equal(createTheme({ getStorage: () => storage, prefersDark: () => true }).current, 'dark');
  }
  assert.equal(createTheme({ getStorage: () => memoryStorage(), prefersDark: () => false }).current, 'light');
});

test('toggles and persists only the theme choice', () => {
  const storage = memoryStorage({ todos: '[{"id":"a"}]' });
  const theme = createTheme({ getStorage: () => storage, prefersDark: () => false });
  assert.equal(theme.toggle(), 'dark');
  assert.equal(storage.getItem('todo-theme'), 'dark');
  assert.equal(storage.getItem('todos'), '[{"id":"a"}]');
  assert.equal(theme.toggle(), 'light');
  assert.equal(createTheme({ getStorage: () => storage }).current, 'light');
});

test('falls back safely when storage is unavailable', () => {
  const theme = createTheme({ getStorage: () => { throw new Error('unavailable'); }, prefersDark: () => true });
  assert.equal(theme.current, 'dark');
  assert.equal(theme.toggle(), 'light');
  assert.equal(theme.current, 'light');
});

test('falls back to light when both storage and system preference are unavailable', () => {
  assert.equal(createTheme({ getStorage: () => { throw new Error('unavailable'); }, prefersDark: () => { throw new Error('unavailable'); } }).current, 'light');
});
