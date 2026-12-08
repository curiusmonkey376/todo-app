// Pure list logic: every function returns a new list.
export function isValidDueDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function addTodo(todos, text, id = Date.now().toString(36) + Math.random().toString(36).slice(2), dueDate = '') {
  const trimmed = text.trim();
  if (!trimmed) return todos;
  const todo = { id, text: trimmed, done: false };
  if (isValidDueDate(dueDate)) todo.dueDate = dueDate;
  return [...todos, todo];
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
    return Array.isArray(data) ? data.filter((t) => t && typeof t.id === 'string' && typeof t.text === 'string')
      .map((t) => {
        const todo = { ...t };
        if (!isValidDueDate(todo.dueDate)) delete todo.dueDate;
        return todo;
      }) : [];
  } catch {
    return [];
  }
}
