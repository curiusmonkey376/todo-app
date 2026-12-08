// Pure list logic: every function returns a new list.
export function addTodo(todos, text, id = Date.now().toString(36) + Math.random().toString(36).slice(2)) {
  const trimmed = text.trim();
  return trimmed ? [...todos, { id, text: trimmed, done: false }] : todos;
}

export function toggleTodo(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(todos, id) {
  return todos.filter((t) => t.id !== id);
}

export function clearCompleted(todos) {
  return todos.filter((t) => !t.done);
}

export function countRemaining(todos) {
  return todos.filter((t) => !t.done).length;
}

export function filterTodos(todos, query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return normalizedQuery
    ? todos.filter((todo) => todo.text.toLocaleLowerCase().includes(normalizedQuery))
    : todos;
}

export function parseTodos(json) {
  try {
    const data = JSON.parse(json);
    return Array.isArray(data) ? data.filter((t) => t && typeof t.id === 'string' && typeof t.text === 'string') : [];
  } catch {
    return [];
  }
}
