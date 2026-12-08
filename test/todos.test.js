import test from 'node:test';
import assert from 'node:assert/strict';
import { addTodo, toggleTodo, removeTodo, countRemaining, filterTodos, parseTodos } from '../public/todos.js';

const sample = [{ id: 'a', text: 'Milk', done: false }, { id: 'b', text: 'Eggs', done: true }];

test('adds a trimmed task', () => {
  assert.deepEqual(addTodo([], '  Milk ', 'a'), [{ id: 'a', text: 'Milk', done: false }]);
});
test('ignores a blank task', () => assert.deepEqual(addTodo(sample, '   '), sample));
test('toggles only the chosen task', () => {
  const next = toggleTodo(sample, 'a');
  assert.equal(next[0].done, true);
  assert.equal(next[1].done, true);
  assert.equal(sample[0].done, false);
});
test('removes a task', () => assert.deepEqual(removeTodo(sample, 'a').map((t) => t.id), ['b']));
test('counts unfinished tasks', () => assert.equal(countRemaining(sample), 1));
test('filters by case-insensitive substring without changing the list', () => {
  const todos = [{ id: 'a', text: 'Buy Oat Milk', done: false }, { id: 'b', text: 'Eggs', done: true }];
  assert.deepEqual(filterTodos(todos, 'OAT'), [todos[0]]);
  assert.deepEqual(todos, [{ id: 'a', text: 'Buy Oat Milk', done: false }, { id: 'b', text: 'Eggs', done: true }]);
});
test('blank and whitespace queries show every task', () => {
  assert.equal(filterTodos(sample, '').length, sample.length);
  assert.equal(filterTodos(sample, '  \t ').length, sample.length);
});
test('non-matching query returns no tasks', () => assert.deepEqual(filterTodos(sample, 'coffee'), []));
test('survives missing or corrupt saved data', () => {
  for (const bad of [null, '', '{oops', '{}', '[null]']) assert.deepEqual(parseTodos(bad), []);
});
