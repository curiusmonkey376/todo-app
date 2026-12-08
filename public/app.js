import { addTodo, toggleTodo, removeTodo, countRemaining, parseTodos } from './todos.js';
import { createTheme } from './theme.js';

const KEY = 'todos';
const form = document.querySelector('#add-form');
const input = document.querySelector('#new-todo');
const dueDateInput = document.querySelector('#new-due-date');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const themeButton = document.querySelector('#theme-toggle');
const theme = createTheme();

function applyTheme() {
  document.documentElement.dataset.theme = theme.current;
  document.documentElement.style.colorScheme = theme.current;
  themeButton.textContent = theme.current === 'dark' ? 'Use light theme' : 'Use dark theme';
}

applyTheme();
themeButton.addEventListener('click', () => {
  theme.toggle();
  applyTheme();
});

let todos = parseTodos(localStorage.getItem(KEY));

function update(next) {
  todos = next;
  localStorage.setItem(KEY, JSON.stringify(todos));
  render();
}

function render() {
  list.replaceChildren(...todos.map((todo) => {
    const item = document.createElement('li');
    item.className = todo.done ? 'done' : '';

    const label = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = todo.done;
    box.addEventListener('change', () => update(toggleTodo(todos, todo.id)));
    const text = document.createElement('span');
    text.textContent = todo.text;
    label.append(box, text);

    if (todo.dueDate) {
      const dueDate = document.createElement('time');
      dueDate.className = 'due-date';
      dueDate.dateTime = todo.dueDate;
      dueDate.textContent = `Due ${todo.dueDate}`;
      item.append(label, dueDate);
    } else {
      item.append(label);
    }

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'delete';
    del.textContent = 'Delete';
    del.setAttribute('aria-label', `Delete ${todo.text}`);
    del.addEventListener('click', () => update(removeTodo(todos, todo.id)));

    item.append(del);
    return item;
  }));
  const left = countRemaining(todos);
  count.textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
  empty.hidden = todos.length > 0;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  update(addTodo(todos, input.value, undefined, dueDateInput.value));
  input.value = '';
  dueDateInput.value = '';
  input.focus();
});

render();
